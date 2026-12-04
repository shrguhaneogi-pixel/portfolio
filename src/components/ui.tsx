import type { ReactNode } from "react";
import type { ExternalLink } from "@/content/types";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={diagonal ? "M3.5 12.5l9-9m-8 0h8v8" : "M2 8h11m-5-5 5 5-5 5"} />
    </svg>
  );
}

export function Outbound({ link }: { link: ExternalLink }) {
  return <a className="text-link" href={link.href} target="_blank" rel="noopener noreferrer" data-cursor="external">{link.label}<Arrow diagonal /></a>;
}

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <p className="section-label"><span>{number}</span><i aria-hidden="true">/</i>{children}</p>;
}

export function IndexIntro({ number, section, title, children }: { number: string; section: string; title: string; children?: ReactNode }) {
  return (
    <header className="index-intro">
      <SectionLabel number={number}>{section}</SectionLabel>
      <h1>{title}</h1>
      {children && <p className="intro-copy">{children}</p>}
    </header>
  );
}
