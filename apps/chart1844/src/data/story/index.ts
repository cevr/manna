import type { Quote, Scripture, StoryChapter, StoryLine } from '../../schema.ts';
import { cite, EGW, herald, LITCH, MILLER, review, SNOW, trmc } from '../cite.ts';

const SIGNS_1840 = 'Signs of the Times, August 1, 1840 (unsigned in the copy in hand)';
const REVIEW_1851 = 'The Review and Herald, "Thoughts on Revelation XIII and XIV" (unsigned)';

const kjv = (ref: string, text: string): Scripture => ({ ref, text });

const line =
  (kind: StoryLine['kind']) =>
  (
    text: string,
    quotes: ReadonlyArray<Quote>,
    scriptures: ReadonlyArray<Scripture> = [],
  ): StoryLine => ({
    kind,
    text,
    quotes,
    scriptures,
  });

/** What happened, or what a symbol or time stands for. */
const what = line('what');

/** Why God gave it, in the controversy between Christ and Satan, as a source says it. */
const why = line('why');

const bc = (year: number) => ({ year, era: 'BC' as const });
const ad = (year: number) => ({ year, era: 'AD' as const });

const pp = (ref: string, text: string) => cite('pp', `PP ${ref}`, EGW, text);
const gc = (ref: string, text: string) => cite('gc88', `GC88 ${ref}`, EGW, text);
const ltsgj = (ref: string, text: string) => cite('ltsgj', `LTSGJ ${ref}`, MILLER, text);
const esh = (ref: string, text: string) => cite('esh', `ESH ${ref}`, MILLER, text);

const warInHeaven: StoryChapter = {
  id: 'war-in-heaven',
  title: 'Before the earth: war in heaven',
  lights: [],
  lines: [
    what(
      'Before the earth was made, there was peace in heaven. Lucifer was the highest of the angels, next to Christ.',
      [
        pp(
          '35.1',
          'Sin originated with him who, next to Christ, had been most honored of God and was highest in power and glory among the inhabitants of heaven.',
        ),
      ],
    ),
    what(
      'He grew proud. He wanted to be like God, and he said that God was not fair to give laws to the angels.',
      [pp('42.1', 'claiming that God was not just in imposing laws upon the angels')],
      [kjv('Isaiah 14:14', 'I will be like the most High.')],
    ),
    what(
      'Many angels took his side. There was war in heaven, and he was cast out with his angels.',
      [],
      [
        kjv('Revelation 12:7', 'And there was war in heaven'),
        kjv(
          'Revelation 12:9',
          'he was cast out into the earth, and his angels were cast out with him.',
        ),
      ],
    ),
  ],
};

const timeToShow: StoryChapter = {
  id: 'time-to-show',
  title: 'Before the earth: why God gave time',
  lights: [],
  lines: [
    why(
      'God did not wipe Satan out at once. If He had, some would have served God out of fear, not love.',
      [
        pp(
          '42.3',
          'Had he been immediately blotted out of existence, some would have served God from fear rather than from love.',
        ),
      ],
    ),
    why('So God gave him time to show what he really was, until all could see him as he is.', [
      pp('42.1', 'He must have time to manifest himself by his wicked works.'),
      pp('42.2', 'The whole universe must see the deceiver unmasked.'),
    ]),
    why('In the end all will see that God is just and kind, and that His law can not change.', [
      pp(
        '42.3',
        'that the justice and mercy of God and the immutability of His law might be forever placed beyond all question',
      ),
    ]),
  ],
};

