export function Marquee({ items, reverse, light, duration = 40 }: { items: readonly string[]; reverse?: boolean; light?: boolean; duration?: number }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee${reverse ? " marquee--rev" : ""}${light ? " marquee--light" : ""}`} style={{ ["--dur" as string]: `${duration}s` }}>
      <div className="marquee__track">
        {row.map((t, i) => (
          <span className="marquee__item" key={i} aria-hidden={i >= items.length}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
