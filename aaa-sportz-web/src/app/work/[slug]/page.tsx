import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal, SplitText } from "@/components/Reveal";
import { VideoTile } from "@/components/VideoTile";
import { LoopVideo } from "@/components/LoopVideo";
import { PROJECTS, VIDEOS, projectBySlug } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  return { title: `${p.title} ${p.year}`, description: p.summary, openGraph: { images: [VIDEOS[p.videos[0]].poster] } };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const v = VIDEOS[p.videos[0]];

  return (
    <>
      <section className="phero">
        <div className="phero__media"><LoopVideo src={v.loop} srcSmall={v.loopSmall} poster={v.poster} /></div>
        <div className="container">
          <div className="crumbs"><Link href="/">Home</Link><span>/</span><Link href="/work">Work</Link><span>/</span><span>{p.sport}</span></div>
          <span className="eyebrow">{p.sport} · {p.year}</span>
          <SplitText as="h1" className="display d1 phero__title" text={p.title} />
          <Reveal delay={0.2}><p className="lead" style={{ maxWidth: "46ch", color: "var(--muted)" }}>{p.summary}</p></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">The brief</span>
            <p className="lead">{p.intro}</p>
            <div className="kpis" style={{ marginTop: 40 }}>
              {p.kpis.map(([b, s]) => <div className="kpi" key={s}><b>{b}</b><span>{s}</span></div>)}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Scope of work</span>
            <ul className="scope" style={{ borderTop: "1px solid var(--line)" }}>
              {p.scope.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, "0")}</span>{s}</li>)}
            </ul>
            <div className="info__row" style={{ borderBottom: 0 }}>
              <span className="mono">Client</span>
              <span>{p.client}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <span className="eyebrow">{p.videos.length > 1 ? "The films" : "The film"}</span>
          <div className={p.videos.length > 1 ? "grid-2" : ""}>
            {p.videos.map((id, i) => (
              <Reveal key={id} delay={i * 0.1}>
                <VideoTile id={id} className="r-16x9" autoplay />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="next-proj">
        <div className="container">
          <span className="mono">Next project</span>
          <div className="display d1" style={{ marginTop: 16, transition: "color .3s" }}>{next.title} →</div>
        </div>
      </Link>
    </>
  );
}
