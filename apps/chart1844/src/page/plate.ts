/// <reference types="@webgpu/types" />
/* oxlint-disable effect/noTernary, effect/noNullish, effect/noAsyncFunction, effect/noGlobals, effect/noNewPromise -- the draw path's host adapter: it loads the scan and asks the browser for WebGPU, WebGL2 or a 2D canvas (promises, null and undefined), reads the frame clock, and a frame's arithmetic keeps plain ternaries, as the film's draw path does (.oxlintrc.json). */

import scanUrl from '../../sources/charts/1843.jpg?url';
import { Option } from 'effect';

import {
  between,
  fit,
  sheetRects,
  tableOf,
  toScreen,
  type Camera,
  type Rect,
  type Sheets,
} from './sheet.ts';
import type { DrawKind } from './render.ts';

/** The uniforms of a frame: the screen, the camera, the clock, the sheets and the light. */
interface Frame {
  readonly width: number;
  readonly height: number;
  readonly dpr: number;
  readonly camera: Camera;
  readonly time: number;
  readonly first: Option.Option<Rect>;
  readonly second: Option.Option<Rect>;
  readonly dark: boolean;
}

interface PlateSurface {
  readonly kind: DrawKind;
  readonly draw: (frame: Frame) => void;
}

const uniformsOf = (frame: Frame): Float32Array => {
  const none = { x: -9, y: -9, w: 0, h: 0 };
  const a = Option.getOrElse(frame.first, () => none);
  const b = Option.getOrElse(frame.second, () => none);
  return new Float32Array([
    frame.width * frame.dpr,
    frame.height * frame.dpr,
    frame.dpr,
    frame.time,
    frame.camera.x,
    frame.camera.y,
    frame.camera.s,
    frame.dark ? 1 : 0,
    a.x,
    a.y,
    a.w,
    a.h,
    b.x,
    b.y,
    b.w,
    b.h,
  ]);
};

const SHADE = `
fn hash2(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453); }
fn noise(p: vec2f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2f(1.0, 0.0)), u.x), mix(hash2(i + vec2f(0.0, 1.0)), hash2(i + vec2f(1.0, 1.0)), u.x), u.y);
}
fn sdBox(p: vec2f, b: vec2f) -> f32 { let d = abs(p) - b; return length(max(d, vec2f(0.0))) + min(max(d.x, d.y), 0.0); }
`;

