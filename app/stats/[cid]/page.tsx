import { Suspense } from 'react';
import { getPilotStats, getPilotSessions } from '@/lib/actions/stats';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    Clock,
    Plane,
    Calendar,
    MapPin,
    ArrowLeft,
    TrendingUp,
    History,
    Activity,
    Award
} from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { Separator } from '@/components/ui/separator';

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
            <div className="container mx-auto py-20 text-center space-y-4">
                <h1 className="text-4xl font-bold">Pilot Not Found</h1>
                <p className="text-muted-foreground">We don't have enough data for CID {cid} yet.</p>
                <Link href="/radar">
                    <Button variant="outline" className="gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Radar
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-10 px-6 py-4">
                <div className="container mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/radar">
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold">Pilot Analytics</h1>
                            <p className="text-sm text-muted-foreground">CID: {cid}</p>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto py-8 px-6 space-y-8">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <Card className="glass-card overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardDescription className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-blue-500" />
                                Total Flight Time
                            </CardDescription>
                            <CardTitle className="text-3xl font-bold">
                                {stats?.total_hours.toFixed(1) || '0.0'}
                                <span className="text-sm font-normal text-muted-foreground ml-2">hrs</span>
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="glass-card overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardDescription className="flex items-center gap-2">
                                <Activity className="w-4 h-4 text-green-500" />
                                Total Flights
                            </CardDescription>
                            <CardTitle className="text-3xl font-bold">
                                {stats?.total_flights || sessions.length}
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="glass-card overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardDescription className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-purple-500" />
                                Airports Visited
                            </CardDescription>
                            <CardTitle className="text-3xl font-bold">
                                {stats?.airports_visited || '---'}
                            </CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="glass-card overflow-hidden">
                        <CardHeader className="pb-2">
                            <CardDescription className="flex items-center gap-2">
                                <Award className="w-4 h-4 text-amber-500" />
                                Network Status
                            </CardDescription>
                            <CardTitle className="text-lg font-bold">
                                Registered
                            </CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Activity Feed */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <History className="w-5 h-5" />
                                    Recent Activity
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {sessions.length > 0 ? (
                                        sessions.map((session: any) => (
                                            <div key={session.id} className="group relative">
                                                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/20 border border-border/50 hover:border-primary/50 transition-all">
                                                    <div className="flex items-center gap-4">
                                                        <div className="p-2 rounded-full bg-primary/10">
                                                            <Plane className="w-5 h-5 text-primary" />
                                                        </div>
                                                        <div>
                                                            <div className="font-bold">{session.callsign}</div>
                                                            <div className="text-xs text-muted-foreground">
                                                                {session.departure} → {session.arrival}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-sm font-semibold">{session.duration_minutes}m</div>
                                                        <div className="text-xs text-muted-foreground">
                                                            {format(new Date(session.end_time), 'MMM d, yyyy')}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-12 text-muted-foreground">
                                            No recent flight sessions found.
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Stats Sidebar */}
                    <div className="space-y-6">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5" />
                                    Pilot Profile
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Favorite Aircraft</span>
                                        <span className="font-semibold">{stats?.favorite_aircraft || '---'}</span>
                                    </div>
                                    <Separator className="opacity-50" />
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Last Seen</span>
                                        <span className="font-semibold">
                                            {stats?.last_flight ? format(new Date(stats.last_flight), 'MMM d, HH:mm') : '---'}
                                        </span>
                                    </div>
                                    <Separator className="opacity-50" />
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Member Since</span>
                                        <span className="font-semibold">---</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="gradient-premium p-6 rounded-xl text-white space-y-4">
                            <h3 className="font-bold text-lg">PRO Analytics</h3>
                            <p className="text-sm opacity-90">
                                Unlock detailed flight tracking, fuel efficiency analysis, and visual route replays.
                            </p>
                            <Button variant="secondary" className="w-full">
                                Upgrade Now
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
