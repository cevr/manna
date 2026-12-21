import { EGW, MILLER, SNOW, cite } from '../cite.ts';
import { axis } from '../lives/axis.ts';
import type { BibleEvent } from '../lives/schema.ts';
import { BLISS } from '../lives/works.ts';

const kjv = (ref: string, text: string) => ({ ref, text });
const SMITH = 'Uriah Smith';
const BATES = 'Joseph Bates';
const HASKELL = 'S. N. Haskell';

/**
 * The Bible's events on the axis of Miller's chronology, oldest first: each with one plain sentence of what
 * happened, its year, whose reckoning gives it, its verse and the words that give the year. An event a period
 * already draws names that period and takes its year from it.
 */
export const events: ReadonlyArray<BibleEvent> = [
  {
    id: 'creation',
    name: 'Creation',
    what: 'God makes the heaven and the earth in six days and rests on the seventh.',
    at: axis(0),
    by: MILLER,
    scriptures: [
      kjv('Genesis 1:1', 'In the beginning God created the heaven and the earth.'),
      kjv(
        'Exodus 20:11',
        'For [in] six days the LORD made heaven and earth, the sea, and all that in them [is], and rested the seventh day',
      ),
    ],
    quotes: [],
    period: { period: '6000-miller', role: 'start' },
    readings: [],
  },
  {
    id: 'flood',
    name: 'The flood',
    what: 'The fountains of the great deep are broken up and every living substance is destroyed; only Noah and those with him in the ark remain alive.',
    at: axis(1656),
    by: MILLER,
    scriptures: [
      kjv(
        'Genesis 7:23',
        'and Noah only remained [alive], and they that [were] with him in the ark.',
      ),
      kjv(
        'Genesis 7:11',
        "In the six hundredth year of Noah's life, in the second month, the seventeenth day of the month, the same day were all the fountains of the great deep broken up",
      ),
    ],
    quotes: [cite('mwv1', 'MWV1 36', MILLER, '10.Noah600 1To the Flood.16562501')],
    readings: [],
  },
  {
    id: 'babel',
    name: 'Babel',
    what: 'At Babel the LORD confounds the language of all the earth and scatters them abroad upon the face of it.',
    at: axis(1897),
    by: BLISS,
    scriptures: [
      kjv(
        'Genesis 11:9',
        'Therefore is the name of it called Babel; because the LORD did there confound the language of all the earth: and from thence did the LORD scatter them abroad upon the face of all the earth.',
      ),
    ],
    quotes: [
      cite(
        'asc',
        'ASC 49.2',
        BLISS,
        'In the 140th year of Phaleg, [Peleg,] the earth was divided, by a second division, among the sons of Noah.',
      ),
      cite(
        'asc',
        'ASC 49.3',
        BLISS,
        'The 140th year of Peleg was two hundred and forty years after the Deluge. A. M. 1897.',
      ),
    ],
    readings: [],
  },
  {
    id: 'call-of-abraham',
    name: 'The call of Abram',
    what: 'Abram leaves Haran for the land of Canaan at seventy-five, in the year his father Terah dies.',
    at: axis(2084),
    by: MILLER,
    scriptures: [
      kjv('Genesis 11:26', 'And Terah lived seventy years, and begat Abram'),
      kjv(
        'Genesis 12:4',
        'and Abram [was] seventy and five years old when he departed out of Haran.',
      ),
      kjv(
        'Genesis 12:5',
        'and they went forth to go into the land of Canaan; and into the land of Canaan they came.',
      ),
    ],
    quotes: [
      cite(
        'mwv1',
        'MWV1 37',
        MILLER,
        'then Abram left Haran and the Exode began, as is clearly proved by Acts 7:4.20842073',
      ),
      cite('asc', 'ASC 52.4', BLISS, 'and Terah died in Haran.” Genesis 11:32. A. M. 2084.'),
    ],
    readings: [],
  },
  {
    id: 'jacob-into-egypt',
    name: 'Jacob goes into Egypt',
    what: 'After two years of famine Jacob, a hundred and thirty years old, goes down into Egypt with all his seed.',
    at: axis(2299),
    by: BLISS,
    scriptures: [
      kjv('Genesis 46:6', 'and came into Egypt, Jacob, and all his seed with him:'),
      kjv(
        'Genesis 47:9',
        'The days of the years of my pilgrimage [are] an hundred and thirty years',
      ),
    ],
    quotes: [
      cite(
        'asc',
        'ASC 59.1',
        BLISS,
        'and “for two years hath the famine been in the land.” 45:6. A. M. 2299.',
      ),
      cite(
        'asc',
        'ASC 59.2',
        BLISS,
        'At this time Jacob goes down into Egypt, two hundred and fifteen years after the call of Abraham, when he appeared before the king.',
      ),
    ],
    readings: [],
  },
  {
    id: 'exodus',
    name: 'The exodus',
    what: 'Israel goes out of Egypt, 430 years after the call of Abraham.',
    at: axis(2514),
    by: MILLER,
    scriptures: [
      kjv('Exodus 12:41', 'that all the hosts of the LORD went out from the land of Egypt.'),
    ],
    quotes: [
      cite(
        'mwv1',
        'MWV1 37',
        MILLER,
        '20.Exode, etc.430 2Exode in Egypt from Abraham to the wilderness-state.25141643',
      ),
      cite(
        'asc',
        'ASC 59.6',
        BLISS,
        'the children of Israel were to go up out from Egypt in the fourth generation. Genesis 15:16. Moses, who led them out, was the fourth in descent from Jacob',
      ),
    ],
    readings: [],
  },
  {
    id: 'sinai',
    name: 'The law at Sinai',
    what: 'In the third month after the exodus God speaks the law from Mount Sinai.',
    at: axis(2514),
    by: BLISS,
    scriptures: [
      kjv(
        'Exodus 19:1',
        'In the third month, when the children of Israel were gone forth out of the land of Egypt, the same day came they [into] the wilderness of Sinai.',
      ),
      kjv('Exodus 20:1', 'And God spake all these words, saying,'),
    ],
    quotes: [
      cite(
        'asc',
        'ASC 62.3',
        BLISS,
        'On the fifth of this month, fifty days from the fourteenth of the first month, when they went out of Egypt, the law was given from Mount Sinai.',
      ),
    ],
    reckoned: {
      step: 'row-exode',
      edge: 'to',
      plus: 0,
      why: 'The law was given in the third month of the year of the exodus (Exodus 19:1).',
    },
    readings: [],
  },
  {
    id: 'into-canaan',
    name: 'Israel comes up out of Jordan',
    what: 'After forty years in the wilderness the children of Israel come up out of Jordan.',
    at: axis(2554),
    by: MILLER,
    scriptures: [
      kjv(
        'Joshua 4:19',
        'And the people came up out of Jordan on the tenth [day] of the first month, and encamped in Gilgal',
      ),
      kjv('Joshua 5:6', 'For the children of Israel walked forty years in the wilderness'),
    ],
    quotes: [
      cite('mwv1', 'MWV1 37', MILLER, '21.Wilderness4025541603'),
      cite(
        'asc',
        'ASC 63.4',
        BLISS,
        '“And the people came up out of Jordan on the tenth day of the first month.” Joshua 4:19. A. M. 2554.',
      ),
    ],
    readings: [],
  },
  {
    id: 'saul',
    name: 'Saul made king',
    what: 'Saul is made king before the LORD in Gilgal.',
    at: axis(3051),
    by: MILLER,
    scriptures: [kjv('1 Samuel 11:15', 'and there they made Saul king before the LORD in Gilgal')],
    quotes: [
      cite(
        'mwv1',
        'MWV1 38',
        MILLER,
        'He must have been 62 or 63 when Saul was made king.30511106',
      ),
    ],
    readings: [],
  },
  {
    id: 'david',
    name: 'David made king',
    what: 'After Saul, David reigns seven years and six months at Hebron, then thirty-three years over all Israel and Judah at Jerusalem.',
    at: axis(3091),
    by: MILLER,
    scriptures: [
      kjv(
        '2 Samuel 5:4',
        'David [was] thirty years old when he began to reign, [and] he reigned forty years.',
      ),
      kjv(
        '2 Samuel 5:5',
        'In Hebron he reigned over Judah seven years and six months: and in Jerusalem he reigned thirty and three years over all Israel and Judah.',
      ),
    ],
    quotes: [cite('mwv1', 'MWV1 38', MILLER, '1.Kings-Saul4030911066')],
    readings: [],
  },
  {
    id: 'temple-built',
    name: 'The temple begun',
    what: 'In the fourth year of his reign Solomon begins to build the house of the Lord.',
    at: axis(3134),
    by: "Miller's table, with 1 Kings 6:1",
    scriptures: [
      kjv(
        '1 Kings 6:1',
        "in the fourth year of Solomon's reign over Israel, in the month Zif, which [is] the second month, that he began to build the house of the LORD.",
      ),
    ],
    quotes: [cite('mwv1', 'MWV1 38', MILLER, '2.David4031311026')],
    reckoned: {
      step: 'row-solomon',
      edge: 'from',
      plus: 3,
      why: "The table begins Solomon's reign at A.M. 3131; the temple was begun in his fourth year (1 Kings 6:1).",
    },
    readings: [],
  },
  {
    id: 'kingdom-divided',
    name: 'The kingdom divided',
    what: 'Israel rebels against the house of David and makes Jeroboam king; only the tribe of Judah follows the house of David.',
    at: axis(3171),
    by: MILLER,
    scriptures: [
      kjv('1 Kings 12:19', 'So Israel rebelled against the house of David unto this day.'),
      kjv(
        '1 Kings 12:20',
        'when all Israel heard that Jeroboam was come again, that they sent and called him unto the congregation, and made him king over all Israel: there was none that followed the house of David, but the tribe of Judah only.',
      ),
    ],
    quotes: [cite('mwv1', 'MWV1 38', MILLER, '3.Solomon403171986')],
    readings: [],
  },
  {
    id: 'samaria-falls',
    name: 'Samaria falls',
    what: 'The king of Assyria takes Samaria and carries Israel away into Assyria.',
    at: axis(3438),
    by: "Miller's table, with 2 Kings 18:10",
    scriptures: [
      kjv(
        '2 Kings 18:10',
        'in the sixth year of Hezekiah, that [is] the ninth year of Hoshea king of Israel, Samaria was taken.',
      ),
      kjv('2 Kings 17:6', 'the king of Assyria took Samaria, and carried Israel away into Assyria'),
    ],
    quotes: [cite('mwv1', 'MWV1 38', MILLER, '15.Ahaz163433724')],
    reckoned: {
      step: 'row-hezekiah',
      edge: 'from',
      plus: 5,
      why: "The table begins Hezekiah's reign at A.M. 3433; Samaria was taken in his sixth year (2 Kings 18:10).",
    },
    readings: [],
  },
  {
    id: 'jerusalem-falls',
    name: 'Jerusalem falls and the temple is burned',
    what: 'Jerusalem is smitten in the eleventh year of Zedekiah, the nineteenth of Nebuchadnezzar, and Nebuzaradan, captain of the guard, burns the temple.',
    at: axis(3571),
    by: BLISS,
    scriptures: [
      kjv(
        '2 Kings 25:8',
        'which [is] the nineteenth year of king Nebuchadnezzar king of Babylon, came Nebuzaradan, captain of the guard, a servant of the king of Babylon, unto Jerusalem:',
      ),
      kjv(
        '2 Kings 25:9',
        "And he burnt the house of the LORD, and the king's house, and all the houses of Jerusalem",
      ),
    ],
    quotes: [
      cite(
        'asc',
        'ASC 145.1',
        BLISS,
        'seventy years from the time the city was smitten, B. C. 586, in the eleventh year of Zedekiah, and the nineteenth of Nebuchadnezzar.',
      ),
    ],
    readings: [],
  },
  {
    id: 'decree-of-cyrus',
    name: 'The decree of Cyrus',
    what: "Cyrus, king of Persia, bids whoever is among the LORD's people go up to Jerusalem and build the house of the LORD.",
    at: axis(3631),
    by: MILLER,
    scriptures: [
      kjv(
        'Ezra 1:2',
        'Thus saith Cyrus king of Persia, The LORD God of heaven hath given me all the kingdoms of the earth; and he hath charged me to build him an house at Jerusalem, which [is] in Judah.',
      ),
      kjv(
        'Ezra 1:3',
        'Who [is there] among you of all his people? his God be with him, and let him go up to Jerusalem, which [is] in Judah, and build the house of the LORD God of Israel',
      ),
    ],
    quotes: [
      cite(
        'mwv1',
        'MWV1 39',
        MILLER,
        'began here, ended7036315262 Chronicles 34.1st year of Cyrus',
      ),
    ],
    readings: [
      {
        figure: 'the year B.C. of the decree of Cyrus',
        axis: 526,
        reads: 536,
        by: MILLER,
        note: "Miller's table ends the seventy years and begins Cyrus in 526 B.C.; in his lectures Miller gives the decree of Cyrus as 536 years before Christ, as Smith does.",
        quotes: [
          cite(
            'mwv2',
            'MWV2 67.5',
            MILLER,
            'This decree by Cyrus was given 536 years before the birth of Christ, or 569 years before his death.',
          ),
          cite(
            'dar',
            'DAR 197.2',
            SMITH,
            'The decree of Cyrus for the rebuilding of the house of God, B. C. 536 (Ezra 1:1-4)',
          ),
        ],
        scriptures: [],
      },
    ],
  },
  {
    id: 'decree-of-darius',
    name: 'The decree of Darius',
    what: 'Darius orders that the work on the house of God, which had been hindered, go on.',
    at: axis(3638),
    by: SMITH,
    scriptures: [
      kjv(
        'Ezra 6:7',
        'Let the work of this house of God alone; let the governor of the Jews and the elders of the Jews build this house of God in his place.',
      ),
    ],
    quotes: [
      cite(
        'dar',
        'DAR 197.2',
        SMITH,
        'The decree of Darius for the prosecution of that work, which had been hindered, B. C. 519 (Ezra 6:1-12)',
      ),
    ],
    readings: [],
  },
  {
    id: 'temple-rebuilt',
    name: 'The temple rebuilt',
    what: 'The house is finished on the third day of the month Adar, in the sixth year of Darius.',
    at: axis(3641),
    by: BLISS,
    scriptures: [
      kjv(
        'Ezra 6:15',
        'And this house was finished on the third day of the month Adar, which was in the sixth year of the reign of Darius the king.',
      ),
    ],
    quotes: [
      cite(
        'asc',
        'ASC 145.1',
        BLISS,
        'in the eleventh year of Zedekiah, and the nineteenth of Nebuchadnezzar. B. C. 516.',
      ),
    ],
    readings: [],
  },
  {
    id: 'decree-of-artaxerxes',
    name: 'The decree of Artaxerxes',
    what: 'Artaxerxes sends Ezra with all of Israel minded to go up to Jerusalem: the start of the 2300 days and the seventy weeks.',
    at: axis(3700),
    by: MILLER,
    scriptures: [
      kjv('Ezra 7:13', 'I make a decree, that all they of the people of Israel'),
      kjv('Ezra 7:12', 'Artaxerxes, king of kings, unto Ezra the priest'),
      kjv(
        'Ezra 7:13',
        'which are minded of their own freewill to go up to Jerusalem, go with thee.',
      ),
      kjv('Daniel 9:24', 'Seventy weeks are determined upon thy people and upon thy holy city'),
    ],
    quotes: [],
    period: { period: '2300-miller', role: 'start' },
    readings: [],
  },
  {
    id: 'malachi',
    name: 'Malachi',
    what: 'Malachi, the last prophet of the Old Testament, gives his message.',
    at: axis(3760),
    by: SMITH,
    scriptures: [kjv('Malachi 1:1', 'The burden of the word of the LORD to Israel by Malachi.')],
    quotes: [
      cite(
        'dar',
        'DAR 21.2',
        SMITH,
        'and Malachi, the last of the Old-Testament prophets, who flourished a little season about B. C. 397.',
      ),
    ],
    readings: [],
  },
  {
    id: 'birth-of-christ',
    name: 'The birth of Christ',
    what: 'Jesus is born at Bethlehem of Judaea.',
    at: axis(4157),
    by: MILLER,
    scriptures: [
      kjv(
        'Luke 2:7',
        'And she brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger',
      ),
      kjv('Matthew 2:1', 'Now when Jesus was born in Bethlehem of Judaea'),
    ],
    quotes: [
      cite(
        'ltsgj',
        'LTSGJ 25.1',
        MILLER,
        "makes the year of Christ's birth, according to our computation, 4157 years after the creation or fall of man",
      ),
    ],
    readings: [
      {
        figure: 'years the birth of Christ stands before the Christian era',
        axis: 0,
        reads: 5,
        by: BLISS,
        note: 'Miller sets the birth of Christ at the start of the Christian era, 4157 years from creation; Bliss, following Eusebius and Hales, puts it four years before the common era, in 5 B.C.',
        quotes: [cite('asc', 'ASC 165.3', BLISS, 'Four years before the Vulgar Era, or B. C. 5.')],
        scriptures: [],
      },
    ],
  },
  {
    id: 'baptism',
    name: 'The baptism of Jesus',
    what: 'Jesus comes from Galilee to John at the Jordan, is baptized and anointed by the Holy Spirit.',
    at: axis(4184),
    by: EGW,
    scriptures: [
      kjv('Matthew 3:16', 'And Jesus, when he was baptized, went up straightway out of the water'),
      kjv(
        'Matthew 3:13',
        'Then cometh Jesus from Galilee to Jordan unto John, to be baptized of him.',
      ),
    ],
    quotes: [
      cite(
        'gc88',
        'GC88 409.3',
        EGW,
        'and Christ’s baptism and anointing by the Holy Spirit, A. D. 27, exactly fulfilled the specification.',
      ),
    ],
    readings: [],
  },
  {
    id: 'cross',
    name: 'The cross',
    what: "Jesus is crucified; by Miller's reckoning the seventy weeks end at the cross.",
    at: axis(4190),
    by: MILLER,
    scriptures: [kjv('John 19:30', 'and he bowed his head, and gave up the ghost.')],
    quotes: [],
    period: { period: '70-weeks-miller', role: 'end' },
    readings: [
      {
        figure: 'the year A.D. of the crucifixion',
        axis: 33,
        reads: 31,
        by: EGW,
        note: 'Miller ends the seventy weeks at the cross in A.D. 33; Snow, the 1850 chart and Ellen White put the cross in A.D. 31, in the midst of the last week.',
        quotes: [
          cite(
            'gc88',
            'GC88 409.3',
            EGW,
            'Three and a half years after his baptism, Christ was crucified, in the spring of A. D. 31.',
          ),
        ],
        scriptures: [],
      },
    ],
  },
  {
    id: 'pentecost',
    name: 'Pentecost',
    what: 'Fifty days after the cross the disciples are all filled with the Holy Ghost.',
    at: axis(4190),
    by: MILLER,
    scriptures: [
      kjv(
        'Acts 2:1',
        'And when the day of Pentecost was fully come, they were all with one accord in one place.',
      ),
      kjv('Acts 2:4', 'And they were all filled with the Holy Ghost'),
    ],
    quotes: [],
    reckoned: {
      event: 'cross',
      plus: 0,
      why: 'Pentecost is the fiftieth day from the passover at which Christ died (Leviticus 23:15, 16; Acts 2:1).',
    },
    readings: [
      {
        figure: 'the year A.D. of Pentecost',
        axis: 33,
        reads: 31,
        by: BATES,
        note: "Pentecost falls in the year of the cross: A.D. 33 by Miller's seventy weeks, A.D. 31 by Bates, who sets the cross in 31.",
        quotes: [
          cite(
            'bp2',
            'BP2 100.4',
            BATES,
            'Fifty days after, or the 7th week feast, the day of Pentecost, A. D. 31.',
          ),
        ],
        scriptures: [],
      },
    ],
  },
  {
    id: 'stephen',
    name: 'Stephen stoned; the gospel to the Gentiles',
    what: 'Stephen is stoned, the believers are scattered, and the gospel goes out to the Gentiles at the end of the seventy weeks.',
    at: axis(4191),
    by: SNOW,
    scriptures: [
      kjv('Acts 7:59', 'And they stoned Stephen'),
      kjv(
        'Acts 8:4',
        'Therefore they that were scattered abroad went every where preaching the word.',
      ),
    ],
    quotes: [
      cite(
        'cis',
        'CIS 195.2',
        HASKELL,
        'it was not until the stoning of Stephen in A.D. 34, or three and one-half years after the crucifixion, that the gospel went to the Gentiles.',
      ),
    ],
    period: { period: '70-weeks-snow', role: 'end' },
    readings: [],
  },
  {
    id: 'jerusalem-ad-70',
    name: 'Jerusalem destroyed by the Romans',
    what: 'Jerusalem falls to the Romans under Titus, and the temple burns, as the Lord had said.',
    at: axis(4227),
    by: SMITH,
    scriptures: [
      kjv(
        'Matthew 24:2',
        'There shall not be left here one stone upon another, that shall not be thrown down.',
      ),
    ],
    quotes: [
      cite('dar', 'DAR 251.2', SMITH, 'Jerusalem fell in A. D. 70.'),
      cite(
        'dar',
        'DAR 251.2',
        SMITH,
        'The frantic efforts of the Jews to extinguish the flames were seconded by Titus himself, but all in vain.',
      ),
      cite(
        'dar',
        'DAR 251.2',
        SMITH,
        'but the Lord had said that there should not remain one stone upon another which should not be thrown down.',
      ),
      cite(
        'dar',
        'DAR 251.2',
        SMITH,
        'As an honor to himself, the Roman commander had determined to save the temple',
      ),
    ],
    readings: [],
  },
  {
    id: 'patmos',
    name: 'John on Patmos',
    what: 'John, in the isle of Patmos, is given the Revelation of Jesus Christ.',
    at: axis(4253),
    by: 'Review and Herald, April 21, 1851',
    scriptures: [
      kjv('Revelation 1:1', 'The Revelation of Jesus Christ, which God gave unto him'),
      kjv('Revelation 1:9', 'was in the isle that is called Patmos, for the word of God'),
    ],
    quotes: [
      cite(
        'review-1850',
        'ARSH April 21,  1851, page 67.4',
        'Review and Herald, April 21, 1851',
        'The revelation of Jesus Christ to his servant John, while in the Isle Patmos, was A. D. 96.',
      ),
    ],
    readings: [],
  },
];
