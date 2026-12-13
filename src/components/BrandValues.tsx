import { LuCoffee, LuCroissant, LuArmchair, LuHeartHandshake } from 'react-icons/lu';
import './BrandValues.css';

const values = [
  {
    icon: LuCoffee,
    title: 'Coffee, made with care',
    text: 'Thoughtfully brewed, always. Every cup deserves a little care.',
  },
  {
    icon: LuCroissant,
    title: 'Fresh Little Indulgences',
    text: 'Freshly baked treats and sweet moments worth slowing down for.',
  },
  {
    icon: LuArmchair,
    title: 'A Place to Unwind',
    text: 'A welcoming little corner where you can simply be yourself.',
  },
  {
    icon: LuHeartHandshake,
    title: 'Little Moments, Shared',
    text: 'Because the simplest moments often become the sweetest memories.',
  },
];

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
        {values.map(({ icon: Icon, title, text }) => (
          <article className="value-card" key={title}>
            <div className="value-icon">
              <Icon aria-hidden="true" strokeWidth={1.5} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BrandValues;