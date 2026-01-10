'use server';

import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const STRIPE_ENABLED = false; // Stripe is intentionally disabled per user requirement

// Lazy initialization of Stripe to avoid runtime errors if keys are missing
let stripe: Stripe | null = null;
if (STRIPE_ENABLED && process.env.STRIPE_SECRET_KEY) {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
        apiVersion: '2023-10-16' as any,
    });
}

export async function createCheckoutSession(priceId: string) {
    // 1. Stripe Guard - intentionally disabled
    if (!STRIPE_ENABLED || !stripe) {
        console.warn('Stripe checkout is currently disabled.');
        redirect('/settings?error=billing_unavailable');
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
    // 1. Stripe Guard - intentionally disabled
    if (!STRIPE_ENABLED || !stripe) {
        console.warn('Stripe portal is currently disabled.');
        redirect('/settings?error=billing_unavailable');
    }

    const session = await stripe.billingPortal.sessions.create({
        customer: stripeCustomerId,
        return_url: `${process.env.NEXT_PUBLIC_SITE_URL}/settings`,
    });

    if (session.url) redirect(session.url);
}
