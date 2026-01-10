'use client';

import { useEffect, useRef } from 'react';
import { useAppStore } from '@/lib/store';

export function useRadarWebSocket() {
    const eventSource = useRef<EventSource | null>(null);
    const reconnectTimeout = useRef<NodeJS.Timeout | null>(null);

    const {
        user,
        setPilots,
        setControllers,
        updatePilots,
        updateControllers,
        setWsConnected,
        setLastUpdate,
        addNotification
    } = useAppStore();

    useEffect(() => {
        // Only run on client side
        if (typeof window === 'undefined') return;

        function connect() {
            // Cleanup previous connection if any
            if (eventSource.current) {
                eventSource.current.close();
            }

            const sseUrl = `/api/ws${user ? `?userId=${user.id}` : ''}`;
            eventSource.current = new EventSource(sseUrl);

            eventSource.current.onopen = () => {
                setWsConnected(true);
                if (reconnectTimeout.current) {
                    clearTimeout(reconnectTimeout.current);
                    reconnectTimeout.current = null;
                }
            };

            eventSource.current.onmessage = (event) => {
                try {
                    const message = JSON.parse(event.data);

                    if (message.type === 'init') {
                        setPilots(message.data.pilots || []);
                        setControllers(message.data.controllers || []);
                        setLastUpdate(message.timestamp);
                    } else if (message.type === 'update') {
                        updatePilots(message.data.pilots);
                        updateControllers(message.data.controllers);
                        setLastUpdate(message.timestamp);

                        // Handle notifications
                        if (message.notifications && message.notifications.length > 0) {
                            message.notifications.forEach((notification: any) => {
                                addNotification(notification);
                            });
                        }
                    }
                } catch (error) {
                    console.error('Error parsing SSE message:', error);
                }
            };

            eventSource.current.onerror = (error) => {
                console.error('SSE Error:', error);
                setWsConnected(false);
                eventSource.current?.close();

                // Attempt to reconnect after 5 seconds
                if (!reconnectTimeout.current) {
                    reconnectTimeout.current = setTimeout(() => {
                        connect();
                    }, 5000);
                }
            };
        }

        connect();

        return () => {
            if (eventSource.current) {
                eventSource.current.close();
            }
            if (reconnectTimeout.current) {
                clearTimeout(reconnectTimeout.current);
            }
        };
    }, [user, setPilots, setControllers, updatePilots, updateControllers, setWsConnected, setLastUpdate, addNotification]);
}
