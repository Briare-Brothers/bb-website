import type { Metadata } from 'next';
import { CalendarDays, Gem, Hand, Layers, PenLine, Sun } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/cut-gem/Store Listing/2026/play-listing.md, the full description of version 1.0.
const app = apps['cut-gem'];

export const metadata: Metadata = landingMetadata(app);

const intro =
  'A cut stone on your home screen, and the light followed through it. It bends on its way in, bounces from face to face and leaves split into colors, so the stone flashes and throws rainbows as it turns.';

const features: Feature[] = [
  {
    icon: Hand,
    color: '#5fd4ff',
    title: 'Tilt it, spin it',
    body: 'Tilt your phone and the lights move around the stone. Drag to spin it, tap for a burst of sparkle, and double-tap for the next stone.',
  },
  {
    icon: CalendarDays,
    color: '#ef4444',
    title: 'A stone for every month',
    body: 'Twelve stones, each with its own color and its own way of bending light. Birthstone of the month changes them for you.',
  },
  {
    icon: PenLine,
    color: '#f59e0b',
    title: 'A gold ring with your words',
    body: 'Engrave a name, a date or a few words. They stay hidden in the gold until you tap the ring, then glow in flowing script and slowly cool.',
  },
  {
    icon: Gem,
    color: '#a855f7',
    title: 'Ten cuts',
    body: 'Round, oval, cushion, princess, step, Asscher, pear, marquise or heart, or each stone’s own classic cut. Any stone can wear any of them.',
  },
  {
    icon: Sun,
    color: '#22c55e',
    title: 'Six lights',
    body: 'Studio lamps, candlelight, black velvet, a jeweler’s case or colored lamps. Or a light that follows your day, from rose at dawn to blue at night.',
  },
  {
    icon: Layers,
    color: '#60a5fa',
    title: 'Two more scenes',
    body: 'Light underneath catches the rosette of rainbows the stone throws. A handful is seven loose stones that slide and tumble as you tilt.',
  },
];

const included: Included = {
  inApp: ['Diamond and Ruby', 'Every cut and every light', 'Every touch and all the motion settings'],
  unlockLabel: 'Choose your price, from $1, once, to unlock',
  unlock: ['Ten more stones', 'The gold ring, with your engraving', 'Birthstone of the month', 'Light underneath', 'A handful'],
  note: 'Any purchase unlocks all of them for good. No ads and no subscription.',
};

export default function CutGemPage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
