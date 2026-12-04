import type { Capability, Contribution, Profile } from "./types";
import { destination, eligibleArticle, eligibleExperiment, releaseStudies } from "../lib/evidence";
import bylines from "./bylines.json";
import { skardela } from "./skardela";
import { slothsort } from "./slothsort";

export const profile: Profile = {
  givenName: "Shreyas",
  familyName: "Guha Neogi",
  title: "Software Developer & Creative Technologist",
  tagline: "Built with curiosity. Engineered with intent.",
  location: "Kolkata, India",
  availability: "Available for Internships and Collaboration",
  email: "shrguhaneogi@gmail.com",
  education: {
    qualification: "B.Tech in CSE",
    institution: "Netaji Subhash Engineering College",
    period: "2025–2029",
  },
  profiles: [
    destination("gh", "GitHub"),
    destination("li", "LinkedIn", true),
    destination("dev", "DEV"),
  ],
  repositoryCount: {
    label: "Public repositories",
    value: 27,
    observedOn: "2026-12-04",
    source: destination("repos", "GitHub"),
  },
  resume: { status: "withheld" },
};

export { navigation } from "./navigation";

export const projects = releaseStudies([
  { status: "published", value: skardela },
  { status: "published", value: slothsort },
]);

export const cubeStudy = eligibleExperiment({
  date: "2026-11-05",
  title: "Rubik’s Cube interaction study",
  state: "Historical experiment",
  summary: "Rotate a layer by a quarter turn. The historical WebGL2 renderer uses raycast picking to select the face and a spring to settle its rotation.",
  role: skardela.chapters["My contribution"],
  sourceId: "sk-old",
  source: destination("sk-old", "Inspect the November revision"),
});

export const articles = bylines.map(eligibleArticle);

export const capabilities: readonly Capability[] = [
  { name: "Applied AI", example: "Filename classification with local inference." },
  { name: "Interactive web", example: "Puzzle controls that respond to pointer and keyboard input." },
  { name: "Reliable software", example: "Explicit approval and validation before a file is moved." },
];

export const contributions: readonly Contribution[] = [];
