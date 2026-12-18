/* oxlint-disable effect/noTernary, effect/noNullish -- a host adapter: the browser's pointer, wheel and key events moving the plate's camera, as stage.ts handles the axis's (.oxlintrc.json). */

import type { Plate } from './plate.ts';

/**
 * Lets a reader roam the plate on `host`: drag to pan, pinch or wheel to zoom, the arrow keys
 * and + and - when the table has the focus. `moved()` says whether the last press dragged, so
 * a box let go of after a drag does not open.
 */
export const roam = (host: HTMLElement, plate: () => Plate | undefined, on: () => boolean) => {
  const pointers = new Map<number, { x: number; y: number }>();
  let pinch = 0;
  let travelled = 0;
  const down = (event: PointerEvent) => {
    if (pointers.size === 0) travelled = 0;
    if (!on()) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = a !== undefined && b !== undefined ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
    }
  };
  const move = (event: PointerEvent) => {
    const before = pointers.get(event.pointerId);
    const shown = plate();
    if (before === undefined || shown === undefined) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const box = host.getBoundingClientRect();
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      if (a === undefined || b === undefined) return;
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch > 0)
        shown.zoom(distance / pinch, (a.x + b.x) / 2 - box.left, (a.y + b.y) / 2 - box.top);
      pinch = distance;
      travelled += 10;
      return;
    }
    const dx = event.clientX - before.x;
    const dy = event.clientY - before.y;
    travelled += Math.abs(dx) + Math.abs(dy);
    if (travelled > 4) {
      if (!host.hasPointerCapture(event.pointerId)) host.setPointerCapture(event.pointerId);
      shown.pan(dx, dy);
    }
  };
  const up = (event: PointerEvent) => {
    pointers.delete(event.pointerId);
    pinch = 0;
  };
  const wheel = (event: WheelEvent) => {
    const shown = plate();
    if (!on() || shown === undefined) return;
    event.preventDefault();
    const box = host.getBoundingClientRect();
    if (event.ctrlKey || event.metaKey || Math.abs(event.deltaY) > Math.abs(event.deltaX))
      shown.zoom(
        Math.exp(-event.deltaY * 0.0022),
        event.clientX - box.left,
        event.clientY - box.top,
      );
    else shown.pan(-event.deltaX, 0);
  };
  const key = (event: KeyboardEvent) => {
    const shown = plate();
    if (!on() || shown === undefined || event.target !== host) return;
    const box = host.getBoundingClientRect();
    const moves = new Map<string, () => void>(
      Object.entries({
        ArrowLeft: () => shown.pan(80, 0),
        ArrowRight: () => shown.pan(-80, 0),
        ArrowUp: () => shown.pan(0, 80),
        ArrowDown: () => shown.pan(0, -80),
        '+': () => shown.zoom(1.4, box.width / 2, box.height / 2),
        '=': () => shown.zoom(1.4, box.width / 2, box.height / 2),
        '-': () => shown.zoom(1 / 1.4, box.width / 2, box.height / 2),
        Home: () => shown.fitAll(),
      }),
    );
    const run = moves.get(event.key);
    if (run === undefined) return;
    event.preventDefault();
    run();
  };
  host.addEventListener('pointerdown', down);
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerup', up);
  host.addEventListener('pointercancel', up);
  host.addEventListener('wheel', wheel, { passive: false });
  host.addEventListener('keydown', key);
  return {
    moved: () => travelled > 4,
    destroy: () => {
      host.removeEventListener('pointerdown', down);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerup', up);
      host.removeEventListener('pointercancel', up);
      host.removeEventListener('wheel', wheel);
      host.removeEventListener('keydown', key);
    },
  };
};
