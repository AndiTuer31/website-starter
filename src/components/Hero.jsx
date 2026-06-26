import { Link } from "react-router-dom";

// Wiederverwendbarer Hero. Optional bgImage (Pfad aus /public) für Hintergrundbild.
export default function Hero({ eyebrow, title, text, ctaLabel = "Mehr erfahren", ctaTo = "/leistungen", bgImage }) {
  return (
    <section className="relative bg-primary text-white">
      {bgImage && (
        <>
          <img src={bgImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
          {/* Overlay für Kontrast – wichtig bei Text auf Bild */}
          <div className="absolute inset-0 bg-dark/60" />
        </>
      )}
      <div className="relative mx-auto max-w-6xl px-4 py-28 md:py-36">
        {eyebrow && <p className="text-accent font-semibold tracking-wide uppercase text-sm">{eyebrow}</p>}
        <h1 className="mt-3 max-w-2xl text-4xl md:text-6xl font-bold leading-tight">{title}</h1>
        {text && <p className="mt-5 max-w-xl text-white/85 text-lg">{text}</p>}
        <Link
          to={ctaTo}
          className="mt-8 inline-block rounded-full bg-white px-7 py-3 font-semibold text-primary hover:bg-accent hover:text-white transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
