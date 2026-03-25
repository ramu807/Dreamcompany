import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, removeItem, updateQty, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="page-cart empty">
        <h1>Your Cart</h1>
        <div className="empty-cart">
          <span className="empty-cart-icon">🛒</span>
          <p>Your cart is empty.</p>
          <Link to="/catalog" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-cart">
      <h1>Your Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
              />
              <div className="cart-item-info">
                <Link
                  to={`/product/${item.slug}`}
                  className="cart-item-name"
                >
                  {item.name}
                </Link>
                <span className="cart-item-price">${item.price}</span>
              </div>
              <div className="cart-item-qty">
                <button
                  className="qty-btn"
                  onClick={() => updateQty(item.id, item.qty - 1)}
                >
                  −
                </button>
                <span className="qty-value">{item.qty}</span>
                <button
                  className="qty-btn"
                  onClick={() => updateQty(item.id, item.qty + 1)}
                >
                  +
                </button>
              </div>
              <span className="cart-item-subtotal">
                ${(item.price * item.qty).toFixed(2)}
              </span>
              <button
                className="cart-item-remove"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.name}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{totalPrice >= 50 ? "Free" : "$9.99"}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>
              ${(totalPrice >= 50 ? totalPrice : totalPrice + 9.99).toFixed(2)}
            </span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-lg btn-block">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
