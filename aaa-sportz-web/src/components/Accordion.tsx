"use client";

import { useState } from "react";

export function Accordion({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc" style={{ borderTop: "1px solid var(--line)" }}>
      {items.map((it, i) => (
        <div key={it.title} className={`acc__item${open === i ? " is-open" : ""}`}>
          <button className="acc__btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="acc__no">0{i + 1}</span>
            <span className="acc__t">{it.title}</span>
            <span className="acc__ico" />
          </button>
          <div className="acc__panel">
            <div className="acc__inner"><p>{it.body}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
