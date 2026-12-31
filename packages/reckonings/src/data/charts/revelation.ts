import type { ChartElement } from '../../schema.ts';
import { cite } from '../cite.ts';
import { ad, at, box, sum } from './place.ts';

/** Woe, woe, woe: the angel of Revelation 8:13 */
export const woeAngel: ChartElement = {
  id: 'woe-angel',
  charts: ['1850'],
  group: 'woes',
  title: 'Woe, woe, woe: the angel of Revelation 8:13',
  scriptures: [
    {
      ref: 'Revelation 8:13',
      text: 'Woe, woe, woe, to the inhabiters of the earth by reason of the other voices of the trumpet of the three angels, which are yet to sound!',
    },
  ],
  symbol: 'An angel flying through the midst of heaven, three clouds lettered WOE! WOE! WOE!',
  position: 'Top right of the 1850 chart, under the title.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 201.3',
      'William Miller',
      'The third woe and seventh trumpet are both the same thing, (see Revelation 8:13;)',
    ),
  ],
  depth: {
    line: 'The last three trumpets are three woes.',
    paragraph:
      'Revelation 8:13 announces the fifth, sixth and seventh trumpets as three woes. The 1850 chart draws the angel above its column of trumpets; the 1843 chart labels its sixth and seventh trumpets "2nd woe" and "3rd woe".',
    argument: [
      'Revelation 8:13.',
      'Miller: the third woe and the seventh trumpet are the same (MWV2 201.3).',
    ],
  },
  placements: [at('1850', box(0.7, 0.99, 0.155, 0.23), 'c50-woe-angel')],
  sums: [],
  periods: [],
  notes: [],
};

/** The fifth trumpet: the star fallen, Mahometanism */
export const trumpet5: ChartElement = {
  id: 'trumpet-5',
  charts: ['1843', '1850'],
  group: 'trumpets',
  title: 'The fifth trumpet: the star fallen, Mahometanism',
  scriptures: [
    {
      ref: 'Revelation 9:1',
      text: 'And the fifth angel sounded, and I saw a star fall from heaven unto the earth',
    },
  ],
  symbol:
    'An angel blowing a trumpet; on the 1843 chart the date 606, "Rise of Mahomedanism", "5th Trumpet commenced sounding".',
  position: 'Fourth band, right edge and centre (1843); right column, top (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 116.2',
      'William Miller',
      'Mahomet promulgated a religion which evidently came from the bottomless pit',
    ),
  ],
  depth: {
    line: "The fifth trumpet: the star fallen opens the pit; Mahomet's religion and its armies.",
    paragraph:
      'The 1843 chart dates the sounding from 606, the rise of Mahometanism, which "stood not up against the prince of princes, because it did not exist untill this period". The 1850 chart drops 606 and dates nothing before the first woe of 1299.',
    argument: [
      'Revelation 9:1-2.',
      "Miller: Mahomet's religion came from the bottomless pit (MWV2 116.2).",
    ],
  },
  placements: [
    at('1843', box(0.87, 0.98, 0.655, 0.72), 'c43-trumpet-5'),
    at('1843', box(0.51, 0.63, 0.685, 0.73), 'c43-606'),
    at('1850', box(0.74, 0.99, 0.27, 0.34), 'c50-trumpet-5'),
  ],
  sums: [],
  periods: [],
  notes: [{ kind: 'changed', text: 'The 1850 chart drops 606.' }],
};

