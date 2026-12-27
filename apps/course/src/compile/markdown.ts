import { Marked } from 'marked';

const ESCAPES: ReadonlyArray<readonly [RegExp, string]> = [
  [/&/g, '&amp;'],
  [/</g, '&lt;'],
  [/>/g, '&gt;'],
];

const escape = (text: string) =>
  ESCAPES.reduce((escaped, [mark, entity]) => escaped.replace(mark, entity), text);

/** A page of the owner's machine named in a note: the page shows its last name alone. */
const LOCAL_PATH = /(?:\/Users\/[\w.-]+|\/private\/tmp|~)((?:\/[\w.@-]+)+)\/?/g;

/** `text` with each path of the machine it was written on cut to the name of what it leads to. */
export const withoutPaths = (text: string) =>
  text.replace(LOCAL_PATH, (_, path: string) => path.slice(path.lastIndexOf('/') + 1));

const marked = new Marked({
  gfm: true,
  renderer: {
    html: ({ text }) => escape(text),
    table(token) {
      const cell = (tag: string, tokens: (typeof token.header)[number]) =>
        `<${tag}>${this.parser.parseInline(tokens.tokens)}</${tag}>`;
      const head = token.header.map((each) => cell('th', each)).join('');
      const body = token.rows
        .map((row) => `<tr>${row.map((each) => cell('td', each)).join('')}</tr>`)
        .join('');
      return `<div class="table" role="group" aria-label="Table" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
    },
  },
});

/** Markdown as HTML; raw HTML in it shows as written. */
export const html = (markdown: string) => marked.parse(withoutPaths(markdown), { async: false });

/** One line of Markdown as HTML, with no paragraph round it. */
export const inline = (markdown: string) =>
  marked.parseInline(withoutPaths(markdown), { async: false });

/** One line of Markdown with its marks taken off. */
export const plain = (markdown: string) => withoutPaths(markdown).replace(/[*`]/g, '').trim();
