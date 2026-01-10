'use client';

import React from 'react';
import Link from 'next/link';
import {
    Plane,
    Globe,
    Shield,
    Zap,
    BarChart3,
    ArrowRight,
    ChevronRight,
    Star,
    Map as MapIcon,
    Bell,
    Layers,
    History
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function MarketingLandingPage() {
    return (
        <div className="min-h-screen bg-[#09090b] text-white overflow-hidden selection:bg-aviation-blue/30 font-sans">
            {/* Minimal Sticky Nav */}
            <nav className="fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between border-b border-white/[0.05] bg-[#09090b]/80 backdrop-blur-xl">
                <div className="flex items-center gap-3 group px-4">
                    <div className="w-9 h-9 bg-white flex items-center justify-center rounded-lg shadow-xl shrink-0">
                        <Plane className="w-5 h-5 text-[#09090b]" strokeWidth={2.5} />
                    </div>
                    <span className="font-bold tracking-tight text-lg">VATSIM Ops</span>
                </div>
                <div className="flex items-center gap-4 px-4">
                    <Link href="/dashboard">
                        <Button variant="ghost" className="text-sm font-semibold hover:bg-white/[0.05]">Login</Button>
                    </Link>
                    <Link href="/dashboard">
                        <Button className="bg-white text-black hover:bg-white/90 rounded-full px-6 h-10 text-sm font-bold shadow-lg shadow-white/5 transition-all hover:scale-[1.05] active:scale-[0.95]">
                            Open Dashboard
                        </Button>
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-48 pb-32 px-6 flex flex-col items-center text-center overflow-hidden">
                {/* Background Glows */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-aviation-blue/10 blur-[120px] rounded-full -translate-y-1/2" />

                <div className="relative z-10 max-w-4xl space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="space-y-6">
                        <div className="flex justify-center">
                            <Badge className="bg-white/[0.05] text-aviation-blue border-white/[0.1] rounded-full px-4 h-7 text-[10px] font-bold tracking-[0.2em] uppercase">
                                Precision Aviation Intelligence
                            </Badge>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] text-balance">
                            The New Standard for <span className="text-aviation-blue italic">VATSIM</span> Awareness.
                        </h1>
                        <p className="max-w-xl mx-auto text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
                            A high-fidelity situational awareness platform for serious sim pilots.
                            Live telemetry, intelligent alerts, and dossier-level analytics.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/dashboard">
                            <Button className="h-16 px-10 rounded-full text-lg font-bold bg-white text-black hover:bg-white/90 shadow-2xl shadow-white/10 gap-3 group transition-all hover:scale-[1.03]">
                                Launch Experience
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href="#features">
                            <Button variant="outline" className="h-16 px-10 rounded-full text-lg font-bold border-white/[0.1] hover:bg-white/[0.05]">
                                Explore Capabilities
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Hero Proof Image (Placeholder/Mini Map mockup) */}
                <div className="mt-24 relative max-w-6xl mx-auto p-4 bg-white/[0.02] border border-white/[0.08] rounded-[2.5rem] shadow-2xl animate-in zoom-in-95 duration-1000 [perspective:2000px]">
                    <div className="bg-[#121214] rounded-[1.8rem] overflow-hidden aspect-[16/9] flex items-center justify-center relative shadow-black shadow-2xl">
                        {/* Static Map Mockup with Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-aviation-blue/5 to-transparent opacity-50" />
                        <Globe className="w-48 h-48 opacity-10 absolute animate-pulse-glow" />
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-aviation-green animate-pulse" />
                                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">LIVE TELEMETRY STREAMING</span>
                            </div>
                            <h2 className="text-2xl font-bold italic opacity-40">Tactical Display Preview</h2>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Storytelling Section */}
            <section id="features" className="py-32 px-6 max-w-7xl mx-auto space-y-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                    <div className="space-y-8">
                        <div className="w-16 h-16 bg-aviation-blue/10 rounded-2xl flex items-center justify-center">
                            <Globe className="w-8 h-8 text-aviation-blue" />
                        </div>
                        <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                            Global Awareness. <br /> Zero Compromise.
                        </h3>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Monitor the entire VATSIM network with a zero-latency tactical display.
                            Our engine processes millions of updates daily to provide the highest
                            fidelity traffic data available to simmers.
                        </p>
                        <div className="space-y-4">
                            {[
                                'High-density aircraft telemetry',
                                'Active ATC sector visualization',
                                'Intelligent airport health indicators'
                            ].map(text => (
                                <div key={text} className="flex items-center gap-3 font-semibold text-sm">
                                    <div className="p-1 bg-aviation-blue/20 rounded-md">
                                        <ChevronRight className="w-3 h-3 text-aviation-blue" />
                                    </div>
                                    {text}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white/[0.02] border border-white/[0.1] rounded-[3rem] p-10 h-[500px] relative overflow-hidden group">
                        <div className="absolute inset-0 bg-aviation-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="h-full border border-white/[0.05] rounded-2xl bg-[#09090b]/50 p-6 space-y-4 relative z-10">
                            <div className="flex justify-between items-center border-b border-white/[0.05] pb-4">
                                <span className="text-[10px] font-bold tracking-widest opacity-40 uppercase">Dossier Beta-4</span>
                                <Badge className="bg-aviation-blue/20 text-aviation-blue border-0 h-4 text-[8px]">PRO ACCESS</Badge>
                            </div>
                            <div className="space-y-6 pt-4">
                                <div className="h-4 w-3/4 bg-white/5 rounded-full animate-pulse" />
                                <div className="h-24 w-full bg-white/[0.02] rounded-2xl border border-white/[0.05] flex items-center justify-center">
                                    <BarChart3 className="w-8 h-8 text-muted-foreground opacity-20" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="h-12 bg-white/5 rounded-xl" />
                                    <div className="h-12 bg-white/5 rounded-xl" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                    <div className="bg-white/[0.02] border border-white/[0.1] rounded-[3rem] p-10 h-[500px] order-2 md:order-1 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-aviation-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="h-full border border-white/[0.05] rounded-2xl bg-[#09090b]/50 p-6 flex flex-col justify-center gap-12 relative z-10">
                            <div className="flex flex-col items-center gap-4 text-center">
                                <Bell className="w-12 h-12 text-aviation-cyan animate-pulse-glow" />
                                <div className="space-y-2">
                                    <span className="text-xs font-bold text-aviation-cyan uppercase tracking-widest">Alerts Engine</span>
                                    <p className="text-muted-foreground text-sm max-w-[200px]">Real-time push notifications for your favorites</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-8 order-1 md:order-2">
                        <div className="w-16 h-16 bg-aviation-cyan/10 rounded-2xl flex items-center justify-center">
                            <Zap className="w-8 h-8 text-aviation-cyan" />
                        </div>
                        <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                            Intelligence, Delivered.
                        </h3>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Never miss a departure or a control login. Our custom alerting logic
                            pivots data into action, delivering cross-platform notifications
                            the moment events happen on the network.
                        </p>
                        <div className="space-y-4">
                            {[
                                'Cross-platform mobile push alerts',
                                'Custom trigger logic for CID monitoring',
                                'Unlimited followed pilots and stations'
                            ].map(text => (
                                <div key={text} className="flex items-center gap-3 font-semibold text-sm">
                                    <div className="p-1 bg-aviation-cyan/20 rounded-md">
                                        <ChevronRight className="w-3 h-3 text-aviation-cyan" />
                                    </div>
                                    {text}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Comparison Section */}
            <section className="py-48 px-6 bg-gradient-to-b from-transparent to-white/[0.02]">
                <div className="max-w-5xl mx-auto space-y-24 text-center">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Choose Your Tier.</h2>
                        <p className="text-muted-foreground font-medium text-lg">Simple, transparent access to the network intelligence.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                        {/* Member Tier */}
                        <div className="bg-white/[0.02] border border-white/[0.08] p-12 rounded-[3.5rem] flex flex-col justify-between hover:bg-white/[0.04] transition-all">
                            <div className="space-y-10">
                                <div className="space-y-2">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.3em]">STANDARD ACCESS</span>
                                    <h4 className="text-3xl font-extrabold">Member</h4>
                                </div>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-6xl font-black tracking-tighter">$0</span>
                                    <span className="text-muted-foreground font-bold italic">forever</span>
                                </div>
                                <ul className="space-y-5">
                                    {['Global Live Radar', 'Basic Pilot Search', 'Status Dashboards', '3 Followed Items'].map(item => (
                                        <li key={item} className="flex items-center gap-4 text-sm font-semibold opacity-70">
                                            <div className="w-1.5 h-1.5 rounded-full bg-aviation-blue" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Link href="/dashboard" className="mt-12">
                                <Button className="w-full h-14 rounded-3xl font-bold bg-white/[0.05] border border-white/[0.1] hover:bg-white/[0.1]">
                                    Get Started
                                </Button>
                            </Link>
                        </div>

                        {/* PRO Tier */}
                        <div className="bg-white/[0.03] border border-aviation-blue/20 p-12 rounded-[3.5rem] flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-aviation-blue/5">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Zap className="w-32 h-32 text-aviation-blue" />
                            </div>
                            <div className="space-y-10 relative z-10">
                                <div className="space-y-2">
                                    <Badge className="bg-aviation-blue text-black border-0 rounded-full px-3 h-5 text-[9px] font-black tracking-widest mb-2 uppercase">ELITE ACCESS</Badge>
                                    <h4 className="text-4xl font-extrabold text-white">PRO Tier</h4>
                                </div>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-6xl font-black tracking-tighter text-aviation-blue">$5.00</span>
                                    <span className="text-muted-foreground font-bold italic">per month</span>
                                </div>
                                <ul className="space-y-5">
                                    {[
                                        'Real-time Mobile Push Alerts',
                                        'Unlimited Followed Targets',
                                        'Historical Flight Replays',
                                        'Dossier Analytical Tools',
                                        'Priority Data Refresh'
                                    ].map(item => (
                                        <li key={item} className="flex items-center gap-4 text-sm font-bold text-white/90">
                                            <div className="w-1.5 h-1.5 rounded-full bg-aviation-blue shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Link href="/dashboard" className="mt-12">
                                <Button className="w-full h-14 rounded-3xl font-bold bg-aviation-blue text-black hover:bg-aviation-blue/90 shadow-xl shadow-aviation-blue/20 transition-all hover:scale-[1.02]">
                                    Go PRO Now
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA Footer */}
            <section className="py-48 px-6 text-center space-y-12">
                <div className="max-w-2xl mx-auto space-y-6">
                    <h2 className="text-5xl font-black tracking-tighter leading-none italic">Experience the Network Like Never Before.</h2>
                    <p className="text-muted-foreground text-lg">Join thousands of sim pilots tracking every mile with VATSIM Ops.</p>
                </div>
                <Link href="/dashboard">
                    <Button className="h-16 px-12 rounded-full text-xl font-bold bg-white text-black hover:bg-white/90 shadow-2xl transition-all hover:scale-[1.05]">
                        Launch App
                    </Button>
                </Link>

                <footer className="pt-32 opacity-20 flex flex-col items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-white flex items-center justify-center rounded-md">
                            <Plane className="w-3 h-3 text-black" strokeWidth={3} />
                        </div>
                        <span className="font-bold tracking-tight text-sm">VATSIM Ops</span>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.5em]">VATSIM OPS // ADVANCED AVIATION INTEL</p>
                </footer>
            </section>
        </div>
    );
}
