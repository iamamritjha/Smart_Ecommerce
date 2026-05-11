import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { useCart } from "../state/CartContext.jsx";

export function CartPage() {
  const { http } = useAuth();
  const { cart, loading, updateItem, removeItem, refresh, total } = useCart();
  const nav = useNavigate();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState("");

  const items = useMemo(() => cart?.items || [], [cart]);

  async function checkout() {
    setCheckoutLoading(true);
    setError("");
    try {
      await http.post("/api/orders");
      await refresh();
      nav("/orders");
    } catch (e) {
      setError(e?.response?.data?.error?.message || "Checkout failed");
    } finally {
      setCheckoutLoading(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 950 }}>Your cart</div>
            <div className="muted" style={{ marginTop: 4 }}>
              Stored in MongoDB per user (not local-only).
            </div>
          </div>
          <div style={{ fontWeight: 950, fontSize: 18 }}>Total: ₹{total}</div>
        </div>

        {error ? <div style={{ marginTop: 10, color: "rgba(239,68,68,0.95)", fontWeight: 700 }}>{error}</div> : null}

        <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
          {loading ? (
            <div className="muted">Loading…</div>
          ) : items.length === 0 ? (
            <div className="muted">
              Cart is empty. <Link to="/">Browse products</Link>
            </div>
          ) : (
            items.map((it) => (
              <div key={it._id} className="card" style={{ padding: 12, background: "rgba(255,255,255,0.04)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <div style={{ minWidth: 220 }}>
                    <div style={{ fontWeight: 900 }}>{it.product?.name || "Product"}</div>
                    <div className="muted" style={{ fontSize: 13, marginTop: 2 }}>
                      ₹{it.priceAtAdd} • {it.product?.category}
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 120 }}>
                      <input
                        value={it.quantity}
                        inputMode="numeric"
                        onChange={(e) => updateItem(it._id, Number(e.target.value || 1))}
                      />
                    </div>
                    <button className="btn danger" type="button" onClick={() => removeItem(it._id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          <button className="btn success" type="button" disabled={checkoutLoading || items.length === 0} onClick={checkout}>
            {checkoutLoading ? "Placing order…" : "Checkout"}
          </button>
          <Link className="btn" to="/">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

