#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Merges any new videos from YouTube's public RSS feeds into src/data/episodes.js.
//
// Runs automatically before every build (see the "prebuild" script in package.json).
//
// Design notes:
//  - No API key, no quota, no credentials. These feeds are public.
//  - NEVER fails the build. If YouTube is unreachable, the feed is malformed, or
//    anything else goes wrong, this logs a warning and exits 0, leaving the
//    committed episode data untouched. A broken feed must not break a deploy.
//  - Only ADDS episodes it has not seen. It never edits or deletes existing
//    entries, so any manual correction you make to episodes.js survives.
//  - RSS carries no duration field, so new entries arrive with duration: null.
//    The UI omits the duration when it is null. Fill it in by hand, or re-run
//    the spreadsheet importer, when you want it displayed.
// ---------------------------------------------------------------------------

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_FILE = path.join(ROOT, 'src/data/episodes.js');

// The episode library tracks ONE playlist, not the whole channel. Anything
// uploaded outside this playlist - shorts, clips, promos - is ignored.
//
// This is the same playlist as the YouTube Studio URL
// (studio.youtube.com/playlist/PL2PcECQX5jFTTG9wlPd8fPG0Qj2Dtw-7R/videos);
// the ID is identical, and the public feed is used so no login is required.
//
// Do NOT add the channel feed back here. That is what pulled in shorts.
const PLAYLIST_ID = 'PL2PcECQX5jFTTG9wlPd8fPG0Qj2Dtw-7R';

const FEEDS = [`https://www.youtube.com/feeds/videos.xml?playlist_id=${PLAYLIST_ID}`];

// Second line of defence: anything under this length is not a full episode.
// RSS does not carry duration, so how strictly this is enforced depends on
// whether YOUTUBE_API_KEY is set - see resolveDurations() below.
export const MIN_SECONDS = 120;

// Videos deliberately kept out of the episode library.
// wYO6uKxuQkM = the 29s series trailer (shown separately on the Home page)
// sfany3yasBo = a sub-minute clip with no description
const SKIP_IDS = new Set(['wYO6uKxuQkM', 'sfany3yasBo']);

const TIMEOUT_MS = 10000;

// --- Guest extraction (mirrors scripts/build_episodes.py) -------------------

const PATTERNS = [
  /[Ff]eaturing\s+(.+?)\s*(?:[—\-|]|$)/,
  /\bwith\s+(.+?)\s*(?:[—\-|]|$)/,
];

const ROLE = new Set([
  'founder', 'co-owner', 'coowner', 'owner', 'ceo', 'creator', 'chiropractic',
  'physician', 'brand', 'senior', 'president', 'director', 'helping', 'drip',
  'real', 'modern', 'turning', 'lead', 'the', 'how', 'understanding', 'from',
  'discipline', 'more', 'clean', 'designing',
]);

const STOP = new Set(['passion', 'purpose', 'us', 'you', 'your', 'me', 'confidence', 'clarity']);

function cleanTitle(title) {
  return title.replace(/\u{1F399}\u{FE0F}?/gu, '').replace(/\s+/g, ' ').trim().replace(/^[|—\-\s]+|[|—\-\s]+$/g, '');
}

