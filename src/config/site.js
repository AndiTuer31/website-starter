// ============================================================
//  ZENTRALE SITE-KONFIGURATION
//  Pro neuem Projekt nur diese Datei + index.css (Farben) anpassen.
// ============================================================
export const site = {
  name: "Firmenname",
  tagline: "Ihr Untertitel hier",

  // EmailJS — Service ID + Public Key bleiben IMMER gleich (Ricos Account).
  // Pro Projekt nur emailjsTemplateId neu erstellen auf emailjs.com.
  // → Email Templates → Create New Template → Template ID hier eintragen.
  emailjs: {
    serviceId:  "service_yif3tac",       // ← nicht ändern
    publicKey:  "x-4OLVsiB8V_P1IJK",    // ← nicht ändern
    templateId: "TEMPLATE_ID_HIER",      // ← Rico trägt pro Projekt ein
  },

  contact: {
    email: "info@beispiel.ch",
    phone: "+41 00 000 00 00",
    address: "Musterstrasse 1, 6210 Sursee",
  },
  social: {
    instagram: "",
    facebook: "",
  },
  // Navigation: Reihenfolge = Anzeige in der Navbar
  nav: [
    { label: "Home", path: "/" },
    { label: "Leistungen", path: "/leistungen" },
    { label: "Über uns", path: "/ueber-uns" },
    { label: "Kontakt", path: "/kontakt" },
  ],
};
