'use client';

import { createContext, useContext, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import { useAppStore } from '@/lib/store';
import { User } from '@/lib/types';
import { getFavoritePilots, getFavoriteAirports } from '@/lib/actions/favorites';

const supabase = createClient();

interface AuthContextType {
    signInWithGoogle: () => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const { setUser, setFavorites } = useAppStore();
    const router = useRouter();

    useEffect(() => {
        // Check initial session
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();

            if (session?.user) {
                // Fetch extended user profile from our DB
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', session.user.id)
                    .single();

                if (profile) {
                    setUser(profile as User);

                    // Fetch favorites
                    const [pilots, airports] = await Promise.all([
                        getFavoritePilots(),
                        getFavoriteAirports()
                    ]);
                    setFavorites({
                        pilots: pilots.map(p => p.pilot_cid),
                        airports: airports.map(a => a.icao)
                    });
                } else {
                    // If profile doesn't exist yet (should be created by trigger), 
                    // use basic auth info
                    setUser({
                        id: session.user.id,
                        email: session.user.email!,
                        name: session.user.user_metadata.full_name,
                        avatar_url: session.user.user_metadata.avatar_url,
                        is_premium: false,
                        created_at: session.user.created_at,
                    });
                }
            } else {
                setUser(null);
                setFavorites({ pilots: [], airports: [] });
            }
        };

        checkSession();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                if (session?.user) {
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('*')
                        .eq('id', session.user.id)
                        .single();

                    if (profile) {
                        setUser(profile as User);

                        // Fetch favorites
                        const [pilots, airports] = await Promise.all([
                            getFavoritePilots(),
                            getFavoriteAirports()
                        ]);
                        setFavorites({
                            pilots: pilots.map(p => p.pilot_cid),
                            airports: airports.map(a => a.icao)
                        });
                    } else {
                        setUser({
                            id: session.user.id,
                            email: session.user.email!,
                            name: session.user.user_metadata.full_name,
                            avatar_url: session.user.user_metadata.avatar_url,
                            is_premium: false,
                            created_at: session.user.created_at,
                        });
                    }
                } else {
                    setUser(null);
                    setFavorites({ pilots: [], airports: [] });
                }

                router.refresh();
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, [setUser, router]);

    const signInWithGoogle = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        if (error) throw error;
    };

    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        setUser(null);
        router.push('/');
    };

    return (
        <AuthContext.Provider value={{ signInWithGoogle, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
