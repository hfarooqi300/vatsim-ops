-- 1️⃣ Push Notifications Schema
CREATE TABLE IF NOT EXISTS public.push_tokens (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  device_type TEXT NOT NULL, -- 'web' or 'mobile'
  token_or_subscription JSONB NOT NULL, -- Subscription object for web, token string for mobile
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, token_or_subscription)
);

-- RLS for push_tokens
ALTER TABLE public.push_tokens ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own tokens" ON public.push_tokens
FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Service role full access" ON public.push_tokens
FOR ALL USING (auth.role() = 'service_role');

-- 2️⃣ Automatic updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_push_tokens_updated_at
BEFORE UPDATE ON public.push_tokens
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
