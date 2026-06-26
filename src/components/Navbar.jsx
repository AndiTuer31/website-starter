import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site } from "../config/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/5">
      <nav className="mx-auto max-w-6xl px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          {/* Logo: /logo.png in public/ ablegen, dann hier einsetzen */}
          <span className="font-heading text-xl font-bold text-primary">
            {site.name}
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {site.nav.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? "text-primary" : "text-dark/70 hover:text-primary"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <Link
            to="/kontakt"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-accent transition-colors"
          >
            Kontakt
          </Link>
        </ul>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menü"
        >
          <span className="block w-6 h-0.5 bg-dark mb-1.5" />
          <span className="block w-6 h-0.5 bg-dark mb-1.5" />
          <span className="block w-6 h-0.5 bg-dark" />
        </button>
      </nav>

      {open && (
        <ul className="md:hidden border-t border-black/5 px-4 py-4 space-y-3 bg-white">
          {site.nav.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={() => setOpen(false)}
                className="block text-dark/80 hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