const creation: StoryChapter = {
  id: 'creation',
  title: 'Creation, and the six thousand years',
  at: { start: bc(4157) },
  lights: ['6000-miller', '6000-snow'],
  lines: [
    what(
      'God made the heavens and the earth in six days, and He rested on the seventh day.',
      [],
      [
        kjv('Genesis 1:1', 'In the beginning God created the heaven and the earth.'),
        kjv('Genesis 2:2', 'he rested on the seventh day from all his work which he had made.'),
      ],
    ),
    what(
      'Miller added up the years the Bible gives. He found 4157 years from creation to the birth of Christ. Add 1843, and you have 6000 years. Snow counted whole years from an autumn, so they end in the autumn of 1844.',
      [
        ltsgj('25.1', '4157 years after the creation or fall of man'),
        ltsgj(
          '25.1',
          'Then, by adding 1843, we have our 6000 years up to the commencing of the day of rest',
        ),
        cite(
          'herald-1844-spring',
          herald('April 3,  1844', '69.1'),
          SNOW,
          'these years will be complete in the autumn of 1844.',
        ),
      ],
    ),
    why(
      "Miller saw the week as a picture. Six days of work stand for 6000 years, the time to save God's people. The day of rest stands for the rest to come.",
      [
        ltsgj('25.1', 'in which the work of redemption must be completed'),
        ltsgj('25.1', 'or the great sabbath, of which our seventh day is but a shadow'),
      ],
      [kjv('2 Peter 3:8', 'one day [is] with the Lord as a thousand years')],
    ),
  ],
};

const fallAndPromise: StoryChapter = {
  id: 'fall-and-promise',
  title: 'The fall of man, and the promise',
  at: { start: bc(4157) },
  lights: [],
  lines: [
    what(
      'Cast out of heaven, Satan came to the earth. He led Adam and Eve to sin, and so the earth came under his power.',
      [
        pp(
          '52.1',
          'Satan\u2019s enmity against God found a new field in plotting the ruin of the human race',
        ),
        pp('67.1', 'Not only man but the earth had by sin come under the power of the wicked one'),
      ],
    ),
    why(
      "But God gave a promise at once. A Son of the woman would crush the serpent's head. This gave hope to all who came after.",
      [
        pp(
          '370.2',
          'there was given a divine promise that the seed of the woman should bruise the serpent\u2019s head',
        ),
        pp('370.2', 'Thus the patriarchs received the hope of salvation.'),
      ],
      [kjv('Genesis 3:15', 'it shall bruise thy head, and thou shalt bruise his heel.')],
    ),
    why('Christ would win back all that Adam lost.', [
      pp('67.1', 'All that was lost by the first Adam will be restored by the second.'),
    ]),
  ],
};

const sevenTimes: StoryChapter = {
  id: 'seven-times',
  title: 'The seven times: 2520 years',
  at: { start: bc(677), end: ad(1844) },
  lights: ['2520-miller', '2520-snow', '2520-edson', 'seven-times'],
  lines: [
    what(
      'God warned Israel that if they turned from Him, He would punish them seven times.',
      [],
      [kjv('Leviticus 26:18', 'then I will punish you seven times more for your sins.')],
    ),
    what(
      'A time is a year of 360 days, and each day stands for a year. So seven times are 2520 years.',
      [ltsgj('16.1', 'Seven prophetic years would be seven times 360, equal to 2520 years.')],
    ),
    what(
      "Miller began them in 677 BC, when Judah's king was taken to Babylon. Snow counted whole years, to the autumn of 1844.",
      [
        ltsgj('18.1', 'Then, too, Manasseh king of Judah was carried a captive into Babylon'),
        cite(
          'trmc',
          trmc('2.1'),
          SNOW,
          'From that time 2520 years reach to the autumn of A. D. 1844.',
        ),
      ],
    ),
    why("Miller saw them as the years God's people would serve. At the end they would go free.", [
      ltsgj(
        '16.1',
        'it must begin with the servitude and bondage of the visible people of God; for at the end of seven years they must go free',
      ),
    ]),
    what('Later, Hiram Edson began them in 723 BC and ended them in 1798.', [
      cite(
        'review-1856-vol7',
        review('January 10,  1856', '114.1'),
        'Hiram Edson',
        'The year 723 B. C. is the true beginning, and 1798 is the true terminus of the 2520 years captivity of the people of God.',
      ),
    ]),
  ],
};

