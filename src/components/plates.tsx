import { openingNotes, plates, type OpeningPlate, type PlateId } from "@/content/plates";
import { destination } from "@/lib/evidence";

export function PlateImage({ id, eager = false }: { id: PlateId; eager?: boolean }) {
  const image = plates[id];
  const source = "/plates/" + image.file;
  const size = id === "selector" ? "(max-width: 600px) 66vw, 370px" : "(max-width: 768px) 85vw, 620px";
  const fallback = (
    // The static export delivers these original SVGs and pre-sized WebPs directly.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={source} width={image.width} height={image.height} alt={image.alt}
      srcSet={"small" in image ? `/plates/${image.small} ${image.width / 2}w, ${source} ${image.width}w` : undefined}
      sizes={"small" in image ? size : undefined} loading={eager ? "eager" : "lazy"}
      fetchPriority={id === "ribbon" ? "high" : undefined} decoding="async" />
  );
  if (!("mobile" in image)) return fallback;
  return <picture>
    <source media="(max-width: 37.5rem)" srcSet={"/plates/" + image.mobile.file} width={image.mobile.width} height={image.mobile.height} />
    {fallback}
  </picture>;
}

export function RibbonPlate() {
  return (
    <figure className="ribbon-plate">
      <div className="ribbon-field"><PlateImage id="ribbon" eager /></div>
      <figcaption><span>Fig. 01</span> Half-twist ribbon</figcaption>
    </figure>
  );
}

export function ProjectPlate({ id, eager = false }: { id: OpeningPlate; eager?: boolean }) {
  const note = openingNotes[id];
  const evidence = destination(note.evidence, "Figure source");
  const revision = new URL(evidence.href).pathname.split("/")[4]!;
  return (
    <figure className={`project-plate plate-${id}`}>
      <div className="plate-field"><PlateImage id={id} eager={eager} /></div>
      <figcaption>
        <div><span className="plate-kind">{note.label}</span><span>{note.caption}</span></div>
        <a className="revision-link" href={evidence.href} aria-label={`${note.label} source at revision ${revision.slice(0, 7)}`}>{revision.slice(0, 7)}</a>
      </figcaption>
    </figure>
  );
}
