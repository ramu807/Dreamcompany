import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <div className="page-home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Sleep Better, Dream Bigger</h1>
          <p>
            Premium mattresses, pillows, and bedding crafted to transform your
            nights — so you can own your days.
          </p>
          <Link to="/catalog" className="btn btn-primary btn-lg">
            Shop the Collection
          </Link>
        </div>
      </section>

      {/* Value Props */}
      <section className="value-props">
        <div className="value-prop">
          <span className="value-icon">🚚</span>
          <h3>Free Shipping</h3>
          <p>On all orders over $50</p>
        </div>
        <div className="value-prop">
          <span className="value-icon">🌙</span>
          <h3>100-Night Trial</h3>
          <p>Risk-free sleep guarantee</p>
        </div>
        <div className="value-prop">
          <span className="value-icon">🛡️</span>
          <h3>10-Year Warranty</h3>
          <p>Quality that lasts</p>
        </div>
        <div className="value-prop">
          <span className="value-icon">♻️</span>
          <h3>Eco-Friendly</h3>
          <p>Sustainable materials</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/catalog" className="btn btn-outline">
            View All
          </Link>
        </div>
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <h2>Ready for the Best Sleep of Your Life?</h2>
        <p>
          Join over 50,000 happy sleepers who made the switch to DreamGrid.
        </p>
        <Link to="/catalog" className="btn btn-primary btn-lg">
          Start Shopping
        </Link>
      </section>
    </div>
  );
}