/** The first woe: the locusts' five months, 1299 to 1449 */
export const woe1: ChartElement = {
  id: 'woe-1',
  charts: ['1843', '1850'],
  group: 'woes',
  title: "The first woe: the locusts' five months, 1299 to 1449",
  scriptures: [
    { ref: 'Revelation 9:5', text: 'that they should be tormented five months' },
    {
      ref: 'Revelation 9:7',
      text: 'And the shapes of the locusts [were] like unto horses prepared unto battle',
    },
  ],
  span: { start: ad(1299), end: ad(1449) },
  symbol: 'A turbaned horseman with a lance, MAHOMETANS; the dates 1299 and 1449.',
  position: 'Fifth band, centre and right (1843); right column (1850).',
  quotes: [
    cite('apec', 'APEC 113.2', 'Josiah Litch', 'Five months will amount to 150 years.'),
    cite(
      'signs-1840',
      'HST August 1,  1840, page 70.6',
      'Signs of the Times, August 1, 1840 (unsigned in the copy in hand)',
      'Ottoman first entered the territory of Nicomedia, and commenced his attack on the Greeks on July 27th, 1299.',
    ),
  ],
  depth: {
    line: "Five prophetic months, 150 years, from Othman's first attack on the Greeks, July 27, 1299, to 1449.",
    paragraph:
      "Litch's reckoning, on both charts: the locusts are the Turkish armies, their power to hurt men five months, 150 years. The 1850 chart prints the day, July 27, 1299.",
    argument: [
      'Revelation 9:5, 7, 10.',
      'Litch: five months are 150 years (APEC 113.2).',
      'Signs of the Times (1840): Othman attacked the Greeks on July 27, 1299.',
    ],
  },
  placements: [
    at('1843', box(0.51, 0.63, 0.745, 0.79), 'c43-1299'),
    at('1843', box(0.7, 0.9, 0.68, 0.8), 'c43-mahometans'),
    at('1850', box(0.7, 0.99, 0.23, 0.255), 'c50-1299-text'),
    at('1850', box(0.73, 0.99, 0.33, 0.46), 'c50-1299', 'c50-mahometans'),
  ],
  sums: [
    sum(
      'woe-1-1843',
      '1843',
      '150 yrs. commencing 1299 ending 1449.',
      'add',
      ad(1299),
      150,
      ad(1449),
    ),
    sum(
      'woe-1-1850',
      '1850',
      'The first woe commenced July 27, 1299 ... five months.=150 years, ending A.D. 1449.',
      'add',
      ad(1299),
      150,
      ad(1449),
    ),
  ],
  periods: ['fifth-trumpet'],
  notes: [],
};

/** The second woe: an hour, a day, a month and a year, 1449 to August 11, 1840 */
export const woe2: ChartElement = {
  id: 'woe-2',
  charts: ['1843', '1850'],
  group: 'woes',
  title: 'The second woe: an hour, a day, a month and a year, 1449 to August 11, 1840',
  scriptures: [
    {
      ref: 'Revelation 9:15',
      text: 'which were prepared for an hour, and a day, and a month, and a year',
    },
    {
      ref: 'Revelation 11:14',
      text: 'The second woe is past; [and], behold, the third woe cometh quickly.',
    },
  ],
  span: { start: ad(1449), end: ad(1840) },
  symbol:
    'A horseman firing a gun, "Fire arms first used on horse back by the Turks"; the sixth trumpet sounding from 1449; on the 1850 chart "THE OTTOMAN SUPREMACY CEASED. 1840. The 2nd woe is past. 1844."',
  position: 'Fifth band (1843); right column, middle (1850).',
  quotes: [
    cite('apec', 'APEC 116.4', 'Josiah Litch', 'the whole amounting to 391 years and 15 days.'),
    cite(
      'apec',
      'APEC 124.1',
      'Josiah Litch',
      'The 541 years 15 days, commencing July 27th 1299, would end on the 11th of August; just the day Rifat Bey arrived at Alexandria.',
    ),
    cite('mwv2', 'MWV2 295.3', 'William Miller', 'the 391 years will be completed in 1839'),
  ],
  depth: {
    line: '391 years and 15 days from 1449 ended August 11, 1840: on the 1850 chart, not the 1843.',
    paragraph:
      'The 1843 chart prints 1449 for the sixth trumpet and no end. Litch had reckoned it to August 1840 and named August 11 before it came; Miller\'s lectures had counted it to 1839. The 1850 chart prints the end: the Ottoman supremacy ceased August 11, 1840; and it puts "The 2nd woe is past" at 1844.',
    argument: [
      'Revelation 9:15.',
      'Litch: 391 years and 15 days (APEC 116.4); the whole 541 years 15 days from July 27, 1299 ended August 11, 1840 (APEC 124.1).',
      "Miller's earlier count: the 391 years completed in 1839 (MWV2 295.3).",
      'The 1850 chart counts from 1449 the 391 years and 15 days to August 11, 1840; the start day, July 27, is its own July 27, 1299 carried 150 years.',
    ],
  },
  placements: [
    at('1843', box(0.51, 0.63, 0.8, 0.835), 'c43-1449'),
    at('1843', box(0.7, 0.86, 0.8, 0.87), 'c43-firearms'),
    at('1850', box(0.72, 0.99, 0.46, 0.485), 'c50-1449'),
    at('1850', box(0.72, 0.99, 0.555, 0.66), 'c50-firearms'),
    at('1850', box(0.73, 0.99, 0.68, 0.695), 'c50-1840'),
  ],
  sums: [
    sum(
      'woe-2-1850',
      '1850',
      '1449. It continued for an hour, and a day, a month, and a year. 391 years, and 15 days, which ended August 11th 1840.',
      'calendar',
      { year: 1449, era: 'AD', date: '07-27' },
      391,
      { year: 1840, era: 'AD', date: '08-11' },
      { days: 15 },
    ),
  ],
  periods: ['sixth-trumpet'],
  notes: [
    {
      kind: 'changed',
      text: '1840 is printed only on the 1850 chart; the 1843 chart ends nothing after 1449.',
    },
    {
      kind: 'differs',
      text: "Miller's lectures end the 391 years in 1839 (MWV2 295.3); Litch, and the 1850 chart, in August 1840.",
    },
    {
      kind: 'changed',
      text: 'The 1850 chart prints "The 2nd woe is past" at 1844, four years after the Ottoman supremacy ceased in 1840.',
    },
  ],
};

