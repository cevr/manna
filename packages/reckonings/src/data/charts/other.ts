import type { ChartElement } from '../../schema.ts';
import { cite } from '../cite.ts';
import { ad, at, bc, box } from './place.ts';

/** The Prince of princes crucified */
export const princeOfPrinces: ChartElement = {
  id: 'prince-of-princes',
  charts: ['1843', '1850'],
  group: 'other',
  title: 'The Prince of princes crucified',
  scriptures: [
    { ref: 'Daniel 8:25', text: 'he shall also stand up against the Prince of princes' },
    {
      ref: 'Daniel 9:27',
      text: 'in the midst of the week he shall cause the sacrifice and the oblation to cease',
    },
  ],
  symbol:
    'Christ on the cross, PRINCE OF PRINCES on its beam (1843); a small crucifix, A.D. 31 (1850).',
  position: 'Third band, centre (1843); the date column (1850).',
  quotes: [
    cite(
      'tsam',
      'TSAM 67.2',
      'Apollos Hale',
      'I believe our opposers have become united in applying it to Antiochus Epiphanes.',
    ),
  ],
  depth: {
    line: 'Only Rome stood up against the Prince of princes, so the little horn is Rome, not Antiochus.',
    paragraph:
      'The 1843 chart argues it in its figures: Antiochus Epiphanes died in 164 B.C., "164 yrs. dead before the prince of princes was born"; Syria became a Roman province 65 B.C.; of all the powers in the visions, none but Pagan Rome prevailed in the life of Christ. Hale answers the opposers who applied the horn to Antiochus.',
    argument: [
      'Daniel 8:25.',
      'The 1843 chart: 164, death of Antiochus; 65, Syria a Roman province; the cross, Prince of Princes.',
      'Hale: our opposers have united in applying it to Antiochus Epiphanes (TSAM 67.2).',
      'The 1850 chart keeps only the crucifix and dates it A.D. 31, the midst of the seventieth week.',
    ],
  },
  placements: [
    at('1843', box(0.5, 0.68, 0.35, 0.5), 'c43-cross', 'c43-powers', 'c43-syria'),
    at('1843', box(0.51, 0.8, 0.27, 0.29), 'c43-164'),
    at('1850', box(0.39, 0.46, 0.275, 0.32), 'c50-cross'),
  ],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'changed',
      text: 'The 1850 chart drops 164 (Antiochus) and 65 (Syria) and dates the cross A.D. 31.',
    },
  ],
};

