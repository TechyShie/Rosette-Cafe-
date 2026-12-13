import './ExperienceGallery.css';

function ExperienceGallery() {
  return (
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
          <img src="/images/experience-pastries.jpg" alt="Freshly baked pastries" />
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
  );
}

export default ExperienceGallery;
