// The fifteen live wallpaper apps: the facts the landing pages, their layouts, the sitemap and the
// home page's product cards share. Page copy lives in each app's own `app/<slug>/page.tsx`.

export const SITE_URL = 'https://www.briarebrothers.com';

export type AppSlug =
  | 'reactor'
  | 'enchanted-rose'
  | 'material-live-wallpaper'
  | 'gangsters-paradise'
  | 'hexorb'
  | 'tiltwater'
  | 'snowglobe'
  | 'parallax-cube'
  | 'angle'
  | 'pinpoint'
  | 'dunefield'
  | 'geartrain'
  | 'tonights-moon'
  | 'space-battle'
  | 'cut-gem';

export interface WallpaperApp {
  slug: AppSlug;
  /** Short name used in the header, buttons and the home card. */
  name: string;
  /** Words after the name in the H1 and page title, e.g. "3D Live Wallpaper". */
  kind: string;
  packageId: string;
  /** The Play short description; the page lead and the home card text. */
  shortDescription: string;
  /** The meta description for search results and link previews. */
  metaDescription: string;
}

export const apps: Record<AppSlug, WallpaperApp> = {
  reactor: {
    slug: 'reactor',
    name: 'Reactor',
    kind: '3D Live Wallpaper',
    packageId: 'com.space.reactor',
    shortDescription: 'A glowing 3D reactor core with lightning that moves as you tilt your phone.',
    metaDescription:
      'Reactor is a real-time 3D live wallpaper for Android: a glowing reactor core with lightning that moves as you tilt your phone. Three sci-fi scenes, seven colors.',
  },
  'enchanted-rose': {
    slug: 'enchanted-rose',
    name: 'Enchanted Rose',
    kind: 'Live Wallpaper',
    packageId: 'com.space.enchantedrose',
    shortDescription: 'A 3D rose under glass that wilts and drops petals as your battery runs down.',
    metaDescription:
      'Enchanted Rose is a 3D live wallpaper for Android that doubles as a battery meter: a rose under glass that wilts and drops its petals as your battery runs down.',
  },
  'material-live-wallpaper': {
    slug: 'material-live-wallpaper',
    name: 'Materials',
    kind: '3D Live Wallpaper',
    packageId: 'com.space.materiallwp',
    shortDescription: '33 real 3D materials, from flowing lava to carbon fiber, that tilt with you.',
    metaDescription:
      'Materials is a 3D live wallpaper for Android: 33 realistic materials, from flowing lava to carbon fiber, that tilt, shift and catch the light as you move your phone.',
  },
  'gangsters-paradise': {
    slug: 'gangsters-paradise',
    name: 'Gangsters Paradise',
    kind: 'Live Wallpaper',
    packageId: 'com.space.gangsters',
    shortDescription: 'A 3D mafia hideout on your home screen, with rising smoke and a working clock.',
    metaDescription:
      'Gangsters Paradise is a 3D live wallpaper for Android: a mafia hideout with rising smoke, swappable props and a wall clock that keeps your real local time.',
  },
  hexorb: {
    slug: 'hexorb',
    name: 'HexOrb',
    kind: '3D Live Wallpaper',
    packageId: 'com.space.hexorb',
    shortDescription: 'A glowing 3D hexagon orb that ripples at your touch and lights up as you charge.',
    metaDescription:
      'HexOrb is a 3D live wallpaper for Android: a glowing orb of hexagons that ripples at your touch, spins with your swipes and lights up when you plug in.',
  },
  tiltwater: {
    slug: 'tiltwater',
    name: 'Tiltwater',
    kind: 'Water Live Wallpaper',
    packageId: 'com.briarebrothers.tiltwater',
    shortDescription: 'A little pool filled to your battery level. Tilt your phone and it stays level.',
    metaDescription:
      'Tiltwater is a live wallpaper for Android: a little pool of water filled to your battery level that stays level with the real horizon as you tilt your phone.',
  },
  snowglobe: {
    slug: 'snowglobe',
    name: 'Snow Globe Worlds',
    kind: 'Live Wallpaper',
    packageId: 'com.briarebrothers.snowglobe',
    shortDescription: 'Shake your phone and it snows. Ten 3D snow globes, from the Alps to Christmas.',
    metaDescription:
      'Snow Globe Worlds is a 3D live wallpaper for Android: shake your phone and the snow swirls through the liquid in the globe, then settles on the roofs and trees of ten little worlds.',
  },
  'parallax-cube': {
    slug: 'parallax-cube',
    name: 'Parallax Cube',
    kind: 'Live Wallpaper',
    packageId: 'com.space.parallaxcube',
    shortDescription: '3D cubes that tilt with your phone, match your theme and glow as you charge.',
    metaDescription:
      "Parallax Cube is a 3D live wallpaper for Android: a wall of cubes that shifts in real depth as you tilt your phone, takes your theme's colors and glows up to your battery level as you charge.",
  },
  angle: {
    slug: 'angle',
    name: 'Angle',
    kind: 'Live Wallpaper',
    packageId: 'com.space.angle',
    shortDescription: 'Fly through glowing angles of light, with real depth as you turn your phone.',
    metaDescription:
      'Angle is a 3D live wallpaper for Android: fly through angles of light that come into focus, blur as they pass and shift in real depth as you turn your phone. Eight color themes.',
  },
  pinpoint: {
    slug: 'pinpoint',
    name: 'Pinpoint',
    kind: '3D Live Wallpaper',
    packageId: 'com.briarebrothers.pinpoint',
    shortDescription: 'A wall of metal pins that dents under your finger, ripples and springs back.',
    metaDescription:
      'Pinpoint is a 3D live wallpaper for Android: a wall of metal pins that sinks under your finger, ripples when you double-tap, catches the light as you tilt and fills up as you charge.',
  },
  dunefield: {
    slug: 'dunefield',
    name: 'Dunefield',
    kind: 'Live Wallpaper',
    packageId: 'com.briarebrothers.dunefield',
    shortDescription: 'Living sand dunes from above, in time lapse. You set the wind and the rain.',
    metaDescription:
      'Dunefield is a live wallpaper for Android: sand dunes seen from above in time lapse, built, moved and split by winds you set, with plants that come and go with the rain.',
  },
  geartrain: {
    slug: 'geartrain',
    name: 'Geartrain',
    kind: 'Watch Live Wallpaper',
    packageId: 'com.briarebrothers.geartrain',
    shortDescription: 'A mechanical watch movement that keeps the real time. Every gear truly turns.',
    metaDescription:
      'Geartrain is a live wallpaper for Android: a mechanical watch movement that keeps the real time, with a tourbillon, a power gauge that shows your battery, and five finishes.',
  },
  'tonights-moon': {
    slug: 'tonights-moon',
    name: 'Tonight’s Moon',
    kind: 'Live Wallpaper',
    packageId: 'com.briarebrothers.tonightsmoon',
    shortDescription: 'The real Moon, right now: true phase, real craters and shadows, five styles.',
    metaDescription:
      'Tonight’s Moon is a live wallpaper for Android: the Moon as it is right now, with its true phase, shadows cast by its real terrain, real lunar eclipses and five styles.',
  },
  'space-battle': {
    slug: 'space-battle',
    name: 'Space Battle 3D',
    kind: 'Live Wallpaper',
    packageId: 'com.briarebrothers.spacebattle',
    shortDescription: 'A 3D space battle on your home screen. Tap to send your fighters into the war.',
    metaDescription:
      'Space Battle 3D is a live wallpaper for Android: two fleets at war on your home screen, with a fresh battle every hour, a war that grows over thirty days and five battlefields.',
  },
  'cut-gem': {
    slug: 'cut-gem',
    name: 'Cut Gem',
    kind: 'Diamond Live Wallpaper',
    packageId: 'com.briarebrothers.cutgem',
    shortDescription: 'A cut gem turns in the light and throws rainbows as you tilt. Drag to spin it.',
    metaDescription:
      'Cut Gem is a live wallpaper for Android: a cut stone that flashes and throws rainbows as you tilt, with twelve stones, ten cuts, six lights and a gold ring that carries your own words.',
  },
};