/** The sixth trumpet */
export const trumpet6: ChartElement = {
  id: 'trumpet-6',
  charts: ['1843', '1850'],
  group: 'trumpets',
  title: 'The sixth trumpet',
  scriptures: [{ ref: 'Revelation 9:15', text: 'And the four angels were loosed' }],
  symbol:
    'An angel blowing a trumpet: "Rev. 9:13. 6th Trumpet 2nd Woe" (1843); "Rev. 9:13. 6th Angel, 2nd woe" (1850).',
  position: 'Fifth band, right edge (1843); right column (1850).',
  quotes: [
    cite(
      'sstr',
      'SSTR 49.5',
      'James White',
      'Commencing July 27th, 1299, the one hundred and fifty years reach to 1449.',
    ),
  ],
  depth: {
    line: 'The sixth angel sounds when the first woe ends, 1449.',
    paragraph:
      'Both charts set the sixth trumpet at the close of the five months, 1449; its period is the second woe.',
    argument: [
      'Revelation 9:13-15.',
      'James White: from July 27, 1299, the 150 years reach to 1449 (SSTR 49.5).',
    ],
  },
  placements: [
    at('1843', box(0.85, 0.98, 0.77, 0.83), 'c43-trumpet-6'),
    at('1850', box(0.74, 0.99, 0.48, 0.545), 'c50-trumpet-6'),
  ],
  sums: [],
  periods: ['sixth-trumpet'],
  notes: [],
};

/** The seventh trumpet */
export const trumpet7: ChartElement = {
  id: 'trumpet-7',
  charts: ['1843', '1850'],
  group: 'trumpets',
  title: 'The seventh trumpet',
  scriptures: [
    {
      ref: 'Revelation 11:15',
      text: 'And the seventh angel sounded; and there were great voices in heaven',
    },
    {
      ref: 'Revelation 10:7',
      text: 'in the days of the voice of the seventh angel, when he shall begin to sound, the mystery of God should be finished',
    },
    {
      ref: 'Revelation 11:19',
      text: 'And the temple of God was opened in heaven, and there was seen in his temple the ark of his testament',
    },
  ],
  symbol:
    'An angel blowing a trumpet: "7th Trumpet. 3rd Woe." 1843 and Rev 11:15 (1843); "7th Angel sounded", Revelation 10:7 and 11:15-19 (1850).',
  position: 'Bottom right (1843); right column, lower (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 201.3',
      'William Miller',
      'the seventh trumpet is the last trump, when the dead shall be raised.',
    ),
    cite(
      'gc88',
      'GC88 433.1',
      'Ellen G. White',
      'points to the opening of the most holy place of the heavenly sanctuary, in 1844',
    ),
  ],
  depth: {
    line: 'The 1843 chart sounds the seventh trumpet in 1843 with the resurrection; the 1850 chart, with the temple opened in heaven.',
    paragraph:
      'On the 1843 chart the seventh trumpet and third woe stand at the end of the 1335, 1843, the last trump and the resurrection. The 1850 chart prints Revelation 10:7, that the mystery of God is finished in the days of the seventh angel when he begins to sound, and 11:15-19, the temple of God opened in heaven and the ark of his testament seen: the opening of the most holy place.',
    argument: [
      'Revelation 10:7; 11:15-19.',
      'Miller: the seventh trumpet is the last trump, when the dead are raised (MWV2 201.3).',
      'Ellen White (1888): the temple opened and the ark seen point to the opening of the most holy place in 1844 (GC88 433.1).',
    ],
  },
  placements: [
    at('1843', box(0.83, 0.98, 0.88, 0.935), 'c43-trumpet-7'),
    at('1850', box(0.7, 0.99, 0.695, 0.76), 'c50-trumpet-7'),
    at('1850', box(0.7, 0.99, 0.78, 0.885), 'c50-mystery', 'c50-seventh-sounded'),
  ],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'changed',
      text: 'The 1843 chart puts the seventh trumpet at 1843 with the resurrection; the 1850 chart gives it no year and joins it to the opening of the most holy place.',
    },
  ],
};

