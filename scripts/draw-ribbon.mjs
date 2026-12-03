// Generate the static half-twist print. Run from the repository root with Node.
import { writeFileSync } from "node:fs";

const samples = 116;
const tau = 2 * Math.PI;
const tilt = 0.88;

// A closed ellipse follows a circle. Its major axis makes a half-turn per lap.
function section(angle) {
  const rotation = angle / 2 - 0.36;
  const outline = [];
  let depth = 0;
  for (let index = 0; index < 32; index++) {
    const t = index * tau / 32;
    const wide = 0.57 * Math.cos(t);
    const thin = 0.105 * Math.sin(t);
    const radius = 1 + wide * Math.cos(rotation) - thin * Math.sin(rotation);
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    const z = 0.24 * Math.sin(2 * angle + 0.6) + wide * Math.sin(rotation) + thin * Math.cos(rotation);
    const vertical = y * Math.cos(tilt) - z * Math.sin(tilt);
    depth += y * Math.sin(tilt) + z * Math.cos(tilt);
    const screenX = 289 + 156 * (x * 0.97 + vertical * 0.24);
    const screenY = 184 + 156 * (vertical * 0.97 - x * 0.24);
    outline.push([screenX, screenY]);
  }
  // Cubic curves preserve the section's silhouette with eight short segments.
  const number = (n) => n.toFixed(1);
  const pair = (point) => point.map(number).join(",");
  let path = "M" + pair(outline[0]);
  for (let i = 0; i < outline.length; i += 4) {
    const start = outline[i];
    const end = outline[(i + 4) % 32];
    const before = outline[(i + 31) % 32];
    const after = outline[(i + 5) % 32];
    const next = outline[(i + 1) % 32];
    const prior = outline[(i + 3) % 32];
    const a = start.map((v, k) => v + (next[k] - before[k]) * 0.68);
    const b = end.map((v, k) => v - (after[k] - prior[k]) * 0.68);
    path += "C" + pair(a) + " " + pair(b) + " " + pair(end);
  }
  const light = (Math.cos(angle - 1.1) + 1) / 2;
  const edge = [141 + light * 78, 180 + light * 64, 70 + light * 98].map(Math.round);
  return { depth, line: '<path d="' + path + 'Z" stroke="rgb(' + edge.join(",") + ')"/>' };
}

const sections = Array.from({ length: samples }, (_, i) => section(i * tau / samples));
sections.sort((a, b) => a.depth - b.depth);
const output = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="530" height="370" viewBox="35 0 530 370">',
  '<g fill="#28301f" stroke-width="1.48">',
  ...sections.map(({ line }) => line),
  '</g></svg>',
].join("\n");
writeFileSync(new URL("../public/plates/half-twist.svg", import.meta.url), output + "\n");
