import { PlateImage } from "@/components/plates";
import { HarmonicPlotter, Switchboard } from "@/components/lab-instruments";
import { destination } from "@/lib/evidence";
import { pageMetadata } from "@/lib/site-metadata";
import { IndexIntro, Outbound } from "@/components/ui";
import { cubeStudy } from "@/content/portfolio";
import { displayDate } from "@/lib/date";
import "@/styles/instruments.css";

export const metadata = pageMetadata("/lab/", "Lab");

export default function Lab() {
  return (
    <div className="dark-surface index-page lab-page"><div className="container">
      <IndexIntro number="04" section="Lab" title="Engineering studies" />
      <div className="lab-bench">
        <nav className="lab-instrument-index" aria-label="Lab instruments">
          <a href="#plotter-title"><span aria-hidden="true">01</span> Harmonic plotter</a>
          <a href="#circuit-title"><span aria-hidden="true">02</span> Switchyard</a>
        </nav>
        <HarmonicPlotter />
        <Switchboard />
      </div>
      <article className="lab-specimen editorial-grid">
        <div className="specimen-text">
          <p className="meta">{cubeStudy.state} · <time dateTime={cubeStudy.date}>{displayDate(cubeStudy.date)}</time></p>
          <h2>{cubeStudy.title}</h2><p>{cubeStudy.summary}</p><p>{cubeStudy.role.text}</p>
          <div className="row-links"><Outbound link={destination(cubeStudy.role.evidence, "Contribution commit")} /><Outbound link={cubeStudy.source} /></div>
        </div>
        <figure className="specimen-figure">
          <PlateImage id="turn" eager />
          <figcaption>Layer rotation · historical WebGL2 experiment <a className="revision-link" href={cubeStudy.source.href}>6830659</a></figcaption>
        </figure>
      </article>
    </div></div>
  );
}
