import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { useCart } from "../state/CartContext.jsx";
import { ProductCard } from "../components/ProductCard.jsx";

export function ProductDetailsPage() {
  const { id } = useParams();
  const { token, http } = useAuth();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    http
      .get(`/api/products/${id}`)
      .then((res) => {
        if (cancelled) return;
        setProduct(res.data.product);
        setLoading(false);
      })
      .catch((e) => {
        if (cancelled) return;
        setError(e?.response?.data?.error?.message || "Failed to load product");
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [http, id]);

  useEffect(() => {
    if (!token) {
      setRecs([]);
      return;
    }
    let cancelled = false;
    http
      .get("/api/recommendations")
      .then((res) => {
        if (cancelled) return;
        setRecs(res.data.items || []);
      })
      .catch(() => {
        if (cancelled) return;
        setRecs([]);
      });
    return () => {
      cancelled = true;
    };
  }, [http, token]);

  if (loading) {
    return <div className="muted">Loading…</div>;
  }
  if (error) {
    return (
      <div className="card" style={{ padding: 16 }}>
        <div style={{ color: "rgba(239,68,68,0.95)", fontWeight: 800 }}>{error}</div>
        <div style={{ marginTop: 10 }}>
          <Link className="btn" to="/">
            Back
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div style={{ minWidth: 260 }}>
            <div style={{ fontSize: 26, fontWeight: 950, letterSpacing: -0.3 }}>{product?.name}</div>
            <div className="muted" style={{ marginTop: 6 }}>
              {product?.category} • ⭐ {Number(product?.rating || 0).toFixed(1)}
            </div>
            {product?.description ? <div className="muted" style={{ marginTop: 10 }}>{product.description}</div> : null}
          </div>
          <div style={{ display: "grid", alignContent: "start", gap: 10, minWidth: 220 }}>
            <div style={{ fontWeight: 950, fontSize: 22 }}>₹{product?.price}</div>
            {token ? (
              <button className="btn success" type="button" onClick={() => addItem(product._id, 1)}>
                Add to cart
              </button>
            ) : (
              <Link className="btn primary" to="/login">
                Login to buy
              </Link>
            )}
            <Link className="btn" to="/">
              Back to products
            </Link>
          </div>
        </div>
      </div>

      {token && recs.length ? (
        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontWeight: 900, marginBottom: 10 }}>Recommended</div>
          <div className="grid products">
            {recs
              .filter((p) => p._id !== product?._id)
              .slice(0, 6)
              .map((p) => (
                <ProductCard
                  key={p._id}
                  product={p}
                  actions={
                    <button className="btn success" type="button" onClick={() => addItem(p._id, 1)}>
                      Add
                    </button>
                  }
                />
              ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

