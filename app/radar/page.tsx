'use client';

import dynamic from 'next/dynamic';

const RadarClient = dynamic(
    () => import('@/components/radar/radar-client').then((mod) => mod.RadarClient),
    { ssr: false }
);

export default function RadarPage() {
    return <RadarClient />;
}
