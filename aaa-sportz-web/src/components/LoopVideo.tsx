"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster?: string;
  className?: string;
  /** play only while hovered (otherwise plays while on screen) */
  hoverOnly?: boolean;
  hovered?: boolean;
  onPlaying?: (playing: boolean) => void;
};

/**
 * Muted looping clip that only downloads + plays while it is on screen,
 * so pages with many videos stay light.
 */
export function LoopVideo({ src, poster, className, hoverOnly, hovered, onPlaying }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlay = inView && (!hoverOnly || hovered);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (shouldPlay) {
      if (!loaded) {
        el.src = src;
        setLoaded(true);
      }
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [shouldPlay, loaded, src]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => onPlaying?.(true)}
      onPause={() => onPlaying?.(false)}
    />
  );
}
