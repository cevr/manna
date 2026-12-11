/**
 * The player's loading spinner on the web, drawn as v2's React Native
 * `ActivityIndicator` draws in react-native-web: a progressbar holding a
 * 20-point ring in the button colour, a faint full circle under a quarter
 * arc that turns once each 0.75 s.
 */

export function Spinner({ 'aria-label': label }: { readonly 'aria-label': string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={1}
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <div style={{ width: 20, height: 20 }}>
        <svg height="100%" viewBox="0 0 32 32" width="100%">
          <circle
            cx="16"
            cy="16"
            fill="none"
            r="14"
            strokeWidth="4"
            style={{ stroke: 'var(--button)', opacity: 0.2 }}
          />
          <circle
            cx="16"
            cy="16"
            fill="none"
            r="14"
            strokeWidth="4"
            style={{ stroke: 'var(--button)', strokeDasharray: 80, strokeDashoffset: 60 }}
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 16 16"
              to="360 16 16"
              dur="0.75s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
      </div>
    </div>
  );
}
