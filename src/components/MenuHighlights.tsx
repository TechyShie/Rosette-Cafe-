import { Link } from 'react-router-dom';
import './MenuHighlights.css';

function MenuHighlights() {
  return (
    <section className="menu-highlights" id="menu-highlights">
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

        <Link to="/menu" className="btn btn-primary">
          Explore Full Menu
        </Link>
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
  );
}

export default MenuHighlights;
