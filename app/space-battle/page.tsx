import type { Metadata } from 'next';
import { BatteryCharging, Crosshair, Flame, Globe, Hourglass, Rocket } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/space-battle/Store Listing/2026/play-listing.md, the full description of version 1.0.
const app = apps['space-battle'];

export const metadata: Metadata = landingMetadata(app);

const intro =
  'Two fleets are at war on your home screen. Capital ships trade fire, fighters chase each other through the gaps, and the battle is never quite the same twice.';

const features: Feature[] = [
  {
    icon: Rocket,
    color: '#5fd4ff',
    title: 'A new battle every hour',
    body: 'Once an hour, when your home screen appears, the big ships jump in and their fighters pour out. It builds from a patrol to full broadsides, then a climax where the enemy flagship fires its main gun.',
  },
  {
    icon: Hourglass,
    color: '#a855f7',
    title: 'A war that grows',
    body: 'Your war starts the day you set the wallpaper. Over the next thirty days both sides bring more fighters, more escorts and gold-marked aces.',
  },
  {
    icon: Flame,
    color: '#ef4444',
    title: 'The fall of a flagship',
    body: 'Once a day, the side that is losing pays for it: its flagship breaks in three, and the burning pieces drift apart before another ship jumps in to take its place.',
  },
  {
    icon: Crosshair,
    color: '#f59e0b',
    title: 'Join the fight',
    body: 'Tap an enemy fighter and your pilots go after it. Tap empty space to burst a flak shell there. Double-tap to call in a wing of three.',
  },
  {
    icon: BatteryCharging,
    color: '#22c55e',
    title: 'Your battery is the shield',
    body: 'Your flagship’s shield is as strong as your battery. Plug your phone in and its engines burn brighter.',
  },
  {
    icon: Globe,
    color: '#60a5fa',
    title: 'Five battlefields',
    body: 'A ringed planet, a cracked ice moon, a dark world split by glowing lava, a violet nebula, or a black hole that bends the light around it.',
  },
];

const included: Included = {
  inApp: ['The Ringed planet battlefield', 'The fleet carrier and the ring carrier', 'Every touch and every other setting'],
  unlockLabel: 'Choose your price, from $1, once, to unlock',
  unlock: ['Ice moon', 'Ember world', 'Violet nebula', 'Black hole', 'The Star carrier for your fleet', 'The Dreadnought for theirs'],
  note: 'Any purchase unlocks all of them for good. No ads and no subscription. The battle has bright explosions and flashes of light.',
};

export default function SpaceBattlePage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
