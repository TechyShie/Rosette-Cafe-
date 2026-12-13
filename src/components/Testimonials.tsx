import { useRef, useState, type PointerEvent } from 'react';
import './Testimonials.css';

type Review = {
  name: string;
  role: string;
  review: string;
};

type DragState = {
  active: boolean;
  startX: number;
  startScroll: number;
};

const reviews: Review[] = [
  {
    name: 'Amelia K.',
    role: 'A regular at Rosette',
    review:
      'My favourite little escape. The coffee is lovely, the pastries are always fresh, and every visit feels like a little weekend ritual.',
  },
  {
    name: 'Daniel M.',
    role: 'A coffee enthusiast',
    review:
      "It feels like a warm hug. From the atmosphere to the thoughtful little details, it's the kind of place you never want to rush out of.",
  },
  {
    name: 'Grace W.',
    role: 'A happy visitor',
    review:
      'The little things make it special. The cinnamon rolls, the cosy corners, the lovely atmosphere. It has quickly become my favourite spot.',
  },
  {
    name: 'Naomi T.',
    role: 'Rose Latte devotee',
    review:
      'I came in for the Rose Latte and stayed for two hours. Soft music, warm light, and not once did I feel rushed.',
  },
  {
    name: 'Brian O.',
    role: 'A Saturday regular',
    review:
      "Brought my sister on a whim and we've been back every Saturday since. The almond croissant alone is worth the trip.",
  },
];

const tones = ['dark', 'cream', 'tan'];

function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<DragState>({
    active: false,
    startX: 0,
    startScroll: 0,
  });
  const [isDragging, setIsDragging] = useState(false);

  // Touch screens and trackpads scroll natively.
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;

    const element = trackRef.current;
    if (!element) return;

    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: element.scrollLeft,
    };
    setIsDragging(true);
    element.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;

    const element = trackRef.current;
    if (!element) return;

    element.scrollLeft =
      drag.current.startScroll - (event.clientX - drag.current.startX);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;

    drag.current.active = false;
    setIsDragging(false);

    const element = trackRef.current;
    if (element?.hasPointerCapture(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section className="testimonials-section" id="kind-words">
      <div className="testimonials-heading">
        <p className="eyebrow">KIND WORDS</p>

        <h2>
          A little love from <span>our little corner.</span>
        </h2>

        <p>
          The loveliest part of Rosette will always be the people who make it
          what it is. Here&apos;s a little love from them.
        </p>
      </div>

      <div
        ref={trackRef}
        className={`reviews-track${isDragging ? ' is-dragging' : ''}`}
        role="region"
        aria-label="Customer reviews. Drag or scroll sideways to see more."
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {reviews.map((item, index) => (
          <article
            key={item.name}
            className={`review-card review-card--${tones[index % tones.length]}`}
          >
            <div
              className="review-stars"
              role="img"
              aria-label="5 out of 5 stars"
            >
              ★★★★★
            </div>

            <blockquote>“{item.review}”</blockquote>

            <div className="review-author">
              <span className="review-avatar">{item.name.charAt(0)}</span>
              <div>
                <h3>{item.name}</h3>
                <p>{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
