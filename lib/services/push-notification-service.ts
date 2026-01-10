import webPush from 'web-push';
import { Expo, ExpoPushMessage } from 'expo-server-sdk';
import { createClient } from '@supabase/supabase-js';

// Initialize Expo SDK
const expo = new Expo();

// Setup Web Push (VAPID)
webPush.setVapidDetails(
    'mailto:support@vatsimops.com',
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!
);

class PushNotificationService {
    private getSupabase() {
        return createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        );
    }

    async sendToUser(userId: string, title: string, body: string, data?: any) {
        const supabase = this.getSupabase();

        // 1. Fetch all push tokens for this user
        const { data: tokens, error } = await supabase
            .from('push_tokens')
            .select('*')
            .eq('user_id', userId);

        if (error || !tokens) {
            console.error('Error fetching push tokens:', error);
            return;
        }

        const expoMessages: ExpoPushMessage[] = [];
        const webSubPromises: Promise<any>[] = [];

        for (const entry of tokens) {
            if (entry.device_type === 'mobile') {
                // Mobile (Expo)
                if (Expo.isExpoPushToken(entry.token_or_subscription)) {
                    expoMessages.push({
                        to: entry.token_or_subscription as string,
                        sound: 'default',
                        title,
                        body,
                        data,
                    });
                }
            } else if (entry.device_type === 'web') {
                // Web (Browser)
                webSubPromises.push(
                    webPush.sendNotification(
                        entry.token_or_subscription as any,
                        JSON.stringify({
                            title,
                            body,
                            data,
                            icon: '/icon-192.png',
                            badge: '/badge-72.png',
                        })
                    ).catch((err: any) => {
                        console.error('Web Push error for token:', entry.id, err);
                        // If subscription is expired/invalid, remove it
                        if (err.statusCode === 410 || err.statusCode === 404) {
                            return supabase.from('push_tokens').delete().eq('id', entry.id);
                        }
                    })
                );
            }
        }

        // 2. Execute Web Push
        await Promise.all(webSubPromises);

        // 3. Execute Expo Push
        if (expoMessages.length > 0) {
            try {
                const ticketChunks = await expo.sendPushNotificationsAsync(expoMessages);
                // In production, you'd want to handle "tickets" to check for delivery errors
                console.log('Mobile push tickets received:', ticketChunks.length);
            } catch (error) {
                console.error('Expo Push error:', error);
            }
        }
    }
}

export const pushNotificationService = new PushNotificationService();
