import { useState } from "react";
import emailjs from "@emailjs/browser";
import Seo from "../components/Seo";
import { site } from "../config/site";

// EmailJS — Service ID + Public Key kommen aus site.js (Ricos Account, immer gleich).
// Template ID pro Projekt in site.js eintragen: emailjs.templateId

export default function Kontakt() {
  const [form, setForm] = useState({ name: "", email: "", betreff: "", nachricht: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        site.emailjs.serviceId,
        site.emailjs.templateId,
        {
          name:      form.name,
          email:     form.email,
          betreff:   form.betreff,
          nachricht: form.nachricht,
        },
        site.emailjs.publicKey
      );
      setStatus("success");
      setForm({ name: "", email: "", betreff: "", nachricht: "" });
    } catch (err) {
      console.error("EmailJS Fehler:", err);
      setStatus("error");
    }
  }

  return (
    <>
      <Seo title="Kontakt" path="/kontakt" />
      <section className="grid md:grid-cols-2">
        {/* Linke Seite: Infos auf Markenfarbe */}
        <div className="bg-primary text-white px-6 md:px-12 py-16">
          <h1 className="text-4xl font-bold">Kontakt</h1>
          <p className="mt-4 text-white/80">Wir freuen uns auf Ihre Nachricht.</p>
          <div className="mt-8 space-y-3 text-white/90">
            <p>{site.contact.address}</p>
            <p>{site.contact.phone}</p>
            <p>{site.contact.email}</p>
          </div>
        </div>

        {/* Rechte Seite: EmailJS-Formular */}
        <div className="px-6 md:px-12 py-16">
          {status === "success" ? (
            <p className="text-accent font-semibold">Danke! Ihre Nachricht wurde gesendet.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 max-w-md">
              <input
                name="name" required placeholder="Name" value={form.name} onChange={handleChange}
                className="w-full border-b border-dark/20 py-2 outline-none focus:border-primary"
              />
              <input
                type="email" name="email" required placeholder="E-Mail" value={form.email} onChange={handleChange}
                className="w-full border-b border-dark/20 py-2 outline-none focus:border-primary"
              />
              <input
                name="betreff" required placeholder="Betreff" value={form.betreff} onChange={handleChange}
                className="w-full border-b border-dark/20 py-2 outline-none focus:border-primary"
              />
              <textarea
                name="nachricht" required rows="4" placeholder="Nachricht" value={form.nachricht} onChange={handleChange}
                className="w-full border-b border-dark/20 py-2 outline-none focus:border-primary"
              />
              <button
                type="submit" disabled={status === "sending"}
                className="rounded-full bg-primary px-7 py-3 font-semibold text-white hover:bg-accent transition-colors disabled:opacity-60"
              >
                {status === "sending" ? "Senden…" : "Absenden"}
              </button>
              {status === "error" && (
                <p className="text-red-600 text-sm">Etwas ging schief. Bitte erneut versuchen.</p>
              )}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
