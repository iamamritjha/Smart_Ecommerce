import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { useCart } from "../state/CartContext.jsx";

export function Navbar() {
  const { token, user, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "var(--brand)",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0" }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: "#fff", display: "grid", placeItems: "center", fontWeight: 900, color: "var(--brand)" }}>
            S
          </div>
          <div style={{ fontWeight: 900, letterSpacing: 0.2, color: "#fff" }}>ShopSmart</div>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <NavLink to="/" style={({ isActive }) => ({ color: "#fff", opacity: isActive ? 1 : 0.92, fontWeight: 800 })}>
            Products
          </NavLink>
          <NavLink to="/orders" style={({ isActive }) => ({ color: "#fff", opacity: isActive ? 1 : 0.92, fontWeight: 800 })}>
            Orders
          </NavLink>
          <NavLink to="/cart" style={({ isActive }) => ({ color: "#fff", opacity: isActive ? 1 : 0.92, fontWeight: 800 })}>
            Cart ({itemCount})
          </NavLink>

          {token ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>
                {user?.name}
              </span>
              <button className="btn" type="button" onClick={logout} style={{ borderColor: "rgba(255,255,255,0.45)" }}>
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 10 }}>
              <Link className="btn" to="/login" style={{ borderColor: "rgba(255,255,255,0.45)" }}>
                Login
              </Link>
              <Link className="btn" to="/signup" style={{ background: "#fff", color: "var(--brand)", borderColor: "#fff" }}>
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

