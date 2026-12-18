
import type { CSSProperties, Ref } from "react";
import type { MenuItem } from "../data/menu";
import { formatPrice } from "../data/menu";
import { useCart } from "../context/CartContext";
import { LuMinus, LuPlus } from "react-icons/lu";
import "./MenuItemPreview.css";

type MenuItemPreviewProps = {
  item: MenuItem;
  style?: CSSProperties;
  previewRef?: Ref<HTMLElement>;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

function MenuItemPreview({
  item,
  style,
  previewRef,
  onMouseEnter,
  onMouseLeave,
}: MenuItemPreviewProps) {
  const { lines, addItem, decrement } = useCart();

  // The quantity displayed here is the actual cart quantity.
  const quantity =
    lines.find((line) => line.id === item.id)?.quantity ?? 0;

  const imageSrc = `/images/menu-items/${item.id}.jpg`;

  return (
    <article
      ref={previewRef}
      className="menu-item-preview"
      style={style}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="menu-item-preview__image">
        <img
          src={imageSrc}
          alt={item.name}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="menu-item-preview__content">
        <span className="menu-item-preview__category">
          {item.category}
        </span>

        <h3>{item.name}</h3>

        <p>{item.description}</p>

        <span className="menu-item-preview__price">
          {formatPrice(item.price)}
        </span>

        <div className="menu-item-preview__order">
          <div
            className="menu-item-preview__quantity"
            role="group"
            aria-label={`Quantity of ${item.name}`}
          >
            <button
              type="button"
              onClick={() => decrement(item.id)}
              disabled={quantity === 0}
              aria-label={`Remove one ${item.name}`}
            >
              <LuMinus aria-hidden="true" />
            </button>

            <span aria-live="polite">{quantity}</span>

            <button
              type="button"
              onClick={() =>
                addItem({
                  id: item.id,
                  name: item.name,
                  price: item.price,
                })
              }
              aria-label={`Add one ${item.name}`}
            >
              <LuPlus aria-hidden="true" />
            </button>
          </div>
        </div>

        <span className="menu-item-preview__subtotal">
          Total: {formatPrice(item.price * quantity)}
        </span>
      </div>
    </article>
  );
}

export default MenuItemPreview;
