import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

type FooterProps = {
  tone?: 'white' | 'cream';
};

function Footer({ tone = 'white' }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send `email` to your backend / mailing list (Mailchimp, Brevo, etc.)
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className={`site-footer site-footer--${tone}`}>
      {/* Newsletter card: straddles the top edge of the footer */}
      <div className="footer-newsletter">
        <div className="newsletter-art" aria-hidden="true">
          <svg viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg">
            {/* sparkles */}
            <g fill="#fffaf2">
              <path transform="translate(42 70)" d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z" />
              <path transform="translate(208 96) scale(0.7)" d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z" />
              <path transform="translate(196 40) scale(0.5)" d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z" />
            </g>

            {/* steam */}
            <g fill="none" stroke="#452815" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round">
              <path d="M98 70 C88 56 108 48 98 30" />
              <path d="M122 66 C112 50 132 40 122 18" />
              <path d="M146 70 C136 56 156 48 146 30" />
            </g>

            {/* saucer + shadow */}
            <ellipse cx="122" cy="196" rx="92" ry="12" fill="#452815" opacity="0.16" />
            <ellipse cx="122" cy="186" rx="88" ry="14" fill="#f6ecdc" />
            <ellipse cx="122" cy="183" rx="64" ry="8" fill="#e9d8bf" />

            {/* handle */}
            <path d="M184 104 C220 104 220 150 176 150" fill="none" stroke="#fffaf2" strokeWidth="11" strokeLinecap="round" />

            {/* cup */}
            <path d="M60 88 H184 V118 C184 156 158 182 122 182 C86 182 60 156 60 118 Z" fill="#fffaf2" />
            <ellipse cx="122" cy="88" rx="62" ry="13" fill="#fffaf2" />
            <ellipse cx="122" cy="89" rx="55" ry="9.5" fill="#8a5a3a" />
            <path d="M104 88 C112 82 122 86 122 92 C122 86 132 82 140 88 C136 94 128 96 122 98 C116 96 108 94 104 88Z" fill="#f3e3c8" opacity="0.9" />

            {/* heart on the cup */}
            <path d="M122 156 C102 142 102 126 113 126 C118 126 121 129 122 131 C123 129 126 126 131 126 C142 126 142 142 122 156Z" fill="none" stroke="#b6885d" strokeWidth="3" strokeLinejoin="round" />

            {/* beans */}
            <g fill="#452815">
              <g transform="translate(34 192) rotate(-28)">
                <ellipse rx="10" ry="6.5" />
                <path d="M-9 0 Q0 -3 9 0" stroke="#d9b98c" strokeWidth="1.5" fill="none" />
              </g>
              <g transform="translate(56 204) rotate(18)">
                <ellipse rx="10" ry="6.5" />
                <path d="M-9 0 Q0 -3 9 0" stroke="#d9b98c" strokeWidth="1.5" fill="none" />
              </g>
              <g transform="translate(214 198) rotate(-12)">
                <ellipse rx="10" ry="6.5" />
                <path d="M-9 0 Q0 -3 9 0" stroke="#d9b98c" strokeWidth="1.5" fill="none" />
              </g>
            </g>
          </svg>
        </div>

        <div className="newsletter-content">
          <p className="eyebrow">A LITTLE NOTE FROM ROSETTE</p>

          <h2>
            Something lovely, <span>now and then.</span>
          </h2>

          <p className="newsletter-text">
            Occasional letters, seasonal treats and little things worth looking
            forward to. Straight from our little corner to your inbox.
          </p>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <label htmlFor="newsletter-email" className="sr-only">
              Your email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>

          <p className="newsletter-note" role="status" aria-live="polite">
            {subscribed
              ? 'Thank you! A little something lovely is on its way. ♡'
              : 'A little love in your inbox. No clutter, ever.'}
          </p>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer-main" id="contact">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src="/logos/rosette-logo.svg" alt="Rosette Café" />
          </Link>
          <p className="footer-tagline">A little slower, a little sweeter.</p>
          <p className="footer-blurb">
            A little corner for life's sweetest moments.
          </p>

          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Rosette Café on Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="Rosette Café on TikTok">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.5 3v12.2a4.2 4.2 0 1 1-3.3-4.1v2.5a1.8 1.8 0 1 0 .8 1.6V3h2.5c.3 2.2 1.7 3.7 3.5 4.2v2.4a7 7 0 0 1-3.5-1.3V3z" fill="currentColor" />
              </svg>
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Rosette Café on Pinterest">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.5a9.5 9.5 0 0 0-3.47 18.34c-.08-1.44-.02-3.16.36-4.7l1.25-5.3s-.31-.62-.31-1.55c0-1.45.84-2.54 1.89-2.54.89 0 1.32.67 1.32 1.47 0 .89-.57 2.23-.86 3.47-.24 1.04.52 1.89 1.55 1.89 1.86 0 3.29-1.96 3.29-4.79 0-2.51-1.8-4.26-4.38-4.26-2.98 0-4.73 2.24-4.73 4.55 0 .9.35 1.87.78 2.39.09.1.1.19.07.29l-.29 1.18c-.05.18-.15.22-.35.13-1.3-.61-2.11-2.51-2.11-4.04 0-3.29 2.39-6.31 6.89-6.31 3.62 0 6.43 2.58 6.43 6.02 0 3.59-2.26 6.48-5.4 6.48-1.05 0-2.04-.55-2.38-1.19l-.65 2.47c-.23.91-.86 2.04-1.28 2.73A9.5 9.5 0 1 0 12 2.5z" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        <nav className="footer-col" aria-label="Footer">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/our-story">Our Story</Link></li>
            <li><Link to="/#experience">The Experience</Link></li>
            <li><Link to="/#kind-words">Kind Words</Link></li>
          </ul>
        </nav>

        <div className="footer-col">
          <h3>Visit Us</h3>
          <address>
            12 Blossom Lane,<br />
            Garden Quarter,<br />
            Nairobi, Kenya
          </address>
          <ul className="footer-hours">
            <li><span>Mon – Fri</span> 7:30 AM – 7 PM</li>
            <li><span>Saturday</span> 8 AM – 8 PM</li>
            <li><span>Sunday</span> 9 AM – 5 PM</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Say Hello</h3>
          <ul>
            <li><a href="mailto:hello@rosettecafe.example">hello@rosettecafe.example</a></li>
            <li><a href="tel:+254700000000">+254 700 000 000</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Rosette Café. Made with a little love in Nairobi. ♡</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}

export default Footer;