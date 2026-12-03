import { pageMetadata } from "@/lib/site-metadata";
import { IndexIntro } from "@/components/ui";
import { capabilities, profile } from "@/content/portfolio";

export const metadata = pageMetadata("/about/", "About");

export default function About() {
  return (
    <div className="paper-surface index-page"><div className="container">
      <IndexIntro number="03" section="About" title="About Shreyas">
        I’m a B.Tech student in Kolkata, building interactive web projects and software that keeps people in control of AI-assisted decisions.
      </IndexIntro>
      <section className="index-row">
        <h2>Education</h2><div><p>{profile.education.qualification} · {profile.education.period}</p><p>{profile.education.institution}</p></div>
      </section>
      <section className="index-row">
        <h2>Areas of practice</h2>
        <dl className="capabilities">{capabilities.map((capability) => (
          <div key={capability.name}><dt>{capability.name}</dt><dd>{capability.example}</dd></div>
        ))}</dl>
      </section>
    </div></div>
  );
}
