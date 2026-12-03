import type { Study } from "@/lib/evidence";
import { destination } from "@/lib/evidence";
import { PlateImage } from "./plates";
import { Outbound } from "./ui";

export function ProcessFigure({ study }: { study: Study }) {
  return (
    <figure className="process-figure">
      <ol aria-label={study.name + " process"}>{study.diagram.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <figcaption>{study.diagram.label} <Outbound link={destination(study.diagram.evidence, "Diagram source")} /></figcaption>
    </figure>
  );
}

export function IntakeFigure() {
  return (
    <figure className="intake-figure">
      <div><PlateImage id="intake" /></div>
      <figcaption><span><b className="plate-kind">Product capture</b> Before scanning the synthetic sample-files folder. The move action is disabled.</span>
        <Outbound link={destination("sl-rev", "Source · cc2596a")} /></figcaption>
    </figure>
  );
}
