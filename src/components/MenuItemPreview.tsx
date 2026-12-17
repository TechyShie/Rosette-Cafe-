
import type { CSSProperties } from "react";
import type { MenuItem } from "../data/menu";
import { formatPrice } from "../data/menu";
import "./MenuItemPreview.css";

type MenuItemPreviewProps = {
  item: MenuItem;
  style?: CSSProperties;
};

function MenuItemPreview({ item, style }: MenuItemPreviewProps) {
  const imageSrc = `/images/menu-items/${item.id}.jpg`;

  return (
    <article className="menu-item-preview" style={style}>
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
      </div>
    </article>
  );
}

export default MenuItemPreview;
