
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

      
{/* MENU HIGHLIGHTS */}
<section className="menu-highlights" id="menu">
  <div className="menu-intro">
    <p className="eyebrow">A TASTE OF ROSETTE</p>

    <h2>
      Little things<br />
      worth <span>savouring.</span>
    </h2>

    <p className="menu-description">
      From your favourite morning coffee to something
      freshly baked, there's always a little something
      to make your day sweeter.
    </p>

    <a href="/menu" className="btn btn-primary">
      Explore Full Menu
    </a>
  </div>

  <div className="menu-featured">
    <article className="menu-card">
      <div className="menu-image">
        <img
          src="/images/menu/rosette-rose-latte.jpg"
          alt="Rosette Rose Latte"
        />
      </div>
      <div className="menu-card-info">
        <div>
          <h3>Rosette Rose Latte</h3>
          <p>Our little signature.</p>
        </div>
        <span>KSh 520</span>
      </div>
    </article>

    <article className="menu-card">
      <div className="menu-image">
        <img
          src="/images/menu/cappuccino.jpg"
          alt="Freshly brewed cappuccino"
        />
      </div>
      <div className="menu-card-info">
        <div>
          <h3>Cappuccino</h3>
          <p>A familiar favourite.</p>
        </div>
        <span>KSh 380</span>
      </div>
    </article>

    <article className="menu-card">
      <div className="menu-image">
        <img
          src="/images/menu/almond-croissant.jpg"
          alt="Fresh almond croissant"
        />
      </div>
      <div className="menu-card-info">
        <div>
          <h3>Almond Croissant</h3>
          <p>Flaky, buttery goodness.</p>
        </div>
        <span>KSh 450</span>
      </div>
    </article>
  </div>
</section>



<section className="story-preview" id="story">
  <div className="story-image">
    <img
      src="/images/menu/our-story.jpg"
      alt="A warm, welcoming corner inside Rosette Cafe'"
    />
    <span className="story-image-caption">
      A little corner to call your own.
    </span>
  </div>

  <div className="story-content">
    <p className="eyebrow">A LITTLE ABOUT US</p>

    <h2>
      Every little place<br />
      has a <span>story.</span>
    </h2>

    <p>
      Rosette bagan with a love for coffee and a simple
      dream: to create a little corner where life's
      sweetest moments could be savoured.
    </p>

    <p>
      A place for slow mornings, familiar faces,
      freshly baked treats and conversations that
      lasts a little longer.
    </p>

    <a href="/our-story" className="story-link">
      Discover Our Story</a>

    <div className="story-signature">
      <span>with warmth</span>
      <span>Rosette Café ♡</span>
    </div>

  </div>
</section>

<section className="experience-section" id="experience">
  <div className="experience-heading">
    <p className="eyebrow">A GLIMPSE INTO ROSETTE</p>
    <h2>There's a little magic in the <span>everyday.</span></h2>
    <p>
      From the first cup of the morning to the conversations
      that linger, discover the little moments that make 
      Rosette feel like your own.
    </p>
  </div>

  <div className="experience-grid">
    <div className="experience-item experience-main">
      <img src="/images/experience-interior.jpg" alt="The warm and welcoming Rosette Café interior" />
      <div className="experience-caption">
        <span>01</span>
        <h3>Your little corner</h3>
      </div>
    </div>
  

    <div className="experience-item ">
      <img src="/images/experience-coffee.jpg" alt="Freshly prepared coffee with latte art" />
      <div className="experience-caption">
        <span>02</span>
        <h3>Made with Care</h3>
      </div>
    </div>


    <div className="experience-item ">
      <img src="/images/experience-pastries.jpg" alt="Freshly backed pastries" />
      <div className="experience-caption">
        <span>03</span>
        <h3>Little indulgences</h3>
      </div>
    </div>


    <div className="experience-item ">
      <img src="/images/experience-moments.jpg" alt="A quiet moment at the café" />
      <div className="experience-caption">
        <span>04</span>
        <h3>Moments to savour</h3>
      </div>
    </div>

  </div>
</section>


    </main>
  );
}

export default App;