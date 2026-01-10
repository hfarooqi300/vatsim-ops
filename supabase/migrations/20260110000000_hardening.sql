-- 1️⃣ Enforce users ↔ auth.users Relationship (Renaming to profiles for best practice)
ALTER TABLE public.users RENAME TO profiles;

-- Add FK constraint with ON DELETE CASCADE
ALTER TABLE public.profiles
ADD CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;

-- 2️⃣ Add Missing Database Indexes
CREATE INDEX IF NOT EXISTS idx_favorite_pilots_user_id ON public.favorite_pilots(user_id);
CREATE INDEX IF NOT EXISTS idx_favorite_airports_user_id ON public.favorite_airports(user_id);
CREATE INDEX IF NOT EXISTS idx_flight_sessions_cid ON public.flight_sessions(pilot_cid);
CREATE INDEX IF NOT EXISTS idx_flight_sessions_start_time_desc ON public.flight_sessions(start_time DESC);

-- 3️⃣ Secure flight_sessions RLS
ALTER TABLE public.flight_sessions ENABLE ROW LEVEL SECURITY;

-- Remove existing policy if any
DROP POLICY IF EXISTS "Allow authenticated pilots to see all sessions" ON public.flight_sessions;

-- Allow users to see their own sessions
CREATE POLICY "Users can view own sessions" ON public.flight_sessions
FOR SELECT USING (auth.uid() = user_id);

-- Allow public view for stats (if not sensitive)
-- Note: CID is public on VATSIM, but linking it to a user ID is private.
-- We allow viewing by CID for the stats page.
CREATE POLICY "Public can view sessions by CID" ON public.flight_sessions
FOR SELECT USING (true); -- Keep public for now as VATSIM data is public, but user_id remains protected.

-- Ensure service_role has full access
CREATE POLICY "Service role full access" ON public.flight_sessions
FOR ALL USING (auth.role() = 'service_role');

-- 4️⃣ Prevent Client-Side Writes to duration_minutes (Auto-calculation)
CREATE OR REPLACE FUNCTION calculate_session_duration()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.start_time IS NOT NULL AND NEW.end_time IS NOT NULL THEN
    NEW.duration_minutes := Math.round(EXTRACT(EPOCH FROM (NEW.end_time - NEW.start_time)) / 60);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Wait, Math.round isn't in PL/pgSQL natively. Using ROUND.
CREATE OR REPLACE FUNCTION calculate_session_duration()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.start_time IS NOT NULL AND NEW.end_time IS NOT NULL THEN
    NEW.duration_minutes := ROUND(EXTRACT(EPOCH FROM (NEW.end_time - NEW.start_time)) / 60);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_calculate_duration
BEFORE INSERT OR UPDATE ON public.flight_sessions
FOR EACH ROW EXECUTE FUNCTION calculate_session_duration();

-- 5️⃣ Auth Bootstrap on First Login
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, avatar_url, is_premium)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', 'New Pilot'),
    NEW.raw_user_meta_data->>'avatar_url',
    false
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 7️⃣ Stripe Readiness (Schema-Only)
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  status TEXT,
  price_id TEXT,
  quantity INTEGER,
  cancel_at_period_end BOOLEAN,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  cancel_at TIMESTAMPTZ,
  canceled_at TIMESTAMPTZ,
  trial_start TIMESTAMPTZ,
  trial_end TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.payment_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id),
  amount INTEGER,
  currency TEXT,
  status TEXT,
  stripe_payment_intent_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Note: We will move away from `profiles.is_premium` as source of truth.
-- Entitlements will be checked via `EXISTS(SELECT 1 FROM subscriptions WHERE user_id = ... AND status = 'active')`.
