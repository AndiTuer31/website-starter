import { Link } from "react-router-dom";

export default function CtaSection({ title = "Bereit für den nächsten Schritt?", text, ctaLabel = "Kontakt aufnehmen", ctaTo = "/kontakt" }) {
  return (
    <section className="bg-light">
      <div className="mx-auto max-w-6xl px-4 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
          {text && <p className="mt-2 text-dark/70">{text}</p>}
        </div>
        <Link
          to={ctaTo}
          className="self-start rounded-full bg-primary px-7 py-3 font-semibold text-white hover:bg-accent transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
