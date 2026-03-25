import { useState } from "react";
import products, { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  let filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  if (sortBy === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="page-catalog">
      <div className="catalog-header">
        <h1>Our Collection</h1>
        <p>Everything you need for the perfect night's sleep.</p>
      </div>

      <div className="catalog-controls">
        <div className="category-filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`filter-btn ${
                activeCategory === cat.key ? "active" : ""
              }`}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="sort-control">
          <label htmlFor="sort">Sort by:</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="product-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="empty-state">No products found in this category.</p>
      )}
    </div>
  );
}
