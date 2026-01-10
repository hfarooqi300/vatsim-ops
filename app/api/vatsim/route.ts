import { NextResponse } from 'next/server';
import { vatsimDataService } from '@/lib/vatsim-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
    try {
        const data = await vatsimDataService.getLatestData();

        return NextResponse.json({
            success: true,
            data,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error('Error fetching VATSIM data:', error);

        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch VATSIM data',
            },
            { status: 500 }
        );
    }
}
