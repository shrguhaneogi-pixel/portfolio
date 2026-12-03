import type { Study } from "../lib/evidence";

export const skardela: Study = {
  slug: "skardela",
  name: "Skardela",
  format: "Interactive web",
  source: "sk-rev",
  opening: "selector",
  demo: "sk-live",
  summary: { text: "A daily puzzle collection picks a repeatable set for the visitor’s local calendar day.", evidence: "sk-daily" },
  diagram: {
    label: "Daily puzzle selection", chapter: "Design decision",
    steps: ["Local date", "Day index", "Daily puzzles"], evidence: "sk-daily",
  },
  chapters: {
    "Problem": {
      text: "Choose a puzzle for each difficulty from a pool that changes as puzzles are added.",
      evidence: "sk-daily",
    },
    "My contribution": {
      text: "I added the historical cube interface, including its renderer, rotation state and spring code.",
      evidence: "sk-author",
    },
    "Architecture": {
      text: "The current six-face CSS selector stores the active puzzle type and rotates the faces with CSS. Pointer input and face selection share the same rotation state.",
      evidence: "sk-selector",
    },
    "Design decision": {
      text: "Sorting puzzle IDs before indexing by day gives the same selection for a given date and pool, regardless of the input order.",
      evidence: "sk-daily",
    },
    "Implementation challenge": {
      text: "A drag can end between faces or lose pointer capture. The interaction tests cover snapping back to a face in both cases.",
      evidence: "sk-tests",
    },
    "Trade-off": {
      text: "The calendar follows the visitor’s local date. Two people on opposite sides of midnight can therefore get different daily selections.",
      evidence: "sk-daily",
    },
    "Tests": {
      text: "Vitest cases exercise pointer drag, arrow-key focus, Home and End, and the link to the first unsolved level.",
      evidence: "sk-tests",
    },
    "Limitations": {
      text: "The November 5 WebGL2 experiment supports raycast picking and spring-driven quarter turns. That revision is the reference for the interactive Rubik’s Cube.",
      evidence: "sk-old",
    },
  },
};
