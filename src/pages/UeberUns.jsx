import Seo from "../components/Seo";
import CtaSection from "../components/CtaSection";

export default function UeberUns() {
  return (
    <>
      <Seo title="Über uns" path="/ueber-uns" />
      <section className="mx-auto max-w-4xl px-4 py-20">
        <h1 className="text-4xl font-bold">Über uns</h1>
        <p className="mt-6 text-dark/75 leading-relaxed">
          Platzhaltertext über das Unternehmen. Wer, was, warum.
        </p>
        <p className="mt-4 text-dark/75 leading-relaxed">
          Zweiter Absatz – Werte, Geschichte, Team.
        </p>
      </section>
      <CtaSection />
    </>
  );
}
