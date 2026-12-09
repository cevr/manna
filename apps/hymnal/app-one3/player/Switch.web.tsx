/**
 * A switch labelled `label` on the web, drawn as v2's React Native Web
 * `Switch` draws it: a checkbox input in the switch role laid over a 40 by
 * 20 track and thumb, the thumb at the end while on, in that switch's
 * default colours (on: teal thumb on a pale teal track; off: a white thumb
 * on grey; disabled: greys), sliding over 0.1 s.
 */

import { pick } from './pick';

const THUMB_SHADOW = '0px 1px 3px rgba(0,0,0,0.5)';

/** The track's and thumb's colours as the switch is on or off, enabled or not. */
const colours = (checked: boolean, disabled: boolean) =>
  pick(
    disabled,
    { track: '#D5D5D5', thumb: '#BDBDBD' },
    pick(checked, { track: '#A3D3CF', thumb: '#009688' }, { track: '#939393', thumb: '#FAFAFA' }),
  );

export function Switch({
  label,
  checked,
  disabled = false,
  onChange,
}: {
  readonly label: string;
  readonly checked: boolean;
  readonly disabled?: boolean;
  readonly onChange: (checked: boolean) => void;
}) {
  const { track, thumb } = colours(checked, disabled);
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: 40,
        height: 20,
        flexShrink: 0,
        cursor: pick(disabled, 'default', 'pointer'),
        userSelect: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          margin: 'auto',
          width: '100%',
          height: '70%',
          borderRadius: 10,
          backgroundColor: track,
          transitionDuration: '0.1s',
        }}
      />
      <div
        data-testid={`switch-thumb-${label}`}
        style={{
          position: 'relative',
          alignSelf: 'flex-start',
          width: 20,
          height: 20,
          borderRadius: '100%',
          backgroundColor: thumb,
          boxShadow: THUMB_SHADOW,
          insetInlineStart: pick(checked, '100%', '0%'),
          marginInlineStart: pick(checked, -20, 0),
          transform: 'translateZ(0)',
          transitionDuration: '0.1s',
        }}
      />
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.currentTarget.checked)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          margin: 0,
          padding: 0,
          appearance: 'none',
          cursor: 'inherit',
        }}
      />
    </div>
  );
}
