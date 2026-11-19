import { type Hand, drawing, knobCamera, piece, pushOn, rounded, write } from '@manna/film/canvas';
import { fonts, palette as P } from '../../in-its-order/palette.ts';
import { KEPT, STEWARD } from './panels.ts';
import { onFrame, play } from './shots.ts';

/** How much a held shot keeps pushing in across its cue: a sixteenth closer. */
const PUSH = 1.06;

/** A cue from a mark until the next shot's mark, eased as a held push. */
const hold = (mark: string, until: string) => ({ mark, until, ease: 'inOutSine' }) as const;

/** A cue from a mark to the scene's end, eased as a held push. */
const last = (mark: string) => ({ mark, until: { at: 'end' }, ease: 'inOutSine' }) as const;

/** The guest's face in `cold.letter`, frame px: close on him. */
const GUEST = onFrame([760, 330]);

/** The guest at the table in `cold.letter`, frame px: him and the guests either side. */
const TABLE = [960, 540] as const;

/** The steward in his medium (`question.ask`, try 2), frame px: him at the frame's right, the table at its left. */
const STEWARD_MEDIUM = [1170, 520] as const;

/** The steward across the table over the guest's shoulder (`teeth.teeth`, try 2), frame px. */
const STEWARD_REVERSE = [1090, 500] as const;

/** The steward's close (`turn.wont`), frame px: his face right of the middle. */
const STEWARD_CLOSE = [1080, 460] as const;

/** The middle of a panel, frame px: a framing that keeps the panel as it was drawn. */
const MIDDLE = [960, 540] as const;

/** The cup in `cold.what`, frame px: the middle of its face (the panel's cup runs x 250..590, its rim at y 470). */
const CUP = onFrame([418, 610]);

/** The glaze the cup's words are written in: the ink of the panel's outlines. */
const GLAZE = {
  family: fonts.display,
  size: 34,
  weight: 600,
  color: P.ink,
  align: 'center',
} as const;

/** The cup's two lines: the one quotation the picture shows (1 Peter 2:2), on the thing it names. */
const CUP_WORDS = ['desire the sincere', 'milk of the word'] as const;

/** Write the cup's words across its face, frame px. */
const cupWords = (ctx: CanvasRenderingContext2D, hand: Hand) =>
  CUP_WORDS.forEach((line, i) =>
    write(ctx, line, CUP[0], CUP[1] + i * 46, GLAZE, hand, { boil: 0 }),
  );

/** The place card propped in front of the cup in `cold.what`, frame px: its middle and size. */
const CARD = { x: 640, y: 850, w: 470, h: 150 } as const;

/** The place card's words (Psalm 34:8), in two lines. */
const CARD_WORDS = ['O taste and see', 'that the LORD is good'] as const;

/** The place card's type: the film's body face in its ink. */
const CARD_TYPE = {
  family: fonts.body,
  size: 36,
  weight: 600,
  color: P.ink,
  align: 'center',
} as const;

/** Draw the place card at the set place, frame px. */
const placeCard = (ctx: CanvasRenderingContext2D, strip: Hand, words: Hand) => {
  const shape = rounded(CARD.x - CARD.w / 2, CARD.y - CARD.h / 2, CARD.w, CARD.h, 6);
  piece(
    ctx,
    shape,
    { role: 'scenery', kind: 'torn', torn: 3, shadow: 0.4, color: P.cream, outline: P.outline },
    strip,
  );
  CARD_WORDS.forEach((line, i) =>
    write(ctx, line, CARD.x, CARD.y - 18 + i * 48, CARD_TYPE, words, { boil: 0 }),
  );
};

