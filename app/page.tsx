'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Plane,
  Radio,
  Bell,
  BarChart3,
  Globe,
  Zap,
  Star,
  Check,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 gradient-radar opacity-50" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-aviation-cyan/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative container mx-auto px-6 py-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <Badge className="gradient-aviation text-white border-0 px-4 py-1.5">
              <Zap className="w-3 h-3 mr-1" />
              Premium VATSIM Operations Platform
            </Badge>

            {/* Headline */}
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              Your Mission Control for{' '}
              <span className="gradient-aviation bg-clip-text text-transparent">
                VATSIM
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-time radar, intelligent notifications, and comprehensive pilot analytics.
              Built for serious sim pilots and controllers.
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center justify-center gap-4 pt-4">
              <Link href="/radar">
                <Button size="lg" className="gradient-aviation text-white border-0 hover-lift">
                  Open Radar
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="hover-lift">
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center gap-8 pt-8 text-sm">
              <div>
                <p className="text-2xl font-bold text-primary">Live</p>
                <p className="text-muted-foreground">Real-time Data</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-primary">15s</p>
                <p className="text-muted-foreground">Update Rate</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-primary">Global</p>
                <p className="text-muted-foreground">Coverage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-muted-foreground text-lg">
              Professional-grade tools for the modern virtual aviator
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <Card className="glass-card hover-lift border-0">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg gradient-aviation flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">Live Global Radar</h3>
                <p className="text-muted-foreground">
                  Track every pilot and controller worldwide in real-time with smooth,
                  interpolated aircraft movement.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="glass-card hover-lift border-0">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg gradient-aviation flex items-center justify-center">
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">Smart Notifications</h3>
                <p className="text-muted-foreground">
                  Get instant alerts when your favorite pilots come online or airports
                  become active. Never miss a session.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="glass-card hover-lift border-0">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg gradient-aviation flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">Pilot Analytics</h3>
                <p className="text-muted-foreground">
                  Comprehensive flight history, statistics, and personal portfolios
                  for every pilot on the network.
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="glass-card hover-lift border-0">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg gradient-aviation flex items-center justify-center">
                  <Plane className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">Advanced Filters</h3>
                <p className="text-muted-foreground">
                  Filter by aircraft type, altitude, airline, region, and more.
                  Find exactly what you're looking for.
                </p>
              </CardContent>
            </Card>

            {/* Feature 5 */}
            <Card className="glass-card hover-lift border-0">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg gradient-aviation flex items-center justify-center">
                  <Radio className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">ATC Coverage</h3>
                <p className="text-muted-foreground">
                  See all active controllers, their frequencies, and coverage areas
                  at a glance.
                </p>
              </CardContent>
            </Card>

            {/* Feature 6 */}
            <Card className="glass-card hover-lift border-0">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg gradient-aviation flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">Favorites & Profiles</h3>
                <p className="text-muted-foreground">
                  Build your personal network. Follow pilots, airports, and FIRs
                  that matter to you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground text-lg">
              Start free, upgrade when you need more
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <Card className="glass-card border-2 border-border">
              <CardContent className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Free</h3>
                  <p className="text-muted-foreground">Perfect for casual users</p>
                </div>

                <div className="text-4xl font-bold">
                  $0
                  <span className="text-lg text-muted-foreground font-normal">/month</span>
                </div>

                <ul className="space-y-3">
                  {[
                    'Live global radar',
                    'Basic filters',
                    'Up to 5 favorites',
                    'In-app notifications',
                    'Public pilot profiles',
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/radar" className="block">
                  <Button variant="outline" className="w-full">
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Premium Tier */}
            <Card className="glass-card border-2 border-primary gradient-premium relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <Badge className="bg-white text-primary">Popular</Badge>
              </div>

              <CardContent className="p-8 space-y-6 text-white">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Premium</h3>
                  <p className="opacity-90">For serious sim pilots</p>
                </div>

                <div className="text-4xl font-bold">
                  $4.99
                  <span className="text-lg opacity-90 font-normal">/month</span>
                </div>

                <ul className="space-y-3">
                  {[
                    'Everything in Free',
                    'Unlimited favorites',
                    'Advanced filters',
                    'Push notifications (web + mobile)',
                    'Flight history & analytics',
                    'Priority support',
                    'Early access to new features',
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-white text-primary hover:bg-white/90">
                  Upgrade to Premium
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-5xl font-bold">
            Ready to elevate your VATSIM experience?
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of pilots using VATSIM Ops every day
          </p>
          <Link href="/radar">
            <Button size="lg" className="gradient-aviation text-white border-0 hover-lift">
              Open Radar Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Plane className="w-5 h-5 text-primary" />
              <span className="font-bold">VATSIM Ops</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 VATSIM Ops. Not affiliated with VATSIM.net
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
