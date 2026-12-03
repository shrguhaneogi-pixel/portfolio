import { pageMetadata } from "@/lib/site-metadata";
import { Arrow, IndexIntro, Outbound } from "@/components/ui";
import { destination } from "@/lib/evidence";
import { articles } from "@/content/portfolio";
import { displayDate } from "@/lib/date";

export const metadata = pageMetadata("/writing/", "Writing");

export default function Writing() {
  return (
    <div className="paper-surface index-page writing-page"><div className="container">
      <div className="journal-masthead">
        <IndexIntro number="05" section="Writing" title="Technical writing" />
        <p>By {articles[0]?.author}<br /><span className="meta">Published on DEV</span></p>
      </div>
      <ul className="writing-list">{articles.map((article) => (
        <li key={article.link.href}><a href={article.link.href} target="_blank" rel="noopener noreferrer">
          <time className="meta" dateTime={article.date}>{displayDate(article.date)}</time>
          <h2>{article.title}</h2><Arrow diagonal />
        </a></li>
      ))}</ul>
      <div className="archive-link"><Outbound link={destination("dev", "All articles on DEV")} /></div>
    </div></div>
  );
}
