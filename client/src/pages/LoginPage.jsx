import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("Password123!");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      nav("/", { replace: true });
    } catch (e2) {
      setError(e2?.response?.data?.error?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card" style={{ padding: 18, maxWidth: 520, margin: "0 auto" }}>
      <div style={{ fontSize: 24, fontWeight: 950 }}>Login</div>
      <div className="muted" style={{ marginTop: 6 }}>
        Uses JWT auth + bcrypt-hashed passwords (server-side).
      </div>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, marginTop: 16 }}>
        <div>
          <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
            Email
          </div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div>
          <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
            Password
          </div>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="********" />
        </div>

        {error ? <div style={{ color: "rgba(239,68,68,0.95)", fontWeight: 700 }}>{error}</div> : null}

        <button className="btn primary" disabled={loading} type="submit">
          {loading ? "Logging in…" : "Login"}
        </button>
      </form>

      <div className="muted" style={{ marginTop: 14 }}>
        New here?{" "}
        <Link to="/signup" style={{ textDecoration: "underline" }}>
          Create an account
        </Link>
      </div>
    </div>
  );
}

