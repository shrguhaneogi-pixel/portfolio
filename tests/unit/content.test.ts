import { destination, eligibleArticle, eligibleExperiment, releaseStudies } from "../../src/lib/evidence";
import { skardela } from "../../src/content/skardela";
import { describe, expect, it } from "vitest";
import { articles, contributions, cubeStudy, navigation, profile, projects } from "../../src/content/portfolio";
import { publicValue, publishedValues } from "../../src/lib/publication";
import { displayDate } from "../../src/lib/date";
import { plates } from "../../src/content/plates";
import { existsSync } from "node:fs";
import { join } from "node:path";

describe("the approved public catalog", () => {
  it("exposes published records and omits absent or withheld ones", () => {
    expect(publishedValues([{ status: "withheld" }, { status: "published", value: "work" }])).toEqual(["work"]);
    expect(publicValue(undefined)).toBeUndefined();
    expect(publicValue(profile.resume)).toBeUndefined();
    expect(contributions).toEqual([]);
  });

  it("limits the project index to approved work and keeps historical evidence separate", () => {
    expect(projects.map((p) => p.slug)).toEqual(["skardela", "slothsort"]);
    expect(releaseStudies([{ status: "withheld" }])).toEqual([]);
    expect(cubeStudy.source.href).toMatch(/\/tree\/[0-9a-f]{40}\//);
    expect(cubeStudy.date).toBe("2026-11-05");
  });

  it("dates the repository count and applies the owner's profile decisions", () => {
    expect(profile.repositoryCount.value).toBe(27);
    expect(displayDate(profile.repositoryCount.observedOn)).toBe("04 Dec 2026");
    expect(profile.education.qualification).toBe("B.Tech in CSE");
    expect(profile.profiles.find((link) => link.label === "LinkedIn")?.href).toBe("https://www.linkedin.com/in/shreyasgn");
  });

  it("publishes secure external links and unique navigation destinations", () => {
    const links = [...profile.profiles, profile.repositoryCount.source, cubeStudy.source, ...articles.map((a) => a.link)];
    for (const link of links) {
      const url = new URL(link.href);
      expect(url.protocol).toBe("https:");
      expect(url.username + url.password).toBe("");
    }
    expect(new Set(navigation.map((item) => item.href)).size).toBe(navigation.length);
  });
});

it("rejects missing and unpinned claim evidence", () => {
  for (const evidence of ["dev", "li"] as const) {
    expect(() => releaseStudies([{ status: "published", value: { ...skardela, summary: { text: "A claim", evidence } } }])).toThrow();
  }
  expect(() => destination("missing", "Link")).toThrow();
  expect(() => destination("li", "LinkedIn")).toThrow();
});

it("pairs opening plates with the exact project revision and ships every declared asset size", () => {
  expect(() => releaseStudies([{ status: "published", value: { ...skardela, opening: "approval" } }])).toThrow("Opening figure");
  for (const plate of Object.values(plates)) {
    expect(plate.alt.trim()).not.toBe("");
    expect(Math.min(plate.width, plate.height)).toBeGreaterThan(0);
    for (const file of "small" in plate ? [plate.file, plate.small] : [plate.file]) {
      expect(existsSync(join("public", "plates", file)), file).toBe(true);
    }
    if ("mobile" in plate) expect(existsSync(join("public", "plates", plate.mobile.file))).toBe(true);
  }
});
it("requires a byline, date, verified article and attributed Lab role", () => {
  expect(articles).toHaveLength(6);
  expect(() => eligibleArticle({ title: "Text", author: "", date: "", link: "journal" })).toThrow();
  expect(() => eligibleExperiment({ ...cubeStudy, state: "" })).toThrow();
  expect(() => eligibleExperiment({ ...cubeStudy, role: { text: "", evidence: "sk-author" } })).toThrow();
});
