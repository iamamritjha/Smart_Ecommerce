import { Link } from "react-router-dom";

export function ProductCard({ product, actions }) {
  const img = Array.isArray(product.images) && product.images.length ? product.images[0] : "";
  return (
    <div className="card product-card">
      <Link to={`/products/${product._id}`} className="product-thumb" aria-label={`Open ${product.name}`}>
        {img ? <img src={img} alt={product.name} loading="lazy" /> : <div className="product-thumb-fallback" />}
      </Link>

      <div className="product-body">
        <div className="product-title" title={product.name}>
          {product.name}
        </div>
        <div className="product-meta">
          {product.department ? `${product.department} • ` : ""}
          {product.subcategory || product.category} • ⭐ {Number(product.rating || 0).toFixed(1)}
        </div>
        <div className="product-row">
          <div className="product-price">₹{product.price}</div>
          <div className="product-actions">
            <Link className="btn" to={`/products/${product._id}`}>
              View
            </Link>
            {actions}
          </div>
        </div>
      </div>
    </div>
  );
}

