# Unresolved dependencies

Only genuine blockers are listed. Everything else in the build is complete and verified.

## 1. Calendly booking URL

**Status:** blocking the booking section.

The event name is known to be **First Call with Elisa**, but no URL was supplied and none
exists anywhere in the project. `CALENDLY_URL` in `src/config.js` is an empty string, so:

- the `#book` section does not render
- the hero's secondary "Book a Conversation" button does not render
- the final CTA's secondary button does not render

Paste the verified URL into `CALENDLY_URL` and all three appear. No other edit is needed.
Nothing broken or disabled ships in the meantime.

## 2. Official podcast cover artwork

**Status:** degraded, not blocking.

The Featured Podcasts grid is designed for square cover art. Nine of the ten shows
currently fall back to the YouTube **channel avatar** resolved at build time, which is
lower resolution than real cover artwork and in some cases is a personal photo rather than
the show's cover.

Cover images live on the YouTube, Apple, and Spotify CDNs, which were not reachable from
the environment this build was produced in, and fabricating artwork was not acceptable.

To fix: drop square images into `public/artwork/` and set the `artwork` field on the
matching record in `src/data/podcasts.js`. A record with `artwork` set is never overwritten
by the build-time sync. **10 in 10** already uses the official Podcast Lane logo this way.

Shows currently awaiting official artwork: Walks with Mom, Mastering Aging Gracefully,
A Place for Seniors, Conversations with Women Who Lead, The Making Love Podcast,
Behind the Thread Podcast, Local Legends with Jess, Sassy and Strong with Dr Micol,
The Soul Friend Podcast.

## 3. Instagram accounts not yet verified

Three shows have no Instagram action because no official account was supplied:
Conversations with Women Who Lead, Behind the Thread Podcast, Sassy and Strong with Dr
Micol. Add an `instagram` value to the record once an account is confirmed. Accounts were
not guessed.

## 4. Apple Podcasts for The Soul Friend Podcast

No Apple Podcasts listing was supplied, so no Apple action renders on that card.

## 5. Form notification recipient

Netlify form notifications **cannot be configured from source files**. Routing submissions
to `hello@thepodcastlaneagency.com` must be done in the Netlify dashboard after deploying.
See `DEPLOYMENT-CHECKLIST.md` step 4. This has not been verified as configured.

## 6. Payment / deposit step

Intentionally deferred and not implemented. No approved amount, no confirmed purpose, and
no verified production payment destination exist. `PAYMENT_ENABLED` is `false` in
`src/config.js`. No empty section, disabled button, or placeholder checkout ships.

## 7. Privacy policy

The footer states a privacy policy is coming. No policy route exists, so consent text
links to nothing rather than to a fabricated page.

## 8. Contact details

No public email, phone number, or address is published anywhere on the site, because none
appeared in an approved source. The three forms work regardless. The Velvet Table phone
number (602.228.3316) is the one confirmed number and appears only in that section.
