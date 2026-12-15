import type { Metadata } from 'next';
import { BatteryMedium, Eye, Globe, Hand, Snowflake, Sparkles } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/snowglobe/Store Listing/2026/play-listing.md, the full description. It describes
// version 1.0 (ten globes, two views, backgrounds, bases and glass, the choose-your-price unlock).
const app = apps.snowglobe;

export const metadata: Metadata = landingMetadata(app);

const intro =
  'Your phone is a snow globe. Shake it and a blizzard fills the glass, swirling round the rooftops and trees with the liquid inside, then drifting down until the last flake lands.';

const features: Feature[] = [
  {
    icon: Snowflake,
    color: '#60a5fa',
    title: 'Real snow, not a video',
    body: 'Thousands of flakes are simulated as you move: a shake, a swing or a turn sets the liquid swirling and carries the snow with it. It tumbles, catches the light and settles on roofs, branches and the ground, always back onto the little world inside, however you hold your phone.',
  },
  {
    icon: Hand,
    color: '#3b82f6',
    title: 'Touch it',
    body: 'Tap the glass to puff snow off a rooftop. Drag your finger to stir a swirl through the liquid.',
  },
  {
    icon: Globe,
    color: '#a855f7',
    title: 'Ten snow globes',
    bullets: [
      'Alpine village: chalets, a clock tower and a copper dome under the mountains',
      'Paris: the Eiffel Tower above snowy rooftops',
      'New York: the Statue of Liberty and the skyline',
      'London: Big Ben, the Palace of Westminster and a red bus on the bridge',
      "Santa's workshop: a log house at the North Pole under the northern lights",
      'Snowman: a packed-snow snowman in a pine wood',
      'Christmas tree: a snowy fir hung with glass baubles in a lit square',
      'Venice: gondolas on the water in front of the Campanile',
      'Rome: the Colosseum in winter',
      'Neuschwanstein: a fairytale castle on its crag',
    ],
  },
  {
    icon: Eye,
    color: '#f59e0b',
    title: 'Two ways to look',
    body: 'Inside the globe, among the houses with snow falling all round you. Or on a table: the whole globe on its base, in front of one of 28 backgrounds, from a fireplace to the northern lights, or in the place it holds, with six bases and glass that bends the room behind it like a real water-filled globe.',
  },
  {
    icon: Sparkles,
    color: '#ec4899',
    title: 'Every world moves',
    body: 'Lights twinkle, fires burn, boats and traffic go by and clocks tell the real time. Turn on Always swirling and the snow keeps drifting by itself.',
  },
  {
    icon: BatteryMedium,
    color: '#14b8a6',
    title: 'Easy on the battery',
    body: "Once the snow has landed, the wallpaper draws half as often; turn off Moving scenes and it rests completely. Battery saver slows it down when your battery is low, and it stops drawing whenever it's hidden.",
  },
];

const included: Included = {
  inApp: [
    'The Alpine village globe, in both views',
    'Shaking, tapping and stirring',
    'Every background, base and glass',
    'Every setting',
  ],
  unlockLabel: 'Choose your price, from $1, once, to unlock',
  unlock: [
    'Paris',
    'New York',
    'London',
    'Venice',
    'Rome',
    'Neuschwanstein',
    "Santa's workshop",
    'Snowman',
    'Christmas tree',
  ],
  note: 'Any purchase unlocks all nine globes for good. No ads and no subscription.',
};

export default function SnowGlobePage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
