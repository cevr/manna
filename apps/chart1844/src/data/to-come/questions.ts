import type { Question } from '../../schema.ts';
import { cite, EGW, MILLER, SNOW } from '../cite.ts';
import { ANDREWS, BATES, BOURDEAU, HASKELL, JAMES_WHITE, NICHOLS, SMITH } from './names.ts';

/** How long do the seven last plagues last? Is the “one day” of Revelation 18:8 a year? */
export const plaguesLength: Question = {
  id: 'plagues-length',
  question: 'How long do the seven last plagues last? Is the “one day” of Revelation 18:8 a year?',
  premise: 'The owner: the seven plagues will happen all in one day, or otherwise in one year.',
  answer:
    'Every pioneer here who gives the plagues a length gives a year: the “one day” of Revelation 18:8 is a prophetic day, because famine cannot come in a literal day (James White, Review and Herald, March 6, 1856; D. T. Bourdeau, Sanctification, 1864; Uriah Smith, Daniel and the Revelation; Haskell, The Story of the Seer of Patmos). None reads it as one literal day, and Smith and Bourdeau argue against a literal day. Ellen White gives no length: the time of trouble will be shortened for the elect’s sake, and the end will come more quickly than men expect. Andrews repeats “in one day” with no length. Bates, in 1847, took the plagues to be already falling, and gives no length.',
  scriptures: [
    {
      ref: 'Revelation 18:8',
      text: 'Therefore shall her plagues come in one day, death, and mourning, and famine',
    },
    {
      ref: 'Isaiah 34:8',
      text: "the day of the LORD'S vengeance, [and] the year of recompences for the controversy of Zion.",
    },
    { ref: 'Ezekiel 4:6', text: 'I have appointed thee each day for a year.' },
  ],
  findings: [
    {
      by: SMITH,
      verdict: 'supported',
      summary:
        'A year. The day of Revelation 18:8 is prophetic, or at least not literal, and with Isaiah 34:8 “a year will be occupied in that terrible visitation” (DAR 674.2). He calls the inference plain, not certain.',
      for: [
        cite(
          'dar',
          'DAR 674.2',
          SMITH,
          'the plain inference from the language of this verse, in connection with Isaiah 34:8, is that a year will be occupied in that terrible visitation.',
        ),
        cite(
          'dar',
          'DAR 674.2',
          SMITH,
          'The day in which her plagues come, mentioned in verse 8, must be a prophetic day, or at least cannot be a literal day',
        ),
      ],
      against: [],
      beside: [],
    },
    {
      by: HASKELL,
      verdict: 'supported',
      summary:
        'One year of literal time: “Her Plagues [shall] come in one day, the prophet says, or one year of literal time” (SSP 274.2). In The Cross and Its Shadow he says only that Christ comes “but a short time” after leaving the sanctuary (CIS 242.3).',
      for: [
        cite(
          'ssp',
          'SSP 274.2',
          HASKELL,
          'Her Plagues [shall] come in one day, the prophet says, or one year of literal time.',
        ),
      ],
      against: [],
      beside: [
        cite('ssp', 'SSP 274.2', HASKELL, 'The seven angels come to the earth one at a time'),
        cite(
          'cis',
          'CIS 242.3',
          HASKELL,
          'When Christ leaves the heavenly sanctuary, it will be but a short time until He comes to the earth to gather His people.',
        ),
      ],
    },
    {
      by: JAMES_WHITE,
      verdict: 'supported',
      summary:
        'In 1856: the day of the Lord’s vengeance is “a prophetic, or, year day,” the year of recompences of Isaiah 34:8, and “the day, or year, of the last plagues” (ARSH March 6, 1856, page 181.16, signed JAMES WHITE). In 1847 he set the plagues all in the future, before the first resurrection, with no length (AWLF 1.10).',
      for: [
        cite(
          'review-1856-vol7',
          'ARSH March 6,  1856, page 181.16',
          JAMES_WHITE,
          'This is the day, or year, of the last plagues.',
        ),
        cite(
          'review-1856-vol7',
          'ARSH March 6,  1856, page 181.16',
          JAMES_WHITE,
          'It is a prophetic, or, year day, as the same day is declared to be the year of recompenses for the controversy of Zion.',
        ),
      ],
      against: [],
      beside: [
        cite(
          'awlf',
          'AWLF 1.10',
          JAMES_WHITE,
          'the seven last plagues were all in the future, and that they were all to be poured out before the first resurrection.',
        ),
      ],
    },
    {
      by: BOURDEAU,
      verdict: 'supported',
      summary:
        'The time of trouble and the wrath of God last one year; famine cannot come in one literal day; the last church is one year without an intercessor while the plagues fall (SLH 104.2, 106.2). He answers the “one hour” of Revelation 18:10 as men’s words, not prophetic time (SLH 105.1).',
      for: [
        cite(
          'slh',
          'SLH 104.2',
          BOURDEAU,
          'time of trouble and the wrath of God will last one year.',
        ),
        cite(
          'slh',
          'SLH 104.2',
          BOURDEAU,
          'Famine could not come on Babylon in one literal day; therefore the day spoken of in this text is symbolic or prophetic.',
        ),
        cite(
          'slh',
          'SLH 106.2',
          BOURDEAU,
          'Therefore the last church will be one year on the earth without an intercessor, while the plagues are falling.',
        ),
      ],
      against: [],
      beside: [
        cite(
          'slh',
          'SLH 105.1',
          BOURDEAU,
          'it is the men of earth that speak while Babylon is receiving her plagues, using the word hour not in a prophetic light',
        ),
      ],
    },
    {
      by: EGW,
      verdict: 'not found',
      summary:
        'She gives the plagues no length. She quotes Revelation 18:8 without comment (GC88 653.1), and says the time of trouble will be shortened for the elect’s sake and the end will come more quickly than men expect (GC88 630.2): neither a day nor a year.',
      for: [],
      against: [],
      beside: [
        cite(
          'gc88',
          'GC88 630.2',
          EGW,
          'Yet for the elect’s sake, the time of trouble will be shortened.',
        ),
        cite('gc88', 'GC88 630.2', EGW, 'The end will come more quickly than men expect.'),
      ],
      searched:
        'Full-text search of her books in the manna corpus for the plagues beside “one day”, “year”, “short” and “shortened”; Great Controversy (1888) chapters on the time of trouble read through.',
    },
    {
      by: ANDREWS,
      verdict: 'not found',
      summary:
        'He repeats that the plagues come on Babylon “in one day” and says they are yet future, with no length (TAR 17.2).',
      for: [],
      against: [],
      beside: [
        cite(
          'tar',
          'TAR 17.2',
          ANDREWS,
          'And it is said that these shall come upon her in one day.',
        ),
      ],
      searched:
        'Full-text search of The Three Angels of Revelation 14:6-12, The Three Messages and The Judgment for the plagues beside “one day” and “year”.',
    },
    {
      by: BATES,
      verdict: 'not found',
      summary:
        'In 1847 he read the famines and calamities of his day as the plagues already rolling through the earth (BP2 93.4); no length is given.',
      for: [],
      against: [],
      beside: [
        cite(
          'bp2',
          'BP2 93.4',
          BATES,
          'We know, too, that they are the mighty plagues, the last wo, that is rolling through the earth like pealing thunder',
        ),
      ],
      searched:
        'Full-text search of his pamphlets (BP1, BP2, BP3), A Seal of the Living God and his autobiography for the plagues beside “year” and “one day”.',
    },
  ],
  depth: {
    line: 'Those who give a length give a year: the one prophetic day of Revelation 18:8; Ellen White gives none.',
    paragraph:
      'Smith, Haskell, James White and Bourdeau read “in one day” by the year-day rule, with Isaiah 34:8’s “year of recompences”, as a year; famine, they say, cannot come in a literal day. Ellen White names no length and says the time will be shortened. Nobody here holds a literal day.',
    argument: [
      'For a year: Smith (DAR 674.2), Haskell (SSP 274.2), James White (ARSH March 6, 1856), Bourdeau (SLH 104.2).',
      'Against a literal day: Smith (DAR 674.2), Bourdeau (SLH 104.2).',
      'No length: Ellen White (GC88 630.2), Andrews (TAR 17.2), Bates (BP2 93.4).',
    ],
  },
};

