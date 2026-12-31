"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getLenis } from "./SmoothScroll";
import { VIDEOS, type Video } from "@/data/site";

type Ctx = { open: (id: string) => void; close: () => void };
const LightboxCtx = createContext<Ctx>({ open: () => {}, close: () => {} });
export const useLightbox = () => useContext(LightboxCtx);

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Video | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((id: string) => {
    const v = VIDEOS[id];
    if (!v) return;
    lastFocus.current = document.activeElement as HTMLElement;
    setCurrent(v);
  }, []);
  const close = useCallback(() => setCurrent(null), []);

  useEffect(() => {
    if (!current) {
      getLenis()?.start();
      document.documentElement.style.overflow = "";
      lastFocus.current?.focus?.();
      return;
    }
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, close]);

  return (
    <LightboxCtx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              className="lightbox__frame"
              initial={{ scale: 0.94, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <button className="lightbox__close" onClick={close} aria-label="Close video" autoFocus>
                <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.6"><path d="M2 2l12 12M14 2L2 14" /></svg>
              </button>
              <video
                ref={videoRef}
                key={current.id}
                className="lightbox__video"
                src={current.full}
                poster={current.poster}
                controls
                autoPlay
                playsInline
              />
              <div className="lightbox__bar">
                <div>
                  <div className="mono" style={{ color: "var(--red)" }}>{current.sport} · {current.year}</div>
                  <div className="display d4" style={{ marginTop: 6 }}>{current.title}</div>
                </div>
                <span className="mono hide-sm">Esc to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxCtx.Provider>
  );
}