const jubilee: StoryChapter = {
  id: 'great-jubilee',
  title: 'The great jubilee: 2450 years',
  at: { start: bc(607), end: ad(1844) },
  lights: ['jubilee-miller', 'jubilee-1844'],
  lines: [
    what(
      'Every fiftieth year in Israel was a jubilee. Slaves went free, and each man went back to his land.',
      [],
      [
        kjv(
          'Leviticus 25:10',
          'proclaim liberty throughout [all] the land unto all the inhabitants thereof',
        ),
        kjv('Leviticus 25:10', 'ye shall return every man unto his possession'),
      ],
    ),
    what(
      'Miller counted 49 jubilees, 2450 years, from the captivity in 607 BC. That reaches 1843, or 1844 counted in whole years.',
      [
        ltsgj(
          '28.7',
          'This will take no less than forty-nine times fifty years, which is 2450 years, to bring us to the great Jubilee',
        ),
        ltsgj(
          '30.1',
          'which 607 years taken from 2450 years, will leave 1843 after the birth of Christ.',
        ),
        cite(
          'herald-1844-autumn',
          herald('October 2,  1844', '69.18'),
          'C. S., Advent Herald',
          'the whole round of Jubilees, commencing at the beginning of the 70 years captivity, 607, and extending to the present year',
        ),
      ],
    ),
    why('He saw the great jubilee as the day God sets His people free and gives them the earth.', [
      ltsgj('30.1', 'It brings liberty to the captives'),
      ltsgj(
        '30.1',
        'and will give the possession of the earth to the saints, with Christ for their king',
      ),
    ]),
  ],
};

const kingdoms: StoryChapter = {
  id: 'kingdoms',
  title: 'The kingdoms of the image',
  at: { start: bc(607) },
  lights: [
    'image-babylon',
    'image-media-persia',
    'image-grecia',
    'image-rome',
    'ten-kingdoms',
    'stone-kingdom',
  ],
  lines: [
    what(
      'The king of Babylon dreamed of a great image. Its head was gold. Below came silver, brass and iron, and feet of iron and clay.',
      [],
      [
        kjv('Daniel 2:38', 'Thou [art] this head of gold.'),
        kjv('Daniel 2:41', "part of potters' clay, and part of iron, the kingdom shall be divided"),
      ],
    ),
    what(
      'Each metal is a kingdom, one after another, from Babylon on. The last was split into ten kingdoms.',
      [
        cite(
          'tsam',
          'TSAM 84.6',
          'Apollos Hale',
          'Before A. D. 483 the following ten kingdoms had risen in western Rome.',
        ),
      ],
      [kjv('Daniel 2:38', 'Thou [art] this head of gold.')],
    ),
    what(
      'Then a stone breaks them all. It is the kingdom of God, which will never end.',
      [],
      [kjv('Daniel 2:44', 'the God of heaven set up a kingdom, which shall never be destroyed')],
    ),
    why(
      'God gave the dream to show what would come in the last days.',
      [],
      [
        kjv(
          'Daniel 2:28',
          'there is a God in heaven that revealeth secrets, and maketh known to the king Nebuchadnezzar what shall be in the latter days',
        ),
      ],
    ),
  ],
};

const beasts: StoryChapter = {
  id: 'beasts',
  title: 'The beasts of Daniel',
  at: { start: bc(538) },
  lights: ['beast-lion', 'beast-bear', 'beast-leopard', 'beast-fourth', 'ram', 'goat'],
  lines: [
    what(
      'Daniel later saw the same kingdoms as wild beasts: a lion, a bear, a leopard, and a fourth beast with ten horns.',
      [
        gc(
          '439.3',
          'The great kingdoms that have ruled the world were presented to the prophet Daniel as beasts of prey',
        ),
      ],
      [kjv('Daniel 7:17', 'These great beasts, which are four, [are] four kings')],
    ),
    what('The winds on the sea stand for the wars by which these kingdoms rose.', [
      gc(
        '439.3',
        'The four winds of heaven striving upon the great sea, represent the terrible scenes of conquest and revolution by which kingdoms have attained to power.',
      ),
    ]),
    what(
      'In a second vision a ram stood for Media and Persia, and a goat for Greece.',
      [],
      [
        kjv(
          'Daniel 8:20',
          'The ram which thou sawest having [two] horns [are] the kings of Media and Persia.',
        ),
        kjv('Daniel 8:21', 'And the rough goat [is] the king of Grecia'),
      ],
    ),
    what(
      "But the vision ends with the kingdom given to God's people for ever.",
      [],
      [kjv('Daniel 7:27', 'shall be given to the people of the saints of the most High')],
    ),
  ],
};