/** The third woe and the seven last plagues */
export const woe3: ChartElement = {
  id: 'woe-3',
  charts: ['1843', '1850'],
  group: 'woes',
  title: 'The third woe and the seven last plagues',
  scriptures: [
    { ref: 'Revelation 11:14', text: 'behold, the third woe cometh quickly.' },
    {
      ref: 'Revelation 15:1',
      text: 'seven angels having the seven last plagues; for in them is filled up the wrath of God.',
    },
  ],
  symbol:
    '"7th Trumpet. 3rd Woe." under the 1843 of the 1335 sum (1843); "3rd Woe cometh quickly. The seven last plagues." (1850).',
  position: 'Bottom band (1843); right column, lower (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 201.3',
      'William Miller',
      'The third woe and seventh trumpet are both the same thing',
    ),
    cite(
      'review-1850',
      'ARSH May 19,  1851, page 86.1',
      'The Review and Herald, "Thoughts on Revelation XIII and XIV" (unsigned)',
      'But the wine of God’s wrath, is filled up in the seven last plagues.',
    ),
  ],
  depth: {
    line: 'The third woe is the seventh trumpet; the 1850 chart reads it as the seven last plagues, still to come.',
    paragraph:
      'The 1843 chart dates the third woe 1843. The 1850 chart, after 1844, says the third woe "cometh quickly" and names it the seven last plagues, poured out after the temple is opened in heaven.',
    argument: [
      'Revelation 11:14; 15:1.',
      'Miller: the third woe and the seventh trumpet are the same (MWV2 201.3).',
      "The Review (1851): the wine of God's wrath is filled up in the seven last plagues (ARSH May 19, 1851, 86.1).",
    ],
  },
  placements: [
    at('1843', box(0.66, 0.83, 0.885, 0.935), 'c43-1335-sum'),
    at('1850', box(0.7, 0.99, 0.76, 0.78), 'c50-trumpet-7'),
  ],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'changed',
      text: 'The 1843 chart dates the third woe 1843; the 1850 chart gives it no date: it "cometh quickly".',
    },
  ],
};

