import { createFilm } from '@manna/film/canvas';
import type { Narrated } from '@manna/film/player';
import { CARD_STYLE, VERSE_STYLE } from '../in-its-order/card.ts';
import { fonts, palette } from '../in-its-order/palette.ts';
import { scenes } from './scenes/index.ts';
import { TITLE } from './script.ts';

/** The frames a second the film is laid and drawn at: its page (`narratedFilms`) and the tools both read it here. */
export const fps = 30;

/**
 * The film, from its narration as the framework loads it (`narratedFilms`):
 * In Its Order's paper, palette, fonts and cards, since it is drawn from that
 * film's kept Board.
 */
export const film = (narrated: Narrated) =>
  createFilm({
    ...narrated,
    title: TITLE,
    paper: { base: palette.paper, tone: palette.paperTone, seed: 1844 },
    shade: palette.boardDeep,
    scenes,
    palette,
    captions: { font: `600 40px "${fonts.body}"`, color: palette.cream, plate: palette.night },
    card: { style: CARD_STYLE, verse: VERSE_STYLE },
    short: {
      hook: { font: `600 64px "${fonts.display}"`, color: palette.ink },
      caption: { font: `600 60px "${fonts.body}"`, color: palette.ink, highlight: palette.gold },
    },
  });
