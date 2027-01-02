"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useLightbox } from "./Lightbox";
import { LoopVideo } from "./LoopVideo";
import { HERO_VIDEOS, VIDEOS } from "@/data/site";
import { SMALL_SCREEN, keepPlaying } from "@/lib/autoplay";

const ease = [0.16, 1, 0.3, 1] as const;

type Pt = [number, number];
type Cell = { pts: Pt[]; filler: boolean };

/* ------------------------------------------------------------------ */
/* Cell generators (pixel space, so shapes stay regular at any size)   */
/* ------------------------------------------------------------------ */

/** Clips that play per mosaic on a phone; the remaining cells show their poster. */
const PHONE_CLIPS = 3;

/** Honeycomb of flat-top hexagons covering a w × h panel (mirrored: flipped left-right). */
function hexCells(w: number, h: number, mirror = false): Cell[] {
  const r = w / h < 1 ? Math.max(70, Math.min(w * 0.52, h * 0.3)) : Math.max(60, h * 0.5, w * 0.16);
  const hh = (r * Math.sqrt(3)) / 2;
  const cells: Cell[] = [];
  for (let i = -1; ; i++) {
    const cx = w * 0.18 + i * 1.5 * r;
    if (cx - r > w) break;
    if (cx + r < 0) continue;
    const off = i & 1 ? hh : 0;
    for (let j = -1; ; j++) {
      const cy = off + j * 2 * hh;
      if (cy - hh > h) break;
      if (cy + hh < 0) continue;
      const pts: Pt[] = (
        [
          [cx - r, cy], [cx - r / 2, cy - hh], [cx + r / 2, cy - hh],
          [cx + r, cy], [cx + r / 2, cy + hh], [cx - r / 2, cy + hh],
        ] as Pt[]
      ).map(([x, y]) => [mirror ? w - x : x, y]);
      // only a sliver on screen: fill it instead of spending a video on it
      const ox = Math.min(w, cx + r) - Math.max(0, cx - r);
      const oy = Math.min(h, cy + hh) - Math.max(0, cy - hh);
      cells.push({ pts, filler: ox < r * 0.6 || oy < hh * 0.6 });
    }
  }
  return cells;
}

