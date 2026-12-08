/**
 * The home screen's search field: an input labelled by what it finds, its
 * text the query, its placeholder muted (`app.css`).
 * On the web it is v2's field as react-native-web drew it: a searchbox text
 * input (so Escape leaves the query, and the browser draws no clear button)
 * with the browser's focus ring, focused as the home opens, and the browser's
 * own autocorrect, spellcheck and sentence capitals. On a phone it is v2's
 * find field: no capitals or autocorrect, a Search return key; its frame and
 * inset belong to a box around the input, since One 3's native input insets
 * its placeholder by its padding but not the text typed.
 */

import type { CSSProperties } from 'react';

import './app.css';
import { onWeb } from './platform';

export const searchLabel = 'Number, title or first line';

const edge: CSSProperties = {
  borderRadius: 10,
  borderWidth: 0.5,
  borderStyle: 'solid',
  borderColor: 'var(--line)',
};

const text: CSSProperties = {
  fontSize: 17,
  color: 'var(--ink)',
  backgroundColor: 'transparent',
};

const place: CSSProperties = { marginLeft: 16, marginRight: 16, marginBottom: 8 };

export function SearchField({
  value,
  onChange,
}: {
  readonly value: string;
  readonly onChange: (query: string) => void;
}) {
  if (onWeb)
    return (
      <input
        role="searchbox"
        className="search-field"
        autoFocus
        aria-label={searchLabel}
        placeholder={searchLabel}
        value={value}
        autoCapitalize="sentences"
        autoComplete="on"
        autoCorrect="on"
        spellCheck
        dir="auto"
        onInput={(event) => onChange(event.currentTarget.value)}
        style={{
          ...place,
          ...edge,
          ...text,
          paddingTop: 8,
          paddingBottom: 8,
          paddingLeft: 12,
          paddingRight: 12,
          minWidth: 0,
        }}
      />
    );
  return (
    <div
      className="search-frame"
      style={{
        ...place,
        ...edge,
        display: 'flex',
        flexDirection: 'row',
        paddingLeft: 12,
        paddingRight: 12,
      }}
    >
      <input
        type="search"
        className="search-field"
        aria-label={searchLabel}
        placeholder={searchLabel}
        value={value}
        autoCapitalize="none"
        autoCorrect="off"
        enterKeyHint="search"
        onInput={(event) => onChange(event.currentTarget.value)}
        style={{
          ...text,
          flex: 1,
          minWidth: 0,
          margin: 0,
          paddingLeft: 0,
          paddingRight: 0,
          paddingTop: 8,
          paddingBottom: 8,
          borderWidth: 0,
          outline: 'none',
        }}
      />
    </div>
  );
}
