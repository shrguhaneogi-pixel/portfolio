import type { Metadata } from "next";
import { IndexIntro, Outbound } from "@/components/ui";
import { projects } from "@/content/portfolio";
import { publicValue } from "@/lib/publication";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <div className="paper-surface index-page"><div className="container">
      <IndexIntro number="02" section="Work" title="Selected work" />
      <ul className="work-list">
        {projects.map((project) => {
          const source = publicValue(project.source);
          const demo = publicValue(project.demo);
          return (
            <li key={project.slug} className="index-row">
              <div><p className="meta">{project.format}</p><h2>{project.name}</h2></div>
              <div><p>{project.summary}</p><div className="row-links">
                {demo && <Outbound link={demo} />}
                {source && <Outbound link={source} />}
              </div></div>
            </li>
          );
        })}
      </ul>
    </div></div>
  );
}