const decree: StoryChapter = {
  id: 'decree-457',
  title: 'One decree, two times: the 2300 days and the seventy weeks',
  at: { start: bc(457) },
  lights: [
    '2300-miller',
    '2300-snow',
    'twenty-three-hundred',
    'seventy-weeks',
    'explanation-of-time',
  ],
  lines: [
    what(
      'Daniel saw a vision of 2300 days, and then the sanctuary would be cleansed. In prophecy a day stands for a year.',
      [],
      [
        kjv(
          'Daniel 8:14',
          'Unto two thousand and three hundred days; then shall the sanctuary be cleansed.',
        ),
        kjv('Ezekiel 4:6', 'I have appointed thee each day for a year.'),
      ],
    ),
    what(
      'An angel told him that seventy weeks, 490 years, were cut off for his people. So both begin together.',
      [
        gc(
          '326.1',
          'the seventy weeks must therefore be a part of the 2300 days, and the two periods must begin together.',
        ),
      ],
    ),
    what(
      'They begin with the decree to build Jerusalem, in the autumn of 457 BC. Miller took 457 from 2300 and got 1843. Snow counted whole years, to the autumn of 1844.',
      [
        gc('327.1', 'The decree of Artaxerxes went into effect in the autumn of B. C. 457.'),
        esh('31.1', '2300 years from 457 years before Christ, Daniel\u2019s vision will end.'),
        cite(
          'trmc',
          trmc('2.2'),
          SNOW,
          'from that point 2300 years reach to the autumn of A. D. 1844.',
        ),
      ],
    ),
    why('The seventy weeks are the key. They came true, and so fix where the 2300 start.', [
      gc(
        '328.2',
        'From this data there is no difficulty in finding the termination of the 2300 days.',
      ),
    ]),
  ],
};

const rome: StoryChapter = {
  id: 'rome',
  title: 'Rome, and the dragon behind it',
  at: { start: bc(158) },
  lights: ['rome-666', 'hosea-two-days', 'league-158', 'little-horn-rome', 'dragon'],
  lines: [
    what(
      "In 158 BC the Jews made a league with Rome. From then on, Rome, the fourth kingdom, ruled over God's people.",
      [
        esh(
          '39.2',
          'when the fourth kingdom became connected by league with the Jews, or people of God, in the year B. C. 158',
        ),
      ],
    ),
    what(
      'Miller counted 666 years of pagan Rome, from 158 BC to AD 508.',
      [
        esh(
          '31.1',
          'the first began 158 years B. C. and lasted 666 years to the end of the pagan daily sacrifice abomination, which was 508 A. D.',
        ),
      ],
      [kjv('Revelation 13:18', 'his number [is] Six hundred threescore [and] six.')],
    ),
    what(
      "Hosea spoke of two days and then a third. A day with the Lord is as a thousand years. So Miller saw two thousand years of Rome hurting God's people, and then a thousand years with Christ.",
      [
        esh(
          '39.2',
          'would be wounded, smitten and persecuted by the Roman, or fourth kingdom, with his great iron teeth, two thousand years',
        ),
        esh('39.2', 'and the third thousand, would be the reign of Christ with his people'),
      ],
      [kjv('Hosea 6:2', 'After two days will he revive us: in the third day he will raise us up')],
    ),
    what('Behind Rome stood Satan. The dragon is Satan first, and pagan Rome second.', [
      gc(
        '438.2',
        'Thus while the dragon, primarily, represents Satan, it is, in a secondary sense, a symbol of pagan Rome.',
      ),
    ]),
  ],
};

