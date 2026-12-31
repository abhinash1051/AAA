import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { JOURNEY } from "@/data/site";

export const metadata: Metadata = { title: "Journey", description: "AAA Sportz milestones from 2009 to 2026." };

export default function JourneyPage() {
  return (
    <>
      <PageHero crumb="Journey" eyebrow="2009 — 2026" title="17 years of journey in sport." lead="From our first sports property to world championship venues — the milestones that shaped us." videoId="delhi-marathon-24" short />
      <section className="section">
        <div className="container tl">
          {JOURNEY.map((j) => (
            <div key={j.year} className="tl__row">
              <div className="tl__year">{j.year}</div>
              <Reveal>
                <span className="mono" style={{ color: "var(--red)" }}>{j.title}</span>
                <ul className="tl__items" style={{ marginTop: 18 }}>
                  {j.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Be part of the next chapter." />
    </>
  );
}
