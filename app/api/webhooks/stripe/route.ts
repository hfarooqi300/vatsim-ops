import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    const STRIPE_ENABLED = false; // Stripe is intentionally disabled

    if (!STRIPE_ENABLED) {
        return NextResponse.json({ message: 'Stripe is currently disabled' }, { status: 503 });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
        apiVersion: '2023-10-16' as any,
    });
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

    const body = await req.text();
    const sig = req.headers.get('stripe-signature')!;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
    } catch (err: any) {
        console.error(`Webhook signature verification failed.`, err.message);
        return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
    }

    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Handle the event
    switch (event.type) {
        case 'customer.subscription.created':
        case 'customer.subscription.updated':
        case 'customer.subscription.deleted':
            const subscription = event.data.object as Stripe.Subscription;
            const customerId = subscription.customer as string;

            // 1. Get user by stripe_customer_id
            const { data: userProfile } = await supabase
                .from('subscriptions')
                .select('user_id')
                .eq('stripe_customer_id', customerId)
                .single();

            if (userProfile) {
                const isActive = ['active', 'trialing'].includes(subscription.status);

                // 2. Update subscription record
                await supabase
                    .from('subscriptions')
                    .update({
                        stripe_subscription_id: subscription.id,
                        status: subscription.status,
                        current_period_end: (subscription as any).current_period_end
                            ? new Date((subscription as any).current_period_end * 1000).toISOString()
                            : null,
                    })
                    .eq('stripe_customer_id', customerId);

                // 3. Update profile premium status
                await supabase
                    .from('profiles')
                    .update({ is_premium: isActive })
                    .eq('id', userProfile.user_id);
            }
            break;

        default:
            console.log(`Unhandled event type ${event.type}`);
    }

    return NextResponse.json({ received: true });
}
