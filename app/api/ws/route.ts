import { NextRequest } from 'next/server';
import { vatsimDataService, ExtendedRadarUpdate } from '@/lib/vatsim-service';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
    const encoder = new TextEncoder();
    const userId = request.nextUrl.searchParams.get('userId');

    const stream = new ReadableStream({
        async start(controller) {
            let userFavorites: { pilots: number[] } = { pilots: [] };

            // Load favorites once at start
            if (userId) {
                const cookieStore = await cookies();
                const supabase = createServerClient(
                    process.env.NEXT_PUBLIC_SUPABASE_URL!,
                    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
                    {
                        cookies: { get(name: string) { return cookieStore.get(name)?.value; } },
                    }
                );
                const { data: favs } = await supabase
                    .from('favorite_pilots')
                    .select('pilot_cid')
                    .eq('user_id', userId);
                if (favs) userFavorites.pilots = favs.map(f => f.pilot_cid);
            }

            // Send initial data
            const initialData = await vatsimDataService.getLatestData();
            if (initialData) {
                controller.enqueue(encoder.encode(`data: ${JSON.stringify({
                    type: 'init',
                    data: initialData,
                    timestamp: new Date().toISOString(),
                })}\n\n`));
            }

            // Listener for updates
            const onUpdate = (diff: ExtendedRadarUpdate) => {
                const personalNotifications: any[] = [];
                if (userId && userFavorites.pilots.length > 0) {
                    diff.pilots.added.forEach(pilot => {
                        if (userFavorites.pilots.includes(pilot.cid)) {
                            personalNotifications.push({
                                id: crypto.randomUUID(),
                                type: 'PILOT_ONLINE',
                                title: 'Favorite Pilot Online',
                                message: `${pilot.callsign} (${pilot.name}) is now online!`,
                                created_at: new Date().toISOString(),
                                read: false
                            });
                        }
                    });
                }

                const message = {
                    type: 'update',
                    data: diff,
                    notifications: personalNotifications,
                    timestamp: diff.timestamp,
                };

                try {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify(message)}\n\n`));
                } catch (e) {
                    // Stream might be closed
                    vatsimDataService.off('update', onUpdate);
                }
            };

            vatsimDataService.on('update', onUpdate);

            request.signal.addEventListener('abort', () => {
                vatsimDataService.off('update', onUpdate);
                controller.close();
            });
        },
    });

    return new Response(stream, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
        },
    });
}
