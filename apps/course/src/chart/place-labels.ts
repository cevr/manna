/** A named point of the small map, in its units. */
export interface Point {
  readonly name: string;
  readonly x: number;
  readonly y: number;
}

/** A point's name as the map sets it: which side of the point it stands on, and its line. */
export interface PointLabel extends Point {
  readonly side: 'start' | 'end';
  readonly labelX: number;
  readonly labelY: number;
}

/**
 * The names of the points lit on a map `width` wide, set `size` high: each point once, its name on the
 * side with more room, and names whose points stand together one under another.
 */
export const labelsOf = (
  points: ReadonlyArray<Point>,
  width: number,
  size: number,
): ReadonlyArray<PointLabel> => {
  const once = points.filter(
    (point, at) => points.findIndex((each) => each.name === point.name) === at,
  );
  const taken: Array<PointLabel> = [];
  for (const point of once.toSorted((a, b) => a.y - b.y || a.name.localeCompare(b.name))) {
    const left = point.x > width / 2;
    const side = (['start', 'end'] as const)[Number(left)] ?? 'start';
    const above = taken.filter((each) => each.side === side).map((each) => each.labelY + size);
    taken.push({
      ...point,
      side,
      labelX: point.x + size * 0.8 * (1 - 2 * Number(left)),
      labelY: Math.max(point.y + size * 0.3, ...above),
    });
  }
  return taken;
};
