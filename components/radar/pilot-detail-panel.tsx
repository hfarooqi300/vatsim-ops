'use client';

import { VatsimPilot } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    X,
    Plane,
    MapPin,
    Navigation,
    Clock,
    Shield,
    Heart,
    ExternalLink,
    ChevronRight,
    Activity,
    Compass,
    Info,
    User
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { toggleFavoritePilot } from '@/lib/actions/favorites';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PremiumGate } from '@/components/auth/premium-gate';
import Link from 'next/link';

interface PilotDetailPanelProps {
    pilot: VatsimPilot;
    onClose: () => void;
}

export function PilotDetailPanel({ pilot, onClose }: PilotDetailPanelProps) {
    const { user, favorites, toggleFavoritePilot: toggleStoreFavorite } = useAppStore();
    const [isFavoriting, setIsFavoriting] = useState(false);

    const isFavorite = favorites.pilots.includes(pilot.cid);

    const handleToggleFavorite = async () => {
        if (!user) return;
        setIsFavoriting(true);
        try {
            toggleStoreFavorite(pilot.cid);
            await toggleFavoritePilot(pilot.cid, pilot.name);
        } catch (error) {
            toggleStoreFavorite(pilot.cid);
            console.error('Failed to toggle favorite:', error);
        } finally {
            setIsFavoriting(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-card/40 backdrop-blur-3xl animate-in slide-in-from-right-4 duration-500">
            {/* Header Section */}
            <div className="p-8 space-y-6">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
                            <Plane className="w-8 h-8 text-primary-foreground" />
                        </div>
                        <div className="space-y-0.5">
                            <h2 className="text-3xl font-extrabold tracking-tight">{pilot.callsign}</h2>
                            <p className="text-sm font-medium text-muted-foreground">{pilot.name}</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {user && (
                            <Button
                                variant="secondary"
                                size="icon"
                                className={cn(
                                    "h-10 w-10 rounded-xl transition-all",
                                    isFavorite ? "text-aviation-red bg-aviation-red/10 border-aviation-red/20" : "text-muted-foreground"
                                )}
                                onClick={handleToggleFavorite}
                                disabled={isFavoriting}
                            >
                                <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
                            </Button>
                        )}
                        <Button variant="secondary" size="icon" onClick={onClose} className="h-10 w-10 rounded-xl">
                            <X className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                {/* Progress Visual */}
                <div className="bg-secondary/20 rounded-[2rem] p-6 border border-border/40 space-y-4">
                    <div className="flex justify-between items-center">
                        <div className="text-center space-y-1">
                            <span className="text-2xl font-bold tracking-tight">{pilot.flight_plan?.departure || '---'}</span>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Departure</p>
                        </div>
                        <div className="flex-1 px-8 relative">
                            <div className="h-1 bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-aviation-blue w-1/2 rounded-full shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
                            </div>
                            <Plane className="w-4 h-4 text-aviation-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90" />
                        </div>
                        <div className="text-center space-y-1">
                            <span className="text-2xl font-bold tracking-tight">{pilot.flight_plan?.arrival || '---'}</span>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Arrival</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-8 pb-8 space-y-8">
                {/* Flight Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <StatCard label="Altitude" value={pilot.altitude.toLocaleString()} unit="ft" icon={Navigation} color="text-aviation-blue" />
                    <StatCard label="Groundspeed" value={pilot.groundspeed} unit="kts" icon={Activity} color="text-aviation-green" />
                    <StatCard label="Heading" value={pilot.heading} unit="°" icon={Compass} color="text-aviation-cyan" />
                    <StatCard label="Squawk" value={pilot.transponder} unit="sq" icon={Shield} color="text-aviation-amber" />
                </div>

                {/* Flight Plan Intelligence */}
                <div className="space-y-4">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground px-1">Flight Details</h3>
                    {pilot.flight_plan ? (
                        <div className="bg-secondary/10 rounded-[2rem] border border-border/40 overflow-hidden">
                            <div className="p-6 grid grid-cols-2 gap-6 bg-secondary/10">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Aircraft</span>
                                    <p className="text-sm font-bold tracking-tight">{pilot.flight_plan.aircraft}</p>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Flight Rules</span>
                                    <p className="text-sm font-bold tracking-tight">{pilot.flight_plan.flight_rules === 'I' ? 'IFR' : 'VFR'}</p>
                                </div>
                            </div>
                            <Separator className="opacity-10" />
                            <div className="p-6 space-y-4">
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Route</span>
                                    <p className="text-xs font-medium leading-relaxed font-mono bg-background/40 p-3 rounded-xl border border-border/40 break-words">
                                        {pilot.flight_plan.route}
                                    </p>
                                </div>
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Remarks</span>
                                    <p className="text-xs font-medium italic text-muted-foreground leading-relaxed">
                                        {pilot.flight_plan.remarks || 'No remarks provided'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="p-12 bg-secondary/10 rounded-[2rem] border border-dashed border-border/40 text-center space-y-2">
                            <Info className="w-8 h-8 text-muted-foreground/30 mx-auto" />
                            <p className="text-sm font-medium text-muted-foreground">No flight plan on file</p>
                        </div>
                    )}
                </div>

                {/* Information / Actions */}
                <div className="space-y-3">
                    <Link href={`/stats/${pilot.cid}`}>
                        <Button className="w-full h-12 rounded-2xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all gap-2">
                            View Full Profile
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </Link>
                    <Button variant="secondary" className="w-full h-12 rounded-2xl font-bold gap-2">
                        External Tracker
                        <ExternalLink className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <div className="p-6 border-t border-border/40 bg-secondary/5 flex justify-center items-center gap-3">
                <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">
                    <User className="w-3 h-3" />
                    CID: {pilot.cid}
                </div>
                <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">
                    Position Verified
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, unit, icon: Icon, color }: any) {
    return (
        <div className="p-5 rounded-[1.5rem] bg-secondary/20 border border-border/40 space-y-3 group hover:bg-secondary/30 transition-all hover:scale-[1.03]">
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{label}</span>
                <Icon className={cn("w-4 h-4 transition-transform group-hover:scale-110", color)} />
            </div>
            <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold tracking-tight">{value}</span>
                <span className="text-[10px] font-bold text-muted-foreground/60">{unit}</span>
            </div>
        </div>
    );
}
