'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    User,
    Bell,
    Shield,
    CreditCard,
    ArrowLeft,
    Sparkles,
    CheckCircle2,
    LogOut,
    Github
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/components/auth/auth-provider';

export default function SettingsPage() {
    const { user } = useAppStore();
    const { signOut } = useAuth();
    const [isSaving, setIsSaving] = useState(false);

    if (!user) {
        return (
            <div className="container mx-auto py-20 text-center">
                <Link href="/radar">
                    <Button variant="ghost" className="mb-8">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Radar
                    </Button>
                </Link>
                <div className="max-w-md mx-auto p-8 glass rounded-2xl">
                    <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
                    <p className="text-muted-foreground mb-8">You need to be authenticated to access your settings.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/radar">
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                            <p className="text-muted-foreground">Manage your account and preferences.</p>
                        </div>
                    </div>
                    <Button variant="destructive" onClick={signOut} className="gap-2">
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </Button>
                </div>

                <Tabs defaultValue="profile" className="space-y-6">
                    <TabsList className="bg-muted/50 p-1">
                        <TabsTrigger value="profile" className="gap-2">
                            <User className="h-4 w-4" />
                            Profile
                        </TabsTrigger>
                        <TabsTrigger value="notifications" className="gap-2">
                            <Bell className="h-4 w-4" />
                            Notifications
                        </TabsTrigger>
                        <TabsTrigger value="billing" className="gap-2">
                            <Shield className="h-4 w-4" />
                            Subscription
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="profile" className="space-y-6">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>Profile Information</CardTitle>
                                <CardDescription>Update your personal details and CID.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" defaultValue={user.name} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" defaultValue={user.email} disabled />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="cid">VATSIM CID</Label>
                                    <Input id="cid" defaultValue={user.cid} placeholder="Enter your VATSIM CID" />
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button onClick={() => setIsSaving(true)} disabled={isSaving}>
                                    {isSaving ? "Saving..." : "Save Changes"}
                                </Button>
                            </CardFooter>
                        </Card>
                    </TabsContent>

                    <TabsContent value="notifications" className="space-y-6">
                        <Card className="glass-card">
                            <CardHeader>
                                <CardTitle>Notification Preferences</CardTitle>
                                <CardDescription>Decide how you want to be notified.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>In-App Alerts</Label>
                                        <p className="text-sm text-muted-foreground">Receive real-time notifications while in the app.</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between opacity-50">
                                    <div className="space-y-0.5">
                                        <Label className="flex items-center gap-2">
                                            Push Notifications
                                            <Sparkles className="h-3 w-3 text-amber-500" />
                                        </Label>
                                        <p className="text-sm text-muted-foreground">Receive browser push alerts (PRO Feature).</p>
                                    </div>
                                    <Switch disabled />
                                </div>
                                <div className="flex items-center justify-between opacity-50">
                                    <div className="space-y-0.5">
                                        <Label className="flex items-center gap-2">
                                            Email Alerts
                                            <Sparkles className="h-3 w-3 text-amber-500" />
                                        </Label>
                                        <p className="text-sm text-muted-foreground">Daily summaries of your favorite pilots.</p>
                                    </div>
                                    <Switch disabled />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="billing" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className={`glass-card border-2 ${!user.is_premium ? 'border-primary' : 'border-transparent'}`}>
                                <CardHeader>
                                    <CardTitle>Free Plan</CardTitle>
                                    <CardDescription>Essential network tracking.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="text-3xl font-bold">$0<span className="text-sm font-normal text-muted-foreground lowercase"> / mo</span></div>
                                    <ul className="space-y-2 text-sm">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                                            Live Radar Access
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                                            10 Favorite Pilots
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                                            Basic Statistics
                                        </li>
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Button variant="outline" className="w-full" disabled={!user.is_premium}>
                                        {user.is_premium ? "Switch to Free" : "Current Plan"}
                                    </Button>
                                </CardFooter>
                            </Card>

                            <Card className={`glass-card border-2 ${user.is_premium ? 'border-primary' : 'border-primary/50'} relative overflow-hidden`}>
                                <div className="absolute top-0 right-0 p-2 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider">Most Popular</div>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        PRO Plan
                                        <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500" />
                                    </CardTitle>
                                    <CardDescription>Professional flight operations.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="text-3xl font-bold">$4.99<span className="text-sm font-normal text-muted-foreground lowercase"> / mo</span></div>
                                    <ul className="space-y-2 text-sm">
                                        <li className="flex items-center gap-2 text-primary font-semibold">
                                            <CheckCircle2 className="h-4 w-4" />
                                            Everything in Free
                                        </li>
                                        <li className="flex items-center gap-2 font-semibold">
                                            <CheckCircle2 className="h-4 w-4 text-primary" />
                                            Unlimited Favorites
                                        </li>
                                        <li className="flex items-center gap-2 font-semibold">
                                            <CheckCircle2 className="h-4 w-4 text-primary" />
                                            Advanced Flight History
                                        </li>
                                        <li className="flex items-center gap-2 font-semibold">
                                            <CheckCircle2 className="h-4 w-4 text-primary" />
                                            Real-time Push Alerts
                                        </li>
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full gradient-premium border-0 text-white" disabled={user.is_premium}>
                                        {user.is_premium ? "Current Plan" : "Upgrade to PRO"}
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
