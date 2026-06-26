import { Link } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Seite nicht gefunden" />
      <section className="mx-auto max-w-3xl px-4 py-32 text-center">
        <p className="text-6xl font-bold text-primary">404</p>
        <h1 className="mt-4 text-2xl font-bold">Seite nicht gefunden</h1>
        <Link to="/" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-accent transition-colors">
          Zurück zur Startseite
        </Link>
      </section>
    </>
  );
}
