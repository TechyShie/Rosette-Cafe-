import './FindYourCorner.css';
import LocationMap from './LocationMap';

function FindYourCorner() {
  return (
    <section className="location-section" id="visit">
      <LocationMap />

      <div className="location-content">
        <p className="eyebrow">COME FIND US</p>

        <h2>
          Your little corner<br />
          <span>is waiting.</span>
        </h2>

        <div className="location-details">
          <div className="location-detail">
            <h3>Opening hours</h3>
            <p>Monday – Friday · 7:30 AM – 7:00 PM</p>
            <p>Saturday · 8:00 AM – 8:00 PM</p>
            <p>Sunday · 9:00 AM – 5:00 PM</p>
          </div>

          <div className="location-detail">
            <h3>Say Hello</h3>
            <p>hello@rosettecafe.example</p>
            <p>+254 700 000 000</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FindYourCorner;
