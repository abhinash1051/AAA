import Link from "next/link";
import { LoopVideo } from "./LoopVideo";
import { SplitText, Reveal } from "./Reveal";
import { video } from "@/data/site";

export function PageHero({ crumb, eyebrow, title, lead, videoId, short }: { crumb: string; eyebrow: string; title: string; lead?: string; videoId: string; short?: boolean }) {
  const v = video(videoId);
  return (
    <section className={`phero${short ? " phero--short" : ""}`}>
      <div className="phero__media">
        <LoopVideo src={v.loop} srcSmall={v.loopSmall} poster={v.poster} />
      </div>
      <div className="container">
        <div className="crumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>{crumb}</span>
        </div>
        <span className="eyebrow">{eyebrow}</span>
        <SplitText as="h1" className="display d1 phero__title" text={title} />
        {lead && (
          <Reveal delay={0.25}>
            <p className="lead" style={{ maxWidth: "48ch", color: "var(--muted)" }}>{lead}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
