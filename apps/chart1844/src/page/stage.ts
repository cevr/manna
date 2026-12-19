/* oxlint-disable effect/noTernary, effect/noNullish, effect/noGlobals, effect/noAsyncFunction -- the draw path's host adapter: it reads the frame clock and the canvas's surface (a promise) from the browser, and a frame's arithmetic keeps plain ternaries and `?? default`, as the film's draw path does (.oxlintrc.json). */

import {
  approach,
  between,
  frameFor,
  openingOf,
  poseFor,
  zoomFor,
  type Frame,
  type Pose,
  type Viewport,
} from './camera.ts';
import { layout, type Layout, type View } from './layout.ts';
import { entries, type Hand } from './records.ts';
import { surfaceFor, STRIDE, type DrawKind, type Surface } from './render.ts';
import {
  angleOf,
  eased,
  farthest,
  funnelOf,
  slideRoomOf,
  knotOf,
  project,
  strokes,
  tickMarks,
  type Ink,
  type Stroke,
} from './scene.ts';
import { CREATION, END } from './time.ts';
import type { Draw } from './url.ts';

/** What the camera looks at and which records are lit; the rest are drawn faint. */
export interface Focus {
  readonly from: number;
  readonly to: number;
  readonly highlight: ReadonlyArray<string>;
}

/** What the stage tells the page. */
export interface StageEvents {
  readonly select: (id: string) => void;
  readonly turned: () => void;
}

/** The chart's stage: the drawing and its labels, with a camera, a turn between views, and the ink drawing itself. */
export interface Stage {
  readonly kind: DrawKind;
  readonly show: (view: View) => void;
  readonly turn: (from: View, to: View) => void;
  readonly focus: (from: Focus, to?: Focus, k?: number) => void;
  readonly select: (id: string) => void;
  readonly interactive: (on: boolean) => void;
  readonly inset: (right: number, bottom: number, top?: number) => void;
  readonly trace: (id: string) => void;
  readonly locate: (t: number, id?: string) => { readonly x: number; readonly y: number };
  readonly reveal: (on: boolean) => void;
  readonly reach: () => { readonly farthest: number; readonly rule: number; readonly view: View };
  /** Whether the stage has stopped moving: no frame is waiting to be drawn. */
  readonly still: () => boolean;
  readonly destroy: () => void;
}

type Palette = Record<Ink, readonly [number, number, number, number]>;

const readPalette = (host: HTMLElement): Palette => {
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const style = getComputedStyle(host);
  const read = (ink: Ink): readonly [number, number, number, number] => {
    if (probe === null) return [0, 0, 0, 1];
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = '#000';
    probe.fillStyle = style.getPropertyValue(`--ink-${ink}`).trim() || '#000';
    probe.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0, a = 255] = probe.getImageData(0, 0, 1, 1).data;
    return [r / 255, g / 255, b / 255, a / 255];
  };
  return {
    ink: read('ink'),
    hair: read('hair'),
    rule: read('rule'),
    miller: read('miller'),
    snow: read('snow'),
    later: read('later'),
  };
};

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** How far across a turned label's foot stands from where it is placed: a name fills its line's height, a year on the ruler stands clear of the ticks. */
const offsetOf = (label: { readonly kind: string }, font: number, line: Lines) => {
  if (label.kind === 'tick') return font + 3;
  if (label.kind === 'band') return line.band;
  return line.name;
};

/** How tall a name and a band's name stand across the axis. */
interface Lines {
  readonly name: number;
  readonly band: number;
}

/**
 * The box a label of `size` takes on the stage where `transformOf` puts it: across then along
 * in the scroll view, turned a quarter in the plumb view (its years and the verse stand upright).
 */
const boxOf = (
  label: Label,
  of: View,
  along: number,
  across: number,
  font: number,
  line: Lines,
  size: { readonly w: number; readonly h: number },
) => {
  if (of === 'scroll') return { x0: along, x1: along + size.w, y0: across, y1: across + size.h };
  if (label.kind === 'past' || label.kind === 'year')
    return { x0: across, x1: across + size.w, y0: along, y1: along + size.h };
  const x = across + offsetOf(label, font, line);
  return { x0: x - size.h, x1: x, y0: along, y1: along + size.w };
};

