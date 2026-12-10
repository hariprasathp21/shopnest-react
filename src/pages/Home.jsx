import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts.js";
import ProductGrid from "../components/ProductGrid.jsx";
import Spinner from "../components/Spinner.jsx";

function Home() {
  const { products, loading, error } = useProducts();

  // show only the first 4 products as featured
  const featured = products.slice(0, 4);

  return (
    <div>
      <section className="hero">
        <h1>Welcome to ShopNest 🛍️</h1>
        <p>Electronics, clothing, footwear and books at the best prices.</p>
        <Link to="/products" className="hero-btn">
          Shop Now
        </Link>
      </section>

      <h2 className="section-title">Featured Products</h2>

      {loading && <Spinner />}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && <ProductGrid products={featured} />}
    </div>
  );
}

export default Home;
