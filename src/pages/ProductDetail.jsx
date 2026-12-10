import { useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import useProducts from "../hooks/useProducts.js";
import { CartContext } from "../context/CartContext.jsx";
import Spinner from "../components/Spinner.jsx";
import formatPrice from "../utils/formatPrice.js";

function ProductDetail() {
  // read the product id from the url (/products/:id)
  const { id } = useParams();

  const { products, loading, error } = useProducts();
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  // find the product that matches the id in the url
  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <div>
        <p className="error-text">Product not found</p>
        <Link to="/products">← Back to products</Link>
      </div>
    );
  }

  function handleAdd() {
    addToCart(product);
    setAdded(true);
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="detail">
      <Link to="/products">← Back to products</Link>

      <div className="detail-box">
        <img src={product.imageUrl} alt={product.name} />

        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="small-text">Category: {product.category}</p>
          <p className="rating">
            ⭐ {product.rating} ({product.reviews} reviews)
          </p>

          <p className="price big">
            {formatPrice(product.price)}
            <span className="old-price">{formatPrice(product.originalPrice)}</span>
            <span className="discount">{discount}% off</span>
          </p>

          <p className="description">{product.description}</p>

          <button className="primary-btn" onClick={handleAdd}>
            Add to Cart
          </button>

          {added && (
            <p className="success-text">
              ✓ Added to cart. <Link to="/cart">View Cart</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
