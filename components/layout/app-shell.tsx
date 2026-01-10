'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Plane,
    LayoutDashboard,
    Search,
    BarChart3,
    Settings,
    Wifi,
    Clock,
    User,
    Shield,
    Globe,
    ChevronRight
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { useRadarWebSocket } from '@/hooks/use-radar-websocket';
import { UserNav } from '@/components/auth/user-nav';
import { useAuth } from '@/components/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface SidebarItemProps {
    href: string;
    icon: React.ElementType;
    label: string;
    active: boolean;
}

function SidebarItem({ href, icon: Icon, label, active }: SidebarItemProps) {
    return (
        <Link href={href}>
            <div className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 group relative",
                active
                    ? "bg-primary/10 text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/30"
            )}>
                <Icon className={cn("w-5 h-5 transition-transform duration-300 group-hover:scale-110", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                <span className="text-[14px] font-semibold leading-none tracking-tight">{label}</span>
                {active && (
                    <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-4 bg-primary rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                )}
            </div>
        </Link>
    );
}

export function AppShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { pilots, controllers, wsConnected, user } = useAppStore();
    const { signInWithGoogle } = useAuth();
    const [zuluTime, setZuluTime] = React.useState(new Date());

    useRadarWebSocket();

    React.useEffect(() => {
        const timer = setInterval(() => setZuluTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const navItems = [
        { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { href: '/radar', icon: Globe, label: 'Radar' },
        { href: '/stats/search', icon: Search, label: 'Search' },
        { href: `/stats/${user?.cid || 'me'}`, icon: BarChart3, label: 'Activity' },
        { href: '/settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-0 md:p-6 lg:p-10 font-sans selection:bg-aviation-blue/30">
            {/* The Constrained Application Window (Card-based UI) */}
            <div className="w-full max-w-[1600px] h-full md:h-[calc(100vh-3rem)] lg:h-[calc(100vh-5rem)] bg-[#121214] border border-white/[0.08] rounded-none md:rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row shadow-black/80">

                {/* Lateral Sidebar (Integrated) */}
                <aside className="w-full md:w-72 bg-white/[0.02] border-r border-white/[0.05] flex flex-col z-20 shrink-0">
                    <div className="p-8 h-24 flex items-center justify-between md:justify-start gap-4">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-11 h-11 bg-white flex items-center justify-center rounded-[0.9rem] shadow-xl transition-transform duration-500 group-hover:rotate-[360deg]">
                                <Plane className="w-6 h-6 text-[#121214]" strokeWidth={2.5} />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold tracking-tight text-lg leading-tight">VATSIM</span>
                                <span className="font-bold tracking-[0.2em] text-[10px] text-muted-foreground uppercase leading-none">Operations</span>
                            </div>
                        </Link>
                    </div>

                    <div className="flex-1 px-4 py-4 space-y-10 overflow-y-auto">
                        <nav className="space-y-1.5">
                            {navItems.map((item) => (
                                <SidebarItem
                                    key={item.href}
                                    {...item}
                                    active={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))}
                                />
                            ))}
                        </nav>

                        <div className="px-2">
                            <div className="bg-white/[0.03] rounded-3xl p-5 border border-white/[0.05] space-y-4">
                                {user ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center overflow-hidden">
                                            {user.avatar_url ? (
                                                <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <User className="w-5 h-5 text-muted-foreground" />
                                            )}
                                        </div>
                                        <div className="flex flex-col min-w-0">
                                            <span className="text-sm font-bold truncate">{user.name?.split(' ')[0] || 'Operator'}</span>
                                            <Badge variant="outline" className="text-[9px] px-1.5 h-4 bg-white/[0.05] border-0 text-muted-foreground">ID: {user.cid}</Badge>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1">Access Tier</p>
                                        <Button variant="outline" size="sm" onClick={() => signInWithGoogle()} className="w-full h-10 rounded-2xl text-[13px] font-bold bg-white/[0.02] border-white/[0.1] hover:bg-white/[0.05]">
                                            Connect Profile
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <Link href="/settings" className="block group">
                            <div className="bg-gradient-to-br from-aviation-blue to-aviation-cyan p-5 rounded-[2rem] shadow-lg shadow-aviation-blue/20 transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-aviation-blue/30 active:scale-[0.98]">
                                <div className="flex items-center gap-3 mb-2">
                                    <Shield className="w-4 h-4 text-[#121214]" />
                                    <span className="text-[11px] font-extrabold text-[#121214] uppercase tracking-widest">
                                        {user?.is_premium ? 'PRO Active' : 'Go Premium'}
                                    </span>
                                </div>
                                <p className="text-[12px] text-[#121214] font-bold leading-snug">
                                    {user?.is_premium ? 'Advanced telemetry active.' : 'Unlock real-time push alerts and history.'}
                                </p>
                            </div>
                        </Link>
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col min-w-0 bg-[#121214]">
                    {/* Header Bar (Integrated) */}
                    <header className="h-24 px-8 md:px-12 flex items-center justify-between shrink-0 z-10 border-b border-white/[0.05]">
                        <div className="flex items-center gap-8 lg:gap-14">
                            <div className="flex items-center gap-2.5 px-4 py-2 bg-white/[0.03] rounded-full border border-white/[0.05]">
                                <div className={cn("w-1.5 h-1.5 rounded-full", wsConnected ? 'bg-aviation-green shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-aviation-red')} />
                                <span className="text-[10px] font-extrabold uppercase tracking-tight text-white/60">
                                    {wsConnected ? 'Network Live' : 'Offline'}
                                </span>
                            </div>

                            <div className="hidden lg:flex items-center gap-12">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase tracking-widest text-[#52525b] font-extrabold mb-1">Network Time</span>
                                    <div className="flex items-center gap-2.5">
                                        <Clock className="w-4 h-4 text-aviation-blue" />
                                        <span className="text-lg font-bold tracking-tight text-white/90">{format(zuluTime, 'HH:mm:ss')} Z</span>
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase tracking-widest text-[#52525b] font-extrabold mb-1">Global Traffic</span>
                                    <div className="flex items-center gap-2.5">
                                        <Plane className="w-4 h-4 text-aviation-cyan" />
                                        <span className="text-lg font-bold tracking-tight text-white/90">{pilots.length.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <UserNav />
                        </div>
                    </header>

                    {/* Content Component Canvas */}
                    <main className="flex-1 overflow-auto relative scrollbar-hide">
                        <div className="mx-auto w-full px-8 md:px-12 py-10">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
