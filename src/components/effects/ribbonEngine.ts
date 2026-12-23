/**
 * Motor WebGL2 da "Fita Movyxa": centenas de fios de luz chegam soltos pela esquerda, formam o M
 * da marca e saem alinhados pela direita. Sem bibliotecas: só WebGL2 do navegador.
 */

export interface RibbonOptions {
  /** "mark" desenha o M; "stream" mostra só os fios correndo na horizontal (páginas internas). */
  variant: "mark" | "stream";
  reduceMotion: boolean;
}

export interface RibbonHandle {
  start: () => void;
  stop: () => void;
  setExit: (value: number) => void;
  destroy: () => void;
}

type Vec2 = [number, number];

/** Medidas tiradas do arquivo oficial do símbolo (480 x 251 px, y para baixo). */
const HALF_WIDTH = 42;
const TURN_RADIUS = 46;
const CENTER: Vec2 = [260, 146];
const UNIT = 200;
const BASELINE = 318;

/** Caminho com cantos arredondados. Fora do M os trechos são retos, então bastam pontos espaçados. */
function samplePath(points: { p: Vec2; r: number }[], step: number): Vec2[] {
  const out: Vec2[] = [];
  let cursor = points[0].p;
  const line = (to: Vec2) => {
    const length = Math.hypot(to[0] - cursor[0], to[1] - cursor[1]);
    const isFar = cursor[1] === BASELINE && to[1] === BASELINE;
    const count = Math.max(1, Math.round(length / (isFar ? 34 : step)));
    for (let i = 0; i < count; i++) {
      const t = i / count;
      out.push([cursor[0] + (to[0] - cursor[0]) * t, cursor[1] + (to[1] - cursor[1]) * t]);
    }
    cursor = to;
  };
  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i - 1].p;
    const { p: b, r } = points[i];
    const c = points[i + 1].p;
    const inLength = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const outLength = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const d1: Vec2 = [(b[0] - a[0]) / inLength, (b[1] - a[1]) / inLength];
    const d2: Vec2 = [(c[0] - b[0]) / outLength, (c[1] - b[1]) / outLength];
    const cross = d1[0] * d2[1] - d1[1] * d2[0];
    const turn = Math.atan2(cross, d1[0] * d2[0] + d1[1] * d2[1]);
    const cut = r * Math.tan(Math.abs(turn) / 2);
    const from: Vec2 = [b[0] - d1[0] * cut, b[1] - d1[1] * cut];
    line(from);
    const side = Math.sign(turn);
    const center: Vec2 = [from[0] - d1[1] * r * side, from[1] + d1[0] * r * side];
    const startAngle = Math.atan2(from[1] - center[1], from[0] - center[0]);
    const count = Math.max(2, Math.round((Math.abs(turn) * r) / step));
    for (let k = 0; k < count; k++) {
      const angle = startAngle + (turn * k) / count;
      out.push([center[0] + Math.cos(angle) * r, center[1] + Math.sin(angle) * r]);
    }
    cursor = [b[0] + d2[0] * cut, b[1] + d2[1] * cut];
  }
  line(points[points.length - 1].p);
  out.push(points[points.length - 1].p);
  return out;
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** x, y, nx, ny, s (posição 0..1), m (0 = fora do M, 1 = no M), u (0..1 dentro do M), loose (fios soltos) */
const FLOATS = 8;

function buildSpine(step: number) {
  const path = samplePath(
    [
      { p: [-1700, BASELINE], r: 0 },
      { p: [4, BASELINE], r: 110 },
      { p: [173, 25], r: TURN_RADIUS },
      { p: [268, 243], r: TURN_RADIUS },
      { p: [363, 25], r: TURN_RADIUS },
      { p: [512, BASELINE], r: 110 },
      { p: [2200, BASELINE], r: 0 },
    ],
    step,
  );
  const total = path.length;
  const first = path.findIndex(([x, y]) => x > -40 && y < BASELINE - 4);
  let last = total - 1;
  while (last > 0 && !(path[last][0] < 560 && path[last][1] < BASELINE - 4)) last--;
  const lengths = [0];
  for (let i = 1; i < total; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  }
  const data = new Float32Array(total * FLOATS);
  for (let i = 0; i < total; i++) {
    const [x, y] = path[i];
    const a = path[Math.max(0, i - 1)];
    const b = path[Math.min(total - 1, i + 1)];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const tx = (b[0] - a[0]) / length;
    const ty = -(b[1] - a[1]) / length;
    const height = BASELINE - y;
    const m = smooth(0, 120, height);
    data.set(
      [
        (x - CENTER[0]) / UNIT,
        (CENTER[1] - y) / UNIT,
        -ty,
        tx,
        lengths[i] / lengths[total - 1],
        m,
        Math.min(1, Math.max(0, (lengths[i] - lengths[first]) / (lengths[last] - lengths[first]))),
        smooth(20, -900, x),
      ],
      i * FLOATS,
    );
  }
  return { data, total };
}

