import { type SceneSpec, scenesOf } from '@manna/film/canvas';
import { fonts } from '../palette.ts';
import { script } from '../script.ts';
import { court } from './court.ts';
import { grain } from './grain.ts';
import { job } from './job.ts';

export const scenes: SceneSpec[] = scenesOf(script, {
  drawings: { court, job, grain },
  card: { brief: fonts.display, label: fonts.body },
});
