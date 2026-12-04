import { ComputationalCore } from "@/components/core/computational-core";
import { PlateImage } from "@/components/plates";
import { Arrow, SectionLabel } from "@/components/ui";
import { WorkIndex } from "@/components/work-index";
import { articles, cubeStudy, profile } from "@/content/portfolio";
import { displayDate } from "@/lib/date";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata("/");

export default function Home() {
  const count = profile.repositoryCount;
  return (
    <>
      <section className="hero atelier-hero dark-surface" aria-labelledby="profile-name">
        <div className="container hero-grid editorial-grid">
          <div className="cover-rail">
            <SectionLabel number="01">Profile</SectionLabel>
            <span>Experimental Interface / Edition 01</span>
            <span>{profile.location}</span>
          </div>
          <div className="hero-copy">
            <h1 id="profile-name">
              <span className="signature-line"><span>{profile.givenName}</span></span>{" "}
              <span className="signature-line"><span>{profile.familyName}</span></span>
            </h1>
            <div className="hero-intro">
              <p className="hero-title">{profile.title}</p>
              <p className="hero-tagline">{profile.tagline}</p>
              <a className="action" href="/work/" data-cursor="view" data-magnet>Explore work<Arrow /></a>
            </div>
          </div>
          <ComputationalCore />
        </div>
        <div className="record-strip"><div className="container record-inner">
          <p className="availability"><i className="status-dot" aria-hidden="true" />{profile.availability}</p>
          <a href="/writing/">Technical writing <Arrow /></a>
          <a className="record-count" href={count.source.href}>{count.value} {count.label.toLowerCase()} <span>· <time dateTime={count.observedOn}>{displayDate(count.observedOn)}</time></span><Arrow diagonal /></a>
        </div></div>
      </section>

      <section className="home-work paper-surface"><div className="container">
        <div className="spread-heading"><div><SectionLabel number="02">Work</SectionLabel><h2>Selected work</h2></div><a className="text-link" href="/work/">Work index<Arrow /></a></div>
        <WorkIndex compact />
      </div></section>

      <section className="practice-band dark-surface"><div className="container editorial-grid practice-grid">
        <div className="practice-title"><SectionLabel number="03">Engineering practice</SectionLabel>
          <h2><span>AI proposes.</span> <span>Engineering verifies.</span> <em>Design makes it usable.</em></h2>
        </div>
        <div className="practice-example">
          <p className="meta">Inside SlothSort</p>
          <ol className="decision-sequence"><li>Classify a filename locally</li><li>Ask for approval</li><li>Check the path before moving</li></ol>
          <a className="text-link" href="/work/slothsort/">How the file move works<Arrow /></a>
        </div>
      </div></section>

      <section className="lab-feature dark-surface"><div className="container editorial-grid">
        <div className="lab-copy"><SectionLabel number="04">Lab</SectionLabel>
          <p className="meta historical-date">{cubeStudy.state} · <time dateTime={cubeStudy.date}>{displayDate(cubeStudy.date)}</time></p>
          <h2>{cubeStudy.title}</h2>
          <a className="text-link" href="/lab/">Explore the experiment<Arrow /></a>
        </div>
        <figure className="lab-figure"><PlateImage id="turn" /><figcaption>Layer rotation · historical diagram</figcaption></figure>
      </div></section>

      <section className="journal-home paper-surface"><div className="container editorial-grid journal-grid">
        <div><SectionLabel number="05">Writing</SectionLabel><h2>Featured writing</h2>
          <a className="text-link" href="/writing/">Writing index<Arrow /></a></div>
        <ul className="journal-entries">{articles.slice(0, 2).map((article) => <li key={article.link.href}>
          <a href={article.link.href}><time className="meta" dateTime={article.date}>{displayDate(article.date)}</time><h3>{article.title}</h3><Arrow diagonal /></a>
        </li>)}</ul>
      </div></section>
    </>
  );
}
