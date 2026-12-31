import { Option } from 'effect';

import { MONTHS, type Civil } from '../src/data/sky/calendar.ts';
import type { Eclipse } from '../src/data/sky/schema.ts';
import { instantOf, julianDay } from './sky-almanac.ts';

const NASA = 'https://eclipse.gsfc.nasa.gov';

/** An astronomer's year as NASA prints it: four digits, a minus before a year B.C. */
const printedYear = (year: number) => {
  const digits = String(Math.abs(year)).padStart(4, '0');
  if (year < 0) return `-${digits}`;
  return digits;
};

const centuryPage = (year: number) => {
  if (year > 0) {
    const first = Math.floor((year - 1) / 100) * 100 + 1;
    return `${printedYear(first)}-${printedYear(first + 99)}`;
  }
  const last = -Math.floor(-year / 100) * 100;
  return `${printedYear(last - 99)}-${printedYear(last)}`;
};

const FOLDER = { lunar: 'LEcat5/LE', solar: 'SEcat5/SE' } satisfies Record<Eclipse['kind'], string>;

/** The page of NASA's Five Millennium Catalog a year's eclipses stand on. */
export const eclipsePage = (kind: Eclipse['kind'], year: number): string =>
  `${NASA}/${FOLDER[kind]}${centuryPage(year)}.html`;

/** The page of NASA's six millennia of the moon's phases a year stands on. */
export const phasePage = (year: number): string =>
  `${NASA}/phase/phases${/^-?\d{4}/.exec(centuryPage(year))?.[0] ?? ''}.html`;

const plain = (html: string) => html.replace(/<[^>]*>/g, '');

const ROW =
  /^(\d{5})\s+(-?\d{4}) (\w{3}) (\d{2})\s+(\d{2}):(\d{2}):(\d{2})\s+(-?\d+)\s+-?\d+\s+\d+\s+(\S+)\s+\S+\s+-?[\d.]+\s+(.*)$/;

/** A row's magnitude, and a lunar eclipse's minutes in the umbra, from the figures after its gamma: a lunar row prints the penumbral magnitude first. */
const SIZE = {
  lunar: ([, magnitude = Number.NaN, , minutes = Number.NaN]: ReadonlyArray<number>) => ({
    magnitude,
    minutes,
  }),
  solar: ([magnitude = Number.NaN]: ReadonlyArray<number>) => ({ magnitude }),
};

/** The row of a catalogue page for the eclipse nearest an instant, within two days of it. */
export const eclipseIn = (
  html: string,
  page: string,
  kind: Eclipse['kind'],
  near: number,
): Option.Option<{ readonly moment: number; readonly row: Eclipse['catalogue'] }> => {
  const rows = plain(html)
    .split('\n')
    .flatMap((line) => {
      const [, number, year, month, day, hour, minute, second, delta, type, rest] =
        ROW.exec(line.trim()) ?? [];
      if (!number || !month || !type || !rest) return [];
      const civil: Civil = {
        year: Number(year),
        month: MONTHS.findIndex((each) => each === month) + 1,
        day: Number(day),
      };
      const dynamical = julianDay(
        civil,
        Number(hour) + Number(minute) / 60 + Number(second) / 3600,
      );
      const figures = rest.trim().split(/\s+/).map(Number);
      return [
        {
          moment: dynamical - Number(delta) / 86400,
          row: {
            number,
            printed: `${year} ${month} ${day} ${hour}:${minute}:${second} TD`,
            deltaT: Number(delta),
            greatest: instantOf(dynamical - Number(delta) / 86400),
            type,
            ...SIZE[kind](figures),
            page,
          },
        },
      ];
    });
  return Option.fromUndefinedOr(rows.find((each) => Math.abs(each.moment - near) < 2));
};

const COLUMNS = { new: [6, 24], full: [42, 60] } as const;

/** The new or full moon a phase table prints nearest an instant, within two days of it, as a Julian day. */
export const phaseIn = (
  html: string,
  phase: 'new' | 'full',
  year: number,
  near: number,
): Option.Option<number> => {
  const lines = plain(html).split('\n');
  const from = lines.findIndex(
    (line) => /^ *-?\d+ {2,}/.test(line) && Number(line.slice(0, 6)) === year,
  );
  const until = lines.findIndex((line, index) => index > from && !/\d{2}:\d{2}/.test(line));
  const [left, right] = COLUMNS[phase];
  const moments = lines.slice(from, until).flatMap((line) => {
    const [, month, day, hour, minute] =
      /(\w{3}) +(\d+) +(\d{2}):(\d{2})/.exec(line.slice(left, right)) ?? [];
    if (!month) return [];
    const civil = {
      year,
      month: MONTHS.findIndex((each) => each === month) + 1,
      day: Number(day),
    };
    return [julianDay(civil, Number(hour) + Number(minute) / 60)];
  });
  return Option.fromUndefinedOr(moments.find((moment) => Math.abs(moment - near) < 2));
};
