/**
 * The home's title, `Hymns`, a level-1 heading, as the pilot draws it on
 * every platform. `onAllAtOnce` is the zoom the heading's VoiceOver action
 * runs where the platform gives a heading an action (`Title.ios.tsx`).
 */

export function Title(_: { readonly onAllAtOnce: () => void }) {
  return (
    <header
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 16,
        paddingRight: 16,
        minHeight: 44,
        paddingTop: 12,
        paddingBottom: 8,
      }}
    >
      <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: 'var(--ink)' }}>Hymns</h1>
    </header>
  );
}
