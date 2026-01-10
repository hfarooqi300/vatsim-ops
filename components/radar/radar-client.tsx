'use client';

import { useState } from 'react';
import { RadarMap } from '@/components/radar/radar-map';
import { RadarFilters } from '@/components/radar/radar-filters';
import { AircraftDrawer } from '@/components/radar/aircraft-drawer';
import { useAppStore } from '@/lib/store';
import { VatsimPilot } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plane, Filter, List, Activity, Info } from 'lucide-react';
import { NotificationCenter } from '@/components/radar/notification-center';
import { cn } from '@/lib/utils';

export function RadarClient() {
    const [selectedPilot, setSelectedPilot] = useState<VatsimPilot | null>(null);
    const [showFilters, setShowFilters] = useState(true);
    const { pilots, controllers } = useAppStore();

    return (
        <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] bg-card/20 shadow-inner border border-border/40">
            {/* The Hero Element: The Map */}
            <div className="absolute inset-0 z-0">
                <RadarMap onPilotClick={setSelectedPilot} />
            </div>

            {/* Floating Top Controls */}
            <div className="absolute top-6 left-6 right-6 flex items-start justify-between z-10 pointer-events-none">
                <div className="flex flex-col gap-4 pointer-events-auto">
                    <div className="flex items-center gap-3 bg-card/60 backdrop-blur-xl border border-border/50 p-2 rounded-2xl shadow-lg">
                        <Button
                            variant={showFilters ? "secondary" : "ghost"}
                            size="sm"
                            className="rounded-xl h-10 px-4 gap-2 font-bold transition-all"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <Filter className="w-4 h-4" />
                            Filters
                        </Button>
                        <div className="h-4 w-px bg-border/50" />
                        <div className="flex items-center gap-2 px-3">
                            <Plane className="w-4 h-4 text-aviation-blue" />
                            <span className="text-[13px] font-bold tracking-tight">{pilots.length.toLocaleString()}</span>
                            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest ml-1">Live</span>
                        </div>
                    </div>

                    {/* Floating Filters Panel */}
                    {showFilters && (
                        <div className="w-80 animate-in fade-in slide-in-from-top-4 duration-300">
                            <div className="bg-card/70 backdrop-blur-2xl border border-border/50 rounded-[2rem] shadow-2xl p-6 space-y-6">
                                <RadarFilters />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex flex-col items-end gap-4 pointer-events-auto">
                    <NotificationCenter />
                </div>
            </div>

            {/* Premium Aircraft Detail Drawer (Volanta Style) */}
            {selectedPilot && (
                <div className="absolute top-0 right-0 bottom-0 w-[420px] z-20 animate-in slide-in-from-right duration-500 overflow-hidden">
                    <AircraftDrawer
                        pilot={selectedPilot}
                        onClose={() => setSelectedPilot(null)}
                    />
                </div>
            )}

            {/* Bottom Floating Stats */}
            <div className="absolute bottom-6 left-6 z-10">
                <div className="bg-card/60 backdrop-blur-xl border border-border/50 px-6 py-3 rounded-2xl shadow-lg flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-aviation-green" />
                        <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Controllers Online</span>
                        <span className="text-sm font-bold ml-1">{controllers.length}</span>
                    </div>
                    <div className="w-px h-4 bg-border/50" />
                    <div className="flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 text-aviation-blue" />
                        <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Active Flights</span>
                        <span className="text-sm font-bold ml-1">{pilots.filter(p => p.groundspeed > 50).length}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
