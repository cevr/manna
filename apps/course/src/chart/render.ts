/// <reference types="@webgpu/types" />
/* oxlint-disable effect/noTernary, effect/noNullish, effect/noAsyncFunction, effect/noGlobals, effect/noNewPromise -- the draw path's host adapter: the browser's GPU, WebGL2 and canvas calls answer with promises, null and undefined, and a frame's arithmetic keeps plain ternaries, as the film's draw path does (.oxlintrc.json). */

/** How the chart is drawn on this device. */
export type DrawKind = 'webgpu' | 'webgl2' | '2d';

/** Floats per segment: x0 y0 x1 y1, width, style, r g b a, two spare. */
export const STRIDE = 12;

/** A surface that draws segments: the GPU's, WebGL2's, or the 2D canvas's. */
export interface Surface {
  readonly kind: DrawKind;
  readonly draw: (
    data: Float32Array,
    count: number,
    width: number,
    height: number,
    dpr: number,
  ) => void;
}

const WGSL = `
struct U { res: vec2f, dpr: f32, pad: f32 };
@group(0) @binding(0) var<uniform> u: U;
struct O {
  @builtin(position) p: vec4f,
  @location(0) lp: vec2f,
  @location(1) len: f32,
  @location(2) w: f32,
  @location(3) col: vec4f,
  @location(4) st: f32,
  @location(5) sp: vec2f,
};
@vertex fn vs(@builtin(vertex_index) vi: u32, @location(0) a: vec4f, @location(1) b: vec4f, @location(2) c: vec4f) -> O {
  let d = a.zw - a.xy;
  let L = length(d);
  var dir = vec2f(1.0, 0.0);
  if (L > 0.0001) { dir = d / L; }
  let n = vec2f(-dir.y, dir.x);
  let r = b.x * 0.5 + 1.5 / u.dpr;
  var cap = r;
  if ((b.y > 0.5 && b.y < 1.5) || b.y > 3.5) { cap = 0.0; }
  var cs = array<vec2f, 6>(vec2f(0.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(0.0, -1.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0));
  let k = cs[vi];
  let along = mix(-cap, L + cap, k.x);
  let side = k.y * r;
  let pos = a.xy + dir * along + n * side;
  var o: O;
  o.p = vec4f(pos.x / u.res.x * 2.0 - 1.0, 1.0 - pos.y / u.res.y * 2.0, 0.0, 1.0);
  o.lp = vec2f(along, side);
  o.len = L;
  o.w = b.x;
  o.col = vec4f(b.z, b.w, c.x, c.y);
  o.st = b.y;
  o.sp = pos;
  return o;
}
fn hash(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(12.9898, 78.233))) * 43758.5453); }
@fragment fn fs(o: O) -> @location(0) vec4f {
  var x = clamp(o.lp.x, 0.0, o.len);
  if ((o.st > 0.5 && o.st < 1.5) || o.st > 3.5) { x = o.lp.x; }
  let rough = (hash(floor(o.sp * 0.8)) - 0.5) * 0.3;
  let dd = length(vec2f(o.lp.x - x, o.lp.y)) + rough * step(1.2, o.w);
  var sw = 1.0;
  if (o.st < 0.5 && o.len > 90.0) { sw = 0.5 + 0.5 * smoothstep(0.0, 46.0, x); }
  let ww = o.w * sw;
  let we = max(ww, 1.0 / u.dpr);
  var a = clamp((we * 0.5 - dd) * u.dpr + 0.5, 0.0, 1.0) * (ww / we);
  if (o.st > 0.5 && o.st < 1.5) {
    let v = (o.sp.x - o.sp.y) / 4.0;
    let dist = abs(fract(v) - 0.5) * 4.0 * u.dpr;
    a = a * clamp(0.7 * u.dpr - dist + 0.5, 0.0, 1.0);
  }
  if (o.st > 1.5 && o.st < 2.5) { a = a * step(fract(o.lp.x / 7.0), 0.55); }
  if (o.st > 2.5 && o.st < 3.5) { a = a * step(fract(o.lp.x / 4.0), 0.4); }
  let grain = 0.82 + 0.18 * hash(floor(o.sp * u.dpr));
  a = a * grain;
  return vec4f(o.col.rgb * o.col.a * a, o.col.a * a);
}`;

