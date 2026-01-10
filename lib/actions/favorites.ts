'use server';

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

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
                set(name: string, value: string, options: CookieOptions) {
                    try {
                        cookieStore.set({ name, value, ...options });
                    } catch (error) {
                        // Handle cookies in Server Actions
                    }
                },
                remove(name: string, options: CookieOptions) {
                    try {
                        cookieStore.set({ name, value: '', ...options });
                    } catch (error) {
                        // Handle cookies in Server Actions
                    }
                },
            },
        }
    );
}

export async function toggleFavoritePilot(pilotCid: number, pilotName: string) {
    const supabase = await getSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    // Check if already favorited
    const { data: existing } = await supabase
        .from('favorite_pilots')
        .select('id')
        .eq('user_id', user.id)
        .eq('pilot_cid', pilotCid)
        .single();

    if (existing) {
        // Remove
        await supabase
            .from('favorite_pilots')
            .delete()
            .eq('id', existing.id);
    } else {
        // Add
        await supabase
            .from('favorite_pilots')
            .insert({
                user_id: user.id,
                pilot_cid: pilotCid,
                pilot_name: pilotName,
            });
    }

    revalidatePath('/radar');
}

export async function getFavoritePilots() {
    const supabase = await getSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data } = await supabase
        .from('favorite_pilots')
        .select('*')
        .eq('user_id', user.id);

    return data || [];
}

export async function toggleFavoriteAirport(icao: string) {
    const supabase = await getSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    icao = icao.toUpperCase();

    const { data: existing } = await supabase
        .from('favorite_airports')
        .select('id')
        .eq('user_id', user.id)
        .eq('icao', icao)
        .single();

    if (existing) {
        await supabase
            .from('favorite_airports')
            .delete()
            .eq('id', existing.id);
    } else {
        await supabase
            .from('favorite_airports')
            .insert({
                user_id: user.id,
                icao: icao,
            });
    }

    revalidatePath('/radar');
}

export async function getFavoriteAirports() {
    const supabase = await getSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data } = await supabase
        .from('favorite_airports')
        .select('*')
        .eq('user_id', user.id);

    return data || [];
}
