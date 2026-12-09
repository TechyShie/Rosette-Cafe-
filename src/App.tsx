
import { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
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

      <section className="about-intro" id="id">
        <div className="section-heading">
          <p className="eyebrow">THE ROSETTE EXPERIENCE</p>
          <h2>A little more than <span>Coffee.</span></h2>
          <p>
            More than a cup to carry, Rosette is a place to pause,
            indulge, and make room for the little things that matter.
          </p>
        </div>

        <div className="values-grid">
          <article className="value-card">
            <div className="value-number">01</div>
            <h3>Coffee, made with care</h3>
            <p>Thoughtfully brewed, always. Every cup deserves a little care.</p>
          </article>

          <article className="value-card">
            <div className="value-number">02</div>
            <h3>Fresh Little Indulgences</h3>
            <p>Freshly baked treats and sweet moments worth slowing down for.</p>
          </article>

          <article className="value-card">
            <div className="value-number">03</div>
            <h3>A Place to Unwind</h3>
            <p>A welcoming little corner where you can simply be yourself.</p>
          </article>

          <article className="value-card">
            <div className="value-number">04</div>
            <h3>Little Moments, Shared</h3>
            <p>Because the Simplest moments often became the sweetest memories.</p>
          </article>
          
          

        </div>
      </section>
    </main>
  );
}

export default App;
