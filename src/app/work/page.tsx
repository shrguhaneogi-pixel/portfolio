import { WorkIndex } from "@/components/work-index";
import type { Metadata } from "next";
import { IndexIntro } from "@/components/ui";
export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return (
    <div className="paper-surface index-page"><div className="container">
      <IndexIntro number="02" section="Work" title="Selected work" />
      <WorkIndex />
    </div></div>
  );
}
