'use client';

import { VatsimPilot } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
    Info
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
        if (!user) return; // Should show a login prompt maybe

        setIsFavoriting(true);
        try {
            // Optimistic update
            toggleStoreFavorite(pilot.cid);

            // Server update
            await toggleFavoritePilot(pilot.cid, pilot.name);
        } catch (error) {
            // Rollback on error
            toggleStoreFavorite(pilot.cid);
            console.error('Failed to toggle favorite:', error);
        } finally {
            setIsFavoriting(false);
        }
    };

    return (
        <div className="flex flex-col h-full animate-slide-in-right glass">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/20 p-2 rounded-lg">
                        <Plane className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-xl font-bold">{pilot.callsign}</CardTitle>
                        <p className="text-xs text-muted-foreground">{pilot.name} ({pilot.cid})</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {user && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className={cn(
                                "h-8 w-8 transition-colors",
                                isFavorite ? "text-red-500 hover:text-red-600" : "text-muted-foreground hover:text-red-500"
                            )}
                            onClick={handleToggleFavorite}
                            disabled={isFavoriting}
                        >
                            <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
                        </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
                        <X className="w-5 h-5" />
                    </Button>
                </div>
            </CardHeader>

            <Separator />

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Flight Progress (Simple) */}
                <div className="space-y-3">
                    <div className="flex justify-between items-end">
                        <div className="text-center">
                            <p className="text-2xl font-bold">{pilot.flight_plan?.departure || '---'}</p>
                            <p className="text-[10px] text-muted-foreground">DEPARTURE</p>
                        </div>
                        <div className="flex-1 px-4 pb-2">
                            <div className="relative h-1 bg-muted rounded-full overflow-hidden">
                                <div
                                    className="absolute top-0 left-0 h-full bg-primary"
                                    style={{ width: '45%' }} // Mock progress
                                />
                            </div>
                            <div className="flex justify-center mt-1">
                                <Plane className="w-3 h-3 text-primary rotate-90" />
                            </div>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold">{pilot.flight_plan?.arrival || '---'}</p>
                            <p className="text-[10px] text-muted-foreground">ARRIVAL</p>
                        </div>
                    </div>
                </div>

                {/* Primary Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="glass-card p-3 rounded-lg border-primary/10">
                        <div className="flex items-center gap-2 text-muted-foreground mb-1">
                            <Navigation className="w-3 h-3" />
                            <span className="text-[10px] uppercase font-semibold">Altitude</span>
                        </div>
                        <p className="text-lg font-mono font-bold">{pilot.altitude.toLocaleString()} FT</p>
                    </div>
                    <div className="glass-card p-3 rounded-lg border-primary/10">
                        <div className="flex items-center gap-2 text-muted-foreground mb-1">
                            <Clock className="w-3 h-3" />
                            <span className="text-[10px] uppercase font-semibold">Groundspeed</span>
                        </div>
                        <p className="text-lg font-mono font-bold">{pilot.groundspeed} KTS</p>
                    </div>
                    <div className="glass-card p-3 rounded-lg border-primary/10">
                        <div className="flex items-center gap-2 text-muted-foreground mb-1">
                            <Shield className="w-3 h-3" />
                            <span className="text-[10px] uppercase font-semibold">Squawk</span>
                        </div>
                        <p className="text-lg font-mono font-bold text-amber-500">{pilot.transponder}</p>
                    </div>
                    <div className="glass-card p-3 rounded-lg border-primary/10">
                        <div className="flex items-center gap-2 text-muted-foreground mb-1">
                            <MapPin className="w-3 h-3" />
                            <span className="text-[10px] uppercase font-semibold">Heading</span>
                        </div>
                        <p className="text-lg font-mono font-bold">{pilot.heading}°</p>
                    </div>
                </div>

                {/* Flight Plan */}
                {pilot.flight_plan ? (
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold flex items-center gap-2">
                            <Info className="w-4 h-4 text-primary" />
                            Flight Details
                        </h3>
                        <div className="glass-card p-4 rounded-lg space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase">Aircraft</p>
                                    <p className="text-sm font-medium">{pilot.flight_plan.aircraft}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase">Rules</p>
                                    <p className="text-sm font-medium">{pilot.flight_plan.flight_rules === 'I' ? 'IFR' : 'VFR'}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-[10px] text-muted-foreground uppercase">Route</p>
                                <p className="text-sm font-mono leading-relaxed mt-1 break-words">
                                    {pilot.flight_plan.route}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] text-muted-foreground uppercase">Remarks</p>
                                <p className="text-[11px] text-muted-foreground italic mt-1 leading-relaxed">
                                    {pilot.flight_plan.remarks}
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                        <Info className="w-8 h-8 mb-2 opacity-20" />
                        <p className="text-sm">No flight plan filed</p>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                    <Button variant="outline" className="w-full h-9 text-xs gap-2">
                        View on VATSIM
                        <ExternalLink className="w-3 h-3" />
                    </Button>
                    <PremiumGate featureName="historical flight tracking">
                        <Link href={`/stats/${pilot.cid}`} className="w-full">
                            <Button variant="outline" className="w-full h-9 text-xs gap-2">
                                Track History
                                <ChevronRight className="w-3 h-3" />
                            </Button>
                        </Link>
                    </PremiumGate>
                </div>
            </div>

            <div className="p-4 border-t border-border bg-muted/30">
                <p className="text-[10px] text-center text-muted-foreground">
                    Current Position: {pilot.latitude.toFixed(4)}, {pilot.longitude.toFixed(4)}
                </p>
            </div>
        </div>
    );
}