const COMMON = `#version 300 es
precision highp float;
uniform float uTime, uExit, uReveal, uScale, uAspect;
uniform vec2 uOffset, uTilt;
const float HALF_W = ${(HALF_WIDTH / UNIT).toFixed(4)};

vec3 place(vec2 c, vec2 n, float s, float m, float loose, float v, float seed) {
  // No M a fita fica de frente; fora dele ela deita e vira um chão de fios em perspectiva.
  float lie = (1.0 - m) * 1.36;
  float width = HALF_W * (1.0 + 3.4 * smoothstep(1.25, 3.6, abs(c.x)));
  vec3 p = vec3(c, 0.0) + (vec3(n, 0.0) * cos(lie) + vec3(0.0, 0.0, -1.0) * sin(lie)) * v * width;
  // Dobra em profundidade: as pernas do M não ficam no mesmo plano.
  p.z += m * (sin(c.x * 3.3 + 0.6) * 0.16 + sin(s * 46.0 - uTime * 0.7 + v * 1.4) * 0.028);
  // Fios soltos na chegada, alinhados depois do M.
  float a = seed * 6.2831;
  float amp = loose * (1.0 - uExit * 0.6);
  p.y += amp * (0.34 * sin(c.x * (0.8 + seed) + a * 3.0 + uTime * 0.32) + 0.16 * sin(c.x * 2.3 + a * 7.0 - uTime * 0.45) + 0.12);
  p.z += amp * 0.6 * sin(c.x * 1.1 + a * 5.0 + uTime * 0.2);
  // Ao rolar, o M se desfaz e vira linha reta.
  vec3 flat3 = vec3(mix(-9.8, 9.8, s), -0.86, -v * HALF_W * 4.4);
  return mix(p, flat3, uExit);
}

vec4 project(vec3 p) {
  float cy = cos(uTilt.x), sy = sin(uTilt.x), cx = cos(uTilt.y), sx = sin(uTilt.y);
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
  float w = 5.0 - p.z;
  vec2 xy = p.xy * uScale * 5.0;
  return vec4(xy.x / uAspect + uOffset.x * w, xy.y + uOffset.y * w, (w - 5.0) * 0.12 * w, w);
}
`;

const THREAD_VS = `${COMMON}
layout(location=0) in vec2 aC;
layout(location=1) in vec2 aN;
layout(location=2) in vec4 aS;
layout(location=3) in float aSide;
layout(location=4) in vec2 iThread;
uniform vec2 uPixel;
uniform float uWidth;
out float vS, vM, vU, vV, vSeed, vSide, vX;
void main() {
  float v = iThread.x, seed = iThread.y;
  vec3 p = place(aC, aN, aS.x, aS.y, aS.w, v, seed);
  vec2 t = vec2(aN.y, -aN.x);
  vec3 q = place(aC + t * 0.02, aN, aS.x + 0.001, aS.y, aS.w, v, seed);
  vec4 a = project(p), b = project(q);
  vec2 dir = normalize((b.xy / b.w - a.xy / a.w) / uPixel + 1e-5);
  float w = uWidth * mix(0.75, 1.35, fract(seed * 13.7));
  a.xy += vec2(-dir.y, dir.x) * aSide * w * uPixel * a.w;
  a.z -= 0.012 * a.w;
  gl_Position = a;
  vS = aS.x; vM = aS.y; vU = aS.z; vV = v; vSeed = seed; vSide = aSide; vX = a.x / a.w;
}`;

const PALETTE = `
const vec3 LIME = vec3(0.80, 0.97, 0.16);
const vec3 LEAF = vec3(0.13, 0.66, 0.24);
const vec3 DEEP = vec3(0.01, 0.23, 0.12);
// Claro nos pés e no primeiro arco, escuro nas dobras: o mesmo degradê do símbolo oficial.
float markLight(float u, float v) {
  float wave = 0.5 + 0.5 * cos(u * 12.566 + v * 0.9 - 0.5);
  float ends = smoothstep(0.16, 0.0, u) + smoothstep(0.84, 1.0, u);
  float arch = smoothstep(0.24, 0.0, abs(u - 0.25));
  return clamp(wave * 0.45 + ends * 0.75 + arch * 0.72, 0.0, 1.0);
}
vec3 ramp(float x) {
  return x < 0.5 ? mix(DEEP, LEAF, x * 2.0) : mix(LEAF, LIME, x * 2.0 - 1.0);
}`;

