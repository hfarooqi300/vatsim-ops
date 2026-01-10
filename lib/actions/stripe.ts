'use server';

import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2023-10-16' as any,
});

export async function createCheckoutSession(priceId: string) {
    // 1. Get user session
    // Note: We'd normally use a real session here, but for now we'll simulate or use a mock ID
    // In production, this would use the authenticated user's ID

    // For now, redirect to a mock success if keys aren't set
    if (!process.env.STRIPE_SECRET_KEY) {
        redirect('/settings?status=mock_success');
    }

    const session = await stripe.checkout.sessions.create({
        line_items: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/settings?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/settings`,
    });

    if (session.url) redirect(session.url);
}

export async function createPortalSession(stripeCustomerId: string) {
    const session = await stripe.billingPortal.sessions.create({
        customer: stripeCustomerId,
        return_url: `${process.env.NEXT_PUBLIC_SITE_URL}/settings`,
    });

    if (session.url) redirect(session.url);
}
