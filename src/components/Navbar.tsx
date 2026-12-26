import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LuShoppingBag } from 'react-icons/lu';
import { useCart } from '../context/CartContext';
import './Navbar.css';

type NavbarProps = {
  variant?: 'overlay' | 'solid';
};

function Navbar({ variant = 'solid' }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { count, openCart } = useCart();
  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-nav site-nav--${variant}${open ? ' is-open' : ''}`}>
      <Link to="/" className="site-nav-brand" onClick={closeMenu}>
        <img src="/logos/rosette-logo.svg" alt="Rosette Café" />
      </Link>

      <div className="site-nav-right">
        <nav id="site-navigation" className="site-nav-links" aria-label="Main">
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <Link to="/#menu-highlights" onClick={closeMenu}>
            Menu
          </Link>

          <Link to="/#our-story-preview" onClick={closeMenu}>
            Our Story
          </Link>

          <Link to="/#experience" onClick={closeMenu}>
            The Experience
          </Link>

          <Link to="/#contact" onClick={closeMenu}>
            Contact
          </Link>
        </nav>

        <div className="site-nav-actions">
          <button
            type="button"
            className="nav-cart"
            onClick={openCart}
            aria-label={`Open your order, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <LuShoppingBag aria-hidden="true" />
            {count > 0 && <span className="nav-cart-count">{count}</span>}
          </button>

          <button
            type="button"
            className="site-nav-toggle"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => setOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
