import { AS_SEEN_ON_IMAGE } from '../config';

// Hotspots are percentages measured from the supplied artwork itself, so they
// stay aligned with their logos at every width. Only the four publications with
// supplied destinations are linked; the remaining marks are not clickable.
const LINKS = [
  {
    name: 'Arizona Foothills Magazine',
    label: 'Read the Arizona Foothills Magazine feature',
    href: 'https://www.arizonafoothillsmagazine.com/people/foundress-fridays/foundress-friday-meet-elisa-lane-vp-of-business-relations-at-podworks-studios',
    left: 3.5, top: 40.5, width: 12.3, height: 35.5,
  },
  {
    name: 'azcentral',
    label: 'Read the azcentral event listing',
    href: 'https://www.azcentral.com/things-to-do/events/?_evDiscoveryPath=/event%2F3272044-podcasting-workshop-for-women',
    left: 46.8, top: 52.5, width: 13.1, height: 12.5,
  },
  {
    name: 'Scottsdale Independent',
    label: 'Read the Scottsdale Independent article',
    href: 'https://www.yourvalley.net/scottsdale-independent/stories/scottsdale-entrepreneur-amplifies-voices-through-podcasting,597989?',
    left: 64.8, top: 43.0, width: 10.6, height: 30.5,
  },
  {
    name: 'City Sun Times',
    label: 'Read the City Sun Times article',
    href: 'https://www.citysuntimes.com/news/podcasting-consultant-small-business/article_d255688f-00de-4979-9dd8-7610a5b502d8.html',
    left: 78.0, top: 46.5, width: 16.5, height: 24.5,
  },
];

export default function AsSeenOn() {
  if (!AS_SEEN_ON_IMAGE) return null;

  return (
    <section className="section as-seen-on" aria-labelledby="as-seen-on">
      <div className="shell">
        {/* The artwork contains its own "As Seen On" heading, so this one is
            for assistive technology only. */}
        <h2 className="visually-hidden" id="as-seen-on">As Seen On</h2>

        <div className="as-seen-on__frame">
          <img
            src={AS_SEEN_ON_IMAGE}
            alt="As Seen On: azf, Foundress, The Women 360, azcentral, Scottsdale, and City SunTimes"
            width="1440"
            height="492"
            loading="lazy"
          />
          {LINKS.map((link) => (
            <a
              key={link.name}
              className="as-seen-on__hotspot"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label}, opens in a new tab`}
              style={{
                left: `${link.left}%`,
                top: `${link.top}%`,
                width: `${link.width}%`,
                height: `${link.height}%`,
              }}
            >
              <span className="visually-hidden">{link.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
