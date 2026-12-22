import { Option } from 'effect';

import { present } from '../lives/present.ts';
import { givesYear, yearsIn } from './carried.ts';
import type { Grounded } from './grounds.ts';
import type { Mention, NamedRecord } from './schema.ts';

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
    record: 'alaric',
    writer: 403,
    context: ['408'],
    why: '403 is his first defeat, 408 the blockade of Rome',
  },
  {
    record: 'khalid',
    writer: 632,
    context: ['627', '629', '634', '636'],
    why: '632 is the start of the conquest of Persia; the context dates his conversion and the battles in Syria',
  },
  {
    record: 'constantine',
    writer: 312,
    context: ['306'],
    why: '312 is where Litch ends the persecution, 306 the year his army named him emperor',
  },
  {
    record: 'radagaisus',
    writer: 406,
    context: ['409'],
    why: '406 is the invasion of Italy, 409 that of Spain by other peoples',
  },
  {
    record: 'darius-iii',
    writer: 335,
    context: ['336', '333', '331', '330'],
    why: '335 is set down as the first year of his reign, 336 the year of his accession; the rest are battles and his death',
  },
  {
    record: 'year-508',
    writer: 508,
    context: ['507'],
    why: '508 is the crisis between Catholicism and paganism, and the civil war in the East; 507 is the battle of Vouillé',
  },
  {
    record: 'justinian-decree-533',
    writer: 533,
    context: ['534', '535', '537', '538'],
    why: '533 is the decree; the context dates the second edition of the Code, the death of John II and the siege of Rome',
  },
  {
    record: 'deacozes-1449',
    writer: 1449,
    context: ['1453'],
    why: '1449 is the death of John and the accession of Constantine, 1453 the fall of the city',
  },
  {
    record: 'english-martyrs',
    writer: 1555,
    context: ['1556'],
    why: '1555 is the burning of Ridley and Latimer, 1556 that of Cranmer',
  },
  {
    record: 'russia',
    writer: 1829,
    context: ['1828'],
    why: '1829 is Roumania under Russia, 1828 the start of the war with Turkey',
  },
  {
    record: 'us-constitution',
    writer: 1789,
    context: ['1787', '1791'],
    why: '1789 is where the Constitution takes effect; the context dates the convention and the Bill of Rights',
  },
  {
    record: 'french-revolution',
    writer: 1793,
    context: ['1789', '1792', '1794'],
    why: '1793 is the decree against the Bible; the context dates other parts of the Revolution',
  },
  {
    record: 'mehemet-ali',
    writer: 1840,
    context: ['1839'],
    why: '1840 is the ultimatum of the powers, 1839 the battle of Nezib',
  },
  {
    record: 'labor-capital',
    writer: 1893,
    context: ['1894'],
    why: '1893 opens the years of strikes Smith names, 1894 is one of those strikes',
  },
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
    context: ['1792', '1793', '1794'],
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

/** A year a writer gives, by the paragraph that gives it, and the words of the context that give the same year for the same event. */
export interface SameEvent {
  readonly record: string;
  readonly ref: string;
  readonly words: string;
}

/**
 * Every writer's year that a context with other years near it gives too, read beside his paragraph. His year standing
 * in the context is no agreement by itself: it may date something else there.
 */
