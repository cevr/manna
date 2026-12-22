import { EGW, herald, SNOW } from '../cite.ts';
import { BLISS } from '../lives/works.ts';
import {
  almagest,
  almagestText,
  arrian,
  darkDay,
  darkness,
  josephus,
  leonids,
  livy,
  lunarCanon,
  phaseTable,
  phlegon,
  plutarch,
  solarCanon,
  tacitus,
} from './references.ts';
import type { Bearing, Observation } from './schema.ts';
import {
  cite,
  EDINBURGH,
  FERGUSON,
  FIRST_CENTURY,
  HALES,
  JARVIS,
  LOUGHBOROUGH,
  WHITING,
} from './voices.ts';

const event = (id: string): Bearing => ({ kind: 'event', id });
const landmark = (id: string): Bearing => ({ kind: 'landmark', id });

const PTOLEMY = 'Ptolemy, Almagest';
const SEVENTH: ReadonlyArray<Bearing> = [event('decree-of-artaxerxes'), landmark('decree-457')];

/** What ancient writers and eye witnesses recorded of the sky, oldest first. */
export const observations: ReadonlyArray<Observation> = [
  {
    id: 'mardokempad-1',
    name: 'The eclipse of the first year of Mardokempad',
    what: 'The moon was wholly eclipsed at Babylon. It is the oldest eclipse Ptolemy dates by a king.',
    source: { work: PTOLEMY, place: 'IV, 6' },
    dated: 'Year 1 of Mardokempad, the night of 29/30 Thoth',
    egyptian: { year: 27, month: 1, day: 29 },
    eclipses: ['lunar-721bc-03-19'],
    bears: [landmark('hoshea-bound'), ...SEVENTH],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 25.2',
        HALES.era,
        'of which the first happened in the first year, and the two others in the second year of Mardok Empadus',
      ),
    ],
    references: [
      almagest(
        'The oldest eclipse Ptolemy gives in the Almagest: year 1 of Mardokempad, 29/30 Thoth, Babylon, total, 19 March 721 BC.',
      ),
    ],
  },
  {
    id: 'mardokempad-2-thoth',
    name: 'The first eclipse of the second year of Mardokempad',
    what: "At midnight 3 digits of the moon's breadth, of twelve, were eclipsed at Babylon.",
    source: { work: PTOLEMY, place: 'IV, 6' },
    dated: 'Year 2 of Mardokempad, the night of 18/19 Thoth',
    egyptian: { year: 28, month: 1, day: 18 },
    digits: 3,
    differs: 'The computed eclipse covers fewer digits than he gives.',
    eclipses: ['lunar-720bc-03-08'],
    bears: SEVENTH,
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 25.2',
        HALES.era,
        'of which the first happened in the first year, and the two others in the second year of Mardok Empadus',
      ),
    ],
    references: [
      almagest(
        'Year 2 of Mardokempad, 18/19 Thoth, midnight, Babylon: a partial eclipse of the moon of 3 digits, twelve digits making its whole breadth, 8 March 720 BC.',
      ),
    ],
  },
  {
    id: 'mardokempad-2-phamenoth',
    name: 'The later eclipse of the second year of Mardokempad',
    what: 'After the moon rose at Babylon more than 6 digits of it were eclipsed.',
    source: { work: PTOLEMY, place: 'IV, 6' },
    dated: 'Year 2 of Mardokempad, the night of 15/16 Phamenoth',
    egyptian: { year: 28, month: 7, day: 15 },
    digits: 6,
    eclipses: ['lunar-720bc-09-01'],
    bears: SEVENTH,
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 25.2',
        HALES.era,
        'of which the first happened in the first year, and the two others in the second year of Mardok Empadus',
      ),
    ],
    references: [
      almagest(
        'Year 2 of Mardokempad, 15/16 Phamenoth, after moonrise, Babylon: a partial eclipse of the moon of more than 6 digits, 1 September 720 BC.',
      ),
    ],
  },
  {
    id: 'nabopolassar-5',
    name: 'The eclipse of year 5 of Nabopolassar',
    what: 'Towards the end of the night 3 digits of the moon were eclipsed at Babylon.',
    source: { work: PTOLEMY, place: 'V, 14' },
    dated: 'Year 5 of Nabopolassar, year 127 of Nabonassar, the night of 27/28 Athyr',
    egyptian: { year: 127, month: 3, day: 27 },
    digits: 3,
    differs: 'The computed eclipse covers fewer digits than he gives.',
    eclipses: ['lunar-621bc-04-22'],
    bears: [landmark('nebuchadnezzar'), landmark('captivity-607')],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 39',
        HALES.list,
        '621.M.April 21. Morn. 6, 22; dig. 2.5; fifth of Nabopolassar.-Ptolemy.',
      ),
    ],
    references: [
      almagest(
        'Year 5 of Nabopolassar, year 127 of Nabonassar, 27/28 Athyr, towards the end of the eleventh hour of the night, Babylon: a partial eclipse of the moon of 3 digits, 22 April 621 BC.',
      ),
      almagestText(
        'The eclipse of year 5 of Nabopolassar: at its greatest one quarter of the breadth of the moon was eclipsed.',
      ),
    ],
  },
  {
    id: 'cambyses-7',
    name: 'The eclipse of the seventh year of Cambyses',
    what: 'One hour before midnight half of the moon was eclipsed at Babylon. Bliss, after Petavius, makes it the cardinal point of the times before and after it.',
    source: { work: PTOLEMY, place: 'V, 14' },
    dated: 'Year 7 of Cambyses, year 225 of Nabonassar, the night of 17/18 Phamenoth',
    egyptian: { year: 225, month: 7, day: 17 },
    digits: 6,
    eclipses: ['lunar-523bc-07-16'],
    bears: [event('decree-of-cyrus'), event('decree-of-darius'), ...SEVENTH],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 141.4',
        BLISS,
        'Ptolemy mentions an eclipse of the moon, in the seventh year of Cambyses',
      ),
      cite(
        'asc',
        'ASC 141.5',
        BLISS,
        'Consequently, as Petavius observes, it is “the cardinal point and foundation, on which depend the arrangement of preceding and succeeding',
      ),
    ],
    references: [
      almagest(
        'Kambyses, year 225 of Nabonassar, 17/18 Phamenoth, one hour before midnight, Babylon: half of the moon was eclipsed, 16 July 523 BC. The list prints year 1 of Kambyses for the year 7 of the page that tells the eclipse.',
      ),
      almagestText(
        'The eclipse was observed in the seventh year of Kambyses, one hour before midnight at Babylon, when half of the moon was eclipsed.',
      ),
    ],
  },
  {
    id: 'darius-20',
    name: 'The eclipse of the twentieth year of Darius',
    what: 'The moon was eclipsed in part, it seems at Babylon: the list of the observations marks the place with a question.',
    source: { work: PTOLEMY, place: 'IV, 9' },
    dated: 'Year 20 of Darius, the night of 28/29 Epiphi',
    egyptian: { year: 246, month: 11, day: 28 },
    digits: 3,
    eclipses: ['lunar-502bc-11-19'],
    bears: [event('decree-of-darius'), event('temple-rebuilt'), ...SEVENTH],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 145.2',
        BLISS,
        'An eclipse of the moon, observed in the twentieth year of Darius, is found, by astronomical calculation, to have occurred B. C. 502.',
      ),
      cite(
        'asc',
        'ASC 39',
        HALES.list,
        '502.M.Nov. 19. Morn. 8, 21; dig. 2; twentieth of Darius Hystaspes.',
      ),
    ],
    references: [
      almagest(
        'Year 20 of Darius, 28/29 Epiphi, Babylon (the list marks the place with a question): a partial eclipse of the moon of 3 digits, 19 November 502 BC.',
      ),
    ],
  },
  {
    id: 'darius-31',
    name: 'The eclipse of year 31 of Darius',
    what: 'The moon was eclipsed in part, it seems at Babylon: the list of the observations marks the place with a question. It is the last eclipse Ptolemy dates by a Persian king before Artaxerxes.',
    source: { work: PTOLEMY, place: 'IV, 9' },
    dated:
      'Year 31 of Darius, year 257 of Nabonassar by the calendar where the list prints 256, the night of 3/4 Tybi',
    egyptian: { year: 257, month: 5, day: 3, printed: 256 },
    digits: 2,
    eclipses: ['lunar-491bc-04-25'],
    bears: [event('temple-rebuilt'), ...SEVENTH],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 145.3',
        BLISS,
        'Another of the moon, observed in his thirty-first year, is found to have been B. C. 491.',
      ),
      cite(
        'asc',
        'ASC 39',
        HALES.list,
        '491.M.April 25. Morn. 0, 12; dig. 1; thirty-first of Darius Hystaspes.',
      ),
    ],
    references: [
      almagest(
        'Year 31 of Darius, year 256 of Nabonassar, 3/4 Tybi, Babylon (the list marks the place with a question): a partial eclipse of the moon of 2 digits, 25 April 491 BC. The next eclipses of the list are of 383 and 382 BC, so Ptolemy dates none by the Persian kings Xerxes or Artaxerxes.',
      ),
    ],
  },
  {
    id: 'xerxes-sun',
    name: 'The eclipse of the sun put at the end of Xerxes',
    what: 'Two writers of 1845 set an eclipse of the sun at the death of Xerxes. The one of 30 April falls in 463 BC, after the news of the new king had reached Egypt.',
    source: {
      work: 'The Edinburgh Encyclopedia, as the Jubilee Standard quotes it',
      place: 'JUBST May 29, 1845, page 92.2',
    },
    dated: 'Followed by the assassination of Xerxes',
    eclipses: ['solar-463bc-04-30', 'solar-464bc-05-11'],
    bears: SEVENTH,
    scriptures: [],
    quotes: [
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 92.2',
        EDINBURGH,
        '‘Eclipse of the sun, April 30, B. C. 464, which was followed by the assassination of Xerxes by Artabanus.’',
      ),
      cite(
        'jubilee-standard',
        'JUBST July 10,  1845, page 142.2',
        'H. H. Gross',
        'That fourth king was Xerxes the Great, who died in B. C. 464, as is established by an eclipse which occurred when he was on his death bed;',
      ),
    ],
    references: [
      solarCanon('-0499--0400')(
        'A total eclipse of the sun on 30 April 463 BC, and a partial one on 10 May 464 BC. Egypt had the news of the new king by January 464 BC. Two writers of 1845 named one of these.',
      ),
    ],
  },
  {
    id: 'phanostratos-december',
    name: 'The eclipse of December 383 BC',
    what: 'A small eclipse of the moon began half an hour before the night was over.',
    source: { work: PTOLEMY, place: 'IV, 11' },
    dated: 'The archon Phanostratos at Athens, year 366 of Nabonassar, the night of 26/27 Thoth',
    egyptian: { year: 366, month: 1, day: 26 },
    differs:
      'By the computation the moon had likely set at Babylon some minutes before the eclipse began.',
    eclipses: ['lunar-383bc-12-23'],
    bears: SEVENTH,
    scriptures: [],
    quotes: [],
    references: [
      almagest(
        'Archon Phanostratos at Athens, year 366 of Nabonassar, 26/27 Thoth, Babylon (the list marks the place with a question): a small eclipse of the moon, begun one half hour before the night was over, 23 December 383 BC.',
      ),
    ],
  },
  {
    id: 'phanostratos-june',
    name: 'The eclipse of June 382 BC',
    what: 'The moon was eclipsed in part in the evening, it seems at Babylon: the list of the observations marks the place with a question.',
    source: { work: PTOLEMY, place: 'IV, 11' },
    dated:
      'The archon Phanostratos at Athens, year 366 of Nabonassar, the night of 24/25 Phamenoth',
    egyptian: { year: 366, month: 7, day: 24 },
    eclipses: ['lunar-382bc-06-18'],
    bears: SEVENTH,
    scriptures: [],
    quotes: [],
    references: [
      almagest(
        'Archon Phanostratos at Athens, year 366 of Nabonassar, 24/25 Phamenoth, Babylon (the list marks the place with a question): a partial eclipse of the moon in the evening, 18 June 382 BC.',
      ),
    ],
  },
  {
    id: 'euandros-december',
    name: 'The eclipse of December 382 BC',
    what: 'The moon was wholly eclipsed at Babylon.',
    source: { work: PTOLEMY, place: 'IV, 11' },
    dated: 'The archon Euandros at Athens, year 367 of Nabonassar, the night of 16/17 Thoth',
    egyptian: { year: 367, month: 1, day: 16 },
    eclipses: ['lunar-382bc-12-12'],
    bears: SEVENTH,
    scriptures: [],
    quotes: [],
    references: [
      almagest(
        'Archon Euandros at Athens, year 367 of Nabonassar, 16/17 Thoth, Babylon: a total eclipse of the moon, 12 December 382 BC.',
      ),
    ],
  },
  {
    id: 'arbela-moon',
    name: 'The eclipse before the battle of Arbela',
    what: 'The moon was eclipsed on the eleventh night before the armies of Alexander and Darius faced each other. Whiting counts the years of the kings back from the battle to Artaxerxes.',
    source: { work: 'Plutarch, Life of Alexander', place: '31' },
    dated: 'The month Boëdromion, about the beginning of the Mysteries at Athens',
    differs: 'Arrian calls the eclipse nearly total; the computed one was total.',
    eclipses: ['lunar-331bc-09-20'],
    bears: [landmark('arbela'), ...SEVENTH],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 153.4',
        BLISS,
        'By astronomical calculation it is found that the moon was eclipsed in the meridian of Arbela, on the night of September 20th, B. C. 331',
      ),
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 92.4',
        WHITING,
        'This battle was preceded by an eclipse of the moon, which occurred September 20th, B. C. 331, eleven days previous to the battle.',
      ),
      cite(
        'jubilee-standard',
        'JUBST May 29,  1845, page 92.4',
        WHITING,
        'and ascertain the era when Artaxerxes took the crown, by reckoning backward.',
      ),
    ],
    references: [
      arrian('VII')(
        'Arrian tells that while Alexander rested his army at the Tigris an eclipse of the moon nearly total occurred, and Aristander held it a good omen for the battle in that month.',
      ),
      arrian('XV')(
        'The battle was fought in the archonship of Aristophanes at Athens, in the month Pyanepsion, in the same month in which the moon was eclipsed.',
      ),
      lunarCanon('-0399--0300')('A total eclipse of the moon on 20 September 331 BC.'),
      plutarch(
        'In the month Boëdromion, about the beginning of the Mysteries at Athens, the moon suffered an eclipse, and on the eleventh night after it the armies of Alexander and Darius were in sight of one another; the note gives 20 September 331 BC.',
      ),
    ],
  },
  {
    id: 'philometor-7',
    name: 'The eclipse of the seventh year of Ptolemy Philometor',
    what: 'The moon was eclipsed in part, seven digits of it. Hales counts back from it 573 whole years to the beginning of the era of Nabonassar.',
    source: { work: PTOLEMY, place: 'VI, 5' },
    dated: 'Year 7 of Ptolemy Philometor, year 574 of Nabonassar, the night of 27/28 Phamenoth',
    egyptian: { year: 574, month: 7, day: 27 },
    digits: 7,
    eclipses: ['lunar-174bc-05-01'],
    bears: SEVENTH,
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 26.1',
        HALES.philometor,
        'Ptolemy himself mentions a lunar eclipse of 7 digits, in the 7th year of Ptolemy Philometor, and 574th year from Nabonassar',
      ),
      cite(
        'asc',
        'ASC 26.1',
        HALES.philometor,
        'this year, b. c. 174, added to 573 years complete, gives b. c. 747, for the commencement of the Era.',
      ),
    ],
    references: [
      almagest(
        'Year 7 of Ptolemy Philometor, year 574 of Nabonassar, 27/28 Phamenoth, Alexandria: a partial eclipse of the moon of 7 digits, 1 May 174 BC.',
      ),
    ],
  },
  {
    id: 'pydna-moon',
    name: 'The eclipse before the battle of Pydna',
    what: 'A Roman tribune told the soldiers beforehand that the moon would be eclipsed on the night before the battle.',
    source: { work: 'Livy, The History of Rome', place: 'XLIV, 37' },
    dated: 'The night before the battle',
    eclipses: ['lunar-168bc-06-21'],
    bears: [landmark('pydna')],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 157.2',
        JARVIS,
        'of which we are able to fix its date with precision, by the total eclipse of the moon, which took place the evening before the battle, Tuesday, June 21st',
      ),
    ],
    references: [
      livy(
        'Before the battle of Pydna a Roman military tribune told the soldiers beforehand that the moon would be eclipsed on the following night, from the second hour to the fourth.',
      ),
    ],
  },
  {
    id: 'actium-sun',
    name: 'The eclipse before the battle of Actium',
    what: 'The sun was eclipsed about sunset twelve days before the battle.',
    source: {
      work: 'Jarvis, Chronological Introduction to the History of the Church, as Bliss cites it',
      place: 'ASC 164.2',
    },
    dated: 'Twelve days before the battle',
    eclipses: ['solar-31bc-08-20'],
    bears: [landmark('actium')],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 164.2',
        BLISS,
        'an eclipse of the sun, which occurred twelve days previously, and which is ascertained astronomically to have been on the 20th of August',
      ),
      cite(
        'asc',
        'ASC 40',
        HALES.list,
        '31.S.Aug. 20. Sunset; great eclipse; battle of Actium, Sept. 3.',
      ),
    ],
    references: [
      solarCanon('-0099-0000')(
        'An annular eclipse of the sun on 20 August 31 BC, greatest at 17:20 Universal Time.',
      ),
    ],
  },
  {
    id: 'herod-moon',
    name: "The eclipse before Herod's death",
    what: 'The moon was eclipsed on the night Herod burnt Matthias alive, in his last sickness. Three other eclipses of the moon of 5 BC and 1 BC stand beside the one of 13 March 4 BC that the pioneers name.',
    source: { work: 'Josephus, Antiquities of the Jews', place: 'XVII, 6, 4 (17.167)' },
    dated: "Herod's last sickness, before a passover",
    eclipses: ['lunar-4bc-03-13', 'lunar-5bc-03-23', 'lunar-5bc-09-15', 'lunar-1bc-01-10'],
    bears: [event('birth-of-christ'), landmark('baptism-27')],
    scriptures: [],
    quotes: [
      cite(
        'signs-1843-winter',
        herald('December 20,  1843', '150.30'),
        'Signs of the Times, December 20, 1843',
        'mentions the burning of Matthias, and says, “And that very night there was an eclipse of the moon.”',
      ),
      cite(
        'trmc',
        'TRMC August 22,  1844, page 2.3',
        SNOW,
        'the astronomical tables prove this eclipse to have been on the 13th of March, in the year of the Julian period 4710.',
      ),
      cite(
        'asc',
        'ASC 29.2',
        HALES.nativity,
        'Herod’s death was also shortly after the lunar eclipse of March 13, u. c. 750, between that and the passover',
      ),
    ],
    references: [
      josephus(
        'Herod burnt Matthias, who had raised the sedition, with his companions, alive; and that very night there was an eclipse of the moon.',
      ),
      lunarCanon('-0099-0000')(
        'Total eclipses of the moon on 23 March and 15 September 5 BC, a partial one on 13 March 4 BC, and a total one in the night of 9 to 10 January 1 BC: the one the pioneers name and three other eclipses.',
      ),
    ],
  },
  {
    id: 'pannonia-moon',
    name: 'The eclipse after the death of Augustus',
    what: 'The failing of the moon in a clear sky turned the soldiers of the mutiny in Pannonia, soon after Augustus died and Tiberius succeeded him.',
    source: { work: 'Tacitus, The Annals', place: 'I, 28' },
    dated: 'The mutiny after the death of Augustus',
    eclipses: ['lunar-14ad-09-27'],
    bears: [event('baptism'), landmark('baptism-27'), landmark('into-galilee')],
    scriptures: [
      { ref: 'Luke 3:1', text: 'Now in the fifteenth year of the reign of Tiberius Caesar' },
    ],
    quotes: [
      cite(
        'asc',
        'ASC 167.1',
        BLISS,
        'till an eclipse-which occurred a few days after the death of Augustus-frightened them into their duty. This eclipse occurred September 27th, U. C. 767. A. D. 14.',
      ),
    ],
    references: [
      tacitus(
        "In the mutiny of the legions of Pannonia, when Tiberius had succeeded Augustus, the moon's radiance seemed to die away in a clear sky, and the soldiers took it as an omen.",
      ),
    ],
  },
  {
    id: 'phlegon-sun',
    name: "Phlegon's great eclipse of the sun",
    what: 'Phlegon tells of the greatest eclipse of the sun, when it became night in the sixth hour and stars appeared. Ferguson puts it at the crucifixion, and finds that no total eclipse of the sun could be seen at Jerusalem in that year in a natural way.',
    source: {
      work: 'Phlegon, Olympiads, in Eusebius and Origen',
      place: 'as Ferguson and Hales cite him',
    },
    dated: 'The 4th year of the 202nd Olympiad, as Ferguson gives it',
    eclipses: ['solar-29ad-11-24', 'solar-32ad-04-28', 'solar-33ad-03-19', 'solar-33ad-09-12'],
    bears: [event('cross'), landmark('cross-33')],
    scriptures: [],
    quotes: [
      cite(
        'mwv1',
        'MWV1 248.2',
        FERGUSON,
        'was the 4th of the 202nd Olympiad; in which year, Phlegon, a heathen writer, tells us there was a most extraordinary eclipse of the sun',
      ),
      cite(
        'mwv1',
        'MWV1 248.2',
        FERGUSON,
        'But I find by calculation, that there could be no total eclipse of the sun at Jerusalem, in a natural way, in that year.',
      ),
      cite(
        'mwv1',
        'MWV1 248.2',
        FERGUSON,
        'the great darkness for three hours at the time of our Savior’s crucifixion, as mentioned by the evangelist; a darkness altogether supernatural',
      ),
    ],
    references: [
      phlegon(
        'As Origen reports him, Phlegon told of the greatest eclipse of the sun, in the reign of Tiberius, when it became night in the sixth hour of the day so that stars appeared, with a great earthquake.',
      ),
      solarCanon('0001-0100')(
        'A total eclipse of the sun on 24 November AD 29, a partial one on 28 April AD 32, a total one on 19 March and an annular one on 12 September AD 33.',
      ),
    ],
  },
  {
    id: 'darkness-at-the-cross',
    name: 'The darkness at the crucifixion',
    what: 'The sun was darkened from the sixth hour to the ninth. The passover stands at about full moon, when the moon could not possibly eclipse the sun, so this was no eclipse of the sun.',
    source: { work: 'The Gospels', place: 'Matthew 27:45, Mark 15:33, Luke 23:44, 45' },
    dated: 'The day of the crucifixion, the preparation of the passover',
    eclipses: [],
    bears: [event('cross'), landmark('cross-31'), landmark('cross-33')],
    scriptures: [
      {
        ref: 'Matthew 27:45',
        text: 'Now from the sixth hour there was darkness over all the land unto the ninth hour.',
      },
      {
        ref: 'Mark 15:33',
        text: 'there was darkness over the whole land until the ninth hour.',
      },
      {
        ref: 'Luke 23:45',
        text: 'And the sun was darkened, and the veil of the temple was rent in the midst.',
      },
      {
        ref: 'John 19:14',
        text: 'And it was the preparation of the passover, and about the sixth hour:',
      },
      {
        ref: 'Amos 8:9',
        text: 'I will cause the sun to go down at noon, and I will darken the earth in the clear day:',
      },
    ],
    quotes: [
      cite(
        'asc',
        'ASC 172.2',
        HALES.passion,
        'and also in its time, about full moon, when the moon could not possibly eclipse the sun.',
      ),
      cite(
        'mwv1',
        'MWV1 248.2',
        FERGUSON,
        'a darkness altogether supernatural, as the moon was then in the side of the heavens opposite to the sun',
      ),
    ],
    references: [
      darkness(
        'The Gospels tell of the darkness on the day of the crucifixion. An eclipse of the sun could not have been the cause: it falls only at new moon, and the passover at full moon.',
      ),
    ],
  },
  {
    id: 'moon-of-april-31',
    name: 'The eclipse of the moon in April AD 31',
    what: 'Pingré computed that the moon was eclipsed in the evening of 25 April AD 31. Hales finds the full moon of the passover, on the 27th of March, from it.',
    source: {
      work: "Pingré's tables, as Hales cites them",
      place: 'HST December 5, 1843, page 136.8',
    },
    dated: 'By computation; we found no writer who saw it',
    eclipses: ['lunar-31ad-04-25'],
    bears: [event('cross'), landmark('cross-31')],
    scriptures: [],
    quotes: [
      cite(
        'signs-1843-winter',
        herald('December 5,  1843', '136.8'),
        HALES.signs,
        'it follows from an eclipse of the moon in Pingre’s tables April 25th, at nine in the afternoon',
      ),
      cite(
        'signs-1843-winter',
        herald('December 5,  1843', '136.8'),
        HALES.signs,
        'that the Paschal full moon, that year fell on the 27th of March',
      ),
    ],
    references: [
      lunarCanon('0001-0100')(
        'A partial eclipse of the moon on 25 April AD 31, greatest at 20:12 Universal Time, in the evening at Jerusalem. The eclipse Pingré computed is this one.',
      ),
    ],
  },
  {
    id: 'moon-of-april-33',
    name: 'The eclipse of the moon on Friday 3 April AD 33',
    what: 'The moon rose at Jerusalem already partly eclipsed on the evening of the Friday that Ferguson takes for the day of the crucifixion.',
    source: { work: "NASA's catalogue of lunar eclipses", place: 'LE0001-0100, 3 April 33' },
    dated: 'By computation; we found no pioneer who names it',
    eclipses: ['lunar-33ad-04-03'],
    bears: [event('cross'), landmark('cross-33')],
    scriptures: [],
    quotes: [],
    references: [
      lunarCanon('0001-0100')(
        'A partial eclipse of the moon on Friday 3 April AD 33, greatest at 14:48 Universal Time, before the moon rose at Jerusalem; it was still partly eclipsed there at moonrise. Ferguson takes that Friday for the day of the crucifixion.',
      ),
    ],
  },
  {
    id: 'cremona-moon',
    name: 'The eclipse at the battle of Cremona',
    what: 'The moon was eclipsed on the night of the battle of Cremona, the year before Jerusalem was destroyed.',
    source: { work: 'Bliss, Analysis of Sacred Chronology', place: 'ASC 182.1' },
    dated: 'The night of the battle, the year before the destruction',
    eclipses: ['lunar-69ad-10-18'],
    bears: [event('jerusalem-ad-70')],
    scriptures: [],
    quotes: [
      cite(
        'asc',
        'ASC 182.1',
        BLISS,
        'The date of the destruction of Jerusalem is astronomically ascertained, by the date of the lunar eclipse the year previous, on the night of the battle of Cremona.',
      ),
    ],
    references: [
      lunarCanon('0001-0100')('A partial eclipse of the moon on 18 October AD 69, magnitude 0.91.'),
    ],
  },
  {
    id: 'dark-day-moon',
    name: 'The moon of the dark day',
    what: 'The dark day of 19 May 1780 came the day after full moon, so it was no eclipse of the sun. The moon seen that night was red.',
    source: { work: "The witnesses of New England's Dark Day", place: 'New England' },
    dated: '19 May 1780 and the night after it',
    eclipses: ['solar-1780ad-05-04'],
    moon: 'dark-day-1780',
    bears: [landmark('dark-day-1780')],
    scriptures: [
      {
        ref: 'Revelation 6:12',
        text: 'and the sun became black as sackcloth of hair, and the moon became as blood;',
      },
    ],
    quotes: [
      cite(
        'gsam',
        'GSAM 94.3',
        LOUGHBOROUGH,
        'It was no eclipse, as the moon had fulled the day before.',
      ),
    ],
    references: [
      darkDay(
        'On 19 May 1780 the day grew dark over New England; when night came, observers saw the moon coloured red.',
      ),
      phaseTable('1701')('Full moon on 18 May 1780 at 11:03 Universal Time.'),
    ],
  },
  {
    id: 'falling-stars',
    name: 'The stars of 13 November 1833',
    what: 'The stars fell over all the United States in the great meteoric shower. It came two days after new moon, when the moon gives the night little light.',
    source: { work: 'The witnesses of the shower', place: 'North America' },
    dated: '13 November 1833',
    eclipses: [],
    moon: 'stars-1833',
    bears: [landmark('stars-1833')],
    scriptures: [
      {
        ref: 'Revelation 6:13',
        text: 'And the stars of heaven fell unto the earth, even as a fig tree casteth her untimely figs',
      },
    ],
    quotes: [
      cite(
        'dar',
        'DAR 424.1',
        FIRST_CENTURY,
        'is that of the 13th of November, 1833, the whole firmament, over all the United States, being then, for hours, in fiery commotion.',
      ),
      cite(
        'gc88',
        'GC88 332.4',
        EGW,
        'This prophecy received a striking and impressive fulfillment in the great meteoric shower of November 13, 1833.',
      ),
    ],
    references: [
      leonids(
        'The 1833 storm of the Leonids was seen over North America; the earth met a trail of dust the comet Tempel-Tuttle had left in 1800.',
      ),
      phaseTable('1801')(
        'New moon on 11 November 1833 at 17:38 Universal Time, two days before the shower, when the moon gives little light.',
      ),
    ],
  },
];
