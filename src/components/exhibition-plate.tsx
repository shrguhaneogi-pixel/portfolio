import { openingNotes, type OpeningPlate } from "@/content/plates";
import { destination } from "@/lib/evidence";
import { PlateImage } from "./plates";

/* Original registration drawings. The screenshot and its caption stay separate from the drawing. */
function Registration({ puzzle }: { puzzle: boolean }) {
  return (
    <svg className="exhibit-registration" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {puzzle ? (
        <g fill="none" stroke="currentColor">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${-310 + i * 24} 445l337-197 337 197-337 197z M${490 + i * 24} -6l212-123 212 123-212 123z`} />
          ))}
          <path d="M64 225H735 M400 20V430" strokeDasharray="2 9" />
          <path d="M50 85V50h35m630 0h35v35M50 370v30h35m630 0h35v-30" strokeWidth="2" />
        </g>
      ) : (
        <g fill="none" stroke="currentColor">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M-10 ${65 + i * 12}h${85 + i * 4}l58 -40h440l85 60h160 M-10 ${332 + i * 10}h${300 - i * 5}l60-34h125l75 55h280`} />
          ))}
          <path d="M28 28h44m-22-13v26m678 381h44m-22-13v26" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

export function ExhibitionPlate({ id, eager = false, index = false }: { id: OpeningPlate; eager?: boolean; index?: boolean }) {
  const puzzle = id === "selector";
  const intake = !puzzle && index;
  const note = intake
    ? { label: "Product capture", caption: "SlothSort’s intake screen before scanning the synthetic sample folder.", evidence: "sl-rev" }
    : openingNotes[id];
  const evidence = destination(note.evidence, "Figure source");
  const sha = new URL(evidence.href).pathname.split("/")[4]!.slice(0, 7);
  return (
    <figure className={`project-plate exhibit-plate plate-${id}${intake ? " exhibit-intake" : ""}`}>
      <div className="plate-field">
        <Registration puzzle={puzzle} />
        <div className="plate-media"><PlateImage id={intake ? "intake" : id} eager={eager} /></div>
      </div>
      <figcaption>
        <div><span className="plate-kind">{note.label}</span><span>{note.caption}</span></div>
        <a className="revision-link" href={evidence.href} aria-label={`${note.label} source at revision ${sha}`}>{sha}</a>
      </figcaption>
    </figure>
  );
}
