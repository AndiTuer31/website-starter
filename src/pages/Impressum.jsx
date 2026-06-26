import Seo from "../components/Seo";
import { site } from "../config/site";

export default function Impressum() {
  return (
    <>
      <Seo title="Impressum" path="/impressum" />
      <section className="mx-auto max-w-3xl px-4 py-20 prose-neutral">
        <h1 className="text-3xl font-bold">Impressum</h1>
        <div className="mt-6 space-y-2 text-dark/80">
          <p><strong>{site.name}</strong></p>
          <p>{site.contact.address}</p>
          <p>{site.contact.phone}</p>
          <p>{site.contact.email}</p>
          <p className="pt-4">Verantwortlich für den Inhalt: [Name]</p>
        </div>
      </section>
    </>
  );
}
