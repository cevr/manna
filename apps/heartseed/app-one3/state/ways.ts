/** Each page's way back: where it goes, by name, and how far past its edges it is touched. Home is where they lead, and the first minute has none, nor have the welcome's two pages, which go on by their own buttons. */
export const WAYS = {
  today: { to: 'Your field', reach: 'none' },
  list: { to: 'Your field', reach: 'none' },
  about: { to: 'Your field', reach: 'text' },
  licences: { to: 'About', reach: 'text' },
  chooser: { to: 'Add verses', reach: 'text' },
} as const;
