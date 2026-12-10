import { useState } from "react";
import useProducts from "../hooks/useProducts.js";
import ProductGrid from "../components/ProductGrid.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import Spinner from "../components/Spinner.jsx";

const categories = ["All", "Electronics", "Clothing", "Footwear", "Books"];

function Products() {
  const { products, loading, error } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("All");

  // filter products by the selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div>
      <h1>All Products</h1>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />

      {loading && <Spinner />}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && <ProductGrid products={filteredProducts} />}
    </div>
  );
}

export default Products;
