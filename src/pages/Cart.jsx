import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";
import formatPrice from "../utils/formatPrice.js";

function Cart() {
  const { cart, subtotal, tax, total, clearCart } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products" className="hero-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Cart</h1>

      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (18% GST)</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <button className="clear-btn" onClick={clearCart}>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