const messiah: StoryChapter = {
  id: 'messiah',
  title: 'The Messiah, right on time',
  at: { start: ad(27), end: ad(34) },
  lights: [
    '69-weeks-snow',
    '70-weeks-miller',
    '70-weeks-snow',
    'seventy-weeks',
    'prince-of-princes',
  ],
  lines: [
    what(
      'Sixty-nine weeks, 483 years, from 457 BC reach the autumn of AD 27. That year Jesus was baptized and anointed.',
      [
        gc('327.1', 'From this date, 483 years extend to the autumn of A. D. 27.'),
        gc(
          '327.1',
          'In the autumn of A. D. 27, Christ was baptized by John, and received the anointing of the Spirit.',
        ),
      ],
    ),
    what(
      'In the middle of the last week, in the spring of AD 31, He died on the cross. The weeks ended in AD 34, and the gospel went to the world.',
      [
        cite('trmc', trmc('2.3'), SNOW, 'the Passover occurred on that day in A. D. 31.'),
        gc(
          '328.1',
          'Then the message of salvation, no longer restricted to the chosen people, was given to the world.',
        ),
      ],
      [
        kjv(
          'Daniel 9:27',
          'in the midst of the week he shall cause the sacrifice and the oblation to cease',
        ),
      ],
    ),
    why(
      'He died to make an end of sin and to bring in what is right for ever.',
      [],
      [
        kjv(
          'Daniel 9:24',
          'to make an end of sins, and to make reconciliation for iniquity, and to bring in everlasting righteousness',
        ),
      ],
    ),
    why(
      "At the cross all could see that Satan's charges against God were lies. God gave the most that love can give.",
      [
        gc(
          '502.3',
          'Satan\u2019s lying charges against the divine character and government appeared in their true light.',
        ),
        gc(
          '502.3',
          'the Ruler of the universe had made the greatest sacrifice which love could make',
        ),
      ],
    ),
  ],
};

const churchAges: StoryChapter = {
  id: 'church-ages',
  title: 'The seven churches and the seven seals',
  at: { start: ad(34) },
  lights: ['seven-churches', 'seven-seals'],
  lines: [
    what(
      'Revelation speaks to seven churches. Litch held that the letters were for all people in all times.',
      [cite('psc', 'PSC 122.2', LITCH, 'It was a matter which concerned all people in all time.')],
      [kjv('Revelation 1:20', 'the seven candlesticks which thou sawest are the seven churches.')],
    ),
    what(
      'Then a book is opened, seal by seal. Miller taught that the seals show what would happen to the end of time.',
      [
        cite(
          'signs-1843',
          herald('March 22,  1843', '20.40'),
          MILLER,
          'The Seven Seals, as representing Events to the End of Time',
        ),
      ],
      [kjv('Revelation 6:2', 'and he went forth conquering, and to conquer.')],
    ),
    why(
      'God gave the Revelation to show His servants what must come to pass.',
      [],
      [kjv('Revelation 1:1', 'to shew unto his servants things which must shortly come to pass')],
    ),
  ],
};

const daily: StoryChapter = {
  id: 'daily-508',
  title: 'The daily taken away: 1290 and 1335 days',
  at: { start: ad(508) },
  lights: ['the-daily', '1290-miller', '1335-miller', '1290-snow', '1335-snow', 'daniel-twelve'],
  lines: [
    what(
      'Daniel was told of 1290 days and 1335 days, counted from the time the daily is taken away.',
      [],
      [kjv('Daniel 12:11', 'a thousand two hundred and ninety days.')],
    ),
    what(
      'Miller began both in AD 508, when pagan Rome came to an end. The 1290 reach 1798. The 1335 reach 1843. Snow began them a year later, so the 1335 end with the 2300 in the fall of 1844.',
      [
        esh('31.1', 'also the 1290 beginning A. D. 508, and ending A. D. 1798.'),
        esh(
          '31.1',
          'The last number given in Daniel (viz.) 1335 carries us down to the resurrection and will end A. D. 1843.',
        ),
        cite(
          'herald-1844-spring',
          herald('April 3,  1844', '69.4'),
          SNOW,
          'the latter ending with the 2300 in 1844.',
        ),
      ],
    ),
    why(
      'Miller saw the last 45 years as a time for the gospel to spread. And God gave a blessing to those who wait to the end.',
      [esh('31.1', 'The remaining 45 years are for the spread of the gospel')],
      [
        kjv(
          'Daniel 12:12',
          'Blessed [is] he that waiteth, and cometh to the thousand three hundred and five and thirty days.',
        ),
      ],
    ),
  ],
};

