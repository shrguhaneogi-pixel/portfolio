import { profile } from "@/content/portfolio";
import { publicValue } from "@/lib/publication";
import { BrandMark } from "./brand/mark";
import { Navigation } from "./navigation";
import { Arrow, Outbound } from "./ui";

export function SiteHeader() {
  return (
    <header className="site-header"><div className="container header-inner">
      <a href="/" className="brand"><BrandMark /><span className="brand-name">Engineering Atelier</span><span className="sr-only"> — Home</span></a>
      <Navigation resume={publicValue(profile.resume)} />
    </div></header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer dark-surface" id="contact" tabIndex={-1}>
      <div className="container footer-inner">
        <h2 className="footer-label">Contact</h2>
        <a className="footer-email" href={`mailto:${profile.email}`} data-magnet>{profile.email}<Arrow diagonal /></a>
        <div className="footer-base">
          <p>{profile.givenName} {profile.familyName}<span> / </span>{profile.location}</p>
          <nav aria-label="Social profiles"><ul className="footer-links">
            {profile.profiles.map((link) => <li key={link.label}><Outbound link={link} /></li>)}
          </ul></nav>
        </div>
      </div>
    </footer>
  );
}
