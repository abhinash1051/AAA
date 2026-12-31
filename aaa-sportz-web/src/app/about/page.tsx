import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal, SplitText } from "@/components/Reveal";
import { VideoTile } from "@/components/VideoTile";
import { Accordion } from "@/components/Accordion";
import { Marquee } from "@/components/Marquee";
import { CtaBand } from "@/components/CtaBand";
import { COMPANY, SPORTS } from "@/data/site";

export const metadata: Metadata = { title: "About", description: "Since 2009, AAA Sportz has grown from event management into full sports infrastructure delivery across India." };

const EXPERIENCE = [
  { title: "Cricket & franchise properties", body: "TATA IPL Fan Parks (2015–2026) across 50 cities in 23 states, IPL Lucknow Super Giants home season and Legends League Cricket." },
  { title: "Mass-participation running", body: "Tata Mumbai Marathon (2024, 2026), Delhi Marathon, Vedanta Delhi Marathon 2022, Airtel Delhi Half Marathon 2020, Tata Steel Kolkata Marathon 2022 and TCS Bangalore Marathon 2023." },
  { title: "Multi-sport national games", body: "Khelo India University Games — Guwahati 2020 and Madhya Pradesh 2022; Khelo India Youth Games — Guwahati 2024." },
  { title: "League & federation sport", body: "ISL, LaLiga, Hockey India League, Premier Badminton League, Pro Kabaddi League, FIBA Qualifiers, India Open, BWF World Championships, PGTI golf and the Sepaktakraw World Cup." },
  { title: "Stadium-scale live music", body: "Travis Scott and Post Malone Live in India (2025) — bringing sports-venue discipline to global headline concerts." },
];

const VERTICALS = [
  { no: "01", t: "Sports", d: "Venue, overlays, branding, operations and fan engagement for leagues, federations and franchises." },
  { no: "02", t: "MICE", d: "Meetings, incentives, conferences and exhibitions — staged with the same production discipline." },
  { no: "03", t: "Interiors", d: "Premium fit-outs, lounges and hospitality spaces built in our own workshops." },
  { no: "04", t: "Outdoor", d: "Large-format branding, city dressing and route gantries across Indian cities." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About" eyebrow={`Since ${COMPANY.since} · 17 years in sport`} title="A sports company built on delivery, not decks." lead="We are the crew behind the build, the brand and the buzz — on the ground, on schedule, on standard." videoId="profile" />

      <section className="section">
        <div className="container split" style={{ alignItems: "end" }}>
          <div>
            <span className="eyebrow">Company overview</span>
            <SplitText className="statement" text="From event management to full sports infrastructure." />
          </div>
          <Reveal delay={0.15}>
            <p className="lead">Established in 2009, AAA Sportz offers comprehensive solutions tailored to the diverse needs of leagues, federations, brands and governments.</p>
            <p className="body" style={{ marginTop: 18 }}>With 17 years of experience, offices in New Delhi, Noida, Kolkata and Patna and around 4,500 sq.ft. of in-house workshops, we are a single accountable partner from site recce to final teardown.</p>
            <div className="kpis" style={{ marginTop: 36 }}>
              <div className="kpi"><b>2009</b><span>Established</span></div>
              <div className="kpi"><b>4</b><span>Offices</span></div>
              <div className="kpi"><b>ISO</b><span>9001 · 14001</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="container grid-3" style={{ alignItems: "center" }}>
          <Reveal><VideoTile id="pfc-bts-24" className="r-3x4 shape-arch" title="Behind the scenes" label="Crew" /></Reveal>
          <Reveal delay={0.1}><VideoTile id="sepaktakraw-25" className="r-3x4" title="Arena overlays" label="Build" /></Reveal>
          <Reveal delay={0.2}><VideoTile id="bhaichung-10-25" className="r-3x4 shape-arch" title="Fan experience" label="Engage" /></Reveal>
        </div>
      </section>

      <Marquee items={SPORTS} light />

      <section className="section">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Our purpose</span>
              <SplitText className="display d1" text="Vision & mission." />
            </div>
          </div>
          <div className="grid-2">
            <Reveal className="office" style={{ minHeight: 320 }}>
              <span className="mono" style={{ color: "var(--red)" }}>01 · Vision</span>
              <div>
                <h3 className="display d3" style={{ maxWidth: "20ch", marginBottom: 16 }}>To set the standard for sports experience delivery in India.</h3>
                <p className="body">A future where every league, federation and city can stage a world-class sporting event — because the infrastructure, craft and discipline already exist here at home.</p>
              </div>
            </Reveal>
            <Reveal className="office" style={{ minHeight: 320 }} delay={0.1}>
              <span className="mono" style={{ color: "var(--red)" }}>02 · Mission</span>
              <div>
                <h3 className="display d3" style={{ maxWidth: "20ch", marginBottom: 16 }}>Build, brand and run every event to one standard.</h3>
                <p className="body">In-house fabrication, pan-India operations and ISO-certified process — so clients get one accountable partner from recce to teardown.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt section--line">
        <div className="container split">
          <div style={{ position: "sticky", top: 120 }}>
            <span className="eyebrow">Our experience</span>
            <SplitText className="display d1" text="Seventeen seasons of firsts." />
            <Reveal delay={0.2}>
              <div className="btn-row" style={{ marginTop: 30 }}>
                <Link className="btn btn--ghost" href="/journey"><span>See the timeline</span><span className="arw">→</span></Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}><Accordion items={EXPERIENCE} /></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Our expertise</span>
              <SplitText className="display d1" text="Four verticals. One operating system." />
            </div>
          </div>
          <div className="grid-4">
            {VERTICALS.map((v, i) => (
              <Reveal key={v.t} className="office" delay={i * 0.08}>
                <span className="mono" style={{ color: "var(--red)" }}>Vertical {v.no}</span>
                <div>
                  <h3 className="display d3" style={{ marginBottom: 12 }}>{v.t}</h3>
                  <p className="body">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let's build something extraordinary." videoId="india-open-25" />
    </>
  );
}
