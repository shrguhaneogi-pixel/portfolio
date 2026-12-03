import { IdentityPlate } from "@/components/brand/mark";
import { Arrow, SectionLabel } from "@/components/ui";
import { articles, capabilities, cubeStudy, profile } from "@/content/portfolio";
import { displayDate } from "@/lib/date";
import { WorkIndex } from "@/components/work-index";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata("/");

export default function Home() {
  const count = profile.repositoryCount;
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
      <section className="home-work paper-surface"><div className="container">
        <SectionLabel number="02">Work</SectionLabel><h2>Selected work</h2><WorkIndex compact />
      </div></section>
      <section className="practice-band dark-surface"><div className="container index-row">
        <div><SectionLabel number="03">Practice</SectionLabel><h2>AI proposes.<br />Engineering verifies.</h2></div>
        <dl className="capabilities">{capabilities.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.example}</dd></div>)}</dl>
      </div></section>
      <div className="paper-surface"><div className="container dispatches">
        <section><SectionLabel number="04">Lab</SectionLabel><h2>{cubeStudy.title}</h2><p>{cubeStudy.state} · {displayDate(cubeStudy.date)}</p><a className="text-link" href="/lab/">Explore the experiment<Arrow /></a></section>
        <section><SectionLabel number="05">Writing</SectionLabel><h2>Featured writing</h2>
          {articles.slice(0, 2).map((article) => <p key={article.link.href}><a className="text-link" href={article.link.href}>{article.title}</a></p>)}
          <a className="text-link" href="/writing/">Writing index<Arrow /></a>
        </section>
      </div></div>
    </>
  );
}
