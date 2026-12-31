import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Reveal, SplitText } from "@/components/Reveal";
import { VideoTile } from "@/components/VideoTile";
import { ServicesList } from "@/components/ServicesList";
import { Counter } from "@/components/Counter";
import { Accordion } from "@/components/Accordion";
import { CtaBand } from "@/components/CtaBand";
import { CLIENTS, JOURNEY, SPORTS, STATS } from "@/data/site";

const WHY = [
  { title: "In-house fabrication & build", body: "Around 4,500 sq.ft. of workshop space in New Delhi and Kolkata means we control quality, cost and timelines. Overlays, signage, branding and set builds are fabricated to spec and shipped to venue on schedule." },
  { title: "Pan-India delivery footprint", body: "Offices in New Delhi, Noida, Kolkata and Patna, with crews deployed across 50+ cities. Multi-venue, multi-state, simultaneous-weekend delivery is standard operating procedure." },
  { title: "ISO-certified process discipline", body: "ISO 9001:2015 and ISO 14001:2015 certified — documented quality and environmental systems, checklists, sign-offs and accountability on every build." },
  { title: "Proven with the biggest properties", body: "IPL Fan Parks, Khelo India, Tata Mumbai Marathon, India Open, BWF World Championships, ISL, FIBA and stadium-scale live music — delivered to league, federation and broadcast standards." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <Marquee items={SPORTS} duration={36} />

      {/* ---------- intro ---------- */}
      <section className="section">
        <div className="container split" style={{ alignItems: "end" }}>
          <div>
            <span className="eyebrow">Who we are</span>
            <SplitText className="statement" text="Full-service sports event delivery, engineered end to end." />
          </div>
          <Reveal delay={0.15}>
            <p className="lead">
              Established in 2009, AAA Sportz builds, brands and runs sporting properties for leagues, federations,
              franchises and brands — from a single arena to fifty cities in one season.
            </p>
            <p className="body" style={{ marginTop: 18 }}>
              Offices in New Delhi, Noida, Kolkata and Patna and in-house workshops in Delhi and Kolkata give us the
              infrastructure to deliver seamless experiences at any scale.
            </p>
            <div className="btn-row" style={{ marginTop: 30 }}>
              <Link className="link" href="/about">More about AAA Sportz →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- films bento ---------- */}
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">On the ground</span>
              <SplitText className="display d2" text="Recent films from the field." />
            </div>
            <Link className="link" href="/work">All projects →</Link>
          </div>
          <div className="bento">
            <Reveal className="b-a"><VideoTile id="mumbai-marathon-26" autoplay label="Marathon" /></Reveal>
            <Reveal className="b-b" delay={0.08} style={{ display: "grid" }}><VideoTile id="india-open-26" className="shape-arch" autoplay /></Reveal>
            <Reveal className="b-c" delay={0.1}><VideoTile id="basketball-24" className="shape-circle" showText={false} /></Reveal>
            <Reveal className="b-d" delay={0.16}><VideoTile id="pgti-golf-25" /></Reveal>
            <Reveal className="b-e" delay={0.22}><VideoTile id="hockey-24" className="shape-hex" showText={false} /></Reveal>
          </div>
        </div>
      </section>

      {/* ---------- stats ---------- */}
      <section className="section section--tight">
        <div className="container">
          <div className="stats">
            {STATS.map((s, i) => (
              <Reveal key={s.label} className="stat" delay={i * 0.08}>
                <div className="stat__num"><Counter value={s.value} />{s.suffix && <small>{s.suffix}</small>}</div>
                <div className="stat__lbl">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- services ---------- */}
      <section className="section section--alt section--line">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">What we do</span>
              <SplitText className="display d1" text="Eleven services. One crew." />
            </div>
            <Link className="link" href="/services">Explore services →</Link>
          </div>
          <ServicesList />
        </div>
      </section>

      {/* ---------- why ---------- */}
      <section className="section">
        <div className="container split">
          <div style={{ position: "sticky", top: 120 }}>
            <span className="eyebrow">Why AAA Sportz</span>
            <SplitText className="display d1" text="Every event, delivered right." />
            <Reveal delay={0.2}>
              <p className="body measure" style={{ marginTop: 24 }}>Four reasons properties keep coming back, season after season.</p>
              <div className="btn-row" style={{ marginTop: 30 }}>
                <Link className="btn btn--ghost" href="/contact"><span>Talk to us</span><span className="arw">→</span></Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}><Accordion items={WHY} /></Reveal>
        </div>
      </section>

      {/* ---------- clients ---------- */}
      <section className="section--tight">
        <div className="container" style={{ marginBottom: 30 }}>
          <span className="eyebrow">Clients & partners</span>
        </div>
        <Marquee items={CLIENTS} light duration={60} />
        <Marquee items={[...CLIENTS].reverse()} reverse duration={70} />
      </section>

      {/* ---------- journey ---------- */}
      <section className="section">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Since 2009</span>
              <SplitText className="display d1" text="17 years in sport." />
            </div>
            <Link className="link" href="/journey">Full timeline →</Link>
          </div>
          <Reveal>
            <div className="rail">
              {JOURNEY.map((j) => (
                <div key={j.year} className="rail__item">
                  <div className="rail__y">{j.year}</div>
                  <div className="rail__t">{j.title}</div>
                  <ul>{j.items.slice(0, 3).map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
