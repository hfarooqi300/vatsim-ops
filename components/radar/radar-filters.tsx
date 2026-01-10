'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Filter, X, Plane, Radio } from 'lucide-react';

export function RadarFilters() {
    const { filters, setFilters, resetFilters } = useAppStore();
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <Card className="glass-card">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Filter className="w-5 h-5" />
                        Filters
                    </CardTitle>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {isExpanded ? 'Collapse' : 'Expand'}
                    </Button>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search callsign, CID, airport..."
                        value={filters.searchQuery}
                        onChange={(e) => setFilters({ searchQuery: e.target.value })}
                        className="pl-10"
                    />
                    {filters.searchQuery && (
                        <button
                            onClick={() => setFilters({ searchQuery: '' })}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {isExpanded && (
                    <>
                        {/* Display toggles */}
                        <div className="space-y-3 pt-2 border-t border-border">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Plane className="w-4 h-4 text-blue-500" />
                                    <Label htmlFor="show-pilots">Show Pilots</Label>
                                </div>
                                <Switch
                                    id="show-pilots"
                                    checked={filters.showPilots}
                                    onCheckedChange={(checked) => setFilters({ showPilots: checked })}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Radio className="w-4 h-4 text-green-500" />
                                    <Label htmlFor="show-controllers">Show ATC</Label>
                                </div>
                                <Switch
                                    id="show-controllers"
                                    checked={filters.showControllers}
                                    onCheckedChange={(checked) => setFilters({ showControllers: checked })}
                                />
                            </div>
                        </div>

                        {/* Altitude filters */}
                        <div className="space-y-3 pt-2 border-t border-border">
                            <Label className="text-sm font-semibold">Altitude Range</Label>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <Label htmlFor="min-alt" className="text-xs text-muted-foreground">
                                        Min (ft)
                                    </Label>
                                    <Input
                                        id="min-alt"
                                        type="number"
                                        value={filters.minAltitude}
                                        onChange={(e) => setFilters({ minAltitude: parseInt(e.target.value) || 0 })}
                                        className="mt-1"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="max-alt" className="text-xs text-muted-foreground">
                                        Max (ft)
                                    </Label>
                                    <Input
                                        id="max-alt"
                                        type="number"
                                        value={filters.maxAltitude}
                                        onChange={(e) => setFilters({ maxAltitude: parseInt(e.target.value) || 60000 })}
                                        className="mt-1"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Flight status */}
                        <div className="space-y-3 pt-2 border-t border-border">
                            <Label className="text-sm font-semibold">Flight Status</Label>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="only-grounded" className="text-sm">Only Grounded</Label>
                                <Switch
                                    id="only-grounded"
                                    checked={filters.onlyGrounded}
                                    onCheckedChange={(checked) => {
                                        setFilters({
                                            onlyGrounded: checked,
                                            onlyAirborne: checked ? false : filters.onlyAirborne
                                        });
                                    }}
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="only-airborne" className="text-sm">Only Airborne</Label>
                                <Switch
                                    id="only-airborne"
                                    checked={filters.onlyAirborne}
                                    onCheckedChange={(checked) => {
                                        setFilters({
                                            onlyAirborne: checked,
                                            onlyGrounded: checked ? false : filters.onlyGrounded
                                        });
                                    }}
                                />
                            </div>
                        </div>

                        {/* Reset button */}
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={resetFilters}
                        >
                            Reset All Filters
                        </Button>
                    </>
                )}
            </CardContent>
        </Card>
    );
}
