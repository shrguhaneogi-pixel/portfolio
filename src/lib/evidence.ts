import destinations from "../content/destinations.json";
import type { ExternalLink } from "../content/types";
import { openingNotes, type OpeningPlate } from "../content/plates";
import { publishedValues, type Publication } from "./publication";

export type EvidenceId = keyof typeof destinations;

export function destination(id: string, label: string, allowOwnerContact = false): ExternalLink {
  if (!Object.hasOwn(destinations, id)) throw new Error("Missing evidence: " + id);
  const entry = destinations[id as EvidenceId];
  const address = new URL(entry.href);
  const verified = entry.status === "verified" && entry.http === 200;
  const contact = allowOwnerContact && id === "li" && entry.status === "owner-contact" && entry.http === 999;
  if ((!verified && !contact) || address.protocol !== "https:" || address.username || address.password ||
      !/^\d{4}-\d{2}-\d{2}$/.test(entry.checkedOn) || !label.trim()) throw new Error("Invalid destination: " + id);
  return { href: entry.href as ExternalLink["href"], label };
}

export const chapters = ["Problem", "My contribution", "Architecture", "Design decision", "Implementation challenge", "Trade-off", "Tests", "Limitations"] as const;
export type Chapter = typeof chapters[number];
export type Claim = { text: string; evidence: EvidenceId };
export interface Study {
  slug: string;
  name: string;
  format: string;
  source: EvidenceId;
  opening: OpeningPlate;
  summary: Claim;
  diagram: { label: string; chapter: Chapter; steps: [string, string, string, ...string[]]; evidence: EvidenceId };
  chapters: Record<Chapter, Claim>;
  related?: EvidenceId;
  setup?: EvidenceId;
  demo?: EvidenceId;
}

export function releaseStudies(entries: readonly Publication<Study>[]) {
  const studies = publishedValues(entries);
  for (const study of studies) {
    const revision = destination(study.source, study.name).href;
    if (!/\/tree\/[0-9a-f]{40}$/.test(revision)) throw new Error("Missing inspected revision");
    for (const claim of [study.summary, ...chapters.map((name) => study.chapters[name])]) {
      if (!claim?.text.trim()) throw new Error("Missing claim in " + study.name);
      const href = destination(claim.evidence, claim.text).href;
      if (!/\/(tree|blob|commit)\/[0-9a-f]{40}\b/.test(href)) throw new Error("Unpinned claim evidence");
    }
    destination(study.diagram.evidence, "Diagram source");
    const plate = destination(openingNotes[study.opening].evidence, "Opening figure");
    if (!plate.href.startsWith(revision.replace("/tree/", "/blob/") + "/")) {
      throw new Error("Opening figure must match the inspected project revision");
    }
    for (const id of [study.related, study.setup, study.demo]) if (id) destination(id, "Read more");
  }
  return studies;
}

export function eligibleArticle(row: { title: string; author: string; date: string; link: string }) {
  const link = destination(row.link, "Read on DEV");
  if (row.author !== "Shreyas Guha Neogi" || !row.title.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(row.date) ||
      !link.href.startsWith("https://dev.to/crimsoncodie09/")) throw new Error("Writing evidence incomplete");
  return { ...row, link };
}

export function eligibleExperiment<T extends { role: Claim; state: string; sourceId: EvidenceId }>(entry: T) {
  const credit = destination(entry.role.evidence, entry.role.text);
  const revision = destination(entry.sourceId, entry.state);
  if (!/\/commit\/[0-9a-f]{40}$/.test(credit.href) || !/\/(blob|tree)\/[0-9a-f]{40}\b/.test(revision.href)) {
    throw new Error("Lab requires an attributable commit and pinned source");
  }
  return entry;
}
