import { notFound } from "next/navigation";
import { Fragment } from "react";
import { ExhibitionPlate } from "@/components/exhibition-plate";
import { FileReviewStudy } from "@/components/file-review-study";
import { FoldStudy } from "@/components/fold-study";
import { IntakeFigure, ProcessFigure } from "@/components/study-figures";
import { Arrow, IndexIntro, Outbound } from "@/components/ui";
import { projects } from "@/content/portfolio";
import { chapters, destination, type Chapter, type Study } from "@/lib/evidence";
import { pageMetadata } from "@/lib/site-metadata";
import "@/styles/instruments.css";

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

function chapterId(chapter: Chapter) {
  return chapter.toLowerCase().replaceAll(" ", "-");
}

function EvidenceIndex({ study }: { study: Study }) {
  const claims = [["Overview", study.summary] as const, ...chapters.map((name) => [name, study.chapters[name]] as const)];
  return (
    <section className="study-evidence" id="evidence">
      <h2>Evidence index</h2>
      <table>
        <caption className="sr-only">Source files and revisions for {study.name}</caption>
        <thead><tr><th scope="col">Claim</th><th scope="col">Evidence</th><th scope="col">Revision</th></tr></thead>
        <tbody>{claims.map(([name, claim]) => {
          const link = destination(claim.evidence, "Source");
          const path = new URL(link.href).pathname.split("/");
          const parts = path.slice(5);
          return <tr key={name}><th scope="row">{name}</th><td><a href={link.href}>{parts.length ?
            parts.map((part, i) => <Fragment key={i}>{i > 0 && <>/<wbr /></>}{part}</Fragment>) : "Contribution commit"}</a></td><td>{path[4]?.slice(0, 7)}</td></tr>;
        })}</tbody>
      </table>
      <div className="row-links">
        <Outbound link={destination(study.source, "Inspected revision")} />
        {study.related && <Outbound link={destination(study.related, "Related DEV article")} />}
      </div>
    </section>
  );
}

export default async function StudyPage(props: Params) {
  const study = await findStudy(props);
  const companion = projects.find((other) => other.slug !== study.slug);
  return (
    <article className={`paper-surface index-page study exhibition-study exhibit-${study.slug}`}><div className="container">
      <div className="study-opening editorial-grid">
        <div className="study-lead">
          <IndexIntro number="02" section={study.format} title={study.name}>{study.summary.text}</IndexIntro>
          <div className="row-links">
            {study.demo && <Outbound link={destination(study.demo, "Play Skardela")} />}
            {study.setup && <Outbound link={destination(study.setup, "Local setup instructions")} />}
            <a className="text-link" data-cursor="inspect" href={study.opening === "selector" ? "#fold-title" : "#review-title"}>{study.opening === "selector" ? "Geometry study" : "Approval simulation"}<Arrow /></a>
            <a className="text-link" href="#evidence">Evidence index<Arrow /></a>
          </div>
        </div>
        <ExhibitionPlate id={study.opening} eager />
      </div>
      {study.opening === "selector" ? <FoldStudy /> : <FileReviewStudy />}
      <div className="study-reading editorial-grid">
        <nav aria-label="In this case study" className="study-outline">
          <p className="meta">In this case study</p>
          <a href="#my-contribution">My contribution</a><a href="#architecture">Architecture</a>
          <a href="#tests">Tests</a><a href="#evidence">Evidence index</a>
        </nav>
        <div className="study-text">
          {chapters.map((chapter) => <section className="study-chapter" id={chapterId(chapter)} key={chapter}>
            <h2>{chapter}</h2>
            <p>{study.chapters[chapter].text}</p>
            <Outbound link={destination(study.chapters[chapter].evidence, "Evidence for " + chapter.toLowerCase())} />
            {chapter === study.diagram.chapter && <ProcessFigure study={study} />}
            {chapter === "My contribution" && study.opening === "approval" && <IntakeFigure />}
            {chapter === "Limitations" && study.opening === "selector" && <div><a className="text-link" href="/lab/">The historical cube study<Arrow /></a></div>}
          </section>)}
          <EvidenceIndex study={study} />
        </div>
      </div>
      <nav className="study-neighbours" aria-label="Project navigation">
        <a className="text-link" href="/work/">All work</a>
        {companion && <a className="adjacent-study" data-cursor="view project" href={`/work/${companion.slug}/`}><span className="meta">{companion.format}</span><strong>{companion.name}</strong><Arrow /></a>}
      </nav>
    </div></article>
  );
}
