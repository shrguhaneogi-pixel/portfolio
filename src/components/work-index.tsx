import { projects } from "@/content/portfolio";
import { destination } from "@/lib/evidence";
import { Arrow, Outbound } from "./ui";

export function WorkIndex({ compact = false }: { compact?: boolean }) {
  const Title = compact ? "h3" : "h2";
  return <ul className="work-list">{projects.map((study) => <li className="index-row" key={study.slug}>
    <div><p className="meta">{study.format}</p><Title>{study.name}</Title></div>
    <div><p>{study.summary.text}</p>
      {!compact && <p className="role-note">{study.chapters["My contribution"].text}</p>}
      <div className="row-links"><a className="text-link" href={`/work/${study.slug}/`}>Read {study.name}<Arrow /></a>
        {!compact && study.demo && <Outbound link={destination(study.demo, "Play Skardela")} />}
        {!compact && study.setup && <Outbound link={destination(study.setup, "Local setup")} />}
        {!compact && <Outbound link={destination(study.chapters["My contribution"].evidence, "Contribution commit")} />}
      </div></div>
  </li>)}</ul>;
}
