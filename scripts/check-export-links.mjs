import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import destinations from "../src/content/destinations.json" with { type: "json" };

const allowed = new Set(Object.values(destinations)
  .filter((entry) => entry.http === 200 && entry.status === "verified" ||
    entry === destinations.li && entry.status === "owner-contact" && entry.http === 999)
  .map((entry) => entry.href));

for (const file of await readdir("out", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = await readFile(join("out", file), "utf8");
  for (const [, raw] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const href = raw.replaceAll("&amp;", "&");
    if (href === "mailto:shrguhaneogi@gmail.com" || href.startsWith("#") || /^\/(?!\/)/.test(href)) continue;
    if (!allowed.has(href)) throw new Error(`Unverified link in ${file}: ${href}`);
  }
}
console.log("Public links in exported HTML match the verified catalog.");
