import type { HistoryRecord } from './schema.ts';

/** The records of history from the barbarian kingdoms to the eve of the Reformation: the papacy, the Saracens and the Turks. */
export const middleAges: ReadonlyArray<HistoryRecord> = [
  {
    id: 'clovis',
    name: 'Clovis',
    kind: 'reign',
    when: {
      from: {
        year: 481,
        era: 'AD',
      },
      to: {
        year: 511,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 255.3',
          by: 'Uriah Smith',
          text: 'Up to the time of the conversion of Clovis, king of France, A. D. 496, the French and other 256 nations of Western Rome',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        dated: {
          words: 'A. D. 496',
          year: {
            year: 496,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'Clovis, king of the Salian Franks from 481, defeated the last Roman ruler in northern Gaul at Soissons in 486 and the Alemanni about 496. Unlike other Germanic kings he accepted Catholic, not Arian, baptism at Reims, most likely around 496 to 508, winning the bishops of Gaul to his side. In 507 he defeated the Visigoths at Vouillé and took most of southern Gaul. He made Paris his capital and died in 511; the kings of France later bore the title Most Christian King.',
    references: [
      {
        title: 'Clovis I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Clovis_I',
        read: '2026-12-21',
        note: 'Backs the context of Clovis, 481 AD–511 AD.',
      },
      {
        title: 'Clovis I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Clovis-I',
        read: '2026-12-21',
        note: 'Backs the context of Clovis, 481 AD–511 AD.',
      },
    ],
    differs: [],
    landmark: 'clovis-496',
  },
  {
    id: 'basilius-483',
    name: 'Basilius at the papal election of 483',
    kind: 'decree',
    when: {
      from: {
        year: 483,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 131.4',
          by: 'Uriah Smith',
          text: 'When, on the death of Pope Simplicius, A. D. 483, the clergy and people had assembled for the election of a new pope, suddenly',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: 'A. D. 483',
          year: {
            year: 483,
            era: 'AD',
          },
        },
      },
    ],
    context:
      "When Pope Simplicius died in 483, Odoacer's praetorian prefect Basilius came to the assembly gathered to choose his successor. He produced a decree said to have been made at Simplicius's request, that no pope be chosen without the king's consent and forbidding the alienation of church lands. Felix III was elected, and a Roman synod under Pope Symmachus in 502 annulled Basilius's decree as a layman's act.",
    references: [
      {
        title: 'Pope Simplicius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Simplicius',
        read: '2026-12-21',
        note: 'Backs the context of Basilius at the papal election of 483, 483 AD.',
      },
      {
        title: 'Pope Felix III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Felix_III',
        read: '2026-12-21',
        note: 'Backs the context of Basilius at the papal election of 483, 483 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'anastasius-trisagion',
    name: 'Anastasius and the Trisagion riots',
    kind: 'other',
    when: {
      from: {
        year: 491,
        era: 'AD',
      },
      to: {
        year: 518,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 256.3',
          by: 'Uriah Smith',
          text: 'He received adulation as the successor of St. Peter, and struck the key-note of papal assumption by presuming to excommunicate the emperor Anastasius.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 37.3',
          by: 'James White',
          text: 'war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword in one hand and the Koran in the',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 168.4',
          by: 'Josiah Litch',
          text: 'war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword in one hand, and the koran in the',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 283.4',
          by: 'Alexander Keith',
          text: 'war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the SWORD in one hand, and the KORAN in the',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Anastasius I, eastern emperor from 491 to 518, was an able financier but favored the Monophysites, who held that Christ had one nature. In 512 his order to add to the hymn called the Trisagion the words "who was crucified for us" set off riots in Constantinople, and the aged emperor appeared without his crown in the circus offering to abdicate. The general Vitalian rebelled in the name of the Catholic faith with an army of Huns and Bulgars and three times threatened the city.',
    references: [
      {
        title: 'Anastasius I Dicorus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Anastasius_I_Dicorus',
        read: '2026-12-21',
        note: 'Backs the context of Anastasius and the Trisagion riots, 491 AD–518 AD.',
      },
      {
        title: 'Vitalian (general)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vitalian_(general)',
        read: '2026-12-21',
        note: 'Backs the context of Anastasius and the Trisagion riots, 491 AD–518 AD.',
      },
      {
        title: 'Trisagion',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Trisagion',
        read: '2026-12-21',
        note: 'Backs the context of Anastasius and the Trisagion riots, 491 AD–518 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'theodoric',
    name: 'Theodoric the Great',
    kind: 'reign',
    when: {
      from: {
        year: 493,
        era: 'AD',
      },
      to: {
        year: 526,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 130.2',
          by: 'Uriah Smith',
          text: 'Theodoric, the great king of Italy, and hero of the ‘Nibelungen Lied,’ was an Arian.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 464.2',
          by: 'Uriah Smith',
          text: '“A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by right of conquest.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 27.1',
          by: 'James White',
          text: '“A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 158.1',
          by: 'Josiah Litch',
          text: '“A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 264.4',
          by: 'Alexander Keith',
          text: 'A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest. “ The',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Theodoric, king of the Ostrogoths, grew up as a hostage at Constantinople. Sent by the emperor Zeno, he invaded Italy in 489 and after a long siege of Ravenna killed Odoacer in 493. As king he kept the Roman administration and senate, with Romans such as Cassiodorus and Boethius serving him, and allowed the Catholics freedom though he was an Arian. He appears in German legend as Dietrich of Bern. His kingdom was destroyed by Justinian's wars after his death in 526.",
    references: [
      {
        title: 'Theodoric the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Theodoric_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Theodoric the Great, 493 AD–526 AD.',
      },
      {
        title: 'Theodoric king of the Ostrogoths',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Theodoric-king-of-the-Ostrogoths',
        read: '2026-12-21',
        note: 'Backs the context of Theodoric the Great, 493 AD–526 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'symmachus-pope',
    name: 'Pope Symmachus',
    kind: 'reign',
    when: {
      from: {
        year: 498,
        era: 'AD',
      },
      to: {
        year: 514,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 136.3',
          by: 'Uriah Smith',
          text: 'So St. Jerome quotes from Symmachus.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Jerome',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 207.2',
          by: 'Uriah Smith',
          text: 'Vatican copy of the Septuagint, which reads 2400, followed by Symmachus; and some copies noticed by Jerome, 2200, both evidently literal errors in excess',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
        cites: 'Hales',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 256.3',
          by: 'Uriah Smith',
          text: 'In 498, Symmachus ascended the pontifical throne as a recent convert from paganism.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
    ],
    context:
      'Symmachus was elected pope in 498 at the same time as his rival Laurentius, and the riots between their factions in Rome lasted years, with Theodoric the Ostrogoth called on to judge. A synod of 502 declared that no one could judge the pope. His supporters forged documents in his defense, the Symmachian forgeries, to support that claim.',
    references: [
      {
        title: 'Pope Symmachus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Symmachus',
        read: '2026-12-21',
        note: 'Backs the context of Pope Symmachus, 498 AD–514 AD.',
      },
      {
        title: 'Laurentian schism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Laurentian_schism',
        read: '2026-12-21',
        note: 'Backs the context of Pope Symmachus, 498 AD–514 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'arthur',
    name: 'King Arthur',
    kind: 'person',
    when: {
      from: {
        year: 500,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 256.2',
          by: 'Uriah Smith',
          text: 'In England, Arthur, the first Christian king, founded the Christian worship on the ruins of the pagan.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
    ],
    context:
      'Arthur is the legendary British king who led the defense of Britain against the Saxons around 500. Early Welsh sources mention a war leader of that name and the battle of Mount Badon, but historians are not agreed that he lived. The tales of his court and knights grew from the twelfth century, and older historians such as Rapin treated him as a real Christian king.',
    references: [
      {
        title: 'King Arthur',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/King_Arthur',
        read: '2026-12-21',
        note: 'Backs the context of King Arthur, c. 500 AD.',
      },
      {
        title: 'Arthurian legend',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Arthurian-legend',
        read: '2026-12-21',
        note: 'Backs the context of King Arthur, c. 500 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'belisarius',
    name: 'Belisarius',
    kind: 'person',
    when: {
      from: {
        year: 500,
        era: 'AD',
      },
      to: {
        year: 565,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 134.2',
          by: 'Uriah Smith',
          text: 'that the Catholics everywhere hailed as deliverers the army of Belisarius, the general of Justinian.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 261.2',
          by: 'Uriah Smith',
          text: 'The management of the campaign was entrusted to Belisarius.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 465.1',
          by: 'Uriah Smith',
          text: 'The next revolution in Italy was in subjection to Belisarius, the general of Justinian, emperor of the East.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 94.2',
          by: 'S. N. Haskell',
          text: 'emperor, whose seat was at Constantinople, working through the general Belisarius, was the power which overthrew the three kingdoms represented by the three horns',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 230.2',
          by: 'S. N. Haskell',
          text: 'The success of Justinian was due to the services, throughout the greater part of his reign, of the celebrated general Belisarius.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 231.2',
          by: 'S. N. Haskell',
          text: 'A force of Romans, the largest Belisarius could command from the weakened empire, aided by recruits from the east, landed in Africa.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 28.1',
          by: 'James White',
          text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the east.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 159.1',
          by: 'Josiah Litch',
          text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the East.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 265.4',
          by: 'Alexander Keith',
          text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the East.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Justin',
      },
    ],
    context:
      "Belisarius was Justinian's greatest general. He destroyed the Vandal kingdom in Africa in 533-534, took Sicily and Rome from the Ostrogoths in 536 and held Rome through a siege of over a year until March 538, then took Ravenna in 540. Recalled and sent back with too few men, he fought on in Italy and later saved Constantinople from the Kutrigur Huns in 559. Later legend made him a blinded beggar, a story historians reject.",
    references: [
      {
        title: 'Belisarius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Belisarius',
        read: '2026-12-21',
        note: 'Backs the context of Belisarius, c. 500 AD–565 AD.',
      },
      {
        title: 'Belisarius',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Belisarius',
        read: '2026-12-21',
        note: 'Backs the context of Belisarius, c. 500 AD–565 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'year-508',
    name: 'The year 508: the last strongholds of paganism yield',
    kind: 'other',
    when: {
      from: {
        year: 508,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 255.3',
          by: 'Uriah Smith',
          text: 'As we approach the year A. D. 508, we behold a grand crisis ripening between Catholicism and the pagan influences still existing in the empire.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        dated: {
          words: 'A. D. 508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 313.2',
          by: 'Uriah Smith',
          text: 'For the historical events showing how this was accomplished in 508, see on chapter 11:31.',
        },
        prophecy: {
          verse: 'Daniel 12:11',
          symbol: 'The 1290 and 1335 days',
          links: ['daniel-twelve', '1290-miller', '1335-miller', '1290-snow', '1335-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 314.2',
          by: 'Uriah Smith',
          text: 'with the 1290 years, which commenced, as shown above, in 508.',
        },
        prophecy: {
          verse: 'Daniel 12:12',
          symbol: 'The 1290 and 1335 days',
          links: ['daniel-twelve', '1290-miller', '1335-miller', '1290-snow', '1335-snow'],
        },
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 233.2',
          by: 'S. N. Haskell',
          text: 'The last contest with paganism was in 508 when the Britons accepted Christianity; the “daily” spoken of in Daniel had been taken away.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 264.2',
          by: 'S. N. Haskell',
          text: 'time that the daily is taken away,” that is, from 508 A. D., “there shall be a thousand two hundred and ninety days” until',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
        dated: {
          words: '508 A. D.',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'Smith and Haskell date the taking away of "the daily", which they read as paganism, to 508, and gather several events around that year. In 507 Clovis, the Frankish king who had been baptized a Catholic, defeated the Arian Visigoths under Alaric II at Vouillé near Poitiers and drove them from most of Gaul. In 508 the eastern emperor Anastasius sent him the insignia of an honorary consul, which tied the strongest western king to Constantinople and to the Catholic party. The years around 500 also saw the bishops of Rome press their claim over the western church, while pagan worship survived only in pockets in the countryside and on the edges of Britain.',
    references: [
      {
        title: 'Battle of Vouillé',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Vouill%C3%A9',
        read: '2026-12-21',
        note: 'Backs the context of The year 508: the last strongholds of paganism yield, c. 508 AD.',
      },
      {
        title: 'Clovis I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Clovis_I',
        read: '2026-12-21',
        note: 'Backs the context of The year 508: the last strongholds of paganism yield, c. 508 AD.',
      },
      {
        title: 'Clovis I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Clovis-I',
        read: '2026-12-21',
        note: 'Backs the context of The year 508: the last strongholds of paganism yield, c. 508 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'christian-era',
    name: 'The Christian era (Anno Domini)',
    kind: 'other',
    when: {
      from: {
        year: 525,
        era: 'AD',
      },
      to: {
        year: 742,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.1',
          by: 'Uriah Smith',
          text: 'At the opening of the Christian era, this empire took in the whole south of Europe, France, England, the greater part of the Netherlands',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 69.2',
          by: 'Uriah Smith',
          text: 'Daniel 2, was set up at the commencement of the Christian era.',
        },
        prophecy: {
          verse: 'Daniel 2:44',
          symbol: 'The stone cut out without hands',
          links: ['stone-kingdom'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 127.1',
          by: 'Uriah Smith',
          text: 'they resided; and for the first few centuries of the Christian era, Rome was the largest, richest, and most powerful city in the world.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 197.3',
          by: 'Uriah Smith',
          text: 'fall 198 many years short of reaching even to the Christian era; besides, these decrees had reference principally to the restoration of the temple',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 402.2',
          by: 'Uriah Smith',
          text: 'The seals denote events of a religious character, and contain the history of the church from the opening of the Christian era to the coming of Christ.',
        },
        prophecy: {
          verse: 'Revelation 6:1',
          symbol: 'The first seal: the white horse',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 446.2',
          by: 'Uriah Smith',
          text: 'far back at least as about the beginning of the Christian era, when these tribes were literally in existence.',
        },
        prophecy: {
          verse: 'Revelation 7:4',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 510.4',
          by: 'Uriah Smith',
          text: 'his attempt to destroy the man child, or before the Christian era, may denote a portion of the rulers of the Jewish people.',
        },
        prophecy: {
          verse: 'Revelation 12:4',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 514.4',
          by: 'Uriah Smith',
          text: 'and defeat of Satan, taking place this side of the Christian era, and not a great length of time before the church went into',
        },
        prophecy: {
          verse: 'Revelation 12:7',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 224.1',
          by: 'S. N. Haskell',
          text: 'The close of the third century of the Christian era found the government of Rome greatly weakened.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 317.2',
          by: 'Alexander Keith',
          text: 'year 1301,* (erroneously stated by Gibbon 1299,) “ of the Christian era, that Othman first invaded the territory of Nicomedia ; and the singular',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
    ],
    context:
      "The Scythian monk Dionysius Exiguus, working in Rome, drew up an Easter table in 525 that numbered the years from the incarnation of Christ instead of from the persecutor Diocletian. Before that, Romans counted by consuls or from the founding of the city (A.U.C.). The Anno Domini count spread slowly, helped by Bede's use of it in the 730s, and the first council known to date itself by it was the Concilium Germanicum called by the Frankish ruler Carloman in 742 or 743. Dionysius placed the birth of Christ a few years too late; Herod died in 4 BC.",
    references: [
      {
        title: 'Anno Domini',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Anno_Domini',
        read: '2026-12-21',
        note: 'Backs the context of The Christian era (Anno Domini), 525 AD–742 AD.',
      },
      {
        title: 'Dionysius Exiguus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Dionysius_Exiguus',
        read: '2026-12-21',
        note: 'Backs the context of The Christian era (Anno Domini), 525 AD–742 AD.',
      },
      {
        title: 'Concilium Germanicum',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Concilium_Germanicum',
        read: '2026-12-21',
        note: 'Backs the context of The Christian era (Anno Domini), 525 AD–742 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'justinian',
    name: 'Justinian I',
    kind: 'reign',
    when: {
      from: {
        year: 527,
        era: 'AD',
      },
      to: {
        year: 565,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 132.2',
          by: 'Uriah Smith',
          text: 'thus addressed him: “If the emperor [Justin, the predecessor of Justinian] does not think fit to revoke the edict which he has lately issued',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 201.2',
          by: 'Uriah Smith',
          text: 'and a Roman abbot, who flourished in the reign of Justinian, invented the Christian era.',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 257.1',
          by: 'Uriah Smith',
          text: 'dying Anastasius, and more faithfully performed by the uncle of Justinian.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 407.3',
          by: 'Uriah Smith',
          text: 'emperors from the days of Constantine until the reign of Justinian, when he gave the same judicial power to the bishop of Rome.” —',
        },
        prophecy: {
          verse: 'Revelation 6:5',
          symbol: 'The third seal: the black horse',
          links: ['seven-seals'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 465.1',
          by: 'Uriah Smith',
          text: 'The next revolution in Italy was in subjection to Belisarius, the general of Justinian, emperor of the East.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 546.3',
          by: 'Uriah Smith',
          text: 'establishment of papal supremacy, dates from the famous letter of Justinian, which was made effective in A. D. 538, constituting the pope the head',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 94.2',
          by: 'S. N. Haskell',
          text: 'Vandals in 534, and the Ostrogoths in 538 A. D. Justinian, the emperor, whose seat was at Constantinople, working through the general Belisarius, was',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
        dated: {
          words: '538 A. D.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 95.3',
          by: 'S. N. Haskell',
          text: 'This was A. D. 538, when the last of the three horns was plucked up and the decree Justinian made in 533 went into effect.',
        },
        prophecy: {
          verse: 'Daniel 7:20',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 230.1',
          by: 'S. N. Haskell',
          text: 'As Constantinople was the representative of this northern division in his day, so later, between 527 and 565, Justinian became champion of the Catholic cause.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: '527',
          year: {
            year: 527,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 231.2',
          by: 'S. N. Haskell',
          text: 'holy rites, and loudly proclaimed the creed of Athanasius and Justinian.”',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 232.2',
          by: 'S. N. Haskell',
          text: '233 who remained plotted against the government and the general who represented Justinian.',
        },
        prophecy: {
          verse: 'Daniel 11:28',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 233.3',
          by: 'S. N. Haskell',
          text: 'legacy to later times, is the work of this same Justinian.',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The work of Constantine and Justinian in gaining power for this new organization was parallel to the conquests of Cyrus, Alexander, and Cæsar in their conquests for their respective nations.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 229.1',
          by: 'S. N. Haskell',
          text: 'laid the foundation of the papacy; but it remained for Justinian to complete the edifice in 533 a. d., by declaring that memorable decree',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
        dated: {
          words: '533 a. d.',
          year: {
            year: 533,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 296.2',
          by: 'S. N. Haskell',
          text: '533, when Justinian published his decree, recognizing the head of the Roman diocese as head of the government of Rome, and a. d.',
        },
        prophecy: {
          verse: 'Revelation 17:10',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 28.1',
          by: 'James White',
          text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the east.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 31.1',
          by: 'James White',
          text: 'The spiritual supremacy of the pope, it may be remembered, was acknowledged and maintained, after the fall of Rome, by the emperor Justinian.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 159.1',
          by: 'Josiah Litch',
          text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the East.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 162.1',
          by: 'Josiah Litch',
          text: 'The spiritual supremacy of the pope, it may be remembered, was acknowledged and maintained, after the fall of Rome, by the emperor Justinian.',
        },
        prophecy: {
          verse: 'Revelation 8:13',
          symbol: 'Woe, woe, woe',
          links: ['woe-angel'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 161.1',
          by: 'Josiah Litch',
          text: 'At the time when Justinian, emperor of Constantinople, decreed the bishop of Rome head of all bishops and churches, and by his arms reduced',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 234.2',
          by: 'Alexander Keith',
          text: 'of the palace of Sallust remained, in the age of Justinian, a stately monument of the Gothic conflagration.”*',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 265.4',
          by: 'Alexander Keith',
          text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the East.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 273.2',
          by: 'Alexander Keith',
          text: 'The spiritual supremacy of the pope, it may be remembered, was acknowledged and maintained, after the fall of Rome, by the emperor Justinian.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        cites: 'Justin',
      },
    ],
    context:
      'Justinian I, emperor at Constantinople from 527, set out to restore the Roman empire. His generals Belisarius and Narses took Africa from the Vandals in 533-534 and Italy from the Ostrogoths after a war of nearly twenty years. He had Roman law collected in the Code and Digest, built Hagia Sophia, and pressed the church toward unity under imperial and papal authority. His wars and the great plague of 542 left the empire exhausted at his death in 565.',
    references: [
      {
        title: 'Justinian I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Justinian_I',
        read: '2026-12-21',
        note: 'Backs the context of Justinian I, 527 AD–565 AD.',
      },
      {
        title: 'Justinian I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Justinian-I',
        read: '2026-12-21',
        note: 'Backs the context of Justinian I, 527 AD–565 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'khosrow-i',
    name: 'Chosroes Nushirvan',
    kind: 'reign',
    when: {
      from: {
        year: 531,
        era: 'AD',
      },
      to: {
        year: 579,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 275.3',
          by: 'Alexander Keith',
          text: 'the Tigris and Euphrates, the reign of the grandson of Nushirvan was suddenly extended to the Hellespont and the Nile, the ancient limits of',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Khosrow I, called Anushirvan, the immortal soul, ruled Sasanian Persia from 531 to 579 and was remembered as the model of a just and wise king. He reformed taxes and the army, welcomed Greek philosophers exiled from Athens, and fought Justinian, sacking Antioch in 540 and making peace for tribute. His grandson Khosrow II fought the long last war with Rome.',
    references: [
      {
        title: 'Khosrow I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Khosrow_I',
        read: '2026-12-21',
        note: 'Backs the context of Chosroes Nushirvan, 531 AD–579 AD.',
      },
      {
        title: 'Khosrow I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Khosrow-I',
        read: '2026-12-21',
        note: 'Backs the context of Chosroes Nushirvan, 531 AD–579 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'justinian-decree-533',
    name: "Justinian's letter to the pope, 533",
    kind: 'decree',
    when: {
      from: {
        year: 533,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 141.1',
          by: 'Uriah Smith',
          text: 'The edict of the emperor Justinian, dated A. D. 533, made the bishop of Rome the head of all the churches.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: 'A. D. 533',
          year: {
            year: 533,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 259.3',
          by: 'Uriah Smith',
          text: 'When Justinian was about to commence the Vandal war, A. D. 533, an enterprise of no small magnitude and difficulty, he wished to secure',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        dated: {
          words: 'A. D. 533',
          year: {
            year: 533,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 546.3',
          by: 'Uriah Smith',
          text: 'or the establishment of papal supremacy, dates from the famous letter of Justinian, which was made effective in A. D. 538, constituting the pope',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 296.2',
          by: 'S. N. Haskell',
          text: 'were formed before a. d. 476. Between  a. d. 533, when Justinian published his decree, recognizing the head of the Roman',
        },
        prophecy: {
          verse: 'Revelation 17:10',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
        dated: {
          words: 'a. d. 533',
          year: {
            year: 533,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
    ],
    context:
      "In 533 Justinian wrote to Pope John II recognizing the bishop of Rome as head of all the holy churches and asking his support for the emperor's confession of faith against the eastern dissenters. The letter, with the pope's reply, was entered in Justinian's Code in 534. Writers on prophecy read it as the decree that gave the papacy its supremacy, put in force when the Ostrogoths were driven from Rome in 538.",
    references: [
      {
        title: 'Pope John II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_John_II',
        read: '2026-12-21',
        note: "Backs the context of Justinian's letter to the pope, 533, 533 AD.",
      },
      {
        title: 'Code of Justinian',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Code_of_Justinian',
        read: '2026-12-21',
        note: "Backs the context of Justinian's letter to the pope, 533, 533 AD.",
      },
    ],
    differs: [],
    landmark: 'justinian-533',
  },
  {
    id: 'vandal-war-533',
    name: 'Belisarius ends the Vandal kingdom',
    kind: 'fall',
    when: {
      from: {
        year: 533,
        era: 'AD',
      },
      to: {
        year: 534,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 253.3',
          by: 'Uriah Smith',
          text: 'Following in due course of time, as the next remarkable revolution, came the irruptions of the barbarians of the North, prominent among which was the Vandal war already mentioned.',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 259.3',
          by: 'Uriah Smith',
          text: 'When Justinian was about to commence the Vandal war, A. D. 533, an enterprise of no small magnitude and difficulty, he wished to secure',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        dated: {
          words: 'A. D. 533',
          year: {
            year: 533,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 231.1',
          by: 'S. N. Haskell',
          text: 'The Vandals were Arians, but Hilderis, the grandson of their chief warrior, the noted Genseric, favored the Catholic faith.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 231.2',
          by: 'S. N. Haskell',
          text: 'Belisarius was hastened in his march toward Carthage by enemies of Gelimer and friends of the Catholic creed.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 255.4',
          by: 'Alexander Keith',
          text: 'almost equal valour by the Goths, till the death of Gilimer their leader.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Hilderic, king of the Vandals from 523 and a grandson of Genseric through his mother, favoured the Catholics of Africa and friendship with Constantinople. In 530 his cousin Gelimer deposed and imprisoned him, and Justinian took up Hilderic's cause as a reason for war. In 533 Belisarius landed in Africa, won at Ad Decimum, entered Carthage, and defeated Gelimer again at Tricamarum; Gelimer surrendered in 534 and was led in triumph at Constantinople, and the Vandal kingdom ended.",
    references: [
      {
        title: 'Vandalic War',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vandalic_War',
        read: '2026-12-21',
        note: 'Backs the context of Belisarius ends the Vandal kingdom, 533 AD–534 AD.',
      },
      {
        title: 'Gelimer',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Gelimer',
        read: '2026-12-21',
        note: 'Backs the context of Belisarius ends the Vandal kingdom, 533 AD–534 AD.',
      },
      {
        title: 'Hilderic',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Hilderic',
        read: '2026-12-21',
        note: 'Backs the context of Belisarius ends the Vandal kingdom, 533 AD–534 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'siege-of-rome-538',
    name: 'Vitiges besieges Rome',
    kind: 'battle',
    when: {
      from: {
        year: 537,
        era: 'AD',
      },
      to: {
        year: 538,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 129.1',
          by: 'Uriah Smith',
          text: 'reached this position, as will hereafter appear, in A. D. 538; and the plucking up of the three horns took place before this, and',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 254.2',
          by: 'Uriah Smith',
          text: 'The man of sin was raised to his presumptuous throne by the defeat of the Arian Goths, who then held possession of Rome, in A. D. 538.',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 261.2',
          by: 'Uriah Smith',
          text: 'On his approach toward Rome, several cities forsook Vitijes, their Gothic and heretical sovereign, and joined the armies of the Catholic emperor.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 276.2',
          by: 'Uriah Smith',
          text: 'After a continuance of sixty days, Napoleon raised the siege, sounded, for the first time in his career, the note of retreat, and on',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 313.2',
          by: 'Uriah Smith',
          text: 'of the abomination of desolation, or the papal power, in 538, and consequently extends to 1828 But while we find nothing in the latter',
        },
        prophecy: {
          verse: 'Daniel 12:11',
          symbol: 'The 1290 and 1335 days',
          links: ['daniel-twelve', '1290-miller', '1335-miller', '1290-snow', '1335-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 354.5',
          by: 'Uriah Smith',
          text: 'D. 323, to the establishment of the papacy, A. D. 538.',
        },
        prophecy: {
          verse: 'Revelation 2:12',
          symbol: 'The church of Pergamos',
          links: ['seven-churches'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 358.5',
          by: 'Uriah Smith',
          text: 'with the setting up of the papacy, 359 A. D. 538, the most natural division to be assigned to the church of Thyatira would',
        },
        prophecy: {
          verse: 'Revelation 2:18',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 405.2',
          by: 'Uriah Smith',
          text: 'Constantine and the establishment of the papacy in A. D. 538 may be justly noted as the time when the darkest errors and grossest',
        },
        prophecy: {
          verse: 'Revelation 6:5',
          symbol: 'The third seal: the black horse',
          links: ['seven-seals'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 408.2',
          by: 'Uriah Smith',
          text: 'its unrebuked, unrestrained, and persecuting rule, commencing about A. D. 538, and extending to the time when the Reformers commenced their work of exposing',
        },
        prophecy: {
          verse: 'Revelation 6:7',
          symbol: 'The fourth seal: the pale horse',
          links: ['seven-seals'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 425.2',
          by: 'Uriah Smith',
          text: 'The days, commencing in A. D. 538, ended in 1798; but before they ended, the spirit of persecution had been restrained by the Reformation',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 500.6',
          by: 'Uriah Smith',
          text: 'If we are correct in fixing upon A. D. 538 as the time of the commencement of the papal supremacy, the forty-two months, being',
        },
        prophecy: {
          verse: 'Revelation 11:7',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 512.2',
          by: 'Uriah Smith',
          text: 'the wilderness at the time the papacy was established, in 538, where it was nourished by the 513 word of God and the ministration',
        },
        prophecy: {
          verse: 'Revelation 12:4',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 514.4',
          by: 'Uriah Smith',
          text: 'of time before the church went into the wilderness in 538, cannot be his fall from heaven before the creation of the world; though',
        },
        prophecy: {
          verse: 'Revelation 12:7',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 546.3',
          by: 'Uriah Smith',
          text: 'letter of Justinian, which was made effective in A. D. 538, constituting the pope the head of the church and the corrector of heretics.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 94.2',
          by: 'S. N. Haskell',
          text: 'in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian, the emperor, whose seat was at Constantinople, working through the',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
        dated: {
          words: '538 A. D.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 95.3',
          by: 'S. N. Haskell',
          text: 'This was A. D. 538, when the last of the three horns was plucked up and the decree Justinian made in 533 went into effect.',
        },
        prophecy: {
          verse: 'Daniel 7:20',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 233.1',
          by: 'S. N. Haskell',
          text: 'Justinian was the reigning emperor, and most of the work was done by Belisarius, this same general, between the years 533 and 538.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.1',
          by: 'S. N. Haskell',
          text: 'As the year 457 B. C. was an important date in Jewish history, so 538 A. D. is a milepost in the history of the Christian church.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: '538 A. D.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 263.2',
          by: 'S. N. Haskell',
          text: 'This prophetic period of twelve hundred and sixty years began in 538; the law of God was changed, and the Sabbath of the decalogue was trampled under foot of men.',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 57.1',
          by: 'S. N. Haskell',
          text: 'The church between 312 and 538 a. d. joined hands with the civil power.',
        },
        prophecy: {
          verse: 'Revelation 2',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 120.1',
          by: 'S. N. Haskell',
          text: 'prophet” It began with the establishment of the papacy in 538 a. d., and continued twelve hundred and sixty years, or until 1798.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'Ostrogoths were of short duration, having been, before the year 538, “plucked up” to make way for the enthroning of the ecclesiastical power, according',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 220.2',
          by: 'S. N. Haskell',
          text: 'The papacy was established at Rome in 538 a. d. for twelve hundred and sixty years,-the “thousand two hundred and three score days” of',
        },
        prophecy: {
          verse: 'Revelation 12:10',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 229.1',
          by: 'S. N. Haskell',
          text: 'The decree could not go into effect until 538 a. d., when the last of the MarginThere are seven kings: five are fallen, and',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 296.2',
          by: 'S. N. Haskell',
          text: '538, when the last obstacle in the form of a rival power was taken out of the way in Italy, the woman mounted the beast.',
        },
        prophecy: {
          verse: 'Revelation 17:10',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 148.1',
          by: 'Josiah Litch',
          text: 'This trumpet ceased sounding about A. D. 538.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 149.1',
          by: 'Josiah Litch',
          text: 'This trumpet sounded about 538, when the bishop of Rome obtained the supremacy in the church, and began to prohibit the laity from reading',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 154.1',
          by: 'Josiah Litch',
          text: 'the fall coming on and rains setting in, the Turks raised the siege and retired.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 161.1',
          by: 'Josiah Litch',
          text: 'This took place A. D. 538.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
    ],
    context:
      "In 536 Belisarius entered Rome for Justinian, and the Ostrogothic king Vitiges besieged him there with a large army from March 537. Belisarius held the city's walls for a year, and in March 538 the Goths, wasted by hunger and disease and threatened by a Roman force behind them, broke camp and withdrew. The war in Italy went on until 553, but the Goths never again ruled Rome for long.",
    references: [
      {
        title: 'Siege of Rome (537–538)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Rome_(537%E2%80%93538)',
        read: '2026-12-21',
        note: 'Backs the context of Vitiges besieges Rome, 537 AD–538 AD.',
      },
      {
        title: 'Witiges',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Witiges',
        read: '2026-12-21',
        note: 'Backs the context of Vitiges besieges Rome, 537 AD–538 AD.',
      },
    ],
    differs: [],
    landmark: 'ostrogoths-538',
  },
  {
    id: 'vigilius',
    name: 'Pope Vigilius',
    kind: 'reign',
    when: {
      from: {
        year: 537,
        era: 'AD',
      },
      to: {
        year: 555,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 262.1',
          by: 'Uriah Smith',
          text: 'After solemnly invoking the Holy Ghost, says Gibbon, they elected the deacon Vigilius, who, by a bribe of two hundred pounds of gold, had purchased the honor.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        cites: 'Gibbon',
      },
    ],
    context:
      'Vigilius, a Roman deacon, became pope in 537 after Belisarius, on the orders of the empress Theodora, deposed Pope Silverius on a charge of plotting with the Goths. Silverius died in exile. Vigilius was later summoned to Constantinople and held there for years by Justinian, who pressed him to condemn the Three Chapters; he wavered, and died on his way home in 555.',
    references: [
      {
        title: 'Pope Vigilius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Vigilius',
        read: '2026-12-21',
        note: 'Backs the context of Pope Vigilius, 537 AD–555 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'roman-senate-ends',
    name: 'The end of the Roman senate and consulship',
    kind: 'fall',
    when: {
      from: {
        year: 541,
        era: 'AD',
      },
      to: {
        year: 603,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 128.3',
          by: 'Uriah Smith',
          text: 'they were the Exarchate of Ravenna, the Lombards, and the Senate and Dukedom of Rome.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.1',
          by: 'Uriah Smith',
          text: 'the young king of Egypt was entrusted by the Roman Senate to M. Emilius Lepidus, who appointed Aristomenes, an old and experienced minister of',
        },
        prophecy: {
          verse: 'Daniel 11:15',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 236.2',
          by: 'Uriah Smith',
          text: 'who had put his children under the guardianship of the senate and people of Rome, the whole authority of which was now vested in',
        },
        prophecy: {
          verse: 'Daniel 11:17',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 239.2',
          by: 'Uriah Smith',
          text: 'to be far away; for, taking his seat in the senate chamber, upon his throne of gold, to receive at the hands of that',
        },
        prophecy: {
          verse: 'Daniel 11:19',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 239.4',
          by: 'Uriah Smith',
          text: 'Having subsequently firmly established himself in the empire, the senate conferred upon him the title of Augustus, and the other members of the Triumvirate',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 241.2',
          by: 'Uriah Smith',
          text: 'he affected to decline, until repeatedly solicited by the servile senate.”',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 245.2',
          by: 'Uriah Smith',
          text: '“The decree of the senate concerning a league of assistance and friendship with the nation of the Jews.',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
        cites: 'Prideaux',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 258.4',
          by: 'Uriah Smith',
          text: 'The senate is so far under his power that on suspicion that the interests of the See of Rome demand it, they excommunicate the',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 270.4',
          by: 'Uriah Smith',
          text: 'Fall before the august Senate of Freedom, Vail of Reason.’',
        },
        prophecy: {
          verse: 'Daniel 11:38',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 462.4',
          by: 'Uriah Smith',
          text: 'The Western emperor with the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 463.2',
          by: 'Uriah Smith',
          text: 'The symbols, sun, moon, and stars — for they are undoubtedly here used as symbols — evidently denote the great luminaries of the Roman government, — its emperors, senators, and consuls.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 545.2',
          by: 'Uriah Smith',
          text: 'of Congress, foreign ambassadors, and ex-members of the United States Senate.”',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 659.3',
          by: 'Uriah Smith',
          text: 'Kings, consuls, decemvirs, dictators, and triumvirs had passed away in John’s day.',
        },
        prophecy: {
          verse: 'Revelation 17:8',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 81.1',
          by: 'S. N. Haskell',
          text: 'stories of trusts, monopolies, and corporations, its bribery in the senate and outside the senate, is the history of Babylon, for Rome was one',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 204.1',
          by: 'S. N. Haskell',
          text: 'At the end of two hundred and fifty years the kings were dethroned, and the rule of consuls substituted.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 205.2',
          by: 'S. N. Haskell',
          text: 'men who soon played into the hands of the Roman senate.',
        },
        prophecy: {
          verse: 'Daniel 11:15',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 212.3',
          by: 'S. N. Haskell',
          text: 'He was nearing the pinnacle of earthly fame when he fell, pierced by a score of daggers, in the presence of the senate which he controlled.',
        },
        prophecy: {
          verse: 'Daniel 11:17',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 225.3',
          by: 'S. N. Haskell',
          text: 'The dignity of the senate and people of Rome received a fatal blow, and they were thereafter subject alike to the insults or neglect',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 150.1',
          by: 'S. N. Haskell',
          text: 'The senate yielded without reluctance, and Alaric placed the purple robe of the emperor on Attalus, the prefect of the city.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 155.2',
          by: 'S. N. Haskell',
          text: 'There was still a senate at Rome, and it purchased peace of the Huns.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 227.3',
          by: 'S. N. Haskell',
          text: '228 began with a king, but the people were able to dethrone the monarch; the wealthy ruled for a time as consuls; but there was discord and weakness.',
        },
        prophecy: {
          verse: 'Revelation 13:2',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 296.1',
          by: 'S. N. Haskell',
          text: 'The changes from the rule of a king to the consuls, the tribunes, the decemvirs, and then to the triumvirs, and finally the revolution',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 20.1',
          by: 'James White',
          text: '“‘The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating, by a solemn and suppliant embassy, the wrath of Attila.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 25.2',
          by: 'James White',
          text: 'his own disgrace; and he signified his resignation to the senate; and that assembly, in their last act of obedience to a Roman prince',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 60.5',
          by: 'James White',
          text: 'Mehemet Ali Pacha, in a note addressed to the foreign consuls, declared that in future he would pay no tribute to 61 the Porte',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 151.1',
          by: 'Josiah Litch',
          text: '“‘The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating, by a solemn and suppliant embassy, the wrath of Attila.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 156.2',
          by: 'Josiah Litch',
          text: 'his own disgrace; and he signified his resignation to the senate; and that assembly, in their last act of obedience to a Roman prince',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 192.4',
          by: 'Josiah Litch',
          text: 'Mehemet Ali Pacha, in a note addressed to the foreign consuls, declared that in future he would pay no tribute to the Porte, and',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 124.5',
          by: 'Josiah Litch',
          text: 'of Europe: And the very next day, the 16th, the consuls of the four powers took up the affair and remonstrated with him for',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 231.4',
          by: 'Alexander Keith',
          text: 'The senate and people trembled at their approach within an hundred and eighty miles of Rome, and anxiously compared the danger which they had',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 238.3',
          by: 'Alexander Keith',
          text: 'cause of Honorius, was tempted, in the year of his consulship, to assume the character of a rebel and the title of an emperor.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 249.2',
          by: 'Alexander Keith',
          text: '“ The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating by a solemn and suppliant embassy',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 262.3',
          by: 'Alexander Keith',
          text: 'the administration of the diocese of Italy.—The deputies of the senate were received at Constantinople with some marks of displeasure and indignation ; and',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 285.4',
          by: 'Alexander Keith',
          text: 'the Roman republic, it had been the aim of the senate to confine their consuls and legions to a single war, and completely to',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        cites: 'Gibbon',
      },
    ],
    context:
      "After the Gothic wars, during which Rome changed hands several times and was nearly emptied, the eunuch general Narses defeated the Goths in 552 and governed Italy. The consulship, held for over a thousand years, was last given to a private man, Basilius, in 541, and the senate disappears from the record after 603. Writers on prophecy read the extinction of emperors, consuls and senate as the darkening of Rome's sun, moon and stars.",
    references: [
      {
        title: 'Roman Senate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roman_Senate',
        read: '2026-12-21',
        note: 'Backs the context of The end of the Roman senate and consulship, 541 AD–603 AD.',
      },
      {
        title: 'Narses',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Narses',
        read: '2026-12-21',
        note: 'Backs the context of The end of the Roman senate and consulship, 541 AD–603 AD.',
      },
      {
        title: 'Roman consul',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roman_consul',
        read: '2026-12-21',
        note: 'Backs the context of The end of the Roman senate and consulship, 541 AD–603 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'totila',
    name: 'Totila and the Gothic war',
    kind: 'reign',
    when: {
      from: {
        year: 541,
        era: 'AD',
      },
      to: {
        year: 552,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 266.3',
          by: 'Alexander Keith',
          text: 'beyond the Po, were inhumanly slain by the successor of Totila (king of the Goths.)',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon’s',
      },
    ],
    context:
      'Totila, king of the Ostrogoths from 541, revived the Gothic cause after Belisarius had taken Ravenna, retaking most of Italy and twice capturing Rome, in 546 and 550, which was left nearly empty. Justinian sent the eunuch Narses with a large army, which defeated and killed Totila at Taginae in 552; his successor Teias fell the next year. The long war left Italy ruined, and the Lombards invaded it in 568.',
    references: [
      {
        title: 'Totila',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Totila',
        read: '2026-12-21',
        note: 'Backs the context of Totila and the Gothic war, 541 AD–552 AD.',
      },
      {
        title: 'Gothic War (535–554)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Gothic_War_(535%E2%80%93554)',
        read: '2026-12-21',
        note: 'Backs the context of Totila and the Gothic war, 541 AD–552 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'bavarians',
    name: 'Bavarians',
    kind: 'power',
    when: {
      from: {
        year: 550,
        era: 'AD',
      },
      to: {
        year: 788,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 135.4',
          by: 'Uriah Smith',
          text: 'the Allemanni in place 136 of the Huns, and the Bavarians in place of the Lombards, a variation which can be easily accounted for.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
    ],
    context:
      'The Bavarians, the Baiuvarii, appear in the sixth century as a people settled between the Alps and the Danube, formed from several Germanic groups. Ruled by dukes of the Agilolfing family under Frankish overlordship, they kept their own laws and became Catholic. Charlemagne deposed their last independent duke, Tassilo III, in 788.',
    references: [
      {
        title: 'Bavarii',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Bavarii',
        read: '2026-12-21',
        note: 'Backs the context of Bavarians, c. 550 AD–788 AD.',
      },
      {
        title: 'Duchy of Bavaria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Duchy_of_Bavaria',
        read: '2026-12-21',
        note: 'Backs the context of Bavarians, c. 550 AD–788 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'lombards',
    name: 'Lombards',
    kind: 'power',
    when: {
      from: {
        year: 568,
        era: 'AD',
      },
      to: {
        year: 774,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 118.2',
          by: 'Uriah Smith',
          text: 'the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
        },
        prophecy: {
          verse: 'Daniel 7:7',
          symbol: 'The fourth beast with ten horns',
          links: ['beast-fourth', 'ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 128.3',
          by: 'Uriah Smith',
          text: 'three kingdoms plucked up to have been the Greeks, the Lombards, and the Franks; and Sir Isaac Newton supposes they were the Exarchate of',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'The ten tribes, namely, the Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 19.2',
          by: 'James White',
          text: 'Attila spread his ravages over the rich plains of modern Lombardy; which are divided by the Po, and bounded by the Alps and Apennines.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 23.4',
          by: 'James White',
          text: 'The plains of Lombardy were ravaged by a foreign foe: and from thence new enemies arose to bring to an end the strife of the world with the imperial city.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 150.2',
          by: 'Josiah Litch',
          text: 'Attila spread his ravages over the rich plains of modern Lombardy; which are divided by the Po, and bounded by the Alps and Appenine.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 154.4',
          by: 'Josiah Litch',
          text: 'The plains of Lombardy were ravaged by a foreign foe: and from thence new enemies arose to bring to an end the strife of the world with the imperial city.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 248.4',
          by: 'Alexander Keith',
          text: 'Attila spread his ravages over the rich plains of modern Lombardy ; which are divided by the Po, and bounded by the Alps and Appenine.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 257.5',
          by: 'Alexander Keith',
          text: 'The plains of Lombardy were',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 325.2',
          by: 'Alexander Keith',
          text: 'and other powers than that of Goths, Huns, Vandals, and Lombards, had to rise in later ages for its destruction, till Constantinople should yield',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Lombards were a Germanic people who invaded Italy in 568, a few years after Justinian's reconquest, and took most of the north, which is named Lombardy after them, and duchies in the center and south. Their kingdom, with its capital at Pavia, pressed on Rome, and the popes called in the Franks against them. Charlemagne conquered the kingdom in 774.",
    references: [
      {
        title: 'Lombards',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Lombards',
        read: '2026-12-21',
        note: 'Backs the context of Lombards, 568 AD–774 AD.',
      },
      {
        title: 'Lombard people',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Lombard-people',
        read: '2026-12-21',
        note: 'Backs the context of Lombards, 568 AD–774 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'mohammed',
    name: 'Mohammed',
    kind: 'person',
    when: {
      from: {
        year: 570,
        era: 'AD',
      },
      to: {
        year: 632,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 470.1',
          by: 'Uriah Smith',
          text: 'from an obscure citizen of Mecca, inviting him to acknowledge Mohammed as the apostle of God.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 473.2',
          by: 'Uriah Smith',
          text: 'Such is a suitable symbol of the religion of Mohammed, of itself, or as compared with the pure light of the gospel of Jesus.',
        },
        prophecy: {
          verse: 'Revelation 9:2',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 474.1',
          by: 'Uriah Smith',
          text: 'After the death of Mohammed, he was succeeded in the command by Abubeker, A. D. 632, who, as soon as he had fairly established',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.1',
          by: 'Uriah Smith',
          text: 'When Mohammed entered Medina (A. D. 622), and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.6',
          by: 'Uriah Smith',
          text: 'The Breastplate. — “The cuirass (or breastplate) was in use among the Arabs in the days of Mohammed.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 478.5',
          by: 'Uriah Smith',
          text: 'From the death of Mohammed until near the close of the thirteenth century, the Mohammedans were divided into various factions under several leaders, with',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.2',
          by: 'Uriah Smith',
          text: 'smoke and the sulphur,’ to the artillery and firearms of Mahomet, that the killing of the third part of men, i. e., the capture',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 246.1',
          by: 'S. N. Haskell',
          text: 'By the power of the sword the followers of Mohammed strove to enter Europe.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 162.2',
          by: 'S. N. Haskell',
          text: 'This man was Mohammed, the son of Abdallah, and the founder of a MarginBecause thy rage against me and thy tumult is come up',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 163.1',
          by: 'S. N. Haskell',
          text: 'Mohammed was acquainted with them all as he mingled in the thoroughfares of Mecca, and in his journeys to Damascus, and seaports of Syria.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 165.2',
          by: 'S. N. Haskell',
          text: 'When Mohammed first advocated MarginAnd he opened the bottomless pit; and there arose a smoke out of the pit, as the smoke of a',
        },
        prophecy: {
          verse: 'Revelation 9:2',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 166.2',
          by: 'S. N. Haskell',
          text: 'be slain without mercy, unless they accepted the faith of Mohammed and paid tribute.',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 169.2',
          by: 'S. N. Haskell',
          text: 'The crown worn by the Arab, was the turban which was unfurled when Mohammed became prince of Medina, and “to assume which is proverbially to turn Mussulman.”',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 171.2',
          by: 'S. N. Haskell',
          text: 'the armies for so many years after the death of Mohammed; but it is especially applicable to Othman, the founder of the Ottoman Empire.',
        },
        prophecy: {
          verse: 'Revelation 9:11',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'Asia Minor was completely in his hands, and the seven churches referred to in the first chapter of Revelation were desecrated by the religion of Mohammed.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 31.5',
          by: 'James White',
          text: 'an obscure citizen of Mecca, inviting him to 32 acknowledge Mahomet as the apostle of God.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 39.1',
          by: 'James White',
          text: 'fourteen hundred mosques, for the exercise of the religion of Mahomet.',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 40.3',
          by: 'James White',
          text: 'After the death of Mahomet, he was succeeded in the command by Abubeker, A. D. 632, who, as soon as he had fairly established',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 43.2',
          by: 'James White',
          text: '‘Whosoever falls in battle,’ says Mahomet, ‘his sins are forgiven at the day of judgment: at the day of judgment his wounds shall be',
        },
        prophecy: {
          verse: 'Revelation 9:6',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 44.2',
          by: 'James White',
          text: 'When Mahomet entered Medina, (A. D. 622,) and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 45.4',
          by: 'James White',
          text: '“The cuirass (or breastplate) was in use among the Arabs in the days of Mahomet.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 46.2',
          by: 'James White',
          text: '“The authority of the companions of Mahomet expired with their lives: and the chiefs or emirs of the Arabian tribes left behind in the',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 54.2',
          by: 'James White',
          text: 'Mahomet was satisfied with the answer to his first question, which he eagerly pressed on the artist,—“Am I able to cast a cannon capable',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 163.2',
          by: 'Josiah Litch',
          text: 'from an obscure citizen of Mecca, inviting him to acknowledge Mahomet as the apostle of God.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 170.1',
          by: 'Josiah Litch',
          text: 'fourteen hundred mosques, for the exercise of the religion of Mahomet.',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 171.4',
          by: 'Josiah Litch',
          text: 'After the death of Mahomet, he was succeeded in the command by Abubeker, A. D. 632; who, as soon as he had fairly established',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 174.2',
          by: 'Josiah Litch',
          text: '‘Whosoever falls in battle,’ says Mahomet, ‘his sins are forgiven at the day of judgment: at the day of judgment his wounds shall be',
        },
        prophecy: {
          verse: 'Revelation 9:6',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 175.4',
          by: 'Josiah Litch',
          text: 'When Mahomet entered Medina, (A. D. 622,) and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 176.5',
          by: 'Josiah Litch',
          text: '“The cuirass (or breastplate) was in use among the Arabs in the days of Mahomet.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 178.2',
          by: 'Josiah Litch',
          text: '“The authority of the companions of Mahomet expired with their lives: and the chiefs or emirs of the Arabian tribes left behind in the',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 185.2',
          by: 'Josiah Litch',
          text: 'Mahomet was satisfied with the answer to his first question, which he eagerly pressed on the artist,—“Am I able to cast a cannon capable',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Daubuz',
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 115.4',
          by: 'William Miller',
          text: 'They, having embraced the errors of that fallen star, Mahomet, whose principles were promulgated by conquest and the sword, became one and perhaps the',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 150.1',
          by: 'Josiah Litch',
          text: 'had been expelled from his cloister, than the work of Mahommed himself.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 114.3',
          by: 'Josiah Litch',
          text: 'After the death of Mahomet, his followers were divided into various factions, under several leaders.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 275.5',
          by: 'Alexander Keith',
          text: 'from an obscure citizen of Mecca, inviting him to acknowledge Mahomet as the apostle of God.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 307.3',
          by: 'Alexander Keith',
          text: '“ The whole body of the Turkish nation embraced with fervour and sincerity the religion of Mahomet.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Mohammed was born at Mecca about 570, an orphan of the Quraysh tribe, and worked as a merchant. About 610 he began to preach that he had received revelations from God through the angel Gabriel, calling his people from idols to the one God. Opposed at Mecca, he and his followers moved to Medina in 622, fought the Meccans at Badr and Uhud, fought the Jewish tribes of Medina and in 628 the Jews of the oasis of Khaibar, and took Mecca in 630. When he died in 632 most of Arabia acknowledged him.',
    references: [
      {
        title: 'Muhammad',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Muhammad',
        read: '2026-12-21',
        note: 'Backs the context of Mohammed, 570 AD–632 AD.',
      },
      {
        title: 'Muhammad',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Muhammad',
        read: '2026-12-21',
        note: 'Backs the context of Mohammed, 570 AD–632 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'exarchate-ravenna',
    name: 'Exarchate of Ravenna',
    kind: 'power',
    when: {
      from: {
        year: 584,
        era: 'AD',
      },
      to: {
        year: 751,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 128.3',
          by: 'Uriah Smith',
          text: 'the Franks; and Sir Isaac Newton supposes they were the Exarchate of Ravenna, the Lombards, and the Senate and Dukedom of Rome.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 463.2',
          by: 'Uriah Smith',
          text: 'of the world to a poor dukedom tributary to the Exarch of Ravenna.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 659.3',
          by: 'Uriah Smith',
          text: 'of sixty years governed Rome under the title of the “Exarch of Ravenna.”',
        },
        prophecy: {
          verse: 'Revelation 17:8',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
    ],
    context:
      "After Justinian's reconquest of Italy and the Lombard invasion, the eastern emperors governed what they kept in Italy through an exarch at Ravenna, a governor holding both civil and military power, from about 584. The exarchate included Ravenna, Rome, Naples and a corridor between. The Lombards took Ravenna in 751, and the Franks gave the lands to the pope in 756, the beginning of the Papal States.",
    references: [
      {
        title: 'Exarchate of Ravenna',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Exarchate_of_Ravenna',
        read: '2026-12-21',
        note: 'Backs the context of Exarchate of Ravenna, 584 AD–751 AD.',
      },
      {
        title: 'exarchate of Ravenna',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/exarchate-of-Ravenna',
        read: '2026-12-21',
        note: 'Backs the context of Exarchate of Ravenna, 584 AD–751 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'khalid',
    name: 'Khalid, the sword of God',
    kind: 'person',
    when: {
      from: {
        year: 585,
        era: 'AD',
      },
      to: {
        year: 642,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 165.2',
          by: 'S. N. Haskell',
          text: 'It was in 632 that Caled, the lieutenant of the first caliph, began the conquest of Persia.',
        },
        prophecy: {
          verse: 'Revelation 9:2',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 284.6',
          by: 'Alexander Keith',
          text: 'spirit of the man, or rather of the times, that Caled,—the foremost leader of the Saracens, who was called the sword of God,—professed his',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Khalid ibn al-Walid, once a Meccan enemy of Mohammed, became the greatest general of the early caliphs, called the Sword of God. Under Abu Bakr he put down the Arab revolts and in 633 invaded Iraq, then held by Persia, before crossing the desert to Syria, where he led the Arabs to victory over the Byzantines at the Yarmuk in 636. Omar removed him from command, and he died at Homs about 642.',
    references: [
      {
        title: 'Khalid ibn al-Walid',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Khalid_ibn_al-Walid',
        read: '2026-12-21',
        note: 'Backs the context of Khalid, the sword of God, c. 585 AD–642 AD.',
      },
      {
        title: 'Khalid ibn al Walid',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Khalid-ibn-al-Walid',
        read: '2026-12-21',
        note: 'Backs the context of Khalid, the sword of God, c. 585 AD–642 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'chosroes-heraclius',
    name: 'Chosroes II and Heraclius',
    kind: 'battle',
    when: {
      from: {
        year: 602,
        era: 'AD',
      },
      to: {
        year: 628,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 459.5',
          by: 'Uriah Smith',
          text: 'The army of Heraclius and the fleet of Marcellinus either joined or seconded the imperial lieutenant',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 469.5',
          by: 'Uriah Smith',
          text: '“Constantinople was besieged, for the first time after the extinction of the Western empire, by Chosroes, the king of Persia.”',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.2',
          by: 'Uriah Smith',
          text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 164.1',
          by: 'S. N. Haskell',
          text: 'The rapid progress which attended the Saracen arms was due, in great measure, to the strife between the Romans and Chosroes, the head of the modern Persian Empire.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 13.2',
          by: 'James White',
          text: 'The army of Heraclius, and the fleet of Marcellinus, either joined or seconded the imperial lieutenant.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 31.3',
          by: 'James White',
          text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 144.2',
          by: 'Josiah Litch',
          text: 'The army of Heraclius, and the fleet of Marcellinus, either joined or seconded the imperial lieutenant.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 162.3',
          by: 'Josiah Litch',
          text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 243.5',
          by: 'Alexander Keith',
          text: 'The army of Heraclius, and the fleet of Marcellinus, either joined or seconded the imperial lieutenant.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 270.3',
          by: 'Alexander Keith',
          text: 'Speaking of the great assault on the eastern empire by Chosroes, and his consequent discomfiture by Heraclius, (the next point to which we come,)',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 274.3',
          by: 'Alexander Keith',
          text: 'Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 337.2',
          by: 'Alexander Keith',
          text: 'It had hitherto defied Goths, Persians, Avars, Saracens, and Turks.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Chosroes II, king of Sasanian Persia, used the murder of the emperor Maurice in 602 as cause for war, and his armies took Syria, Jerusalem in 614 with the true cross, and Egypt, while the Avars and Persians besieged Constantinople itself in 626. The emperor Heraclius, who had overthrown Phocas in 610, struck back through Armenia into Persia and won at Nineveh in 627; Chosroes was deposed and killed in 628. Both empires were left exhausted just before the Arab conquests.',
    references: [
      {
        title: 'Byzantine–Sasanian War of 602–628',
        source:
          'Wikipedia, https://en.wikipedia.org/wiki/Byzantine%E2%80%93Sasanian_War_of_602%E2%80%93628',
        read: '2026-12-21',
        note: 'Backs the context of Chosroes II and Heraclius, 602 AD–628 AD.',
      },
      {
        title: 'Heraclius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Heraclius',
        read: '2026-12-21',
        note: 'Backs the context of Chosroes II and Heraclius, 602 AD–628 AD.',
      },
      {
        title: 'Khosrow II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Khosrow_II',
        read: '2026-12-21',
        note: 'Backs the context of Chosroes II and Heraclius, 602 AD–628 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'phocas',
    name: 'Phocas and the title of universal bishop',
    kind: 'decree',
    when: {
      from: {
        year: 602,
        era: 'AD',
      },
      to: {
        year: 610,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 261.1',
          by: 'Uriah Smith',
          text: 'Phocas, in 606, suppressed the claim of the bishop of Constantinople, and vindicated that of the bishop of Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 274.4',
          by: 'Alexander Keith',
          text: '“ Under the reign of Phocas, (A. D. 611) the fortifications of Merdin, Dara, Amida, and Edessa were successively besieged, reduced, and destroyed by',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        dated: {
          words: 'A. D. 611',
          year: {
            year: 611,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'Phocas, a centurion, led a mutiny in 602, had the emperor Maurice and his sons killed and ruled the eastern empire with great cruelty until Heraclius overthrew him in 610. He was on good terms with Rome: about 607 he recognized the church of Rome as head of all the churches against the claims of the patriarch of Constantinople, and he gave the Pantheon to Pope Boniface IV to be a church. Some older writers took his decree as the start of the papal supremacy.',
    references: [
      {
        title: 'Phocas',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Phocas',
        read: '2026-12-21',
        note: 'Backs the context of Phocas and the title of universal bishop, 602 AD–610 AD.',
      },
      {
        title: 'Phocas',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Phocas',
        read: '2026-12-21',
        note: 'Backs the context of Phocas and the title of universal bishop, 602 AD–610 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Keith, quoting Gibbon, dates the sieges of Merdin, Dara, Amida and Edessa "under the reign of Phocas, (a. d. 611)" (SOT1 274.2).',
        reference:
          'Phocas was overthrown and killed by Heraclius in October 610; the Persian sieges of those fortresses ran from 603 to about 610.',
      },
    ],
  },
  {
    id: 'islam',
    name: 'Islam (Mohammedanism)',
    kind: 'founding',
    when: {
      from: {
        year: 610,
        era: 'AD',
      },
      to: {
        year: 1890,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 276.1',
          by: 'Uriah Smith',
          text: 'had intrenched themselves at St. Jean d’Acre, while swarms of Mussulmans gathered in the mountains of Samaria, ready to swoop down upon the French',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 291.4',
          by: 'Uriah Smith',
          text: 'Fanatical Moslems seem seized with a frenzy to destroy all the Armenian men and take their wives and children to slavery or a more lamentable fate.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 470.4',
          by: 'Uriah Smith',
          text: 'the Roman empire would not have opened a door for Mohammedanism, or for the progress of the Saracenic armed propagators of an imposture, though',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 473.2',
          by: 'Uriah Smith',
          text: 'which the winds, particularly from the southwest, diffuse in Arabia, Mohammedanism spread from thence its pestilential influence, — arose as suddenly and spread as',
        },
        prophecy: {
          verse: 'Revelation 9:2',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 474.2',
          by: 'Uriah Smith',
          text: 'skulls, and give them no quarter till they either turn Mohammedans or pay tribute.’',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.1',
          by: 'Uriah Smith',
          text: 'To assume the turban is proverbially to turn Mussulman.',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 478.5',
          by: 'Uriah Smith',
          text: 'Mohammed until near the close of the thirteenth century, the Mohammedans were divided into various factions under several leaders, with no general civil government',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 480.2',
          by: 'Uriah Smith',
          text: 'The first woe was to continue from the rise of Mohammedanism until the end of the five months.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.3',
          by: 'Uriah Smith',
          text: 'subverted, and her religion trampled in the dust by the Moslem conquerors.’',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 485.1',
          by: 'Uriah Smith',
          text: 'This supremacy of the Mohammedans over the Greeks was to continue, as already noticed, three hundred and ninety-one years and fifteen days.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 527.4',
          by: 'Uriah Smith',
          text: 'Mohammedanism is an effete system, which has ceased to be any important factor in the world’s progress.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 595.3',
          by: 'Uriah Smith',
          text: 'He declares he has preached among Jews, Turks, Mohammedans, Parsees, Hindoos, Chaldeans, Yeseedes, Syrians, Sabeans, to pashas, sheiks, shahs, the kings of Organtsh and',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
        cites: 'Scott',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 648.6',
          by: 'Uriah Smith',
          text: 'The millions of Mohammedans of Persia, Afghanistan, Toorkistan, and India will rush to the field of conquest in behalf of their religion.',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 732.2',
          by: 'Uriah Smith',
          text: 'Besides these 800,000,000 heathen, there are 110,000,000 Mohammedans and 240,000,000 of other false systems of religion, leaving only 100,000,000 nominal Protestants.',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 193.1',
          by: 'S. N. Haskell',
          text: 'This will again be seen in the Mohammedan work of the Middle Ages during the supremacy of the fourth beast.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 238.3',
          by: 'S. N. Haskell',
          text: 'God made use of the Moors who had accepted Mohammedanism to help deliver his people.',
        },
        prophecy: {
          verse: 'Daniel 11:33',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 244.1',
          by: 'S. N. Haskell',
          text: 'On the way he captured Malta, and then gained a victory over the Mohammedans of Egypt near the pyramids.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 245.3',
          by: 'S. N. Haskell',
          text: 'This new work of Satan came in the form of Mohammedanism, which to-day holds about one sixth of the world’s population in its grasp.',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 163.2',
          by: 'S. N. Haskell',
          text: 'This was the beginning of Islamism.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 165.2',
          by: 'S. N. Haskell',
          text: 'To every man was offered death, or the acceptance of the Mohammedan doctrine.',
        },
        prophecy: {
          verse: 'Revelation 9:2',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 169.2',
          by: 'S. N. Haskell',
          text: 'The crown worn by the Arab, was the turban which was unfurled when Mohammed became prince of Medina, and “to assume which is proverbially to turn Mussulman.”',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'A regular standing army of twenty-five thousand Moslems was organized by the son of Othman.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'The smoke from the “bottomless pit” beclouded the eastern sky, and the consideration of the Eastern Empire necessitates a study of Mohammedanism instead of Christianity.',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 220.2',
          by: 'S. N. Haskell',
          text: 'In the East, this flood was “smoke” from the “bottomless pit” in the form of Mohammedanism; in the West, it was the papacy.',
        },
        prophecy: {
          verse: 'Revelation 12:10',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 304.3',
          by: 'S. N. Haskell',
          text: 'was seated upon seven hills; but finally, the rise of Mohammedanism in the East so occupied the eastern division of the empire that Rome',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 339.1',
          by: 'S. N. Haskell',
          text: 'and the city itself is in the hands of the Mohammedans, the smoke of the bottomless pit.',
        },
        prophecy: {
          verse: 'Revelation 21',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 32.4',
          by: 'James White',
          text: 'the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators of an imposture, though',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 39.2',
          by: 'James White',
          text: 'The progress of the Mahometan religion diffused over this ample space a general resemblance of manners and opinions; the language and laws of the',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 40.4',
          by: 'James White',
          text: 'skulls, and give them no quarter till they either turn Mahometans or pay tribute.’',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 42.3',
          by: 'James White',
          text: 'of Gaul, from the civil and religious yoke of the Koran; that protected the majesty of Rome, and delayed the servitude of Constantinople; that',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 44.2',
          by: 'James White',
          text: 'To assume the turban is proverbial to turn Mussulman.',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 46.2',
          by: 'James White',
          text: 'were united in the successors of Mahomet; and if the Koran was the rule of their actions, they were the supreme judges and interpreters',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 50.5',
          by: 'James White',
          text: 'The first woe was to continue from the rise of Mahometanism until the end of the five months.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 54.2',
          by: 'James White',
          text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 164.1',
          by: 'Josiah Litch',
          text: 'the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators of an imposture, though',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 170.2',
          by: 'Josiah Litch',
          text: 'The progress of the Mahometan religion diffused over this ample space a general resemblance of manners and opinions: the language and laws of the',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 171.5',
          by: 'Josiah Litch',
          text: 'skulls, and give them no quarter till they either turn Mahometans or pay tribute.’',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 173.3',
          by: 'Josiah Litch',
          text: 'of Gaul, from the civil and religious yoke of the Koran; that protected the majesty of Rome, and delayed the servitude of Constantinople; that',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 175.4',
          by: 'Josiah Litch',
          text: 'To assume the turban, is proverbially to turn Mussulman.',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 178.2',
          by: 'Josiah Litch',
          text: 'were united in the successors of Mahomet; and if the Koran was the rule of their actions, they were the supreme judges and interpreters',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 185.2',
          by: 'Josiah Litch',
          text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Daubuz',
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 115.4',
          by: 'William Miller',
          text: 'Ottoman uniting under his government the four contending nations of Mahometans, which had long contended for the power during the reign of the Saracen',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 121.1',
          by: 'William Miller',
          text: 'a representation of the four nations that had embraced the Mahometan religion, and were now under the control of the Ottoman, viz., Turks, Tartars',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 113.2',
          by: 'Josiah Litch',
          text: 'armies of horsemen) which came out of the smoke, (the Mohammedan errors,) for the propagation of his religion, were to torment a certain nation',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 117.1',
          by: 'Josiah Litch',
          text: 'with certainty that the 9th chapter of Revelation predicts the Mohammedan government.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.4',
          by: 'Josiah Litch',
          text: 'That chapter is by general consent applied to the Mahometan Religion, and the Ottoman government, as arising out of the Mahomedan system.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 276.3',
          by: 'Alexander Keith',
          text: 'the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators of an imposture, though',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 302.3',
          by: 'Alexander Keith',
          text: 'The Turks, like the Saracens, adopted the moslem faith ; and the Sultans succeeded to the caliphs as the vicegerents of the prophet.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Islam was founded by Mohammed, who from about 610 preached at Mecca that he had received revelations from the one God, later gathered as the Koran. After his flight to Medina in 622 he built a community and state, and by his death in 632 most of Arabia followed him. Under the caliphs the Arabs conquered Syria, Persia, Egypt, North Africa and Spain within a century, and later the Turks carried Islam into Asia Minor and the Balkans.',
    references: [
      {
        title: 'Islam',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Islam',
        read: '2026-12-21',
        note: 'Backs the context of Islam (Mohammedanism), 610 AD–1890 AD.',
      },
      {
        title: 'Spread of Islam',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Spread_of_Islam',
        read: '2026-12-21',
        note: 'Backs the context of Islam (Mohammedanism), 610 AD–1890 AD.',
      },
      {
        title: 'Islam',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Islam',
        read: '2026-12-21',
        note: 'Backs the context of Islam (Mohammedanism), 610 AD–1890 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'hegira-622',
    name: 'The Hegira',
    kind: 'other',
    when: {
      from: {
        year: 622,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 278.3',
          by: 'Uriah Smith',
          text: 'Ottoman emperors to permit the caravans with the pilgrims for Mecca to have a free passage.”',
        },
        prophecy: {
          verse: 'Daniel 11:41',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 470.1',
          by: 'Uriah Smith',
          text: 'power, he received an epistle from an obscure citizen of Mecca, inviting him to acknowledge Mohammed as the apostle of God.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.1',
          by: 'Uriah Smith',
          text: 'When Mohammed entered Medina (A. D. 622), and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.6',
          by: 'Uriah Smith',
          text: 'In the battle of Ohud (the second which Mohammed fought) with the Koreish of Mecca (A. D. 624), ‘seven hundred of them were armed with cuirasses.’”',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 247.1',
          by: 'S. N. Haskell',
          text: 'the Turks who pass in caravans on their way to Mecca.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 162.2',
          by: 'S. N. Haskell',
          text: 'Near the close of the sixth century there was born in Mecca, of the princes of Arabia, a man who claimed direct descent from Ishmael, the son of Abraham.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 163.1',
          by: 'S. N. Haskell',
          text: 'Mohammed was acquainted with them all as he mingled in the thoroughfares of Mecca, and in his journeys to Damascus, and seaports of Syria.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 169.2',
          by: 'S. N. Haskell',
          text: 'The crown worn by the Arab, was the turban which was unfurled when Mohammed became prince of Medina, and “to assume which is proverbially to turn Mussulman.”',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 31.5',
          by: 'James White',
          text: 'power, he received an epistle from an obscure citizen of Mecca, inviting him to 32 acknowledge Mahomet as the apostle of God.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 39.1',
          by: 'James White',
          text: 'One hundred years after his flight from Mecca, the arms and the reign of his successors extended from India to the Atlantic Ocean.',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 40.4',
          by: 'James White',
          text: 'which they had kindled in every province; the camp of Medina was successively filled with the intrepid bands of the Saracens, who panted for',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 44.2',
          by: 'James White',
          text: 'When Mahomet entered Medina, (A. D. 622,) and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 45.4',
          by: 'James White',
          text: 'In the battle of Ohud (the second which Mahomet fought) with the Koreish of Mecca, (A.D. 624,) ‘seven hundred of them were armed with cuirasses.’',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 163.2',
          by: 'Josiah Litch',
          text: 'power, he received an epistle from an obscure citizen of Mecca, inviting him to acknowledge Mahomet as the apostle of God.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 170.1',
          by: 'Josiah Litch',
          text: 'One hundred years after his flight from Mecca, the arms and the reign of his successors extended from India to the Atlantic Ocean.',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 171.5',
          by: 'Josiah Litch',
          text: 'which they had kindled in every province; the camp of Medina was successively filled with the intrepid bands of the Saracens, who panted for',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 175.4',
          by: 'Josiah Litch',
          text: 'When Mahomet entered Medina, (A. D. 622,) and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 176.5',
          by: 'Josiah Litch',
          text: 'In the battle of Ohud (the second which Mahomet fought) with the Koreish of Mecca, (A. D. 624.) ‘seven hundred of them were armed with cuirasses.’',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 275.5',
          by: 'Alexander Keith',
          text: 'power, he received an epistle from an obscure citizen of Mecca, inviting him to acknowledge Mahomet as the apostle of God.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 307.2',
          by: 'Alexander Keith',
          text: 'But the mantle of the false prophet of Mecca was a martial cloak; and with it a sword was given, and peace was to be still taken from the earth.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In 622 Mohammed and his followers left Mecca, where the Quraysh, the city's ruling tribe, opposed him, and went to Yathrib, renamed Medina. The Hegira, the emigration, marks the beginning of the Muslim calendar. From Medina Mohammed fought the Quraysh, losing at Uhud in 625, and took Mecca in 630, making its shrine the Kaaba the center of Islam.",
    references: [
      {
        title: 'Hijrah',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Hijrah',
        read: '2026-12-21',
        note: 'Backs the context of The Hegira, 622 AD.',
      },
      {
        title: 'Hijrah Islam',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Hijrah-Islam',
        read: '2026-12-21',
        note: 'Backs the context of The Hegira, 622 AD.',
      },
    ],
    differs: [],
    landmark: 'hegira-622',
  },
  {
    id: 'abu-bakr',
    name: 'Abu Bakr',
    kind: 'reign',
    when: {
      from: {
        year: 632,
        era: 'AD',
      },
      to: {
        year: 634,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 474.1',
          by: 'Uriah Smith',
          text: 'death of Mohammed, he was succeeded in the command by Abubeker, A. D. 632, who, as soon as he had fairly established his authority',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 166.1',
          by: 'S. N. Haskell',
          text: 'Arabia were gathered for the conquest of Syria, the caliph Abubeker instructed the chiefs of the army as follows: “When you fight the battles',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 40.3',
          by: 'James White',
          text: 'death of Mahomet, he was succeeded in the command by Abubeker, A. D. 632, who, as soon as he had fairly established his authority',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 171.4',
          by: 'Josiah Litch',
          text: 'death of Mahomet, he was succeeded in the command by Abubeker, A. D. 632; who, as soon as he had fairly established his authority',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 289.2',
          by: 'Alexander Keith',
          text: 'No sooner had Abubeker (A. D. 632) restored the unity of faith and government, than he despatched a circular letter to the Arabian tribes.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        dated: {
          words: 'A. D. 632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
    ],
    context:
      "Abu Bakr, Mohammed's father-in-law and earliest follower, became the first caliph when the prophet died in 632. He put down the revolts of the Arab tribes, and then sent armies into Syria and Iraq, with orders, as reported, to spare women, children, fruit trees and the monks in their cells. He died in 634, and Omar continued the conquests.",
    references: [
      {
        title: 'Abu Bakr',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Abu_Bakr',
        read: '2026-12-21',
        note: 'Backs the context of Abu Bakr, 632 AD–634 AD.',
      },
      {
        title: 'Abu Bakr',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Abu-Bakr',
        read: '2026-12-21',
        note: 'Backs the context of Abu Bakr, 632 AD–634 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'saracens',
    name: 'The Saracens and the Arab conquests',
    kind: 'power',
    when: {
      from: {
        year: 632,
        era: 'AD',
      },
      to: {
        year: 1258,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 278.3',
          by: 'Uriah Smith',
          text: 'On this passage Adam Clarke has the following note: “These and other Arabians, they [the Turks] have never been able to subdue.',
        },
        prophecy: {
          verse: 'Daniel 11:41',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
        cites: 'Clarke',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 280.4',
          by: 'Uriah Smith',
          text: 'and the Ethiopians,” “the Cushim,” says Dr. Clarke, “the unconquered Arabs,” who have sought the friendship of the Turks, and many of whom are',
        },
        prophecy: {
          verse: 'Daniel 11:43',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
        cites: 'Clarke',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 469.3',
          by: 'Uriah Smith',
          text: 'sixth trumpets, or the first and second woes, to the Saracens and Turks.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 473.4',
          by: 'Uriah Smith',
          text: 'filled the world with darkness and delusion; and swarms of Saracens, like locusts, overspread the earth, and speedily extended their ravages over the Roman',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 474.1',
          by: 'Uriah Smith',
          text: 'his authority and government, despatched a circular letter to the Arabian tribes, from which the following is an extract: —',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 476.4',
          by: 'Uriah Smith',
          text: 'all that they held dear constantly endangered, and the savage Saracens domineered over them, or left them only to a momentary repose, ever liable',
        },
        prophecy: {
          verse: 'Revelation 9:6',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 476.6',
          by: 'Uriah Smith',
          text: '“The Arabian horse takes the lead throughout the world; and skill in horsemanship is the art and science of Arabia.',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.4',
          by: 'Uriah Smith',
          text: 'The Arabs, unlike other men, had their hair as the hair of women, or uncut, as their practice is recorded by Pliny and others.',
        },
        prophecy: {
          verse: 'Revelation 9:8',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.6',
          by: 'Uriah Smith',
          text: 'The Breastplate. — “The cuirass (or breastplate) was in use among the Arabs in the days of Mohammed.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 478.6',
          by: 'Uriah Smith',
          text: 'Seignior, as he is indifferently called, is also 479 Supreme Caliph, or high priest, uniting in his person the highest spiritual dignity with the',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 480.3',
          by: 'Uriah Smith',
          text: 'These sultanies were situated at Aleppo, Iconium, Damascus, and Bagdad.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 481.6',
          by: 'Uriah Smith',
          text: 'blood of 130,000 Christians was a grateful sacrifice to the Arabian Prophet.”',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.2',
          by: 'Uriah Smith',
          text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 487.4',
          by: 'Uriah Smith',
          text: 'The hordes of Saracens and Turks were let loose as a scourge and punishment upon apostate Christendom.',
        },
        prophecy: {
          verse: 'Revelation 9:20',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 533.1',
          by: 'Uriah Smith',
          text: 'The symbols brought to view in Revelation 9, all are agreed in applying to the Saracens and Turks.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 594.4',
          by: 'Uriah Smith',
          text: '“The Arabs of this place have a book called ‘Seera,’ which treats of the second coming of Christ, and his reign in glory!',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 690.3',
          by: 'Uriah Smith',
          text: '2, it is applied to the barren wastes of the Arabian desert, and in Romans 10:7, to the grave; but the passage which specially',
        },
        prophecy: {
          verse: 'Revelation 20:1',
          symbol: 'The thousand years',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 78.3',
          by: 'S. N. Haskell',
          text: 'Cretes and Arabians, we do hear them speak in our tongues the wonderful works of God.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 164.1',
          by: 'S. N. Haskell',
          text: 'The Arabs, or the Saracens, had never exercised any influence in the earth.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 165.2',
          by: 'S. N. Haskell',
          text: 'In using this one figure the divine historian tells the whole story of the Saracen conquest.',
        },
        prophecy: {
          verse: 'Revelation 9:2',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 166.2',
          by: 'S. N. Haskell',
          text: 'Syria was soon wholly in the hands of the Saracens.',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 169.2',
          by: 'S. N. Haskell',
          text: 'The failure of the Arabs to capture Constantinople during these years was due to the absence of a centralized government; for the Saracens were',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 171.2',
          by: 'S. N. Haskell',
          text: 'This character might in truth be imputed to the Arab caliphs, who directed the armies for so many years after the death of Mohammed',
        },
        prophecy: {
          verse: 'Revelation 9:11',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'The Turkish power had been bound, in a measure, by Rome; for as long as Rome held Constantinople, the Saracen power was limited in the East.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 292.3',
          by: 'S. N. Haskell',
          text: 'In the ways hast thou sat for them, as the Arabian in the wilderness; and thou hast polluted the land with thy whoredoms and with thy wickedness.',
        },
        prophecy: {
          verse: 'Revelation 17:5',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 303.1',
          by: 'S. N. Haskell',
          text: 'It shall never be inhabited, neither shall it be dwelt in from generation to generation: neither shall the Arabian pitch tent there; neither shall the shepherds make their fold there.',
        },
        prophecy: {
          verse: 'Revelation 18:4',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 30.3',
          by: 'James White',
          text: 'sixth trumpets, or the first and second wo, to the Saracens and Turks.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 38.2',
          by: 'James White',
          text: 'filled the world with darkness and delusion; and swarms of Saracens, like locusts, overspread the earth, and speedily extended their ravages over the Roman',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 40.3',
          by: 'James White',
          text: 'his authority and government, despatched a circular letter to the Arabian tribes, of which the following is an extract:—“This is to acquaint you that',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 43.2',
          by: 'James White',
          text: 'that they held dear constantly endangered; and when the savage Saracens domineered over them, or left them only to a momentary repose, ever liable',
        },
        prophecy: {
          verse: 'Revelation 9:6',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 43.4',
          by: 'James White',
          text: 'English 44 breed, is derived from a mixture of the Arabian blood; the Bedouins preserve with superstitious care the honors and the memory of',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 45.2',
          by: 'James White',
          text: 'The Arabs, unlike to other men, had their hair as the hair of women, or uncut, as their practice is recorded by Pliny and others.',
        },
        prophecy: {
          verse: 'Revelation 9:8',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 45.4',
          by: 'James White',
          text: '“The cuirass (or breastplate) was in use among the Arabs in the days of Mahomet.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 46.2',
          by: 'James White',
          text: 'of Mahomet expired with their lives: and the chiefs or emirs of the Arabian tribes left behind in the desert the spirit of equality',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 52.3',
          by: 'James White',
          text: 'blood of 130,000 Christians was a grateful sacrifice to the Arabian prophet.”',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 64.4',
          by: 'James White',
          text: 'Confiding in the valor of his Arab army, and in the strength of the fortifications which defend his capital, he seems determined to abide',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 161.3',
          by: 'Josiah Litch',
          text: 'sixth trumpets, or the first and second wo, to the Saracens and Turks.’',
        },
        prophecy: {
          verse: 'Revelation 8:13',
          symbol: 'Woe, woe, woe',
          links: ['woe-angel'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 163.2',
          by: 'Josiah Litch',
          text: '“It is thus,” exclaimed the Arabian prophet, “that God will tear the kingdom, and reject the supplication of Chosroes.”',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 169.3',
          by: 'Josiah Litch',
          text: 'filled the world with darkness and delusion; and swarms of Saracens, like locusts, overspread the earth, 170 and speedily extended their ravages over the',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 171.4',
          by: 'Josiah Litch',
          text: 'his authority and government, despatched a circular letter to the Arabian tribes, of which the following is an extract:—“This is to acquaint you that',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 174.2',
          by: 'Josiah Litch',
          text: 'that they held dear constantly endangered; and when the savage Saracens domineered over them, or left them only to a momentary repose, ever liable',
        },
        prophecy: {
          verse: 'Revelation 9:6',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 175.2',
          by: 'Josiah Litch',
          text: 'the English breed, is derived from a mixture of the Arabian blood; the Bedouins preserve with superstitious care the honors and the memory of',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 176.3',
          by: 'Josiah Litch',
          text: 'The Arabs, unlike to other men, had their hair as the hair of women, or uncut, as their practice is recorded by Pliny and others.',
        },
        prophecy: {
          verse: 'Revelation 9:8',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 176.5',
          by: 'Josiah Litch',
          text: '“The cuirass (or breastplate) was in use among the Arabs in the days of Mahomet.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 178.2',
          by: 'Josiah Litch',
          text: 'of Mahomet expired with their lives: and the chiefs or emirs of the Arabian tribes left behind in the desert the spirit of equality',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 183.5',
          by: 'Josiah Litch',
          text: 'blood of 130,000 Christians was a grateful sacrifice to the Arabian prophet.”',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 196.2',
          by: 'Josiah Litch',
          text: 'Confiding in the valor of his Arab army, and in the strength of the fortifications which defend his capital, he seems determined to abide',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'review-1860',
          ref: 'ARSH May 29,  1860, page 4.38',
          by: 'Uriah Smith',
          text: 'This was fulfilled by the Saracens.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 115.4',
          by: 'William Miller',
          text: 'The fifth trumpet alludes to the rise of the Turkish empire under Ottoman, at the downfall of the Saracens.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 121.1',
          by: 'William Miller',
          text: 'now under the control of the Ottoman, viz., Turks, Tartars, Arabs, and Saracens.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 221.3',
          by: 'Alexander Keith',
          text: 'sixth trumpets, or the first and second woe, characterise the Saracen and Turkish power.',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 272.5',
          by: 'Alexander Keith',
          text: 'sixth trumpets, or the first and second woe, to the Saracens and Turks.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 302.3',
          by: 'Alexander Keith',
          text: 'The Turks, like the Saracens, adopted the moslem faith ; and the Sultans succeeded to the caliphs as the vicegerents of the prophet.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "After Mohammed's death the Arabs, called Saracens by the Christians, burst out of Arabia under the caliphs. Within a century they took Syria, Iraq, Persia, Egypt, North Africa and Spain, twice besieged Constantinople, and were stopped in France at Tours in 732. The Abbasid caliphs ruled from Baghdad from 762, but their empire broke into many states, and the Mongols sacked Baghdad and ended the caliphate there in 1258.",
    references: [
      {
        title: 'Early Muslim conquests',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Early_Muslim_conquests',
        read: '2026-12-21',
        note: 'Backs the context of The Saracens and the Arab conquests, 632 AD–1258 AD.',
      },
      {
        title: 'Abbasid Caliphate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Abbasid_Caliphate',
        read: '2026-12-21',
        note: 'Backs the context of The Saracens and the Arab conquests, 632 AD–1258 AD.',
      },
      {
        title: 'Arab conquests',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Arab-conquests',
        read: '2026-12-21',
        note: 'Backs the context of The Saracens and the Arab conquests, 632 AD–1258 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'ajnadayn-634',
    name: 'Battle of Ajnadayn',
    kind: 'battle',
    when: {
      from: {
        year: 634,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 45.4',
          by: 'James White',
          text: 'imperial army of seventy thousand men, on the plain of Aiznadin, (A. D. 633,) the spoil taken by the Saracens ‘was inestimable; many banners',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 633',
          year: {
            year: 633,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 176.5',
          by: 'Josiah Litch',
          text: 'imperial army of seventy thousand men, on the plain of Aiznadin, (A. D. 633,) the spoil taken by the Saracens ‘was inestimable; many banners',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 633',
          year: {
            year: 633,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 295.5',
          by: 'Alexander Keith',
          text: 'imperial army of seventy thousand men, on the plain of Aiznadin, (A. D. 633,) the spoil taken by the Saracens “ was inestimable',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        dated: {
          words: 'A. D. 633',
          year: {
            year: 633,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'At Ajnadayn in southern Palestine, in July 634, the Arab armies gathered under Khalid ibn al-Walid defeated a Byzantine army, the first great pitched battle between them. It opened Palestine and Syria to the conquest completed at the Yarmuk in 636. Gibbon, following earlier writers, dates it 633 and swells the imperial army to seventy thousand.',
    references: [
      {
        title: 'Battle of Ajnadayn',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Ajnadayn',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Ajnadayn, 634 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Litch and James White, quoting Gibbon, date the defeat of the imperial army on the plain of Aiznadin A. D. 633.',
        reference: 'Modern historians date the battle of Ajnadayn to July 634.',
      },
    ],
  },
  {
    id: 'qadisiyyah-636',
    name: 'Battle of Qadisiyyah',
    kind: 'battle',
    when: {
      from: {
        year: 636,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 45.6',
          by: 'James White',
          text: 'The periods of the battle of Cadesia were distinguished by their peculiar appellations.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 177.2',
          by: 'Josiah Litch',
          text: 'The periods of the battle of Cadesia were distinguished by their peculiar appellations.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 296.2',
          by: 'Alexander Keith',
          text: 'The periods of the battle of Cadesia were distinguished by their peculiar appellations.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      "Near al-Qadisiyyah, south of later Kufa in Iraq, an Arab army under Sa'd ibn Abi Waqqas met the army of Sasanian Persia under the general Rostam in a battle of several days, usually dated to 636 or 637. The Persians were routed and Rostam killed, and the Arabs took the Persian capital Ctesiphon soon after. The battle opened the way to the fall of the Persian empire, completed after Nahavand in 642.",
    references: [
      {
        title: 'Battle of al-Qadisiyyah',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_al-Qadisiyyah',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Qadisiyyah, 636 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'yarmuk-636',
    name: 'Battle of the Yarmuk',
    kind: 'battle',
    when: {
      from: {
        year: 636,
        era: 'AD',
        date: '08-20',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 299.3',
          by: 'Alexander Keith',
          text: 'The battle of Yermuck was fought A. D. 636.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        dated: {
          words: 'A. D. 636',
          year: {
            year: 636,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'In August 636 an Arab army under Khalid ibn al-Walid and Abu Ubayda destroyed a large Byzantine army by the river Yarmuk, a tributary of the Jordan, after several days of battle. Heraclius gave up Syria, reportedly bidding it farewell, and Jerusalem surrendered to the caliph Omar about 637. The battle decided the Arab conquest of Syria and Palestine.',
    references: [
      {
        title: 'Battle of the Yarmuk',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_the_Yarmuk',
        read: '2026-12-21',
        note: 'Backs the context of Battle of the Yarmuk, 636 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'arab-egypt-africa',
    name: 'The Arabs take Egypt and North Africa',
    kind: 'invasion',
    when: {
      from: {
        year: 639,
        era: 'AD',
      },
      to: {
        year: 709,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 167.1',
          by: 'S. N. Haskell',
          text: 'In 638 the conquest of Egypt was begun.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        dated: {
          words: '638',
          year: {
            year: 638,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 37.4',
          by: 'James White',
          text: 'The Greeks of Egypt, whose numbers could scarcely equal a tenth of the nation, were overwhelmed by the universal defection.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 169.1',
          by: 'Josiah Litch',
          text: 'The Greeks of Egypt, whose numbers could scarcely equal a tenth of the nation, were overwhelmed by the universal defection.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 290.4',
          by: 'Alexander Keith',
          text: 'After the conquest of Spain, when the Saracens, having passed the Pyrenees, “proceeded',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'In 639 the Arab general Amr ibn al-As invaded Egypt with a small army; he defeated the eastern Roman forces at Heliopolis in 640 and took Alexandria by treaty in 641 and again in 646, after a Roman fleet had briefly recovered it. Under the caliph Othman the Arabs pushed west along the African coast from 647, and after long fighting with the Romans and the Berber peoples, whom older writers called Moors, they took Carthage in 698 and reached the Atlantic. In 711 an army of Berbers under Tariq crossed the strait that bears his name, Gibraltar, and overthrew the Visigothic kingdom of Spain.',
    references: [
      {
        title: 'Muslim conquest of Egypt',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Muslim_conquest_of_Egypt',
        read: '2026-12-21',
        note: 'Backs the context of The Arabs take Egypt and North Africa, 639 AD–709 AD.',
      },
      {
        title: 'Muslim conquest of the Maghreb',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Muslim_conquest_of_the_Maghreb',
        read: '2026-12-21',
        note: 'Backs the context of The Arabs take Egypt and North Africa, 639 AD–709 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          "Haskell dates the beginning of the conquest of Egypt to 638 and Othman's attempt on Africa to 647.",
        reference:
          'Amr ibn al-As entered Egypt in December 639; the first Arab raid into Africa under Othman was in 647.',
      },
    ],
  },
  {
    id: 'uthman',
    name: 'Caliph Othman',
    kind: 'reign',
    when: {
      from: {
        year: 644,
        era: 'AD',
      },
      to: {
        year: 656,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 167.1',
          by: 'S. N. Haskell',
          text: 'from the Nile to the Atlantic, was attempted by the caliph Othman in 647; but the Moors were not conquered until the beginning of',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        dated: {
          words: '647',
          year: {
            year: 647,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'Uthman, of the Umayyad clan of Mecca, was the third caliph, from 644 to 656. Under him the Arabs completed the conquest of Persia and pushed into North Africa, beginning in 647, and he had an authoritative text of the Koran compiled. Accused of favoring his kinsmen, he was murdered by rebels in Medina, which began the first civil war of Islam.',
    references: [
      {
        title: 'Uthman',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Uthman',
        read: '2026-12-21',
        note: 'Backs the context of Caliph Othman, 644 AD–656 AD.',
      },
      {
        title: 'Uthman ibn Affan',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Uthman-ibn-Affan',
        read: '2026-12-21',
        note: 'Backs the context of Caliph Othman, 644 AD–656 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'umayyads',
    name: 'The Umayyad caliphs',
    kind: 'reign',
    when: {
      from: {
        year: 661,
        era: 'AD',
      },
      to: {
        year: 750,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 39.2',
          by: 'James White',
          text: 'Under the last of the Ommiades, the Arabic empire extended two hundred days’ journey from east to west, from the confines of Tartary and',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 170.2',
          by: 'Josiah Litch',
          text: 'Under the last of the Ommiades, the Arabic empire extended two hundred days’ journey from east to west, from the confines of Tartary and',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 286.3',
          by: 'Alexander Keith',
          text: 'Under the last of the Ommiades, the Arabic empire extended two hundred days’ journey from east to west, from the confines of Tartary and',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'The Umayyad family of Mecca held the caliphate from 661, ruling from Damascus. Under them the Arab empire reached its widest extent, from Spain and Morocco across North Africa, Egypt, Syria, Iraq and Persia to the Indus and Central Asia, where Ferghana was reached. In 750 the Abbasids overthrew them and moved the capital to Baghdad; a survivor of the house founded the emirate of Cordova in Spain.',
    references: [
      {
        title: 'Umayyad Caliphate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Umayyad_Caliphate',
        read: '2026-12-21',
        note: 'Backs the context of The Umayyad caliphs, 661 AD–750 AD.',
      },
      {
        title: 'Umayyad dynasty',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Umayyad-dynasty',
        read: '2026-12-21',
        note: 'Backs the context of The Umayyad caliphs, 661 AD–750 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'greek-fire',
    name: 'Greek fire and the Arab sieges of Constantinople',
    kind: 'battle',
    when: {
      from: {
        year: 674,
        era: 'AD',
      },
      to: {
        year: 718,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 168.1',
          by: 'S. N. Haskell',
          text: 'But they had underestimated the strength of the fortress, and were dismayed by the use of fire, recently introduced into Grecian warfare.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 53.1',
          by: 'James White',
          text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 184.3',
          by: 'Josiah Litch',
          text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 343.2',
          by: 'Alexander Keith',
          text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Greek fire was an incendiary liquid that the eastern Roman navy sprayed from siphons on the prows of its ships; it burned on water and could hardly be put out. Tradition credits its invention to Kallinikos, an architect who fled to Constantinople from Syria about 672, and its formula was kept a state secret so closely that it is still not known. It helped break the Arab blockades of Constantinople in the 670s and the great Umayyad siege by land and sea in 717 and 718, after which the caliphs never again came so near to taking the city. Writers on the fifth trumpet cite these failures as the limit set on the Saracen locusts, who could torment but not kill the empire.',
    references: [
      {
        title: 'Greek fire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Greek_fire',
        read: '2026-12-21',
        note: 'Backs the context of Greek fire and the Arab sieges of Constantinople, 674 AD–718 AD.',
      },
      {
        title: 'Siege of Constantinople (717–718)',
        source:
          'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Constantinople_(717%E2%80%93718)',
        read: '2026-12-21',
        note: 'Backs the context of Greek fire and the Arab sieges of Constantinople, 674 AD–718 AD.',
      },
      {
        title: 'Siege of Constantinople (674–678)',
        source:
          'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Constantinople_(674%E2%80%93678)',
        read: '2026-12-21',
        note: 'Backs the context of Greek fire and the Arab sieges of Constantinople, 674 AD–718 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'moorish-spain',
    name: 'The Moors in Spain and their learning',
    kind: 'power',
    when: {
      from: {
        year: 711,
        era: 'AD',
      },
      to: {
        year: 1492,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 238.3',
          by: 'S. N. Haskell',
          text: 'God made use of the Moors who had accepted Mohammedanism to help deliver his people.',
        },
        prophecy: {
          verse: 'Daniel 11:33',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 167.1',
          by: 'S. N. Haskell',
          text: 'It was from Toledo, Salerno, and other Spanish centers of learning, that the light of scientific knowledge shone into the darkness of Europe during',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 232.1',
          by: 'S. N. Haskell',
          text: 'century; the last public execution for conscience sake was in Seville, Spain, in 1776; and in 1798, the closing year of the forty and',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
        dated: {
          words: '1776',
          year: {
            year: 1776,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 39.2',
          by: 'James White',
          text: 'the Koran were studied with equal devotion at Sarmacand and Seville: the Moor and the Indian embraced as countrymen and brothers in the pilgrimage',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 170.2',
          by: 'Josiah Litch',
          text: 'Koran were studied with equal devotion at 171 Sarmacand and Seville: the Moor and the Indian embraced as countrymen and brothers in the pilgrimage',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 286.3',
          by: 'Alexander Keith',
          text: 'the Koran were studied with equal devotion at Sarmacand and Seville: the Moor and the Indian embraced as countrymen and brothers in the pilgrimage',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Arab and Berber armies crossed the Strait of Gibraltar in 711 and took most of Spain, which as al-Andalus became a center of Islamic culture under the caliphs of Cordoba. Its scholars kept and extended Greek science, medicine and philosophy, and after the Christians took Toledo in 1085 its translators turned Arabic works into Latin for the rest of Europe. The medical school of Salerno, in southern Italy, drew on the same learning. The last Moorish kingdom, Granada, fell to Ferdinand and Isabella in 1492.',
    references: [
      {
        title: 'Al-Andalus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Al-Andalus',
        read: '2026-12-21',
        note: 'Backs the context of The Moors in Spain and their learning, 711 AD–1492 AD.',
      },
      {
        title: 'Toledo School of Translators',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Toledo_School_of_Translators',
        read: '2026-12-21',
        note: 'Backs the context of The Moors in Spain and their learning, 711 AD–1492 AD.',
      },
      {
        title: 'Schola Medica Salernitana',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Schola_Medica_Salernitana',
        read: '2026-12-21',
        note: 'Backs the context of The Moors in Spain and their learning, 711 AD–1492 AD.',
      },
    ],
    differs: [
      {
        pioneer: 'Haskell names Salerno among "Spanish centers of learning" (SSP 167.1).',
        reference:
          'Salerno is in southern Italy, near Naples; its medical school drew on Arabic learning but was not in Spain.',
      },
    ],
  },
  {
    id: 'iconoclasm',
    name: 'The controversy over images',
    kind: 'other',
    when: {
      from: {
        year: 726,
        era: 'AD',
      },
      to: {
        year: 843,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 405.3',
          by: 'Uriah Smith',
          text: 'Hence also the celibacy of priests, the worship of images and relics, which in process of time almost utterly destroyed the Christian religion, or',
        },
        prophecy: {
          verse: 'Revelation 6:5',
          symbol: 'The third seal: the black horse',
          links: ['seven-seals'],
        },
        cites: 'Mosheim',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 439.5',
          by: 'Uriah Smith',
          text: 'The worshiper of images could say, This idol before me is my god; his name is god, and these are his precepts.',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 487.3',
          by: 'Uriah Smith',
          text: 'wood, may find a fulfillment in the saint worship and image worship of the Roman Catholic Church; while of murders, sorceries (pretended miracles through',
        },
        prophecy: {
          verse: 'Revelation 9:20',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 29.1',
          by: 'James White',
          text: 'more appropriately pertaining to other prophecies, the defence of the worship of images first brought the spiritual and temporal powers of the pope and',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 160.2',
          by: 'Josiah Litch',
          text: 'more appropriately pertaining to other prophecies, the defence of the worship of images first brought the spiritual and temporal powers of the pope and',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 268.4',
          by: 'Alexander Keith',
          text: 'more appropriately pertaining to other prophecies, the defence of the worship of images first brought the spiritual and temporal powers of the pope and',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In 726 or 730 the eastern emperor Leo III began to forbid the veneration of icons, the painted images of Christ and the saints, and his son Constantine V pressed the ban hard. The popes of Rome condemned the emperors' policy, and the quarrel helped loosen Rome's ties to Constantinople and turn the popes toward the Franks for protection. The second council of Nicaea in 787 restored images, a second ban followed under Leo V, and in 843 the empress Theodora restored them for good, an event the eastern church still keeps as the Triumph of Orthodoxy.",
    references: [
      {
        title: 'Byzantine Iconoclasm',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Byzantine_Iconoclasm',
        read: '2026-12-21',
        note: 'Backs the context of The controversy over images, 726 AD–843 AD.',
      },
      {
        title: 'iconoclasm Christianity',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/topic/iconoclasm-Christianity',
        read: '2026-12-21',
        note: 'Backs the context of The controversy over images, 726 AD–843 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'tours-732',
    name: 'Battle of Tours',
    kind: 'battle',
    when: {
      from: {
        year: 732,
        era: 'AD',
        date: '10-10',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 246.1',
          by: 'S. N. Haskell',
          text: 'and for a time all Europe was threatened, but the battle of Tours (732) stopped the progress of the conquerors.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: '732',
          year: {
            year: 732,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 167.1',
          by: 'S. N. Haskell',
          text: 'd., the onward progress of the Saracens was checked by Charles Martel, in the battle of Tours, in France, and relinquishing the hope of',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 287.3',
          by: 'Alexander Keith',
          text: 'to the flames: and the tutelary saints, both Hilary of Poitiers and Martin of Tours, forgot their miraculous powers in the defence of their',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'In October 732, between Tours and Poitiers in western France, the Frankish mayor of the palace Charles Martel defeated an Arab and Berber army that had crossed the Pyrenees from Spain under Abd al-Rahman, the governor of al-Andalus, who was killed. The battle stopped the Muslim raids into the heart of Gaul, and later writers, Gibbon among them, made it the turning point that kept Europe Christian. Muslim forces held parts of southern France for some decades more, until the Franks took Narbonne in 759.',
    references: [
      {
        title: 'Battle of Tours',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Tours',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Tours, 732 AD.',
      },
      {
        title: 'Battle of Tours 732',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Tours-732',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Tours, 732 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'abbasids',
    name: 'The Abbasid caliphs and their rivals',
    kind: 'reign',
    when: {
      from: {
        year: 750,
        era: 'AD',
      },
      to: {
        year: 1258,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 298.3',
          by: 'Alexander Keith',
          text: 'The Abassides,” (who first ascended the throne of the caliphs about the middle of the eighth century) “ were impoverished by the multitude of their wants and their contempt of economy.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 307.4',
          by: 'Alexander Keith',
          text: 'Mahmud the Gaznevide had declared himself in favour of Abas; and had treaded with indignity the robe of honour which was presented by the Fatimite ambassador.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Abbasids, descendants of Mohammed's uncle Abbas of the clan of Hashim, overthrew the Umayyads in 750 and built Baghdad as their capital. Their power declined from the ninth century: after al-Radi, who died in 940, the caliphs lost real rule, and the Buyids, a Daylamite dynasty from Persia, held Baghdad from 945 until the Seljuks displaced them in 1055. A rival Shiite caliphate, the Fatimids, ruled Egypt from Cairo from 969 to 1171. The Abbasid line at Baghdad ended when the Mongols took the city in 1258.",
    references: [
      {
        title: 'Abbasid Caliphate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Abbasid_Caliphate',
        read: '2026-12-21',
        note: 'Backs the context of The Abbasid caliphs and their rivals, 750 AD–1258 AD.',
      },
      {
        title: 'Buyid dynasty',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Buyid_dynasty',
        read: '2026-12-21',
        note: 'Backs the context of The Abbasid caliphs and their rivals, 750 AD–1258 AD.',
      },
      {
        title: 'Fatimid Caliphate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fatimid_Caliphate',
        read: '2026-12-21',
        note: 'Backs the context of The Abbasid caliphs and their rivals, 750 AD–1258 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'vicarius-filii-dei',
    name: 'Vicarius Filii Dei',
    kind: 'other',
    when: {
      from: {
        year: 750,
        era: 'AD',
      },
      to: {
        year: 1890,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 136.3',
          by: 'Uriah Smith',
          text: 'Look at a few of the pope’s self-accepted titles: “Vicegerent of the Son of God,” “Our Lord God, the Pope,” “Another God upon earth,”',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 579.5',
          by: 'Uriah Smith',
          text: 'This number, some attempt to find in the word Lateinos, the “Latin” kingdom.',
        },
        prophecy: {
          verse: 'Revelation 13:18',
          symbol: 'The number of the beast',
          links: ['sea-beast', 'rome-666'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 243.2',
          by: 'S. N. Haskell',
          text: 'is acknowledged as the vicegerent of the Son of God (Vicarius Filii Dei), in his name carries the number six hundred and sixty-six, for',
        },
        prophecy: {
          verse: 'Revelation 13:16',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
    ],
    context:
      'Vicarius Filii Dei, "vicar of the Son of God", is a Latin title for the pope found in the forged Donation of Constantine of the eighth century and used in some medieval and later writings; the usual titles were vicar of Peter and, from the thirteenth century, vicar of Christ. Its Roman numeral letters add to 666, a reckoning popular with Protestant writers from the 1600s; claims that it was set on the papal tiara are not borne out. Irenaeus in the second century had proposed the Greek word Lateinos.',
    references: [
      {
        title: 'Vicarius Filii Dei',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vicarius_Filii_Dei',
        read: '2026-12-21',
        note: 'Backs the context of Vicarius Filii Dei, 750 AD–1890 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'charlemagne',
    name: 'Charlemagne',
    kind: 'reign',
    when: {
      from: {
        year: 768,
        era: 'AD',
      },
      to: {
        year: 814,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 66.2',
          by: 'Uriah Smith',
          text: 'Charlemagne tried it.',
        },
        prophecy: {
          verse: 'Daniel 2:43',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 245.1',
          by: 'S. N. Haskell',
          text: 'He was proclaimed emperor in 1804, and, in imitation of Charlemagne, he received a crown from Pope Pius VII in Notre Dame.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 29.1',
          by: 'James White',
          text: 'In the year of our Lord 800, the pope conferred on Charlemagne the title of emperor of the Romans.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 160.2',
          by: 'Josiah Litch',
          text: 'In the year of our Lord 800, the pope conferred on Charlemagne the title of emperor of the Romans.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 269.2',
          by: 'Alexander Keith',
          text: 'the year of our Lord 800, the pope conferred on Charlemagne the title of emperor of the Romans.—That title was again transferred from the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 354.3',
          by: 'Alexander Keith',
          text: 'In western Europe the imperial title had revived in the race of Charlemagne, and he and his successors had greatly exalted and aggrandized the Roman hierarchy.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Charlemagne, king of the Franks from 768, conquered the Lombards in Italy, the Saxons of Germany and much of central Europe, uniting most of western Christendom under one ruler. On Christmas Day 800 Pope Leo III crowned him emperor in Rome, reviving the title in the West. His court at Aachen encouraged learning, but after his death in 814 his empire was divided among his grandsons and never reunited.',
    references: [
      {
        title: 'Charlemagne',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Charlemagne',
        read: '2026-12-21',
        note: 'Backs the context of Charlemagne, 768 AD–814 AD.',
      },
      {
        title: 'Charlemagne',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Charlemagne',
        read: '2026-12-21',
        note: 'Backs the context of Charlemagne, 768 AD–814 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'france',
    name: 'France',
    kind: 'power',
    when: {
      from: {
        year: 843,
        era: 'AD',
      },
      to: {
        year: 1890,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.1',
          by: 'Uriah Smith',
          text: 'era, this empire took in the whole south of Europe, France, England, the greater part of the Netherlands, Switzerland, and the south of Germany',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'The connection between these and some of the modern nations of Europe, is still traceable in the names, as England, Burgundy, Lombardy, France, etc.',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.2',
          by: 'Uriah Smith',
          text: 'A million of poor Waldenses perished in France; nine hundred thousand orthodox Christians were slain in less than thirty years after the institution of the order of the Jesuits.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 144.1',
          by: 'Uriah Smith',
          text: 'In the same year, France, by whose bayonets the pope was kept upon his throne, was crushed by Prussia, and the last prop was taken from under the papacy.',
        },
        prophecy: {
          verse: 'Daniel 7:27',
          symbol: 'The judgment and the kingdom given to the saints',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 255.3',
          by: 'Uriah Smith',
          text: 'to the time of the conversion of Clovis, king of France, A. D. 496, the French and other 256 nations of Western Rome were',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 264.2',
          by: 'Uriah Smith',
          text: 'there, as already noticed, the papacy was overthrown by the French, and has never since been able to wield the power it before possessed.',
        },
        prophecy: {
          verse: 'Daniel 11:35',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 265.1',
          by: 'Uriah Smith',
          text: 'A revolution exactly answering to this description did take place in France at the time indicated in the prophecy.',
        },
        prophecy: {
          verse: 'Daniel 11:36',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 268.2',
          by: 'Uriah Smith',
          text: '26, 1792, an open profession of atheism was made by the National Convention; and corresponding societies and atheistical clubs were everywhere fearlessly held in the French nation.',
        },
        prophecy: {
          verse: 'Daniel 11:37',
          symbol: 'The king that does according to his will',
          links: [],
        },
        cites: 'Smith’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 268.8',
          by: 'Uriah Smith',
          text: 'Did such a change occur in France at this time? — It did.',
        },
        prophecy: {
          verse: 'Daniel 11:38',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 271.4',
          by: 'Uriah Smith',
          text: 'The system of paganism which had been introduced into France, as exemplified in the worship of the idol set up in the person of',
        },
        prophecy: {
          verse: 'Daniel 11:39',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 273.4',
          by: 'Uriah Smith',
          text: 'calls for a conflict to spring up between Egypt and France, and Turkey and France, in 1798, which year, as we have seen, marked',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 278.2',
          by: 'Uriah Smith',
          text: 'The facts just stated relative to the campaign of the French against Turkey, and the repulse of the former at St. Jean d’Acre, were drawn chiefly from the Encyclopedia Americana.',
        },
        prophecy: {
          verse: 'Daniel 11:41',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 279.2',
          by: 'Uriah Smith',
          text: 'On the retreat of the French to Egypt, a Turkish fleet landed 18,000 men at Aboukir.',
        },
        prophecy: {
          verse: 'Daniel 11:42',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 280.3',
          by: 'Uriah Smith',
          text: '“History gives the following facts: When the French were driven out of Egypt, and the Turks took possession, the sultan permitted the Egyptians to',
        },
        prophecy: {
          verse: 'Daniel 11:43',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 281.2',
          by: 'Uriah Smith',
          text: 'England and France, it is true, soon came to the help of Turkey; but she went forth in the manner described, and as is',
        },
        prophecy: {
          verse: 'Daniel 11:44',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 282.2',
          by: 'Uriah Smith',
          text: 'And what are the facts? — In the war against France in 1798-1801, England and Russia assisted the sultan.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 414.4',
          by: 'Uriah Smith',
          text: 'Germany, Holland, France, Great Britain, and Ireland were all more or less agitated by the same great commotion of the elements.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 500.6',
          by: 'Uriah Smith',
          text: 'Did any kingdom, about 1798, manifest the same spirit? — Yes, France; in her national capacity she denied the being of God, and made war on the “Monarchy of heaven.”',
        },
        prophecy: {
          verse: 'Revelation 11:7',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 502.2',
          by: 'Uriah Smith',
          text: 'They would see what war infidel France had made on the Bible, but would not be led nationally to engage in the wicked work',
        },
        prophecy: {
          verse: 'Revelation 11:9',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 502.4',
          by: 'Uriah Smith',
          text: 'But the “triumphing of the wicked is short;” so was it in France, for their war on the Bible and Christianity well-nigh swallowed them all up.',
        },
        prophecy: {
          verse: 'Revelation 11:10',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 502.6',
          by: 'Uriah Smith',
          text: 'In 1793, a decree passed the French Assembly suppressing the Bible.',
        },
        prophecy: {
          verse: 'Revelation 11:11',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 503.2',
          by: 'Uriah Smith',
          text: 'Have the Scriptures attained to such a state of exaltation as here indicated, since France made war upon them? — They have.',
        },
        prophecy: {
          verse: 'Revelation 11:12',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 504.2',
          by: 'Uriah Smith',
          text: 'France is one of the “ten horns” that gave “their power and strength unto the [papal] beast;” or is one of the ten kingdoms',
        },
        prophecy: {
          verse: 'Revelation 11:13',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 524.8',
          by: 'Uriah Smith',
          text: 'Both these specifications were fulfilled in the captivity and exile of the pope, and the temporary overthrow of the papacy by France in 1798.',
        },
        prophecy: {
          verse: 'Revelation 13:1',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 529.3',
          by: 'Uriah Smith',
          text: 'De Tocqueville, a French writer, speaking of the separation of the United States from England, says: —',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 731.1',
          by: 'Uriah Smith',
          text: 'Pastors belonging to Protestant churches in France, Switzerland, Germany, and other continental countries, not only reject the fundamental doctrines of the faith, but also',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 81.1',
          by: 'S. N. Haskell',
          text: 'French history of the period of the Revolution repeats the story.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 240.2',
          by: 'S. N. Haskell',
          text: 'Such was the history of France.',
        },
        prophecy: {
          verse: 'Daniel 11:36',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 241.3',
          by: 'S. N. Haskell',
          text: 'This was the fittest representation France could find of the reason which they exalted.',
        },
        prophecy: {
          verse: 'Daniel 11:37',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 242.1',
          by: 'S. N. Haskell',
          text: 'ultimate result may be read in the awful annals of France.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 247.3',
          by: 'S. N. Haskell',
          text: 'Turkey, and, lest the crisis should be precipitated, England and France came to the rescue, and Russia was bidden to stand back.',
        },
        prophecy: {
          verse: 'Daniel 11:41',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 250.2',
          by: 'S. N. Haskell',
          text: 'of Righteousness shone forth; but again the darkness gathered, and France, that nation of Europe which was a battlefield where Protestantism contended with the',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 65.1',
          by: 'S. N. Haskell',
          text: 'The civil power of the papacy was broken in 1798, when Pope Pius VI. was taken prisoner by the French; but the influence continues.',
        },
        prophecy: {
          verse: 'Revelation 2:21',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 73.3',
          by: 'S. N. Haskell',
          text: 'was completely broken, and then the countries of southern Europe, France, Spain, Italy, and others, were free to choose between the principles of the',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 129.1',
          by: 'S. N. Haskell',
          text: 'From the days of Napoleon, France was divided in its opinions, and the desire for a representative government, was more than once made known.',
        },
        prophecy: {
          verse: 'Revelation 7',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 167.1',
          by: 'S. N. Haskell',
          text: 'checked by Charles Martel, in the battle of Tours, in France, and relinquishing the hope of gaining Europe on the west, the Mohammedans retreated',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'feature, and at the educational centers in England, Germany, and France the heralds of truth received their inspiration and their training.',
        },
        prophecy: {
          verse: 'Revelation 11:4',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 201.1',
          by: 'S. N. Haskell',
          text: 'as such by all historians, was felt throughout Europe; but France was unfortunate enough to have sown an abundance of seed, and consequently reaped',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 201.2',
          by: 'S. N. Haskell',
          text: 'The Reign of Terror had established itself in France.',
        },
        prophecy: {
          verse: 'Revelation 11:8',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 203.1',
          by: 'S. N. Haskell',
          text: 'The restoration of the Christian religion in France, marked the beginning of its modern history.',
        },
        prophecy: {
          verse: 'Revelation 11:9',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 232.1',
          by: 'S. N. Haskell',
          text: 'had extracted money from all nations, was captured by the French army, and died, shortly after, a prisoner, in fulfillment of the words “He',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 306.1',
          by: 'S. N. Haskell',
          text: 'France has never fully recovered; for she still bears arbitrary rule over her possessions.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 29.1',
          by: 'James White',
          text: 'That title was again transferred from the king of France to the 30 emperor of Germany.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 37.4',
          by: 'James White',
          text: 'And even in the farthest extremity of continental Europe, the decline of the French monarchy invited the attacks of these insatiate fanatics.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 64.4',
          by: 'James White',
          text: '“By the French steamer of the 24th, we have advice from Egypt to the 16th.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 160.2',
          by: 'Josiah Litch',
          text: 'That title was again transferred from the king of France to the emperor of Germany.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 169.1',
          by: 'Josiah Litch',
          text: 'And even in the farthest extremity of continental Europe, the decline of the French monarchy invited the attacks of these insatiate fanatics.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 196.2',
          by: 'Josiah Litch',
          text: '“By the French steamer of the 24th, we have advices from Egypt to the 16th.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 162.1',
          by: 'Josiah Litch',
          text: 'Let any impartial person read the history of deistical France, and see if they did not feel the scorching and blighting influence of God’s judgments for their impiety.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 269.2',
          by: 'Alexander Keith',
          text: 'the Romans.—That title was again transferred from the king of France to the emperor of Germany.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 284.2',
          by: 'Alexander Keith',
          text: 'French monarchy invited the attacks of these insatiate fanatics.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 320.2',
          by: 'Alexander Keith',
          text: 'on the report of his danger, the bravest knights of France and Germany were eager to march under his standard and that of the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'France grew from the western part of the Frankish realm divided in 843 into the strongest kingdom of western Europe under the Capetian and Bourbon kings, the "eldest daughter" of the Catholic church. The Revolution of 1789 overthrew its monarchy, and under Napoleon it ruled much of Europe. In the nineteenth century it passed through restored kings, a second republic, the empire of Napoleon III and, after defeat by Prussia in 1870, the Third Republic.',
    references: [
      {
        title: 'France',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/France',
        read: '2026-12-21',
        note: 'Backs the context of France, 843 AD–1890 AD.',
      },
      {
        title: 'History of France',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/History_of_France',
        read: '2026-12-21',
        note: 'Backs the context of France, 843 AD–1890 AD.',
      },
      {
        title: 'France',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/France',
        read: '2026-12-21',
        note: 'Backs the context of France, 843 AD–1890 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'germany',
    name: 'Germany',
    kind: 'power',
    when: {
      from: {
        year: 843,
        era: 'AD',
      },
      to: {
        year: 1890,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.1',
          by: 'Uriah Smith',
          text: 'greater part of the Netherlands, Switzerland, and the south of Germany, Hungary, Turkey, and Greece, not to speak of its possessions in Asia and',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 201.2',
          by: 'Uriah Smith',
          text: 'sanctioned by any public Acts or Rescripts till the first German Synod, in the time of Carolomannus, Duke of the Franks, which, in the',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 241.2',
          by: 'Uriah Smith',
          text: 'with great prudence and ability, concluding a war with the Germans in such a manner as to merit a triumph.',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 263.5',
          by: 'Uriah Smith',
          text: 'The German states espoused the Protestant cause, protected the reformers, and restrained the work of persecution so furiously carried on by the papal church.',
        },
        prophecy: {
          verse: 'Daniel 11:34',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 266.2',
          by: 'Uriah Smith',
          text: 'there have been, and still continue to be, in England, Germany, Spain, and elsewhere; but France stands apart in the world’s history as the',
        },
        prophecy: {
          verse: 'Daniel 11:36',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 414.4',
          by: 'Uriah Smith',
          text: 'Germany, Holland, France, Great Britain, and Ireland were all more or less agitated by the same great commotion of the elements.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 444.2',
          by: 'Uriah Smith',
          text: 'The sudden conclusion of the Franco-German war of 1870 and the recent war between Turkey and Russia, may be cited as still later examples.',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
        dated: {
          words: '1870',
          year: {
            year: 1870,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 456.2',
          by: 'Uriah Smith',
          text: '“A furious tempest was excited among the nations of Germany, from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 518.2',
          by: 'Uriah Smith',
          text: 'And soon there was enough Protestant soil found in Switzerland, Germany, Holland, England, Norway, and Sweden, to swallow 519 up the flood of papal',
        },
        prophecy: {
          verse: 'Revelation 12:13',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 570.4',
          by: 'Uriah Smith',
          text: 'In Switzerland and Germany also this question is before the people.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 595.2',
          by: 'Uriah Smith',
          text: 'It has been extensively agitated in Germany, particularly in the south part among the Moravians.',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 652.4',
          by: 'Uriah Smith',
          text: 'De Wette, a German translator of the Bible, gives it the same turn as Stuart and the others.',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 731.1',
          by: 'Uriah Smith',
          text: 'Pastors belonging to Protestant churches in France, Switzerland, Germany, and other continental countries, not only reject the fundamental doctrines of the faith, but also',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 172.2',
          by: 'S. N. Haskell',
          text: 'Jerusalem; forty years sealed the fate of the Reformation in Germany; and it was forty years from the preaching of the sealing message until',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 239.2',
          by: 'S. N. Haskell',
          text: 'Huss and Jerome in Bohemia lifted their voices against papal dogmas, and later Luther, the German monk, proclaimed liberty of conscience and salvation alone by faith in Jesus Christ.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        cites: 'Jerome',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 70.1',
          by: 'S. N. Haskell',
          text: 'Germany might have nourished it; England had an opportunity to cherish it; but it was in America that the new church found congenial environments',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 129.1',
          by: 'S. N. Haskell',
          text: '“In Saxony and in the minor states of Germany, disturbances were consequent on the tidings of the revolution at Paris.”',
        },
        prophecy: {
          verse: 'Revelation 7',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 150.1',
          by: 'S. N. Haskell',
          text: 'between the territory of the Romans and the wilds of Germany, in the middle of a winter of uncommon severity, they came like the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'In Germany, the University of Wittenberg made the study of the Word its most prominent feature, and at the educational centers in England, Germany',
        },
        prophecy: {
          verse: 'Revelation 11:4',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 222.1',
          by: 'S. N. Haskell',
          text: 'This was especially true among the German princes at the Diet of Spires, and the same spirit characterized William of Orange in the Netherlands',
        },
        prophecy: {
          verse: 'Revelation 12',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 234.1',
          by: 'S. N. Haskell',
          text: 'The protest of the princes of Germany at the Diet of Spires, was like a pebble thrown into a lake; a wave was started',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 235.1',
          by: 'S. N. Haskell',
          text: 'When Germany refused full liberty, and clung to some forms of papal tyranny, Protestantism passed on to England.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 7.1',
          by: 'James White',
          text: 'haughty Rhodogast, or Radagaisus, marched from the northern extremity of Germany almost to the gates of Rome, and left the remains of his army',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 18.2',
          by: 'James White',
          text: 'The kings and nations of Germany and Scythia, from the Volga perhaps to the Danube, obeyed the warlike summons of Attila.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 29.1',
          by: 'James White',
          text: 'That title was again transferred from the king of France to the 30 emperor of Germany.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 138.2',
          by: 'Josiah Litch',
          text: 'haughty Rhodogast, or Radagaisus, marched from the northern extremities of Germany almost to the gates of Rome, and left the remains of his army',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 149.2',
          by: 'Josiah Litch',
          text: 'The kings and nations of Germany and Scythia, from the Volga perhaps to the Danube, obeyed the warlike summons of Attila.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 160.2',
          by: 'Josiah Litch',
          text: 'That title was again transferred from the king of France to the emperor of Germany.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 228.3',
          by: 'Alexander Keith',
          text: 'The cohorts of Germany were summoned to the field of battle.—Orders were issued “to the most remote troops of the west to advance by',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 269.2',
          by: 'Alexander Keith',
          text: 'transferred from the king of France to the emperor of Germany.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 320.2',
          by: 'Alexander Keith',
          text: 'report of his danger, the bravest knights of France and Germany were eager to march under his standard and that of the cross.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The German lands were the eastern part of the Frankish realm, ruled from 962 as the Holy Roman Empire, a loose union of hundreds of states. The Reformation began there and the Thirty Years' War devastated it. Napoleon ended the old empire in 1806, and under Prussia's lead Germany was united as an empire in 1871, becoming the strongest power on the continent.",
    references: [
      {
        title: 'Germany',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Germany',
        read: '2026-12-21',
        note: 'Backs the context of Germany, 843 AD–1890 AD.',
      },
      {
        title: 'German Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/German_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Germany, 843 AD–1890 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'nicholas-i',
    name: 'Pope Nicholas I',
    kind: 'reign',
    when: {
      from: {
        year: 858,
        era: 'AD',
      },
      to: {
        year: 867,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 136.3',
          by: 'Uriah Smith',
          text: 'Said Pope Nicholas to Emperor Michael, “The pope, who is called God by Constantine, can never be bound or released by man; for God cannot be judged by man.”',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
    ],
    context:
      'Nicholas I, pope from 858 to 867, held that the bishop of Rome had authority over all the church and over kings in matters of faith and morals. He compelled the Frankish king Lothair II to take back his lawful wife and quarrelled with the eastern emperor Michael III over the deposition of the patriarch Ignatius and the appointment of Photius, a breach that foreshadowed the schism of East and West. His letters to Michael asserted that the pope could be judged by no one.',
    references: [
      {
        title: 'Pope Nicholas I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Nicholas_I',
        read: '2026-12-21',
        note: 'Backs the context of Pope Nicholas I, 858 AD–867 AD.',
      },
      {
        title: 'Saint Nicholas I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Saint-Nicholas-I',
        read: '2026-12-21',
        note: 'Backs the context of Pope Nicholas I, 858 AD–867 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'england',
    name: 'England (Great Britain)',
    kind: 'power',
    when: {
      from: {
        year: 927,
        era: 'AD',
      },
      to: {
        year: 1890,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.1',
          by: 'Uriah Smith',
          text: 'this empire took in the whole south of Europe, France, England, the greater part of the Netherlands, Switzerland, and the south of Germany, Hungary',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'The connection between these and some of the modern nations of Europe, is still traceable in the names, as England, Burgundy, Lombardy, France, etc.',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 99.3',
          by: 'Uriah Smith',
          text: 'It was written in 1852, and obtained the Newdegate prize for an English poem on the Feast of Belshazzar, at University College, Oxford: —',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 119.3',
          by: 'Uriah Smith',
          text: 'A sublimer description of a sublimer scene is not to be found in the English language.',
        },
        prophecy: {
          verse: 'Daniel 7:9',
          symbol: 'The judgment and the Son of man',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 130.3',
          by: 'Uriah Smith',
          text: 'A pagan people took possession of Britain; Arian kings seized the greater part of the remaining 131 West; while the Lombards, long attached to',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 256.2',
          by: 'Uriah Smith',
          text: 'In England, Arthur, the first Christian king, founded the Christian worship on the ruins of the pagan.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 264.2',
          by: 'Uriah Smith',
          text: 'Especially was this the case in England.',
        },
        prophecy: {
          verse: 'Daniel 11:35',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 266.2',
          by: 'Uriah Smith',
          text: 'infidels, there have been, and still continue to be, in England, Germany, Spain, and elsewhere; but France stands apart in the world’s history as',
        },
        prophecy: {
          verse: 'Daniel 11:36',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 274.3',
          by: 'Uriah Smith',
          text: 'The beginning of the year 1798 found France indulging in immense projects against the English.',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 279.3',
          by: 'Uriah Smith',
          text: 'Meantime, the English government, as the ally of the Turks, had resolved to wrest Egypt from the French.',
        },
        prophecy: {
          verse: 'Daniel 11:42',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 281.2',
          by: 'Uriah Smith',
          text: 'England and France, it is true, soon came to the help of Turkey; but she went forth in the manner described, and as is',
        },
        prophecy: {
          verse: 'Daniel 11:44',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 282.2',
          by: 'Uriah Smith',
          text: 'And what are the facts? — In the war against France in 1798-1801, England and Russia assisted the sultan.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 346.3',
          by: 'Uriah Smith',
          text: 'Gill is one of the principal of the English commentators who adopt this view, that ‘they are prophetical of the churches of Christ in',
        },
        prophecy: {
          verse: 'Revelation 2:1',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 414.4',
          by: 'Uriah Smith',
          text: 'Germany, Holland, France, Great Britain, and Ireland were all more or less agitated by the same great commotion of the elements.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 457.5',
          by: 'Uriah Smith',
          text: 'Constantine the Second held Britain, Gaul, and Spain.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 485.3',
          by: 'Uriah Smith',
          text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria, and Prussia interposed, and determined on a settlement of the difficulty; for it',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 503.2',
          by: 'Uriah Smith',
          text: 'Shortly after, the British Bible Society was organized (1804); then followed the American Bible Society (1817); and these, with their almost innumerable auxiliaries, are scattering the Bible everywhere.',
        },
        prophecy: {
          verse: 'Revelation 11:12',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
        dated: {
          words: '1804',
          year: {
            year: 1804,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 518.2',
          by: 'Uriah Smith',
          text: 'there was enough Protestant soil found in Switzerland, Germany, Holland, England, Norway, and Sweden, to swallow 519 up the flood of papal fury, and',
        },
        prophecy: {
          verse: 'Revelation 12:13',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 529.1',
          by: 'Uriah Smith',
          text: 'Governor Pownal, an English statesman, in 1780, while our Revolution was in progress, predicted that this country would become independent, and that a civilizing',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 594.1',
          by: 'Uriah Smith',
          text: 'In Advent Tracts, Vol. II, p. 135, Mourant Brock, an English writer, is quoted as saying: —',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 644.3',
          by: 'Uriah Smith',
          text: 'believe, the only instance of such an application in the English Version; in the original, however, it occurs frequently; showing that the term as',
        },
        prophecy: {
          verse: 'Revelation 16:3',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 709.3',
          by: 'Uriah Smith',
          text: 'Twelve thousand furlongs, eight furlongs to the mile, equal fifteen hundred English miles.',
        },
        prophecy: {
          verse: 'Revelation 21:15',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 721.3',
          by: 'Uriah Smith',
          text: 'On this point Alford’s Testament for English Readers has this note: “The difference in the readings is curious, being in the original that between',
        },
        prophecy: {
          verse: 'Revelation 22:13',
          symbol: 'The river and tree of life',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 732.1',
          by: 'Uriah Smith',
          text: 'Professor J. Cairus, D. D., of Berwick, England, draws the following picture of the present generation: “The advance, so rapid and wonderful, of science',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 81.1',
          by: 'S. N. Haskell',
          text: 'The history of England, the continental countries, and the United States today repeat the same story.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 128.1',
          by: 'S. N. Haskell',
          text: 'Messiah, in the Hebrew, and Christ, in the Greek, are the same as “anointed” in English.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 239.1',
          by: 'S. N. Haskell',
          text: 'Wycliffe, called “the Morning Star of the Reformation,” in the fourteenth century, translated the Bible into English.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 247.3',
          by: 'S. N. Haskell',
          text: 'trembled for Turkey, and, lest the crisis should be precipitated, England and France came to the rescue, and Russia was bidden to stand back.',
        },
        prophecy: {
          verse: 'Daniel 11:41',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 8.1',
          by: 'S. N. Haskell',
          text: 'We speak of the British lion, the Russian bear, the American eagle; and every intelligent person understands what is meant, because nations themselves have',
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 70.1',
          by: 'S. N. Haskell',
          text: 'The darkness was first broken when Wycliffe, “the morning star of the Reformation,” translated the Bible into the English language.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 129.1',
          by: 'S. N. Haskell',
          text: 'In 1833 the system of slavery in the British colonies was abolished.',
        },
        prophecy: {
          verse: 'Revelation 7',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 162.1',
          by: 'S. N. Haskell',
          text: 'The north of Asia had sent forth its hordes of barbarians, who passed like waves of the sea over the entire continent of Europe, even to the British Isles.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 185.1',
          by: 'S. N. Haskell',
          text: 'In America the movement was led by William Miller, in England, by Edward Irving; in Asia, by Joseph Wolff, a Christian Jew; in Sweden',
        },
        prophecy: {
          verse: 'Revelation 10',
          symbol: 'The angel with the little book',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'of God in the hands of the common people of England, until the full dawn of the Reformation, the restraint which had long been',
        },
        prophecy: {
          verse: 'Revelation 11:4',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 201.2',
          by: 'S. N. Haskell',
          text: 'Before the terrors in France, little attention was given to foreign missions; but in 1804 the British Bible Society was organized.',
        },
        prophecy: {
          verse: 'Revelation 11:8',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
        dated: {
          words: '1804',
          year: {
            year: 1804,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 222.1',
          by: 'S. N. Haskell',
          text: 'William of Orange in the Netherlands, and some of the English rulers; and the help which the earth gave, was seen especially in the',
        },
        prophecy: {
          verse: 'Revelation 12',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 235.1',
          by: 'S. N. Haskell',
          text: 'When Germany refused full liberty, and clung to some forms of papal tyranny, Protestantism passed on to England.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 236.1',
          by: 'S. N. Haskell',
          text: 'On the bleak New England shores, principles of Protestantism and republicanism struggled for existence.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 254.1',
          by: 'S. N. Haskell',
          text: 'Miller, in America, Edward Irving, in England, Joseph Wolff, in Asia, with hundreds of colaborers, heralded to the world the glad news of the Saviour’s return.',
        },
        prophecy: {
          verse: 'Revelation 14',
          symbol: "The three angels' messages",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 305.2',
          by: 'S. N. Haskell',
          text: 'For years England, as a government, paid to Rome a tribute of a thousand marks.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 42.3',
          by: 'James White',
          text: 'I shall unfold the events that rescued our ancestors of Britain, and our neighbors of Gaul, from the civil and religious yoke of the',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 43.4',
          by: 'James White',
          text: 'The merit of the Barb, the Spanish, and the English 44 breed, is derived from a mixture of the Arabian blood; the Bedouins preserve',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 60.2',
          by: 'James White',
          text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 173.3',
          by: 'Josiah Litch',
          text: 'I shall unfold the events that rescued our ancestors of Britain, and our neighbors of Gaul, from the civil and religious yoke of the',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 175.2',
          by: 'Josiah Litch',
          text: 'The merit of the Barb, the Spanish, and the English breed, is derived from a mixture of the Arabian blood; the Bedouins preserve with',
        },
        prophecy: {
          verse: 'Revelation 9:7',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 192.1',
          by: 'Josiah Litch',
          text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 167.1',
          by: 'Josiah Litch',
          text: 'in the same year the Bible Society was formed in England, which has been instrumental, with the co-operation of other societies, in translating the',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 118.3',
          by: 'Josiah Litch',
          text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 228.3',
          by: 'Alexander Keith',
          text: 'legion, which had been stationed to guard the wall of Britain against the Caledonians of the north, was hastily recalled; and a numerous body',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 292.2',
          by: 'Alexander Keith',
          text: 'I shall unfold the events that rescued our ancestors of Britain, and our neighbours of Gaul, from the civil and religious yoke of the',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 316.2',
          by: 'Alexander Keith',
          text: 'eradicate the Turkish power ; though the lion-hearted Richard of England, and also the great Mogul, traversed at different periods the same plains for',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'England was united as a kingdom in the tenth century, broke with Rome under Henry VIII in the 1530s and became the leading Protestant power. Joined with Scotland as Great Britain in 1707, it won command of the seas and built an empire across India, Canada, Australia and Africa; by the nineteenth century it was the greatest power in the world and the chief guardian of the Ottoman empire against Russia. Its Bible societies and missionaries carried Protestant Christianity across that empire.',
    references: [
      {
        title: 'United Kingdom',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/United_Kingdom',
        read: '2026-12-21',
        note: 'Backs the context of England (Great Britain), 927 AD–1890 AD.',
      },
      {
        title: 'British Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/British_Empire',
        read: '2026-12-21',
        note: 'Backs the context of England (Great Britain), 927 AD–1890 AD.',
      },
      {
        title: 'United Kingdom',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/United-Kingdom',
        read: '2026-12-21',
        note: 'Backs the context of England (Great Britain), 927 AD–1890 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'canute',
    name: 'Canute the Great',
    kind: 'reign',
    when: {
      from: {
        year: 1016,
        era: 'AD',
      },
      to: {
        year: 1035,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 67.2',
          by: 'Uriah Smith',
          text: 'From the time of Canute to the present age, it has been the policy of reigning monarchs, the beaten path which they have trodden',
        },
        prophecy: {
          verse: 'Daniel 2:43',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
    ],
    context:
      'Canute, a Danish prince, conquered England in 1016 and later became king of Denmark and Norway as well, ruling a North Sea empire. To secure his English throne he married Emma, the widow of the English king he had displaced. His empire did not survive his death in 1035, as his sons quarrelled and died young.',
    references: [
      {
        title: 'Cnut',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cnut',
        read: '2026-12-21',
        note: 'Backs the context of Canute the Great, 1016 AD–1035 AD.',
      },
      {
        title: 'Canute I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Canute-I',
        read: '2026-12-21',
        note: 'Backs the context of Canute the Great, 1016 AD–1035 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'royal-marriages',
    name: "Royal intermarriage of Europe's dynasties",
    kind: 'other',
    when: {
      from: {
        year: 1016,
        era: 'AD',
      },
      to: {
        year: 1890,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 65.2',
          by: 'Uriah Smith',
          text: 'whereas thou sawest iron mixed with miry clay, they shall mingle themselves with the seed of men; but they shall not cleave one to',
        },
        prophecy: {
          verse: 'Daniel 2:43',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 36.3',
          by: 'S. N. Haskell',
          text: 'whereas thou sawest iron mixed with miry clay, they shall mingle themselves with the seed of men: but they shall not cleave one to',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 194.1',
          by: 'S. N. Haskell',
          text: 'Worldly policy of intermarriage was followed, and as Spurrell renders verse 6, “After some years they [the kings of the north and the south]',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 159.3',
          by: 'S. N. Haskell',
          text: 'whereas thou sawest iron mixed with miry clay, they shall mingle themselves with the seed of men: but they shall not cleave one to',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "For centuries Europe's ruling houses joined their families by marriage, seeking alliances, inheritances and peace. The Habsburgs built an empire largely by marriage, and by the late nineteenth century Queen Victoria's children and grandchildren sat on or beside the thrones of Germany, Russia, Spain and other countries. Such ties did not prevent wars between the related houses, as the wars of succession and the First World War showed.",
    references: [
      {
        title: 'Royal intermarriage',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Royal_intermarriage',
        read: '2026-12-21',
        note: "Backs the context of Royal intermarriage of Europe's dynasties, 1016 AD–1890 AD.",
      },
      {
        title: 'Habsburg family',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Habsburg_family',
        read: '2026-12-21',
        note: "Backs the context of Royal intermarriage of Europe's dynasties, 1016 AD–1890 AD.",
      },
    ],
    differs: [],
  },
  {
    id: 'euphrates-sultanies',
    name: 'The four sultanies of the Euphrates',
    kind: 'power',
    when: {
      from: {
        year: 1037,
        era: 'AD',
      },
      to: {
        year: 1300,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 215.2',
          by: 'Uriah Smith',
          text: 'companions when the Lord met them on their way to Damascus.',
        },
        prophecy: {
          verse: 'Daniel 10:4',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 435.1',
          by: 'Uriah Smith',
          text: 'And after these things I saw four angels standing on the four corners of the earth, holding the four winds of the earth, that',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 480.1',
          by: 'Uriah Smith',
          text: 'Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 636.3',
          by: 'Uriah Smith',
          text: 'As the first four angels of this series denoted a marked movement on the part of the people of God, the last two may',
        },
        prophecy: {
          verse: 'Revelation 14:17',
          symbol: 'The harvest and the vintage',
          links: ['harvest'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 244.2',
          by: 'S. N. Haskell',
          text: 'Is not Calno as Carchemish? is not Hamath as Arpad? is not Samaria as Damascus?',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 78.3',
          by: 'S. N. Haskell',
          text: 'Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 128.1',
          by: 'S. N. Haskell',
          text: 'of the signs mentioned in Revelation 6:12, 13, “I saw four angels standing on the four corners of the earth, holding the four winds',
        },
        prophecy: {
          verse: 'Revelation 7',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 128.2',
          by: 'S. N. Haskell',
          text: 'organization of Protestant churches; MarginAnd after these things I saw four angels standing on the four corners of the earth, holding the four winds',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 132.2',
          by: 'S. N. Haskell',
          text: 'God: and he cried with a loud voice to the four angels, .. saying, ‘Hurt not the earth, neither the sea, nor the trees',
        },
        prophecy: {
          verse: 'Revelation 7:2',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 163.1',
          by: 'S. N. Haskell',
          text: 'Mohammed was acquainted with them all as he mingled in the thoroughfares of Mecca, and in his journeys to Damascus, and seaports of Syria.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'before which Christ offers the prayers of saints,-saying, “Loose the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 246.1',
          by: 'S. N. Haskell',
          text: 'And after these things I saw four angels standing on the four corners of the earth, holding the four winds of the earth, that',
        },
        prophecy: {
          verse: 'Revelation 14:1',
          symbol: "The three angels' messages",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 247.1',
          by: 'S. N. Haskell',
          text: 'In the year 1848, the four angels of the seventh chapter of Revelation took their stand upon the four corners of the earth, to',
        },
        prophecy: {
          verse: 'Revelation 14',
          symbol: "The three angels' messages",
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 50.3',
          by: 'James White',
          text: 'Verse 14: “Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:14',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 50.4',
          by: 'James White',
          text: 'Verse 15: “And the four angels were loosed, which were prepared for an hour, a day, a month, and a year, for to slay the third part of men.”',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 52.3',
          by: 'James White',
          text: 'Turkish horse overspread a frontier of six hundred miles from Tauris to Azeroum, and the blood of 130,000 Christians was a grateful sacrifice to',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 181.4',
          by: 'Josiah Litch',
          text: 'Verse 14: “Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:14',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 181.5',
          by: 'Josiah Litch',
          text: 'Verse 15: “And the four angels were loosed, which were prepared for an hour, a day, a month, and a year, for to slay the third part of men.”',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 183.5',
          by: 'Josiah Litch',
          text: 'Turkish horse overspread a frontier of six hundred miles from Tauris to Azeroum, 184 and the blood of 130,000 Christians was a grateful sacrifice',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 120.2',
          by: 'William Miller',
          text: 'to the sixth angel which had the trumpet, loose the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 155.1',
          by: 'Josiah Litch',
          text: 'said to the sixth angel which had the trumpet—“Loose the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 115.2',
          by: 'Josiah Litch',
          text: 'to the sixth angel which had the trumpet, Loose the four angels which are bound 116 in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.7',
          by: 'Josiah Litch',
          text: 'to the sixth angel which had the trumpet, loose the four angels which are bound in the great River Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 270.2',
          by: 'Alexander Keith',
          text: 'as announced by the four trumpets that were sounded by four angels, its final doom is written, in characters that cannot be mistaken, and',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 274.4',
          by: 'Alexander Keith',
          text: 'Euphrates, occupied the Syrian cities, Hierapolis, Chalcis, and Berrhœa or Aleppo, and soon encompassed the walls of Antioch with his irresistible arms.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 302.5',
          by: 'Alexander Keith',
          text: 'to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Seljuk Turks, from Central Asia, took Baghdad in 1055 and ruled the Muslim East as sultans in the caliph's name; their victory at Manzikert in 1071 opened Asia Minor, where the Sultanate of Rum ruled from Iconium (Konya). The Seljuk realm broke into rival sultanates, at Iconium, Aleppo, Damascus and in Iraq, before the Mongols overran them in the thirteenth century, leaving the frontier principalities among which the Ottomans rose. The Seljuk advance into Asia Minor was one of the causes of the First Crusade in 1096.",
    references: [
      {
        title: 'Seljuk Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Seljuk_Empire',
        read: '2026-12-21',
        note: 'Backs the context of The four sultanies of the Euphrates, 1037 AD–1300 AD.',
      },
      {
        title: 'Sultanate of Rum',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sultanate_of_Rum',
        read: '2026-12-21',
        note: 'Backs the context of The four sultanies of the Euphrates, 1037 AD–1300 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'seljuk-sultans',
    name: 'Togrul, Alp Arslan and Malek Shah',
    kind: 'reign',
    when: {
      from: {
        year: 1037,
        era: 'AD',
      },
      to: {
        year: 1092,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 306.4',
          by: 'Alexander Keith',
          text: 'elected a king or sultan, on the defeat of the Gaznevides and the subjection of Persia, and how they afterwards came like a whirlwind',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Seljuk Turks, led by Togrul Beg, overthrew the Ghaznavid rulers of eastern Persia, the dynasty of Mahmud of Ghazni, in 1040 and entered Baghdad as the caliph's protectors in 1055. Togrul's nephew Alp Arslan defeated and captured the emperor Romanus Diogenes at Manzikert in 1071, opening Asia Minor to Turkish settlement, where his kinsman Suleiman son of Kutulmish founded the sultanate of Rum. Under Alp Arslan's son Malek Shah, guided by the vizier Nizam al-Mulk, the Seljuk empire reached from Syria to Central Asia; after his death in 1092 it split among rival princes and the atabeks who governed for them.",
    references: [
      {
        title: 'Alp Arslan',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Alp_Arslan',
        read: '2026-12-21',
        note: 'Backs the context of Togrul, Alp Arslan and Malek Shah, 1037 AD–1092 AD.',
      },
      {
        title: 'Malik-Shah I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Malik-Shah_I',
        read: '2026-12-21',
        note: 'Backs the context of Togrul, Alp Arslan and Malek Shah, 1037 AD–1092 AD.',
      },
      {
        title: 'Battle of Manzikert',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Manzikert',
        read: '2026-12-21',
        note: 'Backs the context of Togrul, Alp Arslan and Malek Shah, 1037 AD–1092 AD.',
      },
      {
        title: 'Ghaznavids',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ghaznavids',
        read: '2026-12-21',
        note: 'Backs the context of Togrul, Alp Arslan and Malek Shah, 1037 AD–1092 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'first-crusade',
    name: 'The First Crusade',
    kind: 'invasion',
    when: {
      from: {
        year: 1096,
        era: 'AD',
      },
      to: {
        year: 1099,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.1',
          by: 'Uriah Smith',
          text: 'Wars, crusades, massacres, inquisitions, and persecutions of all kinds, — these were their weapons of extinction.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 284.3',
          by: 'Uriah Smith',
          text: 'that, with a feeling akin to that which inspired the Crusades, she is actuated by an intense desire to drive the Crescent from the',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 171.2',
          by: 'S. N. Haskell',
          text: 'The Crusades had MarginAnd unto him that smiteth thee on the one cheek offer also the other; and him that taketh away thy cloke',
        },
        prophecy: {
          verse: 'Revelation 9:11',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 305.2',
          by: 'S. N. Haskell',
          text: 'During the time of the Crusades, nations arose as a whole people, at MarginTo all that be in Rome, beloved of God, called to',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 312.4',
          by: 'Alexander Keith',
          text: 'fallen by the sword.”‡ And Antioch was taken by the crusaders.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Answering the Byzantine emperor Alexius I's appeal against the Turks, Pope Urban II preached a holy war at Clermont in 1095. The crusading armies crossed into Asia in 1097, defeated the Seljuks of Rum at Dorylaeum, and took Antioch in June 1098, then beat off the great relief army of Kerbogha, the atabeg of Mosul. They stormed Jerusalem in July 1099 with great slaughter, and founded the crusader states, which lasted in part until the fall of Acre in 1291.",
    references: [
      {
        title: 'First Crusade',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/First_Crusade',
        read: '2026-12-21',
        note: 'Backs the context of The First Crusade, 1096 AD–1099 AD.',
      },
      {
        title: 'Siege of Antioch',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Antioch',
        read: '2026-12-21',
        note: 'Backs the context of The First Crusade, 1096 AD–1099 AD.',
      },
      {
        title: 'First Crusade',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/First-Crusade',
        read: '2026-12-21',
        note: 'Backs the context of The First Crusade, 1096 AD–1099 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'waldenses',
    name: 'Waldenses',
    kind: 'power',
    when: {
      from: {
        year: 1170,
        era: 'AD',
      },
      to: {
        year: 1848,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 125.3',
          by: 'Uriah Smith',
          text: 'Witness the cruel persecutions of the Waldenses, the Albigenses, and Protestants in general, by the papal power.',
        },
        prophecy: {
          verse: 'Daniel 7:21',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.2',
          by: 'Uriah Smith',
          text: 'A million of poor Waldenses perished in France; nine hundred thousand orthodox Christians were slain in less than thirty years after the institution of the order of the Jesuits.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 263.1',
          by: 'Uriah Smith',
          text: 'Prominent among these stand the Waldenses, Albigenses, Huguenots, etc.',
        },
        prophecy: {
          verse: 'Daniel 11:32',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 359.3',
          by: 'Uriah Smith',
          text: '(See the ‘History of the Waldenses.’)”',
        },
        prophecy: {
          verse: 'Revelation 2:18',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 517.1',
          by: 'Uriah Smith',
          text: 'caves and the hidden recesses of the valleys of the Piedmont may be taken as representative places, where the truth of the gospel was',
        },
        prophecy: {
          verse: 'Revelation 12:13',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 26.2',
          by: 'S. N. Haskell',
          text: 'There were consecrated youth among the Waldenses who entered worldly universities, and, while gaining their education, scattered the seeds of the Reformation.',
        },
        prophecy: {
          verse: 'Daniel 1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 238.1',
          by: 'S. N. Haskell',
          text: 'The Waldenses could trace their ancestry back to the days of Paul, and from Asia Minor, where that apostle first preached, to the wild',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 66.1',
          by: 'S. N. Haskell',
          text: 'Among these were the Waldenses of Italy, and others scattered all through Europe, who retained the Word of God, and trusted in His promises.',
        },
        prophecy: {
          verse: 'Revelation 2',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 68.2',
          by: 'S. N. Haskell',
          text: 'As a beacon on a hill, seen from afar, the light shone from the valleys of the Piedmont.',
        },
        prophecy: {
          verse: 'Revelation 2:25',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 6.1',
          by: 'James White',
          text: 'within the fortification of Asta, a town of Liguria or Piedmont, situate on the banks of the Tanarus.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon’s',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 137.1',
          by: 'Josiah Litch',
          text: 'within the fortification of Asta, a town of Liguria or Piedmont, situate on the banks of the Tanarus.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon’s',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 229.2',
          by: 'Alexander Keith',
          text: 'within the fortification of Asta, a town of Liguria or Piedmont, situate on the banks of the Tanarus.',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 291.2',
          by: 'Alexander Keith',
          text: 'the Rhone,”* which brought them near to the borders of Piedmont, and the valleys of the Waldenses, and when more than half the kingdom',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 359.3',
          by: 'Alexander Keith',
          text: 'The Waldenses, though persecuted and oppressed on all sides, and from every quarter, raised their voices even in their remote vallies and lurking places',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Waldenses took their name from Peter Waldo, a merchant of Lyon who about 1170 gave away his goods and sent out lay preachers with the Gospels in the common tongue. Condemned as heretics in 1184, they survived in the Alpine valleys of Piedmont and Dauphiné, holding to Scripture above church tradition. They joined the Reformation in 1532 and suffered massacres, notably the Piedmontese Easter of 1655. They gained civil rights in Piedmont only in 1848.',
    references: [
      {
        title: 'Waldensians',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Waldensians',
        read: '2026-12-21',
        note: 'Backs the context of Waldenses, c. 1170 AD–1848 AD.',
      },
      {
        title: 'Waldenses',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Waldenses',
        read: '2026-12-21',
        note: 'Backs the context of Waldenses, c. 1170 AD–1848 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'mongols',
    name: 'The Mongol conquests',
    kind: 'power',
    when: {
      from: {
        year: 1206,
        era: 'AD',
      },
      to: {
        year: 1260,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 314.2',
          by: 'Alexander Keith',
          text: 'Europe had exhausted its strength, a new conqueror of Asia, Zinghis Khan, the emperor of the Moguls, repressed anew the power of the Turks',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Temujin united the Mongol tribes and was proclaimed Genghis Khan in 1206. He and his sons conquered northern China, Central Asia and Persia, and their armies reached Russia, Poland and Hungary by 1241. His grandson Hulagu destroyed the Assassins and in 1258 took Baghdad, killing the last Abbasid caliph there, and his armies were stopped by the Mamluks of Egypt at Ain Jalut in 1260. The Mongol storm broke the Seljuk sultanate of Rum into small states, among which the Ottomans arose.',
    references: [
      {
        title: 'Mongol Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Mongol_Empire',
        read: '2026-12-21',
        note: 'Backs the context of The Mongol conquests, 1206 AD–1260 AD.',
      },
      {
        title: 'Genghis Khan',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Genghis_Khan',
        read: '2026-12-21',
        note: 'Backs the context of The Mongol conquests, 1206 AD–1260 AD.',
      },
      {
        title: 'Siege of Baghdad (1258)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Baghdad_(1258)',
        read: '2026-12-21',
        note: 'Backs the context of The Mongol conquests, 1206 AD–1260 AD.',
      },
      {
        title: 'Genghis Khan',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Genghis-Khan',
        read: '2026-12-21',
        note: 'Backs the context of The Mongol conquests, 1206 AD–1260 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'albigenses',
    name: 'Albigenses and the Albigensian crusade',
    kind: 'other',
    when: {
      from: {
        year: 1209,
        era: 'AD',
      },
      to: {
        year: 1229,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 125.3',
          by: 'Uriah Smith',
          text: 'Witness the cruel persecutions of the Waldenses, the Albigenses, and Protestants in general, by the papal power.',
        },
        prophecy: {
          verse: 'Daniel 7:21',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.3',
          by: 'Uriah Smith',
          text: 'In the year 1208 a crusade was proclaimed by Pope Innocent III against the Waldenses and Albigenses, in which a million men perished.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 263.1',
          by: 'Uriah Smith',
          text: 'Prominent among these stand the Waldenses, Albigenses, Huguenots, etc.',
        },
        prophecy: {
          verse: 'Daniel 11:32',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
    ],
    context:
      'The Albigenses, named after the town of Albi in southern France, were Cathars, who held a dualist faith opposed to the Catholic church. In 1209 Pope Innocent III proclaimed a crusade against them and their protectors; the war, marked by the massacre at Béziers, gave the north of France control of Languedoc. The Inquisition was set up to root out the remnants. Protestant writers of the nineteenth century often counted them with the Waldenses as witnesses against Rome.',
    references: [
      {
        title: 'Albigensian Crusade',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Albigensian_Crusade',
        read: '2026-12-21',
        note: 'Backs the context of Albigenses and the Albigensian crusade, 1209 AD–1229 AD.',
      },
      {
        title: 'Catharism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Catharism',
        read: '2026-12-21',
        note: 'Backs the context of Albigenses and the Albigensian crusade, 1209 AD–1229 AD.',
      },
      {
        title: 'Albigensian Crusade',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Albigensian-Crusade',
        read: '2026-12-21',
        note: 'Backs the context of Albigenses and the Albigensian crusade, 1209 AD–1229 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'mendicant-orders',
    name: 'The friars: Dominicans and Franciscans',
    kind: 'founding',
    when: {
      from: {
        year: 1209,
        era: 'AD',
      },
      to: {
        year: 1517,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 740.2',
          by: 'Uriah Smith',
          text: 'By his influence with the young king, the priories and revenues devoted to the maintenance of corrupt friars and monks were used for charitable purposes.',
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 358.4',
          by: 'Alexander Keith',
          text: 'The rich monks, particularly those of the Benedictine and Augustine orders, perverted their revenues to the gratification of their lusts, and renouncing in their',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In the early thirteenth century two new orders of friars, the Franciscans founded by Francis of Assisi about 1209 and the Dominicans founded by Dominic in 1216, went out to preach and live by begging rather than in endowed monasteries. The popes made great use of them as preachers, teachers in the universities and, especially the Dominicans, as inquisitors. With the older Benedictines and the Augustinian friars, Luther's own order, they were among the chief bodies of the late medieval church.",
    references: [
      {
        title: 'Mendicant orders',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Mendicant_orders',
        read: '2026-12-21',
        note: 'Backs the context of The friars: Dominicans and Franciscans, 1209 AD–1517 AD.',
      },
      {
        title: 'Dominican Order',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Dominican_Order',
        read: '2026-12-21',
        note: 'Backs the context of The friars: Dominicans and Franciscans, 1209 AD–1517 AD.',
      },
      {
        title: 'Franciscans',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Franciscans',
        read: '2026-12-21',
        note: 'Backs the context of The friars: Dominicans and Franciscans, 1209 AD–1517 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'inquisition',
    name: 'The Inquisition',
    kind: 'founding',
    when: {
      from: {
        year: 1231,
        era: 'AD',
      },
      to: {
        year: 1834,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.2',
          by: 'Uriah Smith',
          text: 'The Inquisition destroyed, by various tortures, one hundred and fifty thousand within thirty years.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 548.4',
          by: 'Uriah Smith',
          text: 'through the operation of the same spirit that inspired a Fernando Nunez or a Torquemada.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 306.1',
          by: 'S. N. Haskell',
          text: 'Gallileo, who introduced the truth of astronomical discoveries into Italy, incurred the displeasure of Rome, and was pursued by the Inquisition.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
    ],
    context:
      'The medieval Inquisition was set up by the popes in the thirteenth century, chiefly under Gregory IX from 1231, to judge heresy through tribunals of Dominican and Franciscan friars, who could hand the condemned to the secular power to be burned. The Spanish Inquisition, founded in 1478 under the crown, pursued converted Jews and Muslims and later Protestants, and the Roman Inquisition from 1542 guarded Italy. Torture was allowed in its trials. The Spanish Inquisition was abolished in 1834.',
    references: [
      {
        title: 'Inquisition',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Inquisition',
        read: '2026-12-21',
        note: 'Backs the context of The Inquisition, 1231 AD–1834 AD.',
      },
      {
        title: 'Spanish Inquisition',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Spanish_Inquisition',
        read: '2026-12-21',
        note: 'Backs the context of The Inquisition, 1231 AD–1834 AD.',
      },
      {
        title: 'inquisition',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/inquisition',
        read: '2026-12-21',
        note: 'Backs the context of The Inquisition, 1231 AD–1834 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'austria',
    name: 'Austria',
    kind: 'power',
    when: {
      from: {
        year: 1276,
        era: 'AD',
      },
      to: {
        year: 1918,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 282.2',
          by: 'Uriah Smith',
          text: 'In the war between Turkey and Egypt in 1838-1840, England, Russia, Austria, and Prussia intervened in behalf of Turkey.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
        dated: {
          words: '1838',
          year: {
            year: 1838,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 485.3',
          by: 'Uriah Smith',
          text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria, and Prussia interposed, and determined on a settlement of the difficulty; for it',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 530.2',
          by: 'Uriah Smith',
          text: 'The principal states that have lost territory are Turkey, Mexico, Austria, Denmark, and the Netherlands.”',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 244.1',
          by: 'S. N. Haskell',
          text: 'He defeated the Austrians and captured Milan; he forced the pope, and various cities of Italy, to purchase peace by giving up their art collections.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 131.1',
          by: 'S. N. Haskell',
          text: '132 and Austria were thoroughly disturbed by the movement for freedom and national unity.”',
        },
        prophecy: {
          verse: 'Revelation 7',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 177.1',
          by: 'S. N. Haskell',
          text: 'At this juncture, England, Austria, Prussia and Russia, combined in the demand that the pasha should confine himself to Syria and Egypt.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 61.2',
          by: 'James White',
          text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty, for it',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 193.2',
          by: 'Josiah Litch',
          text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty; for it',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 121.3',
          by: 'Josiah Litch',
          text: 'The conference was composed of England, Russia, Austria, and Prussia, together with the Sultan’s ambassador.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 226.3',
          by: 'Alexander Keith',
          text: 'siege of Aquileia, and the conquest of the provinces of Austria and Venetia, appear to have employed a considerable time.',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      'The Habsburg family ruled Austria from 1276 and through marriage and war gathered a great empire of Germans, Hungarians, Czechs, Poles, South Slavs and Italians, holding back the Turks at Vienna in 1529 and 1683. Leaders of the Catholic powers, its rulers were Holy Roman Emperors until 1806. Beaten by France and Prussia in the nineteenth century, it became the Dual Monarchy of Austria-Hungary in 1867 and fell in 1918.',
    references: [
      {
        title: 'Habsburg monarchy',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Habsburg_monarchy',
        read: '2026-12-21',
        note: 'Backs the context of Austria, 1276 AD–1918 AD.',
      },
      {
        title: 'Austria-Hungary',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Austria-Hungary',
        read: '2026-12-21',
        note: 'Backs the context of Austria, 1276 AD–1918 AD.',
      },
      {
        title: 'Austria',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Austria',
        read: '2026-12-21',
        note: 'Backs the context of Austria, 1276 AD–1918 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'osman-1299',
    name: 'Othman attacks the Greeks',
    kind: 'invasion',
    when: {
      from: {
        year: 1299,
        era: 'AD',
        date: '07-27',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 478.5',
          by: 'Uriah Smith',
          text: 'Near the close of the thirteenth century, Othman founded a government which has since been known as the Ottoman government, or empire, extending over',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 171.2',
          by: 'S. N. Haskell',
          text: 'the death of Mohammed; but it is especially applicable to Othman, the founder of the Ottoman Empire.',
        },
        prophecy: {
          verse: 'Revelation 9:11',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'To show that in 1299 power was given “to hurt men five months” we have the testimony of historians.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 47.5',
          by: 'James White',
          text: 'Near the close of the 13th century, Othman founded a government, which has since been known as the Ottoman government, or empire, extending over',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 179.2',
          by: 'Josiah Litch',
          text: 'Near the close of the 13th century, Othman founded a government, which has since been known as the Ottoman government, or empire, extending over',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'review-1860',
          ref: '1687.151',
          by: 'Uriah Smith',
          text: 'July 27th, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.19',
          by: 'James White',
          text: '5th Trumpet—Commenced to sound July 27, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 153.1',
          by: 'Josiah Litch',
          text: 'Others, among whom is Gibbon, in his Decline and Fall of the Roman Empire, 1299.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 114.3',
          by: 'Josiah Litch',
          text: 'They were then united under one government, under Othman, the founder of the Ottoman or Turkish empire.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 116.4',
          by: 'Josiah Litch',
          text: 'first onset of the Ottomans upon the Greeks, July 27th, 1299, then the whole period will end in August, 1840.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.6',
          by: 'Josiah Litch',
          text: 'And, according to Gibbon, Ottoman first entered the territory of Nicomedia, and commenced his attack on the Greeks on July 27th, 1299.',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
        dated: {
          words: 'July 27th, 1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.9',
          by: 'Josiah Litch',
          text: 'Accordingly, from 1299 to 1449, the Turks were continually tormenting the Greeks by petty incursions and wars, yet without conqeoring them.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 317.2',
          by: 'Alexander Keith',
          text: 'of July, in the year 1301,* (erroneously stated by Gibbon 1299,) “ of the Christian era, that Othman first invaded the territory of Nicomedia',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
    ],
    context:
      "Osman, the founder of the Ottoman dynasty, led a small Turkish principality in northwest Asia Minor on the borders of the Byzantine empire. Gibbon, following the Byzantine historian Pachymeres, dates his first invasion of the territory of Nicomedia to 27 July 1299; modern historians place his victory over a Byzantine force at Bapheus near Nicomedia in 1302. Osman's son Orhan took Bursa in 1326 and Nicomedia in 1337, and the Ottomans crossed into Europe in the 1350s.",
    references: [
      {
        title: 'Osman I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Osman_I',
        read: '2026-12-21',
        note: 'Backs the context of Othman attacks the Greeks, 1299 AD.',
      },
      {
        title: 'Battle of Bapheus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Bapheus',
        read: '2026-12-21',
        note: 'Backs the context of Othman attacks the Greeks, 1299 AD.',
      },
      {
        title: 'Osman I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Osman-I',
        read: '2026-12-21',
        note: 'Backs the context of Othman attacks the Greeks, 1299 AD.',
      },
    ],
    differs: [],
    landmark: 'othman-1299',
  },
  {
    id: 'ottoman-empire',
    name: 'Ottoman empire',
    kind: 'power',
    when: {
      from: {
        year: 1299,
        era: 'AD',
      },
      to: {
        year: 1922,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.1',
          by: 'Uriah Smith',
          text: 'of the Netherlands, Switzerland, and the south of Germany, Hungary, Turkey, and Greece, not to speak of its possessions in Asia and Africa.',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 273.3',
          by: 'Uriah Smith',
          text: 'years wholly included within the dominions of the sultan of Turkey.',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 278.2',
          by: 'Uriah Smith',
          text: 'The facts just stated relative to the campaign of the French against Turkey, and the repulse of the former at St. Jean d’Acre, were drawn chiefly from the Encyclopedia Americana.',
        },
        prophecy: {
          verse: 'Daniel 11:41',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 279.2',
          by: 'Uriah Smith',
          text: 'On the retreat of the French to Egypt, a Turkish fleet landed 18,000 men at Aboukir.',
        },
        prophecy: {
          verse: 'Daniel 11:42',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 280.3',
          by: 'Uriah Smith',
          text: 'When the French were driven out of Egypt, and the Turks took possession, the sultan permitted the Egyptians to reorganize their government as it',
        },
        prophecy: {
          verse: 'Daniel 11:43',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 281.1',
          by: 'Uriah Smith',
          text: 'In another portion of his comment, he says: “If the Turkish power be understood, as in the preceding verses, it may mean that the',
        },
        prophecy: {
          verse: 'Daniel 11:44',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 281.4',
          by: 'Uriah Smith',
          text: 'If the application to which we have given the preference in passing over these verses, is correct, we must look to Turkey to make the move here indicated.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 293.2',
          by: 'Uriah Smith',
          text: 'the glorious holy mountain; or, in other words, when the Turk, driven from Europe, shall hastily make Jerusalem his temporary seat of government.',
        },
        prophecy: {
          verse: 'Daniel 12:1',
          symbol: 'Michael stands up',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 444.2',
          by: 'Uriah Smith',
          text: 'The sudden conclusion of the Franco-German war of 1870 and the recent war between Turkey and Russia, may be cited as still later examples.',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 469.3',
          by: 'Uriah Smith',
          text: 'or the first and second woes, to the Saracens and Turks.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 474.4',
          by: 'Uriah Smith',
          text: 'the prophecy asserts is that the attacks of this desolating Turkish power are not directed against them but against another class.',
        },
        prophecy: {
          verse: 'Revelation 9:4',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 478.5',
          by: 'Uriah Smith',
          text: 'founded a government which has since been known as the Ottoman government, or empire, extending over all the principal Mohammedan tribes, consolidating them into',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 480.3',
          by: 'Uriah Smith',
          text: 'The Four Angels. — These were the four principal sultanies of which the Ottoman empire was composed, located in the country watered by the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 481.6',
          by: 'Uriah Smith',
          text: 'describes the first invasion of the Roman territories by the Turks: “The myriads of Turkish horse overspread a frontier of six hundred miles, from',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 482.2',
          by: 'Uriah Smith',
          text: 'according to this view, would be accurately met in the Turkish uniform, which was composed largely of red, or scarlet, blue, and yellow.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 484.2',
          by: 'Uriah Smith',
          text: 'It was by means of these agents, — gunpowder, firearms, and cannon, — that Constantinople was finally overcome, and given into the hands of the Turks.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 487.4',
          by: 'Uriah Smith',
          text: 'The hordes of Saracens and Turks were let loose as a scourge and punishment upon apostate Christendom.',
        },
        prophecy: {
          verse: 'Revelation 9:20',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 530.2',
          by: 'Uriah Smith',
          text: 'The principal states that have lost territory are Turkey, Mexico, Austria, Denmark, and the Netherlands.”',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 595.2',
          by: 'Uriah Smith',
          text: 'At the Turk’s Islands, it has been received to some extent among the Wesleyans.',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 648.2',
          by: 'Uriah Smith',
          text: 'of the territory watered by that river, which is the Ottoman, or Turkish, empire.',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 244.1',
          by: 'S. N. Haskell',
          text: 'Later, he defeated the Turks of Egypt at Aboukir.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 247.3',
          by: 'S. N. Haskell',
          text: 'Turkey is known universally as the “Sick Man of the East,” and the only reason he does not die is because intoxicants are administered',
        },
        prophecy: {
          verse: 'Daniel 11:41',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 251.1',
          by: 'S. N. Haskell',
          text: 'Nations should turn their gaze toward the present occupants of that city and patiently await the removal of the Turk into the “glorious land.”',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 78.2',
          by: 'S. N. Haskell',
          text: 'In 1838 Josiah Litch and William Miller published an exposition of the ninth chapter of Revelation, in which it was predicted that the Ottoman Empire would fall in 1840.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
        dated: {
          words: '1840',
          year: {
            year: 1840,
            era: 'AD',
          },
        },
        cites: 'Litch',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 149.1',
          by: 'S. N. Haskell',
          text: 'While the three divisions are referred to, the first division into an eastern and western empire, is also preserved, until the capture of Constantinople by the Turks.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 171.2',
          by: 'S. N. Haskell',
          text: 'it is especially applicable to Othman, the founder of the Ottoman Empire.',
        },
        prophecy: {
          verse: 'Revelation 9:11',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'The successors of Othman, the founder of the Ottoman Empire, each pushed his conquests MarginThe residue of the number of archers, the mighty men',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 176.1',
          by: 'S. N. Haskell',
          text: 'The characteristics, given by the prophet in describing the Turkish forces under the second woe, are similar to the description of the cavalry who',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 176.2',
          by: 'S. N. Haskell',
          text: 'At the end of this period, Turkey would cease to be an independent power.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 186.1',
          by: 'S. N. Haskell',
          text: 'Said those who were proclaiming the second advent: “If the Turkish power ceases in 1840, that may be considered a sign that the correct',
        },
        prophecy: {
          verse: 'Revelation 10',
          symbol: 'The angel with the little book',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 191.1',
          by: 'S. N. Haskell',
          text: 'of the Greek Empire and the setting up of the Ottoman power, clearly portraying the four periods in Turkish history: first, its rise; second',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 284.1',
          by: 'S. N. Haskell',
          text: 'The Turkish power designated as the River Euphrates, which has separated between the East and the West, gives way; and like the rushing together',
        },
        prophecy: {
          verse: 'Revelation 16:15',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 30.3',
          by: 'James White',
          text: 'or the first and second wo, to the Saracens and Turks.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 47.5',
          by: 'James White',
          text: 'founded a government, which has since been known as the Ottoman government, or empire, extending over all the principal Mahometan tribes, consolidating them into',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 50.5',
          by: 'James White',
          text: '“The four angels,” are the four principal sultanies of which the Ottoman empire is composed, located in the country of the Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 52.3',
          by: 'James White',
          text: 'describes the first invasion of the Roman territories by the Turks, thus: “The myriads of Turkish horse overspread a frontier of six hundred miles',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 53.1',
          by: 'James White',
          text: 'as Mr. Daubuz observes, ‘has a literal accomplishment; for the Othmans, from the first time of their appearance, have affected to wear such warlike',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 54.2',
          by: 'James White',
          text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 67.1',
          by: 'James White',
          text: 'Where was the Sultan’s independence that day?',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 161.3',
          by: 'Josiah Litch',
          text: 'or the first and second wo, to the Saracens and Turks.’',
        },
        prophecy: {
          verse: 'Revelation 8:13',
          symbol: 'Woe, woe, woe',
          links: ['woe-angel'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 179.2',
          by: 'Josiah Litch',
          text: 'founded a government, which has since been known as the Ottoman government, or empire, extending over all the principal Mahommedan tribes, consolidating them into',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 182.1',
          by: 'Josiah Litch',
          text: '“The four angels,” are the four principal sultanies of which the Ottoman empire is composed, located in the country of the Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 183.5',
          by: 'Josiah Litch',
          text: 'describes the first invasion of the Roman territories by the Turks, thus:—“The myriads of Turkish horse overspread a frontier of six hundred miles from',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 184.3',
          by: 'Josiah Litch',
          text: 'as Mr. Daubuz observes, ‘has a literal accomplishment; for the Othmans, from the first time of their appearance, have affected to wear such warlike',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 185.2',
          by: 'Josiah Litch',
          text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Daubuz',
      },
      {
        quote: {
          work: 'review-1860',
          ref: '1687.151',
          by: 'Uriah Smith',
          text: 'July 27th, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.19',
          by: 'James White',
          text: '5th Trumpet—Commenced to sound July 27, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.20',
          by: 'James White',
          text: '11, 1840, when the Ottoman supremacy ceased.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 115.4',
          by: 'William Miller',
          text: 'The fifth trumpet alludes to the rise of the Turkish empire under Ottoman, at the downfall of the Saracens.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 120.2',
          by: 'William Miller',
          text: 'about to suffer the four principal nations of which the Ottoman empire was composed, which had in vain 121 attempted to subdue the Eastern',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 151.1',
          by: 'Josiah Litch',
          text: 'thirteenth century, a powerful leader arose by the name of Ottoman, and united the contending parties under one government, which is still known by',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 155.1',
          by: 'Josiah Litch',
          text: 'They refer to the four nations of the Seljukan Turks of which the Ottoman empire was composed, 156 located near the river Euphrates, at Aleppo, Iconium, Damascus and Bagdat.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 114.3',
          by: 'Josiah Litch',
          text: 'They were then united under one government, under Othman, the founder of the Ottoman or Turkish empire.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 116.1',
          by: 'Josiah Litch',
          text: 'The same power which had restrained the Ottomans to the work of tormenting men five months, on the sounding of the sixth angel commanded that restraint to be taken off.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 124.7',
          by: 'Josiah Litch',
          text: 'After the prediction of the Turkish power, the Revelator continues, chap. 10th, and relates what he saw farther.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.4',
          by: 'Josiah Litch',
          text: 'That chapter is by general consent applied to the Mahometan Religion, and the Ottoman government, as arising out of the Mahomedan system.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.9',
          by: 'Josiah Litch',
          text: 'Accordingly, from 1299 to 1449, the Turks were continually tormenting the Greeks by petty incursions and wars, yet without conqeoring them.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 221.3',
          by: 'Alexander Keith',
          text: 'or the first and second woe, characterise the Saracen and Turkish power.',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 272.5',
          by: 'Alexander Keith',
          text: 'or the first and second woe, to the Saracens and Turks.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 302.3',
          by: 'Alexander Keith',
          text: 'The Turks, like the Saracens, adopted the moslem faith ; and the Sultans succeeded to the caliphs as the vicegerents of the prophet.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Ottoman Turks rose from a small principality in northwest Asia Minor founded by Osman about 1299. They crossed into Europe in the 1350s, took Constantinople in 1453 and under Selim I and Suleiman the Magnificent ruled Egypt, Arabia, the Balkans and Hungary, with the sultan as caliph of Islam. From the late seventeenth century they lost ground to Austria and Russia and in the nineteenth century were called the sick man of Europe, kept alive by the rivalries of the great powers. The empire ended in 1922 after defeat in the First World War.',
    references: [
      {
        title: 'Ottoman Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ottoman_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Ottoman empire, 1299 AD–1922 AD.',
      },
      {
        title: 'Ottoman Empire',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Ottoman-Empire',
        read: '2026-12-21',
        note: 'Backs the context of Ottoman empire, 1299 AD–1922 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'orhan',
    name: 'Orhan and Bayezid the Thunderbolt',
    kind: 'reign',
    when: {
      from: {
        year: 1324,
        era: 'AD',
      },
      to: {
        year: 1402,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'was the Turkish rule to the throne that in 1346 Orchan, the successor of Othman, demanded and obtained, as a wife, the daughter of',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1346',
          year: {
            year: 1346,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 318.5',
          by: 'Alexander Keith',
          text: 'The emperor Andronicus the younger, was vanquished and wounded by (Orchan) the son of Othman; he subdued the whole province or kingdom of Bythinia',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
    ],
    context:
      'Orhan, son of Osman, ruled from about 1324, took Bursa, Nicaea and Nicomedia, and in 1346 married Theodora, daughter of the Byzantine usurper John Cantacuzene, whom he aided in civil war; his son led the Ottomans into Europe. His grandson Bayezid I, called Yildirim, the Thunderbolt, from 1389 conquered Bulgaria, crushed a crusade at Nicopolis in 1396 and blockaded Constantinople for years. The city was saved when Tamerlane defeated and captured him at Ankara in 1402.',
    references: [
      {
        title: 'Orhan',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Orhan',
        read: '2026-12-21',
        note: 'Backs the context of Orhan and Bayezid the Thunderbolt, 1324 AD–1402 AD.',
      },
      {
        title: 'Bayezid I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Bayezid_I',
        read: '2026-12-21',
        note: 'Backs the context of Orhan and Bayezid the Thunderbolt, 1324 AD–1402 AD.',
      },
      {
        title: 'Battle of Ankara',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Ankara',
        read: '2026-12-21',
        note: 'Backs the context of Orhan and Bayezid the Thunderbolt, 1324 AD–1402 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'gunpowder',
    name: 'Gunpowder and firearms',
    kind: 'other',
    when: {
      from: {
        year: 1326,
        era: 'AD',
      },
      to: {
        year: 1453,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 482.2',
          by: 'Uriah Smith',
          text: 'of the verse undoubtedly has reference to the use of gunpowder and firearms for purposes of war, which were then but recently introduced.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 484.2',
          by: 'Uriah Smith',
          text: 'It was by means of these agents, — gunpowder, firearms, and cannon, — that Constantinople was finally overcome, and given into the hands of the Turks.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'Mohammed II. tested the loyalty of his soldiers, warned his ministers against the bribery of the Romans, studied the art of war and the use of firearms.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 176.1',
          by: 'S. N. Haskell',
          text: 'the scimiter of the Saracens, had been replaced by the firearms of the Turks, but the fury of the charge in the fifteenth century',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 53.1',
          by: 'James White',
          text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 54.2',
          by: 'James White',
          text: '” ‘Among the implements of destruction, he studied with peculiar care the recent and tremendous discovery of the Latins, and his artillery surpassed whatever had yet appeared in the world.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 184.3',
          by: 'Josiah Litch',
          text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 185.2',
          by: 'Josiah Litch',
          text: '“‘Among the implements of destruction, he studied with peculiar care the recent and tremendous 186 discovery of the Latins, and his artillery surpassed whatever had yet appeared in the world.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Daubuz',
      },
      {
        quote: {
          work: 'review-1860',
          ref: '1687.156',
          by: 'Uriah Smith',
          text: 'Its chief characteristic was the use of gunpowder and fire arms, for purposes of war, which were then but recently introduced.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 122.1',
          by: 'William Miller',
          text: 'Fire, smoke, and brimstone, would be the most visible component parts of gunpowder.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 156.1',
          by: 'Josiah Litch',
          text: 'This description has long been considered by expositors as a description of fire arms and gunpowder.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 343.2',
          by: 'Alexander Keith',
          text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Gunpowder, known in China for centuries, was used in European warfare from the 1320s. The Ottomans made great use of artillery; for the siege of Constantinople in 1453 the Hungarian founder Orban cast for Mehmed II huge bombards that threw stones of hundreds of pounds against the walls. Writers on the sixth trumpet read the fire, smoke and brimstone from the horses' mouths as the Turks' firearms.",
    references: [
      {
        title: 'History of gunpowder',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/History_of_gunpowder',
        read: '2026-12-21',
        note: 'Backs the context of Gunpowder and firearms, 1326 AD–1453 AD.',
      },
      {
        title: 'Orban',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Orban',
        read: '2026-12-21',
        note: 'Backs the context of Gunpowder and firearms, 1326 AD–1453 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'wycliffe',
    name: 'John Wycliffe',
    kind: 'person',
    when: {
      from: {
        year: 1328,
        era: 'AD',
      },
      to: {
        year: 1384,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 738.4',
          by: 'Uriah Smith',
          text: 'John de Wycliffe, born about 1324, styled the “Morning Star of the Reformation,” was an English divine, whose piety and talents procured him one',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 239.1',
          by: 'S. N. Haskell',
          text: 'Wycliffe, called “the Morning Star of the Reformation,” in the fourteenth century, translated the Bible into English.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 67.1',
          by: 'S. N. Haskell',
          text: 'when the morning star arises, so the early Reformers, from Wycliffe to Luther and his contemporaries, opened the Scriptures, and the first rays of',
        },
        prophecy: {
          verse: 'Revelation 2:24',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 70.1',
          by: 'S. N. Haskell',
          text: 'The darkness was first broken when Wycliffe, “the morning star of the Reformation,” translated the Bible into the English language.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'From the close of the fourteenth century, when Wycliffe’s translation placed the Word of God in the hands of the common people of England',
        },
        prophecy: {
          verse: 'Revelation 11:4',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 306.2',
          by: 'S. N. Haskell',
          text: 'Wycliffe, Huss, Jerome, Luther, Melanchthon,-these, and hundreds of others, God used as a mouthpiece to proclaim the impending fall of Rome.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
        cites: 'Jerome',
      },
    ],
    context:
      'John Wycliffe was an Oxford theologian who attacked the wealth of the church, the authority of the pope and the doctrine of transubstantiation, and held Scripture to be the only rule of faith. His followers, the Lollards, made the first complete English Bible in the 1380s. He died at Lutterworth in 1384; the Council of Constance condemned him, and in 1428 his bones were dug up, burned and thrown into the river Swift.',
    references: [
      {
        title: 'John Wycliffe',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_Wycliffe',
        read: '2026-12-21',
        note: 'Backs the context of John Wycliffe, c. 1328 AD–1384 AD.',
      },
      {
        title: 'John Wycliffe',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/John-Wycliffe',
        read: '2026-12-21',
        note: 'Backs the context of John Wycliffe, c. 1328 AD–1384 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'murad-i',
    name: 'Murad I takes Adrianople',
    kind: 'reign',
    when: {
      from: {
        year: 1362,
        era: 'AD',
      },
      to: {
        year: 1389,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 318.6',
          by: 'Alexander Keith',
          text: '“ The Turkish scimitar,” (a great sword was given him,) “ was wielded with the same spirit by Amurath the First, the son of Orchan.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Murad I, called Amurath by the older English writers, succeeded his father Orhan as Ottoman ruler in 1362, a few years after the Turks had first gained a foothold in Europe at Gallipoli in 1354. About 1369 he made Adrianople, the second city of Thrace, his capital in Europe, and from there his armies brought Bulgaria, Macedonia and much of Serbia under tribute, while the Byzantine emperors became his vassals. He organized the janissaries, an infantry raised from Christian captives. He was killed on the field of Kosovo in 1389, in the battle that broke the Serbian princes, and his son Bayezid, called the Thunderbolt, followed him.',
    references: [
      {
        title: 'Murad I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Murad_I',
        read: '2026-12-21',
        note: 'Backs the context of Murad I takes Adrianople, 1362 AD–1389 AD.',
      },
      {
        title: 'Battle of Kosovo',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Kosovo',
        read: '2026-12-21',
        note: 'Backs the context of Murad I takes Adrianople, 1362 AD–1389 AD.',
      },
      {
        title: 'Murad I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Murad-I',
        read: '2026-12-21',
        note: 'Backs the context of Murad I takes Adrianople, 1362 AD–1389 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'adrianople',
    name: 'Adrianople',
    kind: 'place',
    when: {
      from: {
        year: 1365,
        era: 'AD',
      },
      to: {
        year: 1453,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.2',
          by: 'Uriah Smith',
          text: 'Then the foundry was established at Adrianople, the cannon cast, the artillery prepared, and the siege began.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'Between 1360 and 1389, the third sovereign of the Turks, conquered, Thrace, and fixed the capital of his empire and his religion at Adrianople, almost within the shadow of Constantinople.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 54.2',
          by: 'James White',
          text: 'On this assurance a foundery was established at Adrianople; the metal was prepared; and at the end of three months Urban produced a piece',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 185.2',
          by: 'Josiah Litch',
          text: 'On this assurance a foundery was established at Adrianople; the metal was prepared; and at the end of three months Urban produced a piece',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Daubuz',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 318.6',
          by: 'Alexander Keith',
          text: 'Hæmus and the verge of the capital ; and that Adrianople was chosen for the royal seat of his government and religion in Europe.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Adrianople, in Thrace, was taken by the Ottoman sultan Murad I in the 1360s and became the Ottoman capital in Europe until the conquest of Constantinople in 1453. Near it in 378 the Goths had destroyed a Roman army and killed the emperor Valens. Russian troops took it in 1829 and 1878.',
    references: [
      {
        title: 'Edirne',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Edirne',
        read: '2026-12-21',
        note: 'Backs the context of Adrianople, 1365 AD–1453 AD.',
      },
      {
        title: 'Edirne',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Edirne',
        read: '2026-12-21',
        note: 'Backs the context of Adrianople, 1365 AD–1453 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'huss',
    name: 'John Huss and Jerome of Prague',
    kind: 'person',
    when: {
      from: {
        year: 1369,
        era: 'AD',
      },
      to: {
        year: 1416,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 738.5',
          by: 'Uriah Smith',
          text: 'John Huss, the celebrated reformer, was a native of Bohemia, born in 1370, and educated at the university at Prague, where he received the',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 239.2',
          by: 'S. N. Haskell',
          text: 'Huss and Jerome in Bohemia lifted their voices against papal dogmas, and later Luther, the German monk, proclaimed liberty of conscience and salvation alone by faith in Jesus Christ.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        cites: 'Jerome',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 117.1',
          by: 'S. N. Haskell',
          text: 'Such men as Huss and Jerome, Ridley, Cranmer, and Latimer, suffered for the Word of God.',
        },
        prophecy: {
          verse: 'Revelation 6',
          symbol: 'The seven seals',
          links: ['seven-seals'],
        },
        cites: 'Jerome',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 306.2',
          by: 'S. N. Haskell',
          text: 'Wycliffe, Huss, Jerome, Luther, Melanchthon,-these, and hundreds of others, God used as a mouthpiece to proclaim the impending fall of Rome.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
        cites: 'Jerome',
      },
    ],
    context:
      "John Huss, rector of the university of Prague, preached Wycliffe's ideas in Czech and denounced indulgences. Summoned to the Council of Constance under a safe-conduct from the emperor Sigismund, he was condemned and burned on 6 July 1415; his friend Jerome of Prague was burned there in 1416. Bohemia rose in the Hussite wars that followed.",
    references: [
      {
        title: 'Jan Hus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Jan_Hus',
        read: '2026-12-21',
        note: 'Backs the context of John Huss and Jerome of Prague, c. 1369 AD–1416 AD.',
      },
      {
        title: 'Jerome of Prague',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Jerome_of_Prague',
        read: '2026-12-21',
        note: 'Backs the context of John Huss and Jerome of Prague, c. 1369 AD–1416 AD.',
      },
      {
        title: 'Jan Hus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Jan-Hus',
        read: '2026-12-21',
        note: 'Backs the context of John Huss and Jerome of Prague, c. 1369 AD–1416 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'nicopolis-1396',
    name: 'The crusade of Nicopolis',
    kind: 'battle',
    when: {
      from: {
        year: 1396,
        era: 'AD',
        date: '09-25',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 320.2',
          by: 'Alexander Keith',
          text: 'Sigismond, the Hungarian king, was the son and brother of the emperors of the West; his cause was that of Europe and THE CHURCH',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In 1396 King Sigismund of Hungary led a crusade of Hungarians, French and Burgundian knights and others against the Ottomans, who had conquered Bulgaria. On 25 September at Nicopolis on the Danube the impetuous French knights charged ahead and were destroyed by Bayezid's army; Sigismund barely escaped by river. It was the last great joint crusade of western Europe against the Turks before the fall of Constantinople.",
    references: [
      {
        title: 'Battle of Nicopolis',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Nicopolis',
        read: '2026-12-21',
        note: 'Backs the context of The crusade of Nicopolis, 1396 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'council-of-constance',
    name: 'Council of Constance',
    kind: 'council',
    when: {
      from: {
        year: 1414,
        era: 'AD',
      },
      to: {
        year: 1418,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 738.6',
          by: 'Uriah Smith',
          text: 'This was not granted, but on his way home he was seized, carried to Constance, and after the martyrdom of Huss, threatened with like torments.',
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 356.3',
          by: 'Alexander Keith',
          text: '“ The necessity of the reformation of the church in its head and members, as to discipline and manners, was acknowledged by the councils of Constance and Basil.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Council of Constance met from 1414 to 1418 to end the Great Schism, in which two and then three men claimed to be pope. It deposed or accepted the resignation of the rivals and elected Martin V in 1417, and declared a council's authority above the pope's. It condemned Wycliffe and burned John Huss and Jerome of Prague.",
    references: [
      {
        title: 'Council of Constance',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Council_of_Constance',
        read: '2026-12-21',
        note: 'Backs the context of Council of Constance, 1414 AD–1418 AD.',
      },
      {
        title: 'Council of Constance',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Council-of-Constance',
        read: '2026-12-21',
        note: 'Backs the context of Council of Constance, 1414 AD–1418 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'murad-ii',
    name: "Murad II's wars",
    kind: 'reign',
    when: {
      from: {
        year: 1421,
        era: 'AD',
      },
      to: {
        year: 1451,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'psc',
          ref: 'PSC 154.1',
          by: 'Josiah Litch',
          text: 'The year 1448, Amurath the Turkish sultan, besieged Coria, one of the strongest cities in the Roman empire.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 329.7',
          by: 'Alexander Keith',
          text: 'In 1421 the Ottoman empire was reunited under Amurath II, who, in the following year, laid siege in vain to Constantinople, with “an army of two hundred thousand Turks.”',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Murad II, the Amurath of older writers, was Ottoman sultan from 1421 to 1451. He besieged Constantinople in 1422 and took Thessalonica in 1430, and defeated the crusade of the Hungarians and Poles at Varna in 1444, where the young king Ladislas was killed. In 1446 he broke the Hexamilion wall across the isthmus of Corinth and ravaged the Morea, and in October 1448 he defeated John Hunyadi at the second battle of Kosovo. By his consent Constantine XI took the Byzantine throne in 1449; his son Mehmed II took Constantinople four years later.',
    references: [
      {
        title: 'Murad II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Murad_II',
        read: '2026-12-21',
        note: "Backs the context of Murad II's wars, 1421 AD–1451 AD.",
      },
      {
        title: 'Battle of Varna',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Varna',
        read: '2026-12-21',
        note: "Backs the context of Murad II's wars, 1421 AD–1451 AD.",
      },
      {
        title: 'Second Battle of Kosovo (1448)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Second_Battle_of_Kosovo_(1448)',
        read: '2026-12-21',
        note: "Backs the context of Murad II's wars, 1421 AD–1451 AD.",
      },
    ],
    differs: [
      {
        pioneer:
          'Litch writes that in the year 1448 Amurath besieged Coria, one of the strongest cities in the Roman empire (PSC 154.1).',
        reference:
          "No city named Coria is known among Murad II's sieges; in 1446 he stormed the wall at the isthmus of Corinth, and in 1448 he fought Hunyadi at Kosovo.",
      },
    ],
  },
  {
    id: 'siege-1422',
    name: "Murad II's siege of Constantinople, 1422",
    kind: 'battle',
    when: {
      from: {
        year: 1422,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 330.2',
          by: 'Alexander Keith',
          text: 'After a siege of two months, Amurath was recalled to Boursa by a domestic revolt, which had been kindled by Greek treachery, and was',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In 1422 the young sultan Murad II besieged Constantinople in revenge for the Byzantine court's support of a pretender, his uncle Mustafa, against him. The city's land walls held through the summer, and in September Murad lifted the siege when a revolt broke out in Anatolia behind him around his younger brother, also called Mustafa, whom the Greeks were said to have stirred up; the revolt ended with the brother's death. Constantinople bought peace by paying tribute and giving up most of its remaining towns, and it was left alone for some thirty years until Murad's son Mohammed II took it in 1453.",
    references: [
      {
        title: 'Siege of Constantinople (1422)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Constantinople_(1422)',
        read: '2026-12-21',
        note: "Backs the context of Murad II's siege of Constantinople, 1422, 1422 AD.",
      },
      {
        title: 'Murad II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Murad_II',
        read: '2026-12-21',
        note: "Backs the context of Murad II's siege of Constantinople, 1422, 1422 AD.",
      },
    ],
    differs: [],
  },
  {
    id: 'deacozes-1449',
    name: "Constantine XI takes the throne by the sultan's leave",
    kind: 'other',
    when: {
      from: {
        year: 1449,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 479.5',
          by: 'Uriah Smith',
          text: 'Commencing July 27, 1299, the one hundred and fifty years reach to 1449.',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
        cites: 'Litch',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 480.4',
          by: 'Uriah Smith',
          text: 'In the year 1449, John Palaeologus, the Greek emperor, died, but left no children to inherit his throne, and Constantine, his brother, succeeded to',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.3',
          by: 'Uriah Smith',
          text: 'and charcoal;’ tells of its earlier use by the Sultan Amurath, and also, as before said, of Mahomet’s foundry of larger cannon at Adrianople',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 485.1',
          by: 'Uriah Smith',
          text: 'Commencing when the one hundred and fifty years ended, July 27, 1449, the period would end Aug.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.1',
          by: 'S. N. Haskell',
          text: 'It closed July 27, 1449.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'July 27,1299 plus 150 years-July 27, 1449.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 176.2',
          by: 'S. N. Haskell',
          text: 'The power which came on the stage of action July 27, 1449, was to bear sway for an hour and a day and a',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 49.5',
          by: 'James White',
          text: 'Commencing July 27th, 1299, the one hundred and fifty years reach to 1449.',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 50.6',
          by: 'James White',
          text: 'In the year 1449, John Paleologus, the Greek emperor, died, but left no children to inherit his throne, and Constantine Deacozes succeeded to it.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 57.2',
          by: 'James White',
          text: 'Commencing when the one hundred and fifty years ended, in 1449, the period would end August 11th, 1840.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 181.1',
          by: 'Josiah Litch',
          text: 'Commencing July 27th, 1299, the one hundred and fifty years reach to 1449.',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 182.2',
          by: 'Josiah Litch',
          text: 'In the year 1449, John Paleologus, the Greek emperor, died, but left no children to inherit his throne, and Constantine Deacozes succeeded to it.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 189.1',
          by: 'Josiah Litch',
          text: 'Commencing when, the one hundred and fifty years ended, in 1449, the period would end August 11th, 1840.',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'review-1860',
          ref: '1687.151',
          by: 'Uriah Smith',
          text: 'It extended 150 years to 1449.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'review-1860',
          ref: '1687.154',
          by: 'Uriah Smith',
          text: 'This trumpet commenced July 27th, 1449, when the 150 years of the previous one ended.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.20',
          by: 'James White',
          text: '6th Trumpet—Commenced July 27, 1449, and continued 391 years and 15 days, until Aug.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 154.1',
          by: 'Josiah Litch',
          text: 'If we date the origin of this empire in 1299, the hundred and fifty years would end 1449.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 155.1',
          by: 'Josiah Litch',
          text: 'Up to the period of 1449, they had indeed tormented the Christian empire, but could not subject it.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 157.1',
          by: 'Josiah Litch',
          text: 'to the calculations already made, that the five months ended 1449, the hour, fifteen days, the day, one year, the month, thirty years, and',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 115.1',
          by: 'Josiah Litch',
          text: 'Beginning in 1299, the 150 years would end A. D. 1449.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: 'A. D. 1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.6',
          by: 'Josiah Litch',
          text: 'The time, 150years would bring us to 1449, when the fifth trumpet, would end, and the sixth begin to sound.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.9',
          by: 'Josiah Litch',
          text: 'Accordingly, from 1299 to 1449, the Turks were continually tormenting the Greeks by petty incursions and wars, yet without conqeoring them.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 318.6',
          by: 'Alexander Keith',
          text: '“ The Turkish scimitar,” (a great sword was given him,) “ was wielded with the same spirit by Amurath the First, the son of Orchan.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "When the Byzantine emperor John VIII Palaeologus died in 1448, his brother Constantine, called Dragases from his mother's family, succeeded. The empire was then little more than Constantinople, and he sent envoys to the Ottoman sultan Murad II (Amurath) for his consent, which Murad gave; Constantine was crowned at Mistra in January 1449. Older writers number him Constantine XIII. He fell defending the city in 1453.",
    references: [
      {
        title: 'Constantine XI Palaiologos',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constantine_XI_Palaiologos',
        read: '2026-12-21',
        note: "Backs the context of Constantine XI takes the throne by the sultan's leave, 1449 AD.",
      },
      {
        title: 'Murad II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Murad_II',
        read: '2026-12-21',
        note: "Backs the context of Constantine XI takes the throne by the sultan's leave, 1449 AD.",
      },
    ],
    differs: [],
    landmark: 'deacozes-1449',
  },
  {
    id: 'savonarola',
    name: 'Savonarola',
    kind: 'person',
    when: {
      from: {
        year: 1452,
        era: 'AD',
      },
      to: {
        year: 1498,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 359.3',
          by: 'Alexander Keith',
          text: 'Even in Italy, many, and among others the famous Savanavola, had the courage to declare, that Rome was become the image of Babylon; and',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Girolamo Savonarola, a Dominican friar, preached at Florence from 1490 against the corruption of the church and the city's luxury, foretelling judgment, and after the Medici fell in 1494 he guided a stern republic, with bonfires of vanities. He defied Pope Alexander VI, was excommunicated in 1497, and in 1498 was arrested, tortured, and hanged and burned in the square of Florence. Protestants later honoured him as a forerunner of the Reformation.",
    references: [
      {
        title: 'Girolamo Savonarola',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Girolamo_Savonarola',
        read: '2026-12-21',
        note: 'Backs the context of Savonarola, 1452 AD–1498 AD.',
      },
      {
        title: 'Girolamo Savonarola',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Girolamo-Savonarola',
        read: '2026-12-21',
        note: 'Backs the context of Savonarola, 1452 AD–1498 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'mehmed-ii',
    name: 'Mohammed II takes Constantinople',
    kind: 'fall',
    when: {
      from: {
        year: 1453,
        era: 'AD',
        date: '05-29',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 285.3',
          by: 'Uriah Smith',
          text: 'Europe, and quiet their dissensions at the moment of the conquest of Constantinople (having excited war among the old states of Europe), by giving',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 470.3',
          by: 'Uriah Smith',
          text: 'years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute of the ransom of the',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 481.2',
          by: 'Uriah Smith',
          text: 'died, and was succeeded in the empire, in 1451, by Mohammed II, who set his heart on securing Constantinople as the seat of his',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.3',
          by: 'Uriah Smith',
          text: 'by the Ottoman cannon, many breaches opened, and near the gate of St. Romanus, 484 four towers leveled with the ground:’ how, as ‘from',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 246.1',
          by: 'S. N. Haskell',
          text: 'In 1453, however, Constantinople was captured, and has since remained in the hands of the Turks, the boldest advocates of the doctrine of Mohammed.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'The death of Amurath in 1451, and the succession of Mohammed II., a wily man full of ambition and restless of restraint, did not retard the conquest.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 32.3',
          by: 'James White',
          text: 'years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or the ransom of the',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 51.4',
          by: 'James White',
          text: 'died, and was succeeded in the empire, in 1451, by Mahomet II., who set his heart on Constantinople, and determined to make it a',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 163.4',
          by: 'Josiah Litch',
          text: 'years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or the ransom of the',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 183.2',
          by: 'Josiah Litch',
          text: 'died, and was succeeded in the empire, in 1451, by Mahomet II., who set his heart on Constantinople, and determined to make it a',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 121.2',
          by: 'William Miller',
          text: 'of the fact is, that the history informs us that Mahomet II, came against Constantinople about the year A. D. 1450, with 122 an',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 155.1',
          by: 'Josiah Litch',
          text: 'This they effected, A. D. 1453, four years after the emperor obtained permission to ascend the throne.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        dated: {
          words: 'A. D. 1453',
          year: {
            year: 1453,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 117.2',
          by: 'Josiah Litch',
          text: 'After the fall of Constantinople, or the Turkish power located there, we may not look for any very signal event to take place as',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 276.2',
          by: 'Alexander Keith',
          text: 'years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or the ransom of the',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 328.2',
          by: 'Alexander Keith',
          text: 'But still a century elapsed before the fall of Constantinople.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Sultan Mehmed II first cut Constantinople off from the Black Sea in 1452 by building the fortress of Rumeli Hisar on the Bosphorus. He besieged the city from April 1453 with a great army and huge cannon, while fewer than eight thousand defenders, Genoese volunteers under Giovanni Giustiniani among them, held the land walls, and the Genoese colony of Galata across the Golden Horn kept a doubtful neutrality. Ships were hauled overland into the Golden Horn, and on 29 May the Turks broke in near the Gate of St Romanus; Constantine XI died fighting, and the city was sacked. The grand vizier Halil Pasha, Calil of older writers, who had urged peace with the Greeks, was put to death soon after. Mehmed made the city his capital and Hagia Sophia a mosque, and the fall ended the Roman empire in the East.',
    references: [
      {
        title: 'Fall of Constantinople',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fall_of_Constantinople',
        read: '2026-12-21',
        note: 'Backs the context of Mohammed II takes Constantinople, 1453 AD.',
      },
      {
        title: 'Mehmed II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Mehmed_II',
        read: '2026-12-21',
        note: 'Backs the context of Mohammed II takes Constantinople, 1453 AD.',
      },
      {
        title: 'Fall of Constantinople 1453',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/event/Fall-of-Constantinople-1453',
        read: '2026-12-21',
        note: 'Backs the context of Mohammed II takes Constantinople, 1453 AD.',
      },
      {
        title: 'Giovanni Giustiniani',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Giovanni_Giustiniani',
        read: '2026-12-21',
        note: 'Backs the context of Mohammed II takes Constantinople, 1453 AD.',
      },
      {
        title: 'Rumelihisarı',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Rumelihisar%C4%B1',
        read: '2026-12-21',
        note: 'Backs the context of Mohammed II takes Constantinople, 1453 AD.',
      },
    ],
    differs: [],
    landmark: 'constantinople-1453',
  },
  {
    id: 'post-1453-popes',
    name: 'The popes and the crusade against the Turks',
    kind: 'other',
    when: {
      from: {
        year: 1453,
        era: 'AD',
      },
      to: {
        year: 1481,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 357.5',
          by: 'Alexander Keith',
          text: 'same authority, and from the same page, it appears, that Callistus III., who was elevated to the popedom, during the very time of the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'After the fall of Constantinople the popes called on Europe to crusade against the Turks. Callistus III raised money and fleets and ordered the noon bell rung for victory, which came when John Hunyadi relieved Belgrade in 1456. Pius II, the humanist Aeneas Sylvius, took the cross himself and died at Ancona in 1464 waiting for a fleet that hardly came; Sixtus IV gave money against the Turkish landing at Otranto in 1480.',
    references: [
      {
        title: 'Pope Callixtus III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Callixtus_III',
        read: '2026-12-21',
        note: 'Backs the context of The popes and the crusade against the Turks, 1453 AD–1481 AD.',
      },
      {
        title: 'Pope Pius II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Pius_II',
        read: '2026-12-21',
        note: 'Backs the context of The popes and the crusade against the Turks, 1453 AD–1481 AD.',
      },
      {
        title: 'Siege of Belgrade (1456)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Belgrade_(1456)',
        read: '2026-12-21',
        note: 'Backs the context of The popes and the crusade against the Turks, 1453 AD–1481 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'luther',
    name: 'Martin Luther',
    kind: 'person',
    when: {
      from: {
        year: 1483,
        era: 'AD',
      },
      to: {
        year: 1546,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 4.1',
          by: 'Uriah Smith',
          text: 'system of literal interpretation, used by such men as Tyndale, Luther, and all the Reformers, and furnishing the basis for every advance step which',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 139.1',
          by: 'Uriah Smith',
          text: 'Luther having said that the church (meaning the true church) never burned heretics, Bellarmine, understanding it of the Romish Church, made answer: “This argument',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 263.5',
          by: 'Uriah Smith',
          text: 'The great Reformation by Luther and his co-workers furnished the help here foretold.',
        },
        prophecy: {
          verse: 'Daniel 11:34',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 490.1',
          by: 'Uriah Smith',
          text: 'Luther and his coadjutors did not preach it.',
        },
        prophecy: {
          verse: 'Revelation 10:1',
          symbol: 'The angel with the little book',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 518.2',
          by: 'Uriah Smith',
          text: 'God raised up the noble Luther and his colaborers to expose the true character of the papacy, and break the power with which superstition',
        },
        prophecy: {
          verse: 'Revelation 12:13',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 536.3',
          by: 'Uriah Smith',
          text: 'A short time before the great Reformation in the days of Martin Luther, not four hundred years ago, this Western Hemisphere was discovered.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 589.1',
          by: 'Uriah Smith',
          text: 'seem disposed to make quite a determined stand, claiming that Luther and his colaborers gave the first message, and that the two following messages',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 664.2',
          by: 'Uriah Smith',
          text: 'The Lutheran, the Presbyterian, and the Episcopalian churches are all branches of the [Roman] Catholic.',
        },
        prophecy: {
          verse: 'Revelation 18:1',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 741.3',
          by: 'Uriah Smith',
          text: 'Martin Luther, the greatest of reformers, was born in Saxony, in 1483.',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 239.2',
          by: 'S. N. Haskell',
          text: 'Huss and Jerome in Bohemia lifted their voices against papal dogmas, and later Luther, the German monk, proclaimed liberty of conscience and salvation alone by faith in Jesus Christ.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        cites: 'Jerome',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 252.1',
          by: 'S. N. Haskell',
          text: 'In the days of Luther and the Reformers the stream widened, and again the light flashed like streaks of lightning, piercing the darkness.',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 67.1',
          by: 'S. N. Haskell',
          text: 'morning star arises, so the early Reformers, from Wycliffe to Luther and his contemporaries, opened the Scriptures, and the first rays of light brought',
        },
        prophecy: {
          verse: 'Revelation 2:24',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 71.1',
          by: 'S. N. Haskell',
          text: 'In the days of Luther, Germany and the other countries of Europe, had an opportunity to develop this twofold nature of Protestantism.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 234.1',
          by: 'S. N. Haskell',
          text: 'The Reformation, in which Luther played such an important part, was more far reaching in its results than its most sanguine advocates could imagine',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 306.2',
          by: 'S. N. Haskell',
          text: 'Wycliffe, Huss, Jerome, Luther, Melanchthon,-these, and hundreds of others, God used as a mouthpiece to proclaim the impending fall of Rome.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
        cites: 'Jerome',
      },
    ],
    context:
      'Martin Luther was a German monk and professor at Wittenberg whose Ninety-five Theses against the sale of indulgences, posted in 1517, began the Protestant Reformation. He taught justification by faith alone and the authority of Scripture above popes and councils, refused to recant at the Diet of Worms in 1521 and was excommunicated. Hidden at the Wartburg he translated the New Testament into German. Protected by the princes of Saxony, he led the reform of the German churches until his death in 1546.',
    references: [
      {
        title: 'Martin Luther',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Martin_Luther',
        read: '2026-12-21',
        note: 'Backs the context of Martin Luther, 1483 AD–1546 AD.',
      },
      {
        title: 'Martin Luther',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Martin-Luther',
        read: '2026-12-21',
        note: 'Backs the context of Martin Luther, 1483 AD–1546 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'zwingli',
    name: 'Ulrich Zwingli',
    kind: 'person',
    when: {
      from: {
        year: 1484,
        era: 'AD',
      },
      to: {
        year: 1531,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 740.3',
          by: 'Uriah Smith',
          text: 'monks, but his attention being directed to the writings of Zwingli, after a diligent study of the Scriptures, he became a zealous advocate of',
        },
      },
    ],
    context:
      "Ulrich Zwingli, priest of the Great Minster at Zurich from 1519, led the Reformation in German Switzerland, preaching through the Bible and abolishing the mass in 1525. He disagreed with Luther over the Lord's Supper at Marburg in 1529. He was killed in battle against the Catholic cantons at Kappel in 1531.",
    references: [
      {
        title: 'Huldrych Zwingli',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Huldrych_Zwingli',
        read: '2026-12-21',
        note: 'Backs the context of Ulrich Zwingli, 1484 AD–1531 AD.',
      },
      {
        title: 'Huldrych Zwingli',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Huldrych-Zwingli',
        read: '2026-12-21',
        note: 'Backs the context of Ulrich Zwingli, 1484 AD–1531 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'alexander-vi',
    name: 'Pope Alexander VI (Rodrigo Borgia)',
    kind: 'reign',
    when: {
      from: {
        year: 1492,
        era: 'AD',
      },
      to: {
        year: 1503,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 357.6',
          by: 'Alexander Keith',
          text: 'Alexander VI., the last pope of the fifteenth century, having become the head of the church by bribery and largesses to the cardinals of',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Rodrigo Borgia, a Spaniard and nephew of an earlier pope, was elected Pope Alexander VI in 1492, by most accounts through bribing the cardinals. He openly advanced his children, among them Cesare and Lucrezia Borgia, used the wealth and arms of the church to build them principalities in central Italy, and lived as a worldly Renaissance prince. Savonarola preached against him in Florence and was burned in 1498. He died in August 1503 after a fever that struck him and Cesare together, which rumor at once said was poison meant for a cardinal and drunk by mistake; historians think malaria more likely. His reign became a byword for the corruption that the Reformation attacked fourteen years later.',
    references: [
      {
        title: 'Pope Alexander VI',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Alexander_VI',
        read: '2026-12-21',
        note: 'Backs the context of Pope Alexander VI (Rodrigo Borgia), 1492 AD–1503 AD.',
      },
      {
        title: 'Alexander VI',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Alexander-VI',
        read: '2026-12-21',
        note: 'Backs the context of Pope Alexander VI (Rodrigo Borgia), 1492 AD–1503 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'discovery-of-america',
    name: 'The discovery and conquest of the Americas',
    kind: 'other',
    when: {
      from: {
        year: 1492,
        era: 'AD',
      },
      to: {
        year: 1541,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 529.5',
          by: 'Uriah Smith',
          text: 'Alfred Townsend, speaking of the misfortunes that have attended the other governments on this continent (New World and Old, p. 635), says: —',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 246.1',
          by: 'S. N. Haskell',
          text: 'The discovery of America was due to the closing of the eastern passage to the rich islands of the Indian Ocean by the Mohammedans',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 306.1',
          by: 'S. N. Haskell',
          text: 'The treatment of Columbus by the Spanish government, one of the daughters of Rome, is an illustration of the tyranny exercised over body and mind.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
    ],
    context:
      "Christopher Columbus, sailing for Spain, reached the West Indies in October 1492. Spain followed with conquest: Balboa crossed Panama to the Pacific in 1513, Cortés overthrew the Aztec empire of Mexico from 1519, Pizarro the Inca empire of Peru from 1532, and De Soto explored the southeast of North America from 1539 to 1542. Spain's American empire poured silver into Europe, while its native peoples were decimated by war, forced labor and disease.",
    references: [
      {
        title: 'Christopher Columbus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Christopher_Columbus',
        read: '2026-12-21',
        note: 'Backs the context of The discovery and conquest of the Americas, 1492 AD–1541 AD.',
      },
      {
        title: 'Spanish colonization of the Americas',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Spanish_colonization_of_the_Americas',
        read: '2026-12-21',
        note: 'Backs the context of The discovery and conquest of the Americas, 1492 AD–1541 AD.',
      },
      {
        title: 'Christopher Columbus',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Christopher-Columbus',
        read: '2026-12-21',
        note: 'Backs the context of The discovery and conquest of the Americas, 1492 AD–1541 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'tyndale',
    name: 'William Tyndale',
    kind: 'person',
    when: {
      from: {
        year: 1494,
        era: 'AD',
      },
      to: {
        year: 1536,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 4.1',
          by: 'Uriah Smith',
          text: 'the system of literal interpretation, used by such men as Tyndale, Luther, and all the Reformers, and furnishing the basis for every advance step',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 739.1',
          by: 'Uriah Smith',
          text: 'William Tyndale, an eminent English divine, was born about 1484.',
        },
      },
    ],
    context:
      'William Tyndale was an English scholar who translated the New Testament from Greek into English, printed at Worms in 1526 and smuggled into England, where church authorities burned copies. He went on to translate much of the Old Testament from Hebrew. Betrayed in Antwerp, he was strangled and burned at Vilvoorde in 1536; much of his wording passed into the King James Version.',
    references: [
      {
        title: 'William Tyndale',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/William_Tyndale',
        read: '2026-12-21',
        note: 'Backs the context of William Tyndale, c. 1494 AD–1536 AD.',
      },
      {
        title: 'William Tyndale',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/William-Tyndale',
        read: '2026-12-21',
        note: 'Backs the context of William Tyndale, c. 1494 AD–1536 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'melanchthon',
    name: 'Philip Melanchthon and the Augsburg Confession',
    kind: 'person',
    when: {
      from: {
        year: 1497,
        era: 'AD',
      },
      to: {
        year: 1560,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 741.3',
          by: 'Uriah Smith',
          text: 'The confession of Augsburg, the standard of their faith, was then drawn up.',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 239.3',
          by: 'S. N. Haskell',
          text: 'And that from a child thou hast known the holy scriptures, which are able to make thee wise unto 240 work of reform by Melanchthon, the noted teacher in Wittenberg.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 306.2',
          by: 'S. N. Haskell',
          text: 'Wycliffe, Huss, Jerome, Luther, Melanchthon,-these, and hundreds of others, God used as a mouthpiece to proclaim the impending fall of Rome.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
        cites: 'Jerome',
      },
    ],
    context:
      "Philip Melanchthon, professor of Greek at Wittenberg, was Luther's closest colleague and the systematic teacher of the Lutheran Reformation. He drafted the Augsburg Confession, presented to Charles V at the Diet of Augsburg in June 1530, the chief statement of Lutheran faith. Gentler than Luther, he sought agreement with the Reformed and even with Rome.",
    references: [
      {
        title: 'Philip Melanchthon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Philip_Melanchthon',
        read: '2026-12-21',
        note: 'Backs the context of Philip Melanchthon and the Augsburg Confession, 1497 AD–1560 AD.',
      },
      {
        title: 'Augsburg Confession',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Augsburg_Confession',
        read: '2026-12-21',
        note: 'Backs the context of Philip Melanchthon and the Augsburg Confession, 1497 AD–1560 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'calvin',
    name: 'John Calvin and Geneva',
    kind: 'person',
    when: {
      from: {
        year: 1509,
        era: 'AD',
      },
      to: {
        year: 1564,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 742.2',
          by: 'Uriah Smith',
          text: 'John Calvin, an eminent reformer, and founder of the religious sect known as Calvinists, was born in 1509.',
        },
      },
    ],
    context:
      "John Calvin was a French lawyer's son, trained in law and the new humanist learning, who joined the reform about 1533 and had to flee France. In 1536 he published at Basel the first edition of his Institutes of the Christian Religion, the most widely read statement of Protestant teaching, and the same year was drawn into the reform of Geneva. Expelled in 1538, he spent three years at Strasbourg ministering to French refugees and taking part in the colloquies with Catholic theologians at Worms and Regensburg, then returned to Geneva in 1541 and led its church until his death in 1564. His academy trained preachers for France, the Netherlands, Scotland and England, and the Reformed churches that followed his teaching came to be called Calvinist.",
    references: [
      {
        title: 'John Calvin',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_Calvin',
        read: '2026-12-21',
        note: 'Backs the context of John Calvin and Geneva, 1509 AD–1564 AD.',
      },
      {
        title: 'John Calvin',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/John-Calvin',
        read: '2026-12-21',
        note: 'Backs the context of John Calvin and Geneva, 1509 AD–1564 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'henry-viii',
    name: 'Henry VIII and the break with Rome',
    kind: 'reign',
    when: {
      from: {
        year: 1509,
        era: 'AD',
      },
      to: {
        year: 1547,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 739.2',
          by: 'Uriah Smith',
          text: 'He was also a servile adherent of Henry VIII.',
        },
      },
    ],
    context:
      'Henry VIII, king of England from 1509, broke with Rome when the pope would not annul his marriage to Catherine of Aragon. The Act of Supremacy of 1534 made the king head of the Church of England; with Thomas Cromwell he dissolved the monasteries, and an English Bible was set in the churches in 1538. In doctrine he remained largely Catholic, burning Protestants and Catholics alike.',
    references: [
      {
        title: 'Henry VIII',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Henry_VIII',
        read: '2026-12-21',
        note: 'Backs the context of Henry VIII and the break with Rome, 1509 AD–1547 AD.',
      },
      {
        title: 'English Reformation',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/English_Reformation',
        read: '2026-12-21',
        note: 'Backs the context of Henry VIII and the break with Rome, 1509 AD–1547 AD.',
      },
      {
        title: 'Henry VIII king of England',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Henry-VIII-king-of-England',
        read: '2026-12-21',
        note: 'Backs the context of Henry VIII and the break with Rome, 1509 AD–1547 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'servetus',
    name: 'Michael Servetus',
    kind: 'person',
    when: {
      from: {
        year: 1511,
        era: 'AD',
      },
      to: {
        year: 1553,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 605.1',
          by: 'Uriah Smith',
          text: 'Witness the burning of Michael Servetus by the Protestants of Geneva with John Calvin at their head.',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
    ],
    context:
      'Michael Servetus was a Spanish physician and theologian who denied the doctrine of the Trinity. Condemned by the Catholic Inquisition in France, he escaped, but was arrested in Geneva, where John Calvin led the church, tried for heresy and burned on 27 October 1553. His death was a scandal to some Protestants and became a classic case in arguments for religious toleration. Calvin, the reformer of Geneva, shaped the Reformed churches of France, the Netherlands, Scotland and New England.',
    references: [
      {
        title: 'Michael Servetus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Michael_Servetus',
        read: '2026-12-21',
        note: 'Backs the context of Michael Servetus, 1511 AD–1553 AD.',
      },
      {
        title: 'John Calvin',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_Calvin',
        read: '2026-12-21',
        note: 'Backs the context of Michael Servetus, 1511 AD–1553 AD.',
      },
      {
        title: 'Michael Servetus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Michael-Servetus',
        read: '2026-12-21',
        note: 'Backs the context of Michael Servetus, 1511 AD–1553 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'fifth-lateran',
    name: 'Fifth Lateran Council',
    kind: 'council',
    when: {
      from: {
        year: 1512,
        era: 'AD',
      },
      to: {
        year: 1517,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 136.3',
          by: 'Uriah Smith',
          text: 'A Venetian prelate in the fourth session of the Lateran, addressed the pope as follows: “Thou art our Shepherd, our Physician, in short, a second God upon earth.”',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
    ],
    context:
      'The Fifth Lateran Council met in the Lateran palace in Rome from 1512 to 1517 under Popes Julius II and Leo X, called against a rival council backed by France. It confirmed papal authority over councils, approved an agreement with France, and spoke of church reform without carrying it out. The speeches at its sessions praised the pope in lofty terms; a few months after it closed, Luther posted his theses.',
    references: [
      {
        title: 'Fifth Council of the Lateran',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fifth_Council_of_the_Lateran',
        read: '2026-12-21',
        note: 'Backs the context of Fifth Lateran Council, 1512 AD–1517 AD.',
      },
      {
        title: 'Fifth Lateran Council',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Fifth-Lateran-Council',
        read: '2026-12-21',
        note: 'Backs the context of Fifth Lateran Council, 1512 AD–1517 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'knox',
    name: 'John Knox',
    kind: 'person',
    when: {
      from: {
        year: 1514,
        era: 'AD',
      },
      to: {
        year: 1572,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 742.3',
          by: 'Uriah Smith',
          text: 'John Knox, the celebrated Scotch reformer, was born in 1505, and was educated at St. Andrew’s University.',
        },
      },
    ],
    context:
      'John Knox, a Scottish priest turned Protestant, served as a galley slave of the French, ministered in England under Edward VI and in Geneva with Calvin. Returning to Scotland in 1559 he led the Reformation there; the Scottish parliament abolished papal authority in 1560, and he opposed the Catholic Mary, Queen of Scots, from the pulpit of St Giles. He died in Edinburgh in 1572.',
    references: [
      {
        title: 'John Knox',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_Knox',
        read: '2026-12-21',
        note: 'Backs the context of John Knox, c. 1514 AD–1572 AD.',
      },
      {
        title: 'John Knox',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/John-Knox',
        read: '2026-12-21',
        note: 'Backs the context of John Knox, c. 1514 AD–1572 AD.',
      },
    ],
    differs: [],
  },
];
