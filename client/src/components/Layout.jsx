import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar.jsx";

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
      <Navbar />
      <main className="container flex-1 py-6 pb-16">
        <Outlet />
      </main>
      <footer className="container border-t border-border py-7 pb-10 text-sm text-muted-foreground">
        Built with React + Express + MongoDB.
      </footer>
    </div>
  );
}

