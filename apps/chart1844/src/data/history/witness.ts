import { Option } from 'effect';

import { present } from '../lives/present.ts';
import { givesYear, yearsIn } from './carried.ts';
import type { Grounded } from './grounds.ts';
import type { NamedRecord } from './schema.ts';

/** A year a writer gives in a record, the years of the context near it that date something else, and what each dates. */
export interface OtherEvent {
  readonly record: string;
  readonly writer: number;
  readonly context: ReadonlyArray<string>;
  readonly why: string;
}

/**
 * Every such year, each read beside the writer's words. A year of the context close to a writer's own is taken for
 * the reference's date of the same event until the two have been read together.
 */
export const otherEvents: ReadonlyArray<OtherEvent> = [
  {
    record: 'cyrus',
    writer: 536,
    context: ['530'],
    why: '536 is the year of his decree for the Jews, 530 the year of his death',
  },
  {
    record: 'cyrus',
    writer: 534,
    context: ['530'],
    why: '534 is the third year of his reign, 530 the year of his death',
  },
  {
    record: 'xerxes',
    writer: 485,
    context: ['484', '480', '479'],
    why: '485 is the year he became king; the context dates the revolt of Egypt and the war in Greece',
  },
  {
    record: 'artaxerxes-i',
    writer: 464,
    context: ['465'],
    why: "464 is the first year Smith counts to him; 465 is the year of his father's murder, to which Smith carries Xerxes",
  },
  {
    record: 'arses',
    writer: 337,
    context: ['336'],
    why: '337 is the first year of his reign; Smith too ends it in 336',
  },
  {
    record: 'alexander-the-great',
    writer: 332,
    context: ['334', '333', '331'],
    why: "332 is where Ptolemy begins his reign; the context dates three battles, the last in Smith's year",
  },
  {
    record: 'grecia',
    writer: 331,
    context: ['336'],
    why: "331 is the year of Arbela, 336 the end of Philip's reign",
  },
  {
    record: 'grecia',
    writer: 334,
    context: ['336'],
    why: "334 is the year Alexander crossed into Asia, 336 the end of Philip's reign",
  },
  {
    record: 'ptolemy-v',
    writer: 201,
    context: ['200', '196'],
    why: '201 is the year he became king; the context dates the battle of Panium and his crowning at Memphis',
  },
  {
    record: 'pompey',
    writer: 65,
    context: ['67', '63', '60'],
    why: '65 is the year of Syria; the context dates the pirates, Jerusalem and the triumvirate',
  },
  {
    record: 'syria-province',
    writer: 65,
    context: ['63'],
    why: '65 is the year of Syria, 63 the year of Jerusalem, which Smith dates so too',
  },
  {
    record: 'augustus',
    writer: 12,
    context: ['14'],
    why: '12 is the year Tiberius began to reign beside him, 14 the year of his death',
  },
  {
    record: 'sasanian-empire',
    writer: 622,
    context: ['627'],
    why: '622 is the first campaign of Heraclius, 627 the one that ended at Nineveh',
  },
  {
    record: 'goths',
    writer: 412,
    context: ['410'],
    why: '412 is the year they left Italy, 410 the year they sacked Rome',
  },
  {
    record: 'diocletian-persecution',
    writer: 302,
    context: ['305'],
    why: '302 is the start of the persecution, 305 the end of his reign',
  },
  {
    record: 'vandals',
    writer: 441,
    context: ['439'],
    why: '441 is the alliance with Attila, 439 the taking of Carthage',
  },
  {
    record: 'papacy',
    writer: 1800,
    context: ['1797', '1798'],
    why: '1800 is the election of Pius VII; the context dates the French invasions',
  },
  {
    record: 'justinian',
    writer: 541,
    context: ['542'],
    why: '541 is the end of the consulship, 542 the plague',
  },
  {
    record: 'justinian',
    writer: 538,
    context: ['533', '534', '542'],
    why: '538 is the year his letter took effect; the context dates the Vandal war and the plague',
  },
  {
    record: 'mohammed',
    writer: 629,
    context: ['630', '632'],
    why: '629 is the war with the Romans; the context dates the march on Mecca and his death',
  },
  {
    record: 'mohammed',
    writer: 624,
    context: ['622', '630'],
    why: '624 is the battle of Uhud; the context dates his flight and the march on Mecca',
  },
  {
    record: 'chosroes-heraclius',
    writer: 622,
    context: ['626', '627', '628'],
    why: '622 is the first campaign of Heraclius; the context dates later events of the same war',
  },
  {
    record: 'phocas',
    writer: 611,
    context: ['609'],
    why: '611 is the war with Persia, 609 the consecration of the Pantheon',
  },
  {
    record: 'arab-egypt-africa',
    writer: 638,
    context: ['641'],
    why: '638 is the start of the conquest, 641 the march on Alexandria',
  },
  {
    record: 'france',
    writer: 1793,
    context: ['1789'],
    why: '1793 is the decree against the Bible, 1789 the start of the Revolution',
  },
  {
    record: 'french-revolution',
    writer: 1798,
    context: ['1792', '1793', '1794', '1799'],
    why: '1798 is a year Haskell names the whole Revolution by; the context dates its parts',
  },
  {
    record: 'balkan-states',
    writer: 1829,
    context: ['1830'],
    why: '1829 is Roumania under Russia, 1830 the independence of Greece',
  },
  {
    record: 'mehemet-ali',
    writer: 1838,
    context: ['1832', '1839', '1840'],
    why: '1838 is the threat of the second war; the context dates the battle of Konya, the battle of Nezib and the terms of London',
  },
  {
    record: 'millerite-movement',
    writer: 1840,
    context: ['1843', '1844'],
    why: '1840 is when the message went forth in power; the context dates the coming it looked for',
  },
  {
    record: 'millerite-movement',
    writer: 1838,
    context: ['1843', '1844'],
    why: '1838 is the year Litch wrote on Turkey; the context dates the coming the movement looked for',
  },
  {
    record: 'millerite-movement',
    writer: 1833,
    context: ['1831'],
    why: '1833 is where Haskell begins the message as given to the world, 1831 the first time Miller spoke in public',
  },
];