/* ------------------------------------------------------------------ */
/* Mosaic panel                                                        */
/* ------------------------------------------------------------------ */
function Mosaic({
  kind,
  ids,
  delay,
  onOpen,
  onHover,
}: {
  kind: "left" | "right";
  ids: string[];
  delay: number;
  onOpen: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [over, setOver] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;  
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setSize((s) => (s && Math.abs(s.w - width) < 1 && Math.abs(s.h - height) < 1 ? s : { w: width, h: height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cells = size ? hexCells(size.w, size.h, kind === "right") : [];
  let v = 0;
  const assigned = cells.map((c) => (c.filler ? null : { id: ids[v % ids.length], nth: v++ }));

  return (
    <div ref={box} className={`shero__mosaic shero__mosaic--${kind}`}>
      {cells.map((c, i) => {
        const id = assigned[i]?.id;
        const clip = `polygon(${c.pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})`;
        return (
          <motion.div
            key={`${kind}-${i}`}
            className={`shero__cell${id ? "" : " is-filler"}`}
            style={{ clipPath: clip, WebkitClipPath: clip }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + i * 0.06, duration: 1, ease }}
            onPointerEnter={id ? () => { setOver(i); onHover(id); } : undefined}
            onPointerLeave={id ? () => { setOver(null); onHover(null); } : undefined}
            onClick={id ? () => onOpen(id) : undefined}
            role={id ? "button" : undefined}
            aria-label={id ? `Play ${VIDEOS[id].title}` : undefined}
          >
            {id && (
              <LoopVideo
                src={VIDEOS[id].loop}
                srcSmall={VIDEOS[id].loopSmall}
                poster={VIDEOS[id].poster}
                stillOnSmall={assigned[i]!.nth >= PHONE_CLIPS}
              />
            )}
          </motion.div>
        );
      })}
      {size && (
        <svg className="shero__lines" width={size.w} height={size.h} aria-hidden="true">
          {cells.map((c, i) => (
            <polygon key={i} points={c.pts.map((p) => p.join(",")).join(" ")} />
          ))}
          {over !== null && cells[over] && (
            <polygon className="is-over" points={cells[over].pts.map((p) => p.join(",")).join(" ")} />
          )}
        </svg>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Headline that fills the space under the video: two lines beside the  */
/* mosaics, three when the hero is stacked. The last line is gold.      */
/* Each line is scaled to the full width; if that is too tall for the  */
/* space, every line shrinks by the same factor.                       */
/* ------------------------------------------------------------------ */
const STACKED = "(max-width: 900px), (max-aspect-ratio: 9/10)";
const LINE_HEIGHT = 0.9;

function FitTitle({ wide, stacked }: { wide: string[]; stacked: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [isStacked, setIsStacked] = useState(true);
  const lines = isStacked ? stacked : wide;

  useLayoutEffect(() => {
    const mq = window.matchMedia(STACKED);
    const update = () => setIsStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    const area = el?.parentElement;
    if (!el || !area) return;
    const fit = () => {
      const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-line]"));
      spans.forEach((sp) => (sp.style.fontSize = "100px"));
      const W = el.clientWidth;
      const sizes = spans.map((sp) => (100 * W) / Math.max(1, sp.offsetWidth));
      const total = sizes.reduce((sum, f) => sum + f * LINE_HEIGHT, 0);
      // only limit by height when the area has a fixed height (side-by-side layout)
      const H = isStacked ? Infinity : area.clientHeight;
      const k = total > H ? H / total : 1;
      spans.forEach((sp, i) => (sp.style.fontSize = `${(sizes[i] * k).toFixed(2)}px`));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(area);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [isStacked]);

  return (
    <h1 ref={ref} className="display shero__title" aria-label={lines.join(" ")}>
      {lines.map((l, i) => (
        <span key={l} data-line aria-hidden="true" className={i === lines.length - 1 ? "red" : undefined}>
          {l}
        </span>
      ))}
    </h1>
  );
}

const SpeakerOff = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z" />
    <path d="M17 9l5 6M22 9l-5 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const SpeakerOn = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export function Hero() {
  const { open } = useLightbox();
  const cursor = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [sound, setSound] = useState(false);

  const center = VIDEOS[HERO_VIDEOS[0]];
  const satellites = HERO_VIDEOS.slice(1) as string[];
  const leftIds = satellites.filter((_, i) => i % 2 === 0);
  const rightIds = satellites.filter((_, i) => i % 2 === 1);

  // The page opens on the light, silent loop (a few MB). The full showreel with
  // audio (~50 MB) is only fetched when the visitor asks for sound.
  const toggleSound = () => {
    const v = main.current;
    if (!v) return;
    const next = !sound;
    if (next && !v.currentSrc.endsWith(center.full)) v.src = center.full;
    v.muted = !next;
    v.play().catch(() => {});
    setSound(next);
  };

  // Keep the silent showreel running while it is on screen, and rest it otherwise
  // so it does not compete with the clips further down the page.
  useEffect(() => {
    const v = main.current;
    if (!v || sound) return;
    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(([e]) => {
      stop?.();
      stop = undefined;
      if (e.isIntersecting) stop = keepPlaying(v);
      else v.pause();
    });
    io.observe(v);
    return () => {
      io.disconnect();
      stop?.();
    };
  }, [sound]);

  // "Play" cursor that follows the pointer while a mosaic tile is hovered
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (cursor.current) cursor.current.style.translate = `${e.clientX}px ${e.clientY}px`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    document.body.style.cursor = hovered ? "none" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  return (
    <section className="shero" aria-label="AAA Sportz showreel">
      <Mosaic kind="left" ids={leftIds} delay={0.3} onOpen={open} onHover={setHovered} />

      <div className="shero__center">
        <motion.div
          className="shero__video"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 1.2, ease }}
        >
          <div className="shero__hex">
            <video ref={main} poster={center.poster} muted loop playsInline autoPlay preload="auto">
              <source src={center.loopSmall} type="video/mp4" media={SMALL_SCREEN} />
              <source src={center.loop} type="video/mp4" />
            </video>
          </div>
          <button
            type="button"
            className={`shero__mute${sound ? " is-on" : ""}`}
            onClick={toggleSound}
            aria-pressed={sound}
            aria-label={sound ? "Mute showreel" : "Unmute showreel"}
          >
            {sound ? <SpeakerOn /> : <SpeakerOff />}
          </button>
        </motion.div>

        <motion.div
          className="shero__bottom"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease }}
        >
          <FitTitle
            wide={["The team behind India’s", "biggest sporting moments"]}
            stacked={["The team behind", "India’s biggest", "sporting moments"]}
          />
        </motion.div>
      </div>

      <Mosaic kind="right" ids={rightIds} delay={0.45} onOpen={open} onHover={setHovered} />

      <div ref={cursor} className={`cursor-dot${hovered ? " is-on" : ""}`} aria-hidden="true">
        Play
      </div>
    </section>
  );
}
