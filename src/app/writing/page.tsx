import type { Metadata } from "next";
import { Arrow, IndexIntro, Outbound } from "@/components/ui";
import { articles } from "@/content/portfolio";
import { displayDate } from "@/lib/date";

export const metadata: Metadata = { title: "Writing" };

export default function Writing() {
  return (
    <div className="paper-surface index-page"><div className="container">
      <IndexIntro number="05" section="Writing" title="Technical writing" />
      <ul className="writing-list">{articles.map((article) => (
        <li key={article.link.href}>
          <a href={article.link.href} target="_blank" rel="noopener noreferrer">
            <time className="meta" dateTime={article.date}>{displayDate(article.date)}</time>
            <h2>{article.title}</h2><Arrow diagonal />
          </a>
        </li>
      ))}</ul>
      <div className="archive-link"><Outbound link={{ label: "All articles on DEV", href: "https://dev.to/crimsoncodie09" }} /></div>
    </div></div>
  );
}
