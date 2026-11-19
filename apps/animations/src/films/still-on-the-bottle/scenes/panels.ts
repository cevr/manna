import bottleEasyPng from '../../in-its-order/board/bottle.easy.4.png' with { type: 'file' };
import coldLetterPng from '../../in-its-order/board/cold.letter.4.png' with { type: 'file' };
import coldWhatPng from '../../in-its-order/board/cold.what.3.png' with { type: 'file' };
import lastEveryPng from '../../in-its-order/board/last.every.1.png' with { type: 'file' };
import lastNonePng from '../../in-its-order/board/last.none.1.png' with { type: 'file' };
import mathAddsPng from '../../in-its-order/board/math.adds.2.png' with { type: 'file' };
import mathMeatPng from '../../in-its-order/board/math.meat.1.png' with { type: 'file' };
import mathMorePng from '../../in-its-order/board/math.more.1.png' with { type: 'file' };
import milkShamePng from '../../in-its-order/board/milk.shame.6.png' with { type: 'file' };
import nameSetsPng from '../../in-its-order/board/name.sets.5.png' with { type: 'file' };
import nameTastePng from '../../in-its-order/board/name.taste.5.png' with { type: 'file' };
import priestLightPng from '../../in-its-order/board/priest.light.6.png' with { type: 'file' };
import rushSkipPng from '../../in-its-order/board/rush.skip.7.png' with { type: 'file' };
import stonesBeginsPng from '../../in-its-order/board/stones.begins.4.png' with { type: 'file' };
import stonesChristPng from '../../in-its-order/board/stones.christ.8.png' with { type: 'file' };
import stonesFoundationPng from '../../in-its-order/board/stones.foundation.3.png' with { type: 'file' };
import teethPracticePng from '../../in-its-order/board/teeth.practice.4.png' with { type: 'file' };
import teethTeethPng from '../../in-its-order/board/teeth.teeth.3.png' with { type: 'file' };
import teethUsePng from '../../in-its-order/board/teeth.use.4.png' with { type: 'file' };
import dishBreadPng from '../board/dish.bread.1.png' with { type: 'file' };
import questionAskPng from '../board/question.ask.2.png' with { type: 'file' };
import stewardTeethPng from '../board/teeth.teeth.2.png' with { type: 'file' };
import turnWontPng from '../board/turn.wont.1.png' with { type: 'file' };
import { panel } from './shots.ts';

/**
 * The steward's four shots: this film's own Board tries (`board.json`), none
 * kept yet; the owner keeps or drops each, and the new cast member, in the
 * lab.
 */
export const STEWARD = {
  ask: panel('steward/question.ask', questionAskPng),
  teeth: panel('steward/teeth.teeth', stewardTeethPng),
  bread: panel('steward/dish.bread', dishBreadPng),
  wont: panel('steward/turn.wont', turnWontPng),
} as const;

/**
 * In Its Order's kept Board panels this film plays, each the try the owner
 * kept there (`in-its-order/board.json`), read in place from that film's
 * folder: no copy, no new drawing.
 */
export const KEPT = {
  letter: panel('kept/cold.letter', coldLetterPng),
  what: panel('kept/cold.what', coldWhatPng),
  shame: panel('kept/milk.shame', milkShamePng),
  teeth: panel('kept/teeth.teeth', teethTeethPng),
  use: panel('kept/teeth.use', teethUsePng),
  practice: panel('kept/teeth.practice', teethPracticePng),
  easy: panel('kept/bottle.easy', bottleEasyPng),
  skip: panel('kept/rush.skip', rushSkipPng),
  foundation: panel('kept/stones.foundation', stonesFoundationPng),
  christ: panel('kept/stones.christ', stonesChristPng),
  begins: panel('kept/stones.begins', stonesBeginsPng),
  adds: panel('kept/math.adds', mathAddsPng),
  meat: panel('kept/math.meat', mathMeatPng),
  more: panel('kept/math.more', mathMorePng),
  light: panel('kept/priest.light', priestLightPng),
  sets: panel('kept/name.sets', nameSetsPng),
  taste: panel('kept/name.taste', nameTastePng),
  every: panel('kept/last.every', lastEveryPng),
  none: panel('kept/last.none', lastNonePng),
} as const;
