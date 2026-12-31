"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SERVICES, VIDEOS } from "@/data/site";

/** Big typographic list; hovering a row floats a live clip next to the cursor. */
export function ServicesList({ limit }: { limit?: number }) {
  const items = limit ? SERVICES.slice(0, limit) : SERVICES;
  const [active, setActive] = useState<string | null>(null);
  const peek = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    let raf = 0;
    const move = (e: PointerEvent) => {
      pos.current.tx = e.clientX + 30;
      pos.current.ty = e.clientY - 110;
    };
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;
      if (peek.current) peek.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const current = items.find((s) => s.slug === active);

  return (
    <>
      <div className="svc-list" onMouseLeave={() => setActive(null)}>
        {items.map((s) => (
          <Link key={s.slug} href={`/services#${s.slug}`} className="svc-row" onMouseEnter={() => setActive(s.slug)}>
            <span className="svc-row__no">{s.no}</span>
            <span className="svc-row__t">{s.title}</span>
            <span className="svc-row__d">{s.body}</span>
            <span className="svc-row__ico" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </span>
          </Link>
        ))}
      </div>
      <div
        ref={peek}
        className="svc-peek"
        style={{ opacity: current ? 1 : 0, scale: current ? "1" : "0.8", transition: "opacity .35s, scale .5s cubic-bezier(.16,1,.3,1)" }}
        aria-hidden="true"
      >
        {items.map((s) => (
          <video
            key={s.slug}
            src={active === s.slug ? VIDEOS[s.video].loop : undefined}
            poster={VIDEOS[s.video].poster}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            style={{ position: "absolute", inset: 0, opacity: active === s.slug ? 1 : 0 }}
          />
        ))}
      </div>
    </>
  );
}
