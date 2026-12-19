/** The strokes' width. */
const STROKE = 1.5;

export function TunerMark({ tint }: { readonly tint: string }) {
  return (
    <div
      aria-hidden
      data-testid="mark-tuner"
      style={{ position: 'relative', width: 10, height: 14 }}
    >
      <div
        style={{
          position: 'absolute',
          left: 1,
          top: 0,
          boxSizing: 'border-box',
          width: 8,
          height: 9,
          borderStyle: 'solid',
          borderColor: tint,
          borderTopWidth: 0,
          borderLeftWidth: STROKE,
          borderRightWidth: STROKE,
          borderBottomWidth: STROKE,
          borderBottomLeftRadius: 4,
          borderBottomRightRadius: 4,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 5 - STROKE / 2,
          top: 8.5,
          width: STROKE,
          height: 5.5,
          borderRadius: STROKE / 2,
          backgroundColor: tint,
        }}
      />
    </div>
  );
}
