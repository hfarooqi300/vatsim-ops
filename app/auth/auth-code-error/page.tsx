'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AuthCodeError() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-6">
            <Card className="glass-card max-w-md w-full">
                <CardHeader>
                    <div className="flex items-center gap-2 text-destructive mb-2">
                        <AlertCircle className="w-6 h-6" />
                        <CardTitle>Authentication Error</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-muted-foreground">
                        There was an error while trying to sign you in. This could be due to an expired link
                        or a communication issue with the authentication provider.
                    </p>
                    <div className="space-y-3">
                        <Link href="/">
                            <Button className="w-full">
                                Return to Home
                            </Button>
                        </Link>
                        <Link href="/radar">
                            <Button variant="ghost" className="w-full flex items-center gap-2">
                                <ArrowLeft className="w-4 h-4" />
                                Back to Radar
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
