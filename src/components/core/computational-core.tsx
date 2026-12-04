import { CoreSurface } from "./core-surface";
import interfacePrint from "./interface.webp";
import compactPrint from "./interface-compact.webp";

const disciplines = [
  { id: "interface", label: "Interface", form: "Aperture", detail: "Choose a puzzle face", destination: "/work/skardela/", project: "Skardela" },
  { id: "intelligence", label: "Intelligence", form: "Branch", detail: "Propose a file category", destination: "/work/slothsort/", project: "SlothSort" },
  { id: "privacy", label: "Privacy", form: "Enclosure", detail: "Classify filenames locally", destination: "/work/slothsort/", project: "SlothSort" },
  { id: "reliability", label: "Reliability", form: "Register", detail: "Repeat a seeded daily puzzle", destination: "/work/skardela/", project: "Skardela" },
] as const;

export function ComputationalCore() {
  return (
    <figure className="computational-core" aria-labelledby="core-title">
      <link rel="preload" as="image" href={compactPrint.src} media="(max-width: 37.5rem)" fetchPriority="high" />
      <link rel="preload" as="image" href={interfacePrint.src} media="(width > 37.5rem)" fetchPriority="high" />
      <figcaption className="core-heading">
        <span id="core-title">Computational Core</span>
        <span className="core-readout" aria-hidden="true">{disciplines.map((item, index) =>
          <span key={item.id} data-pose={item.id}>{`0${index + 1} / ${item.form}`}</span>)}</span>
      </figcaption>
      <div className="core-stage">
        <div className="core-poster" role="img" aria-label="A cutaway sculpture built from layers of machined metal. Its geometry changes with the selected discipline.">
          <picture>
            <source media="(max-width: 37.5rem)" srcSet={compactPrint.src} />
            {/* The static export serves the two finished sizes directly. */}
            <img src={interfacePrint.src} width={interfacePrint.width} height={interfacePrint.height} alt="" fetchPriority="high" />
          </picture>
        </div>
        <CoreSurface />
        <div className="core-turn">
          <button type="button" data-turn="-1" aria-label="Turn sculpture left">←</button>
          <span aria-hidden="true">Turn</span>
          <button type="button" data-turn="1" aria-label="Turn sculpture right">→</button>
        </div>
      </div>
      <fieldset className="core-selector">
        <legend className="core-legend">Select a discipline to reshape the sculpture</legend>
        {disciplines.map((item, index) => (
          <label key={item.id}>
            <input type="radio" name="core-discipline" value={item.id} defaultChecked={index === 0} />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>
      <div className="core-related">
        {disciplines.map(item => <span key={item.id} data-pose={item.id}>
          <span>{item.detail}</span><a href={item.destination}>{item.project} <span aria-hidden="true">↗</span></a>
        </span>)}
      </div>
    </figure>
  );
}
