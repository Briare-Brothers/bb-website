import type { Metadata } from 'next';
import { BatteryCharging, Bell, Hand, Music, Palette, Smartphone } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/pinpoint/Store Listing/2026/play-listing.md, the full description of version 1.0.
const app = apps.pinpoint;

export const metadata: Metadata = landingMetadata(app);

const intro =
  'A wall of metal pins on your home screen. Press them and they sink under your finger, let go and they spring back, and tilt your phone to run the light across every one.';

const features: Feature[] = [
  {
    icon: Hand,
    color: '#3b82f6',
    title: 'Press it',
    body: 'The pins sink in a soft dent that follows your finger. A tap punches them in and they bounce back. A double tap sends a ring rippling across the whole screen.',
  },
  {
    icon: Smartphone,
    color: '#60a5fa',
    title: 'Tilt it',
    body: 'The board leans and the studio lights slide over the metal as you move your phone.',
  },
  {
    icon: BatteryCharging,
    color: '#14b8a6',
    title: 'Watch it charge',
    body: 'Plug in and the pins rise to your battery level, with a rolling crest, bubbles and energy flowing in.',
  },
  {
    icon: Music,
    color: '#a855f7',
    title: 'Move to music',
    body: 'Optional: ripples run out from the middle in time with whatever your phone is playing. It works on your phone only, and nothing is recorded.',
  },
  {
    icon: Bell,
    color: '#ec4899',
    title: 'Pulse on notifications',
    body: 'Optional: a ring ripples down the pins when a notification arrives. It never reads what the notification says.',
  },
  {
    icon: Palette,
    color: '#f59e0b',
    title: 'Eight finishes',
    body: 'Chrome, gold, rose gold, gunmetal, colored light in Neon, Sunset and Aurora, or metal in any color you pick, in four pin sizes.',
  },
];

const included: Included = {
  inApp: ['Chrome pins in all four sizes', 'Every touch, tilt and charging effect', 'Move to music and Pulse on notifications', 'Every setting'],
  unlockLabel: 'Choose your price, from $1, once, to unlock',
  unlock: ['Gold', 'Rose gold', 'Gunmetal', 'Neon', 'Sunset', 'Aurora', 'Your color'],
  note: 'Any purchase unlocks all seven finishes for good. No ads and no subscription.',
};

export default function PinpointPage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
