import type { Metadata } from 'next';
import { Hand, Moon, Mountain, Palette, Smartphone, Sunrise } from 'lucide-react';
import AppLanding, { landingMetadata, type Feature, type Included } from '@/components/AppLanding';
import { apps } from '@/lib/apps';

// Copy: Work/live-wallpapers/tonights-moon/Store Listing/2026/play-listing.md, the full description of version 1.0.
const app = apps['tonights-moon'];

export const metadata: Metadata = landingMetadata(app);

const intro =
  'Tonight’s real Moon on your home screen: the true phase, the way it leans and its slow wobble, worked out on your phone from the date and time.';

const features: Feature[] = [
  {
    icon: Moon,
    color: '#f1e3c2',
    title: 'The Moon right now',
    body: 'Not a set of photos: your phone works out where the Moon and the Sun are, then lights a model of the Moon. It works without an internet connection and never asks for your location.',
  },
  {
    icon: Mountain,
    color: '#f59e0b',
    title: 'Real shadows',
    body: 'The model is built from NASA’s maps of the surface, so mountains and crater walls cast their own shadows along the line between day and night.',
  },
  {
    icon: Sunrise,
    color: '#ef4444',
    title: 'Real eclipses',
    body: 'When a total lunar eclipse comes, the Earth’s shadow crosses the Moon on your screen and turns it red.',
  },
  {
    icon: Hand,
    color: '#3b82f6',
    title: 'Touch the Moon',
    body: 'Tap a crater to learn its name. Double-tap to watch the whole month go by. A setting lets you drag through the month.',
  },
  {
    icon: Smartphone,
    color: '#60a5fa',
    title: 'Tilt it',
    body: 'The Moon turns a little as you tilt your phone, as if you could look round its edge.',
  },
  {
    icon: Palette,
    color: '#a855f7',
    title: 'Five styles',
    body: 'A sky of quiet stars, a blood moon over dark hills, an engraved old map, cut paper, or the Moon over water.',
  },
];

const included: Included = {
  inApp: ['The True color style', 'Crater names and the month on a double tap', 'Every setting'],
  unlockLabel: 'Choose your price, from $1, once, to unlock',
  unlock: ['Blood moon', 'Engraved old map', 'Cut paper', 'Moon over water'],
  note: 'Any purchase unlocks all four styles for good. No ads and no subscription. Moon maps: NASA’s Scientific Visualization Studio. NASA does not endorse this app.',
};

export default function TonightsMoonPage() {
  return <AppLanding app={app} intro={intro} features={features} included={included} />;
}
