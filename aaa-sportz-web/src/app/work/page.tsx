import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { WorkGrid } from "@/components/WorkGrid";
import { Reveal, SplitText } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ARCHIVE } from "@/data/site";

export const metadata: Metadata = { title: "Work", description: "Films and case studies from AAA Sportz projects — marathons, badminton, basketball, hockey, football, golf and more." };

export default function WorkPage() {
  return (
    <>
      <PageHero crumb="Work" eyebrow="Selected projects" title="Properties we helped bring to life." lead="Hover a project to preview the film. Open it for the full story." videoId="showreel" short />
      <section className="section">
        <div className="container"><WorkGrid /></div>
      </section>
      <section className="section section--alt section--line">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Archive</span>
              <SplitText className="display d1" text="More properties we've delivered." />
            </div>
          </div>
          <div className="archive">
            {ARCHIVE.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.03} className="archive__row">
                <span className="archive__t">{a.title}</span>
                <span className="archive__n">{a.note}</span>
                <span className="mono archive__y">{a.year}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
