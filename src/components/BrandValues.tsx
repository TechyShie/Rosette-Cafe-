import './BrandValues.css';

function BrandValues() {
  return (
    <section className="about-intro" id="about">
      <div className="section-heading">
        <p className="eyebrow">THE ROSETTE EXPERIENCE</p>
        <h2>A little more than <span>coffee.</span></h2>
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
          <p>Because the simplest moments often become the sweetest memories.</p>
        </article>
      </div>
    </section>
  );
}

export default BrandValues;