export const sameEvents: ReadonlyArray<SameEvent> = [
  { record: 'necho', ref: 'DAR 44.1', words: 'defeated the Egyptians at Carchemish in 605 BC' },
  {
    record: 'xerxes-invades-greece',
    ref: 'SDP 106.1',
    words: 'Early in 480 BC the army Xerxes had gathered at Sardis crossed the Hellespont',
  },
  { record: 'artaxerxes-i', ref: 'DAR 197.2', words: 'Nehemiah in his twentieth, 444 BC' },
  { record: 'darius-ii', ref: 'DAR 53.2', words: 'February 423 BC' },
  { record: 'artaxerxes-ii', ref: 'DAR 53.2', words: 'ruled Persia from 404' },
  { record: 'alexander-the-great', ref: 'SDP 184.3', words: 'king from 336 BC' },
  { record: 'antiochus-iii', ref: 'SDP 206.1', words: 'at Magnesia in 190' },
  { record: 'magnesia', ref: 'SDP 206.1', words: 'At Magnesia, in December 190' },
  { record: 'pompey', ref: 'DAR 234.1', words: 'In early 63 BC he marched south from Antioch' },
  { record: 'julius-caesar', ref: 'SDP 213.1', words: '15 March 44 BC' },
  { record: 'ptolemy-auletes', ref: 'DAR 235.4', words: 'his death in 51 BC' },
  {
    record: 'herod-the-great',
    ref: 'DAR 510.4',
    words: 'his siege of Jerusalem, the summer of 37 BC',
  },
  { record: 'titus-70', ref: 'DAR 202.1', words: 'In 70 the Romans under Titus' },
  { record: 'heruli', ref: 'DAR 136.2', words: 'That rule ended on 15 March 493' },
  { record: 'constantine', ref: 'DAR 127.3', words: 'called the Council of Nicaea in 325' },
  { record: 'constantine', ref: 'DAR 154.6', words: 'in 330 dedicated Constantinople' },
  {
    record: 'seat-of-empire-330',
    ref: 'DAR 154.6',
    words: 'On 11 May 330 Constantine dedicated the city',
  },
  {
    record: 'alaric',
    ref: 'SSP 150.1',
    words: 'In September 408 he had put the city under a strict blockade',
  },
  {
    record: 'alaric',
    ref: 'SOT1 237.4',
    words: 'On 24 August 410 his forces began a sack of Rome',
  },
  { record: 'ostrogoths', ref: 'SDP 94.2', words: 'a siege which ended in March 538' },
  { record: 'genseric', ref: 'SSP 151.1', words: 'king of the Vandals and Alans from 428' },
  { record: 'genseric', ref: 'SSTR 15.2', words: 'in May 429 he crossed the Straits of Gibraltar' },
  { record: 'attila', ref: 'SSP 157.1', words: 'He died early in 453' },
  { record: 'attila', ref: 'SSTR 20.2', words: 'in 452 he invaded and ravaged Italy' },
  { record: 'papacy', ref: 'DAR 524.8', words: 'The French invaded in 1797 and 1798' },
  {
    record: 'fall-of-the-west-476',
    ref: 'DAR 129.3',
    words: 'In 476 the barbarian allies in Italy',
  },
  { record: 'theodoric', ref: 'DAR 464.2', words: 'won in 493' },
  {
    record: 'belisarius',
    ref: 'DAR 135.1',
    words: 'The war with the Vandals was over before the end of 534',
  },
  { record: 'belisarius', ref: 'SDP 233.1', words: 'In 533 he was sent against the Vandals' },
  {
    record: 'justinian',
    ref: 'DAR 259.3',
    words: 'conquered the Vandals of North Africa, from 533',
  },
  { record: 'justinian', ref: 'SDP 230.1', words: 'Byzantine emperor from 527 to 565' },
  { record: 'justinian', ref: 'SDP 232.1', words: 'from 533 to 534' },
  { record: 'vandal-war-533', ref: 'DAR 135.1', words: 'Gelimer surrendered in March 534' },
  { record: 'vandal-war-533', ref: 'DAR 259.3', words: 'In 533 Belisarius invaded' },
  { record: 'siege-of-rome-538', ref: 'DAR 135.1', words: 'to 12 March 538' },
  { record: 'siege-of-rome-538', ref: 'DAR 262.1', words: 'from 2 March 537' },
  {
    record: 'roman-senate-ends',
    ref: 'DAR 465.1',
    words: 'In 552 he beat the Ostrogothic king Totila',
  },
  { record: 'roman-senate-ends', ref: 'SSTR 28.1', words: 'in the East in 541' },
  { record: 'totila', ref: 'SOT1 266.2', words: 'mortally wounded, in 552' },
  {
    record: 'hegira-622',
    ref: 'DAR 477.1',
    words: 'In 622 Mohammed and his followers went from Mecca',
  },
  { record: 'abu-bakr', ref: 'DAR 474.1', words: 'the first caliph, from 632' },
  { record: 'yarmuk-636', ref: 'SOT1 299.3', words: 'In August 636' },
  { record: 'uthman', ref: 'SSP 167.1', words: 'About 647 he sent an army to conquer the Maghreb' },
  { record: 'first-crusade', ref: 'SOT1 342.2', words: 'Nicaea fell to them in June 1097' },
  { record: 'columbus', ref: 'SSP 235.1', words: 'He came upon land in October 1492' },
  { record: 'mehmed-ii', ref: 'SOT1 339.4', words: 'began the siege of the city on 6 April 1453' },
  { record: 'cateau-cambresis', ref: 'DAR 137.3', words: 'of April 1559' },
  { record: 'american-revolution', ref: 'DAR 536.4', words: 'on 4 July 1776' },
  { record: 'united-states', ref: 'DAR 444.2', words: 'from 1861 to 1865' },
  {
    record: 'french-revolution',
    ref: 'DAR 732.4',
    words: 'began with the Estates General of 1789',
  },
  {
    record: 'goddess-of-reason',
    ref: 'SSP 201.1',
    words: '10 November 1793 the Festival of Reason',
  },
  { record: 'berthier-1798', ref: 'DAR 141.1', words: 'On 10 February 1798' },
  {
    record: 'papacy-restored-1800',
    ref: 'DAR 142.1',
    words: 'on 14 March 1800 Pius VII was elected',
  },
  { record: 'millerite-movement', ref: 'DAR 597.2', words: 'Christ would come about 1843 or 1844' },
  {
    record: 'millerite-movement',
    ref: 'DAR 495.3',
    words: 'the Great Disappointment came on 22 October 1844',
  },
  { record: 'corn-laws-1846', ref: 'SSP 129.1', words: 'carried their repeal in 1846' },
  { record: 'revolutions-1848', ref: 'SSP 131.1', words: 'In February 1848 a revolution' },
  { record: 'crimean-war', ref: 'DAR 282.2', words: 'from October 1853' },
  { record: 'crimean-war', ref: 'DAR 287.2', words: 'The Treaty of Paris of 30 March 1856' },
  { record: 'american-civil-war', ref: 'DAR 444.2', words: 'from April 1861 to 1865' },
  { record: 'vatican-council', ref: 'DAR 122.1', words: '18 July 1870 the final vote' },
  { record: 'franco-prussian-war', ref: 'DAR 284.1', words: 'In July 1870 France' },
  {
    record: 'rome-1870',
    ref: 'DAR 142.1',
    words: 'In July 1870 Napoleon III called back the garrison',
  },
  {
    record: 'russo-turkish-war',
    ref: 'DAR 289.2',
    words: 'declared war on the Ottomans on 24 April 1877',
  },
];

