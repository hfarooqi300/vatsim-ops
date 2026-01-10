'use client';

import React from 'react';
import Link from 'next/link';
import {
  Plane,
  Search,
  BarChart3,
  Globe,
  ChevronRight,
  Map as MapIcon,
  ArrowUpRight,
  Activity,
  Shield
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const { pilots, controllers, user } = useAppStore();

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-1000 px-4">
      {/* 1. Identity & Welcome Segment */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-6">
        <div className="space-y-3">
          <Badge className="bg-white/5 text-aviation-blue border-white/10 rounded-full px-4 h-6 text-[10px] font-black tracking-widest uppercase">
            {user?.is_premium ? 'PRO COMMAND CENTER' : 'OPERATOR PORTAL'}
          </Badge>
          <h1 className="text-6xl font-black tracking-tighter leading-none italic">
            {user?.name ? `Hello, ${user.name.split(' ')[0]}.` : 'Welcome back.'}
          </h1>
          <p className="text-muted-foreground font-bold tracking-tight text-lg opacity-80">
            Global network telemetry is nominal.
          </p>
        </div>

        <div className="flex gap-4">
          <Link href="/radar">
            <Button className="h-14 px-8 rounded-2xl bg-white text-black font-black text-sm uppercase tracking-widest shadow-2xl transition-all hover:scale-[1.05] active:scale-[0.95] gap-3">
              Launch Radar
              <MapIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* 2. Visual Modular Grid */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-20">

        {/* Network Pulse (Main Module) */}
        <div className="md:col-span-8 group">
          <div className="h-full bg-white/[0.02] border border-white/[0.05] rounded-[3rem] p-10 flex flex-col justify-between hover:bg-white/[0.04] transition-all shadow-xl">
            <div className="space-y-2">
              <span className="text-[10px] font-black text-aviation-blue tracking-[0.3em] uppercase">Network Pulse</span>
              <h2 className="text-4xl font-black tracking-tighter">Live Traffic Matrix</h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-10">
              <DataTile icon={Plane} label="Pilots" value={pilots.length} color="text-aviation-blue" />
              <DataTile icon={Globe} label="Stations" value={controllers.length} color="text-aviation-green" />
              <DataTile icon={Activity} label="Airborne" value={pilots.filter(p => p.groundspeed > 50).length} color="text-aviation-cyan" />
              <DataTile icon={Shield} label="Controlled" value={controllers.filter(c => c.facility >= 3).length} color="text-aviation-amber" />
            </div>

            <div className="flex gap-4 pt-4">
              <Link href="/radar" className="flex-1">
                <Button variant="outline" className="w-full h-12 rounded-2xl border-white/10 hover:bg-white/5 font-bold gap-2">
                  View Full Map
                  <ChevronRight className="w-4 h-4 opacity-30" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* intelligence / Personal Column */}
        <div className="md:col-span-4 space-y-6">
          {/* Quick Intel Search */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-[3rem] p-8 space-y-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-aviation-cyan/10 rounded-2xl flex items-center justify-center">
                <Search className="w-6 h-6 text-aviation-cyan" />
              </div>
              <div>
                <h3 className="font-black text-xl tracking-tight">Intelligence</h3>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Dossier Access</p>
              </div>
            </div>
            <Link href="/stats/search">
              <Button variant="secondary" className="w-full h-12 rounded-2xl bg-white/5 border-white/5 font-bold hover:bg-white/10">
                Search Database
              </Button>
            </Link>
          </div>

          {/* Profile Glance */}
          <div className="bg-gradient-to-br from-aviation-blue/5 to-transparent border border-white/[0.08] rounded-[3rem] p-8 space-y-6 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 -rotate-12 transition-transform group-hover:rotate-0 duration-700">
              <BarChart3 className="w-24 h-24 text-aviation-blue" />
            </div>
            <div className="relative z-10 space-y-4">
              <h3 className="font-black text-xl tracking-tight">Your Activity</h3>
              {!user ? (
                <p className="text-sm font-medium text-muted-foreground opacity-60">Authentication required for analytics.</p>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-3xl font-black tracking-tighter">PRO</span>
                    <Badge className="bg-aviation-blue/10 text-aviation-blue border-0 h-5 px-2 text-[9px] font-black tracking-widest uppercase">Verified</Badge>
                  </div>
                  <Link href={`/stats/${user.cid}`}>
                    <Button className="w-full h-12 rounded-2xl bg-white text-black font-black text-xs uppercase tracking-widest shadow-lg">
                      Open Dossier
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-6 opacity-20 px-4">
        <span className="text-[10px] font-black uppercase tracking-[0.5em]">VATSIM OPS // ADVANCED AVIATION INTEL</span>
        <div className="flex items-center gap-8 text-[9px] font-bold uppercase tracking-[0.5em]">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Status</span>
        </div>
      </footer>
    </div>
  );
}

function DataTile({ icon: Icon, label, value, color }: any) {
  return (
    <div className="space-y-2 group/tile">
      <div className="flex items-center gap-2">
        <Icon className={cn("w-3.5 h-3.5", color)} />
        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover/tile:text-white transition-colors">
          {label}
        </span>
      </div>
      <div className="text-4xl font-black tracking-tighter tabular-nums">{value.toLocaleString()}</div>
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
