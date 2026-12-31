"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LoopVideo } from "./LoopVideo";
import { PROJECTS, VIDEOS } from "@/data/site";

export function WorkGrid() {
  const sports = useMemo(() => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.sport)))], []);
  const [filter, setFilter] = useState("All");
  const [hover, setHover] = useState<string | null>(null);
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.sport === filter);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter by sport" style={{ marginBottom: 40 }}>
        {sports.map((s) => (
          <button key={s} role="tab" aria-selected={filter === s} className={`filter${filter === s ? " is-active" : ""}`} onClick={() => setFilter(s)}>
            {s}
            
            <span style={{ opacity: 0.5, marginLeft: 6 }}>{s === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.sport === s).length}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="work-grid">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const v = VIDEOS[p.videos[0]];
            return (
              <motion.div
                layout
                key={p.slug}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/work/${p.slug}`} className="work-card" onMouseEnter={() => setHover(p.slug)} onMouseLeave={() => setHover(null)}>
                  <div className={`vtile ${i % 3 === 0 ? "r-16x9" : "r-4x3"}`} style={{ cursor: "pointer" }}>
                    <div className="vtile__media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={v.poster} alt="" loading="lazy" />
                      <LoopVideo src={v.loop} hoverOnly hovered={hover === p.slug} className={hover === p.slug ? "on" : ""} />
                    </div>
                    <div className="vtile__body">
                      <span className="pill pill--red" style={{ justifySelf: "start" }}>{p.sport}</span>
                    </div>
                  </div>
                  <div className="work-card__info">
                <div>small text ico</div>
                <dib> responsive ness </dib>
                <span>filter the condition pf the settingb </span>
                    <h3 className="work-card__title">{p.title}</h3>
                    <span className="mono">{p.year}</span>
                  </div>
                  <p className="body" style={{ marginTop: -6 }}>{p.summary}</p>
                  
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
