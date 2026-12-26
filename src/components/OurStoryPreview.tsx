import { Link } from 'react-router-dom';
import './OurStoryPreview.css';

function OurStoryPreview(){
  return(
    <section className="story-preview" id="our-story-preview">
      <div className="story-image">
        <img
          src="/images/menu/our-story.jpg"
          alt="A warm, welcoming corner inside Rosette Café" />
            <span className="story-image-caption">
              A little corner to call your own.
            </span>
      </div>

      <div className="story-content">
        <p className="eyebrow">A LITTLE ABOUT US</p>
        <h2>
          Every Little Place<br />
          has a <span>story.</span>
        </h2>

        <p>
          Rosette began with a love for coffee and a simple
          dream: to create a little corner where life's 
          sweetest moments could be savoured.
        </p>

        <p>
          A place for slow mornings, familiar faces,
          freshly baked treats and conversations that 
          last a little longer.
        </p>

        <Link to="/our-story" className="story-link">
          Discover Our Story
        </Link>

        <div className="story-signature">
          <span>with warmth</span>
          <span>Rosette Café ♡</span>
        </div>
      </div>
    </section>
  );
}

export default OurStoryPreview;