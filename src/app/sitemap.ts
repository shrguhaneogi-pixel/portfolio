import type { MetadataRoute } from "next";
import { navigation, projects } from "@/content/portfolio";
import { productionOrigin } from "@/lib/site-metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...navigation.map(({ href }) => href),
    ...projects.map(({ slug }) => `/work/${slug}/`),
  ];
  return paths.map((path) => ({ url: new URL(path, productionOrigin).href }));
}
