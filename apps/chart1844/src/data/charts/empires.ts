import type { ChartElement } from '../../schema.ts';
import { cite } from '../cite.ts';
import { ad, at, bc, box } from './place.ts';

/** The head of gold: Babylon */
export const imageBabylon: ChartElement = {
  id: 'image-babylon',
  charts: ['1843', '1850'],
  group: 'empires',
  title: 'The head of gold: Babylon',
  scriptures: [{ ref: 'Daniel 2:38', text: 'Thou [art] this head of gold.' }],
  symbol: 'The head of the image of Daniel 2, crowned, lettered BABYLON.',
  position: 'Top left of both charts, the head of the standing image.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 43.1',
      'William Miller',
      '“The head of Gold’ represented the Chaldean kingdom',
    ),
  ],
  depth: {
    line: "The image's head of gold is Babylon, the first of four kingdoms.",
    paragraph:
      'Daniel told Nebuchadnezzar, "Thou art this head of gold". Both charts set the head at the top of a standing image whose four metals come down the page as the years come down, so the image is itself a time line: gold, silver, brass, iron, then iron and clay.',
    argument: [
      'Daniel 2:38: "Thou art this head of gold."',
      'Miller: the head of gold represented the Chaldean kingdom (MWV2 43.1).',
      'Neither chart prints a year for the start of Babylon; both print its fall, 538 B.C. (see the Media and Persia element).',
    ],
  },
  placements: [
    at('1843', box(0.06, 0.21, 0.02, 0.12), 'c43-head'),
    at('1850', box(0.02, 0.27, 0.02, 0.12), 'c50-head'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The breast and arms of silver: Media and Persia */
export const imageMediaPersia: ChartElement = {
  id: 'image-media-persia',
  charts: ['1843', '1850'],
  group: 'empires',
  title: 'The breast and arms of silver: Media and Persia',
  scriptures: [
    { ref: 'Daniel 2:39', text: 'And after thee shall arise another kingdom inferior to thee' },
    { ref: 'Daniel 5:30', text: 'In that night was Belshazzar the king of the Chaldeans slain.' },
  ],
  span: { start: bc(538), end: bc(332) },
  symbol:
    'The silver breast and arms of the image, lettered MEDIA AND PERSIA; and the date 538 for the overthrow of Babylon.',
  position: 'Below the head of the image, top left; the date 538 in the date column beside it.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 43.1',
      'William Miller',
      '“the breast and arms of silver” represented the Medes and Persians',
    ),
  ],
  depth: {
    line: 'Media and Persia, from the fall of Babylon in 538 B.C. to Alexander in 332 B.C.',
    paragraph:
      "The silver breast and arms are the kingdom that followed Babylon. Both charts print 538 B.C. for the overthrow of ancient Babylon (the 1843 chart cites Daniel 5:30-31) and 332 B.C. for Alexander's conquest of Persia, which bound the silver kingdom.",
    argument: [
      'Daniel 2:39: another kingdom inferior to Babylon.',
      'Daniel 5:30: Belshazzar slain the night Babylon fell; both charts print 538 B.C.',
      'Miller: the breast and arms of silver represented the Medes and Persians (MWV2 43.1).',
      'Both charts print 332 for Alexander overcoming Persia.',
    ],
  },
  placements: [
    at('1843', box(0.06, 0.24, 0.11, 0.21), 'c43-breast'),
    at('1843', box(0.505, 0.62, 0.1, 0.13), 'c43-538bc'),
    at('1850', box(0.02, 0.3, 0.12, 0.2), 'c50-breast'),
    at('1850', box(0.385, 0.46, 0.085, 0.1), 'c50-538bc'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The belly and thighs of brass: Grecia */
export const imageGrecia: ChartElement = {
  id: 'image-grecia',
  charts: ['1843', '1850'],
  group: 'empires',
  title: 'The belly and thighs of brass: Grecia',
  scriptures: [
    {
      ref: 'Daniel 2:39',
      text: 'another third kingdom of brass, which shall bear rule over all the earth',
    },
  ],
  symbol: 'The brass belly and thighs of the image, lettered GRECIA.',
  position: 'The middle of the image, left side of both charts.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 43.1',
      'William Miller',
      '“the belly and thighs of brass, which were to bear rule over all the earth,” the Grecian.',
    ),
  ],
  depth: {
    line: "Grecia, the kingdom of brass, from Alexander's conquest of Persia in 332 B.C.",
    paragraph:
      'The third kingdom of brass "shall bear rule over all the earth". Miller read it as the Grecian empire of Alexander. The 1850 chart adds 168 B.C., Rome\'s conquest of the first division of Greece, which the 1843 chart does not print.',
    argument: ['Daniel 2:39.', 'Miller: the belly and thighs of brass, the Grecian (MWV2 43.1).'],
  },
  placements: [
    at('1843', box(0.06, 0.22, 0.2, 0.32), 'c43-belly'),
    at('1850', box(0.02, 0.3, 0.2, 0.25), 'c50-belly'),
  ],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'changed',
      text: 'The 1850 chart prints 168 B.C., "Rome conquered the 1st division of Greece"; the 1843 chart has no 168.',
    },
  ],
};