/** The first angel: the hour of his judgment is come, 1837 */
export const firstAngel: ChartElement = {
  id: 'first-angel',
  charts: ['1850'],
  group: 'angels',
  title: 'The first angel: the hour of his judgment is come, 1837',
  scriptures: [
    {
      ref: 'Revelation 14:6',
      text: 'having the everlasting gospel to preach unto them that dwell on the earth',
    },
    {
      ref: 'Revelation 14:7',
      text: 'Fear God, and give glory to him; for the hour of his judgment is come',
    },
  ],
  span: { start: ad(1837), end: ad(1844) },
  symbol:
    'An angel with a banner, FEAR GOD AND GIVE GLORY TO HIM; FOR THE HOUR OF HIS JUDGMENT IS COME, dated 1837 in the margin.',
  position: 'Left column of the 1850 chart, below the image.',
  quotes: [
    cite(
      'review-1850',
      'ARSH December 1850, page 21.9',
      'Joseph Bates',
      'Seven years is about the period of this proclamation.',
    ),
    cite(
      'review-1850',
      'ARSH December 1850, page 21.9',
      'Joseph Bates',
      '“It was not however until the winter of 1837-8 that the work attracted much attention,”',
    ),
    cite(
      'gc88',
      'GC88 368.1',
      'Ellen G. White',
      'It was here that the prophecy of the first angel’s message had its most direct fulfillment.',
    ),
  ],
  depth: {
    line: 'New on the 1850 chart: the three angels of Revelation 14, the first dated 1837.',
    paragraph:
      "The 1850 chart reads the Advent proclamation as the first angel's message, dated 1837. In the Review of December 1850, Bates (by the editor's note on the issue, 20.3) put the proclamation at about seven years and quoted the Advent Shield: the work drew notice from the winter of 1837-8. James White's Brief Exposition puts the special proclamation \"from about the year 1840 to 1844\".",
    argument: [
      'Revelation 14:6-7.',
      'Bates in the Review (1850): about seven years of proclamation, the work noticed from the winter of 1837-8 (ARSH December 1850, 21.9).',
      "Ellen White (1888): the first angel's message had its most direct fulfilment in America (GC88 368.1).",
    ],
  },
  placements: [at('1850', box(0.01, 0.2, 0.49, 0.62), 'c50-first-angel')],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'changed',
      text: 'The three angels of Revelation 14 are drawn only on the 1850 chart.',
    },
    {
      kind: 'unfound',
      text: 'The basis of the year 1837 printed beside the first angel is not stated on the chart; the nearest source in hand is Bates\'s "winter of 1837-8" (ARSH December 1850, 21.9).',
    },
  ],
};

/** The second angel: Babylon is fallen, 1843 */
export const secondAngel: ChartElement = {
  id: 'second-angel',
  charts: ['1850'],
  group: 'angels',
  title: 'The second angel: Babylon is fallen, 1843',
  scriptures: [
    {
      ref: 'Revelation 14:8',
      text: 'And there followed another angel, saying, Babylon is fallen, is fallen, that great city',
    },
  ],
  symbol: 'An angel with a banner, BABYLON IS FALLEN, IS FALLEN, dated 1843 in the margin.',
  position: 'Left column of the 1850 chart.',
  quotes: [
    cite(
      'ew',
      'EW 237.2',
      'Ellen G. White',
      'As the churches refused to receive the first angel’s message, they rejected the light from heaven and fell from the favor of God.',
    ),
    cite(
      'gc88',
      'GC88 389.2',
      'Ellen G. White',
      'The second angel’s message of Revelation 14, was first preached in the summer of 1844',
    ),
  ],
  depth: {
    line: 'The second angel, Babylon fallen, dated 1843 on the 1850 chart.',
    paragraph:
      'The churches that refused the first message fell, and the second angel announced it. The 1850 chart dates it 1843; Ellen White wrote in 1888 that it was first preached in the summer of 1844.',
    argument: [
      'Revelation 14:8.',
      'Ellen White: the churches refusing the first message fell (EW 237.2); the second message was first preached in the summer of 1844 (GC88 389.2).',
    ],
  },
  placements: [at('1850', box(0.01, 0.2, 0.62, 0.685), 'c50-second-angel')],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'differs',
      text: "The 1850 chart dates the second angel 1843; Ellen White (1888) says the second angel's message was first preached in the summer of 1844 (GC88 389.2).",
    },
  ],
};

