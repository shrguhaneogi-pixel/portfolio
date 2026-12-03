import { destination } from "@/lib/evidence";
import { pageMetadata } from "@/lib/site-metadata";
import { IndexIntro, Outbound } from "@/components/ui";
import { cubeStudy } from "@/content/portfolio";
import { displayDate } from "@/lib/date";

export const metadata = pageMetadata("/lab/", "Lab");

export default function Lab() {
  return (
    <div className="paper-surface index-page"><div className="container">
      <IndexIntro number="04" section="Lab" title="Engineering studies" />
      <article className="index-row">
        <div><p className="meta">{cubeStudy.state} · <time dateTime={cubeStudy.date}>{displayDate(cubeStudy.date)}</time></p><h2>{cubeStudy.title}</h2></div>
        <div><p>{cubeStudy.summary}</p><p>{cubeStudy.role.text}</p><div className="row-links"><Outbound link={destination(cubeStudy.role.evidence, "Contribution commit")} /><Outbound link={cubeStudy.source} /></div></div>
      </article>
    </div></div>
  );
}
