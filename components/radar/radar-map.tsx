'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { VatsimPilot, VatsimController } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import { Plane, Radio } from 'lucide-react';
import { MAJOR_AIRPORTS } from '@/lib/airports';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

interface RadarMapProps {
    onPilotClick?: (pilot: VatsimPilot) => void;
    onControllerClick?: (controller: VatsimController) => void;
}

export function RadarMap({ onPilotClick, onControllerClick }: RadarMapProps) {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const markersRef = useRef<Map<string, mapboxgl.Marker>>(new Map());

    const { pilots, controllers, filters } = useAppStore();
    const [mapLoaded, setMapLoaded] = useState(false);

    // Initialize map
    useEffect(() => {
        if (!mapContainer.current || map.current) return;

        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/dark-v11',
            center: [0, 20],
            zoom: 2,
            projection: 'globe' as any,
        });

        map.current.on('load', () => {
            setMapLoaded(true);

            // Add atmosphere
            if (map.current) {
                map.current.setFog({
                    color: 'rgb(15, 23, 42)',
                    'high-color': 'rgb(30, 41, 59)',
                    'horizon-blend': 0.02,
                    'space-color': 'rgb(11, 11, 11)',
                    'star-intensity': 0.6,
                });
            }
        });

        return () => {
            map.current?.remove();
            map.current = null;
        };
    }, []);

    // Update markers
    useEffect(() => {
        if (!map.current || !mapLoaded) return;

        const currentMarkers = new Set<string>();

        // Filter and add pilot markers
        if (filters.showPilots) {
            const filteredPilots = pilots.filter(pilot => {
                // Apply filters
                if (filters.onlyGrounded && pilot.groundspeed > 50) return false;
                if (filters.onlyAirborne && pilot.groundspeed <= 50) return false;
                if (pilot.altitude < filters.minAltitude || pilot.altitude > filters.maxAltitude) return false;

                if (filters.searchQuery) {
                    const query = filters.searchQuery.toLowerCase();
                    if (
                        !pilot.callsign.toLowerCase().includes(query) &&
                        !pilot.name.toLowerCase().includes(query) &&
                        !pilot.cid.toString().includes(query)
                    ) {
                        return false;
                    }
                }

                return true;
            });

            filteredPilots.forEach(pilot => {
                const markerId = `pilot-${pilot.callsign}`;
                currentMarkers.add(markerId);

                let marker = markersRef.current.get(markerId);

                if (!marker) {
                    const el = document.createElement('div');
                    const isAirborne = pilot.groundspeed > 50;

                    el.innerHTML = `
                        <div class="relative group cursor-pointer">
                            <div class="transition-all duration-500 ease-out" style="transform: rotate(${pilot.heading}deg)">
                                <div class="w-8 h-8 flex items-center justify-center relative">
                                    <div class="absolute inset-0 bg-white/5 rounded-full scale-150 blur-sm group-hover:bg-white/10 transition-colors"></div>
                                    <svg viewBox="0 0 24 24" class="w-6 h-6 ${isAirborne ? 'text-aviation-blue' : 'text-zinc-500'} drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]" fill="currentColor">
                                        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                                    </svg>
                                </div>
                            </div>
                            <div class="absolute top-[120%] left-1/2 -translate-x-1/2 px-2 py-0.5 bg-[#09090b]/90 border border-white/10 rounded-md shadow-2xl scale-0 group-hover:scale-100 transition-all origin-top z-50">
                                <span class="text-[9px] font-black tracking-widest text-white uppercase">${pilot.callsign}</span>
                            </div>
                        </div>
                    `;

                    marker = new mapboxgl.Marker({ element: el })
                        .setLngLat([pilot.longitude, pilot.latitude])
                        .addTo(map.current!);

                    el.addEventListener('click', (e) => {
                        e.stopPropagation();
                        onPilotClick?.(pilot);
                    });

                    markersRef.current.set(markerId, marker);
                } else {
                    marker.setLngLat([pilot.longitude, pilot.latitude]);
                    const el = marker.getElement();
                    const rotationContainer = el.querySelector('div > div');
                    if (rotationContainer) {
                        (rotationContainer as HTMLElement).style.transform = `rotate(${pilot.heading}deg)`;
                    }
                }
            });
        }

        // Render Airport and ATC Hubs
        Object.entries(MAJOR_AIRPORTS as Record<string, any>).forEach(([icao, data]) => {
            const markerId = `airport-${icao}`;
            currentMarkers.add(markerId);

            let marker = markersRef.current.get(markerId);

            // Check if this airport has active ATC
            const airportControllers = controllers.filter(c => c.callsign?.startsWith(icao));
            const hasATC = airportControllers.length > 0;

            if (!marker) {
                const el = document.createElement('div');
                el.innerHTML = `
                    <div class="relative group cursor-pointer flex flex-col items-center">
                        <div class="flex flex-col items-center group-hover:scale-110 transition-transform">
                            ${hasATC ? `
                                <div class="w-7 h-7 bg-aviation-green border border-white/20 rounded-lg flex items-center justify-center shadow-lg shadow-aviation-green/20">
                                    <svg viewBox="0 0 24 24" class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.5">
                                        <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/>
                                    </svg>
                                </div>
                            ` : `
                                <div class="w-2.5 h-2.5 bg-white/20 border border-white/40 rounded-full"></div>
                            `}
                            <span class="mt-1 text-[9px] font-black tracking-widest text-white/50 group-hover:text-white transition-colors">${icao}</span>
                        </div>
                        
                        <!-- ATC Detail Tooltip -->
                        ${hasATC ? `
                            <div class="absolute bottom-[130%] left-1/2 -translate-x-1/2 bg-[#09090b]/95 border border-aviation-green/30 px-3 py-2 rounded-xl shadow-2xl scale-0 group-hover:scale-100 transition-all origin-bottom min-w-[120px] z-[60]">
                                <p class="text-[8px] font-black text-aviation-green tracking-widest uppercase mb-2">Active Control</p>
                                <div class="space-y-1.5">
                                    ${airportControllers.map(c => `
                                        <div class="flex justify-between items-center gap-4">
                                            <span class="text-[10px] font-bold text-white/90">${c.callsign.split('_').pop()}</span>
                                            <span class="text-[9px] font-mono text-white/40">${c.frequency}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `;

                marker = new mapboxgl.Marker({ element: el })
                    .setLngLat([data.lng, data.lat])
                    .addTo(map.current!);

                markersRef.current.set(markerId, marker);
            }
        });

        // Cleanup
        markersRef.current.forEach((marker, id) => {
            if (!currentMarkers.has(id)) {
                marker.remove();
                markersRef.current.delete(id);
            }
        });
    }, [pilots, controllers, filters, mapLoaded, onPilotClick, onControllerClick]);

    return (
        <div className="relative w-full h-full">
            <div ref={mapContainer} className="w-full h-full" />

            {!mapLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#09090b]">
                    <div className="text-center space-y-4">
                        <div className="w-12 h-12 border-2 border-aviation-blue border-t-transparent rounded-full animate-spin mx-auto shadow-[0_0_15px_rgba(34,211,238,0.2)]" />
                        <p className="text-[10px] font-black tracking-[0.3em] text-aviation-blue uppercase">Initializing Systems</p>
                    </div>
                </div>
            )}

            {/* Tactical Map Legend */}
            <div className="absolute bottom-10 left-10 p-5 rounded-[2rem] bg-[#09090b]/60 backdrop-blur-2xl border border-white/5 shadow-2xl space-y-4 animate-in slide-in-from-left duration-700">
                <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-aviation-blue shadow-[0_0_8px_rgba(34,211,238,0.4)]" />
                    <span className="text-[10px] font-bold tracking-widest text-white/70 uppercase">Airborne Traffic</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-lg bg-aviation-green shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                    <span className="text-[10px] font-bold tracking-widest text-white/70 uppercase">Active Control Hubs</span>
                </div>
                <div className="flex items-center gap-3 opacity-40">
                    <div className="w-2 h-2 rounded-full bg-white/50" />
                    <span className="text-[10px] font-bold tracking-widest text-white/70 uppercase">Standard Hubs</span>
                </div>
            </div>
        </div>
    );
}