const VS = `#version 300 es
precision highp float;
uniform vec4 u;
layout(location=0) in vec4 a;
layout(location=1) in vec4 b;
layout(location=2) in vec4 c;
out vec2 lp; out float len; out float w; out vec4 col; out float st; out vec2 sp;
void main() {
  vec2 d = a.zw - a.xy;
  float L = length(d);
  vec2 dir = L > 0.0001 ? d / L : vec2(1.0, 0.0);
  vec2 n = vec2(-dir.y, dir.x);
  float r = b.x * 0.5 + 1.5 / u.z;
  float cap = ((b.y > 0.5 && b.y < 1.5) || b.y > 3.5) ? 0.0 : r;
  int vi = gl_VertexID;
  vec2 k = vi == 0 ? vec2(0.0, -1.0) : vi == 1 ? vec2(1.0, -1.0) : vi == 2 ? vec2(1.0, 1.0) : vi == 3 ? vec2(0.0, -1.0) : vi == 4 ? vec2(1.0, 1.0) : vec2(0.0, 1.0);
  float along = mix(-cap, L + cap, k.x);
  float side = k.y * r;
  vec2 pos = a.xy + dir * along + n * side;
  gl_Position = vec4(pos.x / u.x * 2.0 - 1.0, 1.0 - pos.y / u.y * 2.0, 0.0, 1.0);
  lp = vec2(along, side); len = L; w = b.x; col = vec4(b.z, b.w, c.x, c.y); st = b.y; sp = pos;
}`;

const FS = `#version 300 es
precision highp float;
uniform vec4 u;
in vec2 lp; in float len; in float w; in vec4 col; in float st; in vec2 sp;
out vec4 o;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  float x = ((st > 0.5 && st < 1.5) || st > 3.5) ? lp.x : clamp(lp.x, 0.0, len);
  float rough = (hash(floor(sp * 0.8)) - 0.5) * 0.3;
  float dd = length(vec2(lp.x - x, lp.y)) + rough * step(1.2, w);
  float sw = (st < 0.5 && len > 90.0) ? 0.5 + 0.5 * smoothstep(0.0, 46.0, x) : 1.0;
  float ww = w * sw;
  float we = max(ww, 1.0 / u.z);
  float a = clamp((we * 0.5 - dd) * u.z + 0.5, 0.0, 1.0) * (ww / we);
  if (st > 0.5 && st < 1.5) {
    float v = (sp.x - sp.y) / 4.0;
    float dist = abs(fract(v) - 0.5) * 4.0 * u.z;
    a *= clamp(0.7 * u.z - dist + 0.5, 0.0, 1.0);
  }
  if (st > 1.5 && st < 2.5) { a *= step(fract(lp.x / 7.0), 0.55); }
  if (st > 2.5 && st < 3.5) { a *= step(fract(lp.x / 4.0), 0.4); }
  a *= 0.82 + 0.18 * hash(floor(sp * u.z));
  o = vec4(col.rgb * col.a * a, col.a * a);
}`;

/** Settles false when `work` has not settled within `ms`. */
const within = (work: Promise<boolean>, ms: number): Promise<boolean> =>
  Promise.race([work, new Promise<boolean>((done) => setTimeout(() => done(false), ms))]);

/**
 * Whether the device really inks: one segment drawn into a small texture and read back. A
 * device can hand out an adapter and take every call and still draw nothing (a lost GPU
 * process); such a device is refused, so the page falls to WebGL2.
 */