/** The 1843 chart itself */
export const chart1843Title: ChartElement = {
  id: 'chart-1843-title',
  charts: ['1843'],
  group: 'other',
  title: 'The 1843 chart itself',
  scriptures: [
    {
      ref: 'Habakkuk 2:2',
      text: 'Write the vision, and make [it] plain upon tables, that he may run that readeth it.',
    },
  ],
  span: { start: bc(700), end: ad(1843) },
  symbol: 'The title cartouche, and the ruler of years down the left edge from 700 B.C. to 1843.',
  position: 'Title right of centre in the second band; the ruler down the left edge.',
  quotes: [
    cite(
      'bp2',
      'BP2 52.3',
      'Joseph Bates',
      'presented us the Visions of Daniel and John which they had painted on cloth, with the prophetic numbers and ending of the vision, which they called a chart.',
    ),
    cite(
      'ew',
      'EW 74.1',
      'Ellen G. White',
      'that His hand was over and hid a mistake in some of the figures, so that none could see it, until His hand was removed.',
    ),
    cite(
      'ltms-1',
      '1LtMs, Ms 15, 1850, par. 4',
      'Ellen G. White',
      'I saw that the old chart was directed by the Lord, and that not a peg of it should be altered without inspiration.',
    ),
  ],
  depth: {
    line: "Fitch and Hale's chart of 1842, published by Himes: the visions of Daniel and John on one ruler of years ending at 1843.",
    paragraph:
      'Bates tells how Fitch and Hale brought the visions painted on cloth to the Boston conference of 1842, and three hundred were ordered lithographed. Every period on it ends in 1843. In 1850 Ellen White wrote that the chart was directed by the hand of the Lord, that the figures were as He wanted them, and that His hand hid a mistake in some of the figures until His hand was removed.',
    argument: [
      'Habakkuk 2:2.',
      'Bates: the chart painted on cloth, with the prophetic numbers (BP2 52.3).',
      'Ellen White: directed by the hand of the Lord; a mistake hidden in some of the figures (EW 74.1; PT November 1, 1850; 1LtMs Ms 15, 1850).',
    ],
  },
  placements: [
    at('1843', box(0.67, 0.93, 0.19, 0.245), 'c43-title'),
    at('1843', box(0.03, 0.05, 0.02, 0.945), 'c43-ruler'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The 1850 chart itself */
export const chart1850Title: ChartElement = {
  id: 'chart-1850-title',
  charts: ['1850'],
  group: 'other',
  title: 'The 1850 chart itself',
  scriptures: [{ ref: 'Habakkuk 2:2', text: 'Write the vision, and make [it] plain upon tables' }],
  symbol:
    'The title: A Pictorial Illustration of the Visions of Daniel & John and their Chronology, published by O. Nichols, Dorchester, Mass.',
  position: 'Top right of the 1850 chart.',
  quotes: [
    cite(
      'ltms-1',
      '1LtMs, Lt 26, 1850, par. 4',
      'Ellen G. White',
      'God shewed me the necessity of getting out a chart.',
    ),
    cite(
      'review-1850',
      'ARSH January 1851, page 31.11',
      'James White, editor',
      'THE CHART.-It is now ready.',
    ),
    cite(
      'review-1850',
      'ARSH February 1851, page 46.5',
      'James White, editor',
      'To supply those who travel and teach the present truth. This was the main object in publishing the Chart.',
    ),
    cite(
      'review-1850',
      'ARSH January 1851, page 38.1',
      'James White, editor',
      '300, (the number to be published,) will cost not less than $400.',
    ),
  ],
  depth: {
    line: "Nichols' chart, made after a vision of 1850 at his house: the old chart's visions carried through 1844 to the sanctuary and the three angels.",
    paragraph:
      "Ellen White wrote in 1850 that God showed her the need of a chart. James White announced it ready in January 1851: three hundred copies, free to those who give the third angel's message. It keeps the frame of the 1843 chart (the image, the beasts, the date column, the trumpets) and adds the three angels, the sanctuary, the two-horned beast and an explanation of the time.",
    argument: [
      'Ellen White (1850): the necessity of getting out a chart (1LtMs Lt 26, 1850, par. 4).',
      'James White (1851): it is now ready; 300 to be published; to supply those who teach the present truth (ARSH January 1851, 31.11, 38.1; February 1851, 46.5).',
    ],
  },
  placements: [at('1850', box(0.7, 0.99, 0.02, 0.15), 'c50-title')],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'later',
      text: 'Dated 1850 by its holder; the Review announces it ready in January 1851.',
    },
  ],
};

/** The seven churches: on neither chart */
export const sevenChurches: ChartElement = {
  id: 'seven-churches',
  charts: [],
  group: 'churches',
  title: 'The seven churches: on neither chart',
  scriptures: [
    { ref: 'Revelation 1:20', text: 'The seven stars are the angels of the seven churches' },
  ],
  symbol: 'Not drawn on the 1843 chart or the 1850 chart.',
  position: 'On neither chart.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 134.2',
      'William Miller',
      'which I understand to commence about the close of the first century, and lasted about two hundred years, until the days of Constantine, A. D. 312.',
    ),
    cite(
      'mwv2',
      'MWV2 137.1',
      'William Miller',
      'this church represents the age of Constantine, which lasted more than two hundred years, until the rise of anti-Christ, form A. D. 312 until A. D. 538.',
    ),
    cite(
      'mwv2',
      'MWV2 155.2',
      'William Miller',
      'This Laodicean church began about A. D. 1798, and will last the forty-five years.',
    ),
    cite(
      'dar',
      'DAR 354.2',
      'Uriah Smith',
      'According to the foregoing application, the date of the Smyrnian church would be A. D. 100-323.',
    ),
    cite('dar', 'DAR 358.5', 'Uriah Smith', 'or from A. D. 538 to A. D. 1798.'),
  ],
  depth: {
    line: 'Neither chart draws the seven churches; Miller dated them in his lectures, Uriah Smith later and differently.',
    paragraph:
      "Miller read the seven churches as seven ages of the church: Smyrna to Constantine, 312; Pergamos from 312 to 538; and Laodicea from about 1798, to last forty-five years, to 1843. Uriah Smith's Daniel and the Revelation (1897 printing in hand), long after both charts, dates Smyrna 100-323, Pergamos 323-538, Thyatira 538-1798, and Sardis from about 1798, leaving Laodicea after 1844.",
    argument: [
      'Revelation 1:20.',
      'Miller: Smyrna to A.D. 312 (MWV2 134.2); Pergamos 312-538 (MWV2 137.1); Laodicea from 1798 for 45 years (MWV2 155.2).',
      'Uriah Smith (1897 printing): Smyrna A.D. 100-323 (DAR 354.2); Thyatira 538-1798 (DAR 358.5).',
    ],
  },
  placements: [],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'later',
      text: "Uriah Smith's dates are from Daniel and the Revelation (the 1897 printing in hand), later than both charts, and differ from Miller's.",
    },
  ],
};

