import { useState } from 'react';
import './Hero.css';

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="hero" id="home">
      <header className={`navbar${menuOpen ? ' menu-open' : ''}`}>
        <a href="/" className="brand">
          <img
            src="/logos/rosette-logo.svg"
            alt="Rosette Café"
          />
        </a>

        <nav className="nav-links" id="site-navigation">
          <a href="#home" className="active" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
          <a href="/our-story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>The Experience</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <button
          className="mobile-menu"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
        </button>
      </header>

      <div className="hero-content">
        <p className="eyebrow">A LITTLE CORNER OF COMFORT</p>

        <h1>
          A little slower,
          <br />
          <span>a little sweeter.</span>
        </h1>

        <p className="hero-description">
          A warm cup, a familiar corner, a moment to breathe.
          Sometimes, the loveliest things are found in slowing down.
        </p>

        <div className="hero-actions">
          <a href="#menu" className="btn btn-primary">
            Explore Menu
          </a>
          <a href="#contact" className="btn btn-secondary">
            Find Your Table
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
