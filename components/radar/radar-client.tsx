'use client';

import { useState, useEffect } from 'react';
import { RadarMap } from '@/components/radar/radar-map';
import { RadarFilters } from '@/components/radar/radar-filters';
import { PilotDetailPanel } from '@/components/radar/pilot-detail-panel';
import { useRadarWebSocket } from '@/hooks/use-radar-websocket';
import { useAppStore } from '@/lib/store';
import { VatsimPilot } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plane, Radio, Bell, User, Settings, Wifi, WifiOff } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { UserNav } from '@/components/auth/user-nav';
import { useAuth } from '@/components/auth/auth-provider';
import { NotificationCenter } from '@/components/radar/notification-center';

export function RadarClient() {
    const [selectedPilot, setSelectedPilot] = useState<VatsimPilot | null>(null);
    const { pilots, controllers, wsConnected, lastUpdate, user } = useAppStore();
    const { signInWithGoogle } = useAuth();

    // Initialize real-time connection
    useRadarWebSocket();

    return (
        <div className="h-screen flex flex-col bg-background">
            {/* Header */}
            <header className="glass border-b border-border px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <Plane className="w-6 h-6 text-primary" />
                            <h1 className="text-2xl font-bold gradient-aviation bg-clip-text text-transparent">
                                VATSIM Ops
                            </h1>
                        </div>

                        <div className="flex items-center gap-2">
                            <Badge variant={wsConnected ? "success" : "destructive"} className="gap-1">
                                {wsConnected ? (
                                    <>
                                        <Wifi className="w-3 h-3" />
                                        Live
                                    </>
                                ) : (
                                    <>
                                        <WifiOff className="w-3 h-3" />
                                        Disconnected
                                    </>
                                )}
                            </Badge>

                            {lastUpdate && (
                                <span className="text-xs text-muted-foreground">
                                    Updated {formatDistanceToNow(new Date(lastUpdate), { addSuffix: true })}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2">
                                <Plane className="w-4 h-4 text-blue-500" />
                                <span className="font-semibold">{pilots.length}</span>
                                <span className="text-muted-foreground">Pilots</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Radio className="w-4 h-4 text-green-500" />
                                <span className="font-semibold">{controllers.length}</span>
                                <span className="text-muted-foreground">ATC</span>
                            </div>
                        </div>

                        <div className="h-6 w-px bg-border" />

                        <NotificationCenter />

                        <Button variant="ghost" size="icon">
                            <Settings className="w-5 h-5" />
                        </Button>

                        {user ? (
                            <UserNav />
                        ) : (
                            <Button variant="default" size="sm" onClick={() => signInWithGoogle()}>
                                Sign In
                            </Button>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Sidebar */}
                <aside className="w-80 border-r border-border overflow-y-auto p-4 space-y-4">
                    <RadarFilters />

                    {/* Quick Stats */}
                    <div className="glass-card p-4 rounded-lg space-y-3">
                        <h3 className="font-semibold text-sm">Network Statistics</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Total Online</span>
                                <span className="font-semibold">{pilots.length + controllers.length}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Airborne</span>
                                <span className="font-semibold">
                                    {pilots.filter(p => p.groundspeed > 50).length}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">On Ground</span>
                                <span className="font-semibold">
                                    {pilots.filter(p => p.groundspeed <= 50).length}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Premium Upsell */}
                    {!user?.is_premium && (
                        <div className="gradient-premium p-4 rounded-lg text-white space-y-2">
                            <h3 className="font-bold">Upgrade to Premium</h3>
                            <p className="text-sm opacity-90">
                                Unlock unlimited favorites, advanced filters, and push notifications.
                            </p>
                            <Button variant="secondary" size="sm" className="w-full mt-2">
                                Learn More
                            </Button>
                        </div>
                    )}
                </aside>

                {/* Map */}
                <main className="flex-1 relative">
                    <RadarMap
                        onPilotClick={setSelectedPilot}
                    />
                </main>

                {/* Detail Panel */}
                {selectedPilot && (
                    <aside className="w-96 border-l border-border overflow-y-auto p-4">
                        <PilotDetailPanel
                            pilot={selectedPilot}
                            onClose={() => setSelectedPilot(null)}
                        />
                    </aside>
                )}
            </div>
        </div>
    );
}
