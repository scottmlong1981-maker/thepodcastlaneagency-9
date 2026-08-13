// ---------------------------------------------------------------------------
// Single source of truth for site-wide values.
// REPLACE SITE_URL if the production domain differs from the one listed on the
// show's Apple Podcasts page.
// ---------------------------------------------------------------------------

export const SITE_URL = 'https://www.thepodcastlaneagency.com';

export const SITE_NAME = 'The Podcast Lane';
export const SITE_TAGLINE = 'Connecting people one podcast at a time';

export const LINKS = {
  youtube: 'https://www.youtube.com/@Thepodcastlane',
  youtubePlaylist:
    'https://www.youtube.com/playlist?list=PL2PcECQX5jFTTG9wlPd8fPG0Qj2Dtw-7R',
  apple: 'https://podcasts.apple.com/us/podcast/the-podcast-lane/id1846258935',
  spotify:
    'https://open.spotify.com/show/0mt6uitQ0TTVl1q71nHmy4?si=a8fe79b573394bd5',
  instagram: 'https://www.instagram.com/podcast_lane/',
};

// Analytics stays inert until a real measurement ID is supplied.
// Set VITE_GA4_ID in the Netlify dashboard (Site settings > Environment variables).
export const GA4_ID = import.meta.env.VITE_GA4_ID || '';

export const FORM_NAMES = {
  guest: 'guest-request',
  sponsor: 'sponsor-opportunity',
  // Work With Us client inquiries. Kept as a distinct Netlify form so agency
  // leads never mix with guest applications or sponsor inquiries.
  inquiry: 'work-with-us-inquiry',
};

// ---------------------------------------------------------------------------
// LAUNCH DEPENDENCIES
// Each of these is intentionally empty. The corresponding page section renders
// only when a verified value is supplied, so nothing broken or invented ships.
// ---------------------------------------------------------------------------

// Verified Calendly scheduling URL for prospective-client calls. The event is
// known to be named "First Call with Elisa", but no URL has been supplied, so
// the booking section and both secondary CTAs stay hidden. See MISSING-ITEMS.md.
export const CALENDLY_URL = '';
export const CALENDLY_EVENT_NAME = 'First Call with Elisa';

// Learn More points at the show's own site, which is a different property from
// this agency site. Confirmed destination; not the canonical domain here.
export const LEARN_MORE_ROUTE = 'https://www.thepodcastlane.com/';

// Supplied "As Seen On" graphic. The artwork already contains its own heading,
// so the page must not print a second visible one. 1440x492.
export const AS_SEEN_ON_IMAGE = '/as-seen-on.png';

// Supplied Velvet Table artwork. Portrait, 972x1280. Never crop to a banner.
export const VELVET_TABLE_IMAGE = '/velvet-table.jpg';

// Payment/deposit is NOT implemented. No approved amount, purpose, or
// production payment destination exists. Do not wire this up without written
// approval and a verified live destination.
export const PAYMENT_ENABLED = false;
