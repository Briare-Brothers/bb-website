import type { Metadata } from 'next';
import { Hand, Mountain, Sprout, Sun, Timer, Wind } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/dunefield/Store Listing/2026/play-listing.md, the full description of version 1.0.
const app = apps.dunefield;

export const metadata: Metadata = landingMetadata(app);

const intro =
  'Sand dunes seen from high above, in time lapse. Wind builds them, marches them along and splits them apart, and plants come and go with the rain. It never repeats.';

const features: Feature[] = [
  {
    icon: Mountain,
    color: '#f59e0b',
    title: 'A living desert',
    body: 'Not a video: the sand is simulated on your phone with the kind of model dune scientists use, so dunes form, move, merge and split by themselves.',
  },
  {
    icon: Wind,
    color: '#60a5fa',
    title: 'You set the wind',
    body: 'Point one or more winds on a dial over the live dunes and set how hard they blow. Different winds build different dunes.',
  },
  {
    icon: Hand,
    color: '#3b82f6',
    title: 'Touch the sand',
    body: 'Drag to plough a furrow, tap to scatter seeds, and double-tap for rain.',
  },
  {
    icon: Sprout,
    color: '#22c55e',
    title: 'Plants and rain',
    body: 'Plants spread in wet years, hold the sand and turn the dunes around them into new shapes. In some deserts, rain fills the hollows.',
  },
  {
    icon: Sun,
    color: '#ec4899',
    title: 'Your kind of light',
    body: 'Let days fly by, follow the time on your phone, or keep it always afternoon.',
  },
  {
    icon: Timer,
    color: '#a855f7',
    title: 'Your pace',
    body: 'Choose how many days pass each second and how high up you are. Come back later and the time you missed rushes past.',
  },
];

const included: Included = {
  inApp: ['The Golden sea and White lagoons deserts', 'Ploughing, seeds and rain', 'Every wind, sand, plant and light setting'],
  unlockLabel: 'Choose your price, from $1, once, to unlock',
  unlock: ['Red desert', 'Green coast', 'Star sands', 'Mars'],
  note: 'Any purchase unlocks all four deserts for good. No ads and no subscription.',
};

export default function DunefieldPage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
