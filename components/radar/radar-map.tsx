'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { VatsimPilot, VatsimController } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import { Plane, Radio } from 'lucide-react';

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
                    // Create new marker
                    const el = document.createElement('div');
                    el.innerHTML = `
            <div class="relative group cursor-pointer">
              <div class="w-6 h-6 rounded-full bg-blue-500 border-2 border-white shadow-[0_0_15px_rgba(59,130,246,0.5)] flex items-center justify-center hover:scale-125 hover:bg-blue-400 transition-all duration-300">
                <svg class="w-3.5 h-3.5 text-white drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                </svg>
              </div>
              <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-2 py-1 bg-slate-950/90 text-white text-[10px] font-bold rounded border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-xl">
                ${pilot.callsign}
              </div>
            </div>
          `;

                    marker = new mapboxgl.Marker({ element: el })
                        .setLngLat([pilot.longitude, pilot.latitude])
                        .addTo(map.current!);

                    el.addEventListener('click', () => {
                        onPilotClick?.(pilot);
                    });

                    markersRef.current.set(markerId, marker);
                } else {
                    // Update existing marker position
                    marker.setLngLat([pilot.longitude, pilot.latitude]);
                }
            });
        }

        // Filter and add controller markers
        if (filters.showControllers) {
            controllers.forEach(controller => {
                const markerId = `controller-${controller.callsign}`;
                currentMarkers.add(markerId);

                let marker = markersRef.current.get(markerId);

                if (!marker && controller.callsign) {
                    // Controllers don't have coordinates in VATSIM data
                    // We'd need to geocode their position or use FIR boundaries
                    // For now, skip rendering controller positions on map
                    // They'll be shown in the sidebar
                }
            });
        }

        // Remove markers that are no longer needed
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
                <div className="absolute inset-0 flex items-center justify-center bg-background">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-muted-foreground">Loading radar...</p>
                    </div>
                </div>
            )}

            {/* Map legend */}
            <div className="absolute bottom-4 left-4 glass-card p-4 rounded-lg space-y-2">
                <div className="flex items-center gap-2 text-sm">
                    <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white" />
                    <span>Pilots ({pilots.length})</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white" />
                    <span>ATC ({controllers.length})</span>
                </div>
            </div>
        </div>
    );
}