function trimRole(name) {
  const cut = name.split(/["\u201c\u201d(,&]/)[0].trim();
  const out = [];
  for (const word of cut.split(/\s+/)) {
    if (ROLE.has(word.toLowerCase().replace(/[.:]/g, '')) && out.length) break;
    out.push(word);
  }
  return out.join(' ').replace(/^[.:|—\-\s]+|[.:|—\-\s]+$/g, '');
}

function extractGuest(title) {
  const t = cleanTitle(title);
  for (const pattern of PATTERNS) {
    const match = t.match(pattern);
    if (!match) continue;
    let name = match[1].split('|')[0].trim();
    if (!name || STOP.has(name.toLowerCase())) continue;
    name = trimRole(name);
    const words = name.split(/\s+/).filter(Boolean);
    if (words.length > 1 && words.length <= 4 && words.every((w) => /^[A-Z"\u201c']/.test(w))) {
      return name;
    }
  }
  return null; // Better an empty guest field than a wrong one.
}

// --- Duration / shorts filtering -------------------------------------------

function isoToSeconds(iso) {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso || '');
  if (!m) return null;
  return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
}

function secondsToClock(total) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Exact durations via the YouTube Data API. Only used when YOUTUBE_API_KEY is
 * set. Returns a Map of id -> seconds, or null if unavailable, in which case
 * the caller falls back to the shorts probe.
 */
export async function resolveDurations(ids, key = process.env.YOUTUBE_API_KEY) {
  if (!key || ids.length === 0) return null;
  const url = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${ids.join(',')}&key=${key}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`YouTube API returned ${response.status}`);
  const body = await response.json();
  const map = new Map();
  for (const item of body.items || []) {
    const seconds = isoToSeconds(item.contentDetails?.duration);
    if (seconds !== null) map.set(item.id, seconds);
  }
  return map;
}

/**
 * No-API-key fallback. A Shorts URL serves a 200 for an actual short and
 * redirects to /watch for anything longer. One request per new video.
 * Fails open: if the probe itself errors, the video is kept, since the
 * playlist is curated and a false exclusion is worse than a false include.
 */
export async function isShort(id, fetcher = fetch) {
  try {
    const response = await fetcher(`https://www.youtube.com/shorts/${id}`, {
      method: 'HEAD',
      redirect: 'manual',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.status === 200;
  } catch {
    return false;
  }
}

// --- Feed parsing -----------------------------------------------------------

function decodeEntities(text) {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, '&'); // last, so it cannot double-decode
}

function tag(block, name) {
  const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return match ? decodeEntities(match[1]).trim() : '';
}

function parseFeed(xml) {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  return entries
    .map((entry) => {
      const id = tag(entry, 'yt:videoId');
      if (!id) return null;
      const thumb = entry.match(/<media:thumbnail[^>]*url="([^"]+)"/);
      return {
        id,
        title: cleanTitle(tag(entry, 'title')),
        guest: null,
        publishedAt: tag(entry, 'published'),
        duration: null,
        description: tag(entry, 'media:description'),
        url: `https://youtu.be/${id}`,
        thumbnail: thumb ? thumb[1] : `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
      };
    })
    .filter(Boolean);
}

async function fetchFeed(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'the-podcast-lane-build/1.0' },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return parseFeed(await response.text());
  } finally {
    clearTimeout(timer);
  }
}

// --- Writing ----------------------------------------------------------------

const BANNER = `// AUTO-GENERATED. Regenerated by scripts/sync-episodes.mjs at build time and by
// scripts/build_episodes.py from the spreadsheet export.
// Existing entries are preserved verbatim; only genuinely new videos are appended.
// New entries pulled from RSS have duration: null, because the feed omits it.

`;

function serialize(trailer, episodes) {
  return (
    BANNER +
    `export const trailer = ${JSON.stringify(trailer, null, 2)};\n\n` +
    `export const episodes = ${JSON.stringify(episodes, null, 2)};\n\n` +
    'export const guests = [...new Set(episodes.map(e => e.guest).filter(Boolean))].sort(\n' +
    '  (a, b) => a.localeCompare(b)\n);\n\n' +
    'export const latestEpisode = episodes[0];\nexport const recentEpisodes = episodes.slice(1, 4);\n'
  );
}

export async function sync({
  write = true,
  feeds = FEEDS,
  fetcher = fetchFeed,
  durationLookup = resolveDurations,
  shortCheck = isShort,
} = {}) {
  const current = await import(`${DATA_FILE}?t=${Date.now()}`);
  const existing = current.episodes;
  const known = new Set(existing.map((e) => e.id));

  const incoming = [];
  for (const url of feeds) {
    try {
      incoming.push(...(await fetcher(url)));
    } catch (error) {
      console.warn(`  feed unavailable (${url.split('?')[1]}): ${error.message}`);
    }
  }

  const candidates = [];
  const seen = new Set();
  for (const video of incoming) {
    if (known.has(video.id) || SKIP_IDS.has(video.id) || seen.has(video.id)) continue;
    seen.add(video.id);
    candidates.push({ ...video, guest: extractGuest(video.title) });
  }

  // Length gate. Exact when an API key is available, probe-based otherwise.
  const fresh = [];
  const rejected = [];
  let durations = null;
  try {
    durations = await durationLookup(candidates.map((v) => v.id));
  } catch (error) {
    console.warn(`  duration lookup unavailable (${error.message}); falling back to the shorts probe`);
  }

  for (const video of candidates) {
    if (durations) {
      const seconds = durations.get(video.id);
      if (seconds !== undefined && seconds < MIN_SECONDS) {
        rejected.push({ ...video, reason: `${secondsToClock(seconds)} is under the minimum` });
        continue;
      }
      if (seconds !== undefined) video.duration = secondsToClock(seconds);
    } else if (await shortCheck(video.id)) {
      rejected.push({ ...video, reason: 'detected as a Short' });
      continue;
    }
    fresh.push(video);
  }

  const merged = [...existing, ...fresh].sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt),
  );

  if (write && fresh.length > 0) {
    await fs.writeFile(DATA_FILE, serialize(current.trailer, merged), 'utf8');
  }

  return { fresh, rejected, total: merged.length };
}

// --- CLI --------------------------------------------------------------------

const invokedDirectly = process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) {
  try {
    const { fresh, rejected, total } = await sync();
    rejected.forEach((e) => console.log(`  - skipped: ${e.title.slice(0, 60)} (${e.reason})`));
    if (fresh.length === 0) {
      console.log(`Episodes: up to date (${total}).`);
    } else {
      console.log(`Episodes: added ${fresh.length}, now ${total}.`);
      fresh.forEach((e) =>
        console.log(`  + ${e.title}${e.guest ? ` (${e.guest})` : ''}${e.duration ? ` [${e.duration}]` : ''}`));
      if (fresh.some((e) => !e.duration)) {
        console.log('  Some durations are blank. Set YOUTUBE_API_KEY to fill them automatically.');
      }
    }
  } catch (error) {
    // Never break the build over a feed problem.
    console.warn(`Episodes: sync skipped (${error.message}). Using committed data.`);
  }
  process.exit(0);
}