/** The third angel: the commandments of God and the faith of Jesus, 1844 */
export const thirdAngel: ChartElement = {
  id: 'third-angel',
  charts: ['1850'],
  group: 'angels',
  title: 'The third angel: the commandments of God and the faith of Jesus, 1844',
  scriptures: [
    { ref: 'Revelation 14:9', text: 'If any man worship the beast and his image' },
    {
      ref: 'Revelation 14:12',
      text: 'here [are] they that keep the commandments of God, and the faith of Jesus.',
    },
  ],
  symbol:
    'An angel with a banner, THE COMMANDMENTS OF GOD AND THE FAITH OF JESUS, dated 1844 in the margin.',
  position: 'Left column of the 1850 chart, lower.',
  quotes: [
    cite(
      'review-1850',
      'ARSH January 1851, page 31.11',
      'James White, editor',
      'Those whom God has called to give the message of the third angel can have it free.',
    ),
    cite(
      'gc88',
      'GC88 432.1',
      'Ellen G. White',
      'were prepared to receive and give to the world the solemn warning of the third angel of Revelation 14.',
    ),
  ],
  depth: {
    line: 'The third angel, from 1844: the warning against the beast and his image, and the commandments of God.',
    paragraph:
      "The 1850 chart was made for those who gave the third angel's message: James White announced it free to them. The angel stands opposite the two-horned beast and the image of the papacy, the powers its warning names.",
    argument: [
      'Revelation 14:9-12.',
      "James White (1851): those called to give the third angel's message can have the chart free (ARSH January 1851, 31.11).",
      "Ellen White (1888): those who followed Christ into the most holy place were prepared to give the third angel's warning (GC88 432.1).",
    ],
  },
  placements: [at('1850', box(0.01, 0.2, 0.685, 0.8), 'c50-third-angel')],
  sums: [],
  periods: [],
  notes: [],
};

/** The harvest and the vintage of the earth */
export const harvest: ChartElement = {
  id: 'harvest',
  charts: ['1850'],
  group: 'angels',
  title: 'The harvest and the vintage of the earth',
  scriptures: [
    {
      ref: 'Revelation 14:14',
      text: 'behold a white cloud, and upon the cloud [one] sat like unto the Son of man, having on his head a golden crown, and in his hand a sharp sickle.',
    },
    { ref: 'Revelation 14:15', text: 'Thrust in thy sickle, and reap' },
    {
      ref: 'Revelation 14:18',
      text: 'Thrust in thy sharp sickle, and gather the clusters of the vine of the earth',
    },
    {
      ref: 'Revelation 14:19',
      text: 'and cast [it] into the great winepress of the wrath of God.',
    },
  ],
  symbol:
    'The Son of man crowned on a white cloud; an angel with a banner THRUST IN THY SICKLE AND REAP; an angel with a sickle; an angel with a banner THRUST IN THY SHARP SICKLE AND GATHER THE CLUSTERS OF THE VINE OF THE EARTH.',
  position: 'Bottom left and bottom centre of the 1850 chart.',
  quotes: [
    cite(
      'gc88',
      'GC88 453.3',
      'Ellen G. White',
      'Immediately following its proclamation, the Son of man is seen by the prophet, coming in glory to reap the harvest of the earth.',
    ),
  ],
  depth: {
    line: 'After the three messages, the Son of man comes on a white cloud to reap.',
    paragraph:
      'The 1850 chart follows the three angels with the rest of Revelation 14: the harvest of the earth and the vintage cast into the winepress of the wrath of God. It gives them no date.',
    argument: [
      'Revelation 14:14-20.',
      'Ellen White (1888): immediately after the third message the Son of man is seen coming to reap the harvest of the earth (GC88 453.3).',
    ],
  },
  placements: [
    at('1850', box(0.01, 0.2, 0.77, 0.985), 'c50-son-of-man', 'c50-reap', 'c50-sickle-angel'),
    at('1850', box(0.33, 0.48, 0.92, 0.985), 'c50-clusters'),
    at('1850', box(0.49, 0.7, 0.925, 0.985), 'c50-altar-angel'),
  ],
  sums: [],
  periods: [],
  notes: [{ kind: 'changed', text: 'New on the 1850 chart.' }],
};