/** A day, a season or a count a writer gives that a reference gives otherwise. A mention marks only a year, so these are held here. */
export interface OtherFigure {
  readonly record: string;
  readonly ref: string;
  readonly writer: string;
  readonly reference: string;
}

export const otherFigures: ReadonlyArray<OtherFigure> = [
  { record: 'vatican-council', ref: 'DAR 144.1', writer: 'July 21', reference: '18 July' },
  { record: 'vatican-council', ref: 'DAR 144.1', writer: '538 against 2', reference: '533 for' },
  { record: 'us-constitution', ref: 'DAR 537.1', writer: '1st of March', reference: '4 March' },
  { record: 'herod-the-great', ref: 'DAR 510.4', writer: 'spring', reference: 'summer' },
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

/** The year the mentions of one paragraph mark in a record. */
export const datedAt = (
  record: {
    readonly mentions: ReadonlyArray<Pick<Mention, 'dated' | 'quote'>>;
  },
  ref: string,
): ReadonlyArray<number> =>
  record.mentions
    .filter(({ quote }) => quote.ref === ref)
    .flatMap(({ dated }) => Option.toArray(present(dated)))
    .map(({ year }) => year.year);

/**
 * The years of a record's context that differ from what a writer gives for it: a year its `differs` lays to the
 * reference alone, and a year near one a mention gives, unless `sameEvents` holds that the context gives the writer's
 * year for the same event.
 */
export const disputedYears = (
  record: Pick<NamedRecord, 'id' | 'context' | 'differs'> & {
    readonly mentions: ReadonlyArray<Pick<Mention, 'dated' | 'quote'>>;
  },
  same: ReadonlyArray<SameEvent> = sameEvents,
): ReadonlyArray<Disputed> => {
  const given = yearsIn(record.context);
  const stated = record.differs.flatMap(({ pioneer, reference }) => {
    const his = yearsIn(pioneer);
    return yearsIn(reference).filter((year) => !his.includes(year));
  });
  const agreed = new Set(
    same.filter((each) => each.record === record.id).flatMap((each) => datedAt(record, each.ref)),
  );
  const written = [
    ...new Set(
      record.mentions
        .flatMap(({ dated }) => Option.toArray(present(dated)))
        .map(({ year }) => year.year),
    ),
  ].filter((year) => !agreed.has(year));
  return [
    ...given.filter((year) => stated.includes(year)).map((year) => ({ year, against: 'differs' })),
    ...written.flatMap((writer) =>
      given
        .filter((year) => Number(year) !== writer && Math.abs(Number(year) - writer) <= NEAR)
        .map((year) => ({ year, against: String(writer) })),
    ),
  ];
};

/** Whether a sentence names, before the first words that `gives` finds, the reference one of its spans comes from. */
const namedBefore = (
  { says, grounds }: Omit<Grounded, 'digest'>,
  gives: (text: string) => boolean,
): boolean =>
  grounds.some(({ page }) => {
    const at = says.indexOf(sourceOf(page));
    return at >= 0 && !gives(says.slice(0, at));
  });

/** Whether a sentence that gives a year says first whose it is. */
export const saysWhose = (sentence: Omit<Grounded, 'digest'>, year: string): boolean =>
  namedBefore(sentence, (text) => givesYear(text, year));

/** Whether a sentence gives a day, a season or a count, and says first whose it is. */
export const laysFigure = (sentence: Omit<Grounded, 'digest'>, figure: string): boolean =>
  sentence.says.includes(figure) && namedBefore(sentence, (text) => text.includes(figure));
