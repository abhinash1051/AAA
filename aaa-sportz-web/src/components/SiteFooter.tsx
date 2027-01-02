import Link from "next/link";
import Image from "next/image";
import { COMPANY, NAV, SERVICES } from "@/data/site";
import { SocialIcon } from "./SocialIcon";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Image src="/brand/new1.png" alt="AAA Sportz" width={600} height={200} style={{ height: 56, width: "auto" }} />
            <p className="body" style={{ marginTop: 22, maxWidth: "38ch" }}>
              Since 2009, India&rsquo;s biggest sporting properties have trusted AAA Sportz to build, brand and run their
              events — venue, overlays, branding, operations, fan engagement and hospitality.
            </p>
            <div className="btn-row" style={{ marginTop: 26 }}>
              {COMPANY.socials.map((s) => (
                <a key={s.label} className="social" href={s.href} aria-label={s.label}>
                  <SocialIcon name={s.label} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="footer__h">Navigate</h4>
            <div className="footer__list">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="footer__h">What we do</h4>
            <div className="footer__list">
              {SERVICES.slice(0, 6).map((s) => (
                <Link key={s.slug} href={`/services#${s.slug}`}>
                  {s.title}
                </Link>
              ))}
              <Link href="/services">All services →</Link>
            </div>
          </div>
          <div>
            <h4 className="footer__h">Get in touch</h4>
            <div className="footer__list">
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              <span>{COMPANY.offices[0].address}</span>
              <span>{COMPANY.hours}</span>
            </div>
          </div>
        </div>
        <div className="footer__logo" aria-hidden="true">
          <Image src="/brand/new1.png" alt="" width={600} height={200} />
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} AAA Sportz · {COMPANY.legal}</span>
          <span>ISO 9001:2015 &amp; ISO 14001:2015 certified</span>
        </div>
      </div>
    </footer>
  );
}
