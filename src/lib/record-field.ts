/**
 * A WebGL field of thousands of records, in perspective, drawn in one buffer.
 *
 * All behaviour comes from a handful of numbers, so whoever owns the state
 * (a scroll timeline, or a constant) only has to change them:
 *
 *   order    0 = turbulent cloud, 1 = records driving down partition lanes
 *   fail     share of the retry detour that is visible, in the signal colour
 *   tunnel   lanes wrap around the camera
 *   speed    how fast records travel
 *   form     0 = everything flows, 1 = most records stand as the current figure
 *   figure   which figure; fractions morph between neighbours
 *   figX/Y/W centre and half-width of the figure, in clip space
 *   shift    horizontal position of the vanishing point
 *   maskX/Y  direction in which records stay bright; the opposite side is
 *            dimmed so text set there keeps its contrast
 */
export type FieldState = {
  order: number;
  fail: number;
  tunnel: number;
  speed: number;
  form: number;
  figure: number;
  figX: number;
  figY: number;
  figW: number;
  shift: number;
  maskX: number;
  maskY: number;
};

const FIGURES = 4;

const VERTEX = `
attribute vec4 seed;
attribute vec4 figuresA;
attribute vec4 figuresB;
attribute float member;
uniform float time, flow, order, fail, tunnel, form, figure, aspect, scale, shift, barY, ghost, trail;
uniform vec2 pointer, mask;
uniform vec3 place;
uniform float pointerOn;
varying float alpha;
varying float bad;

const float FOCAL = 1.4;

void main() {
  float t = time * 0.22;

  // Cloud: crossed sine fields at every depth. Built in clip space, then pushed
  // out into the world so it fills the screen at any aspect ratio.
  vec2 c = (seed.xy - 0.5) * 2.7;
  c += 0.30 * vec2(sin(c.y * 2.3 + t * 1.9 + seed.w * 2.0), cos(c.x * 2.1 - t * 1.6));
  c += 0.14 * vec2(sin(c.y * 5.1 - t * 3.0), cos(c.x * 4.7 + t * 2.6 + seed.z * 3.0));
  float cz = 0.6 + 2.6 * seed.w;
  vec3 cloud = vec3(c.x * cz * aspect / FOCAL, c.y * cz / FOCAL, cz);

  // Lanes: four partitions of seven rows, running from the horizon to the camera.
  float lane = floor(seed.z * 4.0);
  float row = floor(seed.y * 7.0);
  float along = fract(seed.x + flow * (0.8 + 0.4 * fract(seed.y * 7.0)) - ghost * trail);
  float z = 0.35 * pow(30.0, 1.0 - along);
  vec3 road = vec3((lane - 1.5) * 1.05 + (row - 3.0) * 0.115, -0.62, z);

  bad = step(seed.w, 0.09) * smoothstep(0.0, 0.4, fail);
  float hop = sin(3.1416 * clamp((along - 0.35) / 0.5, 0.0, 1.0));
  road.y += bad * hop * (0.45 + 0.7 * fract(seed.w * 91.0)) * fail;

  float angle = (lane * 7.0 + row) / 28.0 * 6.2832 + time * 0.12;
  vec3 tube = vec3(cos(angle), sin(angle), 0.0) * (0.95 + 0.12 * bad) + vec3(0.0, 0.0, z);

  float k = smoothstep(seed.w * 0.5, seed.w * 0.5 + 0.5, order);
  float kt = smoothstep(seed.z * 0.4, seed.z * 0.4 + 0.6, tunnel);
  vec3 world = mix(cloud, mix(road, tube, kt), k);
  vec2 p = vec2(world.x / aspect, world.y) * FOCAL / world.z;
  p.x += shift * k;

  // Looking around: near records move further than far ones.
  p -= pointerOn * pointer * 0.05 / max(world.z, 0.5);

  // Figure: each cast record owns a spot in every figure and flies between them.
  float own = fract(seed.x * 57.31 + seed.y * 13.7);
  vec2 from = figuresA.xy;
  vec2 to = figuresA.zw;
  float step1 = clamp(figure, 0.0, 3.0);
  if (step1 >= 2.0) { from = figuresB.xy; to = figuresB.zw; }
  else if (step1 >= 1.0) { from = figuresA.zw; to = figuresB.xy; }
  float local = step1 >= 3.0 ? 1.0 : fract(step1);
  float m = smoothstep(own * 0.5, own * 0.5 + 0.5, local);
  vec2 spot = mix(from, to, m);
  float air = sin(3.1416 * m);
  spot += air * 0.5 * vec2(sin(own * 40.0), cos(own * 57.0));
  spot += 0.004 * vec2(sin(time * 2.0 + own * 60.0), cos(time * 1.7 + own * 80.0));
  vec2 stand = place.xy + spot * place.z * vec2(1.0, aspect);
  float kf = member * smoothstep(own * 0.5, own * 0.5 + 0.5, form);
  vec2 swirl = sin(3.1416 * kf) * 0.25 * vec2(sin(own * 30.0), cos(own * 44.0));
  p = mix(p, stand, kf) + swirl;

  // The pointer pushes records aside.
  vec2 away = (p - pointer) * vec2(aspect, 1.0);
  float d = length(away);
  p += pointerOn * normalize(away + 0.0001) * vec2(1.0 / aspect, 1.0) * 0.13 * exp(-d * d * 22.0);

  gl_Position = vec4(p, 0.0, 1.0);
  float depth = clamp(1.15 / world.z, 0.28, 1.9);
  gl_PointSize = scale * mix(depth * (1.0 + bad * 0.5), 0.72, kf);
  float lit = smoothstep(-0.2, 0.8, dot(p, mask));
  // Keep the strip behind the navigation quiet.
  lit *= 1.0 - smoothstep(barY - 0.06, barY + 0.03, p.y);
  float fade = mix(0.35 + 0.65 * (1.0 - seed.w), smoothstep(10.5, 3.0, world.z), k);
  alpha = mix(mix(0.07, 0.9, lit) * fade, 1.0, kf);
  // Yellow means failure, so it stays out of the figures.
  bad *= 1.0 - kf;
  // Trails belong to moving records only.
  alpha *= ghost > 0.0 ? (1.0 - kf) * k * (0.55 - ghost * 0.09) : 1.0;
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
  "time", "flow", "order", "fail", "tunnel", "form", "figure", "aspect", "scale", "shift",
  "barY", "ghost", "trail", "pointer", "pointerOn", "mask", "place",
] as const;

/** Points spread evenly over the ink of a piece of text; x runs from -1 to 1. */
function sampleText(text: string, family: string, count: number) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const points = new Float32Array(count * 2);
  if (!ctx) return points;
  const font = `850 260px ${family}`;
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width) + 20;
  canvas.height = 360;
  ctx.font = font;
  ctx.textBaseline = "middle";
  ctx.fillText(text, 10, 180);
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const ink: number[] = [];
  let top = height;
  let bottom = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * 4 + 3] > 128) {
        ink.push(x, y);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
  }
  if (!ink.length) return points;
  // Short text would otherwise tower over long text of the same width.
  const half = Math.max(width / 2, (bottom - top) * 1.15);
  const middle = (top + bottom) / 2;
  for (let i = 0; i < count; i += 1) {
    // Stratified, so the ink fills without clumps or holes.
    const at = Math.min(ink.length / 2 - 1, Math.floor(((i + Math.random()) / count) * (ink.length / 2)));
    points[i * 2] = (ink[at * 2] - width / 2) / half;
    points[i * 2 + 1] = (middle - ink[at * 2 + 1]) / half;
  }
  return points;
}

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
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Record field unavailable:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  const small = window.innerWidth < 768;
  const count = small ? 6500 : 16000;
  const castCount = Math.round(count * 0.62);

  const upload = (name: string, size: number, data: Float32Array) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    return buffer;
  };

  const buffers = [
    upload("seed", 4, Float32Array.from({ length: count * 4 }, Math.random)),
    upload("figuresA", 4, new Float32Array(count * 4)),
    upload("figuresB", 4, new Float32Array(count * 4)),
    upload("member", 1, new Float32Array(count)),
  ];

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const at = Object.fromEntries(
    UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
  ) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, target: 0 };
  let time = 40;
  let flow = 0;

  return {
    /** Call once the display font has loaded; until then nothing is cast. */
    setFigures(texts: string[], family: string) {
      const a = new Float32Array(count * 4);
      const b = new Float32Array(count * 4);
      for (let f = 0; f < FIGURES; f += 1) {
        const points = sampleText(texts[Math.min(f, texts.length - 1)], family, castCount);
        const target = f < 2 ? a : b;
        for (let i = 0; i < castCount; i += 1) {
          target[i * 4 + (f % 2) * 2] = points[i * 2];
          target[i * 4 + (f % 2) * 2 + 1] = points[i * 2 + 1];
        }
      }
      const cast = new Float32Array(count).fill(1, 0, castCount);
      for (const [buffer, data] of [[buffers[1], a], [buffers[2], b], [buffers[3], cast]] as const) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      }
    },
    resize() {
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(dt: number) {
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
      gl.uniform1f(at.tunnel, state.tunnel);
      gl.uniform1f(at.form, state.form);
      gl.uniform1f(at.figure, state.figure);
      gl.uniform3f(at.place, state.figX, state.figY, state.figW);
      gl.uniform1f(at.shift, state.shift);
      gl.uniform1f(at.aspect, canvas.width / Math.max(1, canvas.height));
      gl.uniform1f(at.scale, (small ? 4.4 : 6.6) * dpr);
      gl.uniform2f(at.pointer, pointer.x, pointer.y);
      gl.uniform1f(at.pointerOn, pointer.on);
      gl.uniform2f(at.mask, state.maskX, state.maskY);
      gl.uniform1f(at.barY, 1 - 144 / Math.max(1, canvas.clientHeight));
      gl.uniform1f(at.trail, 0.004 + state.speed * 0.02);
      // Extra passes draw where each record was a moment ago, once it is quick.
      const passes = state.speed > 0.12 ? 5 : 1;
      for (let ghost = passes - 1; ghost >= 0; ghost -= 1) {
        gl.uniform1f(at.ghost, ghost);
        gl.drawArrays(gl.POINTS, 0, count);
      }
    },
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
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
    },
  };
}
