import { User } from './types';

export const PREMIUM_LIMITS = {
    FREE_FAVORITE_PILOTS: 10,
    FREE_FAVORITE_AIRPORTS: 5,
    FREE_NOTIFICATION_RULES: 3,
};

export function isPremium(user: User | null): boolean {
    return user?.is_premium ?? false;
}

export function canAddFavoritePilot(user: User | null, currentCount: number): boolean {
    if (isPremium(user)) return true;
    return currentCount < PREMIUM_LIMITS.FREE_FAVORITE_PILOTS;
}

export function canAddFavoriteAirport(user: User | null, currentCount: number): boolean {
    if (isPremium(user)) return true;
    return currentCount < PREMIUM_LIMITS.FREE_FAVORITE_AIRPORTS;
}

export function canUseAdvancedFilters(user: User | null): boolean {
    return isPremium(user);
}
