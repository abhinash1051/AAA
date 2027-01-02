"use client";

import { useEffect, useRef, useState } from "react";
import { SMALL_SCREEN, keepPlaying } from "@/lib/autoplay";

type Props = {
  src: string;
  /** lighter encode used on phones and small tablets */
  srcSmall?: string;
  poster?: string;
  className?: string;
  /** play only while hovered (otherwise plays while on screen). Touch screens have no hover, so there it plays on screen. */
  hoverOnly?: boolean;
  hovered?: boolean;
  /** on small screens show the poster only, to limit how many clips a phone decodes at once */
  stillOnSmall?: boolean;
};

/**
 * Muted looping clip that only downloads + plays while it is on screen,
 * so pages with many videos stay light.
 */
export function LoopVideo({ src, srcSmall, poster, className, hoverOnly, hovered, stillOnSmall }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [touch, setTouch] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setTouch(window.matchMedia("(hover: none)").matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlay = inView && (!hoverOnly || hovered || touch);

  useEffect(() => {
    const el = ref.current;
    if (!el || !shouldPlay) return;
    const small = window.matchMedia(SMALL_SCREEN).matches;
    if (small && stillOnSmall) return;
    if (!el.getAttribute("src")) el.src = small && srcSmall ? srcSmall : src;
    const stop = keepPlaying(el);
    return () => {
      stop();
      el.pause();
    };
  }, [shouldPlay, src, srcSmall, stillOnSmall]);

  return (
    <video
      ref={ref}
      className={className}
      data-playing={playing || undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
  );
}