/** The seven seals: on neither chart */
export const sevenSeals: ChartElement = {
  id: 'seven-seals',
  charts: [],
  group: 'seals',
  title: 'The seven seals: on neither chart',
  scriptures: [
    { ref: 'Revelation 6:2', text: 'And I saw, and behold a white horse' },
    {
      ref: 'Revelation 6:12',
      text: 'And I beheld when he had opened the sixth seal, and, lo, there was a great earthquake',
    },
  ],
  symbol: 'Not drawn on the 1843 chart or the 1850 chart.',
  position: 'On neither chart.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 180.1',
      'William Miller',
      'The white horse, and him that sat upon him, represent Jesus Christ going forth in the power of the gospel.',
    ),
    cite(
      'mwv2',
      'MWV2 182.1',
      'William Miller',
      'The fourth seal opened in the year A. D. 538, when anti-Christ first arose',
    ),
    cite('mwv2', 'MWV2 184.1', 'William Miller', 'this seal opened about A. D. 1790.'),
    cite(
      'dar',
      'DAR 408.2',
      'Uriah Smith',
      'commencing about A. D. 538, and extending to the time when the Reformers commenced their work',
    ),
    cite('dar', 'DAR 429.1', 'Uriah Smith', 'the great earthquake of Lisbon'),
  ],
  depth: {
    line: 'Neither chart draws the seven seals; Miller dated them in his lectures, Uriah Smith later and differently.',
    paragraph:
      'Miller read the seals as the history of the powers over the church: the white horse the gospel going forth, the fourth seal opened in 538, the sixth about 1790 with the French Revolution. Uriah Smith, later, applies the fourth seal from about 538 to the Reformation and opens the sixth with the Lisbon earthquake.',
    argument: [
      'Revelation 6.',
      'Miller: the first seal the gospel (MWV2 180.1); the fourth seal A.D. 538 (MWV2 182.1); the sixth about A.D. 1790 (MWV2 184.1).',
      'Uriah Smith (1897 printing): the fourth seal from about A.D. 538 to the Reformers (DAR 408.2).',
    ],
  },
  placements: [],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'later',
      text: "Uriah Smith's dating is from the 1897 printing in hand, later than both charts.",
    },
  ],
};
