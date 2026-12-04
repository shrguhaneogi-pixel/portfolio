import { fragmentShader, vertexShader } from "./material";

// t along the arc, outer/inner edge, lower/upper surface, material index.
type Corner = [number, number, number, number];

function plateMesh(segments: number) {
  const vertices: number[] = [];
  const indices: number[] = [];
  function face(a: Corner, b: Corner, c: Corner, d: Corner) {
    const offset = vertices.length / 4;
    vertices.push(...a, ...b, ...c, ...d);
    indices.push(offset, offset + 1, offset + 2, offset, offset + 2, offset + 3);
  }
  for (let i = 0; i < segments; i++) {
    const a = i / segments;
    const b = (i + 1) / segments;
    face([a,0,1,0], [b,0,1,0], [b,1,1,0], [a,1,1,0]);
    face([a,0,-1,0], [b,0,-1,0], [b,1,-1,0], [a,1,-1,0]);
    face([a,0,1,1], [b,0,1,1], [b,0,-1,1], [a,0,-1,1]);
    face([a,1,1,2], [b,1,1,2], [b,1,-1,2], [a,1,-1,2]);
  }
  for (const end of [0, 1]) {
    face([end,0,1,3], [end,1,1,3], [end,1,-1,3], [end,0,-1,3]);
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

export function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, depth: true, antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  const buffers: WebGLBuffer[] = [];
  const shaders: WebGLShader[] = [];
  const vertexArray = gl.createVertexArray();
  function dispose() {
    if (!gl) return;
    for (const buffer of buffers) gl.deleteBuffer(buffer);
    for (const shader of shaders) gl.deleteShader(shader);
    gl.deleteVertexArray(vertexArray);
    gl.deleteProgram(program);
  }
  const stages = [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]] as const;
  for (const [kind, source] of stages) {
    const shader = gl.createShader(kind)!;
    shaders.push(shader);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }
  gl.useProgram(program);
  gl.bindVertexArray(vertexArray);
  const mesh = plateMesh(72);
  const vertices = gl.createBuffer();
  const indices = gl.createBuffer();
  buffers.push(vertices, indices);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const angles = uniform("uAngles"), weights = uniform("uWeights");
  const aspect = uniform("uAspect"), lastPlate = uniform("uLastPlate");
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  function draw(mix: Float32Array, yaw: number, pitch: number) {
    if (!gl) return;
    const layers = canvas.clientWidth < 500 ? 29 : 35;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(angles, yaw, pitch);
    gl.uniform4fv(weights, mix);
    gl.uniform1f(aspect, canvas.width / canvas.height);
    gl.uniform1f(lastPlate, layers - 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElementsInstanced(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0, layers);
  }
  return { draw, dispose };
}
