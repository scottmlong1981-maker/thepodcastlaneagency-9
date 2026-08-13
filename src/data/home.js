// ---------------------------------------------------------------------------
// Homepage configuration.
//
// Everything the Home page renders that is copy or a destination lives here, so
// the hero video can be swapped and CTA routes changed without touching JSX.
//
// REPLACING THE TEMPORARY HERO VIDEO
// The hero currently reuses the 10 in 10 trailer already in the episode data.
// When the permanent sizzle reel exists, replace the two lines marked below with
// the new video's YouTube ID and poster URL. Nothing else needs to change, and
// the "New Here" section keeps its own copy of the trailer regardless.
// ---------------------------------------------------------------------------

import { trailer } from './episodes';

// Single source for the guest-application route, used by three CTAs.
const APPLY_ROUTE = '/become-a-guest#application';
const CONTACT_ROUTE = '/work-with-us';
const EPISODES_ROUTE = '/episodes';

export const homeHero = {
  video: {
    id: trailer.id, // REPLACE with the sizzle reel's YouTube ID
    poster: trailer.thumbnail, // REPLACE with the sizzle reel's poster image
    title: 'The Podcast Lane, 10 in 10 trailer',
    temporary: true,
  },
  eyebrow: 'The Podcast Lane: 10 in 10',
  headline: 'Ten Stories. Ten Voices. One Season.',
  supporting: 'Meet the people and ideas shaping the latest season of 10 in 10.',
  business:
    'The Podcast Lane helps entrepreneurs, business owners, and professionals launch, produce, and grow their own podcasts.',
  primary: { label: 'Watch the Episodes', to: EPISODES_ROUTE },
  secondary: { label: 'Apply for the Next 10 in 10', to: APPLY_ROUTE },
};

export const homeEpisodes = {
  eyebrow: 'Featured episodes',
  heading: 'From the show',
  viewAll: { label: 'View All Episodes', to: EPISODES_ROUTE },
};

export const homeNewHere = {
  video: {
    id: trailer.id,
    poster: trailer.thumbnail,
    title: 'The Podcast Lane, 10 in 10 trailer',
  },
  eyebrow: 'New here',
  heading: 'Start with the 10 in 10 Trailer',
  supporting:
    'Ten-minute episodes. Ten experts per season. Twenty-nine seconds explains the format.',
  cta: {
    heading: 'Join Us for the Next 10 in 10',
    label: 'Apply Here',
    to: APPLY_ROUTE,
  },
};

export const homeFinalCta = {
  eyebrow: 'Get started',
  heading: 'Ready to Share Your Voice?',
  supporting: 'Tell us what you want to say and who needs to hear it.',
  primary: { label: 'Work With Us', to: CONTACT_ROUTE },
  secondary: { label: 'Apply for the Next 10 in 10', to: APPLY_ROUTE },
};

export const homeFounder = {
  eyebrow: 'Meet the founder',
  kicker: 'Every voice has power. Let\u2019s make yours heard.',
  name: 'Elisa Lane',
  bio: [
    'Elisa Lane is a seasoned podcast professional and marketing strategist with over 20 years of experience helping entrepreneurs and brands tell their stories. Since 2016 she has interviewed over 300 business leaders and changemakers.',
    'A former karate school and boutique owner, she knows what it takes to build something from the ground up. A native New Yorker now rooted in Arizona, her motivation comes from family and friends, and from leaving a legacy of connection and impact.',
  ],
  highlights: [
    'Fashion Expert appearance on KTVK 3TV',
    'Best Boutique Award, 2005',
    'Arizona Republic\u2019s Successful Woman Business Owner Award',
    'Fashion Expert, Martial Arts Instructor, and Studio Owner',
    'Founder of Elen Sparks Agency',
  ],
  actions: [
    { label: 'Work With The Podcast Lane', to: CONTACT_ROUTE },
    { label: 'Apply to Be a Guest', to: APPLY_ROUTE },
  ],
};
