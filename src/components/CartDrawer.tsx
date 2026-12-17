import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  LuCheck,
  LuMinus,
  LuPlus,
  LuShoppingBag,
  LuTrash2,
  LuX,
} from 'react-icons/lu';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/menu';
import './CartDrawer.css';

type View = 'cart' | 'checkout' | 'done';
type OrderType = 'pickup' | 'dine-in';
type PlacedOrder = {
  reference: string;
  name: string;
  type: OrderType;
  total: number;
  count: number;
};

function CartDrawer() {
  const {
    lines,
    total,
    count,
    isOpen,
    closeCart,
    increment,
    decrement,
    removeItem,
    clear,
  } = useCart();

  const [view, setView] = useState<View>('cart');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('pickup');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    closeCart();
    setError('');
    if (view === 'done') {
      setView('cart');
      setPlaced(null);
    }
  }, [closeCart, view]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, handleClose]);

  const currentView: View =
    lines.length === 0 && view === 'checkout' ? 'cart' : view;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please tell us your name.');
      return;
    }
    if (digits.length < 9) {
      setError('Please enter a valid phone number.');
      return;
    }

    // TODO: Send this order to a backend and start an M-Pesa STK push.
    // This frontend-only checkout does not submit customer details or payments.
    const reference = `RC-${Math.floor(1000 + Math.random() * 9000)}`;
    setPlaced({ reference, name: trimmedName, type: orderType, total, count });
    clear();
    setName('');
    setPhone('');
    setNote('');
    setError('');
    setView('done');
  };

  return (
    <div className={`cart-root${isOpen ? ' is-open' : ''}`}>
      <div className="cart-overlay" onClick={handleClose} />

      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        aria-hidden={!isOpen}
      >
        <header className="cart-header">
          <div>
            <p className="eyebrow">YOUR ORDER</p>
            <h2>
              {currentView === 'checkout' && 'Almost '}
              {currentView === 'done'
                ? 'All '
                : currentView === 'checkout'
                  ? ''
                  : 'A little '}
              <span>
                {currentView === 'checkout'
                  ? 'there.'
                  : currentView === 'done'
                    ? 'set.'
                    : 'something.'}
              </span>
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="cart-close"
            onClick={handleClose}
            aria-label="Close your order"
            tabIndex={isOpen ? 0 : -1}
          >
            <LuX aria-hidden="true" />
          </button>
        </header>

        {currentView === 'cart' && (
          <>
            {lines.length === 0 ? (
              <div className="cart-empty">
                <LuShoppingBag aria-hidden="true" />
                <p>Your order is empty.</p>
                <span>Add a little something from the menu.</span>
                <Link to="/menu" className="btn btn-primary" onClick={handleClose}>
                  Browse the menu
                </Link>
              </div>
            ) : (
              <>
                <ul className="cart-lines">
                  {lines.map((line) => (
                    <li key={line.id} className="cart-line">
                      <div className="cart-line-info">
                        <h3>{line.name}</h3>
                        <p>{formatPrice(line.price)} each</p>
                      </div>

                      <div
                        className="cart-stepper"
                        role="group"
                        aria-label={`Quantity of ${line.name}`}
                      >
                        <button
                          type="button"
                          onClick={() => decrement(line.id)}
                          aria-label={`Remove one ${line.name}`}
                        >
                          <LuMinus aria-hidden="true" />
                        </button>
                        <span aria-live="polite">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => increment(line.id)}
                          aria-label={`Add one more ${line.name}`}
                        >
                          <LuPlus aria-hidden="true" />
                        </button>
                      </div>

                      <p className="cart-line-total">
                        {formatPrice(line.price * line.quantity)}
                      </p>

                      <button
                        type="button"
                        className="cart-line-remove"
                        onClick={() => removeItem(line.id)}
                        aria-label={`Remove ${line.name} from your order`}
                      >
                        <LuTrash2 aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>

                <footer className="cart-footer">
                  <div className="cart-subtotal">
                    <span>
                      Subtotal · {count} {count === 1 ? 'item' : 'items'}
                    </span>
                    <strong>{formatPrice(total)}</strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary cart-cta"
                    onClick={() => setView('checkout')}
                  >
                    Checkout
                  </button>
                  <button type="button" className="cart-text-btn" onClick={clear}>
                    Clear order
                  </button>
                </footer>
              </>
            )}
          </>
        )}

        {currentView === 'checkout' && (
          <form className="cart-checkout" onSubmit={handleSubmit} noValidate>
            <div className="cart-summary">
              <span>
                {count} {count === 1 ? 'item' : 'items'}
              </span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <fieldset className="cart-type">
              <legend>How will you enjoy it?</legend>
              <label className={orderType === 'pickup' ? 'is-selected' : ''}>
                <input
                  type="radio"
                  name="orderType"
                  value="pickup"
                  checked={orderType === 'pickup'}
                  onChange={() => setOrderType('pickup')}
                />
                Pick up
              </label>
              <label className={orderType === 'dine-in' ? 'is-selected' : ''}>
                <input
                  type="radio"
                  name="orderType"
                  value="dine-in"
                  checked={orderType === 'dine-in'}
                  onChange={() => setOrderType('dine-in')}
                />
                Dine in
              </label>
            </fieldset>

            <label className="cart-field">
              <span>Your name</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
              />
            </label>

            <label className="cart-field">
              <span>Phone number</span>
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                autoComplete="tel"
                placeholder="07.. or +254.."
              />
            </label>

            <label className="cart-field">
              <span>A little note (optional)</span>
              <textarea
                rows={3}
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
            </label>

            {error && <p className="cart-error" role="alert">{error}</p>}

            <button type="submit" className="btn btn-primary cart-cta">
              Place order · {formatPrice(total)}
            </button>
            <button
              type="button"
              className="cart-text-btn"
              onClick={() => setView('cart')}
            >
              ← Back to my order
            </button>
          </form>
        )}

        {currentView === 'done' && placed && (
          <div className="cart-done">
            <span className="cart-done-icon">
              <LuCheck aria-hidden="true" />
            </span>
            <h3>Thank you, {placed.name}!</h3>
            <p>
              Simulated order <strong>{placed.reference}</strong> · {placed.count}{' '}
              {placed.count === 1 ? 'item' : 'items'} · {formatPrice(placed.total)} ·{' '}
              {placed.type === 'pickup' ? 'Pick up' : 'Dine in'}.
            </p>
            <p className="cart-demo-notice">
              This is a demo only. Nothing was sent to Rosette Café and no payment
              was taken.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleClose}>
              Back to the menu
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
