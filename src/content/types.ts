import type { Publication } from "../lib/publication";

export interface ExternalLink {
  label: string;
  href: `https://${string}`;
}

export interface Education {
  qualification: string;
  institution: string;
  period: string;
}

export interface Metric {
  label: string;
  value: number;
  observedOn: string;
  source: ExternalLink;
}

export interface Profile {
  givenName: string;
  familyName: string;
  title: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  education: Education;
  profiles: readonly ExternalLink[];
  repositoryCount: Metric;
  resume: Publication<{ label: string; href: `/${string}.pdf` }>;
}

export type ProjectCategory = "featured" | "exploration" | "lab" | "open-source";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  status?: "prototype" | "in development" | "released" | "archived";
  format: string;
  summary: string;
  attribution?: string;
  metric?: Metric;
  source?: Publication<ExternalLink>;
  demo?: Publication<ExternalLink>;
}

export interface Article {
  title: string;
  date: string;
  link: ExternalLink;
}

export interface Contribution {
  title: string;
  role: string;
  source: ExternalLink;
}

export interface Capability {
  name: string;
  example: string;
}
