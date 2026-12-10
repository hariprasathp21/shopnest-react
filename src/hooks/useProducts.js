import { useState, useEffect } from "react";
import axios from "axios";
import { PRODUCTS_URL } from "../api/config.js";

// Custom hook - loads all products using Axios
function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(PRODUCTS_URL)
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError("Sorry, we could not load the products. Please try again later.");
        setLoading(false);
      });
  }, []);

  return { products, loading, error };
}

export default useProducts;
