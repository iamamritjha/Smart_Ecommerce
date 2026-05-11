import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../state/AuthContext.jsx";
import { useCart } from "../state/CartContext.jsx";
import { useDebouncedValue } from "../hooks/useDebouncedValue.js";
import { ProductCard } from "../components/ProductCard.jsx";

export function HomePage() {
  const { token, http } = useAuth();
  const { addItem } = useCart();

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [department, setDepartment] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [occasion, setOccasion] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");
  const debouncedQ = useDebouncedValue(q, 450);

  const [state, setState] = useState({ loading: true, items: [], total: 0 });
  const [recs, setRecs] = useState([]);
  const [error, setError] = useState("");

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (debouncedQ.trim()) params.set("q", debouncedQ.trim());
    if (category.trim()) params.set("category", category.trim());
    if (department) params.set("department", department);
    if (subcategory) params.set("subcategory", subcategory);
    if (occasion) params.set("occasion", occasion);
    if (minPrice !== "") params.set("minPrice", String(minPrice));
    if (maxPrice !== "") params.set("maxPrice", String(maxPrice));
    if (minRating !== "") params.set("minRating", String(minRating));
    params.set("limit", "18");
    return params.toString();
  }, [debouncedQ, category, department, subcategory, occasion, minPrice, maxPrice, minRating]);

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true }));
    setError("");
    http
      .get(`/api/products?${query}`)
      .then((res) => {
        if (cancelled) return;
        setState({ loading: false, items: res.data.items || [], total: res.data.total || 0 });
      })
      .catch((e) => {
        if (cancelled) return;
        setState({ loading: false, items: [], total: 0 });
        setError(e?.response?.data?.error?.message || "Failed to load products");
      });
    return () => {
      cancelled = true;
    };
  }, [http, query]);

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

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: -0.4 }}>Products</div>
            <div className="muted" style={{ marginTop: 4 }}>
              Search is debounced, filters use query params.
            </div>
          </div>
          <div className="muted" style={{ fontSize: 14 }}>
            {state.loading ? "Loading…" : `${state.total} results`}
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", marginTop: 14, gap: 10 }}>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Search
            </div>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products (e.g. shirt)" />
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Department
            </div>
            <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All</option>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="unisex">Unisex</option>
            </select>
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Subcategory
            </div>
            <select value={subcategory} onChange={(e) => setSubcategory(e.target.value)}>
              <option value="">All</option>
              <option value="topwear">Topwear</option>
              <option value="bottomwear">Bottomwear</option>
              <option value="watches">Watches</option>
              <option value="dresses">Dresses</option>
              <option value="footwear">Footwear</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Occasion
            </div>
            <select value={occasion} onChange={(e) => setOccasion(e.target.value)}>
              <option value="">Any</option>
              <option value="casual">Casual</option>
              <option value="office">Office</option>
              <option value="formal">Formal</option>
              <option value="party">Party</option>
              <option value="wedding">Wedding</option>
            </select>
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Min ⭐
            </div>
            <select value={minRating} onChange={(e) => setMinRating(e.target.value)}>
              <option value="">Any</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="4.5">4.5+</option>
            </select>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", marginTop: 10, gap: 10 }}>
          <div style={{ gridColumn: "span 2" }}>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Category (optional, advanced)
            </div>
            <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="shirts, jeans, watches…" />
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Min ₹
            </div>
            <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} inputMode="numeric" placeholder="0" />
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Max ₹
            </div>
            <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} inputMode="numeric" placeholder="99999" />
          </div>
          <div style={{ alignSelf: "end" }}>
            <button
              className="btn"
              type="button"
              onClick={() => {
                setQ("");
                setCategory("");
                setDepartment("");
                setSubcategory("");
                setOccasion("");
                setMinPrice("");
                setMaxPrice("");
                setMinRating("");
              }}
            >
              Clear
            </button>
          </div>
        </div>

        {error ? (
          <div style={{ marginTop: 12, color: "rgba(239,68,68,0.95)", fontWeight: 700 }}>{error}</div>
        ) : null}
      </div>

      {token && recs.length ? (
        <div className="card" style={{ padding: 16 }}>
          <div style={{ fontWeight: 900, marginBottom: 10 }}>Recommended for you</div>
          <div className="grid products">
            {recs.slice(0, 6).map((p) => (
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

      <div className="grid products">
        {state.items.map((p) => (
          <ProductCard
            key={p._id}
            product={p}
            actions={
              token ? (
                <button className="btn success" type="button" onClick={() => addItem(p._id, 1)}>
                  Add
                </button>
              ) : (
                <span className="muted" style={{ alignSelf: "center", fontSize: 13 }}>
                  Login to add
                </span>
              )
            }
          />
        ))}
      </div>
    </div>
  );
}

