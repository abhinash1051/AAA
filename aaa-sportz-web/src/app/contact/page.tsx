import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal, SplitText } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { COMPANY } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Start a project with AAA Sportz — enquiries, partnerships and tenders." };

export default function ContactPage() {
  return (
    <>
      <PageHero crumb="Contact" eyebrow="Enquiries · Partnerships · Tenders" title="Let's build something extraordinary." lead="Tell us the property, the city and the date. We'll bring the venue, the build, the brand and the crew." videoId="pfc-isl-24" short />
      <section className="section">
        <div className="container split split--contact">
          <Reveal>
            <span className="eyebrow">Start a project</span>
            <h2 className="display d2" style={{ marginBottom: 34 }}>Send us the brief.</h2>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="info">
              <div className="info__row"><span className="mono">Phone</span><a className="d4 display" href={COMPANY.phoneHref}>{COMPANY.phone}</a></div>
              <div className="info__row"><span className="mono">Email</span><a className="d4 display" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div>
              <div className="info__row"><span className="mono">Office hours</span><span>{COMPANY.hours}<br />Event weeks: 24×7 crew shifts</span></div>
              <div className="info__row"><span className="mono">Certified</span><span>ISO 9001:2015 · ISO 14001:2015</span></div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section section--alt section--line">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Our offices</span>
              <SplitText className="display d1" text="Four cities. One crew network." />
            </div>
          </div>
          <div className="grid-4">
            {COMPANY.offices.map((o, i) => (
              <Reveal key={o.city} className="office" delay={i * 0.08}>
                <span className="mono" style={{ color: "var(--red)" }}>{o.kind}</span>
                <div>
                  <h3 className="display d2" style={{ marginBottom: 12 }}>{o.city}</h3>
                  <p className="body">{o.address}</p>
                  {i === 0 && (
                    <a className="link" style={{ marginTop: 16 }} target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`}>Open in maps →</a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
