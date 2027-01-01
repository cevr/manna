import { add } from './add';
import { dictation } from './dictation';
import { first } from './first';
import { home } from './home';
import { list } from './list';
import { motion } from './motion';
import { natural } from './natural';
import { pilot } from './pilot';
import { reading } from './reading';
import { settings } from './settings';
import { today } from './today';

/** Each unit's checks, by the name `ios-one3.ts run` takes. */
export const units = {
  pilot,
  home,
  natural,
  dictation,
  today,
  reading,
  first,
  settings,
  add,
  list,
  motion,
} as const;

export type Unit = keyof typeof units;
