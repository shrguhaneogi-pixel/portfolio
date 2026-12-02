import { publishedValues, type Publication } from "../lib/publication";
import type { Article, Capability, Contribution, Profile, Project } from "./types";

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
    { label: "GitHub", href: "https://github.com/shrguhaneogi-pixel" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shreyasgn" },
    { label: "DEV", href: "https://dev.to/crimsoncodie09" },
  ],
  repositoryCount: {
    label: "Public repositories",
    value: 28,
    observedOn: "2026-12-02",
    source: { label: "GitHub", href: "https://github.com/shrguhaneogi-pixel?tab=repositories" },
  },
  resume: { status: "withheld" },
};

export const navigation = [
  { label: "Work", href: "/work/" },
  { label: "About", href: "/about/" },
  { label: "Lab", href: "/lab/" },
  { label: "Writing", href: "/writing/" },
] as const;

const projectEntries: readonly Publication<Project>[] = [
  {
    status: "published",
    value: {
      slug: "skardela",
      name: "Skardela",
      category: "featured",
      format: "Interactive web",
      summary: "A daily puzzle collection with a six-face CSS selector you can drag or navigate by keyboard.",
      source: { status: "published", value: { label: "Source", href: "https://github.com/shrguhaneogi-pixel/skardela" } },
      demo: { status: "published", value: { label: "Open Skardela", href: "https://skardelame.netlify.app/" } },
    },
  },
  {
    status: "published",
    value: {
      slug: "slothsort",
      name: "SlothSort",
      category: "featured",
      format: "Local software",
      summary: "A local file organizer that classifies filenames with Gemma and waits for approval before moving files.",
      attribution: "Implemented the safe execution layer and overwrite checks.",
      source: { status: "published", value: { label: "Source and local setup", href: "https://github.com/shrguhaneogi-pixel/SlothSort" } },
    },
  },
];

export const projects = publishedValues(projectEntries);

export const cubeStudy = {
  date: "2026-11-05",
  title: "Rubik’s Cube interaction study",
  summary: "An earlier Skardela revision used raycast picking and spring-based quarter turns to manipulate a 54-facelet WebGL2 cube.",
  source: {
    label: "Inspect the revision",
    href: "https://github.com/shrguhaneogi-pixel/skardela/tree/6830659ead18080d84eefb66a0c70bd3d21318fa/src/shared/rubiks-3d",
  },
} as const;

export const articles: readonly Article[] = [
  {
    title: "Ánimas — Mourning the Dead",
    date: "2026-11-01",
    link: { label: "Read on DEV", href: "https://dev.to/crimsoncodie09/animas-mourning-the-dead-1hmn" },
  },
  {
    title: "SlothSort — Messy files to calm folders",
    date: "2026-10-26",
    link: { label: "Read on DEV", href: "https://dev.to/crimsoncodie09/slothsort-messy-files-to-calm-folders-3ei9" },
  },
  {
    title: "ScopeShield — A scope creep detector for freelancers",
    date: "2026-10-19",
    link: { label: "Read on DEV", href: "https://dev.to/crimsoncodie09/scopeshield-the-open-source-scope-creep-detector-for-freelancers-32l6" },
  },
];

export const capabilities: readonly Capability[] = [
  { name: "Applied AI", example: "Filename classification with local inference." },
  { name: "Interactive web", example: "Puzzle controls that respond to pointer and keyboard input." },
  { name: "Reliable software", example: "Explicit approval and validation before a file is moved." },
];

export const contributions: readonly Contribution[] = [];
