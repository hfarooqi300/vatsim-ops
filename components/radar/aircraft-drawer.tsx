'use client';

import React, { useState } from 'react';
import { VatsimPilot } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
    X,
    Plane,
    Navigation,
    Activity,
    Compass,
    Shield,
    Heart,
    ExternalLink,
    ChevronRight,
    MapPin,
    Clock,
    Info,
    User,
    Wifi,
    BarChart3,
    ArrowUpRight
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { toggleFavoritePilot } from '@/lib/actions/favorites';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface AircraftDrawerProps {
    pilot: VatsimPilot;
    onClose: () => void;
}

export function AircraftDrawer({ pilot, onClose }: AircraftDrawerProps) {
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
        } finally {
            setIsFavoriting(false);
        }
    };

    // Calculate progress (mocked for now based on alt/gs if no routes)
    const progress = pilot.groundspeed > 50 ? 45 : 0;

    return (
        <div className="flex flex-col h-full bg-[#121214]/95 backdrop-blur-3xl border-l border-white/[0.08] shadow-2xl animate-in slide-in-from-right duration-500 w-full">
            {/* Top Identity Header */}
            <div className="relative h-48 w-full shrink-0 overflow-hidden group">
                {/* Mock Aircraft Image / Gradient Banner */}
                <div className="absolute inset-0 bg-gradient-to-br from-aviation-blue/20 to-aviation-cyan/10" />
                <div className="absolute inset-0 bg-[#09090b]/40 backdrop-blur-sm" />

                <div className="absolute top-6 left-8 right-8 flex items-start justify-between z-10">
                    <div className="flex flex-col gap-2">
                        <Badge className="w-fit bg-white/10 hover:bg-white/20 border-0 text-[10px] font-black tracking-widest text-white/70">
                            {pilot.flight_plan?.aircraft || 'AIRCRAFT'}
                        </Badge>
                        <h2 className="text-5xl font-black tracking-tighter leading-none italic">{pilot.callsign}</h2>
                        <p className="text-sm font-bold text-muted-foreground tracking-tight opacity-80">{pilot.name}</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="secondary"
                            size="icon"
                            className={cn("rounded-2xl h-10 w-10 bg-white/5 border-white/10", isFavorite && "text-aviation-red bg-aviation-red/10")}
                            onClick={handleToggleFavorite}
                            disabled={isFavoriting}
                        >
                            <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
                        </Button>
                        <Button variant="secondary" size="icon" onClick={onClose} className="rounded-2xl h-10 w-10 bg-white/10 border-white/10 hover:bg-white/20">
                            <X className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                {/* Progress Bar (Volanta Style) */}
                <div className="absolute bottom-0 left-0 right-0 p-8 pt-0 z-10">
                    <div className="space-y-4">
                        <div className="flex justify-between items-end">
                            <div className="text-left">
                                <span className="text-2xl font-black tracking-tighter block leading-none">{pilot.flight_plan?.departure || '---'}</span>
                                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Origin</span>
                            </div>
                            <div className="text-right">
                                <span className="text-2xl font-black tracking-tighter block leading-none">{pilot.flight_plan?.arrival || '---'}</span>
                                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Destination</span>
                            </div>
                        </div>
                        <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-aviation-blue rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all duration-1000"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <Tabs defaultValue="overview" className="flex-1 flex flex-col min-h-0">
                <div className="px-8 border-b border-white/[0.05]">
                    <TabsList className="bg-transparent h-14 w-full justify-start gap-8 p-0">
                        <TabsTrigger value="overview" className="bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-aviation-blue data-[state=active]:bg-transparent px-0 text-xs font-black tracking-widest uppercase text-muted-foreground data-[state=active]:text-white">
                            Overview
                        </TabsTrigger>
                        <TabsTrigger value="route" className="bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-aviation-blue data-[state=active]:bg-transparent px-0 text-xs font-black tracking-widest uppercase text-muted-foreground data-[state=active]:text-white">
                            Flight Plan
                        </TabsTrigger>
                        <TabsTrigger value="performance" className="bg-transparent rounded-none border-b-2 border-transparent data-[state=active]:border-aviation-blue data-[state=active]:bg-transparent px-0 text-xs font-black tracking-widest uppercase text-muted-foreground data-[state=active]:text-white">
                            Analytics
                        </TabsTrigger>
                    </TabsList>
                </div>

                <div className="flex-1 overflow-y-auto scrollbar-hide">
                    <TabsContent value="overview" className="p-8 space-y-10 m-0">
                        {/* Primary Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <InsightCard icon={Navigation} label="Altitude" value={pilot.altitude.toLocaleString()} unit="FT" />
                            <InsightCard icon={Activity} label="Groundspeed" value={pilot.groundspeed} unit="KTS" />
                            <InsightCard icon={Compass} label="Heading" value={String(pilot.heading).padStart(3, '0')} unit="°" />
                            <InsightCard icon={Shield} label="Transponder" value={pilot.transponder} unit="SQ" />
                        </div>

                        {/* ATC Context Card */}
                        <div className="bg-white/[0.02] border border-white/[0.05] rounded-[2rem] p-6 space-y-4">
                            <div className="flex items-center justify-between px-1">
                                <div className="flex items-center gap-2">
                                    <Wifi className="w-4 h-4 text-aviation-green" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Active Control</span>
                                </div>
                                <Badge variant="outline" className="border-aviation-green/30 text-aviation-green bg-aviation-green/5 text-[9px] h-4">ON ROUTE</Badge>
                            </div>
                            <div className="flex items-center justify-between bg-white/[0.03] p-4 rounded-2xl border border-white/[0.05]">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-aviation-green/10 flex items-center justify-center font-bold text-xs text-aviation-green">CTR</div>
                                    <span className="text-sm font-bold tracking-tight">LON_M_CTR</span>
                                </div>
                                <span className="text-xs font-mono font-bold opacity-60">132.600</span>
                            </div>
                        </div>

                        {/* Profile Link Card */}
                        <Link href={`/stats/${pilot.cid}`} className="block group">
                            <div className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] p-6 rounded-[2rem] transition-all flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-aviation-blue/10 rounded-2xl flex items-center justify-center">
                                        <User className="w-6 h-6 text-aviation-blue" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Pilot Profile</p>
                                        <p className="text-sm font-bold">CID {pilot.cid}</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 opacity-30 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>
                    </TabsContent>

                    <TabsContent value="route" className="p-8 space-y-10 m-0">
                        {pilot.flight_plan ? (
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 px-1">Filed Routing</h4>
                                    <div className="p-6 bg-[#09090b]/50 border border-white/[0.08] rounded-[2rem] font-mono text-[13px] leading-relaxed text-white/90 break-words shadow-inner">
                                        {pilot.flight_plan.route}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block">Cruise Altitude</span>
                                        <span className="text-lg font-extrabold tracking-tight">FL{parseInt(pilot.flight_plan.altitude) / 100 || '---'}</span>
                                    </div>
                                    <div className="space-y-2 text-right">
                                        <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest block">TAS</span>
                                        <span className="text-lg font-extrabold tracking-tight">{pilot.flight_plan.cruise_tas} KTS</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 px-1">Operational Remarks</h4>
                                    <p className="text-sm font-medium text-muted-foreground leading-relaxed italic border-l-2 border-white/5 pl-4">
                                        {pilot.flight_plan.remarks || 'No remarks provided.'}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="py-20 text-center space-y-4 opacity-40">
                                <Info className="w-12 h-12 mx-auto" strokeWidth={1} />
                                <p className="text-sm font-bold tracking-tight">No flight plan available.</p>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="performance" className="p-8 space-y-10 m-0">
                        <div className="space-y-6">
                            <div className="bg-aviation-blue/5 border border-white/[0.05] rounded-[2rem] p-8 space-y-6">
                                <div className="flex flex-col items-center text-center gap-3">
                                    <BarChart3 className="w-10 h-10 text-aviation-blue" />
                                    <h4 className="text-xl font-bold tracking-tight text-white/90">Predictive Analytics</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Upgrade to VATSIM Pro for advanced landing rate predictions and historical aircraft performance data.
                                    </p>
                                </div>
                                <Button className="w-full h-12 rounded-2xl bg-aviation-blue text-black font-black text-xs uppercase tracking-widest shadow-xl shadow-aviation-blue/10">
                                    Unlock Insights
                                </Button>
                            </div>
                        </div>
                    </TabsContent>
                </div>
            </Tabs>

            {/* Action Footer */}
            <div className="p-8 border-t border-white/[0.05] bg-[#09090b]/50">
                <Button variant="outline" className="w-full h-12 rounded-2xl font-bold border-white/[0.08] hover:bg-white/[0.05] gap-2">
                    Open External Tracker
                    <ArrowUpRight className="w-4 h-4 opacity-40" />
                </Button>
            </div>
        </div>
    );
}

function InsightCard({ icon: Icon, label, value, unit }: any) {
    return (
        <div className="bg-white/[0.03] border border-white/[0.05] p-5 rounded-[1.5rem] group hover:bg-white/[0.06] transition-all">
            <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">{label}</span>
                <Icon className="w-3.5 h-3.5 text-muted-foreground opacity-40 transition-transform group-hover:scale-110" />
            </div>
            <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold tracking-tighter leading-none">{value}</span>
                <span className="text-[9px] font-black text-muted-foreground/60 leading-none">{unit}</span>
            </div>
        </div>
    );
}