const papacy: StoryChapter = {
  id: 'papacy-538',
  title: 'The 1260 years of the papacy',
  at: { start: ad(538), end: ad(1798) },
  lights: ['1260', 'little-horn-papal', 'sea-beast', 'harlot'],
  lines: [
    what(
      'A little horn would speak against God and wear out His saints for a time, times and half a time. Revelation shows the same power as a beast for 42 months.',
      [],
      [
        kjv('Daniel 7:25', 'shall wear out the saints of the most High'),
        kjv('Revelation 13:5', 'and power was given unto him to continue forty [and] two months.'),
      ],
    ),
    what(
      'That is 1260 years. They ran from AD 538 to 1798, when a French army took the pope captive.',
      [
        gc(
          '266.2',
          'The 1260 years of papal supremacy began with the establishment of the papacy in A. D. 538, and would therefore terminate in 1798.',
        ),
        gc('266.2', 'At that time a French army entered Rome, and made the pope a prisoner'),
      ],
    ),
    what('Those who would not bow were put in prison or killed.', [
      gc(
        '54.2',
        'or to wear away their lives in dungeons or suffer death by the rack, the fagot, or the headsman\u2019s ax.',
      ),
    ]),
    why(
      'But God kept His church. She fled into the wilderness, to a place He made ready.',
      [],
      [
        kjv(
          'Revelation 12:6',
          'And the woman fled into the wilderness, where she hath a place prepared of God, that they should feed her there',
        ),
      ],
    ),
  ],
};

const fifthTrumpet: StoryChapter = {
  id: 'trumpets-1299',
  title: 'The trumpets and woes: the fifth trumpet',
  at: { start: ad(1299), end: ad(1449) },
  lights: ['fifth-trumpet', 'trumpet-5', 'woe-1', 'woe-angel'],
  lines: [
    what(
      'Revelation tells of seven trumpets. An angel warns that the last three are woes.',
      [],
      [kjv('Revelation 8:13', 'Woe, woe, woe, to the inhabiters of the earth')],
    ),
    what(
      'Under the fifth, locusts hurt men for five months, which is 150 years. The Turks first struck the Greeks on July 27, 1299, so the five months ended in 1449.',
      [
        cite(
          'signs-1840',
          herald('August 1,  1840', '70.6'),
          SIGNS_1840,
          'Ottoman first entered the territory of Nicomedia, and commenced his attack on the Greeks on July 27th, 1299.',
        ),
        cite('psc', 'PSC 157.1', LITCH, 'that the five months ended 1449'),
      ],
      [kjv('Revelation 9:5', 'they should be tormented five months')],
    ),
  ],
};

