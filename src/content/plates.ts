import type { EvidenceId } from "../lib/evidence";

interface Plate {
  file: string;
  width: number;
  height: number;
  alt: string;
  small?: string;
  mobile?: { file: string; width: number; height: number };
}

export const plates = {
  ribbon: {
    file: "half-twist.svg", width: 530, height: 370,
    alt: "Parallel lime contours follow a folded ribbon through one half-turn.",
  },
  selector: {
    file: "skardela-selector.webp", small: "skardela-selector-small.webp", width: 768, height: 796,
    alt: "Skardela’s CSS selector with Latics facing forward, its Play link and six puzzle choices below.",
  },
  approval: {
    file: "approval-assembly.svg", width: 580, height: 350,
    alt: "Exploded drawing of a file above a review gate and an open destination folder.",
  },
  intake: {
    file: "slothsort-before-scan.webp", small: "slothsort-before-scan-small.webp", width: 1408, height: 972,
    mobile: { file: "slothsort-before-scan-mobile.webp", width: 716, height: 1122 },
    alt: "SlothSort before scanning the synthetic sample-files folder. Nothing is ready for review and Execute Move is disabled.",
  },
  turn: {
    file: "quarter-turn.svg", width: 370, height: 238,
    alt: "Diagram of the historical cube with its upper layer picked out and an arc indicating a quarter turn.",
  },
} satisfies Record<string, Plate>;

export type PlateId = keyof typeof plates;
export type OpeningPlate = "selector" | "approval";

export const openingNotes = {
  selector: { label: "Product capture", caption: "Latics selected on the six-face CSS puzzle selector.", evidence: "sk-selector" },
  approval: { label: "Architecture illustration", caption: "An approval gate separates a proposed destination from a file move.", evidence: "sl-readme" },
} satisfies Record<OpeningPlate, { label: string; caption: string; evidence: EvidenceId }>;