const THREAD_FS = `#version 300 es
precision highp float;
in float vS, vM, vU, vV, vSeed, vSide, vX;
uniform float uTime, uReveal, uExit, uGain, uFade;
out vec4 color;
${PALETTE}
void main() {
  float drawn = smoothstep(uReveal, uReveal - 0.03, vS - vSeed * 0.05);
  float speed = 0.05 + 0.05 * fract(vSeed * 7.3);
  float phase = fract(vS * 2.0 - uTime * speed - vSeed * 5.0);
  float pulse = pow(phase, 26.0) * step(0.35, fract(vSeed * 31.0));
  float m = vM * (1.0 - uExit);
  float light = mix(0.55 + 0.3 * sin(vSeed * 20.0), markLight(vU, vV), m);
  vec3 c = ramp(light);
  float base = mix(0.17, 0.26, m) * (0.3 + 0.7 * light);
  float soft = 1.0 - vSide * vSide;
  float edge = smoothstep(1.05, 0.75, abs(vX));
  float left = mix(1.0, smoothstep(-0.5, 0.2, vX) * 0.92 + 0.08, uFade);
  vec3 rgb = c * base + mix(LIME, vec3(1.0), 0.45) * pulse * mix(0.75, 1.0, m);
  float a = soft * drawn * edge * left * uGain;
  color = vec4(rgb * a, 0.0);
}`;

const BODY_VS = `${COMMON}
layout(location=0) in vec2 aC;
layout(location=1) in vec2 aN;
layout(location=2) in vec4 aS;
layout(location=3) in float aSide;
layout(location=4) in vec2 iBand;
out float vS, vM, vU, vV;
void main() {
  float v = mix(iBand.x, iBand.y, aSide * 0.5 + 0.5);
  gl_Position = project(place(aC, aN, aS.x, aS.y, aS.w, v, 0.5));
  vS = aS.x; vM = aS.y; vU = aS.z; vV = v;
}`;

const BODY_FS = `#version 300 es
precision highp float;
in float vS, vM, vU, vV;
uniform float uReveal, uExit, uTime;
out vec4 color;
${PALETTE}
void main() {
  float drawn = smoothstep(uReveal, uReveal - 0.05, vS);
  float a = smoothstep(0.12, 0.85, vM) * (1.0 - smoothstep(0.0, 0.5, uExit)) * drawn;
  if (a < 0.02) discard;
  float light = markLight(vU, vV);
  // Brilho que percorre a fita, como luz sobre vidro.
  float sheen = pow(0.5 + 0.5 * cos(vU * 9.0 - uTime * 0.55 + vV * 1.1), 18.0);
  float rim = smoothstep(0.86, 1.0, abs(vV));
  vec3 c = ramp(light) * (0.22 + 0.62 * light) + LIME * sheen * 0.16 + ramp(light) * rim * 0.22;
  float alpha = a * 0.9;
  color = vec4(c * alpha, alpha);
}`;

function compile(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "program");
  }
  const cache = new Map<string, WebGLUniformLocation | null>();
  const uniform = (name: string) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
    return cache.get(name) ?? null;
  };
  return { program, uniform };
}

