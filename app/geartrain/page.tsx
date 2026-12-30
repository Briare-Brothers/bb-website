import type { Metadata } from 'next';
import { BatteryCharging, Cog, Hand, Layers, Palette, Smartphone } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/geartrain/Store Listing/2026/play-listing.md, the full description of version 1.0.
const app = apps.geartrain;

export const metadata: Metadata = landingMetadata(app);

const intro =
  'The inside of a mechanical watch on your home screen. Every wheel meshes with the next and turns at its true rate, driven by your phone’s clock, so the movement keeps the real time.';

const features: Feature[] = [
  {
    icon: Cog,
    color: '#f59e0b',
    title: 'A working movement',
    body: 'Not a video: the gear train was designed for this wallpaper, tooth by tooth. The balance swings four times a second and the tourbillon cage goes round once a minute.',
  },
  {
    icon: BatteryCharging,
    color: '#14b8a6',
    title: 'It knows your phone',
    body: 'The power gauge shows your battery, and the winding weight turns now and then while you charge.',
  },
  {
    icon: Hand,
    color: '#3b82f6',
    title: 'Touch it',
    body: 'Drag to swing the winding weight and watch it spin and settle. Tap to send a sweep of light across the metal.',
  },
  {
    icon: Layers,
    color: '#a855f7',
    title: 'Take it apart',
    body: 'Double-tap to lift the movement apart into its layers, then let it settle back.',
  },
  {
    icon: Smartphone,
    color: '#60a5fa',
    title: 'Tilt it',
    body: 'Your eye moves round the movement as you tilt your phone: bridges slide over wheels and shadows shift.',
  },
  {
    icon: Palette,
    color: '#ec4899',
    title: 'Five finishes',
    body: 'Rose gold, blackened steel, clear sapphire, steampunk brass, or the whole movement as a blueprint.',
  },
];

const included: Included = {
  inApp: ['The Rose gold finish', 'Every touch and the tilt', 'Every setting'],
  unlockLabel: 'Choose your price, from $1, once, to unlock',
  unlock: ['Blackened steel', 'Clear sapphire', 'Steampunk brass', 'Blueprint'],
  note: 'Any purchase unlocks all four finishes for good. No ads and no subscription.',
};

export default function GeartrainPage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
