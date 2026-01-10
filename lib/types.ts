// VATSIM Data Types
export interface VatsimPilot {
    cid: number;
    name: string;
    callsign: string;
    server: string;
    pilot_rating: number;
    latitude: number;
    longitude: number;
    altitude: number;
    groundspeed: number;
    transponder: string;
    heading: number;
    qnh_i_hg: number;
    qnh_mb: number;
    flight_plan: VatsimFlightPlan | null;
    logon_time: string;
    last_updated: string;
}

export interface VatsimFlightPlan {
    flight_rules: string;
    aircraft: string;
    aircraft_faa: string;
    aircraft_short: string;
    departure: string;
    arrival: string;
    alternate: string;
    cruise_tas: string;
    altitude: string;
    deptime: string;
    enroute_time: string;
    fuel_time: string;
    remarks: string;
    route: string;
    revision_id: number;
    assigned_transponder: string;
}

export interface VatsimController {
    cid: number;
    name: string;
    callsign: string;
    frequency: string;
    facility: number;
    rating: number;
    server: string;
    visual_range: number;
    text_atis: string[] | null;
    last_updated: string;
    logon_time: string;
}

export interface VatsimData {
    general: {
        version: number;
        reload: number;
        update: string;
        update_timestamp: string;
        connected_clients: number;
        unique_users: number;
    };
    pilots: VatsimPilot[];
    controllers: VatsimController[];
    atis: any[];
    servers: any[];
    prefiles: any[];
    facilities: any[];
    ratings: any[];
    pilot_ratings: any[];
}

// Application Types
export interface User {
    id: string;
    email: string;
    name?: string;
    avatar_url?: string;
    cid?: number;
    bio?: string;
    is_premium: boolean;
    stripe_customer_id?: string;
    created_at: string;
}

export interface FavoritePilot {
    id: string;
    user_id: string;
    pilot_cid: number;
    pilot_name: string;
    created_at: string;
}

export interface FavoriteAirport {
    id: string;
    user_id: string;
    icao: string;
    created_at: string;
}

export interface FavoriteFir {
    id: string;
    user_id: string;
    fir_code: string;
    created_at: string;
}

export interface NotificationRule {
    id: string;
    user_id: string;
    type: 'pilot_online' | 'airport_active' | 'atc_online' | 'atc_offline';
    target_id: string; // CID, ICAO, or FIR code
    target_name: string;
    enabled: boolean;
    in_app: boolean;
    push_web: boolean;
    push_mobile: boolean;
    quiet_hours_start?: string;
    quiet_hours_end?: string;
    created_at: string;
}

export interface Notification {
    id: string;
    user_id: string;
    rule_id: string;
    type: string;
    title: string;
    message: string;
    read: boolean;
    created_at: string;
}

export interface FlightSession {
    id: string;
    pilot_cid: number;
    callsign: string;
    aircraft: string;
    departure: string;
    arrival: string;
    route?: string;
    start_time: string;
    end_time?: string;
    duration_minutes?: number;
    distance_nm?: number;
    created_at: string;
}

export interface PilotStats {
    cid: number;
    total_flights: number;
    total_hours: number;
    airports_visited: number;
    aircraft_types: number;
    favorite_aircraft?: string;
    favorite_airport?: string;
    last_flight?: string;
}

// Radar Filter Types
export interface RadarFilters {
    showPilots: boolean;
    showControllers: boolean;
    aircraftTypes: string[];
    airlines: string[];
    minAltitude: number;
    maxAltitude: number;
    onlyGrounded: boolean;
    onlyAirborne: boolean;
    firs: string[];
    searchQuery: string;
}

// WebSocket Message Types
export interface WSMessage {
    type: 'init' | 'update' | 'ping' | 'pong';
    data?: any;
    timestamp: string;
}

export interface RadarUpdate {
    pilots: {
        added: VatsimPilot[];
        updated: VatsimPilot[];
        removed: string[]; // callsigns
    };
    controllers: {
        added: VatsimController[];
        updated: VatsimController[];
        removed: string[]; // callsigns
    };
    timestamp: string;
}