/** Devolve null quando o navegador não tem WebGL2: a página mostra o símbolo em imagem. */
export function createRibbon(canvas: HTMLCanvasElement, options: RibbonOptions): RibbonHandle | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const small = window.innerWidth < 768;
  const threadCount = small ? 84 : 150;
  const bands = 12;
  const { data, total } = buildSpine(small ? 10 : 7);

  let threads: ReturnType<typeof compile>;
  let body: ReturnType<typeof compile>;
  try {
    threads = compile(gl, THREAD_VS, THREAD_FS);
    body = compile(gl, BODY_VS, BODY_FS);
  } catch {
    return null;
  }

  // Cada ponto do caminho vira dois vértices (lado -1 e lado +1).
  const strip = new Float32Array(total * 2 * (FLOATS + 1));
  for (let i = 0; i < total; i++) {
    for (let k = 0; k < 2; k++) {
      const at = (i * 2 + k) * (FLOATS + 1);
      strip.set(data.subarray(i * FLOATS, (i + 1) * FLOATS), at);
      strip[at + FLOATS] = k ? 1 : -1;
    }
  }
  const stripBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, stripBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, strip, gl.STATIC_DRAW);

  const makeVao = (instances: Float32Array) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, stripBuffer);
    const stride = (FLOATS + 1) * 4;
    ([[0, 2, 0], [1, 2, 8], [2, 4, 16], [3, 1, 32]] as const).forEach(([slot, size, offset]) => {
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, size, gl.FLOAT, false, stride, offset);
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, instances, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 8, 0);
    gl.vertexAttribDivisor(4, 1);
    gl.bindVertexArray(null);
    return vao;
  };

  const threadData = new Float32Array(threadCount * 2);
  for (let i = 0; i < threadCount; i++) {
    // Ordem espalhada: desenhar só os primeiros N ainda cobre a fita inteira por igual.
    threadData[i * 2] = ((i * 0.61803398875 + 0.5) % 1) * 2 - 1;
    threadData[i * 2 + 1] = (i * 0.7548776662) % 1;
  }
  const bandData = new Float32Array(bands * 2);
  for (let i = 0; i < bands; i++) {
    bandData[i * 2] = (i / bands) * 2 - 1;
    bandData[i * 2 + 1] = ((i + 1) / bands) * 2 - 1;
  }
  const threadVao = makeVao(threadData);
  const bodyVao = makeVao(bandData);

  const isStream = options.variant === "stream";
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let exit = isStream ? 1 : 0;
  let exitTarget = exit;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let width = 1;
  let height = 1;
  let ratio = 1;
  // Em máquinas lentas a qualidade desce sozinha: menos fios e menos pixels, mesma forma.
  let quality = 1;
  let slowFrames = 0;
  const desktop = window.matchMedia("(min-width: 1024px)");

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    ratio = quality < 1 ? 1 : Math.min(window.devicePixelRatio || 1, small ? 2 : 1.5);
    width = Math.max(1, Math.round(rect.width * ratio));
    height = Math.max(1, Math.round(rect.height * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  };

  const draw = () => {
    const aspect = width / height;
    const wide = desktop.matches;
    // Tamanho do M: no computador ocupa a metade direita; no celular fica acima do texto.
    const scale = isStream ? 0.62 : wide ? Math.min(0.6, aspect * 0.35) : Math.min(0.42, aspect * 0.66);
    const offset: Vec2 = isStream ? [0, -0.42] : wide ? [0.44, 0.16] : [0, 0.47];
    const reveal = options.reduceMotion ? 1.2 : Math.min(1.2, 0.18 + clock * 0.5);
    const time = options.reduceMotion ? 8 : clock + 4;

    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);

    const shared = ({ program, uniform }: ReturnType<typeof compile>) => {
      gl.useProgram(program);
      gl.uniform1f(uniform("uTime"), time);
      gl.uniform1f(uniform("uExit"), exit);
      gl.uniform1f(uniform("uReveal"), reveal);
      gl.uniform1f(uniform("uScale"), scale);
      gl.uniform1f(uniform("uAspect"), aspect);
      gl.uniform2f(uniform("uOffset"), offset[0], offset[1]);
      gl.uniform2f(
        uniform("uTilt"),
        -0.2 + pointer.x * 0.24 + Math.sin(time * 0.22) * 0.07,
        0.13 + pointer.y * 0.1,
      );
    };

    if (!isStream) {
      shared(body);
      gl.depthMask(true);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(bodyVao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, total * 2, bands);
    }

    shared(threads);
    gl.depthMask(false);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniform2f(threads.uniform("uPixel"), 2 / width, 2 / height);
    gl.uniform1f(threads.uniform("uFade"), wide && !isStream ? 1 : 0);
    gl.bindVertexArray(threadVao);
    // Halo largo e fraco, depois o fio nítido.
    gl.uniform1f(threads.uniform("uWidth"), 9 * ratio);
    gl.uniform1f(threads.uniform("uGain"), 0.14);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, total * 2, Math.round(threadCount * 0.25));
    gl.uniform1f(threads.uniform("uWidth"), 1.05 * ratio);
    gl.uniform1f(threads.uniform("uGain"), quality < 1 ? 1.25 : 0.95);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, total * 2, Math.round(threadCount * quality));
    gl.bindVertexArray(null);
  };

  const tick = (now: number) => {
    const elapsed = last ? now - last : 16;
    const delta = Math.min(0.5, elapsed / 1000);
    slowFrames = elapsed > 30 && elapsed < 400 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 40 && quality === 1) {
      quality = 0.55;
      resize();
    }
    last = now;
    clock += delta;
    const ease = 1 - Math.exp(-delta * 4);
    pointer.x += (pointer.tx - pointer.x) * ease;
    pointer.y += (pointer.ty - pointer.y) * ease;
    exit += (exitTarget - exit) * (1 - Math.exp(-delta * 9));
    draw();
    frame = requestAnimationFrame(tick);
  };

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
  };
  const observer = new ResizeObserver(() => {
    resize();
    draw();
  });

  resize();
  observer.observe(canvas);
  if (!options.reduceMotion) window.addEventListener("pointermove", onPointer, { passive: true });

  return {
    start: () => {
      if (options.reduceMotion) return draw();
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    },
    stop: () => {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    setExit: (value) => {
      if (!isStream && !options.reduceMotion) exitTarget = value;
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    },
  };
}
