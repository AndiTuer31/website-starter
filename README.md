# Website Starter (Rico)

Fertiges Grundgerüst für Business-/Kundenwebseiten. Stack: **Vite + React + Tailwind v3 + React Router + React Helmet + Firebase Hosting**. Gehört zum `webseiten-builder`-Skill.

## Pro neuem Projekt – nur 3 Dinge anpassen

1. **`src/index.css`** → die Brand-Farben im `:root`-Block (RGB-Werte) + Fonts.
2. **`src/config/site.js`** → Name, Kontakt, Navigation, Formspree-ID.
3. **`public/`** → Logo (`logo.png` + weisse Variante), Bilder.

Danach nur noch die Seiten-Inhalte in `src/pages/` füllen.

## Lokal starten

```bash
npm install
```
```bash
npm run dev
```

## Deployen (Firebase)

```bash
npm run build
```
```bash
firebase deploy
```

> Die `firebase.json` ist bereits korrekt (`public: dist`, SPA-Rewrites). Bei `firebase init` trotzdem **dist** und **Single-page: Yes** wählen, falls neu initialisiert wird.

## Was schon eingebaut ist

- Router mit **ScrollToTop** + **404-Seite**
- Komponenten: Navbar, Footer, Hero, ServiceCard, CtaSection, Seo
- Pflichtseiten **Impressum + Datenschutz** (CH)
- **Kontaktformular via Formspree** (nativer fetch, React-19-sicher) – nur formspreeId in site.js setzen
- SEO-Basis: Helmet pro Seite, sitemap.xml, robots.txt
- Firebase Cache-Header

## Optional: Sanity (CMS) nachrüsten

Nur wenn der Kunde Inhalte regelmässig selbst pflegt. Sonst weglassen.

```bash
npm install @sanity/client
```

Dann src/sanity.js anlegen und statische Daten durch GROQ-Query gleicher Struktur ersetzen. Details: Skill-Referenz 06-cms-sanity.md.

## Als Template-Repo nutzen

Auf GitHub unter Settings → **Template repository** aktivieren. Jedes neue Projekt per **Use this template** oder git clone.
