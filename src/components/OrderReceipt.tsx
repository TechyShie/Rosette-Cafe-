
import { LuCoffee, LuPrinter } from "react-icons/lu";
import type { CartLine } from "../context/CartContext";
import { formatPrice } from "../data/menu";
import "./OrderReceipt.css";

export type PlacedOrder = {
  reference: string;
  placedAt: Date;
  name: string;
  type: "pickup" | "dine-in";
  payment: string;
  note: string;
  lines: CartLine[];
  total: number;
};

function OrderReceipt({ order }: { order: PlacedOrder }) {
  const date = order.placedAt.toLocaleDateString("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const time = order.placedAt.toLocaleTimeString("en-KE", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="cart-done--receipt">
      <div className="receipt-print">
        <article className="receipt">
          <header className="receipt-brand">
            <p className="receipt-logo">Rosette</p>
            <p className="receipt-cafe">café</p>
            <p className="receipt-tagline">
              For the moments in between.
            </p>
          </header>

          <div className="receipt-meta">
            <span>Date: {date}</span>
            <span>{time}</span>

            <span>Order:</span>
            <span>{order.reference}</span>

            <span>Customer:</span>
            <span>{order.name}</span>

            <span>Order type:</span>
            <span>
              {order.type === "pickup" ? "Pick up" : "Dine in"}
            </span>

            <span>Payment status:</span>
            <span>{order.payment}</span>
          </div>

          <div className="receipt-section">
            <p className="receipt-section-title">Your order</p>

            <ul className="receipt-items">
              {order.lines.map((line) => (
                <li key={line.id}>
                  <span className="receipt-item-name">
                    {line.quantity} × {line.name}
                  </span>
                  <span className="receipt-item-price">
                    {formatPrice(line.price * line.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="receipt-totals">
            <p className="receipt-total">
              <span>Total</span>
              <strong>{formatPrice(order.total)}</strong>
            </p>
          </div>

          {order.note?.trim() && (
            <div className="receipt-note">
              <span>Special note:</span>
              <p>{order.note}</p>
            </div>
          )}

          <div className="receipt-icons" aria-hidden="true">
            <LuCoffee />
            <LuCoffee />
            <LuCoffee />
          </div>

          <footer className="receipt-thanks">
            <p className="receipt-logo">Thank you!</p>
            <p>
              for choosing Rosette.
              <br />
              We hope to see you again soon.
            </p>

            <p className="receipt-footer-brand">
              Rosette Café
            </p>
            <p className="receipt-tagline">
              For the moments in between.
            </p>
            <p className="receipt-demo">
              Demo order · No payment was taken.
            </p>
          </footer>
        </article>
      </div>

      <div className="receipt-actions">
        <button
          type="button"
          className="receipt-print-button"
          onClick={handlePrint}
        >
          <LuPrinter aria-hidden="true" />
          Print / Save as PDF
        </button>
      </div>
    </div>
  );
}

export default OrderReceipt;
