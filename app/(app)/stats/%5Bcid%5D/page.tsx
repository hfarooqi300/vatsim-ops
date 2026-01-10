import { Suspense } from 'react';
import { getPilotStats, getPilotSessions } from '@/lib/actions/stats';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    Clock,
    Plane,
    MapPin,
    ArrowLeft,
    TrendingUp,
    History,
    Activity,
    Award,
    ShieldAlert,
    ChevronRight,
    Star
} from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatsPageProps {
    params: {
        cid: string;
    };
}

export default async function PilotStatsPage({ params }: StatsPageProps) {
    const cid = parseInt(params.cid);
    const [stats, sessions] = await Promise.all([
        getPilotStats(cid),
        getPilotSessions(cid, 20)
    ]);

    if (!stats && sessions.length === 0) {
        return (
            <div className="h-full flex flex-col items-center justify-center py-20 px-8 text-center space-y-8 animate-in fade-in duration-700">
                <div className="w-24 h-24 bg-secondary/30 rounded-[2.5rem] flex items-center justify-center shadow-lg">
                    <ShieldAlert className="w-10 h-10 text-muted-foreground" />
                </div>
                <div className="space-y-3">
                    <h1 className="text-4xl font-extrabold tracking-tight">Profile Not Found</h1>
                    <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
                        We couldn't locate any flight records for CID {cid}. They may be a new member or inactive.
                    </p>
                </div>
                <Link href="/radar">
                    <Button variant="secondary" className="h-12 px-8 rounded-2xl font-bold gap-2 shadow-sm transition-all hover:bg-secondary/80">
                        <ArrowLeft className="w-5 h-5" />
                        Explore Network
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-6 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <Badge className="bg-aviation-blue/10 text-aviation-blue border-aviation-blue/20 rounded-lg text-[10px] font-extrabold tracking-widest px-2 h-5 uppercase">Pilot Profile</Badge>
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-5xl font-extrabold tracking-tighter">CID {cid}</h1>
                        <p className="text-muted-foreground font-medium text-lg">Detailed network activity and performance history.</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="p-4 rounded-3xl bg-secondary/30 border border-border/50 flex flex-col items-center min-w-[120px]">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Status</span>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-aviation-green animate-pulse" />
                            <span className="text-sm font-bold uppercase tracking-tight">Active</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Summary Statistics Cards */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Flight Time', value: stats?.total_hours.toFixed(1) || '0.0', unit: 'HOURS', icon: Clock, color: 'text-aviation-blue', bg: 'bg-aviation-blue/10' },
                    { label: 'Total Flights', value: stats?.total_flights || sessions.length, unit: 'SESSIONS', icon: Activity, color: 'text-aviation-green', bg: 'bg-aviation-green/10' },
                    { label: 'Airports Visited', value: stats?.airports_visited || '---', unit: 'STATIONS', icon: MapPin, color: 'text-aviation-cyan', bg: 'bg-aviation-cyan/10' },
                    { label: 'Network Class', value: 'MEMBER', unit: 'TIER', icon: Star, color: 'text-aviation-amber', bg: 'bg-aviation-amber/10' },
                ].map((item) => (
                    <Card key={item.label} className="bg-card/40 backdrop-blur-md border-border/40 shadow-xl rounded-[2rem] p-6 hover:shadow-2xl transition-all group overflow-hidden">
                        <div className="relative z-10 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{item.label}</span>
                                <div className={cn("p-2 rounded-xl group-hover:scale-110 transition-transform", item.bg)}>
                                    <item.icon className={cn("w-4 h-4", item.color)} />
                                </div>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-extrabold tracking-tighter">{item.value}</span>
                                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{item.unit}</span>
                            </div>
                        </div>
                    </Card>
                ))}
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Recent Flights List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h3 className="text-xl font-bold tracking-tight flex items-center gap-3">
                            <History className="w-5 h-5 text-aviation-blue" />
                            Recent Flights
                        </h3>
                    </div>

                    <div className="space-y-4">
                        {sessions.length > 0 ? (
                            sessions.map((session: any) => (
                                <div key={session.id} className="group relative">
                                    <div className="flex items-center justify-between p-6 rounded-[2rem] bg-card/40 backdrop-blur-md border border-border/40 shadow-lg hover:shadow-xl hover:bg-card/60 transition-all">
                                        <div className="flex items-center gap-6">
                                            <div className="w-12 h-12 rounded-2xl bg-secondary/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <Plane className="w-6 h-6 text-muted-foreground" />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="text-xl font-extrabold tracking-tight">{session.callsign}</div>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="secondary" className="rounded-md text-[10px] h-4 font-bold uppercase tracking-tight">{session.departure}</Badge>
                                                    <ChevronRight className="w-3 h-3 text-muted-foreground/30" />
                                                    <Badge variant="secondary" className="rounded-md text-[10px] h-4 font-bold uppercase tracking-tight">{session.arrival}</Badge>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right space-y-1">
                                            <div className="text-lg font-bold font-mono tracking-tighter">{session.duration_minutes}m</div>
                                            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                                {format(new Date(session.end_time), 'MMM d, yyyy')}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center rounded-[2rem] bg-secondary/10 border border-dashed border-border/40">
                                <p className="text-muted-foreground font-medium">No recent flight activity recorded.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Pilot Insights Sidebar */}
                <div className="space-y-8">
                    <Card className="bg-card/40 backdrop-blur-md border-border/40 shadow-xl rounded-[2.5rem] p-8 space-y-8">
                        <div className="space-y-1">
                            <h3 className="text-xl font-bold tracking-tight">Pilot Insight</h3>
                            <p className="text-xs text-muted-foreground">Historical aircraft and connectivity stats</p>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                    <span>Primary Aircraft</span>
                                    <span className="text-foreground">{stats?.favorite_aircraft || '---'}</span>
                                </div>
                                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-aviation-cyan w-4/5 rounded-full" />
                                </div>
                            </div>

                            <Separator className="opacity-10" />

                            <div className="space-y-4">
                                <div className="flex justify-between items-center px-1">
                                    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Last Activity</span>
                                    <span className="text-sm font-bold tracking-tight">
                                        {stats?.last_flight ? format(new Date(stats.last_flight), 'MMM d, HH:mm') : '---'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center px-1">
                                    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Profile Rank</span>
                                    <span className="text-sm font-bold text-aviation-green tracking-tight uppercase">NOMINAL</span>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Premium Upsell Card */}
                    <div className="bg-gradient-to-br from-aviation-blue/10 to-aviation-cyan/10 rounded-[2.5rem] p-8 border border-aviation-blue/20 shadow-xl space-y-6 relative overflow-hidden group">
                        <div className="absolute -top-4 -right-4 opacity-5 group-hover:rotate-12 transition-transform duration-700">
                            <Award className="w-32 h-32 text-aviation-blue" />
                        </div>
                        <div className="space-y-2 relative z-10">
                            <h3 className="text-2xl font-extrabold tracking-tight text-aviation-blue">Pro Analytics</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                Get advanced route replays and deep telemetry insights for this pilot with VATSIM Pro.
                            </p>
                        </div>
                        <Button className="w-full h-12 rounded-2xl font-bold bg-aviation-blue text-white shadow-lg shadow-aviation-blue/20 hover:scale-[1.03] transition-transform">
                            Go Pro Now
                        </Button>
                    </div>
                </div>
            </section>

            <footer className="text-center pt-8 border-t border-border/40">
                <p className="text-[11px] font-medium text-muted-foreground/40 uppercase tracking-[0.3em]">
                    VATSIM OPS SECURE CONSOLE // DATA SNAPSHOT: 01002026
                </p>
            </footer>
        </div>
    );
}
