'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { supabase } from '@/lib/supabase';

export function usePushNotifications() {
    const { user } = useAppStore();
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isSupported, setIsSupported] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window) {
            setIsSupported(true);
            checkSubscription();
        }
    }, []);

    async function checkSubscription() {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();
        setIsSubscribed(!!subscription);
    }

    async function subscribe() {
        if (!user) return;

        try {
            const registration = await navigator.serviceWorker.register('/sw.js');
            const subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
            });

            // Save to Supabase
            const { error } = await supabase
                .from('push_tokens')
                .upsert({
                    user_id: user.id,
                    device_type: 'web',
                    token_or_subscription: subscription.toJSON(),
                });

            if (error) throw error;
            setIsSubscribed(true);
        } catch (error) {
            console.error('Failed to subscribe to push notifications:', error);
        }
    }

    async function unsubscribe() {
        if (!user) return;

        try {
            const registration = await navigator.serviceWorker.ready;
            const subscription = await registration.pushManager.getSubscription();

            if (subscription) {
                await subscription.unsubscribe();

                // Remove from Supabase
                await supabase
                    .from('push_tokens')
                    .delete()
                    .match({
                        user_id: user.id,
                        token_or_subscription: subscription.toJSON()
                    });
            }

            setIsSubscribed(false);
        } catch (error) {
            console.error('Failed to unsubscribe from push notifications:', error);
        }
    }

    return { isSupported, isSubscribed, subscribe, unsubscribe };
}