export const cold = drawing({
  timeline: {
    bottle: hold('bottle', 'fill'),
    fill: hold('fill', 'warm'),
    warm: hold('warm', 'stare'),
    stare: last('stare'),
  },
  knobs: {
    push: PUSH,
    bottleAt: GUEST,
    bottleAtZoom: 1.55,
    fillAt: TABLE,
    fillAtZoom: 1.1,
    warmAt: GUEST,
    warmAtZoom: 1.4,
    stareAt: TABLE,
    stareAtZoom: 1.12,
  },
  paintings: { letter: KEPT.letter },
  draw: (f) =>
    play(
      f,
      [
        { cue: 'bottle', panel: 'letter' },
        { cue: 'fill', panel: 'letter' },
        { cue: 'warm', panel: 'letter' },
        { cue: 'stare', panel: 'letter' },
      ],
      (c) => pushOn(knobCamera(f.knob(`${c}At`), f.knob(`${c}AtZoom`)), f.knob('push'), f.at(c)),
    ),
});

export const question = drawing({
  timeline: {
    ask: hold('ask', 'years'),
    years: hold('years', 'good'),
    good: hold('good', 'wrong'),
    wrong: last('wrong'),
  },
  knobs: {
    push: PUSH,
    askAt: STEWARD_MEDIUM,
    askAtZoom: 1.45,
    yearsAt: GUEST,
    yearsAtZoom: 1.5,
    goodAt: [840, 640],
    goodAtZoom: 1.2,
    wrongAt: GUEST,
    wrongAtZoom: 1.7,
  },
  paintings: { steward: STEWARD.ask, letter: KEPT.letter, what: KEPT.what },
  draw: (f) =>
    play(
      f,
      [
        { cue: 'ask', panel: 'steward' },
        { cue: 'years', panel: 'letter' },
        { cue: 'good', panel: 'what' },
        { cue: 'wrong', panel: 'letter' },
      ],
      (c) => pushOn(knobCamera(f.knob(`${c}At`), f.knob(`${c}AtZoom`)), f.knob('push'), f.at(c)),
    ),
});

export const milk = drawing({
  timeline: {
    nothing: hold('nothing', 'began'),
    began: hold('began', 'read'),
    read: hold('read', 'right'),
    right: hold('right', 'are'),
    are: hold('are', 'grow'),
    grow: hold('grow', 'past'),
    past: last('past'),
  },
  knobs: {
    push: 1.12,
    nothingAt: STEWARD_MEDIUM,
    nothingAtZoom: 1.45,
    beganAt: MIDDLE,
    beganAtZoom: 1.1,
    readAt: [650, 640],
    readAtZoom: 1.6,
    rightAt: GUEST,
    rightAtZoom: 1.45,
    areAt: STEWARD_MEDIUM,
    areAtZoom: 1.5,
    growAt: GUEST,
    growAtZoom: 1.75,
    pastAt: STEWARD_MEDIUM,
    pastAtZoom: 1.55,
  },
  paintings: {
    steward: STEWARD.ask,
    shame: KEPT.shame,
    what: KEPT.what,
    letter: KEPT.letter,
  },
  draw: (f) =>
    play(
      f,
      [
        { cue: 'nothing', panel: 'steward' },
        { cue: 'began', panel: 'shame' },
        { cue: 'read', panel: 'what' },
        { cue: 'right', panel: 'letter' },
        { cue: 'are', panel: 'steward' },
        { cue: 'grow', panel: 'letter' },
        { cue: 'past', panel: 'steward' },
      ],
      (c) => pushOn(knobCamera(f.knob(`${c}At`), f.knob(`${c}AtZoom`)), f.knob('push'), f.at(c)),
      (shot) => {
        if (shot.panel === 'what') cupWords(f.ctx, f.hand('cup'));
      },
    ),
});

