export default function SectionHeading({ eyebrow, title, children, accent = "folio", align = "left", tone = "bone" }) {
  const dot = accent === "gold" ? "bg-gold" : accent === "claret" ? "bg-claret" : "bg-folio";
  const alignment = align === "center" ? "mx-auto items-center text-center" : "items-start";
  const onPaper = tone === "ink";

  return (
    <div className={`flex max-w-3xl flex-col ${alignment}`}>
      <p className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] ${onPaper ? "text-ink/55" : "text-bone/60"}`}>
        <span className={`motion-dot h-2 w-2 rounded-full ${dot}`} />
        {eyebrow}
      </p>
      <h2 className={`mt-4 max-w-full font-display text-[clamp(2.5rem,6vw,4.8rem)] font-medium leading-[0.92] tracking-tight text-balance ${onPaper ? "text-ink" : "text-bone"}`}>
        {title}
      </h2>
      {children && (
        <div className={`mt-5 text-lg leading-relaxed text-pretty ${onPaper ? "text-ink/70" : "text-bone/70"}`}>{children}</div>
      )}
    </div>
  );
}
