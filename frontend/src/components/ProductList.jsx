import { useEffect, useState } from "react";
import { getProducts, getCategories, errorMessage } from "../services/api.js";
import ProductCard from "./ProductCard.jsx";

export default function ProductList({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data))
      .catch((err) => setError(errorMessage(err)));
  }, []);

  useEffect(() => {
    getProducts(categoryId)
      .then((res) => {
        setProducts(res.data);
        setError("");
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [categoryId]);

  const handleCategoryChange = (e) => {
    setLoading(true);
    setCategoryId(e.target.value);
  };

  return (
    <section>
      <div className="page-header">
        <h2>Products</h2>
        <div className="toolbar">
          <label htmlFor="category-filter" className="muted">
            Category
          </label>
          <select
            id="category-filter"
            value={categoryId}
            onChange={handleCategoryChange}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}

      {loading && (
        <div className="spinner-wrap" role="status">
          <span className="spinner" aria-hidden="true" />
          <span>Loading products...</span>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="empty-state">
          <p>No products found.</p>
        </div>
      )}

      {!loading && products.length > 0 && (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </section>
  );
}