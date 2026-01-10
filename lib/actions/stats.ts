'use server';

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

async function getSupabase() {
    const cookieStore = await cookies();
    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) {
                    return cookieStore.get(name)?.value;
                },
            },
        }
    );
}

export async function getPilotStats(cid: number) {
    const supabase = await getSupabase();

    const { data, error } = await supabase
        .from('pilot_stats')
        .select('*')
        .eq('cid', cid)
        .single();

    if (error && error.code !== 'PGRST116') {
        console.error('Error fetching pilot stats:', error);
        return null;
    }

    return data;
}

export async function getPilotSessions(cid: number, limit = 10) {
    const supabase = await getSupabase();

    const { data, error } = await supabase
        .from('flight_sessions')
        .select('*')
        .eq('pilot_cid', cid)
        .order('end_time', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('Error fetching pilot sessions:', error);
        return [];
    }

    return data;
}

export async function getUserStats() {
    const supabase = await getSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    // Find users CID first
    const { data: profile } = await supabase
        .from('profiles')
        .select('cid')
        .eq('id', user.id)
        .single();

    if (!profile?.cid) return null;

    return getPilotStats(profile.cid);
}
