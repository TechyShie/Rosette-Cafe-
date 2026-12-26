import { Link } from 'react-router-dom';
import './OurStory.css';
import cupImage from './story/cup.webp';
import friendsImage from './friends.webp';
import writingImage from './story/writing.webp';

function OurStory() {
  return(
    <div className="our-story-page">
      {/* OUR STORY HERO */}
      <section className="our-story-hero">
        <Link to="/" className="story-back-link">
          <span aria-hidden="true">←</span>
          Back Home
        </Link>

        <h1>Our Story</h1>
      </section>

      {/* THE BEGINNING */}
      <section className="story-section story-beginning">
        <div className="story-section-heading">
          <p className="story-eyebrow">WHERE IT ALL BEGAN</p>

          <h2>
            Every little place begins with a dream.
          </h2>
        </div>

        <div className="story-polaroids" aria-label="A few moments at Rosette Café">
          <img src={cupImage} alt="Coffee served in a warm café setting" />
          <img src={writingImage} alt="A quiet writing moment at Rosette Café" />
          <img src={friendsImage} alt="Friends sharing time together at the café" />
        </div>

        <div className="story-beginning-content">
          <p>
            Somewhere between slow mornings, the comforting
            aroma of freshly brewed coffee, and the simple
            joy of sharing a table with someone, a little
            dream began to take shape.
          </p>

          <p>Rosette Café was imagined as more than just a
            place to stop for coffee. It was a wish to create 
            somewhere people could slow down, feel at home, 
            and find a little happiness in the ordinary.
          </p>

          <p>
            A place where mornings didn't have to be hurried,
            where familiar faces were always welcome, and
            where even the smallest moments deserved to be
            savoured.
          </p>

          <p>
            The name <em>Rosette</em> carries a little meaning
            of its own. Inspired by the delicate beauty of a 
            small bloom and the thoughtful details that make
            something special, it reflects what we hope this 
            place will always represent: beauty in simplicity,
            warmth in the everyday, and lovely moments that
            grow from the little things.
          </p>

          <p>
            And so, little by little, that dream became
            Rosette Café.
          </p>
         
          <p>
            A little corner built around good coffee, warm
            company, and the belief that there's always room
            for one more
          </p>

        </div>
      </section>


      <section className="story-section story-little-things">
        <div className="story-section-heading">
          <p className="story-eyebrow">
            A LITTLE OF WHAT MAKES US, US
          </p>

          <h2>It's always the little things.</h2>
        </div>

        <div className="story-little-things-intro">
          <p>
            We believe a good Café experience is never just
            about what's in your cup. It's about everything
            that comes with it.
          </p>
        </div>

        <div className="story-values">
          <article className="story-value">
            <img src="/images/our-story/value-cup.webp" alt="A carefully prepared cup of coffee" />
            <h3>A good cup, made with care.</h3>
            <p>From the first pour to the final sip, we believe
              coffee deserves a little attention. Thoughtfully
              prepared, beautifully served, and always worth
              slowing down for.
            </p>
          </article>

          <article className="story-value">
            <img src="/images/our-story/value-pastry.webp" alt="Fresh pastries served at Rosette Café" />
            <h3>Something lovely to go with</h3>
            <p>Freshly baked treats, familiar favourites, and
              little indulgences that make an ordinary
              afternoon feel a little bit more special.
            </p>
          </article>

          <article className="story-value">
            <img src="/images/our-story/value-corner.webp" alt="A warm and welcoming café corner" />
            <h3>A space that feels like yours.</h3>
            <p>
              Soft corners, warm conversations, gentle music,
              and a welcoming atmospher, whether you're
              meeting a friend, enjoying a quiet moment alone,
              or simply taking a break from the day, there's
              a place for you here.
            </p>
          </article>

          <article className="story-value">
            <img src="/images/our-story/value-moments.webp" alt="Friends sharing a moment at the café" />
            <h3>Made for moments, big and small.</h3>
            <p>A quick morning coffee, a long overdue catch-up,
              a little celebration, or an afternoon with
              nowhere else to be. We cherish them all.
            </p>
          </article>

        </div>
      </section>


      <section className="story-section story-founder">
        <div className="story-section-heading">
          <p className="story-eyebrow">
            A FEW WORDS FROM THE HEART
          </p>

          <h2>A Note From Our Founder</h2>

        </div>

        <div className="founder-letter">

          <h3 className="founder-letter-greeting">
            Dear Friend,
          </h3>

          <div className="founder-letter-content">

            <p>
              I have always loved the little things about places
              like this. The familiar smell of coffee in the
              morning, the comfort of a warm pastry, the quiet 
              happiness of finding a corner where you can
              simply be
            </p>

            <p>
              When I first imagined Rosette, I hoped it could
              become that kind of place. Somewhere you wouldn't
              need a special reason to visit. Somewhere you 
              could bring a friend, spend a little time with
              yourself, or simply stop by because you felt
              like a good cup of coffee.
            </p>

            <p>
              I know it's the little moments that often stay
              with us. A conversation that went on longer than
              expected, a fovourite treat discovered by chance, 
              or a familiar welcome on an ordinary day.
            </p>

            <p>
              And if Rosette can be part of a few of those
              moments for you, then it will have become
              everything I hoped it would be.
            </p>

            <p>Thank you for finding your way here, and for
              making a little room for us in your day.
            </p>

          </div>

          <div className="founder-letter-signature">
            <span>With warmth,</span>
            <span>Rosette Café ♡</span>
          </div>
        </div>

      </section>

      <section className="story-section story-invitation">
        <div className="story-invitation-content">

          <p className="story-eyebrow">UNTIL WE MEET</p>

          <h2>A little corner, just for you.</h2>

          <p>Whether it's your first visit, or one of many,
            we'd love to have you.
          </p>

          <p>Come for coffee, stay for the moments, and
            leave with a little more warmth than you came with.
          </p>

          <p className="story-invitation-closing">
            There's always a little room for you at Rosette.
          </p>

          <Link to="/menu" className="story-menu-link">
            Explore Our Menu
          </Link>
        </div>

      </section>

    </div>
  );
}

export default OurStory;