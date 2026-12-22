import { Option, Predicate } from 'effect';

import { events } from '../events/index.ts';
import { landmarks } from '../landmarks/index.ts';
import { birth } from './line/birth.ts';
import { genealogies } from './line/genealogies.ts';
import { counting, israel, synchronisms } from './line/israel.ts';
import { reigns, rowsApart } from './line/reigns.ts';
import { undated } from './line/undated.ts';
import { lives } from './lives.ts';
import { present } from './present.ts';
import { steps } from './table.ts';

/** Every record the tables are printed from. `pages.ts` prints these and nothing else. */
export const printedFrom = {
  lives,
  steps,
  events,
  landmarks,
  reigns,
  israel,
  rowsApart,
  birth,
  genealogies,
  synchronisms,
  counting,
  undated,
};
export type PrintedFrom = typeof printedFrom;

/** A record by its id and kind, and every field it has, a line to each object in it. */
export type PrintedRecord = { readonly key: string; readonly fields: ReadonlyArray<string> };

/** What a record's field holds: a word, a figure, a mark, or fields of its own. */
export type Field = string | number | boolean | Fields;
export type Fields = ReadonlyArray<Field> | { readonly [name: string]: Field };

export const isFields = (field: Field): field is Fields => Predicate.isObjectOrArray(field);
const fieldsOf = (path: string, fields: Fields): ReadonlyArray<string> => {
  const entries = Object.entries(fields).flatMap(([name, field]) =>
    Option.toArray(present(field)).map((held) => [name, held] as const),
  );
  const own = entries
    .filter(([, field]) => !isFields(field))
    .map(([name, field]) => `${name} ${String(field)}`);
  return [
    ...[`${path}: ${own.join(' | ')}`].filter(() => own.length > 0),
    ...entries.flatMap(([name, field]) =>
      [field].filter(isFields).flatMap((held) => fieldsOf(`${path}.${name}`, held)),
    ),
  ];
};
/**
 * The records with all their fields, none chosen and none left out: what a table can print of a record is in its lines, a
 * field added later too.
 */
export const recordsOf = (from: PrintedFrom): ReadonlyArray<PrintedRecord> => {
  const each = (kind: string, id: string, record: Fields): PrintedRecord => ({
    key: `${id} ${kind}`,
    fields: fieldsOf(kind, record),
  });
  return [
    ...from.lives.map((life) => each('life', life.id, life)),
    ...from.steps.map((step) => each('row', step.id, step)),
    ...from.events.map((event) => each('event', event.id, event)),
    ...from.landmarks.map((landmark) => each('landmark', landmark.id, landmark)),
    ...[...from.reigns, ...from.israel].map((reign) => each('reign', reign.id, reign)),
    ...from.rowsApart.map((apart) => each('apart', apart.row, apart)),
    each('birth', from.birth.id, from.birth),
    ...from.genealogies.map((genealogy) => each('genealogy', genealogy.id, genealogy)),
    ...from.synchronisms.map((synchronism) => each('synchronism', synchronism.id, synchronism)),
    each('rule', 'counting', from.counting),
    ...from.undated.map((person) => each('person', person.id, person)),
  ];
};
