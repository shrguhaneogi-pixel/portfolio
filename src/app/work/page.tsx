import { WorkIndex } from "@/components/work-index";
import { pageMetadata } from "@/lib/site-metadata";
import { IndexIntro } from "@/components/ui";
export const metadata = pageMetadata("/work/", "Work");

export default function Work() {
  return (
    <div className="paper-surface index-page"><div className="container">
      <IndexIntro number="02" section="Work" title="Selected work" />
      <WorkIndex />
    </div></div>
  );
}
