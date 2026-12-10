import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";

function Navbar() {
  // get the cart count straight from context - no props needed
  const { cartCount } = useContext(CartContext);

  return (
    <nav className="navbar">
      <h2 className="logo">🛍️ ShopNest</h2>

      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">
          Cart <span className="cart-badge">{cartCount}</span>
        </NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