/** Is Christ’s coming the antitype of the feast of tabernacles, the fifteenth day of the seventh month, after the Day of Atonement? */
export const tabernaclesAntitype: Question = {
  id: 'tabernacles-antitype',
  question:
    'Is Christ’s coming the antitype of the feast of tabernacles, the fifteenth day of the seventh month, after the Day of Atonement?',
  premise:
    'The owner: Jesus comes in the year of the plagues on the antitypical fifteenth day of the seventh month, just after the Day of Atonement.',
  answer:
    'The pioneers differ on the antitype, and none after 1844 sets the coming on a fifteenth day. Snow, in August 1844, put the coming on the tenth day, the Day of Atonement, and made tabernacles the marriage supper in the New Jerusalem. Miller, in October 1844, looked for the coming when the atonement was finished and redemption completed “by the fifteenth day of the seventh month” of that year. After 1844: Nichols (1851) a work of the Holy Ghost before the harvest; Smith (1858) the great ingathering of the Lord’s harvest; Ellen White (Patriarchs and Prophets) the great day of final ingathering, when the wicked are all destroyed; Haskell (The Cross and Its Shadow) an event after the close of the judgment: Christ comes for his people quickly after the decree that closes it, as the feast followed the atonement by five days. Haskell comes nearest the premise, and he names no day.',
  scriptures: [
    {
      ref: 'Leviticus 23:27',
      text: 'Also on the tenth [day] of this seventh month [there shall be] a day of atonement',
    },
    {
      ref: 'Leviticus 23:34',
      text: 'The fifteenth day of this seventh month [shall be] the feast of tabernacles [for] seven days unto the LORD.',
    },
  ],
  findings: [
    {
      by: SNOW,
      verdict: 'contradicted',
      summary:
        'August 1844: the coming falls on the tenth day of the seventh month, the Day of Atonement; the feast of tabernacles is the marriage supper of the Lamb in the New Jerusalem (TRMC August 22, 1844, page 4.3).',
      for: [],
      against: [
        cite(
          'trmc',
          'TRMC August 22,  1844, page 4.3',
          SNOW,
          'As this was on the tenth day of the 7th month, so on that day Jesus will certainly come',
        ),
        cite(
          'trmc',
          'TRMC August 22,  1844, page 4.3',
          SNOW,
          'The feast of tabernacles, which began on the fifteenth day of the seventh month, (see Leviticus 23:33-43,) was a type of the marriage supper of the Lamb',
        ),
      ],
      beside: [],
    },
    {
      by: MILLER,
      verdict: 'supported',
      summary:
        'October 1844: Christ comes when he has finished the atonement, and redemption will be completed “by the fifteenth day of the seventh month” of 1844 (HST October 16, 1844, page 88.17-18, his letter to Himes). That autumn passed.',
      for: [
        cite(
          'herald-1844-autumn',
          'HST October 16,  1844, page 88.17',
          MILLER,
          'just so true will redemption be completed by the fifteenth day of the seventh month, after the 2520 and the 2300 years are accomplished.',
        ),
      ],
      against: [],
      beside: [
        cite(
          'herald-1844-autumn',
          'HST October 16,  1844, page 88.18',
          MILLER,
          'so must our High Priest come, once for all, to bless and save his, people, after he has finished making the atonement',
        ),
        cite(
          'herald-1844-autumn',
          'HST October 16,  1844, page 88.17',
          MILLER,
          'This calculation, I believe in my soul will never fail.',
        ),
      ],
    },
    {
      by: NICHOLS,
      verdict: 'contradicted',
      summary:
        '1851: the feast of tabernacles typifies a work of the Holy Ghost in the latter time, just before the harvest (ARSH September 2, 1851, page 23.5). The letter is headed “[From Bro. Nichols.]”; that he is Otis Nichols of the 1850 chart is not shown in the source.',
      for: [],
      against: [
        cite(
          'review-1851',
          'ARSH September 2,  1851, page 23.5',
          NICHOLS,
          'it evidently typifies a work of the Holy Ghost in the latter time of the gospel dispensation, just before the harvest.',
        ),
      ],
      beside: [],
    },
    {
      by: SMITH,
      verdict: 'supported',
      summary:
        '1858: the antitype of the feast “we think” is the great ingathering of the Lord’s harvest, 1 Corinthians 15:23, Christ’s at his coming (ARSH August 12, 1858, page 100.9). No day.',
      for: [
        cite(
          'review-1858-smith',
          'ARSH August 12,  1858, page 100.9',
          SMITH,
          'The antitype of this feast we think will be found in the great “ingathering” of the Lord’s harvest.',
        ),
      ],
      against: [],
      beside: [],
    },
    {
      by: EGW,
      verdict: 'supported',
      summary:
        'The feast pointed forward to the great day of final ingathering, when the Lord of the harvest sends his reapers (PP 541.2). She adds that at that time the wicked will all be destroyed, which in her order comes at the end of the thousand years. No day.',
      for: [
        cite(
          'pp',
          'PP 541.2',
          EGW,
          'pointed forward to the great day of final ingathering, when the Lord of the harvest shall send forth His reapers',
        ),
      ],
      against: [],
      beside: [cite('pp', 'PP 541.2', EGW, 'At that time the wicked will all be destroyed.')],
    },
    {
      by: HASKELL,
      verdict: 'supported',
      summary:
        'The feast followed the day of atonement, whose antitype is the judgment, and so typifies an event after the close of the judgment: a short time after Christ leaves the sanctuary he comes to gather his people; “Quickly after the decree that closes the judgment Christ comes for his people” (CIS 242.3, 244). He also reads the camp of the saints as the booths. No day.',
      for: [
        cite(
          'cis',
          'CIS 242.3',
          HASKELL,
          'The Feast of Tabernacles followed the day of atonement, which meets its antitype in the judgment; hence must typify an event which comes after the close of the judgment.',
        ),
        cite(
          'cis',
          'CIS 242.3',
          HASKELL,
          'When Christ leaves the heavenly sanctuary, it will be but a short time until He comes to the earth to gather His people.',
        ),
        cite(
          'cis',
          'CIS 244',
          HASKELL,
          'Quickly after the decree that closes the judgment Christ comes for his people.',
        ),
      ],
      against: [],
      beside: [
        cite(
          'cis',
          'CIS 240.1',
          HASKELL,
          'The Feast of Tabernacles began five days after the day of atonement',
        ),
        cite(
          'cis',
          'CIS 239.1',
          HASKELL,
          'THE Feast of Tabernacles was the last feast in the yearly round of service, and typified the final consummation of the entire plan of redemption.',
        ),
      ],
    },
  ],
  depth: {
    line: 'No pioneer after 1844 sets the coming on a fifteenth day; Haskell makes the feast a type of the coming after the judgment, with no day.',
    paragraph:
      'In 1844 Snow set the coming on the tenth day and tabernacles at the marriage supper; Miller had redemption completed by the fifteenth. After 1844 the antitype was read as the harvest or ingathering (Smith, Ellen White), a work of the Spirit (Nichols), or the coming after the close of the judgment (Haskell). None reckons a day from it.',
    argument: [
      'Coming on the tenth day, tabernacles the marriage supper: Snow (TRMC page 4.3).',
      'Redemption completed by the fifteenth day, in 1844: Miller (HST October 16, 1844, page 88.17).',
      'Ingathering at his coming: Smith (ARSH August 12, 1858); final ingathering: Ellen White (PP 541.2).',
      'After the close of the judgment, quickly: Haskell (CIS 242.3, 244).',
      'A work of the Holy Ghost before the harvest: Nichols (ARSH September 2, 1851).',
    ],
  },
};

