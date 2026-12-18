import { LuCoffee } from "react-icons/lu";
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

// Put your real details here.
const ADDRESS_LINES = ["Your street address", "Nairobi, Kenya"];

function OrderReceipt({ order }: { order: PlacedOrder }) {
  return (
    <div className="receipt">
      <header className="receipt-brand">
        <p className="receipt-logo">Rosette</p>
        <p>café</p>
      </header>

      <div className="receipt-meta">
        <span>Date: {order.placedAt.toLocaleDateString("en-KE")}</span>
        <span>
          {order.placedAt.toLocaleTimeString("en-KE", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
        <span>Order {order.reference}</span>
        <span>{order.type === "pickup" ? "Pick up" : "Dine in"}</span>
        <span>For: {order.name}</span>
        <span>{order.payment}</span>
      </div>

      <ul className="receipt-rule receipt-items">
        {order.lines.map((line) => (
          <li key={line.id}>
            <span>
              {line.quantity} × {line.name}
            </span>
            <span>{formatPrice(line.price * line.quantity)}</span>
          </li>
        ))}
      </ul>

      <p className="receipt-rule receipt-total">
        <span>Total</span>
        <span>{formatPrice(order.total)}</span>
      </p>

      {order.note && <p className="receipt-note">Note: {order.note}</p>}

      <div className="receipt-icons" aria-hidden="true">
        <LuCoffee />
        <LuCoffee />
        <LuCoffee />
      </div>

      <footer className="receipt-thanks">
        <p className="receipt-logo">Thanks</p>
        <p>
          for stopping by.
          <br />
          See you for your next cup.
        </p>
        <address>
          {ADDRESS_LINES.map((text) => (
            <span key={text}>{text}</span>
          ))}
        </address>
        <p className="receipt-demo">Demo order: no payment was taken.</p>
      </footer>
    </div>
  );
}

export default OrderReceipt;