const WGSL = `
struct U { res: vec2f, dpr: f32, time: f32, cam: vec3f, dark: f32, a: vec4f, b: vec4f };
@group(0) @binding(0) var<uniform> u: U;
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var tex: texture_2d<f32>;
${SHADE}
@vertex fn vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {
  var p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  return vec4f(p[vi], 0.0, 1.0);
}
fn lum(c: vec3f) -> f32 { return dot(c, vec3f(0.299, 0.587, 0.114)); }
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let px = pos.xy;
  let w = (px - u.res * 0.5) / (u.cam.z * u.dpr) + u.cam.xy;
  let size = vec2f(textureDimensions(tex, 0));
  let lod = clamp(log2(size.y / (u.cam.z * u.dpr)), 0.0, 10.0);
  let screen = px / u.res;
  let lightAt = vec2f(0.35 + 0.08 * sin(u.time * 0.05), 0.22 + 0.05 * cos(u.time * 0.04));
  let pool = 1.0 - 0.55 * smoothstep(0.0, 1.1, length((screen - lightAt) * vec2f(1.0, u.res.y / u.res.x)));
  var desk = mix(vec3f(0.78, 0.72, 0.62), vec3f(0.11, 0.095, 0.08), u.dark);
  desk = desk * (0.9 + 0.1 * noise(px / u.dpr * 0.7)) * mix(pool, pool * 0.8 + 0.1, u.dark);
  var col = desk;
  let s = 0.012;
  let da = sdBox(w - (u.a.xy + u.a.zw * 0.5) - vec2f(0.006, 0.012), u.a.zw * 0.5);
  let db = sdBox(w - (u.b.xy + u.b.zw * 0.5) - vec2f(0.006, 0.012), u.b.zw * 0.5);
  let shadow = max(exp(-max(da, 0.0) / s) * step(0.0001, u.a.w), exp(-max(db, 0.0) / s) * step(0.0001, u.b.w));
  col = col * (1.0 - 0.45 * shadow);
  let uv = (w - u.a.xy) / max(u.a.zw, vec2f(1e-6));
  let e = 1.5 / size;
  let c = textureSampleLevel(tex, samp, uv, lod).rgb;
  let lx = lum(textureSampleLevel(tex, samp, uv + vec2f(e.x, 0.0), lod).rgb) - lum(textureSampleLevel(tex, samp, uv - vec2f(e.x, 0.0), lod).rgb);
  let ly = lum(textureSampleLevel(tex, samp, uv + vec2f(0.0, e.y), lod).rgb) - lum(textureSampleLevel(tex, samp, uv - vec2f(0.0, e.y), lod).rgb);
  let fib = noise(w * vec2f(900.0, 2600.0)) - 0.5;
  let n = normalize(vec3f(-lx * 2.4 + fib * 0.08, -ly * 2.4, 1.0));
  let L = normalize(vec3f(lightAt.x - screen.x - 0.3, lightAt.y - screen.y - 0.4, 0.9));
  let diffuse = 0.84 + 0.26 * max(dot(n, L), 0.0);
  let edge = smoothstep(0.0, 0.01, min(min(uv.x, 1.0 - uv.x) * u.a.z, min(uv.y, 1.0 - uv.y)));
  var paper = c * diffuse * mix(1.0, pool * 0.25 + 0.8, 1.0) * (0.93 + 0.07 * edge);
  paper = mix(paper, paper * vec3f(1.03, 0.99, 0.92), 0.6);
  let inA = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0) * step(0.0001, u.a.w);
  col = mix(col, paper, inA);
  let ub = (w - u.b.xy) / max(u.b.zw, vec2f(1e-6));
  let inB = step(0.0, ub.x) * step(ub.x, 1.0) * step(0.0, ub.y) * step(ub.y, 1.0) * step(0.0001, u.b.w);
  let grain = noise(w * 1400.0) * 0.5 + noise(w * vec2f(300.0, 1200.0)) * 0.5;
  let sheet = vec3f(0.93, 0.885, 0.79) * (0.95 + 0.05 * grain) * (0.86 + 0.16 * pool);
  col = mix(col, sheet, inB);
  let vig = 1.0 - 0.35 * pow(length(screen - 0.5) * 1.2, 2.2);
  return vec4f(col * vig, 1.0);
}`;

