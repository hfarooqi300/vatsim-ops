import { create } from 'zustand';
import { VatsimPilot, VatsimController, RadarFilters, User, Notification } from './types';

interface AppState {
    // User state
    user: User | null;
    setUser: (user: User | null) => void;

    // Radar data
    pilots: VatsimPilot[];
    controllers: VatsimController[];
    setPilots: (pilots: VatsimPilot[]) => void;
    setControllers: (controllers: VatsimController[]) => void;
    updatePilots: (updates: { added: VatsimPilot[]; updated: VatsimPilot[]; removed: string[] }) => void;
    updateControllers: (updates: { added: VatsimController[]; updated: VatsimController[]; removed: string[] }) => void;

    // Filters
    filters: RadarFilters;
    setFilters: (filters: Partial<RadarFilters>) => void;
    resetFilters: () => void;

    // UI state
    selectedPilot: VatsimPilot | null;
    selectedController: VatsimController | null;
    setSelectedPilot: (pilot: VatsimPilot | null) => void;
    setSelectedController: (controller: VatsimController | null) => void;

    // Favorites
    favorites: {
        pilots: number[];
        airports: string[];
    };
    setFavorites: (favorites: { pilots: number[]; airports: string[] }) => void;
    toggleFavoritePilot: (cid: number) => void;
    toggleFavoriteAirport: (icao: string) => void;

    // Notifications
    notifications: Notification[];
    unreadCount: number;
    setNotifications: (notifications: Notification[]) => void;
    addNotification: (notification: Notification) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;

    // WebSocket connection status
    wsConnected: boolean;
    setWsConnected: (connected: boolean) => void;
    lastUpdate: string | null;
    setLastUpdate: (timestamp: string) => void;
}

const defaultFilters: RadarFilters = {
    showPilots: true,
    showControllers: true,
    aircraftTypes: [],
    airlines: [],
    minAltitude: 0,
    maxAltitude: 60000,
    onlyGrounded: false,
    onlyAirborne: false,
    firs: [],
    searchQuery: '',
};

export const useAppStore = create<AppState>((set) => ({
    // User
    user: null,
    setUser: (user) => set({ user }),

    // Radar data
    pilots: [],
    controllers: [],
    setPilots: (pilots) => set({ pilots }),
    setControllers: (controllers) => set({ controllers }),

    updatePilots: (updates) => set((state) => {
        let newPilots = [...state.pilots];

        // Remove pilots
        if (updates.removed.length > 0) {
            newPilots = newPilots.filter(p => !updates.removed.includes(p.callsign));
        }

        // Update existing pilots
        updates.updated.forEach(updatedPilot => {
            const index = newPilots.findIndex(p => p.callsign === updatedPilot.callsign);
            if (index !== -1) {
                newPilots[index] = updatedPilot;
            }
        });

        // Add new pilots
        newPilots.push(...updates.added);

        return { pilots: newPilots };
    }),

    updateControllers: (updates) => set((state) => {
        let newControllers = [...state.controllers];

        // Remove controllers
        if (updates.removed.length > 0) {
            newControllers = newControllers.filter(c => !updates.removed.includes(c.callsign));
        }

        // Update existing controllers
        updates.updated.forEach(updatedController => {
            const index = newControllers.findIndex(c => c.callsign === updatedController.callsign);
            if (index !== -1) {
                newControllers[index] = updatedController;
            }
        });

        // Add new controllers
        newControllers.push(...updates.added);

        return { controllers: newControllers };
    }),

    // Filters
    filters: defaultFilters,
    setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters }
    })),
    resetFilters: () => set({ filters: defaultFilters }),

    // UI state
    selectedPilot: null,
    selectedController: null,
    setSelectedPilot: (pilot) => set({ selectedPilot: pilot }),
    setSelectedController: (controller) => set({ selectedController: controller }),

    // Favorites
    favorites: {
        pilots: [],
        airports: [],
    },
    setFavorites: (favorites) => set({ favorites }),
    toggleFavoritePilot: (cid) => set((state) => {
        const isFavorite = state.favorites.pilots.includes(cid);
        return {
            favorites: {
                ...state.favorites,
                pilots: isFavorite
                    ? state.favorites.pilots.filter(c => c !== cid)
                    : [...state.favorites.pilots, cid]
            }
        };
    }),
    toggleFavoriteAirport: (icao) => set((state) => {
        const isFavorite = state.favorites.airports.includes(icao);
        return {
            favorites: {
                ...state.favorites,
                airports: isFavorite
                    ? state.favorites.airports.filter(i => i !== icao)
                    : [...state.favorites.airports, icao]
            }
        };
    }),

    // Notifications
    notifications: [],
    unreadCount: 0,
    setNotifications: (notifications) => set({
        notifications,
        unreadCount: notifications.filter(n => !n.read).length
    }),
    addNotification: (notification) => set((state) => ({
        notifications: [notification, ...state.notifications],
        unreadCount: state.unreadCount + 1
    })),
    markAsRead: (id) => set((state) => {
        const notifications = state.notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        );
        return {
            notifications,
            unreadCount: notifications.filter(n => !n.read).length
        };
    }),
    markAllAsRead: () => set((state) => ({
        notifications: state.notifications.map(n => ({ ...n, read: true })),
        unreadCount: 0
    })),

    // WebSocket
    wsConnected: false,
    setWsConnected: (connected) => set({ wsConnected: connected }),
    lastUpdate: null,
    setLastUpdate: (timestamp) => set({ lastUpdate: timestamp }),
}));
