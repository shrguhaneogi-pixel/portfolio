type Vertex = readonly [number, number];

// Three letter outlines share a 32-unit cap height and chamfered corners.
const letters: ReadonlyArray<readonly Vertex[]> = [
  [[4,0],[26,0],[26,6],[7,6],[7,12],[21,12],[26,17],[26,28],[22,32],[0,32],[0,26],[19,26],[19,19],[5,19],[0,14],[0,4]],
  [[36,0],[58,0],[58,6],[40,6],[38,8],[38,24],[40,26],[51,26],[51,20],[45,20],[45,14],[58,14],[58,28],[54,32],[35,32],[31,28],[31,5]],
  [[64,0],[71,0],[85,19],[85,0],[92,0],[92,32],[85,32],[71,13],[71,32],[64,32]],
];

function points(vertices: readonly Vertex[]) {
  return vertices.map(([x, y]) => `${x},${y}`).join(" ");
}

export function BrandMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 92 32" className="brand-mark" fill="currentColor">
      {letters.map((letter, index) => <polygon key={index} points={points(letter)} />)}
    </svg>
  );
}

function project([x, y]: Vertex): Vertex {
  return [58 + x * 3.6 + y * 1.6, 162 - x * 1.02 + y * 2.5];
}

function extrude(letter: readonly Vertex[], index: number) {
  const top = letter.map(project);
  const depth = 31;
  return (
    <g key={index} strokeLinejoin="round">
      {top.map(([x, y], i) => {
        const [endX, endY] = top[(i + 1) % top.length]!;
        if (endX >= x) return null;
        const side = points([[x, y], [endX, endY], [endX, endY + depth], [x, y + depth]]);
        return (
          <g key={i}>
            <polygon points={side} fill={endY > y ? "#485052" : "#60676a"} stroke="#242a2b" strokeWidth=".9" />
            <polygon points={side} fill="url(#machining-lines)" />
          </g>
        );
      })}
      <polygon points={points(top)} fill={index === 1 ? "var(--signal)" : "#c3c8c4"} stroke="#ebede6" strokeWidth="1" />
    </g>
  );
}

export function IdentityPlate() {
  return (
    <figure className="identity-plate">
      <svg aria-hidden="true" viewBox="0 0 480 326" className="plate-drawing" fill="none">
        <defs>
          <pattern id="drawing-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".8" fill="#626863" />
          </pattern>
          <pattern id="machining-lines" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 1H5" stroke="#161a1a" strokeWidth=".7" opacity=".8" />
          </pattern>
        </defs>
        <rect x="1" y="1" width="478" height="324" fill="url(#drawing-grid)" opacity=".5" />
        <g stroke="#737a72" strokeWidth=".85">
          <path d="M16 32V16h16m416 0h16v16M16 294v16h16m416 0h16v-16" />
          <path d="m33 254 402-114M90 283l-81-127M455 172l-69-108" strokeDasharray="4 5" />
          <path d="m57 143 327-93m-330 86 6 13m322-105 6 13" />
        </g>
        {letters.map(extrude).reverse()}
        <g stroke="#94a091" strokeWidth="1.2">
          <path d="m354 224 29 20h50" />
          <circle cx="354" cy="224" r="2.5" fill="var(--signal)" stroke="none" />
          <path d="M42 286v-20m0 20 18-5m-18 5-10-10" />
        </g>
      </svg>
      <figcaption><span>Fig. 01</span><span>SGN monogram / Axonometric view</span></figcaption>
    </figure>
  );
}
