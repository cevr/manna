/**
 * The home screen's search field: a search input labelled by what it finds,
 * its text the query, focused as the web's home opens (as v2's is), its
 * placeholder muted (`app.css`).
 * The frame and its inset belong to a box around the input, since One 3's
 * native input insets its placeholder by its padding but not the text typed.
 */

import './app.css';
import { onWeb } from './platform';

export const searchLabel = 'Number, title or first line';

export function SearchField({
  value,
  onChange,
}: {
  readonly value: string;
  readonly onChange: (query: string) => void;
}) {
  return (
    <div
      className="search-frame"
      style={{
        display: 'flex',
        flexDirection: 'row',
        marginLeft: 16,
        marginRight: 16,
        marginBottom: 8,
        paddingLeft: 12,
        paddingRight: 12,
        borderRadius: 10,
        borderWidth: 0.5,
        borderStyle: 'solid',
        borderColor: 'var(--line)',
      }}
    >
      <input
        type="search"
        className="search-field"
        autoFocus={onWeb}
        aria-label={searchLabel}
        placeholder={searchLabel}
        value={value}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        onInput={(event) => onChange(event.currentTarget.value)}
        style={{
          flex: 1,
          minWidth: 0,
          margin: 0,
          paddingLeft: 0,
          paddingRight: 0,
          paddingTop: 8,
          paddingBottom: 8,
          fontSize: 17,
          borderWidth: 0,
          outline: 'none',
          color: 'var(--ink)',
          backgroundColor: 'transparent',
        }}
      />
    </div>
  );
}
