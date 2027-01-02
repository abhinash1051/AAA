import type { ReactNode } from "react";

const ICONS: Record<string, ReactNode> = {
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" stroke="none" />
    </g>
  ),
  LinkedIn: (
    <>
      <circle cx="4" cy="4" r="2.1" />
      <path d="M2 9h4v12H2zM16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    </>
  ),
  YouTube: (
    <path fillRule="evenodd" d="M5 4.5h14a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4zM9.8 8.3v7.4l6.2-3.7z" />
  ),
  Facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
};

/** Social logo for a known network; falls back to the written name. */
export function SocialIcon({ name }: { name: string }) {
  const icon = ICONS[name];
  if (!icon) return <>{name}</>;
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      {icon}
    </svg>
  );
}
