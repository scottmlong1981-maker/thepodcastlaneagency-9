import { Link } from 'react-router-dom';
import { LINKS, SITE_NAME, SITE_TAGLINE } from '../config';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div>
            <div className="footer__logo">
              <img src="/logo.png" alt={SITE_NAME} width="220" height="200" />
            </div>
            <p className="muted" style={{ fontSize: '0.92rem', maxWidth: '34ch' }}>
              Podcast production, coaching, and visibility for entrepreneurs, business owners,
              professionals, and creators. {SITE_TAGLINE}.
            </p>
          </div>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <ul>
              <li><Link to="/episodes">Episodes</Link></li>
              <li><Link to="/resources">Resources</Link></li>
              <li><Link to="/become-a-guest">Become a Guest</Link></li>
              <li><Link to="/become-a-guest#sponsorship">Sponsorship</Link></li>
              <li><Link to="/featured-podcasts">Featured Podcasts</Link></li>
              <li><Link to="/work-with-us">Work With Us</Link></li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-listen">
            <h2 id="footer-listen">Listen &amp; watch</h2>
            <ul>
              <li>
                <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer">
                  YouTube <span className="muted">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={LINKS.apple} target="_blank" rel="noopener noreferrer">
                  Apple Podcasts <span className="muted">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={LINKS.spotify} target="_blank" rel="noopener noreferrer">
                  Spotify <span className="muted">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram <span className="muted">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__base">
          <span>&copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</span>
          <span>Privacy policy coming soon.</span>
        </div>
      </div>
    </footer>
  );
}
