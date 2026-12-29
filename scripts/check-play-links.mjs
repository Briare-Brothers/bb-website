// Runs after `next build` (see package.json). Fails the build if a link to a Google Play listing in
// the exported pages doesn't say it came from this site, because installs from such a link are
// counted as "(direct)". Build links with playUrl() in lib/apps.ts, which adds the tag.

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.argv[2] ?? fileURLToPath(new URL('../out', import.meta.url));

const isListing = (href) => /^(https?:)?\/\/play\.google\.com\/store\/apps\/details|^market:\/\/details/i.test(href);

/** What's wrong with a listing link, or null. */
function problem(href) {
  const params = new URL(href, 'https://play.google.com').searchParams;
  if (!params.get('id')) return 'no app id';
  const referrer = new URLSearchParams(params.get('referrer') ?? '');
  if (referrer.get('utm_source') !== 'briarebrothers.com') return 'no utm_source=briarebrothers.com';
  if (referrer.get('utm_medium') !== 'website') return 'no utm_medium=website';
  if (!referrer.get('utm_campaign')) return 'no utm_campaign';
  return null;
}

const pages = readdirSync(outDir, { recursive: true }).filter((f) => f.endsWith('.html'));
let links = 0;
const bad = [];

for (const page of pages) {
  const html = readFileSync(join(outDir, page), 'utf8');
  for (const [, , value] of html.matchAll(/<a\b[^>]*?\shref=(["'])(.*?)\1/gis)) {
    const href = value.replace(/&amp;|&#38;|&#x26;/gi, '&');
    if (!isListing(href)) continue;
    links += 1;
    const why = problem(href);
    if (why) bad.push(`  ${page}: ${href} (${why})`);
  }
}

if (bad.length > 0) {
  console.error(`Google Play links without this site's tag:\n${bad.join('\n')}\nUse playUrl() from lib/apps.ts.`);
  process.exit(1);
}
if (links === 0) {
  console.error(`No Google Play listing links found in ${relative(process.cwd(), outDir) || outDir}: is this the exported site?`);
  process.exit(1);
}
console.log(`Google Play links: ${links} on ${pages.length} pages, all tagged.`);