/** The legs of iron: Rome */
export const imageRome: ChartElement = {
  id: 'image-rome',
  charts: ['1843', '1850'],
  group: 'empires',
  title: 'The legs of iron: Rome',
  scriptures: [{ ref: 'Daniel 2:40', text: 'And the fourth kingdom shall be strong as iron' }],
  symbol:
    'The iron legs of the image: PAGAN ROME (1843); FOURTH KINGDOM OF IRON, IMPERIAL ROME (1850).',
  position: 'The legs of the image, left side of both charts.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 43.1',
      'William Miller',
      'fitly represent the Roman kingdom,which still exists, although in a broken state',
    ),
  ],
  depth: {
    line: 'The fourth kingdom, strong as iron, is Rome.',
    paragraph:
      'The legs of iron are the fourth kingdom. The 1843 chart letters them Pagan Rome; the 1850 chart, Imperial Rome. Miller held that the legs and the feet of iron and clay represent the Roman kingdom, which still existed in his day in a broken state.',
    argument: [
      'Daniel 2:40.',
      'Miller: the legs of iron and the feet represent the Roman kingdom, still existing although broken (MWV2 43.1).',
    ],
  },
  placements: [
    at('1843', box(0.06, 0.22, 0.33, 0.5), 'c43-legs'),
    at('1850', box(0.02, 0.16, 0.25, 0.4), 'c50-legs'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The feet and toes: Rome divided into ten kingdoms */
export const tenKingdoms: ChartElement = {
  id: 'ten-kingdoms',
  charts: ['1843', '1850'],
  group: 'empires',
  title: 'The feet and toes: Rome divided into ten kingdoms',
  scriptures: [
    { ref: 'Daniel 2:41', text: 'the kingdom shall be divided' },
    {
      ref: 'Daniel 2:43',
      text: 'they shall not cleave one to another, even as iron is not mixed with clay',
    },
  ],
  span: { start: ad(356), end: ad(490) },
  symbol:
    'The feet and toes of iron and clay; on the 1843 chart the ten kingdoms drawn as ten pieces with their dates, three set apart.',
  position: 'Foot of the image and the panel below it, left side; the date 490 in the date column.',
  quotes: [
    cite(
      'tsam',
      'TSAM 84.6',
      'Apollos Hale',
      'Before A. D. 483 the following ten kingdoms had risen in western Rome.',
    ),
    cite('tsam', 'TSAM 84.7', 'Apollos Hale', '1. The Huns, about A. D. 356.'),
    cite(
      'tsam',
      'TSAM 84.16',
      'Apollos Hale',
      '10. Lombards in the north of Germany, 483, in Hungary, 526.',
    ),
  ],
  depth: {
    line: 'The toes and the ten horns are the ten kingdoms Rome was divided into, complete by 490.',
    paragraph:
      'The 1843 chart names the ten: Huns 356, Visigoths 378, Ostrogoths 377, Franks 407, Vandals 407, Sueves 407, Saxons 476, Heruli 476, Burgundians 407, Lombards 483, the list and dates of Hale\'s Second Advent Manual; and it prints 490 for the division "completed into ten kingdoms". The 1850 chart drops the names and keeps "Ten HORNS arose 490".',
    argument: [
      'Daniel 2:41-43: a divided kingdom, iron mixed with clay, not cleaving one to another.',
      'Hale lists the ten kingdoms with these dates (TSAM 84.6-84.16).',
      'Both charts: 490, the ten horns arisen.',
    ],
  },
  placements: [
    at('1843', box(0.08, 0.22, 0.49, 0.51), 'c43-feet'),
    at('1843', box(0.06, 0.27, 0.545, 0.745), 'c43-ten-kingdoms', 'c43-ten-horns-note'),
    at('1843', box(0.51, 0.64, 0.54, 0.585), 'c43-490'),
    at('1850', box(0.01, 0.16, 0.4, 0.445), 'c50-feet'),
    at('1850', box(0.385, 0.46, 0.385, 0.4), 'c50-490'),
  ],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'changed',
      text: 'The 1850 chart drops the names and dates of the ten kingdoms and the note on Justinian; it keeps 490.',
    },
  ],
};

/** The stone: God's everlasting kingdom */
export const stoneKingdom: ChartElement = {
  id: 'stone-kingdom',
  charts: ['1843', '1850'],
  group: 'empires',
  title: "The stone: God's everlasting kingdom",
  scriptures: [
    {
      ref: 'Daniel 2:44',
      text: 'in the days of these kings shall the God of heaven set up a kingdom, which shall never be destroyed',
    },
  ],
  symbol:
    "Daniel 2:44-45 printed at the foot of the image; on the 1843 chart a banner across the bottom, 1843. GOD'S EVERLASTING KINGDOM.",
  position:
    'Bottom left of both charts; the 1843 banner runs the width of the chart at 1843 on its ruler.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 43.1',
      'William Miller',
      'All that remains to be accomplished is for the stone to smite the image upon his feet',
    ),
  ],
  depth: {
    line: 'In the days of the ten kingdoms God sets up a kingdom that stands for ever; the 1843 chart puts it at 1843.',
    paragraph:
      'Both charts print Daniel 2:44. The 1843 chart closes its time line with a banner, "1843. God\'s Everlasting Kingdom", at the foot of its ruler of years. The 1850 chart has no such banner; its line of time runs on to 1844 and the work in the most holy place.',
    argument: [
      'Daniel 2:44.',
      'Miller: all that remained was for the stone to smite the image upon its feet (MWV2 43.1).',
    ],
  },
  placements: [
    at('1843', box(0.06, 0.27, 0.755, 0.875), 'c43-stone'),
    at('1843', box(0.03, 0.95, 0.93, 0.955), 'c43-kingdom'),
    at('1850', box(0.01, 0.16, 0.445, 0.475), 'c50-feet'),
  ],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'changed',
      text: 'The 1843 chart ends its ruler at 1843 with "God\'s Everlasting Kingdom"; the 1850 chart has no closing date for the kingdom.',
    },
  ],
};