/** Where a label stands on the stage: along x in the scroll; in the plumb lines turned to run down beside its line. */
const transformOf = (
  label: Label,
  of: View,
  along: number,
  across: number,
  font: number,
  line: Lines,
) => {
  if (of === 'scroll') return `translate(${String(along)}px, ${String(across)}px)`;
  if (label.kind === 'past' || label.kind === 'year')
    return `translate(${String(across)}px, ${String(along)}px)`;
  return `translate(${String(across + offsetOf(label, font, line))}px, ${String(along)}px) rotate(90deg)`;
};

/** The year ruler stays at the edge of the stage when the camera moves across the lanes. */
const pinned = (stroke: Stroke) => stroke.owner === 'ruler';
const PINNED = new Set(['tick', 'past', 'year']);
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

interface Label {
  readonly key: string;
  readonly text: string;
  readonly a: number;
  readonly c: number;
  readonly kind: 'family' | 'chip' | 'band' | 'tick' | 'past' | 'year';
  readonly id: string;
  readonly hand: Hand | '';
  readonly long: number;
  readonly title: string;
  readonly family: string;
  readonly room: number;
}

/** Mounts the stage in `host`, drawing with `draw` (or the best the device has). */
export const mountStage = async (
  host: HTMLElement,
  options: {
    readonly draw: Draw;
    readonly reduced: boolean;
    readonly view: View;
    readonly past: string;
    readonly pastRef: string;
  },
  events: StageEvents,
): Promise<Stage> => {
  const layer = document.createElement('div');
  layer.className = 'stage-ink';
  host.append(layer);
  const made = await surfaceFor(() => {
    layer.replaceChildren();
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    layer.append(canvas);
    return canvas;
  }, options.draw);
  const surface: Surface = made.surface;
  const canvas = made.canvas;
  const labels = document.createElement('div');
  labels.className = 'stage-labels';
  host.append(labels);
  host.dataset['draw'] = surface.kind;

  let palette = readPalette(host);
  let width = 0;
  let height = 0;
  let dpr = 1;
  let view: View = options.view;
  let turning: { from: View; to: View; started: number } | undefined;
  const port = { top: 0, right: 0, bottom: 0 };
  let trace = { id: '', from: 0 };
  let lastPose: { placed: Layout; cam: Pose; of: View } | undefined;
  const frames: Record<View, Frame> = {
    scroll: { u0: 0, span: 1, c: 0 },
    plumb: { u0: 0, span: 1, c: 0 },
  };
  const targets: Record<View, Frame> = {
    scroll: { u0: 0, span: 1, c: 0 },
    plumb: { u0: 0, span: 1, c: 0 },
  };
  let lit = new Set<string>();
  let selected = '';
  let interactive = false;
  let revealFrom = options.reduced ? -10 : performance.now();
  let revealOn = !options.reduced;
  let last = performance.now();
  let dirty = true;
  let lastReach = { farthest: 0, rule: 0, view };
  const buffer = { data: new Float32Array(4096 * STRIDE) };
  const nodes = new Map<string, HTMLElement>();
  const bases: Partial<Record<View, Layout>> = {};

  const viewport = (): Viewport => ({
    width,
    height,
    top: port.top,
    right: port.right,
    bottom: port.bottom,
  });
  const topOf = (of: View) => (of === 'scroll' ? port.top : 0);
  const base = (of: View): Layout => {
    const cached = bases[of];
    if (cached !== undefined) return cached;
    const { density } = openingOf(entries, of, width, height);
    const made = layout(entries, { view: of, width, height, density });
    bases[of] = made;
    return made;
  };
  const roomOf = (of: View) =>
    of === 'scroll' ? width - port.right : height - port.top - port.bottom;
  const placedFor = (of: View, frame: Frame): Layout => {
    const zoom = zoomFor(base(of), frame, viewport());
    const room = roomOf(of);
    const full = of === 'scroll' ? width : height;
    return zoom === 1 && room >= full
      ? base(of)
      : layout(entries, { view: of, width, height, zoom, room, density: base(of).density });
  };

  const acrossOf = (of: View, ids: ReadonlyArray<string>): number => {
    const placed = base(of);
    const hits = placed.lines.flatMap((line) =>
      line.members.filter((m) => ids.includes(m.id)).map((m) => m.across),
    );
    const bandHits = placed.bands
      .filter((band) => ids.includes(band.id))
      .map((band) => (band.box.c0 + band.box.c1) / 2);
    const all = [...hits, ...bandHits];
    if (all.length === 0) return placed.across / 2;
    return (Math.min(...all) + Math.max(...all)) / 2;
  };

  const frameOf = (of: View, focus: Focus): Frame =>
    frameFor(base(of).scale, focus.from, focus.to, acrossOf(of, focus.highlight));

  const resize = () => {
    const box = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(box.width));
    const h = Math.max(1, Math.round(box.height));
    if (w === width && h === height) return;
    width = w;
    height = h;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${String(w)}px`;
    canvas.style.height = `${String(h)}px`;
    delete bases.scroll;
    delete bases.plumb;
    dirty = true;
  };
  resize();
  const observer = new ResizeObserver(() => {
    resize();
    schedule();
  });
  observer.observe(host);

  const revealAt = (now: number) => (revealOn ? clamp01((now - revealFrom) / 3600) : 1);

  const strokeAlpha = (stroke: Stroke) => {
    if (lit.size === 0) return stroke.alpha;
    if (
      stroke.owner === 'frame' ||
      stroke.owner === 'ruler' ||
      stroke.owner === 'rule' ||
      stroke.owner === 'rows'
    )
      return stroke.alpha;
    return lit.has(stroke.owner) || stroke.owner === selected ? stroke.alpha : stroke.alpha * 0.22;
  };

  const labelsOf = (placed: Layout, from: number, to: number): ReadonlyArray<Label> => {
    const out: Label[] = [];
    for (const line of placed.lines) {
      const room = slideRoomOf(placed, line);
      out.push({
        key: `fam-${line.family}`,
        text: line.label,
        a: line.labelBox.a0,
        c: line.labelBox.c0,
        kind: 'family',
        id: '',
        hand: '',
        long: 0,
        title: '',
        family: line.family,
        room,
      });
      for (const member of line.members) {
        const entry = entries.find((each) => each.id === member.id);
        out.push({
          key: `chip-${member.id}`,
          text: member.mark,
          a: member.chip.a0,
          c: member.chip.c0,
          kind: 'chip',
          id: member.id,
          hand: member.hand,
          long: 0,
          title: entry?.title ?? member.id,
          family: line.family,
          room,
        });
      }
    }
    for (const band of placed.bands) {
      out.push({
        key: `band-${band.id}`,
        text: band.label,
        a: band.labelBox.a0,
        c: band.labelBox.c0,
        kind: 'band',
        id: band.id,
        hand: band.hand,
        long: band.labelBox.a1 - band.labelBox.a0,
        title: band.label,
        family: '',
        room: 0,
      });
    }
    for (const tick of tickMarks(placed, from, to)) {
      out.push({
        key: `tick-${tick.label}`,
        text: tick.label,
        a: placed.along(tick.t),
        c: 2,
        kind: 'tick',
        id: '',
        hand: '',
        long: 0,
        title: '',
        family: '',
        room: 0,
      });
    }
    out.push({
      key: 'year',
      text: '1844',
      a: placed.rule + 8,
      c: 2,
      kind: 'year',
      id: '',
      hand: '',
      long: 0,
      title: '',
      family: '',
      room: 0,
    });
    out.push({
      key: 'past',
      text: `\u201C${options.past}\u201D`,
      a: placed.rule + 14,
      c: placed.ruler.c1 + 6,
      kind: 'past',
      id: '',
      hand: '',
      long: placed.endZone - 24,
      title: '',
      family: '',
      room: 0,
    });
    return out;
  };

  const nodeFor = (label: Label): HTMLElement => {
    const found = nodes.get(label.key);
    if (found !== undefined) return found;
    const node =
      label.kind === 'chip' || label.kind === 'band'
        ? document.createElement('button')
        : document.createElement('span');
    node.className = `lbl lbl-${label.kind}`;
    node.textContent = label.text;
    if (label.kind === 'past') {
      const ref = document.createElement('span');
      ref.className = 'past-ref';
      ref.textContent = options.pastRef;
      node.append(ref);
    }
    if (node instanceof HTMLButtonElement) {
      node.type = 'button';
      node.dataset['id'] = label.id;
      node.dataset['hand'] = label.hand;
      node.setAttribute('aria-label', label.title);
      node.addEventListener('click', () => events.select(label.id));
      node.addEventListener('focus', () => ensureVisible(label.id));
    } else {
      node.setAttribute('aria-hidden', 'true');
    }
    labels.append(node);
    nodes.set(label.key, node);
    return node;
  };

  const sizes = new Map<string, { readonly w: number; readonly h: number }>();
  /** A label's laid-out size, read once: its words never change. */
  const sizeOf = (key: string, node: HTMLElement) => {
    const known = sizes.get(key);
    if (known !== undefined && known.w > 0) return known;
    const measured = { w: node.offsetWidth, h: node.offsetHeight };
    sizes.set(key, measured);
    return measured;
  };

  const ensureVisible = (id: string) => {
    if (!interactive) return;
    const entry = entries.find((each) => each.id === id);
    if (entry === undefined || entry.span._tag === 'None') return;
    const { start, end } = entry.span.value;
    const placed = base(view);
    const frame = targets[view];
    const u0 = placed.scale.u(start);
    const u1 = placed.scale.u(end);
    const inside = u0 >= frame.u0 && u0 <= frame.u0 + frame.span;
    const c = acrossOf(view, [id]);
    targets[view] = inside
      ? { ...frame, c }
      : { ...frame, u0: Math.min(Math.max(0, u0 - frame.span * 0.1), 1 - frame.span), c };
    if (u1 - u0 > frame.span && !inside)
      targets[view] = { ...targets[view], u0: Math.max(0, u0 - frame.span * 0.05) };
    schedule();
  };

  const paintLabel = (node: HTMLElement, label: Label, shown: boolean) => {
    node.style.opacity = shown ? '' : '0';
    node.style.pointerEvents = shown ? '' : 'none';
    if (label.id !== '') {
      node.dataset['lit'] =
        lit.size === 0 || lit.has(label.id) || label.id === selected ? 'yes' : 'no';
      node.dataset['selected'] = label.id === selected ? 'yes' : 'no';
    }
    if (label.kind === 'band')
      node.style.setProperty('--long', `${String(Math.max(18, label.long))}px`);
    if (label.kind === 'past')
      node.style.setProperty('--long', `${String(Math.max(48, label.long))}px`);
  };

  const placeLabels = (
    placed: Layout,
    cam: { a: number; c: number },
    of: View,
    visible: boolean,
    reveal: number,
  ) => {
    const seen = new Set<string>();
    const lines: Lines = { name: placed.line, band: placed.bandLine };
    const type = [placed.font, placed.line, placed.bandLine].join('/');
    if (labels.dataset['type'] !== type) {
      labels.dataset['type'] = type;
      labels.style.setProperty('--lbl-font', `${String(placed.font)}px`);
      labels.style.setProperty('--lbl-line', `${String(placed.line)}px`);
      labels.style.setProperty('--band-line', `${String(placed.bandLine)}px`);
      sizes.clear();
    }
    const from = clamp01(cam.a / placed.axisPx - 0.02);
    const to = clamp01((cam.a + (of === 'scroll' ? width : height)) / placed.axisPx + 0.02);
    const total = placed.rule;
    const all = labelsOf(placed, from, to);
    const safe = {
      x0: 0,
      x1: width - port.right,
      y0: port.top,
      y1: height - port.bottom,
    };
    const lead = of === 'plumb' ? port.top : 0;
    const covering = [...document.querySelectorAll('[data-cover]')];
    const frame = covering.length > 0 ? host.getBoundingClientRect() : new DOMRect();
    const covers = covering.map((cover) => {
      const r = cover.getBoundingClientRect();
      return {
        x0: r.left - frame.left,
        x1: r.right - frame.left,
        y0: r.top - frame.top,
        y1: r.bottom - frame.top,
      };
    });
    const familyStart = new Map(
      all
        .filter((label) => label.kind === 'family')
        .map((label) => [label.family, label.a] as const),
    );
    for (const label of all) {
      seen.add(label.key);
      const node = nodeFor(label);
      const slide =
        label.family === ''
          ? 0
          : Math.min(
              label.room,
              Math.max(0, cam.a + lead + 10 - (familyStart.get(label.family) ?? label.a)),
            );
      const along = label.a + slide - cam.a;
      const top = topOf(of);
      const across = PINNED.has(label.kind) ? label.c + top : label.c - cam.c;
      const clear = PINNED.has(label.kind) || across >= placed.ruler.c1 + 2 + top;
      if (label.kind === 'band') {
        node.style.setProperty('--long', `${String(Math.max(18, label.long))}px`);
        sizes.delete(`${of}:${label.key}`);
      }
      const box = boxOf(
        label,
        of,
        along,
        across,
        placed.font,
        lines,
        sizeOf(`${of}:${label.key}`, node),
      );
      const inside =
        box.x0 >= safe.x0 &&
        box.x1 <= safe.x1 &&
        box.y0 >= safe.y0 &&
        box.y1 <= safe.y1 &&
        !covers.some((c) => box.x0 < c.x1 && box.x1 > c.x0 && box.y0 < c.y1 && box.y1 > c.y0);
      paintLabel(
        node,
        label,
        inside && clear && visible && reveal >= clamp01(label.a / Math.max(1, total)) * 0.85,
      );
      node.style.transform = transformOf(label, of, along, across, placed.font, lines);
    }
    for (const [key, node] of nodes) {
      if (!seen.has(key)) {
        node.remove();
        nodes.delete(key);
      }
    }
  };

  const write = (
    count: number,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    stroke: Stroke,
    alpha: number,
  ) => {
    if (count >= buffer.data.length / STRIDE) {
      const grown = new Float32Array(buffer.data.length * 2);
      grown.set(buffer.data);
      buffer.data = grown;
    }
    const at = count * STRIDE;
    const [r, g, b, a] = palette[stroke.ink];
    const width = stroke.owner === selected ? stroke.width * 1.7 : stroke.width;
    buffer.data.set([x0, y0, x1, y1, width, stroke.style, r, g, b, a * alpha, 0, 0], at);
  };

  const growth = (stroke: Stroke, total: number, reveal: number) => {
    if (reveal >= 1) return 1;
    const delay = (Math.min(stroke.a0, stroke.a1) / Math.max(1, total)) * 0.72;
    return clamp01((reveal - delay) / 0.26);
  };

  type Placed = ReadonlyMap<View, Layout>;
  type Posed = ReadonlyMap<View, Pose>;

  const spanOf = (placed: Layout, owner: string) => {
    for (const line of placed.lines)
      for (const member of line.members)
        if (member.id === owner) return { a0: member.s0, a1: member.s1 };
    const band = placed.bands.find((each) => each.id === owner);
    return band === undefined ? undefined : { a0: band.box.a0, a1: band.box.a1 };
  };

  const traced = (placed: Layout, stroke: Stroke, now: number) => {
    if (stroke.owner !== trace.id || options.reduced) return 1;
    const span = spanOf(placed, stroke.owner);
    if (span === undefined) return 1;
    const head = span.a0 + (span.a1 - span.a0) * eased(clamp01((now - trace.from) / 1400));
    const a0 = Math.min(stroke.a0, stroke.a1);
    const a1 = Math.max(stroke.a0, stroke.a1);
    if (a1 - a0 < 0.5) return head >= a0 ? 1 : 0;
    return clamp01((head - a0) / (a1 - a0));
  };

  const gatherOf = (placed: Layout, cam: Pose, of: View) => {
    const seen = cam.a + (of === 'scroll' ? width - port.right : height - port.bottom);
    const funnel = funnelOf(placed);
    return eased(clamp01((seen - (placed.rule - funnel)) / funnel));
  };

  const drawStill = (placedBy: Placed, camBy: Posed, reveal: number, now: number) => {
    const placed = placedBy.get(view) ?? base(view);
    const cam = camBy.get(view) ?? { a: 0, c: 0 };
    lastPose = { placed, cam, of: view };
    const angle = view === 'plumb' ? Math.PI : 0;
    const from = clamp01(cam.a / placed.axisPx - 0.02);
    const to = clamp01((cam.a + Math.max(width, height)) / placed.axisPx + 0.02);
    const top = topOf(view);
    let count = 0;
    const drawnStrokes: Stroke[] = [];
    for (const stroke of strokes(placed, from, to, gatherOf(placed, cam, view))) {
      const grow = Math.min(growth(stroke, placed.rule, reveal), traced(placed, stroke, now));
      if (grow <= 0) continue;
      let a1 = lerp(stroke.a0, stroke.a1, grow);
      let c1 = lerp(stroke.c0, stroke.c1, grow);
      let a0 = stroke.a0;
      let c0 = stroke.c0;
      const cc = pinned(stroke) ? -top : cam.c;
      const limit = placed.ruler.c1 + 2 + top + cc;
      if (!pinned(stroke)) {
        if (Math.max(c0, c1) < limit) continue;
        if (c0 < limit) {
          a0 = lerp(a0, a1, (limit - c0) / (c1 - c0));
          c0 = limit;
        } else if (c1 < limit) {
          a1 = lerp(a0, a1, (limit - c0) / (c1 - c0));
          c1 = limit;
        }
      }
      const p0 = project({ a: a0 - cam.a, c: c0 - cc }, angle, width, height);
      const p1 = project({ a: a1 - cam.a, c: c1 - cc }, angle, width, height);
      write(count, p0.x, p0.y, p1.x, p1.y, stroke, strokeAlpha(stroke));
      drawnStrokes.push({ ...stroke, a1, c1 });
      count += 1;
      if (grow < 1 && grow > 0 && stroke.width >= 1.5 && stroke.style !== 1) {
        write(
          count,
          p1.x,
          p1.y,
          p1.x + 0.01,
          p1.y,
          { ...stroke, width: stroke.width * 2.4 },
          strokeAlpha(stroke),
        );
        count += 1;
      }
    }
    placeLabels(placed, cam, view, true, reveal);
    lastReach = { farthest: farthest(drawnStrokes), rule: placed.rule, view };
    return count;
  };

  const drawTurn = (
    turn: { readonly from: View; readonly to: View },
    placedBy: Placed,
    camBy: Posed,
    progress: number,
  ) => {
    const { from, to } = turn;
    const angle = angleOf({ from, to, progress });
    const k = eased(progress);
    const fromPlaced = placedBy.get(from) ?? base(from);
    const toPlaced = placedBy.get(to) ?? base(to);
    const fromCam = camBy.get(from) ?? { a: 0, c: 0 };
    const toCam = camBy.get(to) ?? { a: 0, c: 0 };
    const target = new Map(strokes(toPlaced).map((stroke) => [stroke.key, stroke] as const));
    let count = 0;
    for (const stroke of strokes(fromPlaced)) {
      const other = target.get(stroke.key);
      const alpha =
        other === undefined ? strokeAlpha(stroke) * (1 - clamp01(k * 2)) : strokeAlpha(stroke);
      if (alpha <= 0.01) continue;
      const end = other ?? stroke;
      const endCam = other === undefined ? fromCam : toCam;
      const fc = pinned(stroke) ? -topOf(from) : fromCam.c;
      const ec = pinned(stroke) ? -topOf(other === undefined ? from : to) : endCam.c;
      const p0 = project(
        {
          a: lerp(stroke.a0 - fromCam.a, end.a0 - endCam.a, k),
          c: lerp(stroke.c0 - fc, end.c0 - ec, k),
        },
        angle,
        width,
        height,
      );
      const p1 = project(
        {
          a: lerp(stroke.a1 - fromCam.a, end.a1 - endCam.a, k),
          c: lerp(stroke.c1 - fc, end.c1 - ec, k),
        },
        angle,
        width,
        height,
      );
      write(count, p0.x, p0.y, p1.x, p1.y, stroke, alpha);
      count += 1;
    }
    placeLabels(toPlaced, toCam, to, false, 1);
    lastReach = {
      farthest: Math.max(farthest(strokes(fromPlaced)), 0),
      rule: fromPlaced.rule,
      view: from,
    };
    if (progress >= 1) {
      view = to;
      turning = undefined;
      host.dataset['view'] = view;
      events.turned();
      dirty = true;
    }
    return count;
  };

  const render = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    let moving = false;
    for (const of of ['scroll', 'plumb'] as const) {
      const next = options.reduced ? targets[of] : approach(frames[of], targets[of], dt);
      if (next !== targets[of]) moving = true;
      frames[of] = next;
    }
    const reveal = revealAt(now);
    if (reveal < 1) moving = true;
    const sides = turning === undefined ? [view] : [turning.from, turning.to];
    const placedBy = new Map(sides.map((of) => [of, placedFor(of, frames[of])] as const));
    const camBy = new Map(
      sides.map(
        (of) => [of, poseFor(placedBy.get(of) ?? base(of), frames[of], viewport())] as const,
      ),
    );
    if (turning === undefined) {
      surface.draw(buffer.data, drawStill(placedBy, camBy, reveal, now), width, height, dpr);
      return moving || (trace.id !== '' && now - trace.from < 1500);
    }
    const progress = options.reduced ? 1 : clamp01((now - turning.started) / 1500);
    surface.draw(buffer.data, drawTurn(turning, placedBy, camBy, progress), width, height, dpr);
    return true;
  };

  let raf = 0;
  const loop = (now: number) => {
    raf = 0;
    const moving = render(now);
    if (moving || dirty) {
      dirty = false;
      schedule();
    }
  };
  const schedule = () => {
    if (raf === 0) {
      last = Math.min(last, performance.now());
      raf = requestAnimationFrame(loop);
    }
  };

  const refreshPalette = () => {
    palette = readPalette(host);
    schedule();
  };
  const scheme = window.matchMedia('(prefers-color-scheme: dark)');
  scheme.addEventListener('change', refreshPalette);
  const themeWatch = new MutationObserver(refreshPalette);
  themeWatch.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  const panBy = (along: number, across: number) => {
    const placed = placedFor(view, frames[view]);
    const frame = targets[view];
    const du = along / placed.axisPx;
    const limit =
      view === 'scroll' ? 1 - frame.span : 1 - frame.span + placed.endZone / placed.axisPx;
    targets[view] = {
      ...frame,
      u0: Math.min(Math.max(0, frame.u0 + du), Math.max(0, limit)),
      c: Math.min(Math.max(0, frame.c + across), placed.across),
    };
    schedule();
  };
  const zoomBy = (factor: number, at = 0.5) => {
    const frame = targets[view];
    const span = Math.min(1, Math.max(2e-4, frame.span / factor));
    const pivot = frame.u0 + frame.span * at;
    targets[view] = { ...frame, span, u0: Math.min(Math.max(0, pivot - span * at), 1 - span) };
    schedule();
  };

  const onWheel = (event: WheelEvent) => {
    if (!interactive) return;
    event.preventDefault();
    if (event.ctrlKey || event.metaKey) {
      const box = host.getBoundingClientRect();
      const at =
        view === 'scroll'
          ? (event.clientX - box.left) / box.width
          : (event.clientY - box.top) / box.height;
      zoomBy(Math.exp(-event.deltaY * 0.01), clamp01(at));
      return;
    }
    if (view === 'scroll') panBy(event.deltaY + event.deltaX, 0);
    else panBy(event.deltaY, event.deltaX);
  };
  const pointers = new Map<number, { x: number; y: number }>();
  let pinch = 0;
  const onDown = (event: PointerEvent) => {
    if (
      !interactive ||
      (event.target instanceof HTMLElement && event.target.closest('button') !== null)
    )
      return;
    host.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = a !== undefined && b !== undefined ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
    }
  };
  const onMove = (event: PointerEvent) => {
    const before = pointers.get(event.pointerId);
    if (before === undefined) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      if (a === undefined || b === undefined) return;
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch > 0) zoomBy(distance / pinch);
      pinch = distance;
      return;
    }
    const dx = event.clientX - before.x;
    const dy = event.clientY - before.y;
    if (view === 'scroll') panBy(-dx, -dy);
    else panBy(-dy, -dx);
  };
  const onUp = (event: PointerEvent) => {
    pointers.delete(event.pointerId);
    pinch = 0;
  };
  const onKey = (event: KeyboardEvent) => {
    if (!interactive) return;
    const step = 80;
    const keys = new Map<string, () => void>(
      Object.entries({
        ArrowRight: () => (view === 'scroll' ? panBy(step, 0) : panBy(0, step)),
        ArrowLeft: () => (view === 'scroll' ? panBy(-step, 0) : panBy(0, -step)),
        ArrowDown: () => (view === 'scroll' ? panBy(0, step) : panBy(step, 0)),
        ArrowUp: () => (view === 'scroll' ? panBy(0, -step) : panBy(-step, 0)),
        '+': () => zoomBy(1.4),
        '=': () => zoomBy(1.4),
        '-': () => zoomBy(1 / 1.4),
        Home: () => {
          targets[view] = frameFor(base(view).scale, CREATION, END, targets[view].c);
          schedule();
        },
      }),
    );
    const run = keys.get(event.key);
    if (
      run === undefined ||
      (event.target instanceof HTMLButtonElement && event.key.startsWith('Arrow') === false)
    )
      return;
    event.preventDefault();
    run();
  };
  host.addEventListener('wheel', onWheel, { passive: false });
  host.addEventListener('pointerdown', onDown);
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerup', onUp);
  host.addEventListener('pointercancel', onUp);
  host.addEventListener('keydown', onKey);
  host.dataset['view'] = view;
  schedule();

  return {
    kind: surface.kind,
    show: (next) => {
      turning = undefined;
      view = next;
      host.dataset['view'] = view;
      dirty = true;
      schedule();
    },
    turn: (from, to) => {
      if (turning !== undefined && turning.from === to && turning.to === from) {
        const done = clamp01((performance.now() - turning.started) / 1500);
        turning = { from, to, started: performance.now() - (1 - done) * 1500 };
      } else {
        turning = { from, to, started: performance.now() };
      }
      host.dataset['view'] = 'turning';
      schedule();
    },
    focus: (from, to, k = 0) => {
      const set = new Set(k < 0.5 || to === undefined ? from.highlight : to.highlight);
      lit = set;
      for (const of of ['scroll', 'plumb'] as const) {
        const a = frameOf(of, from);
        targets[of] = to === undefined ? a : between(a, frameOf(of, to), k);
      }
      schedule();
    },
    select: (id) => {
      selected = id;
      dirty = true;
      schedule();
    },
    interactive: (on) => {
      interactive = on;
      host.tabIndex = on ? 0 : -1;
    },
    inset: (right, bottom, top = 0) => {
      port.right = right;
      port.bottom = bottom;
      port.top = top;
      schedule();
    },
    trace: (id) => {
      trace = { id, from: performance.now() };
      schedule();
    },
    locate: (t, id = '') => {
      if (lastPose === undefined) return { x: 0, y: 0 };
      const { placed, cam, of } = lastPose;
      const knot = knotOf(placed);
      const member = placed.lines.flatMap((line) => line.members).find((each) => each.id === id);
      const band = placed.bands.find((each) => each.id === id);
      const across =
        member?.across ?? (band === undefined ? undefined : (band.box.c0 + band.box.c1) / 2);
      const a = Math.min(placed.along(t), placed.rule) - cam.a;
      const c = across === undefined ? placed.ruler.c1 - 6 + topOf(of) : across - cam.c;
      const ending = t >= END - 1e-9 && member !== undefined ? knot.c - cam.c : c;
      const point = project({ a, c: ending }, of === 'plumb' ? Math.PI : 0, width, height);
      return { x: point.x, y: point.y };
    },
    reveal: (on) => {
      revealOn = on && !options.reduced;
      revealFrom = performance.now();
      schedule();
    },
    reach: () => lastReach,
    still: () => raf === 0,
    destroy: () => {
      if (raf !== 0) cancelAnimationFrame(raf);
      observer.disconnect();
      themeWatch.disconnect();
      scheme.removeEventListener('change', refreshPalette);
      host.removeEventListener('wheel', onWheel);
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerup', onUp);
      host.removeEventListener('pointercancel', onUp);
      host.removeEventListener('keydown', onKey);
      layer.remove();
      labels.remove();
    },
  };
};
