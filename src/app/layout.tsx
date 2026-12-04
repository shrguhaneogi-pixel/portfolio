import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContextCursor } from "@/components/context-cursor";
import { SiteFooter, SiteHeader } from "@/components/shell";
import "@/styles/global.css";

export const metadata: Metadata = {
  title: { default: "Shreyas Guha Neogi — Engineering Atelier", template: "%s · Shreyas Guha Neogi" },
  description: "Software, interactive web and technical writing by Shreyas Guha Neogi in Kolkata, India.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="font" type="font/woff2" href="/fonts/space-grotesk-latin-wght-normal.woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <ContextCursor />
      </body>
    </html>
  );
}
