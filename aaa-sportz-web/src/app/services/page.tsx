import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { LoopVideo } from "@/components/LoopVideo";
import { CtaBand } from "@/components/CtaBand";
import { SERVICES, VIDEOS } from "@/data/site";

export const metadata: Metadata = { title: "Services", description: "Eleven sports event services under one crew — venue, safety, branding, entertainment, AV, fan engagement, hospitality, overlays, collaterals, transport and PR." };

export default function ServicesPage() {
  return (
    <>
      <PageHero crumb="Services" eyebrow="What we do" title="Eleven services. One delivery team." lead="Pick one discipline or hand us the whole property. Either way, it's one crew, one plan and one point of accountability." videoId="india-open-26" />
      <section className="section">
        <div className="container" style={{ display: "grid", gap: 22 }}>
          {SERVICES.map((s) => (
            <Reveal key={s.slug}>
              <article className="svc-card" id={s.slug}>
                <div className="svc-card__media">
                  <LoopVideo src={VIDEOS[s.video].loop} srcSmall={VIDEOS[s.video].loopSmall} poster={VIDEOS[s.video].poster} />
                </div>
                <div className="svc-card__body">
                  <div>
                    <span className="mono" style={{ color: "var(--red)" }}>Service {s.no}</span>
                    <h2 className="display d2" style={{ margin: "16px 0 18px" }}>{s.title}</h2>
                    <p className="lead" style={{ color: "var(--muted)", maxWidth: "40ch" }}>{s.body}</p>
                  </div>
                  <div className="tags">{s.tags.map((t) => <span key={t} className="pill">{t}</span>)}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
