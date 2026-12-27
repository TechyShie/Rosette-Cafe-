import { Link } from 'react-router-dom';
import { useReservation } from '../context/ReservationContext';
import Navbar from './Navbar';
import './Hero.css';

function Hero() {
  const { openReservation } = useReservation();

  return (
    <section className="hero" id="home">
      <Navbar variant="overlay" />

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
          <Link to="/menu" className="btn btn-primary">
            Explore Menu
          </Link>
          <button type="button" className="btn btn-secondary" onClick={openReservation}>
            Find Your Table
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
