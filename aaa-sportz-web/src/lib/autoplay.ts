/**
 * Starts a muted inline video and keeps it running. Phones may refuse autoplay
 * (iOS Low Power Mode, data saver) or pause clips when the tab is hidden, so we
 * retry on the next touch and when the page becomes visible again.
 * Returns a cleanup function that stops retrying.
 */
export function keepPlaying(el: HTMLVideoElement): () => void {
  const play = () => {
    if (el.paused && !document.hidden) el.play().catch(() => {});
  };
  play();
  document.addEventListener("visibilitychange", play);
  window.addEventListener("touchend", play, { passive: true });
  return () => {
    document.removeEventListener("visibilitychange", play);
    window.removeEventListener("touchend", play);
  };
}

/** Phones and tablets: these get the light 360p/480p clips, and fewer of them at once. */
export const SMALL_SCREEN = "(max-width: 900px), (hover: none)";
