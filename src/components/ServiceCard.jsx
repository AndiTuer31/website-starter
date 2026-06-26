// Icon als SVG-Komponente übergeben (KEINE Emojis). Alle Cards gleiche Höhe (h-full).
export default function ServiceCard({ icon, title, text }) {
  return (
    <div className="group h-full rounded-2xl border border-black/5 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-md">
      {icon && (
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm text-dark/70 leading-relaxed">{text}</p>
    </div>
  );
}
