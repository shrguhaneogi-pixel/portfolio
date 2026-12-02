import { describe, expect, it } from "vitest";
import { articles, contributions, cubeStudy, navigation, profile, projects } from "../../src/content/portfolio";
import { publicValue, publishedValues } from "../../src/lib/publication";
import { displayDate } from "../../src/lib/date";

describe("the approved public catalog", () => {
  it("exposes published records and omits absent or withheld ones", () => {
    expect(publishedValues([{ status: "withheld" }, { status: "published", value: "work" }])).toEqual(["work"]);
    expect(publicValue(undefined)).toBeUndefined();
    expect(publicValue(profile.resume)).toBeUndefined();
    expect(contributions).toEqual([]);
  });

  it("limits the project index to approved work and keeps historical evidence separate", () => {
    expect(projects.map((p) => p.slug)).toEqual(["skardela", "slothsort"]);
    expect(publicValue(projects[0]?.demo)?.href).toBe("https://skardelame.netlify.app/");
    expect(publicValue(projects[1]?.demo)).toBeUndefined();
    expect(cubeStudy.source.href).toMatch(/\/tree\/[0-9a-f]{40}\//);
    expect(cubeStudy.date).toBe("2026-11-05");
  });

  it("dates the repository count and applies the owner's profile decisions", () => {
    expect(profile.repositoryCount.value).toBe(28);
    expect(displayDate(profile.repositoryCount.observedOn)).toBe("02 Dec 2026");
    expect(profile.education.qualification).toBe("B.Tech in CSE");
    expect(profile.profiles.find((link) => link.label === "LinkedIn")?.href).toBe("https://www.linkedin.com/in/shreyasgn");
  });

  it("publishes secure external links and unique navigation destinations", () => {
    const links = [...profile.profiles, profile.repositoryCount.source, cubeStudy.source, ...articles.map((a) => a.link)];
    for (const project of projects) {
      for (const slot of [project.source, project.demo]) {
        const link = publicValue(slot);
        if (link) links.push(link);
      }
    }
    for (const link of links) {
      const url = new URL(link.href);
      expect(url.protocol).toBe("https:");
      expect(url.username + url.password).toBe("");
    }
    expect(new Set(navigation.map((item) => item.href)).size).toBe(navigation.length);
  });
});
