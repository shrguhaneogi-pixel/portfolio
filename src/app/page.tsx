import { IdentityPlate } from "@/components/brand/mark";
import { Arrow, SectionLabel } from "@/components/ui";
import { profile, projects } from "@/content/portfolio";
import { displayDate } from "@/lib/date";
import { publicValue } from "@/lib/publication";

export default function Home() {
  const count = profile.repositoryCount;
  const selected = projects.find((project) => project.slug === "skardela");
  const demo = publicValue(selected?.demo);

  return (
    <>
      <section className="hero dark-surface" aria-labelledby="profile-name">
        <div className="container">
          <div className="hero-grid editorial-grid">
            <div className="hero-copy">
              <SectionLabel number="01">Profile</SectionLabel>
              <h1 id="profile-name"><span>{profile.givenName}</span>{" "}<span>{profile.familyName}</span></h1>
              <p className="hero-title">{profile.title}</p>
              <p className="hero-tagline">{profile.tagline}</p>
              <a className="action" href="/work/">Explore work<Arrow /></a>
            </div>
            <IdentityPlate />
          </div>
          <div className="profile-strip">
            <div className="fact"><span className="meta">Based in</span><p>{profile.location}</p></div>
            <div className="fact"><span className="meta"><i className="status-dot" aria-hidden="true" />Availability</span><p>{profile.availability}</p></div>
            <a className="repo-fact" href={count.source.href} target="_blank" rel="noopener noreferrer">
              <span className="repo-number">{count.value}</span>
              <span><strong>{count.label}</strong><small>GitHub · <time dateTime={count.observedOn}>{displayDate(count.observedOn)}</time></small></span>
              <Arrow diagonal />
            </a>
          </div>
        </div>
      </section>
      {selected && (
        <section className="home-work paper-surface" aria-labelledby="selected-work">
          <div className="container">
            <div className="spread-heading">
              <div><SectionLabel number="02">Work</SectionLabel><h2 id="selected-work">Selected work</h2></div>
              <a className="text-link" href="/work/">Work index<Arrow /></a>
            </div>
            <div className="work-preview">
              <div><span className="meta">{selected.format}</span><h3>{selected.name}</h3></div>
              <p>{selected.summary}</p>
              {demo && <a className="text-link" href={demo.href} target="_blank" rel="noopener noreferrer">{demo.label}<Arrow diagonal /></a>}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
