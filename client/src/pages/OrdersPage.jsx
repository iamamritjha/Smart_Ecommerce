import { useEffect, useState } from "react";
import { useAuth } from "../state/AuthContext.jsx";

export function OrdersPage() {
  const { http } = useAuth();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    http
      .get("/api/orders")
      .then((res) => {
        if (cancelled) return;
        setItems(res.data.items || []);
        setLoading(false);
      })
      .catch((e) => {
        if (cancelled) return;
        setError(e?.response?.data?.error?.message || "Failed to load orders");
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [http]);

  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ fontSize: 24, fontWeight: 950 }}>Orders</div>
      <div className="muted" style={{ marginTop: 4 }}>
        Real order documents created from your cart.
      </div>

      {loading ? <div className="muted" style={{ marginTop: 14 }}>Loading…</div> : null}
      {error ? <div style={{ marginTop: 14, color: "rgba(239,68,68,0.95)", fontWeight: 700 }}>{error}</div> : null}

      <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
        {items.map((o) => (
          <div key={o._id} className="card" style={{ padding: 12, background: "rgba(255,255,255,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div style={{ fontWeight: 900 }}>
                Order #{String(o._id).slice(-6).toUpperCase()}{" "}
                <span className="muted" style={{ fontWeight: 700 }}>
                  • {o.status}
                </span>
              </div>
              <div style={{ fontWeight: 950 }}>₹{o.totalPrice}</div>
            </div>
            <div className="muted" style={{ fontSize: 13, marginTop: 6 }}>
              {new Date(o.createdAt).toLocaleString()} • {o.products?.length || 0} items
            </div>
          </div>
        ))}
        {!loading && items.length === 0 ? <div className="muted">No orders yet.</div> : null}
      </div>
    </div>
  );
}