export const teeth = drawing({
  timeline: {
    ask: hold('ask', 'teeth'),
    teeth: hold('teeth', 'smile'),
    smile: hold('smile', 'sign'),
    sign: hold('sign', 'chew'),
    chew: hold('chew', 'swallow'),
    swallow: hold('swallow', 'enough'),
    enough: hold('enough', 'use'),
    use: hold('use', 'twist'),
    twist: hold('twist', 'they'),
    they: hold('they', 'skip'),
    skip: hold('skip', 'order'),
    order: hold('order', 'stone'),
    stone: hold('stone', 'next'),
    next: last('next'),
  },
  knobs: {
    push: PUSH,
    askAt: STEWARD_MEDIUM,
    askAtZoom: 1.5,
    teethAt: STEWARD_REVERSE,
    teethAtZoom: 1.25,
    smileAt: MIDDLE,
    smileAtZoom: 1.12,
    signAt: MIDDLE,
    signAtZoom: 1.1,
    chewAt: MIDDLE,
    chewAtZoom: 1.15,
    swallowAt: MIDDLE,
    swallowAtZoom: 1.1,
    enoughAt: GUEST,
    enoughAtZoom: 1.6,
    useAt: STEWARD_REVERSE,
    useAtZoom: 1.3,
    twistAt: GUEST,
    twistAtZoom: 1.45,
    theyAt: STEWARD_REVERSE,
    theyAtZoom: 1.25,
    skipAt: MIDDLE,
    skipAtZoom: 1.1,
    orderAt: MIDDLE,
    orderAtZoom: 1.1,
    stoneAt: MIDDLE,
    stoneAtZoom: 1.12,
    nextAt: MIDDLE,
    nextAtZoom: 1.1,
  },
  paintings: {
    medium: STEWARD.ask,
    reverse: STEWARD.teeth,
    teeth: KEPT.teeth,
    use: KEPT.use,
    practice: KEPT.practice,
    easy: KEPT.easy,
    letter: KEPT.letter,
    skip: KEPT.skip,
    foundation: KEPT.foundation,
    christ: KEPT.christ,
    begins: KEPT.begins,
  },
  draw: (f) =>
    play(
      f,
      [
        { cue: 'ask', panel: 'medium' },
        { cue: 'teeth', panel: 'reverse' },
        { cue: 'smile', panel: 'teeth' },
        { cue: 'sign', panel: 'use' },
        { cue: 'chew', panel: 'practice' },
        { cue: 'swallow', panel: 'easy' },
        { cue: 'enough', panel: 'letter' },
        { cue: 'use', panel: 'reverse' },
        { cue: 'twist', panel: 'letter' },
        { cue: 'they', panel: 'reverse' },
        { cue: 'skip', panel: 'skip' },
        { cue: 'order', panel: 'foundation' },
        { cue: 'stone', panel: 'christ' },
        { cue: 'next', panel: 'begins' },
      ],
      (c) => pushOn(knobCamera(f.knob(`${c}At`), f.knob(`${c}AtZoom`)), f.knob('push'), f.at(c)),
    ),
});

export const dish = drawing({
  timeline: {
    fine: hold('fine', 'straight'),
    straight: hold('straight', 'bread'),
    bread: hold('bread', 'promised'),
    promised: hold('promised', 'add'),
    add: hold('add', 'yes'),
    yes: hold('yes', 'sum'),
    sum: hold('sum', 'same'),
    same: hold('same', 'leaves'),
    leaves: hold('leaves', 'more'),
    more: hold('more', 'keep'),
    keep: hold('keep', 'never'),
    never: last('never'),
  },
  knobs: {
    push: PUSH,
    fineAt: GUEST,
    fineAtZoom: 1.5,
    straightAt: STEWARD_MEDIUM,
    straightAtZoom: 1.45,
    breadAt: MIDDLE,
    breadAtZoom: 1.1,
    promisedAt: GUEST,
    promisedAtZoom: 1.6,
    addAt: MIDDLE,
    addAtZoom: 1.1,
    yesAt: GUEST,
    yesAtZoom: 1.45,
    sumAt: MIDDLE,
    sumAtZoom: 1.3,
    sameAt: MIDDLE,
    sameAtZoom: 1.1,
    leavesAt: MIDDLE,
    leavesAtZoom: 1.1,
    moreAt: MIDDLE,
    moreAtZoom: 1.3,
    keepAt: GUEST,
    keepAtZoom: 1.55,
    neverAt: MIDDLE,
    neverAtZoom: 1.2,
  },
  paintings: {
    medium: STEWARD.ask,
    bread: STEWARD.bread,
    letter: KEPT.letter,
    adds: KEPT.adds,
    meat: KEPT.meat,
    more: KEPT.more,
  },
  draw: (f) =>
    play(
      f,
      [
        { cue: 'fine', panel: 'letter' },
        { cue: 'straight', panel: 'medium' },
        { cue: 'bread', panel: 'bread' },
        { cue: 'promised', panel: 'letter' },
        { cue: 'add', panel: 'adds' },
        { cue: 'yes', panel: 'letter' },
        { cue: 'sum', panel: 'adds' },
        { cue: 'same', panel: 'meat' },
        { cue: 'leaves', panel: 'more' },
        { cue: 'more', panel: 'more' },
        { cue: 'keep', panel: 'letter' },
        { cue: 'never', panel: 'bread' },
      ],
      (c) => pushOn(knobCamera(f.knob(`${c}At`), f.knob(`${c}AtZoom`)), f.knob('push'), f.at(c)),
    ),
});

