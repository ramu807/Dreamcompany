import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useCart();

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="page-not-found">
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <Link to="/catalog" className="btn btn-primary">
          Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="page-product-detail">
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/catalog">Catalog</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <span className="product-detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="product-detail-rating">
            {"★".repeat(Math.round(product.rating))}
            <span>
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>
          <p className="product-detail-price">${product.price}</p>
          <p className="product-detail-desc">{product.description}</p>

          <div className="product-detail-features">
            <h3>Key Features</h3>
            <ul>
              {product.features.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>
          </div>

          <button
            className="btn btn-primary btn-lg"
            onClick={() => addItem(product)}
          >
            Add to Cart — ${product.price}
          </button>
        </div>
      </div>
    </div>
  );
}
