import { Arrow } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="dark-surface index-page error-page"><div className="container editorial-grid">
      <p className="error-code" aria-hidden="true">404</p>
      <div className="error-copy"><h1>Page not found</h1><p>This address doesn’t lead to a page in the portfolio.</p>
        <div className="error-actions"><a className="action" href="/">Back to home<Arrow /></a><a className="text-link" href="/work/">Explore work<Arrow /></a></div>
      </div>
    </div></div>
  );
}