export const turn = drawing({
  timeline: {
    real: hold('real', 'cup'),
    cup: hold('cup', 'afraid'),
    afraid: hold('afraid', 'wont'),
    wont: hold('wont', 'light'),
    light: hold('light', 'cross'),
    cross: last('cross'),
  },
  knobs: {
    push: 1.1,
    realAt: GUEST,
    realAtZoom: 1.6,
    cupAt: [690, 620],
    cupAtZoom: 1.5,
    afraidAt: GUEST,
    afraidAtZoom: 1.8,
    wontAt: STEWARD_CLOSE,
    wontAtZoom: 1.15,
    lightAt: MIDDLE,
    lightAtZoom: 1.1,
    crossAt: MIDDLE,
    crossAtZoom: 1.35,
  },
  paintings: {
    close: STEWARD.wont,
    letter: KEPT.letter,
    what: KEPT.what,
    light: KEPT.light,
  },
  draw: (f) =>
    play(
      f,
      [
        { cue: 'real', panel: 'letter' },
        { cue: 'cup', panel: 'what' },
        { cue: 'afraid', panel: 'letter' },
        { cue: 'wont', panel: 'close' },
        { cue: 'light', panel: 'light' },
        { cue: 'cross', panel: 'light' },
      ],
      (c) => pushOn(knobCamera(f.knob(`${c}At`), f.knob(`${c}AtZoom`)), f.knob('push'), f.at(c)),
    ),
});

export const act = drawing({
  timeline: {
    sets: { at: 'start', dur: 5, ease: 'inOutSine' },
    place: { after: 'sets', dur: 4.5, ease: 'inOutSine' },
    taste: { after: 'place', until: { at: 'end' }, ease: 'inOutSine' },
  },
  knobs: {
    push: 1.08,
    setsAt: MIDDLE,
    setsAtZoom: 1.1,
    placeAt: [820, 720],
    placeAtZoom: 1.25,
    tasteAt: MIDDLE,
    tasteAtZoom: 1.12,
  },
  paintings: { sets: KEPT.sets, what: KEPT.what, taste: KEPT.taste },
  draw: (f) =>
    play(
      f,
      [
        { cue: 'sets', panel: 'sets' },
        { cue: 'place', panel: 'what' },
        { cue: 'taste', panel: 'taste' },
      ],
      (c) => pushOn(knobCamera(f.knob(`${c}At`), f.knob(`${c}AtZoom`)), f.knob('push'), f.at(c)),
      (shot) => {
        if (shot.panel === 'what') placeCard(f.ctx, f.hand('card'), f.hand('card-words'));
      },
    ),
});

export const button = drawing({
  timeline: {
    stays: hold('stays', 'always'),
    always: last('always'),
  },
  knobs: {
    push: PUSH,
    staysAt: MIDDLE,
    staysAtZoom: 1.12,
    alwaysAt: MIDDLE,
    alwaysAtZoom: 1.1,
  },
  paintings: { every: KEPT.every, none: KEPT.none },
  draw: (f) =>
    play(
      f,
      [
        { cue: 'stays', panel: 'every' },
        { cue: 'always', panel: 'none' },
      ],
      (c) => pushOn(knobCamera(f.knob(`${c}At`), f.knob(`${c}AtZoom`)), f.knob('push'), f.at(c)),
    ),
});
