import { Link } from "react-router-dom";
import { site } from "../config/site";

export default function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-bold text-white">{site.name}</p>
          <p className="mt-2 text-sm">{site.tagline}</p>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">Kontakt</p>
          <p className="text-sm">{site.contact.address}</p>
          <p className="text-sm">{site.contact.phone}</p>
          <p className="text-sm">{site.contact.email}</p>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">Rechtliches</p>
          <ul className="space-y-1 text-sm">
            <li><Link to="/impressum" className="hover:text-white">Impressum</Link></li>
            <li><Link to="/datenschutz" className="hover:text-white">Datenschutz</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.
      </div>
    </footer>
  );
}
