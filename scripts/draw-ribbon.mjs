// Draw the masthead print as native SVG ellipses. There is no runtime geometry.
import { writeFileSync } from "node:fs";

const samples = 116;
const tau = 2 * Math.PI;
const tilt = 0.88;

function project(angle, wide, thin) {
  const rotation = angle / 2 - 0.36;
  const radius = 1 + wide * Math.cos(rotation) - thin * Math.sin(rotation);
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  const z = 0.24 * Math.sin(2 * angle + 0.6) + wide * Math.sin(rotation) + thin * Math.cos(rotation);
  const vertical = y * Math.cos(tilt) - z * Math.sin(tilt);
  return {
    x: 289 + 156 * (x * 0.97 + vertical * 0.24),
    y: 184 + 156 * (vertical * 0.97 - x * 0.24),
    depth: y * Math.sin(tilt) + z * Math.cos(tilt),
  };
}

function section(angle) {
  const center = project(angle, 0, 0);
  const wide = project(angle, 0.57, 0);
  const thin = project(angle, 0, 0.105);
  const ax = wide.x - center.x, ay = wide.y - center.y;
  const bx = thin.x - center.x, by = thin.y - center.y;

  // The projected axes need not be perpendicular. Recover the principal
  // radii and orientation of their ellipse directly from its 2D covariance.
  const xx = ax * ax + bx * bx;
  const yy = ay * ay + by * by;
  const xy = ax * ay + bx * by;
  const spread = Math.hypot(xx - yy, 2 * xy);
  const rx = Math.sqrt((xx + yy + spread) / 2);
  const ry = Math.sqrt(Math.max(0, (xx + yy - spread) / 2));
  const degrees = Math.atan2(2 * xy, xx - yy) * 90 / Math.PI;
  const light = (Math.cos(angle - 1.1) + 1) / 2;
  const edge = [141 + light * 78, 180 + light * 64, 70 + light * 98].map(Math.round);
  const transform = `translate(${center.x.toFixed(1)} ${center.y.toFixed(1)}) rotate(${degrees.toFixed(2)})`;
  // SVG suppresses a zero-radius ellipse. An edge-on section projects to its diameter.
  const shape = ry < 0.005
    ? `line x1="-${rx.toFixed(2)}" x2="${rx.toFixed(2)}"`
    : `ellipse rx="${rx.toFixed(2)}" ry="${ry.toFixed(2)}"`;
  const line = `<${shape} transform="${transform}" stroke="rgb(${edge.join(",")})"/>`;
  return { depth: center.depth, line };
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
