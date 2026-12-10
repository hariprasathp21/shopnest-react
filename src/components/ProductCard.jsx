import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";
import formatPrice from "../utils/formatPrice.js";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      {/* clicking the image or name opens the detail page */}
      <Link to={"/products/" + product.id}>
        <img src={product.imageUrl} alt={product.name} />
        <h3>{product.name}</h3>
      </Link>

      <p className="small-text">{product.category}</p>
      <p className="rating">⭐ {product.rating}</p>

      <p className="price">
        {formatPrice(product.price)}
        <span className="old-price">{formatPrice(product.originalPrice)}</span>
      </p>

      <button className="primary-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
