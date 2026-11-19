import { type SceneSpec, scenesOf } from '@manna/film/canvas';
import { fonts } from '../../in-its-order/palette.ts';
import { script } from '../script.ts';
import { act, button, cold, dish, milk, question, teeth, turn } from './table.ts';
import { thesis, title } from './title.ts';

export const scenes: SceneSpec[] = scenesOf(script, {
  drawings: { cold, question, milk, teeth, dish, turn, act, button, title, thesis },
  card: { brief: fonts.display, label: fonts.body },
});
