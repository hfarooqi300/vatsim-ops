import { createClient } from '@supabase/supabase-js';
import { VatsimPilot } from '../types';

/**
 * SECURITY WARNING: This service uses the SUPABASE_SERVICE_ROLE_KEY.
 * It MUST only be executed in a secure server-side environment.
 * NEVER reference this service or the service-role key in client-side bundles.
 */
class FlightSessionService {
    private getSupabase() {
        // Isolation: This client bypasses RLS and should be used with extreme caution.
        return createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        );
    }

    async recordSessionEnd(pilot: VatsimPilot) {
        const supabase = this.getSupabase();

        // 1. Calculate duration
        const logonTime = new Date(pilot.logon_time);
        const now = new Date();
        const durationMinutes = Math.round((now.getTime() - logonTime.getTime()) / (1000 * 60));

        // 2. Insert into flight_sessions
        // We try to link to a registered user if they have the same CID
        const { data: user } = await supabase
            .from('profiles')
            .select('id')
            .eq('cid', pilot.cid)
            .single();

        const sessionData = {
            pilot_cid: pilot.cid,
            user_id: user?.id || null,
            callsign: pilot.callsign,
            aircraft: pilot.flight_plan?.aircraft || 'Unknown',
            departure: pilot.flight_plan?.departure || 'Unknown',
            arrival: pilot.flight_plan?.arrival || 'Unknown',
            route: pilot.flight_plan?.route || '',
            start_time: pilot.logon_time,
            end_time: now.toISOString(),
            duration_minutes: durationMinutes,
            distance_nm: 0,
        };

        const { error: sessionError } = await supabase
            .from('flight_sessions')
            .insert(sessionData);

        if (sessionError) {
            console.error('Error recording flight session:', sessionError);
            return;
        }

        // 3. Update pilot stats
        await this.updatePilotStats(pilot, durationMinutes);
    }

    private async updatePilotStats(pilot: VatsimPilot, durationMinutes: number) {
        const supabase = this.getSupabase();

        const { data: stats } = await supabase
            .from('pilot_stats')
            .select('*')
            .eq('cid', pilot.cid)
            .single();

        if (stats) {
            await supabase
                .from('pilot_stats')
                .update({
                    total_flights: stats.total_flights + 1,
                    total_hours: stats.total_hours + (durationMinutes / 60),
                    last_flight: new Date().toISOString(),
                })
                .eq('cid', pilot.cid);
        } else {
            await supabase
                .from('pilot_stats')
                .insert({
                    cid: pilot.cid,
                    total_flights: 1,
                    total_hours: durationMinutes / 60,
                    airports_visited: 2,
                    aircraft_types: 1,
                    last_flight: new Date().toISOString(),
                });
        }
    }
}

export const flightSessionService = new FlightSessionService();
