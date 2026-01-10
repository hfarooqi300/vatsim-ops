'use client';

import { useAppStore } from '@/lib/store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Search, X, Plane, Radio, ChevronDown, ChevronUp } from 'lucide-react';

export function RadarFilters() {
    const { filters, setFilters, resetFilters } = useAppStore();

    return (
        <div className="space-y-8">
            {/* Search Section */}
            <div className="space-y-3">
                <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-1">Find Flight</Label>
                <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                    <Input
                        placeholder="Callsign or Pilot ID"
                        value={filters.searchQuery}
                        onChange={(e) => setFilters({ searchQuery: e.target.value.toUpperCase() })}
                        className="pl-11 h-12 bg-secondary/30 border-border/50 rounded-2xl text-sm font-medium placeholder:font-normal"
                    />
                    {filters.searchQuery && (
                        <button
                            onClick={() => setFilters({ searchQuery: '' })}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 hover:bg-secondary rounded-full transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Display Layers */}
            <div className="space-y-4">
                <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-1">Map Layers</Label>
                <div className="space-y-2">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/20 border border-border/40 hover:bg-secondary/30 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-aviation-blue/10 rounded-xl">
                                <Plane className="w-4 h-4 text-aviation-blue" />
                            </div>
                            <span className="text-sm font-bold">Show Pilots</span>
                        </div>
                        <Switch
                            checked={filters.showPilots}
                            onCheckedChange={(checked) => setFilters({ showPilots: checked })}
                        />
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/20 border border-border/40 hover:bg-secondary/30 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-aviation-green/10 rounded-xl">
                                <Radio className="w-4 h-4 text-aviation-green" />
                            </div>
                            <span className="text-sm font-bold">Show ATC</span>
                        </div>
                        <Switch
                            checked={filters.showControllers}
                            onCheckedChange={(checked) => setFilters({ showControllers: checked })}
                        />
                    </div>
                </div>
            </div>

            {/* Altitude Controls */}
            <div className="space-y-4">
                <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-1">Altitude Range (ft)</Label>
                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <Input
                            type="number"
                            value={filters.minAltitude}
                            onChange={(e) => setFilters({ minAltitude: parseInt(e.target.value) || 0 })}
                            className="h-10 bg-secondary/20 border-border/40 rounded-xl text-xs font-bold px-4"
                            placeholder="Min"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Input
                            type="number"
                            value={filters.maxAltitude}
                            onChange={(e) => setFilters({ maxAltitude: parseInt(e.target.value) || 60000 })}
                            className="h-10 bg-secondary/20 border-border/40 rounded-xl text-xs font-bold px-4"
                            placeholder="Max"
                        />
                    </div>
                </div>
            </div>

            {/* Flight Phase */}
            <div className="space-y-4">
                <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-1">Flight Status</Label>
                <div className="grid grid-cols-2 gap-3">
                    <Button
                        variant={filters.onlyAirborne ? "secondary" : "outline"}
                        className={`h-11 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${filters.onlyAirborne ? 'bg-aviation-blue/10 text-aviation-blue border-aviation-blue/30' : 'border-border/40'}`}
                        onClick={() => setFilters({ onlyAirborne: !filters.onlyAirborne, onlyGrounded: false })}
                    >
                        Airborne
                    </Button>
                    <Button
                        variant={filters.onlyGrounded ? "secondary" : "outline"}
                        className={`h-11 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${filters.onlyGrounded ? 'bg-aviation-amber/10 text-aviation-amber border-aviation-amber/30' : 'border-border/40'}`}
                        onClick={() => setFilters({ onlyGrounded: !filters.onlyGrounded, onlyAirborne: false })}
                    >
                        On Ground
                    </Button>
                </div>
            </div>

            <Button
                variant="ghost"
                className="w-full h-10 text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-xl transition-all"
                onClick={resetFilters}
            >
                Clear All Filters
            </Button>
        </div>
    );
}
