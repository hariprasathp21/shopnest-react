import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import formatPrice from "../utils/formatPrice.js";

function CartItem({ item }) {
  // the cart functions come from context, so no props drilling
  const { increaseQuantity, decreaseQuantity, removeFromCart } =
    useContext(CartContext);

  return (
    <div className="cart-item">
      <img src={item.imageUrl} alt={item.name} />

      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p className="small-text">{formatPrice(item.price)} each</p>

        <div className="qty-controls">
          <button
            onClick={() => decreaseQuantity(item.id)}
            disabled={item.quantity === 1}
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button onClick={() => increaseQuantity(item.id)}>+</button>
        </div>
      </div>

      <div className="cart-item-right">
        <p className="price">{formatPrice(item.price * item.quantity)}</p>
        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