const gpuDraws = async (
  device: GPUDevice,
  pipeline: GPURenderPipeline,
  bind: GPUBindGroup,
  uniforms: GPUBuffer,
  context: GPUCanvasContext,
): Promise<boolean> => {
  const side = 8;
  device.pushErrorScope('validation');
  const target = context.getCurrentTexture();
  const segment = new Float32Array(STRIDE);
  segment.set([0, side / 2, side, side / 2, 4, 0, 0, 0, 0, 1]);
  const vertices = device.createBuffer({
    size: segment.byteLength,
    usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
  });
  const read = device.createBuffer({
    size: 256 * side,
    usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
  });
  device.queue.writeBuffer(vertices, 0, segment);
  device.queue.writeBuffer(uniforms, 0, new Float32Array([target.width, target.height, 1, 0]));
  const encoder = device.createCommandEncoder();
  const pass = encoder.beginRenderPass({
    colorAttachments: [
      {
        view: target.createView(),
        loadOp: 'clear',
        clearValue: { r: 0, g: 0, b: 0, a: 0 },
        storeOp: 'store',
      },
    ],
  });
  pass.setPipeline(pipeline);
  pass.setBindGroup(0, bind);
  pass.setVertexBuffer(0, vertices);
  pass.draw(6, 1);
  pass.end();
  encoder.copyTextureToBuffer({ texture: target }, { buffer: read, bytesPerRow: 256 }, [
    side,
    side,
  ]);
  device.queue.submit([encoder.finish()]);
  const invalid = await device.popErrorScope();
  if (invalid !== null) return false;
  const inked = await within(
    read.mapAsync(GPUMapMode.READ).then(
      () =>
        new Uint8Array(read.getMappedRange()).some((byte, index) => index % 4 === 3 && byte > 0),
      () => false,
    ),
    1500,
  );
  vertices.destroy();
  return inked;
};

const gpuSurface = async (canvas: HTMLCanvasElement): Promise<Surface | undefined> => {
  const gpu = navigator.gpu;
  if (gpu === undefined) return undefined;
  const adapter = await gpu.requestAdapter();
  if (adapter === null) return undefined;
  const device = await adapter.requestDevice();
  device.addEventListener('uncapturederror', (event) => {
    console.error(`webgpu: ${event.error.message}`);
  });
  const context = canvas.getContext('webgpu');
  if (context === null) return undefined;
  const format = gpu.getPreferredCanvasFormat();
  context.configure({
    device,
    format,
    alphaMode: 'premultiplied',
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC,
  });
  const module = device.createShaderModule({ code: WGSL });
  const blend: GPUBlendComponent = {
    srcFactor: 'one',
    dstFactor: 'one-minus-src-alpha',
    operation: 'add',
  };
  const pipeline = device.createRenderPipeline({
    layout: 'auto',
    vertex: {
      module,
      entryPoint: 'vs',
      buffers: [
        {
          arrayStride: STRIDE * 4,
          stepMode: 'instance',
          attributes: [0, 1, 2].map((index) => ({
            shaderLocation: index,
            offset: index * 16,
            format: 'float32x4' as const,
          })),
        },
      ],
    },
    fragment: {
      module,
      entryPoint: 'fs',
      targets: [{ format, blend: { color: blend, alpha: blend } }],
    },
    primitive: { topology: 'triangle-list' },
  });
  const uniforms = device.createBuffer({
    size: 16,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });
  const bind = device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: [{ binding: 0, resource: { buffer: uniforms } }],
  });
  if (!(await gpuDraws(device, pipeline, bind, uniforms, context))) {
    device.destroy();
    return undefined;
  }
  let vertices: GPUBuffer | undefined;
  let capacity = 0;
  return {
    kind: 'webgpu',
    draw: (data, count, width, height, dpr) => {
      if (count > capacity) {
        vertices?.destroy();
        capacity = Math.max(count, capacity * 2, 1024);
        vertices = device.createBuffer({
          size: capacity * STRIDE * 4,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
        });
      }
      if (count > 0 && vertices !== undefined)
        device.queue.writeBuffer(vertices, 0, data, 0, count * STRIDE);
      device.queue.writeBuffer(uniforms, 0, new Float32Array([width, height, dpr, 0]));
      const encoder = device.createCommandEncoder();
      const pass = encoder.beginRenderPass({
        colorAttachments: [
          {
            view: context.getCurrentTexture().createView(),
            loadOp: 'clear',
            clearValue: { r: 0, g: 0, b: 0, a: 0 },
            storeOp: 'store',
          },
        ],
      });
      pass.setPipeline(pipeline);
      pass.setBindGroup(0, bind);
      if (count > 0 && vertices !== undefined) {
        pass.setVertexBuffer(0, vertices);
        pass.draw(6, count);
      }
      pass.end();
      device.queue.submit([encoder.finish()]);
    },
  };
};

