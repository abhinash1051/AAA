"use client";

import { useState } from "react";
import { useLightbox } from "./Lightbox";
import { LoopVideo } from "./LoopVideo";
import { video as getVideo } from "@/data/site";

type Props = {
  id: string;
  className?: string;
  title?: string;
  label?: string;
  /** autoplay while visible instead of only on hover */
  autoplay?: boolean;
  showText?: boolean;
  sizes?: string;
};

const PlayIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 1.5v13l11-6.5z" />
  </svg>
);

/** "Hockey · India vs Germany" → "Hockey -" with the rest on the next line */
function TileTitle({ text }: { text: string }) {
  const [head, ...rest] = text.split(" · ");
  if (!rest.length) return <>{text}</>;
  return <>{head} -<br />{rest.join(" · ")}</>;
}

export function VideoTile({ id, className = "", title, label, autoplay, showText = true }: Props) {
  const v = getVideo(id);
  const { open } = useLightbox();
  const [hover, setHover] = useState(false);

  return (
    <button
      type="button"
      className={`vtile ${className}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onClick={() => open(id)}
      aria-label={`Play film: ${title ?? v.title}`}
    >
      <div className="vtile__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={v.poster} alt="" loading="lazy" decoding="async" />
        <LoopVideo src={v.loop} srcSmall={v.loopSmall} hoverOnly={!autoplay} hovered={hover} />
      </div>
      <span className="vtile__play"><PlayIcon /></span>
      {showText && (
        <div className="vtile__body">
          <div className="vtile__meta">
            <span className="mono" style={{ color: "var(--red)" }}>{label ?? v.sport}</span>
            <span className="mono vtile__year">{v.year}</span>
          </div>
          <div className="vtile__title"><TileTitle text={title ?? v.title} /></div>
        </div>
      )}
    </button>
  );
}
