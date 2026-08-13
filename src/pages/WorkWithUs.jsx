import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Seo from '../components/Seo';
import NetlifyForm from '../components/NetlifyForm';
import AsSeenOn from '../components/AsSeenOn';
import {
  FORM_NAMES,
  CALENDLY_URL,
  CALENDLY_EVENT_NAME,
  LEARN_MORE_ROUTE,
  VELVET_TABLE_IMAGE,
  PAYMENT_ENABLED,
} from '../config';
import { packages } from '../data/services';

// Service options come from the approved package list, so the dropdown can
// never offer something the agency does not actually do.
const serviceOptions = [...packages.map((p) => p.name), 'Not sure yet'];

const inquiryFields = [
  { name: 'name', label: 'Name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel', required: true, autoComplete: 'tel' },
  {
    name: 'business',
    label: 'Business or organization',
    required: false,
    autoComplete: 'organization',
    hint: 'If you work independently, tell us what you do instead.',
  },
  {
    name: 'website',
    label: 'Website or relevant link',
    type: 'url',
    required: false,
    autoComplete: 'url',
  },
  {
    name: 'service',
    label: 'What kind of support are you looking for?',
    type: 'select',
    required: true,
    options: serviceOptions,
  },
  {
    name: 'details',
    label: 'Project goals',
    type: 'textarea',
    required: true,
    hint: 'What you want to say, who needs to hear it, and where you are starting from.',
  },
  {
    name: 'timeline',
    label: 'Timeline',
    required: false,
    hint: 'When you are hoping to start, if you know.',
  },
];

