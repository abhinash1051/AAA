import Link from "next/link";
import { LoopVideo } from "./LoopVideo";
import { SplitText } from "./Reveal";
import { COMPANY, video } from "@/data/site";

export function CtaBand({ title = "Have a sporting property to build?", videoId = "profile" }: { title?: string; videoId?: string }) {
  const v = video(videoId);
  return (
    <section className="cta">
      <div className="cta__video"><LoopVideo src={v.loop} srcSmall={v.loopSmall} poster={v.poster} /></div>
      <div className="container">
        <span className="eyebrow">Start a project</span>
        <SplitText className="display d1" text={title} />
        <p className="lead" style={{ maxWidth: "46ch", color: "var(--muted)" }}>
          Tell us the property, the city and the date. We&rsquo;ll bring the venue, the build, the brand and the crew.
        </p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link className="btn" href="/contact"><span>Let&rsquo;s talk</span><span className="arw">→</span></Link>
          <a className="btn btn--ghost" href={COMPANY.phoneHref}><span>{COMPANY.phone}</span></a>
        </div>
      </div>
    </section>
  );
}
