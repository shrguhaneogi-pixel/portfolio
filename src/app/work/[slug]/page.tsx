import { notFound } from "next/navigation";
import { IndexIntro, Outbound } from "@/components/ui";
import { projects } from "@/content/portfolio";
import { chapters, destination } from "@/lib/evidence";
import { pageMetadata } from "@/lib/site-metadata";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findStudy({ params }: Params) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Params) {
  const study = await findStudy(props);
  return pageMetadata(`/work/${study.slug}/`, study.name + " · Work");
}

export default async function StudyPage(props: Params) {
  const study = await findStudy(props);
  const diagram = study.diagram;
  return (
    <article className="paper-surface index-page study"><div className="container">
      <IndexIntro number="02" section={study.format} title={study.name}>{study.summary.text}</IndexIntro>
      <figure className="flow-plate dark-surface">
        <div className="flow-steps" role="img" aria-label={diagram.steps.join(" then ")}>
          {diagram.steps.map((step, index) => <div key={step}><span className="meta">0{index + 1}</span><strong>{step}</strong></div>)}
        </div>
        <figcaption>Architecture diagram · {study.name}<Outbound link={destination(diagram.evidence, "Diagram source")} /></figcaption>
      </figure>
      {chapters.map((chapter) => <section key={chapter} className="index-row">
        <h2>{chapter}</h2><div><p>{study.chapters[chapter].text}</p>
        <Outbound link={destination(study.chapters[chapter].evidence, "Evidence for " + chapter.toLowerCase())} /></div>
      </section>)}
      <section className="study-evidence"><h2>Evidence index</h2>
        <table><caption className="sr-only">Source files and revisions for the case study</caption>
          <thead><tr><th>Claim</th><th>Evidence</th><th>Revision</th></tr></thead>
          <tbody>{[["Overview", study.summary] as const, ...chapters.map((name) => [name, study.chapters[name]] as const)].map(([name, claim]) => {
            const link = destination(claim.evidence, "Source");
            const path = new URL(link.href).pathname.split("/");
            const file = path.slice(5).join("/") || "Contribution commit";
            return <tr key={name}><th scope="row">{name}</th><td><a href={link.href}>{file}</a></td><td>{path[4]?.slice(0, 7)}</td></tr>;
          })}</tbody>
        </table>
        <div className="row-links"><Outbound link={destination(study.source, "Inspected revision")} />
          {study.demo && <Outbound link={destination(study.demo, "Play Skardela")} />}
          {study.setup && <Outbound link={destination(study.setup, "Local setup instructions")} />}
          {study.related && <Outbound link={destination(study.related, "Related DEV article")} />}
          <a className="text-link" href="/work/">All work</a></div>
      </section>
    </div></article>
  );
}
