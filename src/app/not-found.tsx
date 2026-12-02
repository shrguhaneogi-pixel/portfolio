import { Arrow, IndexIntro } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="paper-surface index-page"><div className="container">
      <IndexIntro number="404" section="Page not found" title="Page not found">
        This address doesn’t lead to a page in the portfolio.
      </IndexIntro>
      <div className="error-actions"><a className="action" href="/">Back to home<Arrow /></a><a className="text-link" href="/work/">Explore work<Arrow /></a></div>
    </div></div>
  );
}
