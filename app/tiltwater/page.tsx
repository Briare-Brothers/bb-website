import type { Metadata } from 'next';
import { BatteryCharging, BatteryMedium, Globe, Hand, Ship, Waves } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/tiltwater/Store Listing/2026/play-listing.md, the full description. It describes
// version 1.0 (five worlds, six floating things, the choose-your-price unlock).
const app = apps.tiltwater;

export const metadata: Metadata = landingMetadata(app);

const intro =
  'A little pool of water lives on your home screen, filled to your battery level. Tilt your phone and the water stays level with the real horizon. It sloshes up the walls, settles back and rocks whatever is floating on it.';

const features: Feature[] = [
  {
    icon: Waves,
    color: '#1ea7bd',
    title: 'Real water, not a video',
    body: 'The water is simulated as you move: turn your phone on its side and it runs to the new low side, turn it upside down and it falls, give it a shake and it slaps from wall to wall.',
  },
  {
    icon: Hand,
    color: '#3b82f6',
    title: 'Touch it',
    body: 'Tap above the water to splash a drop in. Tap below the surface to send up bubbles. Drag your finger to stir a swirling wake through the pool.',
  },
  {
    icon: BatteryCharging,
    color: '#22c55e',
    title: 'Your battery at a glance',
    body: 'The water rises and falls with your battery; in the Clear pool, each row of tiles is 5%. Plug in and water pours in. Prefer a fixed height? Set the level to Low, Half or High.',
  },
  {
    icon: Ship,
    color: '#f59e0b',
    title: 'Something to float',
    body: 'A pirate ship, a rubber duck, a beach ball, a paper boat, a message in a bottle or a glass float rides the waves, or leave the water clear.',
  },
  {
    icon: Globe,
    color: '#a855f7',
    title: 'Five worlds',
    bullets: [
      'Clear pool: white and aqua tiles and bright turquoise water',
      'Wave toy: thick, smooth liquid in a clear acrylic box',
      'Space station: weightless water you can grab, drag and fling against the glass, with the Earth outside the window',
      'Snowy hot spring: milky turquoise water among snowy rocks, with steam and falling snow',
      "Alchemist's study: a glass vat of glowing emerald potion in a tower study at night",
    ],
  },
  {
    icon: BatteryMedium,
    color: '#14b8a6',
    title: "Rests when it's quiet",
    body: "After half a minute with no touch or tilt, the water calms and the wallpaper rests. It stops drawing whenever it's hidden.",
  },
];

const included: Included = {
  inApp: ['The Clear pool world', 'Tap, drag and the real horizon', 'All six floating things', 'Every setting'],
  unlockLabel: 'Choose your price, from $1, once, to unlock',
  unlock: ['Wave toy', 'Space station', 'Snowy hot spring', "Alchemist's study"],
  note: 'Any purchase unlocks all four worlds for good. No ads and no subscription.',
};

export default function TiltwaterPage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
