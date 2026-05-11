import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export function SignupPage() {
  const { signup } = useAuth();
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("22");
  const [password, setPassword] = useState("");
  const [categories, setCategories] = useState("shirts,jeans");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const preferences = {
        categories: categories
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      await signup({ name, email, password, age: Number(age), preferences });
      nav("/", { replace: true });
    } catch (e2) {
      setError(e2?.response?.data?.error?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card" style={{ padding: 18, maxWidth: 520, margin: "0 auto" }}>
      <div style={{ fontSize: 24, fontWeight: 950 }}>Sign up</div>
      <div className="muted" style={{ marginTop: 6 }}>
        Preferences influence recommendations.
      </div>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, marginTop: 16 }}>
        <div>
          <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
            Name
          </div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </div>
        <div>
          <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
            Email
          </div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Age
            </div>
            <input value={age} onChange={(e) => setAge(e.target.value)} inputMode="numeric" placeholder="22" />
          </div>
          <div>
            <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
              Preferred categories
            </div>
            <input value={categories} onChange={(e) => setCategories(e.target.value)} placeholder="shirts,jeans" />
          </div>
        </div>
        <div>
          <div className="muted" style={{ fontSize: 12, marginBottom: 6 }}>
            Password (min 8 chars)
          </div>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="********" />
        </div>

        {error ? <div style={{ color: "rgba(239,68,68,0.95)", fontWeight: 700 }}>{error}</div> : null}

        <button className="btn primary" disabled={loading} type="submit">
          {loading ? "Creating…" : "Create account"}
        </button>
      </form>

      <div className="muted" style={{ marginTop: 14 }}>
        Already have an account?{" "}
        <Link to="/login" style={{ textDecoration: "underline" }}>
          Login
        </Link>
      </div>
    </div>
  );
}

