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
