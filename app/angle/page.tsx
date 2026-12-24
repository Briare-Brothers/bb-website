import type { Metadata } from 'next';
import { BatteryCharging, ChevronsUp, Hand, Move3d, Palette, Sparkles } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/angle-live-wallpaper/Store Listing/2026/growth-2026-12.md, section 4,
// checked against the app's settings.json and scripts. It describes version 2.0 (eight themes, three
// styles, Parallax, depth of field, Battery Angle, the choose-your-price unlock).
const app = apps.angle;

export const metadata: Metadata = landingMetadata(app);

const intro =
  'Angle flies you through angles of light on your home screen. Each one starts soft in the distance, comes into focus, then blurs as it passes. Turn your phone and the near and far angles shift like the view through a window.';

const features: Feature[] = [
  {
    icon: ChevronsUp,
    color: '#38bdf8',
    title: 'Fly through the light',
    body: 'Angles drift past, cross and mix their colors, with depth of field you can set or turn off.',
  },
  {
    icon: Move3d,
    color: '#6366f1',
    title: 'Real parallax',
    body: "The phone's sensors shift near and far angles by different amounts as you turn it.",
  },
  {
    icon: Palette,
    color: '#ec4899',
    title: 'Your colors',
    body: 'Midnight, Sunset and Your Color come with the app. The unlock adds five more themes, including Daylight, which follows the time of day.',
  },
  {
    icon: Sparkles,
    color: '#14b8a6',
    title: 'Glass and Paper',
    body: 'Two styles that catch the light as you tilt.',
  },
  {
    icon: BatteryCharging,
    color: '#22c55e',
    title: 'Battery Angle',
    body: 'The angles open wider as your battery fills, and light runs across them while it charges.',
  },
  {
    icon: Hand,
    color: '#a855f7',
    title: 'Double-tap',
    body: 'Open the settings or step to the next color.',
  },
];

const included: Included = {
  inApp: [
    'Midnight, Sunset and Your Color',
    'Classic style',
    'Parallax, depth of field, Direction and Speed',
  ],
  unlockLabel: 'Choose your price, once, to unlock',
  unlock: ['Aurora, Ocean, Ember, Candy and Daylight', 'Glass and Paper', 'Battery Angle'],
  note: 'Any purchase unlocks them for good. No ads and no subscription.',
};

export default function AnglePage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
