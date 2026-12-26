import type { Metadata } from 'next';
import { BatteryCharging, BatteryMedium, Boxes, Hand, Layers, Palette } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/parallax-cube/Store Listing/2026/play-listing.md, section 5 (written from
// the 4.0.1 full description in section 2). It describes version 4.0.1 (five styles, the theme colors,
// Charging Glow and Low Battery Warning, the choose-your-price unlock).
const app = apps['parallax-cube'];

export const metadata: Metadata = landingMetadata(app);

const intro =
  'A wall of 3D cubes on your home screen that moves with you. Tilt your phone and the cubes shift in real depth, as if you were looking at them through glass. Tap and a wave ripples through them; plug in and light rises through their edges to your battery level.';

const features: Feature[] = [
  {
    icon: Boxes,
    color: '#6366f1',
    title: 'Real depth',
    body: 'Slide 3D Depth from the classic flat look to deep perspective that shifts as you tilt.',
  },
  {
    icon: Layers,
    color: '#a855f7',
    title: 'Five styles',
    bullets: [
      'Classic: the original matte look',
      'Gloss: a lacquer finish whose reflections sweep as you tilt',
      'Neon: dark cubes with glowing edges',
      'Blueprint: flat cubes with inked edges',
      'Chrome: polished metal',
    ],
  },
  {
    icon: Hand,
    color: '#3b82f6',
    title: 'Touch it',
    body: 'Tap to send a ripple, drag a finger to sink the cubes, double-tap to change color.',
  },
  {
    icon: Palette,
    color: '#ec4899',
    title: 'Your theme',
    body: "Match System Colors takes your phone's Material You color; Dark Theme Color switches with dark mode.",
  },
  {
    icon: BatteryCharging,
    color: '#22c55e',
    title: 'Battery at a glance',
    body: 'Charging Glow fills the cube edges with light up to your battery level, and under 15% they pulse red until you plug in.',
  },
  {
    icon: BatteryMedium,
    color: '#14b8a6',
    title: 'Light on resources',
    body: "Every cube is drawn in a single pass, and the wallpaper pauses whenever it's hidden.",
  },
];

const included: Included = {
  inApp: [
    'White and Black',
    'All five styles',
    'Every motion and touch effect',
    'Charging Glow and Low Battery Warning',
  ],
  unlockLabel: 'Choose your price, once, to unlock',
  unlock: ['11 more colors', 'Custom Color and Color Mix', 'Match System Colors', 'Color Drift'],
  note: 'Any purchase unlocks them for good. No ads and no subscription.',
};

export default function ParallaxCubePage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