/** Display order for the home card and the sitemap. An app joins it once it is live on Google Play. */
export const appSlugs: AppSlug[] = [
  'enchanted-rose',
  'reactor',
  'material-live-wallpaper',
  'hexorb',
  'gangsters-paradise',
  'tiltwater',
  'snowglobe',
  'parallax-cube',
  'angle',
  'pinpoint',
  'dunefield',
];

/** H1 and JSON-LD name, e.g. "Reactor 3D Live Wallpaper". */
export const fullName = (app: WallpaperApp) => `${app.name} ${app.kind}`;

/** The plain Play listing address, for search engines (JSON-LD). For a link people tap, use playUrl. */
export const playListingUrl = (app: Pick<WallpaperApp, 'packageId'>) =>
  `https://play.google.com/store/apps/details?id=${app.packageId}`;

/** Where on the site a Play link sits. It shows up as the campaign of the installs it brings. */
export type PlayLinkPlace = 'landing_top' | 'landing_bottom' | 'home_list';

/**
 * A Play link for people to tap. Google Play passes the referrer to the installed app, whose analytics
 * then count the install as "briarebrothers.com / website" instead of "(direct)".
 */
export const playUrl = (app: Pick<WallpaperApp, 'packageId'>, place: PlayLinkPlace) => {
  const referrer = `utm_source=briarebrothers.com&utm_medium=website&utm_campaign=${place}`;
  return `${playListingUrl(app)}&referrer=${encodeURIComponent(referrer)}`;
};

export const appPath = (app: WallpaperApp) => `/${app.slug}`;
export const privacyPath = (app: WallpaperApp) => `/${app.slug}/privacy-policy`;
export const termsPath = (app: WallpaperApp) => `/${app.slug}/terms-of-service`;

/** Images under public/apps/<slug>/. The file names are fixed: swap the files, not the code. */
export const iconPath = (app: WallpaperApp) => `/apps/${app.slug}/icon.png`;
export const ogImagePath = (app: WallpaperApp) => `/apps/${app.slug}/og.jpg`;
export const screenshotPaths = (app: WallpaperApp) =>
  [1, 2, 3, 4].map((n) => `/apps/${app.slug}/screen-${n}.jpg`);
