import type { ChartElement } from '../../schema.ts';
import { cite } from '../cite.ts';
import { ad, at, bc, box, sum } from './place.ts';

/** The lion with eagle's wings: Babylon */
export const beastLion: ChartElement = {
  id: 'beast-lion',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: "The lion with eagle's wings: Babylon",
  scriptures: [{ ref: 'Daniel 7:4', text: "The first [was] like a lion, and had eagle's wings" }],
  symbol:
    'A winged lion; on the 1843 chart also the lion standing on its feet as a man. Lettered BABYLON.',
  position: "Top band, beside the image's head.",
  quotes: [
    cite('mwv2', 'MWV2 43.1', 'William Miller', 'the four beasts representing the four kingdoms'),
    cite(
      'mwv2',
      'MWV2 3.3',
      'William Miller',
      'if a lion, power and rule; if a leopard, celerity; if a bear, voracious',
    ),
  ],
  depth: {
    line: "Daniel 7's first beast, a lion with eagle's wings, is Babylon again.",
    paragraph:
      'Each beast of Daniel 7 stands level with the metal of the image it repeats. Miller read the four beasts as the four kingdoms of Daniel 2, and the figure of a lion as power and rule.',
    argument: [
      'Daniel 7:4.',
      'Miller: the four beasts represent the four kingdoms (MWV2 43.1); a lion denotes power and rule (MWV2 3.3).',
    ],
  },
  placements: [
    at('1843', box(0.19, 0.43, 0.02, 0.13), 'c43-lion'),
    at('1850', box(0.16, 0.38, 0.02, 0.105), 'c50-lion'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The bear with three ribs: Media and Persia */
export const beastBear: ChartElement = {
  id: 'beast-bear',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The bear with three ribs: Media and Persia',
  scriptures: [
    {
      ref: 'Daniel 7:5',
      text: 'another beast, a second, like to a bear, and it raised up itself on one side',
    },
  ],
  symbol: 'A bear with ribs in its mouth, lettered MEDIA AND PERSIA.',
  position: "Top band, beside the image's breast.",
  quotes: [
    cite(
      'mwv2',
      'MWV2 3.3',
      'William Miller',
      'if a lion, power and rule; if a leopard, celerity; if a bear, voracious',
    ),
  ],
  depth: {
    line: 'The second beast, a bear, is Media and Persia.',
    paragraph:
      'The bear raised up on one side, with three ribs in its mouth, stands for the Medo-Persian kingdom; Miller read a bear as voracious.',
    argument: ['Daniel 7:5.', 'Miller: a bear, voracious (MWV2 3.3).'],
  },
  placements: [
    at('1843', box(0.25, 0.38, 0.13, 0.21), 'c43-bear'),
    at('1850', box(0.16, 0.38, 0.1, 0.18), 'c50-bear'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The leopard with four wings and four heads: Grecia */
export const beastLeopard: ChartElement = {
  id: 'beast-leopard',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The leopard with four wings and four heads: Grecia',
  scriptures: [
    {
      ref: 'Daniel 7:6',
      text: 'like a leopard, which had upon the back of it four wings of a fowl; the beast had also four heads',
    },
  ],
  symbol: 'A leopard with four wings and four heads, lettered GRECIA.',
  position: "Second band, beside the image's belly.",
  quotes: [
    cite(
      'mwv2',
      'MWV2 3.3',
      'William Miller',
      'if a lion, power and rule; if a leopard, celerity; if a bear, voracious',
    ),
  ],
  depth: {
    line: 'The third beast, a four-headed leopard, is Grecia, divided four ways after Alexander.',
    paragraph:
      "Swiftness (Miller: a leopard, celerity) for Alexander's conquest; four heads for the four kingdoms his empire was divided into.",
    argument: ['Daniel 7:6.', 'Miller: a leopard, celerity (MWV2 3.3).'],
  },
  placements: [
    at('1843', box(0.25, 0.38, 0.2, 0.28), 'c43-leopard'),
    at('1850', box(0.16, 0.38, 0.18, 0.27), 'c50-leopard'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The fourth beast with ten horns: Pagan Rome */
export const beastFourth: ChartElement = {
  id: 'beast-fourth',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The fourth beast with ten horns: Pagan Rome',
  scriptures: [
    {
      ref: 'Daniel 7:7',
      text: 'behold a fourth beast, dreadful and terrible, and strong exceedingly',
    },
    { ref: 'Daniel 7:7', text: 'and it had ten horns.' },
  ],
  symbol: 'A beast with iron teeth and ten horns, lettered PAGAN ROME.',
  position: "Third band (1843) and middle band (1850), beside the image's legs.",
  quotes: [
    cite(
      'mwv2',
      'MWV2 46.1',
      'William Miller',
      'there cannot be a shadow of a doubt, even in Scripture itself but that Rome is meant by this fourth beast',
    ),
  ],
  depth: {
    line: 'The fourth beast, diverse from all, is Rome; its ten horns are the ten kingdoms.',
    paragraph:
      "The 1843 chart prints Daniel 7:7 and the angel's reading in 7:23-24, and letters the beast Pagan Rome; the 1850 chart prints 7:7 alone. Miller: no power but the Roman answers the description.",
    argument: ['Daniel 7:7, 23-24.', 'Miller: Rome is meant by this fourth beast (MWV2 46.1).'],
  },
  placements: [
    at('1843', box(0.25, 0.5, 0.355, 0.51), 'c43-fourth-beast'),
    at('1850', box(0.16, 0.38, 0.27, 0.42), 'c50-fourth-beast'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The little horn of Daniel 7: Papal Rome, 538 to 1798 */
export const littleHornPapal: ChartElement = {
  id: 'little-horn-papal',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The little horn of Daniel 7: Papal Rome, 538 to 1798',
  scriptures: [
    {
      ref: 'Daniel 7:8',
      text: 'another little horn, before whom there were three of the first horns plucked up by the roots',
    },
    {
      ref: 'Daniel 7:25',
      text: 'they shall be given into his hand until a time and times and the dividing of time.',
    },
    {
      ref: 'Daniel 7:26',
      text: 'But the judgment shall sit, and they shall take away his dominion',
    },
    {
      ref: 'Daniel 7:22',
      text: 'Until the Ancient of days came, and judgment was given to the saints of the most High',
    },
  ],
  span: { start: ad(538), end: ad(1798) },
  symbol:
    'The fourth beast again, a little horn among its horns, crowned with the papal tiara; lettered PAPAL ROME. The 1843 chart prints 538 and "Pope taken captive" at 1798; the 1850 chart prints "Papacy set up. 538" and "Papal DOMINION taken away. 1798".',
  position:
    'Fourth band (1843) and lower middle (1850), below the fourth beast; the dates in the date column.',
  quotes: [
    cite(
      'tsam',
      'TSAM 82.1',
      'Apollos Hale',
      '“the saints were to be given into the hand of the little horn,” (Popery,) Daniel 7:25',
    ),
    cite(
      'tsam',
      'TSAM 91.5',
      'Apollos Hale',
      'in the very beginning of the year 538, Belisarius put an end to the empire and dominion of the Goths, at Rome.',
    ),
    cite(
      'gc88',
      'GC88 266.2',
      'Ellen G. White',
      'The 1260 years of papal supremacy began with the establishment of the papacy in A. D. 538, and would therefore terminate in 1798.',
    ),
  ],
  depth: {
    line: 'Three horns plucked up, the papacy set up in 538; the saints in its hand a time, times and a half, 1260 years, to 1798.',
    paragraph:
      'Both charts read the little horn of Daniel 7 as the papacy. The 1843 chart: the Heruli, Vandals and Ostrogoths plucked up by Justinian, whose decree made the bishop of Rome head of the churches; 538, the rise of the little horn and the start of the 1260 years, ending 1798 when the pope was taken captive. The 1850 chart says the same in other words and adds Daniel 7:26: the judgment shall sit and take away his dominion.',
    argument: [
      'Daniel 7:8, 25.',
      'Hale: the time, times and a half is the time the saints were given into the hand of the little horn, Popery (TSAM 82.1); 538 to 1798, quoting King (TSAM 91.5).',
      'Ellen White (1888): the 1260 years began in A.D. 538 and ended in 1798 (GC88 266.2).',
      'Daniel 7:22, 26: the judgment sits, and the saints possess the kingdom; the 1843 chart prints 7:21-22 and 7:13-14 beside the beast.',
    ],
  },
  placements: [
    at('1843', box(0.27, 0.48, 0.69, 0.91), 'c43-papal-beast', 'c43-judgment'),
    at('1843', box(0.51, 0.64, 0.615, 0.69), 'c43-538'),
    at('1843', box(0.2, 0.43, 0.63, 0.65), 'c43-justinian'),
    at('1850', box(0.16, 0.385, 0.42, 0.67), 'c50-little-horn', 'c50-papal-beast', 'c50-dominion'),
    at('1850', box(0.385, 0.46, 0.53, 0.56), 'c50-1798'),
  ],
  sums: [
    sum('1260-1843', '1843', '538 ... 1260 yrs. terminating 1798', 'add', ad(538), 1260, ad(1798)),
    sum(
      '1260-1850',
      '1850',
      "The pope's DOMINION over the kings continued 1260 years. It was taken away by France. A.D. 1798-9",
      'add',
      ad(538),
      1260,
      ad(1798),
    ),
  ],
  periods: ['1260'],
  notes: [],
};

/** The ram with two horns: Media and Persia */
export const ram: ChartElement = {
  id: 'ram',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The ram with two horns: Media and Persia',
  scriptures: [
    {
      ref: 'Daniel 8:20',
      text: 'The ram which thou sawest having [two] horns [are] the kings of Media and Persia.',
    },
  ],
  symbol: 'A ram with two horns, the higher come up last.',
  position:
    'Top band, centre (1843, under the heading "Vision of the ram & he goat"); top band right of the date column (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 65.5',
      'William Miller',
      'the ram 66 he saw, and which was the first thing he did see in the vision, were the kings of Media and Persia.',
    ),
  ],
  depth: {
    line: "Daniel 8's ram is Media and Persia, named by the angel.",
    paragraph:
      'Daniel 8 names its own symbols: the ram is the kings of Media and Persia, the rough goat the king of Grecia. The vision of Daniel 8 is the one whose length is the 2300 days, so the charts set it beside the 2300.',
    argument: [
      'Daniel 8:20.',
      'Miller: Gabriel told Daniel the ram he saw were the kings of Media and Persia (MWV2 65.5).',
    ],
  },
  placements: [
    at('1843', box(0.37, 0.5, 0.13, 0.2), 'c43-ram'),
    at('1850', box(0.465, 0.7, 0.105, 0.185), 'c50-ram'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The rough goat: Grecia, its great horn and four horns */
export const goat: ChartElement = {
  id: 'goat',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The rough goat: Grecia, its great horn and four horns',
  scriptures: [
    {
      ref: 'Daniel 8:21',
      text: 'And the rough goat [is] the king of Grecia: and the great horn that [is] between his eyes [is] the first king.',
    },
    {
      ref: 'Daniel 8:8',
      text: 'the great horn was broken; and for it came up four notable ones toward the four winds of heaven.',
    },
  ],
  span: { start: bc(332), end: bc(168) },
  symbol:
    'A goat with one great horn, then the goat with four horns (1843); one goat with four horns and a little horn (1850). Lettered GRECIA. The date 332 for Alexander.',
  position: 'Second band, centre (1843); top band right of the date column (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 48.2',
      'William Miller',
      'This king was Alexander, that conquered the Persians.',
    ),
  ],
  depth: {
    line: 'The goat is Grecia; its great horn Alexander (332 B.C.); its four horns the four kingdoms after him.',
    paragraph:
      "Both charts print 332 B.C., Alexander overcoming Persia. The 1850 chart also prints 168 B.C., Rome conquering the first division of Greece, where the goat's little horn begins.",
    argument: [
      'Daniel 8:21-22, 8:8.',
      'Miller: the first king was Alexander, who conquered the Persians (MWV2 48.2).',
    ],
  },
  placements: [
    at('1843', box(0.37, 0.51, 0.2, 0.31), 'c43-goat', 'c43-goat-four'),
    at('1843', box(0.51, 0.63, 0.185, 0.215), 'c43-332'),
    at('1850', box(0.465, 0.7, 0.185, 0.27), 'c50-goat'),
    at('1850', box(0.385, 0.46, 0.165, 0.185), 'c50-332'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The little horn of Daniel 8: Rome, pagan and papal */
export const littleHornRome: ChartElement = {
  id: 'little-horn-rome',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The little horn of Daniel 8: Rome, pagan and papal',
  scriptures: [
    {
      ref: 'Daniel 8:9',
      text: 'And out of one of them came forth a little horn, which waxed exceeding great',
    },
    {
      ref: 'Daniel 8:25',
      text: 'he shall also stand up against the Prince of princes; but he shall be broken without hand.',
    },
  ],
  span: { start: bc(158), end: ad(1843) },
  symbol:
    'A horn lettered "waxed exceeding great", ROME Pagan & Papal (1843); a long horn drawn from the goat down the chart, THE ROMAN or 4th EMPIRE, to Daniel 8:24-25 (1850).',
  position: 'Second band, centre (1843); a line down the middle of the 1850 chart.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 48.2',
      'William Miller',
      'by the little horn, in this passage, we are to understand the Roman power',
    ),
  ],
  depth: {
    line: 'The little horn that waxed exceeding great is Rome, pagan then papal, to the end of the 2300 days.',
    paragraph:
      'The 1843 chart says it outright: "Pagan Rome commences the little horn of Daniel 8:9, terminating with the papacy at the end of 2300 days." Miller dated Rome\'s entry into the prophecy from its league with the Jews, 158 B.C. The 1850 chart draws the horn as one line from the goat to Daniel 8:24-25, the "Roman or 4th empire".',
    argument: [
      'Daniel 8:9, 23-25.',
      'Miller: by the little horn of Daniel 8 we understand the Roman power (MWV2 48.2).',
      'The 1843 chart: Rome commences the little horn and it ends with the papacy at the end of the 2300 days.',
    ],
  },
  placements: [
    at('1843', box(0.5, 0.54, 0.21, 0.34), 'c43-little-horn'),
    at('1843', box(0.38, 0.73, 0.335, 0.365), 'c43-dan8-text'),
    at('1850', box(0.7, 0.72, 0.27, 0.72), 'c50-roman-horn'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The great red dragon: Pagan Rome */
export const dragon: ChartElement = {
  id: 'dragon',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The great red dragon: Pagan Rome',
  scriptures: [
    {
      ref: 'Revelation 12:3',
      text: 'behold a great red dragon, having seven heads and ten horns, and seven crowns upon his heads.',
    },
    { ref: 'Revelation 12:4', text: 'And his tail drew the third part of the stars of heaven' },
    { ref: 'Matthew 2:16', text: 'and slew all the children that were in Bethlehem' },
  ],
  symbol:
    'A red dragon with seven crowned heads and ten horns, its tail among falling stars, lettered PAGAN ROME; on the 1843 chart Matthew 2:13, 16, Herod and the children of Bethlehem.',
  position: 'Second and third bands, right (1843); middle band, centre right (1850).',
  quotes: [cite('mwv2', 'MWV2 81.2', 'William Miller', '“the great red dragon or Roman kingdom,”')],
  depth: {
    line: 'The dragon that stood to devour the child is Pagan Rome, through Herod.',
    paragraph:
      'The 1843 chart draws the dragon beside the cross and prints Matthew 2: Herod, Rome\'s king, sought the young child to destroy him. "Thus Pagan Rome, stood up against Christ the Prince of Princes, and at last crucified him." The 1850 chart keeps the dragon and Revelation 12:3-4.',
    argument: [
      'Revelation 12:3-4.',
      'Matthew 2:13, 16.',
      'Miller: the great red dragon or Roman kingdom (MWV2 81.2).',
    ],
  },
  placements: [
    at('1843', box(0.62, 0.98, 0.26, 0.54), 'c43-dragon', 'c43-stars', 'c43-herod'),
    at('1850', box(0.465, 0.7, 0.28, 0.42), 'c50-dragon'),
  ],
  sums: [],
  periods: [],
  notes: [],
};

/** The beast from the sea: Papal Rome, 42 months */
export const seaBeast: ChartElement = {
  id: 'sea-beast',
  charts: ['1843', '1850'],
  group: 'beasts',
  title: 'The beast from the sea: Papal Rome, 42 months',
  scriptures: [
    {
      ref: 'Revelation 13:1',
      text: 'and saw a beast rise up out of the sea, having seven heads and ten horns',
    },
    {
      ref: 'Revelation 13:5',
      text: 'and power was given unto him to continue forty [and] two months.',
    },
  ],
  span: { start: ad(538), end: ad(1798) },
  symbol: 'A leopard-like beast with seven heads and ten crowned horns, lettered PAPAL ROME.',
  position: 'Fourth band, right (1843); middle band, centre right (1850).',
  quotes: [
    cite(
      'mwv2',
      'MWV2 78.2',
      'William Miller',
      'By this beast, I understand the same as Daniel’s fourth kingdom, the Roman government',
    ),
    cite(
      'mwv2',
      'MWV2 78.3',
      'William Miller',
      'this was fulfilled in 1798, when the pope was carried a captive into France',
    ),
  ],
  depth: {
    line: 'The beast of Revelation 13 continues 42 months, the 1260 years of the little horn; its deadly wound came in 1798.',
    paragraph:
      "The dragon gives the beast his power and seat: pagan Rome hands over to papal. Its 42 months are the same 1260 years as Daniel's time, times and a half. The 1850 chart prints the deadly wound and its healing, which the next beast, from the earth, turns on.",
    argument: [
      'Revelation 13:1-7.',
      "Miller: the beast is Daniel's fourth kingdom, the Roman government (MWV2 78.2); the captivity of the pope in 1798 fulfilled verse 10 (MWV2 78.3).",
    ],
  },
  placements: [
    at('1843', box(0.65, 0.9, 0.55, 0.69), 'c43-sea-beast'),
    at('1850', box(0.465, 0.7, 0.42, 0.56), 'c50-sea-beast'),
  ],
  sums: [],
  periods: ['1260'],
  notes: [],
};

/** The woman on the scarlet beast: Papal Rome */
export const harlot: ChartElement = {
  id: 'harlot',
  charts: ['1843'],
  group: 'beasts',
  title: 'The woman on the scarlet beast: Papal Rome',
  scriptures: [
    {
      ref: 'Revelation 17:3',
      text: 'I saw a woman sit upon a scarlet coloured beast, full of names of blasphemy, having seven heads and ten horns.',
    },
  ],
  symbol:
    'A crowned woman holding a cup, riding a scarlet many-headed beast, lettered PAPAL ROME, Revelation 17th Chap.',
  position: 'Fifth band, centre right of the 1843 chart.',
  quotes: [
    cite(
      'mwv2',
      'MWV2 79.2',
      'William Miller',
      'the woman sitting upon this beast is the same as Daniel’s little horn which came up among the ten horns',
    ),
  ],
  depth: {
    line: 'The woman of Revelation 17 is the papacy, the little horn of Daniel 7.',
    paragraph:
      'Only the 1843 chart draws her. The 1850 chart cites Revelation 17:13-14 and 17:17 in its text instead.',
    argument: [
      'Revelation 17:3.',
      "Miller: the woman is the same as Daniel's little horn (MWV2 79.2).",
    ],
  },
  placements: [at('1843', box(0.62, 0.74, 0.72, 0.8), 'c43-harlot')],
  sums: [],
  periods: [],
  notes: [
    {
      kind: 'changed',
      text: 'The 1850 chart drops the woman of Revelation 17; it quotes Revelation 17:13-14, 17 under the two-horned beast and the Papal Rome text.',
    },
  ],
};

/** The beast from the earth with two horns like a lamb */
export const twoHornedBeast: ChartElement = {
  id: 'two-horned-beast',
  charts: ['1850'],
  group: 'beasts',
  title: 'The beast from the earth with two horns like a lamb',
  scriptures: [
    {
      ref: 'Revelation 13:11',
      text: 'and he had two horns like a lamb, and he spake as a dragon.',
    },
    {
      ref: 'Revelation 17:13',
      text: 'These have one mind, and shall give their power and strength unto the beast.',
    },
  ],
  symbol: 'A spotted beast with two horns, its text Revelation 13:11-17 and Revelation 17:13-14.',
  position: 'Lower middle, centre right of the 1850 chart.',
  quotes: [
    cite(
      'review-1850',
      'ARSH May 19,  1851, page 83.10',
      'The Review and Herald, "Thoughts on Revelation XIII and XIV" (unsigned)',
      'The youth, as well as the apparent mildness of this power, seems to be indicated by its lamb-like horns.',
    ),
    cite(
      'review-1850',
      'ARSH May 19,  1851, page 83.11',
      'The Review and Herald, "Thoughts on Revelation XIII and XIV" (unsigned)',
      'Such we consider the meaning of the “two horns like a lamb.”',
    ),
    cite(
      'gc88',
      'GC88 441.1',
      'Ellen G. White',
      'The lamb-like horns indicate youth, innocence, and gentleness, fitly representing the character of the United States',
    ),
  ],
  depth: {
    line: 'New on the 1850 chart: a lamb-like power rising from the earth that speaks as a dragon.',
    paragraph:
      'The 1843 chart has no second beast of Revelation 13. The 1850 chart draws it and prints its work: it causes the earth to worship the first beast, whose deadly wound was healed, and to make an image to it. In May 1851 the Review read the two lamb-like horns as republican civil power and Protestantism; Ellen White (1888) applied the symbol to the United States.',
    argument: [
      'Revelation 13:11-17.',
      'The Review (1851): its lamb-like horns show youth and mildness (ARSH May 19, 1851, 83.10-83.11).',
      'Ellen White (1888): the lamb-like horns fit the United States (GC88 441.1).',
    ],
  },
  placements: [
    at('1850', box(0.465, 0.7, 0.565, 0.76), 'c50-two-horned'),
    at('1850', box(0.465, 0.7, 0.83, 0.9), 'c50-one-mind'),
  ],
  sums: [],
  periods: [],
  notes: [
    { kind: 'changed', text: 'New on the 1850 chart; the 1843 chart has no beast from the earth.' },
    {
      kind: 'unfound',
      text: 'The Review article of May 19, 1851 is unsigned in the copy in hand; its ascription to J. N. Andrews is not in the sources in hand.',
    },
  ],
};

/** The image of the papacy */
export const imageOfPapacy: ChartElement = {
  id: 'image-of-papacy',
  charts: ['1850'],
  group: 'beasts',
  title: 'The image of the papacy',
  scriptures: [{ ref: 'Revelation 13:14', text: 'that they should make an image to the beast' }],
  symbol:
    'The text block IMAGE OF PAPACY: the two lamb-like horns, Republicanism and Protestantism, whose names number 666, speak like a dragon and make the church the image of the papacy.',
  position: 'Lower band, centre right of the 1850 chart.',
  quotes: [
    cite(
      'review-1850',
      'ARSH May 19,  1851, page 84.7',
      'The Review and Herald, "Thoughts on Revelation XIII and XIV" (unsigned)',
      'An image to the beast that received the deadly wound must be made.',
    ),
    cite(
      'review-1850',
      'ARSH May 19,  1851, page 84.7',
      'The Review and Herald, "Thoughts on Revelation XIII and XIV" (unsigned)',
      'That beast was, in truth, a church clothed with civil power and authority',
    ),
  ],
  depth: {
    line: 'The 1850 chart: Republicanism and Protestantism, united, make the church an image of the papacy.',
    paragraph:
      "The papacy was a church clothed with civil power. Its image, as the 1850 chart and the Review of May 1851 read it, is a church given civil power again by the lamb-like beast. The chart says the two horns' \"names number 666\"; the 1843 chart's only 666, Miller's, is pagan Rome from 158 B.C. to A.D. 508 (rome-666), which neither chart prints.",
    argument: [
      'Revelation 13:14-17.',
      'The Review (1851): the beast with the deadly wound was a church clothed with civil power; an image to it must be made (ARSH May 19, 1851, 84.7).',
    ],
  },
  placements: [at('1850', box(0.465, 0.7, 0.765, 0.83), 'c50-image')],
  sums: [],
  periods: [],
  notes: [
    { kind: 'changed', text: 'New on the 1850 chart.' },
    {
      kind: 'differs',
      text: 'The 1850 chart applies 666 to the two lamb-like horns; Miller reckoned 666 years of pagan Rome, 158 B.C. to A.D. 508 (rome-666).',
    },
  ],
};