/** The most holy place: Christ's ministration from 1844 */
export const mostHoly: ChartElement = {
  id: 'most-holy',
  charts: ['1850'],
  group: 'sanctuary',
  title: "The most holy place: Christ's ministration from 1844",
  scriptures: [
    {
      ref: 'Hebrews 9:3',
      text: 'And after the second veil, the tabernacle which is called the Holiest of all',
    },
    {
      ref: 'Hebrews 9:7',
      text: 'But into the second [went] the high priest alone once every year',
    },
    {
      ref: 'Leviticus 16:30',
      text: 'For on that day shall [the priest] make an atonement for you, to cleanse you',
    },
    { ref: 'Daniel 8:14', text: 'then shall the sanctuary be cleansed.' },
  ],
  span: { start: ad(1844), end: ad(1844) },
  symbol:
    'The most holy place: the ark with two small cherubim on the mercy seat, two large cherubim, the high priest with a golden censer (1, 2, 3).',
  position: 'Lower centre of the 1850 chart, below the date 1844.',
  quotes: [
    cite(
      'gc88',
      'GC88 422.1',
      'Ellen G. White',
      'instead of coming to the earth at the termination of the 2300 days in 1844, Christ then entered the most holy place of the heavenly sanctuary',
    ),
    cite(
      'mwv2',
      'MWV2 155.2',
      'William Miller',
      'When this dispensation 156 will close, the judgment will set, and the books will be opened',
    ),
  ],
  depth: {
    line: "The 1850 chart's answer to 1844: at the end of the 2300 days Christ began his ministration in the most holy place.",
    paragraph:
      'The 1843 chart read "the sanctuary cleansed" as the end, 1843, God\'s everlasting kingdom. The 1850 chart draws the sanctuary and writes at 1844 "the commencement of the Ministration of Christ in the MOST HOLY, for the expiation of the errors of Israel, and for the cleansing or justification of the Holy Sanctuary", the day of atonement of Leviticus 16 fulfilled in heaven.',
    argument: [
      'Daniel 8:14; Leviticus 16:30-33; Hebrews 9:3, 7.',
      'Ellen White (1888): at the end of the 2300 days in 1844 Christ entered the most holy place instead of coming to the earth (GC88 422.1).',
      'Miller had also joined the close of the age to the judgment set and the sanctuary cleansed (MWV2 155.2).',
    ],
  },
  placements: [
    at('1850', box(0.205, 0.345, 0.695, 0.795), 'c50-most-holy'),
    at('1850', box(0.35, 0.465, 0.7, 0.77), 'c50-ministration'),
  ],
  sums: [],
  periods: ['2300-snow'],
  notes: [{ kind: 'changed', text: 'New on the 1850 chart: the 1843 chart has no sanctuary.' }],
};

/** The holy place and the court: the patterns of the heavenly sanctuary */
export const holyPlace: ChartElement = {
  id: 'holy-place',
  charts: ['1850'],
  group: 'sanctuary',
  title: 'The holy place and the court: the patterns of the heavenly sanctuary',
  scriptures: [
    { ref: 'Hebrews 8:5', text: 'Who serve unto the example and shadow of heavenly things' },
    { ref: 'Exodus 25:18', text: 'And thou shalt make two cherubims [of] gold' },
    { ref: 'Exodus 26:36', text: 'And thou shalt make an hanging for the door of the tent' },
  ],
  span: { start: ad(31), end: ad(1844) },
  symbol:
    'The holy place behind the second veil: the altar of incense, the golden candlestick, the table of shewbread, the door (4, 5, 6); the brazen altar and the laver outside (7); the Explanation of the Sanctuary.',
  position: 'Lower centre of the 1850 chart.',
  quotes: [
    cite(
      'bp3',
      'BP3 128.3',
      'Joseph Bates',
      'divided in two apartments - first, the Holy - second, the Most Holy.',
    ),
    cite(
      'gc88',
      'GC88 420.3',
      'Ellen G. White',
      'represents the work of ministration upon which Christ entered at his ascension.',
    ),
  ],
  depth: {
    line: "The earthly sanctuary is the pattern of the heavenly; the holy place stands for Christ's ministration from his ascension to 1844.",
    paragraph:
      'The 1850 chart explains each piece: "These are patterns of the SANCTUARY in heaven, and TYPES of the Ministration of our great High Priest in the heavenly holy places." Its date column ends the ministration in the holy place with the 2300 days in 1844.',
    argument: [
      'Hebrews 8:5; 9:1-5; Exodus 25:18; 26:36.',
      'Bates: the tabernacle in two apartments, the holy and the most holy (BP3 128.3).',
      "Ellen White (1888): the daily ministration in the first apartment represents Christ's work from his ascension (GC88 420.3).",
    ],
  },
  placements: [
    at('1850', box(0.205, 0.35, 0.79, 0.915), 'c50-holy'),
    at('1850', box(0.24, 0.31, 0.92, 0.985), 'c50-court'),
    at('1850', box(0.35, 0.465, 0.78, 0.905), 'c50-explanation-sanctuary'),
  ],
  sums: [],
  periods: [],
  notes: [{ kind: 'changed', text: 'New on the 1850 chart.' }],
};