/** WebGL2's surface, or nothing when the canvas offers no WebGL2 context. */
const glSurface = (canvas: HTMLCanvasElement): Surface | undefined => {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false });
  if (gl === null) return undefined;
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (shader === null) return undefined;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS) !== true) return undefined;
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, VS);
  const fragment = compile(gl.FRAGMENT_SHADER, FS);
  if (vertex === undefined || fragment === undefined) return undefined;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS) !== true) return undefined;
  const uniform = gl.getUniformLocation(program, 'u');
  const vao = gl.createVertexArray();
  const buffer = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (const index of [0, 1, 2]) {
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, 4, gl.FLOAT, false, STRIDE * 4, index * 16);
    gl.vertexAttribDivisor(index, 1);
  }
  const surface: Surface = {
    kind: 'webgl2',
    draw: (data, count, width, height, dpr) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (count === 0) return;
      gl.useProgram(program);
      gl.uniform4f(uniform, width, height, dpr, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * STRIDE), gl.DYNAMIC_DRAW);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, count);
    },
  };
  const side = 8;
  const segment = new Float32Array(STRIDE);
  segment.set([0, canvas.height - side / 2, side, canvas.height - side / 2, 4, 0, 0, 0, 0, 1]);
  surface.draw(segment, 1, canvas.width, canvas.height, 1);
  const read = new Uint8Array(side * side * 4);
  gl.readPixels(0, 0, side, side, gl.RGBA, gl.UNSIGNED_BYTE, read);
  if (gl.isContextLost() || !read.some((byte, index) => index % 4 === 3 && byte > 0))
    return undefined;
  return surface;
};

const rgba = (data: Float32Array, at: number) =>
  `rgba(${String(Math.round((data[at] ?? 0) * 255))},${String(Math.round((data[at + 1] ?? 0) * 255))},${String(Math.round((data[at + 2] ?? 0) * 255))},${String(data[at + 3] ?? 1)})`;

/** A surface that draws nothing: the labels alone, when the canvas offers no context at all. */
const blankSurface: Surface = { kind: '2d', draw: () => {} };

/** The 2D canvas's surface: the same segments, stroked, hatching drawn as a light fill; the blank one when the canvas offers no 2D context. */
const flatSurface = (canvas: HTMLCanvasElement): Surface => {
  const context = canvas.getContext('2d');
  if (context === null) return blankSurface;
  return {
    kind: '2d',
    draw: (data, count, _width, _height, dpr) => {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let index = 0; index < count; index += 1) {
        const at = index * STRIDE;
        const style = data[at + 5] ?? 0;
        context.beginPath();
        context.moveTo(data[at] ?? 0, data[at + 1] ?? 0);
        context.lineTo(data[at + 2] ?? 0, data[at + 3] ?? 0);
        context.lineWidth = data[at + 4] ?? 1;
        context.strokeStyle = rgba(data, at + 6);
        context.globalAlpha = style === 1 ? 0.35 : 1;
        context.lineCap = style === 1 || style === 4 ? 'butt' : 'round';
        context.setLineDash(style === 2 ? [4, 3] : style === 3 ? [1.5, 2.5] : []);
        context.stroke();
      }
      context.globalAlpha = 1;
    },
  };
};

/**
 * The best surface this device draws with, falling from WebGPU to WebGL2 to the 2D canvas;
 * `wanted` forces one, and a forced mode the device lacks falls the same way.
 */
export const surfaceFor = async (
  canvases: () => HTMLCanvasElement,
  wanted: DrawKind | 'auto',
): Promise<{ readonly surface: Surface; readonly canvas: HTMLCanvasElement }> => {
  if (wanted === 'auto' || wanted === 'webgpu') {
    const canvas = canvases();
    const surface = await gpuSurface(canvas).catch(() => undefined);
    if (surface !== undefined) return { surface, canvas };
  }
  if (wanted !== '2d') {
    const canvas = canvases();
    const surface = glSurface(canvas);
    if (surface !== undefined) return { surface, canvas };
  }
  const canvas = canvases();
  return { surface: flatSurface(canvas), canvas };
};
