/**
 * A WebGL field of thousands of records, drawn in one call.
 *
 * All behaviour comes from a handful of 0-1 values, so whoever owns the state
 * (a scroll timeline, or a constant) only has to change numbers:
 *
 *   order     0 = turbulent cloud, 1 = records queued in partition lanes
 *   fail      share of the retry detour that is visible, in the signal colour
 *   converge  lanes funnel together towards the right edge
 *   speed     how fast records travel along their lane
 *   maskX/Y   direction in which records stay bright; the opposite side is
 *             dimmed so text set there keeps its contrast
 */
export type FieldState = {
  order: number;
  fail: number;
  converge: number;
  speed: number;
  maskX: number;
  maskY: number;
};

const VERTEX = `
attribute vec4 seed;
uniform float time, flow, order, fail, converge, aspect, scale;
uniform vec2 pointer, mask;
uniform float pointerOn, barY;
varying float alpha;
varying float bad;

void main() {
  float t = time * 0.22;
  // Turbulence: two layers of crossed sine fields, cheap and never repeating.
  vec2 c = (seed.xy - 0.5) * 2.7;
  c += 0.30 * vec2(sin(c.y * 2.3 + t * 1.9 + seed.w * 2.0), cos(c.x * 2.1 - t * 1.6));
  c += 0.14 * vec2(sin(c.y * 5.1 - t * 3.0), cos(c.x * 4.7 + t * 2.6 + seed.z * 3.0));

  // Order: four partitions, each a band of evenly spaced rows.
  float lane = floor(seed.z * 4.0);
  float row = floor(seed.y * 7.0);
  float x = fract(seed.x + flow * (0.75 + 0.5 * fract(seed.y * 7.0))) * 2.8 - 1.4;
  float y = (lane - 1.5) * 0.44 + (row - 3.0) * 0.038;

  bad = step(seed.w, 0.07) * smoothstep(0.0, 0.4, fail);
  float detour = smoothstep(-0.1, 0.25, x) * (1.0 - smoothstep(0.55, 0.95, x));
  y -= bad * detour * (0.30 + 0.25 * fract(seed.w * 91.0)) * fail;
  y *= mix(1.0, 0.16, converge * smoothstep(-0.7, 1.0, x));

  float k = smoothstep(seed.w * 0.55, seed.w * 0.55 + 0.45, order);
  vec2 p = mix(c, vec2(x, y), k);

  // The pointer pushes records aside.
  vec2 away = (p - pointer) * vec2(aspect, 1.0);
  float d = length(away);
  p += pointerOn * normalize(away + 0.0001) * vec2(1.0 / aspect, 1.0) * 0.16 * exp(-d * d * 16.0);

  float depth = mix(0.35 + seed.w * 1.0, 0.8, k);
  gl_Position = vec4(p, 0.0, 1.0);
  gl_PointSize = scale * depth * (1.0 + bad * 0.7);
  float lit = smoothstep(-0.2, 0.8, dot(p, mask));
  // Keep the strip behind the navigation quiet.
  lit *= 1.0 - smoothstep(barY - 0.06, barY + 0.03, p.y);
  alpha = mix(0.07, 0.95, lit) * mix(0.35 + 0.65 * seed.w, 0.85, k);
}`;

const FRAGMENT = `
precision mediump float;
varying float alpha;
varying float bad;
void main() {
  vec3 colour = mix(vec3(1.0), vec3(1.0, 0.83, 0.23), bad);
  gl_FragColor = vec4(colour * alpha, alpha);
}`;

const UNIFORMS = [
  "time", "flow", "order", "fail", "converge", "aspect", "scale", "pointer", "pointerOn", "mask", "barY",
] as const;

export function createRecordField(canvas: HTMLCanvasElement, state: FieldState) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
  // Without WebGL the section is simply a flat colour field.
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const small = window.innerWidth < 768;
  const count = small ? 4500 : 11000;
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < seeds.length; i += 1) seeds[i] = Math.random();
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, "seed");
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const at = Object.fromEntries(
    UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
  ) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, target: 0 };
  let time = 40;
  let flow = 0;

  const resize = () => {
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const draw = (dt: number) => {
    time += dt;
    // Accumulated, so a change of speed never makes records jump.
    flow += dt * state.speed;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 9);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 9);
    pointer.on += (pointer.target - pointer.on) * Math.min(1, dt * 5);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(at.time, time);
    gl.uniform1f(at.flow, flow);
    gl.uniform1f(at.order, state.order);
    gl.uniform1f(at.fail, state.fail);
    gl.uniform1f(at.converge, state.converge);
    gl.uniform1f(at.aspect, canvas.width / Math.max(1, canvas.height));
    gl.uniform1f(at.scale, (small ? 5 : 6.5) * dpr);
    gl.uniform2f(at.pointer, pointer.x, pointer.y);
    gl.uniform1f(at.pointerOn, pointer.on);
    gl.uniform2f(at.mask, state.maskX, state.maskY);
    gl.uniform1f(at.barY, 1 - 144 / Math.max(1, canvas.clientHeight));
    gl.drawArrays(gl.POINTS, 0, count);
  };

  return {
    resize,
    draw,
    movePointer(clientX: number, clientY: number) {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = 1 - ((clientY - rect.top) / rect.height) * 2;
      if (pointer.target === 0 && pointer.on < 0.05) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.target = 1;
    },
    leavePointer() {
      pointer.target = 0;
    },
    destroy() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
