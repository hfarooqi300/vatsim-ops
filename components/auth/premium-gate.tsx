'use client';

import { ReactNode } from 'react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Lock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PremiumGateProps {
    children: ReactNode;
    fallback?: ReactNode;
    className?: string;
    featureName?: string;
}

export function PremiumGate({
    children,
    fallback,
    className,
    featureName = 'this feature'
}: PremiumGateProps) {
    const user = useAppStore((state) => state.user);
    const isPremium = user?.is_premium ?? false;

    if (isPremium) {
        return <>{children}</>;
    }

    if (fallback) {
        return <>{fallback}</>;
    }

    return (
        <div className={cn(
            "relative overflow-hidden rounded-lg border border-dashed border-primary/20 bg-primary/5 p-6 text-center",
            className
        )}>
            <div className="flex flex-col items-center gap-3">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <Lock className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-sm font-semibold flex items-center justify-center gap-2">
                        Premium Feature
                        <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
                        Please upgrade to PRO to access {featureName} and other advanced tools.
                    </p>
                </div>
                <Button size="sm" className="gradient-premium border-0 h-8 px-4 text-white hover:opacity-90">
                    Upgrade to PRO
                </Button>
            </div>

            {/* Blurred background preview of children if any */}
            <div className="absolute inset-0 -z-10 opacity-10 blur-sm pointer-events-none select-none">
                {children}
            </div>
        </div>
    );
}