const GLSL_VS = `#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const GLSL_FS = `#version 300 es
precision highp float;
uniform vec4 u0; uniform vec4 u1; uniform vec4 ua; uniform vec4 ub;
uniform sampler2D tex;
out vec4 o;
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x), u.y); }
float sdBox(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0); }
float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec2 res = u0.xy; float dpr = u0.z; float time = u0.w; vec3 cam = u1.xyz; float dark = u1.w;
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 w = (px - res * 0.5) / (cam.z * dpr) + cam.xy;
  vec2 size = vec2(textureSize(tex, 0));
  float lod = clamp(log2(size.y / (cam.z * dpr)), 0.0, 10.0);
  vec2 screen = px / res;
  vec2 lightAt = vec2(0.35 + 0.08 * sin(time * 0.05), 0.22 + 0.05 * cos(time * 0.04));
  float pool = 1.0 - 0.55 * smoothstep(0.0, 1.1, length((screen - lightAt) * vec2(1.0, res.y / res.x)));
  vec3 desk = mix(vec3(0.78, 0.72, 0.62), vec3(0.11, 0.095, 0.08), dark);
  desk = desk * (0.9 + 0.1 * noise(px / dpr * 0.7)) * mix(pool, pool * 0.8 + 0.1, dark);
  vec3 col = desk;
  float s = 0.012;
  float da = sdBox(w - (ua.xy + ua.zw * 0.5) - vec2(0.006, 0.012), ua.zw * 0.5);
  float db = sdBox(w - (ub.xy + ub.zw * 0.5) - vec2(0.006, 0.012), ub.zw * 0.5);
  float shadow = max(exp(-max(da, 0.0) / s) * step(0.0001, ua.w), exp(-max(db, 0.0) / s) * step(0.0001, ub.w));
  col = col * (1.0 - 0.45 * shadow);
  vec2 uv = (w - ua.xy) / max(ua.zw, vec2(1e-6));
  vec2 e = 1.5 / size;
  vec3 c = textureLod(tex, uv, lod).rgb;
  float lx = lum(textureLod(tex, uv + vec2(e.x, 0.0), lod).rgb) - lum(textureLod(tex, uv - vec2(e.x, 0.0), lod).rgb);
  float ly = lum(textureLod(tex, uv + vec2(0.0, e.y), lod).rgb) - lum(textureLod(tex, uv - vec2(0.0, e.y), lod).rgb);
  float fib = noise(w * vec2(900.0, 2600.0)) - 0.5;
  vec3 n = normalize(vec3(-lx * 2.4 + fib * 0.08, -ly * 2.4, 1.0));
  vec3 L = normalize(vec3(lightAt.x - screen.x - 0.3, lightAt.y - screen.y - 0.4, 0.9));
  float diffuse = 0.84 + 0.26 * max(dot(n, L), 0.0);
  float edge = smoothstep(0.0, 0.01, min(min(uv.x, 1.0 - uv.x) * ua.z, min(uv.y, 1.0 - uv.y)));
  vec3 paper = c * diffuse * (0.93 + 0.07 * edge);
  paper = mix(paper, paper * vec3(1.03, 0.99, 0.92), 0.6);
  float inA = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0) * step(0.0001, ua.w);
  col = mix(col, paper, inA);
  vec2 vb = (w - ub.xy) / max(ub.zw, vec2(1e-6));
  float inB = step(0.0, vb.x) * step(vb.x, 1.0) * step(0.0, vb.y) * step(vb.y, 1.0) * step(0.0001, ub.w);
  float grain = noise(w * 1400.0) * 0.5 + noise(w * vec2(300.0, 1200.0)) * 0.5;
  vec3 sheet = vec3(0.93, 0.885, 0.79) * (0.95 + 0.05 * grain) * (0.86 + 0.16 * pool);
  col = mix(col, sheet, inB);
  float vig = 1.0 - 0.35 * pow(length(screen - 0.5) * 1.2, 2.2);
  o = vec4(col * vig, 1.0);
}`;

/** The scan at every mip level, halving down to a pixel. */
const levelsOf = async (image: ImageBitmap): Promise<ReadonlyArray<ImageBitmap>> => {
  const sizes: Array<readonly [number, number]> = [];
  let w = image.width;
  let h = image.height;
  while (w > 1 || h > 1) {
    w = Math.max(1, w >> 1);
    h = Math.max(1, h >> 1);
    sizes.push([w, h]);
  }
  const smaller = await Promise.all(
    sizes.map(([width, height]) =>
      createImageBitmap(image, { resizeWidth: width, resizeHeight: height, resizeQuality: 'high' }),
    ),
  );
  return [image, ...smaller];
};

/** Settles false when `work` has not settled within `ms`. */
const within = (work: Promise<boolean>, ms: number): Promise<boolean> =>
  Promise.race([work, new Promise<boolean>((done) => setTimeout(() => done(false), ms))]);

/**
 * Whether the canvas really takes paint: its texture cleared to red and read back. A device can
 * hand out an adapter and take every call and still paint nothing (a lost GPU process); such a
 * device is refused, so the plate falls to WebGL2.
 */
const canvasTakes = async (device: GPUDevice, context: GPUCanvasContext): Promise<boolean> => {
  device.pushErrorScope('validation');
  const target = context.getCurrentTexture();
  const read = device.createBuffer({
    size: 256,
    usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
  });
  const encoder = device.createCommandEncoder();
  const pass = encoder.beginRenderPass({
    colorAttachments: [
      {
        view: target.createView(),
        loadOp: 'clear',
        clearValue: { r: 1, g: 1, b: 1, a: 1 },
        storeOp: 'store',
      },
    ],
  });
  pass.end();
  encoder.copyTextureToBuffer({ texture: target }, { buffer: read, bytesPerRow: 256 }, [1, 1]);
  device.queue.submit([encoder.finish()]);
  if ((await device.popErrorScope()) !== null) return false;
  return within(
    read.mapAsync(GPUMapMode.READ).then(
      () => new Uint8Array(read.getMappedRange()).slice(0, 4).every((byte) => byte > 200),
      () => false,
    ),
    1500,
  );
};

const gpuPlate = async (
  canvas: HTMLCanvasElement,
  image: ImageBitmap,
): Promise<PlateSurface | undefined> => {
  const gpu = navigator.gpu;
  if (gpu === undefined) return undefined;
  const adapter = await gpu.requestAdapter();
  if (adapter === null) return undefined;
  const device = await adapter.requestDevice();
  const context = canvas.getContext('webgpu');
  if (context === null) return undefined;
  const format = gpu.getPreferredCanvasFormat();
  context.configure({
    device,
    format,
    alphaMode: 'opaque',
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC,
  });
  if (!(await canvasTakes(device, context))) {
    device.destroy();
    return undefined;
  }
  device.pushErrorScope('validation');
  const levels = await levelsOf(image);
  const texture = device.createTexture({
    size: [image.width, image.height],
    mipLevelCount: levels.length,
    format: 'rgba8unorm',
    usage:
      GPUTextureUsage.TEXTURE_BINDING |
      GPUTextureUsage.COPY_DST |
      GPUTextureUsage.RENDER_ATTACHMENT,
  });
  levels.forEach((level, mipLevel) =>
    device.queue.copyExternalImageToTexture({ source: level }, { texture, mipLevel }, [
      level.width,
      level.height,
    ]),
  );
  const module = device.createShaderModule({ code: WGSL });
  const pipeline = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module, entryPoint: 'vs' },
    fragment: { module, entryPoint: 'fs', targets: [{ format }] },
    primitive: { topology: 'triangle-list' },
  });
  const uniforms = device.createBuffer({
    size: 64,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });
  const sampler = device.createSampler({
    magFilter: 'linear',
    minFilter: 'linear',
    mipmapFilter: 'linear',
    addressModeU: 'clamp-to-edge',
    addressModeV: 'clamp-to-edge',
  });
  const bind = device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: [
      { binding: 0, resource: { buffer: uniforms } },
      { binding: 1, resource: sampler },
      { binding: 2, resource: texture.createView() },
    ],
  });
  const draw = (frame: Frame) => {
    device.queue.writeBuffer(uniforms, 0, uniformsOf(frame));
    const encoder = device.createCommandEncoder();
    const pass = encoder.beginRenderPass({
      colorAttachments: [
        {
          view: context.getCurrentTexture().createView(),
          loadOp: 'clear',
          clearValue: { r: 0, g: 0, b: 0, a: 1 },
          storeOp: 'store',
        },
      ],
    });
    pass.setPipeline(pipeline);
    pass.setBindGroup(0, bind);
    pass.draw(3);
    pass.end();
    device.queue.submit([encoder.finish()]);
  };
  const failed = await device.popErrorScope();
  if (failed !== null) return undefined;
  return { kind: 'webgpu', draw };
};

const glPlate = (canvas: HTMLCanvasElement, image: ImageBitmap): PlateSurface | undefined => {
  const gl = canvas.getContext('webgl2', { antialias: false, preserveDrawingBuffer: false });
  if (gl === null) return undefined;
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (shader === null) return undefined;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS) !== true) return undefined;
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, GLSL_VS);
  const fragment = compile(gl.FRAGMENT_SHADER, GLSL_FS);
  if (vertex === undefined || fragment === undefined) return undefined;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS) !== true) return undefined;
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const names = ['u0', 'u1', 'ua', 'ub'].map((name) => gl.getUniformLocation(program, name));
  const vao = gl.createVertexArray();
  return {
    kind: 'webgl2',
    draw: (frame) => {
      const u = uniformsOf(frame);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      names.forEach((name, index) =>
        gl.uniform4f(
          name,
          u[index * 4] ?? 0,
          u[index * 4 + 1] ?? 0,
          u[index * 4 + 2] ?? 0,
          u[index * 4 + 3] ?? 0,
        ),
      );
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
};

/**
 * The 2D canvas's plate: the scan drawn under the camera from the smallest of its halvings that
 * still fills the sheet, a shadow under each sheet (cast by a plain rectangle, which is cheap) and a
 * pool of light.
 */
const flatPlate = (canvas: HTMLCanvasElement, levels: ReadonlyArray<ImageBitmap>): PlateSurface => {
  const context = canvas.getContext('2d');
  const levelFor = (pixels: number) =>
    levels.findLast((level) => level.width >= pixels) ?? levels[0];
  return {
    kind: '2d',
    draw: (frame) => {
      if (context === null) return;
      const { width, height, dpr, camera } = frame;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = frame.dark ? '#1c1814' : '#c9bda7';
      context.fillRect(0, 0, width, height);
      const at = (rect: Rect) => {
        const p = toScreen(camera, width, height, rect.x, rect.y);
        return { x: p.x, y: p.y, w: rect.w * camera.s, h: rect.h * camera.s };
      };
      context.save();
      context.shadowColor = 'rgba(40, 28, 12, 0.45)';
      context.shadowBlur = 24;
      context.shadowOffsetY = 10;
      for (const rect of [...Option.toArray(frame.second), ...Option.toArray(frame.first)]) {
        const r = at(rect);
        context.fillStyle = '#ede2c9';
        context.fillRect(r.x, r.y, r.w, r.h);
      }
      context.restore();
      for (const rect of Option.toArray(frame.first)) {
        const r = at(rect);
        const level = levelFor(r.w * dpr);
        if (level === undefined) continue;
        context.imageSmoothingQuality = 'high';
        context.drawImage(level, r.x, r.y, r.w, r.h);
      }
      const light = context.createRadialGradient(
        width * 0.35,
        height * 0.2,
        0,
        width * 0.35,
        height * 0.2,
        Math.max(width, height),
      );
      light.addColorStop(0, 'rgba(255, 244, 220, 0.10)');
      light.addColorStop(1, 'rgba(30, 20, 8, 0.35)');
      context.fillStyle = light;
      context.fillRect(0, 0, width, height);
    },
  };
};

/** The chart's sheets on the table, lit, with a camera that drifts, flies and is dragged. */
export interface Plate {
  readonly kind: DrawKind;
  readonly sheets: (sheets: Sheets) => void;
  readonly fitAll: (instant?: boolean) => void;
  readonly flyTo: (rect: Rect, instant?: boolean) => Promise<void>;
  readonly screenOf: (rect: Rect) => Rect;
  readonly camera: () => Camera;
  readonly drift: (on: boolean) => void;
  readonly pan: (dx: number, dy: number) => void;
  readonly zoom: (factor: number, x: number, y: number) => void;
  readonly inset: (right: number, bottom: number) => void;
  readonly still: () => boolean;
  readonly destroy: () => void;
}

const darkNow = () => window.matchMedia('(prefers-color-scheme: dark)').matches;
const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);

/**
 * Mounts the plate on `host`, the scan loaded as an image (so a page that may show images but not
 * fetch them still has it): a canvas the sheets are drawn on, and `world`, the layer the
 * boxes and the 1850 redrawing ride on, moved with the camera (1000 CSS pixels to a sheet's height).
 */
export const mountPlate = async (
  host: HTMLElement,
  world: HTMLElement,
  options: { readonly draw: DrawKind | 'auto'; readonly reduced: boolean; readonly sheets: Sheets },
): Promise<Plate> => {
  const scan = new Image();
  scan.decoding = 'async';
  scan.src = scanUrl;
  await scan.decode();
  const image = await createImageBitmap(scan);
  const made = (): HTMLCanvasElement => {
    host.querySelector('canvas')?.remove();
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    host.prepend(canvas);
    return canvas;
  };
  let canvas = made();
  let surface: PlateSurface | undefined;
  if (options.draw === 'auto' || options.draw === 'webgpu')
    surface = await gpuPlate(canvas, image).catch(() => undefined);
  if (surface === undefined && options.draw !== '2d') {
    canvas = made();
    surface = glPlate(canvas, image);
  }
  if (surface === undefined) {
    canvas = made();
    surface = flatPlate(canvas, await levelsOf(image));
  }
  const drawn: PlateSurface = surface;
  let sheets = options.sheets;
  let width = 1;
  let height = 1;
  let dpr = 1;
  const port = { right: 0, bottom: 0 };
  let camera: Camera = { x: 0.37, y: 0.5, s: 600 };
  let flight:
    | { from: Camera; to: Camera; started: number; ms: number; done: () => void }
    | undefined;
  let drifting = false;
  const born = performance.now();
  let frame = 0;
  let dark = darkNow();

  const viewW = () => Math.max(1, width - port.right);
  const viewH = () => Math.max(1, height - port.bottom);
  const whole = (): Camera => {
    const table = tableOf(sheets);
    const pad = Math.min(48, width * 0.06);
    const shown = fit(table, viewW(), viewH(), pad);
    return {
      ...shown,
      x: shown.x + port.right / 2 / shown.s,
      y: shown.y + port.bottom / 2 / shown.s,
    };
  };
  const place = () => {
    const k = camera.s / 1000;
    world.style.setProperty('--k', String(k));
    world.style.transform = `translate(${String(width / 2 - camera.x * camera.s)}px, ${String(height / 2 - camera.y * camera.s)}px) scale(${String(k)})`;
  };
  const paint = (now: number) => {
    frame = 0;
    if (flight !== undefined) {
      const k = Math.min(1, (now - flight.started) / flight.ms);
      camera = between(flight.from, flight.to, easeInOut(k));
      if (k >= 1) {
        const done = flight.done;
        flight = undefined;
        done();
      }
    } else if (drifting && !options.reduced) {
      const base = whole();
      const t = (now - born) / 1000;
      const push = 1 + 0.18 * (1 - Math.exp(-t / 22));
      camera = {
        x: base.x + 0.02 * Math.sin(t / 17),
        y: base.y - 0.03 * (push - 1),
        s: base.s * push,
      };
    }
    const rects = sheetRects(sheets);
    drawn.draw({
      width,
      height,
      dpr,
      camera,
      time: (now - born) / 1000,
      first: rects['1843'],
      second: rects['1850'],
      dark,
    });
    place();
    if (flight !== undefined || (drifting && !options.reduced)) schedule();
  };
  const schedule = () => {
    if (frame !== 0) return;
    frame = requestAnimationFrame(paint);
  };
  const resize = () => {
    const box = host.getBoundingClientRect();
    width = Math.max(1, Math.round(box.width));
    height = Math.max(1, Math.round(box.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${String(width)}px`;
    canvas.style.height = `${String(height)}px`;
    schedule();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  camera = whole();
  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  const onScheme = () => {
    dark = scheme.matches;
    schedule();
  };
  scheme.addEventListener('change', onScheme);

  const flyTo = (rect: Rect, instant = false) =>
    new Promise<void>((done) => {
      drifting = false;
      const pad = Math.min(80, Math.min(viewW(), viewH()) * 0.12);
      const shown = fit(rect, viewW(), viewH(), pad);
      const target = {
        ...shown,
        x: shown.x + port.right / 2 / shown.s,
        y: shown.y + port.bottom / 2 / shown.s,
      };
      if (instant || options.reduced) {
        camera = target;
        flight = undefined;
        schedule();
        done();
        return;
      }
      flight = { from: camera, to: target, started: performance.now(), ms: 900, done };
      schedule();
    });

  return {
    kind: drawn.kind,
    sheets: (next) => {
      sheets = next;
      void flyTo(tableOf(next));
    },
    fitAll: (instant = false) => {
      void flyTo(tableOf(sheets), instant);
    },
    flyTo,
    screenOf: (rect) => {
      const p = toScreen(camera, width, height, rect.x, rect.y);
      return { x: p.x, y: p.y, w: rect.w * camera.s, h: rect.h * camera.s };
    },
    camera: () => camera,
    drift: (on) => {
      drifting = on;
      schedule();
    },
    pan: (dx, dy) => {
      drifting = false;
      flight = undefined;
      camera = { ...camera, x: camera.x - dx / camera.s, y: camera.y - dy / camera.s };
      schedule();
    },
    zoom: (factor, x, y) => {
      drifting = false;
      flight = undefined;
      const s = Math.min(40000, Math.max(whole().s * 0.6, camera.s * factor));
      const wx = (x - width / 2) / camera.s + camera.x;
      const wy = (y - height / 2) / camera.s + camera.y;
      camera = { x: wx - (x - width / 2) / s, y: wy - (y - height / 2) / s, s };
      schedule();
    },
    inset: (right, bottom) => {
      port.right = right;
      port.bottom = bottom;
      schedule();
    },
    still: () => frame === 0 && flight === undefined && (!drifting || options.reduced),
    destroy: () => {
      observer.disconnect();
      scheme.removeEventListener('change', onScheme);
      if (frame !== 0) cancelAnimationFrame(frame);
    },
  };
};
