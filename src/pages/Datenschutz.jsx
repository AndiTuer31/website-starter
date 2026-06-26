import Seo from "../components/Seo";
import { site } from "../config/site";

export default function Datenschutz() {
  return (
    <>
      <Seo title="Datenschutz" path="/datenschutz" />
      <section className="mx-auto max-w-3xl px-4 py-20 text-dark/80 space-y-4">
        <h1 className="text-3xl font-bold text-dark">Datenschutzerklärung</h1>
        <p>Verantwortliche Stelle: {site.name}, {site.contact.address}, {site.contact.email}.</p>
        <h2 className="text-xl font-semibold text-dark pt-4">Erhobene Daten</h2>
        <p>Bei Nutzung des Kontaktformulars werden Name, E-Mail und Nachricht übermittelt und zur Bearbeitung der Anfrage verwendet.</p>
        <h2 className="text-xl font-semibold text-dark pt-4">Drittanbieter</h2>
        <p>Diese Website nutzt Firebase Hosting (Google) und Formspree (Formularübermittlung). Je nach Einsatz zusätzlich Google Maps und Google Analytics.</p>
        <h2 className="text-xl font-semibold text-dark pt-4">Ihre Rechte</h2>
        <p>Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten gemäss revDSG. Kontakt: {site.contact.email}.</p>
        <p className="text-sm text-dark/50 pt-4">Hinweis: Diese Vorlage ersetzt keine Rechtsberatung – vor Live-Schaltung prüfen lassen.</p>
      </section>
    </>
  );
}
