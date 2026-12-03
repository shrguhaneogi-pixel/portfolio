import type { Study } from "../lib/evidence";

export const slothsort: Study = {
  slug: "slothsort",
  name: "SlothSort",
  format: "Local software",
  source: "sl-rev",
  opening: "approval",
  summary: { text: "A local file organizer separates a model’s suggestion from the decision to move a file.", evidence: "sl-readme" },
  diagram: {
    label: "From proposal to approved move", chapter: "Architecture",
    steps: ["Filename metadata", "Local classification", "Human review", "Validated file move"], evidence: "sl-readme",
  },
  chapters: {
    "Problem": {
      text: "A Downloads folder can mix several kinds of documents. SlothSort proposes destinations from filenames and extensions, leaving the contents on the machine.",
      evidence: "sl-readme",
    },
    "My contribution": {
      text: "I added the executor, connected it to the review interface and wrote tests for overwrite protection.",
      evidence: "sl-author",
    },
    "Architecture": {
      text: "Gemma runs through local Ollama. The Streamlit interface shows proposed moves and lets the user approve individual files.",
      evidence: "sl-readme",
    },
    "Design decision": {
      text: "Planning computes a destination without moving the file. If a name already exists, the planner tries a numbered suffix inside the selected root.",
      evidence: "sl-plan",
    },
    "Implementation challenge": {
      text: "The filesystem can change while a proposal is on screen. The executor checks paths again and skips an occupied destination.",
      evidence: "sl-exec",
    },
    "Trade-off": {
      text: "A filename gives the model less context than the document itself. An unrecognized category falls back to Other.",
      evidence: "sl-class",
    },
    "Tests": {
      text: "The pytest suite includes approved moves, existing destinations, symlink sources and symlinked destination directories.",
      evidence: "sl-tests",
    },
    "Limitations": {
      text: "The scanner considers only direct children of the selected folder. Running the classifier requires a local Ollama setup.",
      evidence: "sl-readme",
    },
  },
  related: "sl-article",
  setup: "sl-readme",
};
