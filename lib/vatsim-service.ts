import { VatsimData, VatsimPilot, VatsimController, RadarUpdate } from './types';
import { flightSessionService } from './services/flight-session-service';
import { EventEmitter } from 'events';

const VATSIM_DATA_URL = 'https://data.vatsim.net/v3/vatsim-data.json';
const UPDATE_INTERVAL_MS = 15000;

export interface ExtendedRadarUpdate extends RadarUpdate {
    fullRemovedPilots: VatsimPilot[];
    fullRemovedControllers: VatsimController[];
}

class VatsimDataService extends EventEmitter {
    private cachedData: VatsimData | null = null;
    private previousPilots: Map<string, VatsimPilot> = new Map();
    private previousControllers: Map<string, VatsimController> = new Map();
    private isRunning: boolean = false;
    private updateInterval: NodeJS.Timeout | null = null;

    constructor() {
        super();
        this.setMaxListeners(100);
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;

        // Initial fetch
        this.update();

        // Set up loop
        this.updateInterval = setInterval(() => this.update(), UPDATE_INTERVAL_MS);
        console.log('VATSIM Data Service started');
    }

    stop() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
        this.isRunning = false;
    }

    async getLatestData(): Promise<VatsimData | null> {
        if (!this.cachedData) {
            await this.update();
        }
        return this.cachedData;
    }

    private async update() {
        try {
            const response = await fetch(VATSIM_DATA_URL, {
                headers: { 'User-Agent': 'VATSIM-Ops/1.0' },
            });

            if (!response.ok) throw new Error(`VATSIM API error: ${response.status}`);

            const data: VatsimData = await response.json();
            const diff = this.computeDiff(data);

            this.cachedData = data;

            // Trigger session recording only once
            if (diff.fullRemovedPilots.length > 0) {
                diff.fullRemovedPilots.forEach(pilot => {
                    flightSessionService.recordSessionEnd(pilot).catch(err =>
                        console.error('Session recording failed:', err)
                    );
                });
            }

            // Emit the diff to all subscribers
            this.emit('update', diff);

        } catch (error) {
            console.error('Update failed:', error);
        }
    }

    private computeDiff(newData: VatsimData): ExtendedRadarUpdate {
        const newPilotsMap = new Map(newData.pilots.map(p => [p.callsign, p]));
        const newControllersMap = new Map(newData.controllers.map(c => [c.callsign, c]));

        const addedPilots: VatsimPilot[] = [];
        const updatedPilots: VatsimPilot[] = [];
        const removedPilotCallsigns: string[] = [];
        const fullRemovedPilots: VatsimPilot[] = [];

        newPilotsMap.forEach((pilot, callsign) => {
            const previous = this.previousPilots.get(callsign);
            if (!previous) {
                addedPilots.push(pilot);
            } else if (this.hasChanged(previous, pilot)) {
                updatedPilots.push(pilot);
            }
        });

        this.previousPilots.forEach((pilot, callsign) => {
            if (!newPilotsMap.has(callsign)) {
                removedPilotCallsigns.push(callsign);
                fullRemovedPilots.push(pilot);
            }
        });

        const addedControllers: VatsimController[] = [];
        const updatedControllers: VatsimController[] = [];
        const removedControllerCallsigns: string[] = [];
        const fullRemovedControllers: VatsimController[] = [];

        newControllersMap.forEach((controller, callsign) => {
            const previous = this.previousControllers.get(callsign);
            if (!previous) {
                addedControllers.push(controller);
            } else if (this.hasChanged(previous, controller)) {
                updatedControllers.push(controller);
            }
        });

        this.previousControllers.forEach((controller, callsign) => {
            if (!newControllersMap.has(callsign)) {
                removedControllerCallsigns.push(callsign);
                fullRemovedControllers.push(controller);
            }
        });

        this.previousPilots = newPilotsMap;
        this.previousControllers = newControllersMap;

        return {
            pilots: {
                added: addedPilots,
                updated: updatedPilots,
                removed: removedPilotCallsigns,
            },
            controllers: {
                added: addedControllers,
                updated: updatedControllers,
                removed: removedControllerCallsigns,
            },
            fullRemovedPilots,
            fullRemovedControllers,
            timestamp: new Date().toISOString(),
        };
    }

    private hasChanged(prev: any, current: any): boolean {
        const keys = ['latitude', 'longitude', 'altitude', 'heading', 'groundspeed'];
        for (const key of keys) {
            if (prev[key] !== current[key]) return true;
        }
        return false;
    }
}

export const vatsimDataService = new VatsimDataService();
// Start the global loop
vatsimDataService.start();
