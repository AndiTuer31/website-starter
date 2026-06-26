import Seo from "../components/Seo";
import ServiceCard from "../components/ServiceCard";
import CtaSection from "../components/CtaSection";

const Icon = (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
  </svg>
);

const leistungen = [
  { title: "Leistung A", text: "Beschreibung." },
  { title: "Leistung B", text: "Beschreibung." },
  { title: "Leistung C", text: "Beschreibung." },
  { title: "Leistung D", text: "Beschreibung." },
];

export default function Leistungen() {
  return (
    <>
      <Seo title="Leistungen" path="/leistungen" />
      <section className="bg-primary text-white">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h1 className="text-4xl md:text-5xl font-bold">Unsere Leistungen</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {leistungen.map((l) => (
            <ServiceCard key={l.title} icon={Icon} title={l.title} text={l.text} />
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
