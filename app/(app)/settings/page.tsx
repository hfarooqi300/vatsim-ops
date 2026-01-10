'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    User as UserIcon,
    Bell,
    CreditCard,
    Shield,
    Smartphone,
    Mail,
    Lock,
    ExternalLink,
    Check,
    ChevronRight,
    Zap
} from 'lucide-react';
import { createCheckoutSession, createPortalSession } from '@/lib/actions/stripe';
import { updateUserProfile } from '@/lib/actions/user';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
    const { user, setUser } = useAppStore();
    const [name, setName] = React.useState(user?.name || '');
    const [cid, setCid] = React.useState(user?.cid?.toString() || '');
    const [isUpdating, setIsUpdating] = React.useState(false);

    React.useEffect(() => {
        if (user) {
            setName(user.name || '');
            setCid(user.cid?.toString() || '');
        }
    }, [user]);

    const handleUpdateProfile = async () => {
        setIsUpdating(true);
        try {
            const updatedUser = await updateUserProfile(name, parseInt(cid) || 0);
            setUser(updatedUser);
            alert('Profile updated successfully');
        } catch (error) {
            console.error('Failed to update profile:', error);
            alert('Failed to update profile');
        } finally {
            setIsUpdating(false);
        }
    };

    if (!user) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-8 space-y-6 text-center">
                <div className="w-20 h-20 bg-secondary rounded-[2rem] flex items-center justify-center shadow-lg">
                    <Lock className="w-10 h-10 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Access Restricted</h2>
                    <p className="text-muted-foreground text-lg">Please sign in to configure your personal flight dashboard.</p>
                </div>
                <Button className="h-12 px-8 rounded-2xl font-bold shadow-lg shadow-primary/20">
                    Sign In to Continue
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-6 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Page Header */}
            <header className="space-y-4 max-w-2xl px-2">
                <h1 className="text-5xl font-extrabold tracking-tight">Account Settings</h1>
                <p className="text-muted-foreground text-lg leading-relaxed">
                    Manage your profile, communication preferences, and subscription details.
                </p>
            </header>

            <Tabs defaultValue="profile" className="space-y-8">
                <TabsList className="bg-secondary/30 p-1 rounded-[1.5rem] border border-border/50 h-14 w-full md:w-auto overflow-x-auto overflow-y-hidden">
                    <TabsTrigger value="profile" className="rounded-2xl h-11 px-6 text-sm font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg">
                        Profile
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="rounded-2xl h-11 px-6 text-sm font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg">
                        Notifications
                    </TabsTrigger>
                    <TabsTrigger value="subscription" className="rounded-2xl h-11 px-6 text-sm font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg">
                        Subscription
                    </TabsTrigger>
                </TabsList>

                {/* Profile Section */}
                <TabsContent value="profile" className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="bg-card/40 backdrop-blur-md border-border/40 shadow-xl rounded-[2.5rem] p-6 hover:shadow-2xl transition-all">
                            <CardHeader>
                                <CardTitle className="text-xl font-bold flex items-center gap-3">
                                    <div className="p-2.5 bg-aviation-blue/10 rounded-xl">
                                        <UserIcon className="w-5 h-5 text-aviation-blue" />
                                    </div>
                                    Personal Identity
                                </CardTitle>
                                <CardDescription>Your public presence on the platform</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-4">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name</Label>
                                        <Input
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="h-12 bg-secondary/30 border-border/50 rounded-2xl px-5 font-medium"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">VATSIM CID</Label>
                                        <Input
                                            value={cid}
                                            onChange={(e) => setCid(e.target.value.replace(/\D/g, ''))}
                                            className="h-12 bg-secondary/30 border-border/50 rounded-2xl px-5 font-mono"
                                        />
                                    </div>
                                </div>
                                <Button
                                    className="w-full h-12 rounded-2xl font-bold shadow-lg shadow-primary/20"
                                    onClick={handleUpdateProfile}
                                    disabled={isUpdating}
                                >
                                    {isUpdating ? 'Updating...' : 'Update Profile'}
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="bg-card/40 backdrop-blur-md border-border/40 shadow-xl rounded-[2.5rem] p-6 hover:shadow-2xl transition-all">
                            <CardHeader>
                                <CardTitle className="text-xl font-bold flex items-center gap-3">
                                    <div className="p-2.5 bg-aviation-cyan/10 rounded-xl">
                                        <Shield className="w-5 h-5 text-aviation-cyan" />
                                    </div>
                                    Security & Auth
                                </CardTitle>
                                <CardDescription>Authentication and access controls</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-4">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 rounded-3xl bg-secondary/30 border border-border/40">
                                        <div className="flex items-center gap-3">
                                            <Mail className="w-4 h-4 text-muted-foreground" />
                                            <span className="text-sm font-medium">{user.email}</span>
                                        </div>
                                        <Badge variant="outline" className="rounded-lg bg-aviation-green/10 text-aviation-green border-aviation-green/30">Verified</Badge>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed px-1">
                                        Secondary authentication factors can be managed via your Google account link.
                                    </p>
                                </div>
                                <Button variant="secondary" className="w-full h-12 rounded-2xl font-bold">Manage Auth Link</Button>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                {/* Notifications Section */}
                <TabsContent value="notifications" className="space-y-8">
                    <Card className="bg-card/40 backdrop-blur-md border-border/40 shadow-xl rounded-[2.5rem] p-8 max-w-3xl mx-auto">
                        <CardHeader className="text-center space-y-4">
                            <div className="w-16 h-16 bg-aviation-amber/10 rounded-[2rem] flex items-center justify-center mx-auto shadow-inner">
                                <Bell className="w-8 h-8 text-aviation-amber" />
                            </div>
                            <div className="space-y-1">
                                <CardTitle className="text-3xl font-extrabold tracking-tight">Stay Connected</CardTitle>
                                <CardDescription className="text-lg">Real-time alerts for your followed pilots and stations</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-10 pt-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between group">
                                        <div className="space-y-0.5">
                                            <Label className="text-sm font-bold">Network Alerts</Label>
                                            <p className="text-xs text-muted-foreground">Flights going online/offline</p>
                                        </div>
                                        <Switch defaultChecked />
                                    </div>
                                    <div className="flex items-center justify-between group">
                                        <div className="space-y-0.5">
                                            <Label className="text-sm font-bold">Station Updates</Label>
                                            <p className="text-xs text-muted-foreground">ATC control changes</p>
                                        </div>
                                        <Switch defaultChecked />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-center justify-between group">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <Label className="text-sm font-bold">Mobile Push</Label>
                                                {!user.is_premium && <Badge className="bg-aviation-cyan/20 text-aviation-cyan border-aviation-cyan/30 rounded-md text-[8px] h-4">PRO</Badge>}
                                            </div>
                                            <p className="text-xs text-muted-foreground text-pretty">Real-time smartphone delivery</p>
                                        </div>
                                        <Switch disabled={!user.is_premium} />
                                    </div>
                                    <div className="flex items-center justify-between group">
                                        <div className="space-y-1">
                                            <Label className="text-sm font-bold">Browser Push</Label>
                                            <p className="text-xs text-muted-foreground">Desktop system notifications</p>
                                        </div>
                                        <Switch />
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 bg-secondary/30 rounded-[2rem] border border-dashed border-border flex items-center gap-4 justify-center">
                                <Smartphone className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm font-medium text-muted-foreground">App push registration status: <span className="text-aviation-green font-bold">Active</span></span>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Subscription Section */}
                <TabsContent value="subscription" className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {/* Member Tier Card */}
                        <Card className={cn(
                            "bg-white/[0.02] border border-white/[0.05] shadow-xl rounded-[3rem] p-10 flex flex-col justify-between group transition-all duration-500",
                            !user.is_premium && "ring-2 ring-white/10"
                        )}>
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground opacity-50">Standard Tier</span>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-6xl font-black tracking-tighter text-white/90">$0</span>
                                        <span className="text-muted-foreground font-bold text-sm tracking-tight opacity-40">/mo</span>
                                    </div>
                                    <p className="text-sm font-bold text-muted-foreground tracking-tight leading-relaxed">
                                        Essential network monitoring tools for every virtual pilot.
                                    </p>
                                </div>

                                <Separator className="opacity-5" />

                                <ul className="space-y-4">
                                    {[
                                        'Global Radar Access',
                                        'Live Network Dashboards',
                                        'Pilot Search Engine',
                                        'Active ATC Overlays'
                                    ].map(feature => (
                                        <li key={feature} className="flex items-center gap-3 text-sm font-bold tracking-tight text-white/70">
                                            <div className="w-5 h-5 rounded-lg bg-white/5 flex items-center justify-center">
                                                <Check className="w-3 h-3 text-white/40" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Button variant="secondary" className="mt-12 h-14 rounded-2xl font-black text-xs uppercase tracking-widest bg-white/5 text-muted-foreground border-white/5 disabled:opacity-30" disabled={!user.is_premium}>
                                {user.is_premium ? 'Downgrade' : 'Current Active Plan'}
                            </Button>
                        </Card>

                        {/* PRO Tier Card */}
                        <Card className={cn(
                            "bg-white/[0.03] border border-aviation-blue/20 shadow-2xl rounded-[3rem] p-10 flex flex-col justify-between group transition-all duration-500 relative overflow-hidden",
                            user.is_premium && "ring-2 ring-aviation-blue bg-aviation-blue/5"
                        )}>
                            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:rotate-12 transition-transform duration-700">
                                <Zap className="w-32 h-32 text-aviation-blue" />
                            </div>

                            <div className="space-y-8 relative z-10">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <Badge className="bg-aviation-blue text-black rounded-full px-4 h-6 text-[10px] font-black tracking-widest border-0">RECOMMENDED</Badge>
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-aviation-blue">PRO Tier</span>
                                    </div>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-6xl font-black tracking-tighter text-white italic">$5.00</span>
                                        <span className="text-muted-foreground font-bold text-sm tracking-tight opacity-40">/mo</span>
                                    </div>
                                    <p className="text-sm font-bold text-muted-foreground tracking-tight leading-relaxed">
                                        Elite-tier situational awareness and predictive flight intelligence.
                                    </p>
                                </div>

                                <Separator className="opacity-5" />

                                <ul className="space-y-4">
                                    {[
                                        'Cross-platform Push Alerts',
                                        'Unlimited Favorites & Tracking',
                                        'Predictive Landing Analytics',
                                        'Historical Replay Dossiers',
                                        'Priority Support Relay'
                                    ].map(feature => (
                                        <li key={feature} className="flex items-center gap-3 text-sm font-bold tracking-tight text-white/90">
                                            <div className="w-5 h-5 rounded-lg bg-aviation-blue/20 flex items-center justify-center">
                                                <Check className="w-3 h-3 text-aviation-blue" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-12 space-y-3">
                                <Button
                                    className="w-full h-14 rounded-2xl font-black text-xs uppercase tracking-widest bg-aviation-blue text-black hover:bg-aviation-blue/90 shadow-2xl shadow-aviation-blue/20 transition-all hover:scale-[1.03]"
                                    onClick={() => !user.is_premium && createCheckoutSession('price_H5v87Y892S')}
                                    disabled={user.is_premium}
                                >
                                    {user.is_premium ? 'Active PRO Member' : 'Upgrade to PRO'}
                                </Button>
                                {user.is_premium && (
                                    <Button variant="ghost" className="w-full h-10 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white/5 text-aviation-blue" onClick={() => user.stripe_customer_id && createPortalSession(user.stripe_customer_id)}>
                                        Manage Billing Center
                                        <ExternalLink className="w-3.5 h-3.5 ml-2" />
                                    </Button>
                                )}
                            </div>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>

            <footer className="text-center pt-8 border-t border-border/40">
                <p className="text-[11px] font-medium text-muted-foreground/40 uppercase tracking-[0.3em]">
                    VATSIM OPS SECURE CONSOLE // ACCOUNT ID: 01002026
                </p>
            </footer>
        </div>
    );
}
