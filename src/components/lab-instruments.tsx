"use client";

import { useState } from "react";

function wave(xCycles: number, yCycles: number, offset: number) {
  const steps = 480;
  const points = Array.from({ length: steps }, (_, i) => {
    const t = Math.PI * 2 * i / steps;
    const x = 280 + 217 * Math.sin(xCycles * t + offset * Math.PI / 180);
    const y = 166 - 117 * Math.sin(yCycles * t);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return "M" + points.join("L") + "Z";
}

function Dial({ label, value, min, max, change }: { label: string; value: number; min: number; max: number; change: (value: number) => void }) {
  return <label className="lab-dial"><span>{label}</span><output>{value}{label === "Phase" ? "°" : ""}</output>
    <input type="range" min={min} max={max} value={value} aria-label={label}
      onChange={event => change(event.currentTarget.valueAsNumber)} /></label>;
}

export function HarmonicPlotter() {
  const [x, setX] = useState(3);
  const [y, setY] = useState(4);
  const [phase, setPhase] = useState(35);
  return (
    <section className="lab-instrument instrument-plotter" aria-labelledby="plotter-title">
      <div className="lab-instrument-copy">
        <p className="meta">Portfolio experiment · parametric drawing</p>
        <h2 id="plotter-title">Harmonic plotter</h2>
        <p>Drive a pen with two oscillators. Change the frequency of either axis to add loops. Shift the phase to open or collapse the weave.</p>
        <div className="lab-dials interact-controls">
          <Dial label="X frequency" min={1} max={8} value={x} change={setX} />
          <Dial label="Y frequency" min={1} max={8} value={y} change={setY} />
          <Dial label="Phase" min={0} max={180} value={phase} change={setPhase} />
        </div>
      </div>
      <div className="plot-paper">
        <svg viewBox="0 0 560 332" role="img" aria-label={`Harmonic trace with a ${x} to ${y} frequency ratio and ${phase} degree phase offset.`}>
          <g stroke="#708096" fill="none" strokeWidth=".7">
            <path d="M16 166H544M280 16V316" strokeDasharray="2 4" />
            {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${64 + i * 36} 160v12`} />)}
            {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M274 ${49 + i * 39}h12`} />)}
            <path d="M63 60V49h11m411 0h12v11m0 213v10h-11m-412 0H63v-11" />
          </g>
          {[18, 12, 6, 0].map((delta, i) => <path key={delta} d={wave(x, y, phase + delta)} fill="none" stroke={i === 3 ? "#132c64" : "#6786b5"}
            strokeOpacity={.32 + .22 * i} strokeWidth={i === 3 ? 2.2 : 1} />)}
          <circle cx={280 + 217 * Math.sin(phase * Math.PI / 180)} cy="166" r="4.7" fill="#e34a20" stroke="#1a1c20" />
        </svg>
        <span className="plot-equation">x = sin({x}t + {phase}°) <i aria-hidden="true">/</i> y = sin({y}t)</span>
      </div>
    </section>
  );
}

const nodes = {
  IN: [52, 130], A: [140, 64], B: [140, 196], C: [280, 64], D: [280, 196], OUT: [376, 130],
} as const;
type NodeName = keyof typeof nodes;
type Gate = "upper" | "lower" | "bridge";
type Link = { from: NodeName; to: NodeName; gate?: Gate };
const links: Link[] = [
  { from: "IN", to: "A" }, { from: "IN", to: "B" }, { from: "A", to: "C", gate: "upper" },
  { from: "B", to: "D", gate: "lower" }, { from: "A", to: "D", gate: "bridge" },
  { from: "C", to: "OUT" }, { from: "D", to: "OUT" },
];

function findRoute(closed: Record<Gate, boolean>): NodeName[] {
  const queue: NodeName[][] = [["IN"]];
  const visited = new Set<NodeName>(["IN"]);
  for (let i = 0; i < queue.length; i++) {
    const route = queue[i]!;
    const last = route.at(-1)!;
    if (last === "OUT") return route;
    for (const edge of links) {
      if (edge.from !== last || (edge.gate && !closed[edge.gate]) || visited.has(edge.to)) continue;
      visited.add(edge.to);
      queue.push([...route, edge.to]);
    }
  }
  return [];
}

const switches: Gate[] = ["upper", "lower", "bridge"];
export function Switchboard() {
  const [closed, setClosed] = useState({ upper: false, lower: false, bridge: true });
  const route = findRoute(closed);
  return (
    <section className="lab-instrument instrument-switchboard" aria-labelledby="circuit-title">
      <div className="lab-instrument-copy">
        <p className="meta">Portfolio experiment · graph routing</p>
        <h2 id="circuit-title">Switchyard</h2>
        <p>Connect the input to the output. Each switch changes the circuit. The tracer searches for a shortest path and highlights its first match.</p>
        <div role="group" aria-label="Circuit switches" className="switch-controls interact-controls">
          {switches.map(id => <button key={id} data-cursor="play" type="button" aria-pressed={closed[id]}
            onClick={() => setClosed(current => ({ ...current, [id]: !current[id] }))}>
            <i aria-hidden="true" />{id} switch <span aria-hidden="true">{closed[id] ? "on" : "off"}</span>
          </button>)}
        </div>
      </div>
      <div className="circuit-plate">
        <svg viewBox="0 0 430 260" aria-hidden="true" className="circuit-map">
          <g stroke="#4a4c3e" fill="none" strokeDasharray="2 5"><path d="M20 130H410M140 20v220M280 20v220" /></g>
          {links.map(({ from, to, gate }) => {
            const [x1, y1] = nodes[from], [x2, y2] = nodes[to];
            const on = !gate || closed[gate];
            const selected = route.some((node, i) => node === from && route[i + 1] === to);
            const props = { x1, y1, x2, y2 };
            return <g key={from + to}>
              <line {...props} stroke={selected ? "#c4f36b" : on ? "#686d59" : "#4a4c3e"} strokeWidth={selected ? 5 : 2} strokeDasharray={on ? undefined : "4 5"} />
              {gate && <g transform={`translate(${(x1 + x2) / 2} ${(y1 + y2) / 2}) rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI})`}>
                <rect x="-15" y="-7" width="30" height="14" fill="#23251f" />
                <path d={on ? "M-11 0H11" : "M-11 0l19-10"} stroke={on ? "#e6f3b8" : "#deb692"} strokeWidth="3" />
                <circle cx="-11" r="2.5" fill="#d9d9bf" /><circle cx="11" r="2.5" fill="#d9d9bf" />
              </g>}
            </g>;
          })}
          {Object.entries(nodes).map(([key, [cx, cy]]) => <g key={key}>
            <circle cx={cx} cy={cy} r="11" stroke={route.includes(key as NodeName) ? "#c4f36b" : "#949886"} strokeWidth="2" fill="#26281e" />
            <circle cx={cx} cy={cy} r="3" fill="#e3ead8" />
            <text x={cx} y={cy + (key === "A" || key === "C" ? -20 : 29)} textAnchor="middle" fill="#e3ead8">{key}</text>
          </g>)}
        </svg>
        <output className="circuit-readout" aria-live="polite">{route.length ? route.join(" → ") : "Open circuit · no route"}</output>
      </div>
    </section>
  );
}
