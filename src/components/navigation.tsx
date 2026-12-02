"use client";

import { usePathname } from "next/navigation";
import { useRef, type KeyboardEvent } from "react";
import { navigation } from "@/content/navigation";
import { Arrow } from "./ui";

type ResumeLink = { label: string; href: string };

export function Navigation({ resume }: { resume?: ResumeLink }) {
  const path = usePathname();
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function close() {
    if (disclosure.current) disclosure.current.open = false;
  }

  function handleKey(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape" && disclosure.current?.open) {
      event.preventDefault();
      close();
      trigger.current?.focus();
    }
  }

  function items(mobile: boolean) {
    return (
      <ul className="nav-items">
        {navigation.map(({ href, label }) => (
          <li key={href}>
            <a href={href} aria-current={path.replace(/\/$/, "") === href.slice(0, -1) ? "page" : path.startsWith(href) ? "location" : undefined} onClick={mobile ? close : undefined}>{label}</a>
          </li>
        ))}
        {resume && <li><a href={resume.href} onClick={mobile ? close : undefined}>{resume.label}</a></li>}
        <li><a className="contact-link" href="#contact" onClick={mobile ? close : undefined}>Contact<Arrow diagonal /></a></li>
      </ul>
    );
  }

  return (
    <nav aria-label="Primary" className="primary-nav">
      <div className="desktop-nav">{items(false)}</div>
      <details ref={disclosure} className="mobile-nav" onKeyDown={handleKey} onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}>
        <summary ref={trigger}>Menu<span className="menu-glyph" aria-hidden="true" /></summary>
        {items(true)}
      </details>
    </nav>
  );
}
