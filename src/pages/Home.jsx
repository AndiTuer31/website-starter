import Seo from "../components/Seo";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import CtaSection from "../components/CtaSection";
import { site } from "../config/site";

const Icon = (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export default function Home() {
  return (
    <>
      <Seo title="Home" description={site.tagline} path="/" />
      <Hero
        eyebrow={site.tagline}
        title="Headline, die überzeugt."
        text="Kurzer Einstiegstext, der in einem Satz erklärt, was geboten wird."
      />
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-bold">Was wir bieten</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <ServiceCard key={n} icon={Icon} title={`Leistung ${n}`} text="Kurzbeschreibung der Leistung. Platzhalter." />
          ))}
        </div>
      </section>
      <CtaSection text="Platzhaltertext für den Call-to-Action." />
    </>
  );
}
