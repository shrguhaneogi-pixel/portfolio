"use client";

import { useState } from "react";

type Point = [number, number, number];
type Face = { name: string; shade: string; at: (u: number, v: number) => Point };

function facesAt(degrees: number): Face[] {
  const angle = degrees * Math.PI / 180;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    { name: "Base", shade: "#fbe4ce", at: (u, v) => [u - .5, v - .5, 0] },
    { name: "West", shade: "#a44428", at: (u, v) => [-.5 - u * c, v - .5, u * s] },
    { name: "East", shade: "#ff955a", at: (u, v) => [.5 + u * c, v - .5, u * s] },
    { name: "North", shade: "#e4743c", at: (u, v) => [u - .5, .5 + v * c, v * s] },
    { name: "South", shade: "#ecb48f", at: (u, v) => [u - .5, -.5 - v * c, v * s] },
    { name: "Lid", shade: "#7e3426", at: (u, v) => [.5 + c + u * Math.cos(2 * angle), v - .5, s + u * Math.sin(2 * angle)] },
  ];
}

function FoldingDrawing({ degrees }: { degrees: number }) {
  const scale = 92 + 42 * degrees / 90;
  function project([x, y, z]: Point) {
    const mid = .5 * (1 - degrees / 90);
    return [258 + scale * ((x - mid) * .85 - y * .5), 150 + scale * ((x - mid) * .31 + y * .49 - (z - degrees / 180) * .81)]
      .map(value => value.toFixed(2)).join(",");
  }
  const depth = (face: Face) => {
    const [x, y, z] = face.at(.5, .5);
    return .405 * x + .689 * y + .572 * z;
  };
  return (
    <svg className="fold-drawing" aria-hidden="true" viewBox="0 0 516 300">
      <g fill="none" stroke="#e19471" strokeWidth=".7" strokeDasharray="2 6">
        <path d="M17 150H499M258 20V280M32 253l448-210M52 46l414 202" />
      </g>
      {facesAt(degrees).sort((a, b) => depth(a) - depth(b)).map(face => (
        <g key={face.name} stroke="#382221" strokeWidth="1.4" strokeLinejoin="round">
          <polygon points={[[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => project(face.at(u!, v!))).join(" ")} fill={face.shade} />
          {[1 / 3, 2 / 3].map(k => <path key={k} fill="none" strokeWidth=".9"
            d={`M${project(face.at(k, 0))}L${project(face.at(k, 1))}M${project(face.at(0, k))}L${project(face.at(1, k))}`} />)}
        </g>
      ))}
    </svg>
  );
}

export function FoldStudy() {
  const [angle, setAngle] = useState(38);
  return (
    <section className="interactive-exhibit fold-exhibit" aria-labelledby="fold-title">
      <div className="exhibit-demo-copy">
        <p className="meta">Portfolio geometry study</p>
        <h2 id="fold-title">Fold a cube net</h2>
        <p>Fold six hinged panels into a cube. The far panel folds twice around the moving edge.</p>
        <label className="exhibit-slider interact-controls">Fold angle
          <input type="range" min="0" max="90" value={angle} aria-valuetext={angle + " degrees"}
            onChange={event => setAngle(event.currentTarget.valueAsNumber)} />
        </label>
        <div className="exhibit-buttons interact-controls">
          <button type="button" data-cursor="play" onClick={() => setAngle(0)}>Lay flat</button>
          <button type="button" data-cursor="play" onClick={() => setAngle(90)}>Close cube</button>
        </div>
      </div>
      <div className="fold-stage"><FoldingDrawing degrees={angle} /><output className="instrument-reading" aria-label="Fold angle">{angle}°</output></div>
    </section>
  );
}
