import { MILLER, cite } from '../cite.ts';
import { axis } from './axis.ts';
import type { Life } from './schema.ts';
import { BLISS } from './works.ts';

const kjv = (ref: string, text: string) => ({ ref, text });
const mwv1 = (ref: string, text: string) => cite('mwv1', ref, MILLER, text);
const asc = (ref: string, text: string) => cite('asc', ref, BLISS, text);

/**
 * The lives from Adam the Bible gives with numbers, on the axis of Miller's table (MWV1 36-39): each son born in
 * his father's year of the age the verse gives, and each life as long as its verses make it.
 */
export const lives: ReadonlyArray<Life> = [
  {
    id: 'adam',
    name: 'Adam',
    years: 930,
    born: axis(0),
    died: axis(930),
    son: 'seth',
    scriptures: [
      kjv(
        'Genesis 5:5',
        'And all the days that Adam lived were nine hundred and thirty years: and he died.',
      ),
    ],
    quotes: [mwv1('MWV1 36', 'Creation14157Genesis 1, 2.')],
    readings: [],
  },
  {
    id: 'seth',
    name: 'Seth',
    years: 912,
    born: axis(130),
    died: axis(1042),
    father: 'adam',
    fatherAge: 130,
    son: 'enos',
    scriptures: [
      kjv(
        'Genesis 5:3',
        'And Adam lived an hundred and thirty years, and begat [a son] in his own likeness',
      ),
      kjv(
        'Genesis 5:8',
        'And all the days of Seth were nine hundred and twelve years: and he died.',
      ),
    ],
    quotes: [mwv1('MWV1 36', '1.Adam13o1304027')],
    readings: [
      {
        figure: 'year from creation of the birth of Seth',
        axis: 130,
        reads: 131,
        by: BLISS,
        note: "Bliss numbers the first year of the world A. M. 1, so before the flood each birth stands a year later in his count than in Miller's table; from Shem's birth on the two agree.",
        others: [{ words: 'A. M. 1', counts: 'the year Bliss gives the creation' }],
        quotes: [asc('ASC 42.3', 'and called his name Seth.” 5:3. A. M. 131.')],
        scriptures: [],
      },
    ],
  },
  {
    id: 'enos',
    name: 'Enos',
    years: 905,
    born: axis(235),
    died: axis(1140),
    father: 'seth',
    fatherAge: 105,
    son: 'cainan',
    scriptures: [
      kjv('Genesis 5:6', 'And Seth lived an hundred and five years, and begat Enos:'),
      kjv(
        'Genesis 5:11',
        'And all the days of Enos were nine hundred and five years: and he died.',
      ),
    ],
    quotes: [mwv1('MWV1 36', '2.Seth1052353922')],
    readings: [],
  },
  {
    id: 'cainan',
    name: 'Cainan',
    years: 910,
    born: axis(325),
    died: axis(1235),
    father: 'enos',
    fatherAge: 90,
    son: 'mahalaleel',
    scriptures: [
      kjv('Genesis 5:9', 'And Enos lived ninety years, and begat Cainan:'),
      kjv(
        'Genesis 5:14',
        'And all the days of Cainan were nine hundred and ten years: and he died.',
      ),
    ],
    quotes: [mwv1('MWV1 36', '3.Enos903253832')],
    readings: [],
  },
  {
    id: 'mahalaleel',
    name: 'Mahalaleel',
    years: 895,
    born: axis(395),
    died: axis(1290),
    father: 'cainan',
    fatherAge: 70,
    son: 'jared',
    scriptures: [
      kjv('Genesis 5:12', 'And Cainan lived seventy years, and begat Mahalaleel:'),
      kjv(
        'Genesis 5:17',
        'And all the days of Mahalaleel were eight hundred ninety and five years: and he died.',
      ),
    ],
    quotes: [mwv1('MWV1 36', '4.Cainan703953762')],
    readings: [],
  },
  {
    id: 'jared',
    name: 'Jared',
    years: 962,
    born: axis(460),
    died: axis(1422),
    father: 'mahalaleel',
    fatherAge: 65,
    son: 'enoch',
    scriptures: [
      kjv('Genesis 5:15', 'And Mahalaleel lived sixty and five years, and begat Jared:'),
      kjv(
        'Genesis 5:20',
        'And all the days of Jared were nine hundred sixty and two years: and he died.',
      ),
    ],
    quotes: [mwv1('MWV1 36', '5.Mahalaleel654603697')],
    readings: [],
  },
  {
    id: 'enoch',
    name: 'Enoch',
    years: 365,
    born: axis(622),
    died: axis(987),
    father: 'jared',
    fatherAge: 162,
    son: 'methuselah',
    scriptures: [
      kjv('Genesis 5:18', 'And Jared lived an hundred sixty and two years, and he begat Enoch:'),
      kjv('Genesis 5:23', 'And all the days of Enoch were three hundred sixty and five years:'),
      kjv('Genesis 5:24', 'And Enoch walked with God: and he [was] not; for God took him.'),
    ],
    quotes: [mwv1('MWV1 36', '6.Jared1626223535')],
    readings: [],
  },
  {
    id: 'methuselah',
    name: 'Methuselah',
    years: 969,
    born: axis(687),
    died: axis(1656),
    father: 'enoch',
    fatherAge: 65,
    son: 'lamech',
    scriptures: [
      kjv('Genesis 5:21', 'And Enoch lived sixty and five years, and begat Methuselah:'),
      kjv(
        'Genesis 5:27',
        'And all the days of Methuselah were nine hundred sixty and nine years: and he died.',
      ),
    ],
    quotes: [mwv1('MWV1 36', '7.Enoch656873470')],
    readings: [],
  },
  {
    id: 'lamech',
    name: 'Lamech',
    years: 777,
    born: axis(874),
    died: axis(1651),
    father: 'methuselah',
    fatherAge: 187,
    son: 'noah',
    scriptures: [
      kjv(
        'Genesis 5:25',
        'And Methuselah lived an hundred eighty and seven years, and begat Lamech:',
      ),
      kjv(
        'Genesis 5:31',
        'And all the days of Lamech were seven hundred seventy and seven years: and he died.',
      ),
    ],
    quotes: [mwv1('MWV1 36', '8.Methuselah1878743283')],
    readings: [],
  },
  {
    id: 'noah',
    name: 'Noah',
    years: 950,
    born: axis(1056),
    died: axis(2006),
    father: 'lamech',
    fatherAge: 182,
    son: 'shem',
    scriptures: [
      kjv('Genesis 5:28', 'And Lamech lived an hundred eighty and two years, and begat a son:'),
      kjv(
        'Genesis 9:29',
        'And all the days of Noah were nine hundred and fifty years: and he died.',
      ),
      kjv(
        'Genesis 7:6',
        'And Noah [was] six hundred years old when the flood of waters was upon the earth.',
      ),
    ],
    quotes: [mwv1('MWV1 36', '9.Lamech18210563101')],
    readings: [],
  },
  {
    id: 'shem',
    name: 'Shem',
    years: 600,
    born: axis(1559),
    died: axis(2159),
    father: 'noah',
    fatherAge: 503,
    son: 'arphaxad',
    scriptures: [
      kjv(
        'Genesis 5:32',
        'And Noah was five hundred years old: and Noah begat Shem, Ham, and Japheth.',
      ),
      kjv('Genesis 11:11', 'And Shem lived after he begat Arphaxad five hundred years'),
    ],
    quotes: [
      asc(
        'ASC 44.4',
        'Shem was one hundred years old two years after the flood, so that he was born A. M. 1559',
      ),
    ],
    readings: [
      {
        figure: "Noah's age at the birth of Shem",
        axis: 503,
        reads: 500,
        by: 'Genesis 5:32, read plainly',
        note: "Genesis 5:32 names Shem with his brothers in Noah's five hundredth year. Miller's table counts the year of the flood and then Shem's two years after it (Genesis 11:10), so Arphaxad is born A. M. 1659 and Shem, a hundred then, in Noah's 503rd year. Bliss reads 5:32 as the birth of Japheth, the eldest, and sets Shem at A. M. 1559 as Miller's table does.",
        others: [
          {
            words: "Shem's two years after it",
            counts: "Shem's years from the flood to the birth of Arphaxad",
          },
          { words: 'a hundred then', counts: "Shem's age at the birth of Arphaxad" },
        ],
        quotes: [
          mwv1('MWV1 36', 'The Flood116572500'),
          asc(
            'ASC 44.4',
            'This is the date only of the birth of Japheth, Shem being mentioned first',
          ),
        ],
        scriptures: [
          kjv(
            'Genesis 5:32',
            'And Noah was five hundred years old: and Noah begat Shem, Ham, and Japheth.',
          ),
        ],
      },
    ],
  },
  {
    id: 'arphaxad',
    name: 'Arphaxad',
    years: 438,
    born: axis(1659),
    died: axis(2097),
    father: 'shem',
    fatherAge: 100,
    son: 'salah',
    scriptures: [
      kjv(
        'Genesis 11:10',
        'Shem [was] an hundred years old, and begat Arphaxad two years after the flood:',
      ),
      kjv('Genesis 11:13', 'And Arphaxad lived after he begat Salah four hundred and three years'),
    ],
    quotes: [mwv1('MWV1 36', '11.Shem216592498')],
    readings: [],
  },
  {
    id: 'salah',
    name: 'Salah',
    years: 433,
    born: axis(1694),
    died: axis(2127),
    father: 'arphaxad',
    fatherAge: 35,
    son: 'eber',
    scriptures: [
      kjv('Genesis 11:12', 'And Arphaxad lived five and thirty years, and begat Salah:'),
      kjv('Genesis 11:15', 'And Salah lived after he begat Eber four hundred and three years'),
    ],
    quotes: [mwv1('MWV1 36', '12.Arphaxad3516942463')],
    readings: [],
  },
  {
    id: 'eber',
    name: 'Eber',
    years: 464,
    born: axis(1724),
    died: axis(2188),
    father: 'salah',
    fatherAge: 30,
    son: 'peleg',
    scriptures: [
      kjv('Genesis 11:14', 'And Salah lived thirty years, and begat Eber:'),
      kjv('Genesis 11:17', 'And Eber lived after he begat Peleg four hundred and thirty years'),
    ],
    quotes: [mwv1('MWV1 36', '13.Salah3017242433')],
    readings: [
      {
        figure: "Eber's years after the birth of Peleg",
        axis: 430,
        reads: 434,
        by: BLISS,
        note: "Genesis 11:17 gives four hundred and thirty years; Bliss's Analysis prints four hundred and thirty-four and so sets Eber's death at A. M. 2192, where the verse gives 2188 on Miller's axis.",
        quotes: [
          asc(
            'ASC 56.8',
            'Eber lived after he begat Peleg four hundred and thirty-four years.” Genesis 11:17. And died, A. M. 2192.',
          ),
        ],
        scriptures: [
          kjv('Genesis 11:17', 'And Eber lived after he begat Peleg four hundred and thirty years'),
        ],
      },
    ],
  },
  {
    id: 'peleg',
    name: 'Peleg',
    years: 239,
    born: axis(1758),
    died: axis(1997),
    father: 'eber',
    fatherAge: 34,
    son: 'reu',
    scriptures: [
      kjv('Genesis 11:16', 'And Eber lived four and thirty years, and begat Peleg:'),
      kjv('Genesis 11:19', 'And Peleg lived after he begat Reu two hundred and nine years'),
    ],
    quotes: [mwv1('MWV1 36', '14.Heber3417582399')],
    readings: [],
  },
  {
    id: 'reu',
    name: 'Reu',
    years: 239,
    born: axis(1788),
    died: axis(2027),
    father: 'peleg',
    fatherAge: 30,
    son: 'serug',
    scriptures: [
      kjv('Genesis 11:18', 'And Peleg lived thirty years, and begat Reu:'),
      kjv('Genesis 11:21', 'And Reu lived after he begat Serug two hundred and seven years'),
    ],
    quotes: [mwv1('MWV1 36', '15.Peleg3017882369')],
    readings: [],
  },
  {
    id: 'serug',
    name: 'Serug',
    years: 230,
    born: axis(1820),
    died: axis(2050),
    father: 'reu',
    fatherAge: 32,
    son: 'nahor',
    scriptures: [
      kjv('Genesis 11:20', 'And Reu lived two and thirty years, and begat Serug:'),
      kjv('Genesis 11:23', 'And Serug lived after he begat Nahor two hundred years'),
    ],
    quotes: [mwv1('MWV1 36', '16.Reu3218202337')],
    readings: [],
  },
  {
    id: 'nahor',
    name: 'Nahor',
    years: 148,
    born: axis(1850),
    died: axis(1998),
    father: 'serug',
    fatherAge: 30,
    son: 'terah',
    scriptures: [
      kjv('Genesis 11:22', 'And Serug lived thirty years, and begat Nahor:'),
      kjv('Genesis 11:25', 'And Nahor lived after he begat Terah an hundred and nineteen years'),
    ],
    quotes: [mwv1('MWV1 36', '17.Serug3018502307')],
    readings: [],
  },
  {
    id: 'terah',
    name: 'Terah',
    years: 205,
    born: axis(1879),
    died: axis(2084),
    father: 'nahor',
    fatherAge: 29,
    son: 'abraham',
    scriptures: [
      kjv('Genesis 11:24', 'And Nahor lived nine and twenty years, and begat Terah:'),
      kjv(
        'Genesis 11:32',
        'And the days of Terah were two hundred and five years: and Terah died in Haran.',
      ),
    ],
    quotes: [mwv1('MWV1 37', '18. Nahor2918792278')],
    readings: [],
  },
  {
    id: 'abraham',
    name: 'Abraham',
    years: 175,
    born: axis(2009),
    died: axis(2184),
    father: 'terah',
    fatherAge: 130,
    son: 'isaac',
    scriptures: [
      kjv('Genesis 11:26', 'And Terah lived seventy years, and begat Abram, Nahor, and Haran.'),
      kjv(
        'Genesis 12:4',
        'and Abram [was] seventy and five years old when he departed out of Haran.',
      ),
      kjv('Acts 7:4', 'and from thence, when his father was dead, he removed him into this land'),
      kjv(
        'Genesis 25:7',
        "And these [are] the days of the years of Abraham's life which he lived, an hundred threescore and fifteen years.",
      ),
    ],
    quotes: [
      mwv1(
        'MWV1 37',
        'The Exode did not begin until Terah’s death; then Abram left Haran and the Exode began, as is clearly proved by Acts 7:4.20842073',
      ),
      asc(
        'ASC 51.1',
        'he must have been born sixty years subsequent to the birth of Haran. A. M. 2009.',
      ),
      asc('ASC 56.7', 'an old man and full of years.” vs. 7, 8. A. M. 2184.'),
    ],
    readings: [
      {
        figure: "Terah's age at the birth of Abram",
        axis: 130,
        reads: 70,
        by: 'Genesis 11:26, read plainly',
        note: "Miller begins the 430 years of the sojourn at Terah's death, when Abram left Haran at seventy-five (Acts 7:4; Genesis 12:4); Terah died at 205, so Abram was born in his 130th year. Genesis 11:26 read alone gives seventy, which would set Abram's birth sixty years earlier. Bliss reads it as Miller does: Abram was born sixty years after Haran.",
        others: [
          { words: 'the 430 years of the sojourn', counts: 'the years of the sojourn' },
          { words: 'at seventy-five', counts: "Abram's age when he left Haran" },
          { words: 'died at 205', counts: "Terah's age at his death" },
        ],
        quotes: [
          asc(
            'ASC 51.1',
            'he must have been born sixty years subsequent to the birth of Haran. A. M. 2009.',
          ),
        ],
        scriptures: [
          kjv('Genesis 11:26', 'And Terah lived seventy years, and begat Abram, Nahor, and Haran.'),
        ],
      },
    ],
  },
  {
    id: 'isaac',
    name: 'Isaac',
    years: 180,
    born: axis(2109),
    died: axis(2289),
    father: 'abraham',
    fatherAge: 100,
    son: 'jacob',
    scriptures: [
      kjv(
        'Genesis 21:5',
        'And Abraham was an hundred years old, when his son Isaac was born unto him.',
      ),
      kjv('Genesis 35:28', 'And the days of Isaac were an hundred and fourscore years.'),
    ],
    quotes: [
      asc(
        'ASC 55.4',
        '“Abraham was a hundred years old when his son Isaac was born unto him.” Genesis 21:5. A. M. 2109.',
      ),
      asc('ASC 58.5', 'And Isaac gave up the ghost, and died.” Genesis 35:28, 29. A. M. 2289.'),
    ],
    readings: [],
  },
  {
    id: 'jacob',
    name: 'Jacob',
    years: 147,
    born: axis(2169),
    died: axis(2316),
    father: 'isaac',
    fatherAge: 60,
    son: 'levi',
    scriptures: [
      kjv('Genesis 25:26', 'and Isaac [was] threescore years old when she bare them.'),
      kjv(
        'Genesis 47:9',
        'The days of the years of my pilgrimage [are] an hundred and thirty years',
      ),
      kjv('Genesis 47:28', 'so the whole age of Jacob was an hundred forty and seven years.'),
    ],
    quotes: [
      asc(
        'ASC 56.6',
        '“Isaac was threescore years old when Rebekah bare Jacob and Esau.” Genesis 25:26. A. M. 2169.',
      ),
      asc('ASC 59.4', 'ver. 28. He died, A. M. 2316.'),
    ],
    readings: [],
  },
  {
    id: 'joseph',
    name: 'Joseph',
    years: 110,
    born: axis(2260),
    died: axis(2370),
    father: 'jacob',
    fatherAge: 91,
    scriptures: [
      kjv(
        'Genesis 41:46',
        'And Joseph [was] thirty years old when he stood before Pharaoh king of Egypt.',
      ),
      kjv(
        'Genesis 45:6',
        'For these two years [hath] the famine [been] in the land: and yet [there are] five years',
      ),
      kjv(
        'Genesis 47:9',
        'The days of the years of my pilgrimage [are] an hundred and thirty years',
      ),
      kjv('Genesis 50:26', 'So Joseph died, [being] an hundred and ten years old'),
    ],
    quotes: [
      asc(
        'ASC 58.6',
        '“And Joseph was thirty years old when he stood before Pharaoh, king of Egypt.” Genesis 41:46. A. M. 2290.',
      ),
      asc(
        'ASC 59.5',
        '“Joseph died, being an hundred and ten years old.” Genesis 50:26. A. M. 2370.',
      ),
    ],
    readings: [],
  },
  {
    id: 'levi',
    name: 'Levi',
    years: 137,
    unplaced:
      "Exodus 6 gives the whole life, but no verse gives the father's age at the birth or its year; Bliss places Levi, Kohath and Amram only by Abulfaragi's tradition, not by the Bible.",
    father: 'jacob',
    son: 'kohath',
    scriptures: [
      kjv(
        'Exodus 6:16',
        'and the years of the life of Levi [were] an hundred thirty and seven years.',
      ),
    ],
    quotes: [
      asc(
        'ASC 59.6',
        'He quotes from Abulfaragi, that Levi was born when Jacob was eighty-two years old.',
      ),
    ],
    readings: [],
  },
  {
    id: 'kohath',
    name: 'Kohath',
    years: 133,
    unplaced:
      "Exodus 6 gives the whole life, but no verse gives the father's age at the birth or its year; Bliss places Levi, Kohath and Amram only by Abulfaragi's tradition, not by the Bible.",
    father: 'levi',
    son: 'amram',
    scriptures: [
      kjv(
        'Exodus 6:18',
        'and the years of the life of Kohath [were] an hundred thirty and three years.',
      ),
    ],
    quotes: [
      asc(
        'ASC 60.1',
        'Abulfaragi states that Kohath was born when Levi was forty-seven; and Amram, when Kohath was seventy-five.',
      ),
    ],
    readings: [],
  },
  {
    id: 'amram',
    name: 'Amram',
    years: 137,
    unplaced:
      "Exodus 6 gives the whole life, but no verse gives the father's age at the birth or its year; Bliss places Levi, Kohath and Amram only by Abulfaragi's tradition, not by the Bible.",
    father: 'kohath',
    son: 'moses',
    scriptures: [
      kjv(
        'Exodus 6:20',
        'and the years of the life of Amram [were] an hundred and thirty and seven years.',
      ),
    ],
    quotes: [],
    readings: [],
  },
  {
    id: 'moses',
    name: 'Moses',
    years: 120,
    born: axis(2434),
    died: axis(2554),
    father: 'amram',
    placedBy: { step: 'row-exode', edge: 'to', age: 80 },
    scriptures: [
      kjv(
        'Exodus 7:7',
        'And Moses [was] fourscore years old, and Aaron fourscore and three years old, when they spake unto Pharaoh.',
      ),
      kjv('Deuteronomy 34:7', 'And Moses [was] an hundred and twenty years old when he died'),
    ],
    quotes: [
      asc('ASC 60.1', 'he must have been born when his father Amram was sixty-one. A. M. 2434.'),
    ],
    readings: [],
  },
  {
    id: 'aaron',
    name: 'Aaron',
    years: 123,
    born: axis(2431),
    died: axis(2554),
    father: 'amram',
    placedBy: { step: 'row-exode', edge: 'to', age: 83 },
    scriptures: [
      kjv(
        'Exodus 7:7',
        'And Moses [was] fourscore years old, and Aaron fourscore and three years old, when they spake unto Pharaoh.',
      ),
      kjv(
        'Numbers 33:39',
        'And Aaron [was] an hundred and twenty and three years old when he died in mount Hor.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year from creation of the death of Aaron',
        axis: 2554,
        reads: 2553,
        by: BLISS,
        note: "Aaron was eighty-three when he and Moses spoke to Pharaoh in the year of the exodus and died at a hundred and twenty-three, which on Miller's axis is A. M. 2554; Bliss sets his death in the fortieth year after the exodus (Numbers 33:38), A. M. 2553.",
        quotes: [
          asc(
            'ASC 63.1',
            'And Aaron was an hundred and twenty and three years old when he died in Mount Hor.” Numbers 33:38, 39. A. M. 2553.',
          ),
        ],
        scriptures: [],
      },
    ],
  },
  {
    id: 'joshua',
    name: 'Joshua',
    years: 110,
    born: axis(2469),
    died: axis(2579),
    placedBy: { step: 'row-joshua', edge: 'to', age: 110 },
    scriptures: [
      kjv(
        'Joshua 24:29',
        'Joshua the son of Nun, the servant of the LORD, died, [being] an hundred and ten years old.',
      ),
    ],
    quotes: [
      mwv1('MWV1 37', '22.Joshua254Judges begin. See Judges 2:7-15.25791578'),
      asc(
        'ASC 65.3',
        'The time given by Josephus is, therefore, a probable period for his reign, which would place his death A. M. 2579.',
      ),
    ],
    readings: [],
  },
];
