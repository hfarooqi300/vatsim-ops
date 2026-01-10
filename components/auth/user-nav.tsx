'use client';

import { useAuth } from '@/components/auth/auth-provider';
import { useAppStore } from '@/lib/store';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User, LogOut, Settings, CreditCard, ShieldCheck, BarChart3 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export function UserNav() {
    const { signOut } = useAuth();
    const user = useAppStore((state) => state.user);

    if (!user) return null;

    const initials = user.name
        ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase()
        : user.email[0].toUpperCase();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar_url} alt={user.name || user.email} />
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 glass-card" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <div className="flex items-center gap-2">
                            <p className="text-sm font-medium leading-none">{user.name || 'User'}</p>
                            {user.is_premium && (
                                <Badge variant="outline" className="h-4 px-1 text-[10px] gradient-premium text-white border-0">
                                    PRO
                                </Badge>
                            )}
                        </div>
                        <p className="text-xs leading-none text-muted-foreground">
                            {user.email}
                        </p>
                        {user.cid && (
                            <p className="text-[10px] text-muted-foreground">
                                VATSIM CID: {user.cid}
                            </p>
                        )}
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {user.cid && (
                    <Link href={`/stats/${user.cid}`}>
                        <DropdownMenuItem>
                            <BarChart3 className="mr-2 h-4 w-4" />
                            <span>My Analytics</span>
                        </DropdownMenuItem>
                    </Link>
                )}
                <Link href="/settings">
                    <DropdownMenuItem>
                        <CreditCard className="mr-2 h-4 w-4" />
                        <span>Subscription</span>
                    </DropdownMenuItem>
                </Link>
                <Link href="/settings">
                    <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                    </DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut()} className="text-destructive focus:bg-destructive/10">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