export default function WorkWithUs() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.replace('#', '');
    if (!id) return undefined;
    const timer = setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(timer);
  }, [location.hash, location.key]);

  return (
    <main id="main">
      <Seo
        title="Work With Us"
        description="Work with The Podcast Lane on podcast production, coaching, and visibility. Tell us what you want to say and who needs to hear it, and we will take it from there."
        path="/work-with-us"
      />

      {/* 1. Conversion hero */}
      <section className="shell hero work-hero">
        <span className="eyebrow eyebrow--red">Work with The Podcast Lane</span>
        <h1 className="display work-hero__title">Ready to Work With Us?</h1>
        <p className="lede work-hero__lede">
          We help entrepreneurs, business owners, professionals, and creators launch, produce, and
          grow podcasts. Tell us what you want to say and who needs to hear it, and we will handle
          the studio, the production, and the details.
        </p>
        <div className="btn-row">
          <a className="btn btn--primary" href="#inquiry">Start Your Inquiry</a>
          {CALENDLY_URL && <a className="btn" href="#book">Book a Conversation</a>}
        </div>
      </section>

      {/* 2. Services and who we help */}
      <section className="section">
        <div className="shell">
          <span className="eyebrow">What we do</span>
          <h2 className="h2" style={{ marginBottom: '0.75rem' }}>
            Podcasting, simplified. Storytelling, amplified.
          </h2>
          <p className="lede" style={{ marginBottom: '2rem' }}>
            Whether you are just starting out or ready to take your podcast to the next level,
            these are the packages we build around.
          </p>

          <div className="grid grid--3">
            {packages.map((pkg) => (
              <article className="card" key={pkg.id}>
                <div className="card__body">
                  <h3 className="card__title" style={{ fontSize: '1.1rem' }}>{pkg.name}</h3>
                  <p className="muted" style={{ fontSize: '0.95rem', marginBottom: 0 }}>
                    {pkg.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="privacy" style={{ marginTop: '1.5rem' }}>
            Pricing is set per engagement and is not published here. Start a conversation and we
            will walk you through what fits.
          </p>
        </div>
      </section>

      {/* 3. Inquiry form */}
      <section className="section anchor-target" id="inquiry">
        <div className="shell">
          <span className="eyebrow eyebrow--red">Work With Us inquiry</span>
          <h2 className="h2" style={{ marginBottom: '2rem' }}>Start your inquiry</h2>
          <NetlifyForm
            name={FORM_NAMES.inquiry}
            fields={inquiryFields}
            legend="Your details and what you are trying to build"
            consentLabel="I agree to be contacted by The Podcast Lane about this inquiry."
            submitLabel="Submit Your Inquiry"
            successTitle="Inquiry received"
            successBody="Thanks for getting in touch. Someone from The Podcast Lane will follow up to talk through what you are working on."
            privacyNote="We use what you send here only to respond to your inquiry. Please do not include sensitive personal or financial information."
          />
        </div>
      </section>

      {/* 4. Calendly booking. Renders only with a verified destination. */}
      {CALENDLY_URL && (
        <section className="section anchor-target" id="book">
          <div className="shell">
            <span className="eyebrow">Booking</span>
            <h2 className="h2" style={{ marginBottom: '0.75rem' }}>Book a Conversation</h2>
            <p className="lede">
              Prefer to talk it through? Book {CALENDLY_EVENT_NAME} at a time that suits you.
            </p>
            <div className="calendly">
              <iframe
                src={CALENDLY_URL}
                title="Schedule a conversation with The Podcast Lane"
                loading="lazy"
              />
            </div>
            <div className="btn-row">
              <a className="btn" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Open the booking page
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 5. Process */}
      <section className="section">
        <div className="shell lane">
          <div className="lane__aside">
            <span className="eyebrow">What happens next</span>
            <hr className="rule-red" />
          </div>
          <div>
            <ol className="steps">
              <li>
                <div>
                  <h3>You send an inquiry</h3>
                  <p>Tell us what you want to make and where you are starting from.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>We talk it through</h3>
                  <p>
                    A conversation about the show, the format, and which package fits what you are
                    trying to do.
                  </p>
                </div>
              </li>
              <li>
                <div>
                  <h3>We get to work</h3>
                  <p>
                    Planning, recording in the studio, production, and publishing, with a producer
                    on site during recordings.
                  </p>
                </div>
              </li>
            </ol>
            <p className="privacy">
              Timelines and pricing depend on the engagement and are agreed before any work
              begins.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Payment is intentionally not implemented. No approved amount,
             purpose, or verified destination exists. See README. */}
      {PAYMENT_ENABLED && null}

      {/* 7. Learn More. Renders only when a real destination exists. */}
      {LEARN_MORE_ROUTE && (
        <section className="section">
          <div className="shell">
            <span className="eyebrow">Not ready yet?</span>
            <h2 className="h2" style={{ marginBottom: '1rem' }}>Learn more about the show</h2>
            <div className="btn-row">
              <a
                className="btn"
                href={LEARN_MORE_ROUTE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Learn more about The Podcast Lane, opens in a new tab"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 8. As Seen On. Renders only once the supplied graphic exists. */}
      <AsSeenOn />

      {/* 9. The Velvet Table */}
      <section className="section velvet">
        <div className="shell lane">
          <div className="lane__aside">
            <span className="eyebrow">Events</span>
            <hr className="rule-red" />
          </div>
          <div>
            <h2 className="h2" style={{ marginBottom: '1rem' }}>The Velvet Table</h2>
            <p className="lede" style={{ marginBottom: '0.5rem' }}>
              Because the right room changes everything.
            </p>
            <p className="muted" style={{ marginBottom: '1.25rem' }}>
              A private gathering for 8 to 10 women. A three-course meal and a cocktail are
              included.
            </p>
            {VELVET_TABLE_IMAGE && (
              <img
                className="velvet__art"
                src={VELVET_TABLE_IMAGE}
                alt="The Velvet Table. Because the right room changes everything. A private gathering for 8 to 10 women, with a three-course meal and cocktail included."
                width="972"
                height="1280"
                loading="lazy"
              />
            )}
            <p className="velvet__phone">
              <a href="tel:+16022283316" aria-label="Call about The Velvet Table at 602.228.3316">
                Call 602.228.3316
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section">
        <div className="shell">
          <span className="eyebrow eyebrow--red">Get started</span>
          <h2 className="h2" style={{ maxWidth: '22ch', marginBottom: '1rem' }}>
            Ready to Start the Conversation?
          </h2>
          <p className="lede" style={{ marginBottom: 0 }}>
            Tell us what you want to say and who needs to hear it.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href="#inquiry">Start Your Inquiry</a>
            {CALENDLY_URL && <a className="btn" href="#book">Book a Conversation</a>}
          </div>
        </div>
      </section>
    </main>
  );
}
