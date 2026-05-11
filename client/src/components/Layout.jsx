import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar.jsx";

export function Layout() {
  return (
    <div>
      <Navbar />
      <main className="container" style={{ padding: "18px 0 60px" }}>
        <Outlet />
      </main>
      <footer className="container muted" style={{ padding: "26px 0 40px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        Built with React + Express + MongoDB.
      </footer>
    </div>
  );
}