/** How many years apart a writer's year and a year of the context may stand and still be taken for one event. */
const NEAR = 6;

/** Whether a ground is a chapter of the King James Version, which kjv.json holds, and not a page of a reference. */
export const isScripture = (page: string): boolean => page.startsWith('KJV ');

/** What a page is called where a context lays a claim to it: the reference, or the chapter of the King James Version. */
export const sourceOf = (page: string): string =>
  page
    .replace(/^https:\/\/[a-z]+\.wikipedia\.org\/.*$/, 'Wikipedia')
    .replace(/^https:\/\/www\.britannica\.com\/.*$/, 'Britannica')
    .replace(/^KJV /, '');

/** A year of a context that is the reference's and not the writer's, and what it stands against: the writer's year, or `differs` where a difference of the record states it. */
export interface Disputed {
  readonly year: string;
  readonly against: string;
}

/**
 * The years of a record's context that differ from what a writer gives for it: a year its `differs` lays to the
 * reference alone, and a year near one a mention gives, where the context does not give the writer's year too.
 */
export const disputedYears = (
  record: Pick<NamedRecord, 'context' | 'differs'> & {
    readonly mentions: ReadonlyArray<Pick<NamedRecord['mentions'][number], 'dated'>>;
  },
): ReadonlyArray<Disputed> => {
  const given = yearsIn(record.context);
  const stated = record.differs.flatMap(({ pioneer, reference }) => {
    const his = yearsIn(pioneer);
    return yearsIn(reference).filter((year) => !his.includes(year));
  });
  const written = [
    ...new Set(
      record.mentions
        .flatMap(({ dated }) => Option.toArray(present(dated)))
        .map(({ year }) => year.year),
    ),
  ].filter((year) => !givesYear(record.context, String(year)));
  return [
    ...given.filter((year) => stated.includes(year)).map((year) => ({ year, against: 'differs' })),
    ...written.flatMap((writer) =>
      given
        .filter((year) => Math.abs(Number(year) - writer) <= NEAR)
        .map((year) => ({ year, against: String(writer) })),
    ),
  ];
};

/** Whether a sentence that gives a year says first whose it is: the name of the reference one of its spans comes from. */
export const saysWhose = ({ says, grounds }: Omit<Grounded, 'digest'>, year: string): boolean =>
  grounds.some(({ page }) => {
    const at = says.indexOf(sourceOf(page));
    return at >= 0 && !givesYear(says.slice(0, at), year);
  });
