import { projects } from "@/content/portfolio";
import { destination } from "@/lib/evidence";
import { ExhibitionPlate } from "./exhibition-plate";
import { Arrow, Outbound } from "./ui";

export function WorkIndex({ compact = false }: { compact?: boolean }) {
  const Title = compact ? "h3" : "h2";
  return (
    <ul className="work-list exhibition-index">
      {projects.map((study, index) => (
        <li className={`work-spread editorial-grid exhibit-${study.slug}`} key={study.slug}>
          <div className="work-description">
            <p className="meta work-type">{study.format}</p>
            <Title style={{ viewTransitionName: study.slug + "-title" }}>{study.name}</Title>
            <p>{study.summary.text}</p>
            {!compact && <p className="role-note">{study.chapters["My contribution"].text}</p>}
            <a className="study-link" data-cursor="view project" href={`/work/${study.slug}/`}>Read {study.name}<Arrow /></a>
            {!compact && <div className="row-links">
              {study.demo && <Outbound link={destination(study.demo, "Play Skardela")} />}
              {study.setup && <Outbound link={destination(study.setup, "Local setup")} />}
              <Outbound link={destination(study.chapters["My contribution"].evidence, "Contribution commit")} />
            </div>}
          </div>
          <ExhibitionPlate id={study.opening} eager={!compact && index === 0} index />
        </li>
      ))}
    </ul>
  );
}
