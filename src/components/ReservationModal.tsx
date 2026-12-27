import { useEffect, useState, type FormEvent } from 'react';
import { useReservation } from '../context/ReservationContext';
import './ReservationModal.css';

// "minutes" is the time counted from midnight, so we can compare it with "now"
const timeSlots = [
  { time: '9:00 AM', minutes: 540, available: true },
  { time: '10:30 AM', minutes: 630, available: true },
  { time: '12:00 PM', minutes: 720, available: false },
  { time: '1:30 PM', minutes: 810, available: true },
  { time: '3:00 PM', minutes: 900, available: true },
  { time: '4:30 PM', minutes: 990, available: true },
  { time: '6:00 PM', minutes: 1080, available: false },
];

// turns a Date into "2026-12-27", the format a date input uses
function toInputDate(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isBookable(slot: (typeof timeSlots)[number], date: string) {
  const now = new Date();
  const alreadyPassed =
    date === toInputDate(now) &&
    slot.minutes <= now.getHours() * 60 + now.getMinutes();
  return slot.available && !alreadyPassed;
}

// today, or tomorrow if there is nothing left to book today
function getFirstDate() {
  const day = new Date();
  if (!timeSlots.some((slot) => isBookable(slot, toInputDate(day)))) {
    day.setDate(day.getDate() + 1);
  }
  return toInputDate(day);
}

function BookingCard({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [date, setDate] = useState(getFirstDate);
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // the chosen time only counts if it can still be booked on the chosen date
  const chosen = timeSlots.find(
    (slot) => slot.time === time && isBookable(slot, date)
  );

  const prettyDate = date
    ? new Date(`${date}T00:00`).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      })
    : '';
  const summary = `${prettyDate} · ${time} · ${guests} ${guests === 1 ? 'guest' : 'guests'}`;

  const goToDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (chosen) setStep(2);
  };

  const confirm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStep(3);
  };

  return (
    <div
      className="reservation-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-title"
      onClick={(event) => event.stopPropagation()}
    >
      <header className="reservation-header">
        <button
          type="button"
          className="reservation-close"
          onClick={onClose}
          aria-label="Close reservation window"
          autoFocus
        >
          ×
        </button>
        <h2 id="reservation-title">
          {step === 3 ? 'See you soon' : 'Find your corner'}
        </h2>
        <div className="reservation-dots" aria-hidden="true">
          {[1, 2, 3].map((number) => (
            <span key={number} className={number <= step ? 'on' : ''} />
          ))}
        </div>
      </header>

      {step === 1 && (
        <form className="reservation-body" onSubmit={goToDetails}>
          <div className="reservation-row">
            <label className="reservation-field">
              Date
              <input
                type="date"
                min={toInputDate(new Date())}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
              />
            </label>

            <div className="reservation-field">
              Guests
              <div className="reservation-stepper">
                <button
                  type="button"
                  onClick={() => setGuests(guests - 1)}
                  disabled={guests === 1}
                  aria-label="One guest fewer"
                >
                  −
                </button>
                <span aria-live="polite">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests(guests + 1)}
                  disabled={guests === 6}
                  aria-label="One guest more"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="reservation-times" role="group" aria-label="Choose a time">
            {timeSlots.map((slot) => (
              <button
                key={slot.time}
                type="button"
                className={chosen?.time === slot.time ? 'selected' : ''}
                aria-pressed={chosen?.time === slot.time}
                disabled={!isBookable(slot, date)}
                onClick={() => setTime(slot.time)}
              >
                {slot.time}
              </button>
            ))}
          </div>

          <button type="submit" className="reservation-submit" disabled={!chosen}>
            {chosen ? 'Continue' : 'Pick a time'}
          </button>
        </form>
      )}

      {step === 2 && (
        <form className="reservation-body" onSubmit={confirm}>
          <p className="reservation-summary">{summary}</p>

          <label className="reservation-field">
            Your name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>

          <label className="reservation-field">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <button type="submit" className="reservation-submit">
            Save my table
          </button>
          <button type="button" className="reservation-back" onClick={() => setStep(1)}>
            ← Change date or time
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="reservation-body reservation-done">
          <span className="reservation-flower" aria-hidden="true">✿</span>
          <p className="reservation-thanks">Thank you, {name}.</p>
          <p className="reservation-summary">{summary}</p>
          <p className="reservation-note">
            This is a website preview, so no table has been booked.
          </p>
          <button type="button" className="reservation-submit" onClick={onClose}>
            Lovely, thank you
          </button>
        </div>
      )}
    </div>
  );
}

function ReservationModal() {
  const { isReservationOpen, closeReservation } = useReservation();

  useEffect(() => {
    if (!isReservationOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeReservation();
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isReservationOpen, closeReservation]);

  if (!isReservationOpen) return null;

  // BookingCard is removed when closed, so it starts fresh every time
  return (
    <div className="reservation-overlay" onClick={closeReservation}>
      <BookingCard onClose={closeReservation} />
    </div>
  );
}

export default ReservationModal;