const sixthTrumpet: StoryChapter = {
  id: 'trumpet-1449',
  title: 'The sixth trumpet, and a day foretold',
  at: { start: ad(1449), end: ad(1840) },
  lights: ['sixth-trumpet', 'trumpet-6', 'woe-2'],
  lines: [
    what(
      'The sixth trumpet lasts an hour, a day, a month and a year. That is 391 years and 15 days.',
      [cite('apec', 'APEC 116.4', LITCH, 'the whole amounting to 391 years and 15 days.')],
      [kjv('Revelation 9:15', 'prepared for an hour, and a day, and a month, and a year')],
    ),
    what(
      'Two years ahead, Josiah Litch wrote that it would end on August 11, 1840. On that day Turkey put itself under the powers of Europe.',
      [
        gc(
          '334.4',
          'Two years before, Josiah Litch, one of the leading ministers preaching the second advent, published an exposition of Revelation 9',
        ),
        gc(
          '334.4',
          'the Turkish government would surrender its independence on the eleventh day of August, 1840.',
        ),
        gc('334.5', 'The event exactly fulfilled the prediction.'),
      ],
    ),
    why(
      'It was a sign. Many saw that Miller read the times the right way, and the warning spread fast.',
      [
        gc(
          '334.5',
          'multitudes were convinced of the correctness of the principles of prophetic interpretation adopted by Miller and his associates',
        ),
      ],
    ),
  ],
};

const timeOfTheEnd: StoryChapter = {
  id: 'time-of-the-end',
  title: '1798: the time of the end',
  at: { start: ad(1798) },
  lights: ['1260', '1290-miller', 'two-horned-beast', 'image-of-papacy'],
  lines: [
    what(
      'In 1798 the 1260 years ended. Daniel had been told to seal his book until the time of the end.',
      [],
      [kjv('Daniel 12:4', 'shut up the words, and seal the book, [even] to the time of the end')],
    ),
    why(
      'Now the book was opened, so people could know the times and give the warning of the judgment.',
      [
        gc(
          '356.2',
          'But since 1798 the book of Daniel has been unsealed, knowledge of the prophecies has increased',
        ),
      ],
    ),
    what(
      'Then a new power comes up: a beast with two horns like a lamb. Ellen White saw it as the United States. In time it would make an image to the beast.',
      [
        gc(
          '441.1',
          'The lamb-like horns indicate youth, innocence, and gentleness, fitly representing the character of the United States',
        ),
        cite(
          'review-1850',
          review('May 19,  1851', '84.7'),
          REVIEW_1851,
          'An image to the beast that received the deadly wound must be made.',
        ),
      ],
      [
        kjv('Revelation 13:11', 'and he had two horns like a lamb'),
        kjv('Revelation 13:14', 'that they should make an image to the beast'),
      ],
    ),
  ],
};

const firstAngel: StoryChapter = {
  id: 'first-angel',
  title: 'The hour of his judgment is come',
  at: { start: ad(1840), end: ad(1844) },
  lights: ['first-angel', 'second-angel', 'chart-1843-title'],
  lines: [
    what(
      'An angel flies with a loud cry: the hour of his judgment is come. William Miller and those with him gave this warning in America.',
      [
        gc(
          '368.1',
          'To William Miller and his co-laborers it was given to preach the warning in America.',
        ),
      ],
      [
        kjv(
          'Revelation 14:7',
          'Fear God, and give glory to him; for the hour of his judgment is come',
        ),
      ],
    ),
    what('In 1842 Charles Fitch made a chart of the visions of Daniel and the Revelation.', [
      gc(
        '392.1',
        'had suggested to Charles Fitch the preparation of a prophetic chart to illustrate the visions of Daniel and the Revelation.',
      ),
    ]),
    why(
      "God's word said to write the vision plain on tables, so that anyone who reads it may run with it.",
      [
        gc(
          '392.1',
          'The publication of this chart was regarded as a fulfillment of the command given by Habakkuk.',
        ),
      ],
      [
        kjv(
          'Habakkuk 2:2',
          'Write the vision, and make [it] plain upon tables, that he may run that readeth it.',
        ),
      ],
    ),
    what(
      'A second angel follows: Babylon is fallen.',
      [],
      [kjv('Revelation 14:8', 'Babylon is fallen, is fallen')],
    ),
  ],
};

