'use client';

import { useAppStore } from '@/lib/store';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Bell, Info, Plane, Radio, Clock, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

export function NotificationCenter() {
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useAppStore();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                        <Badge
                            variant="destructive"
                            className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]"
                        >
                            {unreadCount}
                        </Badge>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 glass-card" align="end" forceMount>
                <div className="flex items-center justify-between px-4 py-2">
                    <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto p-0 text-xs text-primary hover:text-primary/80"
                            onClick={() => markAllAsRead()}
                        >
                            Mark all as read
                        </Button>
                    )}
                </div>
                <DropdownMenuSeparator />
                <div className="max-h-[400px] overflow-y-auto">
                    {notifications.length > 0 ? (
                        notifications.map((notification) => (
                            <div
                                key={notification.id}
                                className={cn(
                                    "flex flex-col gap-1 p-4 transition-colors hover:bg-muted/50 border-b border-border/50 cursor-pointer last:border-0",
                                    !notification.read && "bg-primary/5"
                                )}
                                onClick={() => markAsRead(notification.id)}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <div className={cn(
                                            "p-1.5 rounded-full bg-primary/10",
                                            notification.type === 'PILOT_ONLINE' && "text-blue-500 bg-blue-500/10",
                                            notification.type === 'ATC_ONLINE' && "text-green-500 bg-green-500/10"
                                        )}>
                                            {notification.type === 'PILOT_ONLINE' ? (
                                                <Plane className="w-3.5 h-3.5" />
                                            ) : (
                                                <Radio className="w-3.5 h-3.5" />
                                            )}
                                        </div>
                                        <span className="text-sm font-semibold">{notification.title}</span>
                                    </div>
                                    {!notification.read && (
                                        <div className="h-2 w-2 rounded-full bg-primary mt-1.5" />
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground leading-relaxed pl-7">
                                    {notification.message}
                                </p>
                                <div className="flex items-center gap-2 mt-1 pl-7 opacity-70">
                                    <Clock className="w-3 h-3" />
                                    <span className="text-[10px]">
                                        {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                            <div className="bg-muted p-3 rounded-full mb-3">
                                <Bell className="w-6 h-6 text-muted-foreground/50" />
                            </div>
                            <p className="text-sm font-medium">No notifications yet</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                We'll notify you when your favorite pilots or airports have activity.
                            </p>
                        </div>
                    )}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