/** Can the day of Christ’s coming be reckoned beforehand, as an antitypical fifteenth day of the seventh month? */
export const dayReckoned: Question = {
  id: 'day-reckoned',
  question:
    'Can the day of Christ’s coming be reckoned beforehand, as an antitypical fifteenth day of the seventh month?',
  premise:
    'The owner: Jesus comes in the year of the plagues on the antitypical fifteenth day of the seventh month.',
  answer:
    'Only Snow and Miller, in 1844, reckoned the day of the coming from the seventh-month types, and the day passed. After 1844 none of these sources reckons it. Ellen White: time has not been a test since 1844 and will never again be; she was shown no other definite time to proclaim; the day and hour are declared by the voice of God at the deliverance, and she did not remember the hour after the vision. James White (1847) expected the day and hour to be made known by the voice of God to those who watch. Smith: no prophetic period reaches past 1844, and the time of Daniel 12:1 is made definite by an event, not by figures. Haskell: no man knows when Turkey will leave Europe.',
  scriptures: [
    {
      ref: 'Matthew 24:36',
      text: 'But of that day and hour knoweth no [man], no, not the angels of heaven, but my Father only.',
    },
    { ref: 'Revelation 10:6', text: 'that there should be time no longer' },
  ],
  findings: [
    {
      by: EGW,
      verdict: 'contradicted',
      summary:
        'Time has not been a test since 1844 and will never again be a test (PT November 1, 1850); the third angel’s message must not be hung on time (EW 75.1); she was shown that no other definite time is to be proclaimed (Lt 38, 1888). God’s voice declares the day and hour at the deliverance (GC88 640.2), and she did not remember the hour (Lt 38, 1888).',
      for: [],
      against: [
        cite(
          'present-truth',
          'PT November 1,  1850, par. 13',
          EGW,
          'The Lord showed me that Time had not been a test since 1844, and that time will never again be a test.',
        ),
        cite('ew', 'EW 75.1', EGW, 'but the third angel’s message is stronger than time can be.'),
        cite(
          'ltms-5',
          '5LtMs, Lt 38, 1888, par. 11',
          EGW,
          'I was shown that we should not have another definite time to proclaim to the people.',
        ),
      ],
      beside: [
        cite(
          'gc88',
          'GC88 640.2',
          EGW,
          'The voice of God is heard from Heaven, declaring the day and hour of Jesus’ coming, and delivering the everlasting covenant to his people.',
        ),
        cite(
          'ltms-5',
          '5LtMs, Lt 38, 1888, par. 9',
          EGW,
          'I have not the slightest knowledge as to the time spoken by the voice of God.',
        ),
        cite(
          'ltms-5',
          '5LtMs, Lt 38, 1888, par. 9',
          EGW,
          'I heard the hour proclaimed, but had no remembrance of that hour after I came out of vision.',
        ),
      ],
    },
    {
      by: JAMES_WHITE,
      verdict: 'not found',
      summary:
        '1847: the day and hour will be made known by the voice of God, to the true children of God who watch (AWLF 4.6-4.7). He reckons no day from types or periods.',
      for: [],
      against: [],
      beside: [
        cite(
          'awlf',
          'AWLF 4.6',
          JAMES_WHITE,
          'Will not the day and hour of Jesus’ appearing, be made known by the voice of the Eternal God?',
        ),
        cite(
          'awlf',
          'AWLF 4.7',
          JAMES_WHITE,
          'That the day and hour will be known by the true children of God, and no others',
        ),
      ],
      searched:
        'A Word to the “Little Flock” read through for the day and hour; his Review editorials of 1856 searched for the plagues and the day.',
    },
    {
      by: SMITH,
      verdict: 'not found',
      summary:
        'He reckons no day of the coming. The time of Daniel 12:1 is “not a time revealed in names or figures” but made definite by an event (DAR 293.2); no prophetic period extends beyond the message of Revelation 10, whose periods closed in 1844 (DAR 492.2).',
      for: [],
      against: [],
      beside: [
        cite(
          'dar',
          'DAR 293.2',
          SMITH,
          'not a time revealed in names or figures which specify any particular year or month or day',
        ),
        cite(
          'dar',
          'DAR 492.2',
          SMITH,
          'but no prophetic period should extend beyond this message; those that reach to the latest point would all close there.',
        ),
      ],
      searched:
        'Daniel and the Revelation searched for “day and hour”, “definite time” and “time no longer”; his editorial of August 12, 1858 on the feasts read.',
    },
    {
      by: HASKELL,
      verdict: 'not found',
      summary:
        'He names no day: “No man knows when Turkey will take its departure from Europe” (SDP 248.2); Christ comes “but a short time” after leaving the sanctuary (CIS 242.3).',
      for: [],
      against: [],
      beside: [
        cite(
          'sdp',
          'SDP 248.2',
          HASKELL,
          'No man knows when Turkey will take its departure from Europe, but when that move is made, earth’s history will be short.',
        ),
        cite(
          'cis',
          'CIS 242.3',
          HASKELL,
          'When Christ leaves the heavenly sanctuary, it will be but a short time until He comes to the earth to gather His people.',
        ),
      ],
      searched:
        'The Story of Daniel the Prophet, The Story of the Seer of Patmos and The Cross and Its Shadow searched for “day and hour”, “definite time” and the seventh month.',
    },
    {
      by: SNOW,
      verdict: 'supported',
      summary:
        'August 1844: “on that day Jesus will certainly come,” the tenth day of the seventh month (TRMC August 22, 1844, page 4.3). The day passed.',
      for: [
        cite(
          'trmc',
          'TRMC August 22,  1844, page 4.3',
          SNOW,
          'As this was on the tenth day of the 7th month, so on that day Jesus will certainly come',
        ),
      ],
      against: [],
      beside: [],
    },
    {
      by: MILLER,
      verdict: 'supported',
      summary:
        'October 1844: redemption completed by the fifteenth day of the seventh month; “This calculation, I believe in my soul will never fail” (HST October 16, 1844, page 88.17). The day passed.',
      for: [
        cite(
          'herald-1844-autumn',
          'HST October 16,  1844, page 88.17',
          MILLER,
          'just so true will redemption be completed by the fifteenth day of the seventh month, after the 2520 and the 2300 years are accomplished.',
        ),
        cite(
          'herald-1844-autumn',
          'HST October 16,  1844, page 88.17',
          MILLER,
          'This calculation, I believe in my soul will never fail.',
        ),
      ],
      against: [],
      beside: [],
    },
  ],
  depth: {
    line: 'After 1844 no pioneer here reckons the day; Ellen White says time will never again be a test, and God’s own voice declares the day.',
    paragraph:
      'The last reckoning of the day from the seventh month was Snow’s and Miller’s in 1844. Afterward Ellen White set time aside as a test, Smith held that every prophetic period closed in 1844, and the day and hour are left to the voice of God at the deliverance.',
    argument: [
      'Reckoned, in 1844 only: Snow (TRMC page 4.3), Miller (HST October 16, 1844, page 88.17).',
      'Against reckoning: Ellen White (PT November 1, 1850; EW 75.1; Lt 38, 1888).',
      'Known by the voice of God, not by reckoning: Ellen White (GC88 640.2), James White (AWLF 4.6).',
      'No prophetic period past 1844: Smith (DAR 492.2).',
    ],
  },
};

/** The owner's two understandings put as questions and answered from the sources alone: how long the plagues last, and the day of the coming. */
export const questions: ReadonlyArray<Question> = [plaguesLength, tabernaclesAntitype, dayReckoned];
