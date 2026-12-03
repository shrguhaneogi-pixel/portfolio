import { pageMetadata } from "@/lib/site-metadata";
import { Arrow, IndexIntro } from "@/components/ui";
import { capabilities, profile } from "@/content/portfolio";

export const metadata = pageMetadata("/about/", "About");

export default function About() {
  return (
    <div className="paper-surface index-page about-page"><div className="container">
      <div className="bio-opening editorial-grid">
        <IndexIntro number="03" section="About" title="About Shreyas">
          I’m a B.Tech student in Kolkata, building interactive web projects and software that keeps people in control of AI-assisted decisions.
        </IndexIntro>
        <section className="education-note">
          <h2 className="meta">Education</h2><p className="education-period">{profile.education.period}</p>
          <p className="education-course">{profile.education.qualification}</p><p>{profile.education.institution}</p>
        </section>
      </div>
      <section className="practice-index editorial-grid">
        <div><h2>Areas of practice</h2><a className="text-link" href="/work/">View selected work<Arrow /></a></div>
        <dl className="capabilities">{capabilities.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.example}</dd></div>)}</dl>
      </section>
    </div></div>
  );
}
