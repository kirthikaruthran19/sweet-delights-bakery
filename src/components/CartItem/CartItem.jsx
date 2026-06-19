import "./CartItem.css";

function CartItem({
  item,
  updateQuantity,
  removeItem,
}) {
  return (
    <div className="cart-item">

      <div className="cart-image">
        <img
          src={item.image}
          alt={item.name}
        />
      </div>

      <div className="cart-info">

        <h3>{item.name}</h3>

        <p>
          Freshly baked &
          handcrafted
        </p>

      </div>

      <div className="cart-price">
        ₹{item.price}
      </div>

      <div className="quantity-controls">

        <button
          onClick={() =>
            updateQuantity(
              item.id,
              -1
            )
          }
        >
          −
        </button>

        <span>
          {item.quantity}
        </span>

        <button
          onClick={() =>
            updateQuantity(
              item.id,
              1
            )
          }
        >
          +
        </button>

      </div>

      <button
        className="remove-btn"
        onClick={() =>
          removeItem(item.id)
        }
      >
        ×
      </button>

    </div>
  );
}

export default CartItem;