const seventhMonth: StoryChapter = {
  id: 'seventh-month-1844',
  title: '1844: the tenth day of the seventh month',
  at: { start: ad(1844) },
  lights: [
    'snow-moves',
    '2300-snow',
    '6000-snow',
    '2520-snow',
    'jubilee-1844',
    '1335-snow',
    'most-holy',
    'holy-place',
  ],
  lines: [
    what(
      'Snow showed that the times, counted as whole years, end in the autumn of 1844, on the day of atonement. That year it fell on October 22.',
      [
        cite(
          'trmc',
          trmc('2.2'),
          SNOW,
          'from that point 2300 years reach to the autumn of A. D. 1844.',
        ),
        cite(
          'mwm',
          'MWM 269.4',
          'Sylvester Bliss',
          'which, on that year, following the reckoning of the Caraite Jews, fell on the 22nd day of October.',
        ),
      ],
      [
        kjv(
          'Leviticus 23:27',
          'on the tenth [day] of this seventh month [there shall be] a day of atonement',
        ),
      ],
    ),
    what('They looked for Jesus to come that day. He did not come, and their hearts were broken.', [
      gc(
        '374.1',
        'Those who with sincere faith and love had looked for their Saviour, experienced a bitter disappointment.',
      ),
    ]),
    what(
      'Later they saw what began that day. Christ went into the most holy place in heaven, to finish His work as priest before He comes.',
      [
        gc(
          '422.1',
          'Christ then entered the most holy place of the heavenly sanctuary, to perform the closing work of atonement, preparatory to his coming.',
        ),
      ],
    ),
    why(
      'God let them face a set time to test their hearts, to show if they loved this world or Christ.',
      [
        gc(
          '353.1',
          'in his providence the people were brought to the test of a definite time, in order to reveal to them what was in their hearts.',
        ),
        gc(
          '353.1',
          'They were to be led to see whether their affections were set upon this world or upon Christ and Heaven.',
        ),
      ],
    ),
  ],
};

const timeNoLonger: StoryChapter = {
  id: 'time-no-longer',
  title: 'After 1844: time no longer',
  at: { start: ad(1844) },
  lights: [
    'after-1844',
    'chart-1850-title',
    'third-angel',
    'trumpet-7',
    'woe-3',
    'harvest',
    'investigative-judgment',
    'second-advent',
    'earth-made-new',
  ],
  lines: [
    what(
      'Every time line ends by 1844, and none runs past it. An angel swore that there should be time no longer.',
      [
        cite(
          'review-1856-vol7',
          review('January 10,  1856', '113.16'),
          'Hiram Edson',
          'hence I believe that all of the prophetic periods were then ended, and none of them can be extended beyond that point.',
        ),
        cite(
          'lifin',
          'LIFIN 210.2',
          'James White',
          'The oath of the angel, therefore, must refer to prophetic time.',
        ),
      ],
      [kjv('Revelation 10:6', 'that there should be time no longer')],
    ),
    what(
      'Ellen White was shown that time would never be a test again. So no date is set after 1844.',
      [
        cite(
          'review-egw',
          'RH July 21,  1851, par. 1',
          EGW,
          'for time never will be a test again.',
        ),
      ],
    ),
    what(
      'What comes next is told in order, not by year. First the judgment in heaven; when it closes, Christ will come.',
      [gc('485.2', 'When the investigative Judgment closes, Christ will come')],
    ),
    why(
      "The judgment shows who is ready for the kingdom of God. Then Christ will end the 6000 years of Satan's work and set the prisoners free.",
      [
        gc(
          '428.1',
          'This work of examination of character, of determining who are prepared for the kingdom of God, is that of the investigative Judgment',
        ),
        gc('659.3', 'but Christ has broken his bonds, and set the prisoners free.'),
      ],
    ),
  ],
};

/** The story the page tells from oldest to youngest: before the earth, then each time from where it begins, to 1844 and the events to come. */
export const story: ReadonlyArray<StoryChapter> = [
  warInHeaven,
  timeToShow,
  creation,
  fallAndPromise,
  sevenTimes,
  jubilee,
  kingdoms,
  beasts,
  decree,
  rome,
  messiah,
  churchAges,
  daily,
  papacy,
  fifthTrumpet,
  sixthTrumpet,
  timeOfTheEnd,
  firstAngel,
  seventhMonth,
  timeNoLonger,
];
