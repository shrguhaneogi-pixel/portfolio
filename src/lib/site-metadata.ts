import type { Metadata } from "next";

export const productionOrigin = "https://shreyasgn.vercel.app";

export function pageMetadata(path: string, title?: string): Metadata {
  const url = new URL(path, productionOrigin).href;
  return {
    ...(title ? { title } : {}),
    alternates: { canonical: url },
    openGraph: { url },
  };
}
