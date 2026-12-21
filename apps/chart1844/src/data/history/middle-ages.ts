import type { NamedRecord } from './schema.ts';

/** The records of history from the barbarian kingdoms to the eve of the Reformation: the papacy, the Saracens and the Turks. */
export const middleAges: ReadonlyArray<NamedRecord> = [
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
        ref: 'DAR 255.3',
        names: 'Clovis',
        text: 'Up to the time of the conversion of Clovis, king of France, A. D. 496, the French and other 256 nations of Western Rome',
        dated: {
          words: 'A. D. 496',
          year: {
            year: 496,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 258.2',
        names: 'Clovis',
        text: 'Among its supporters there is one stern and successful conqueror (Clovis); but soon he also bows before the power of the -new faith, and becomes its champion.',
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
        ref: 'DAR 131.4',
        names: 'Simplicius',
        text: 'When, on the death of Pope Simplicius, A. D. 483, the clergy and people had assembled for the election of a new pope, suddenly',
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
      {
        title: 'Pope_Symmachus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Symmachus',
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
        ref: 'DAR 256.3',
        names: 'Anastasius',
        text: 'He received adulation as the successor of St. Peter, and struck the key-note of papal assumption by presuming to excommunicate the emperor Anastasius.',
      },
      {
        ref: 'DAR 257.1',
        names: 'Anastasius',
        text: 'Without his diadem, and in the posture of a suppliant, Anastasius appeared on the throne of the circus.',
        cites: 'Gibbon',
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
        ref: 'DAR 130.2',
        names: 'Theodoric',
        text: 'Theodoric, the great king of Italy, and hero of the ‘Nibelungen Lied,’ was an Arian.',
      },
      {
        ref: 'DAR 132.1',
        names: 'Theodoric',
        text: 'Theodoric had come to the throne of the Ostrogothic kingdom in Moesia and Pannonia.',
      },
      {
        ref: 'DAR 132.2',
        names: 'Theodoric',
        text: 'East, having commenced a persecution against the Arians in 523, Theodoric summoned Pope John into his presence, and thus addressed him: “If the emperor',
      },
      {
        ref: 'DAR 133.1',
        names: 'Theodoric',
        text: 'Catholics in the West, who were either subject to King Theodoric, or to other Arian princes in alliance with him.”',
      },
      {
        ref: 'DAR 133.2',
        names: 'Theodoric',
        text: 'The feelings of the papal party toward Theodoric may be accurately estimated, according to a quotation already given, by the vengeance which they took',
      },
      {
        ref: 'DAR 258.4',
        names: 'interposition of an Arian king',
        text: 'The bloody contest which placed him in the chair was decided by the interposition of an Arian king.',
        shares: ['arianism'],
      },
      {
        ref: 'DAR 464.2',
        names: 'Theodoric',
        text: '‘The royalty of Theodoric was proclaimed by the Goths (March 5, A. D. 493), with the tardy, reluctant, ambiguous consent of the emperor of the East.’',
        dated: {
          words: 'A. D. 493',
          year: {
            year: 493,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 464.3',
        names: 'Theodoric',
        text: 'The consulship and the senate [“the moon and the stars”] were not abolished by Theodoric.',
      },
      {
        ref: 'DAR 466.1',
        names: 'Theodoric',
        text: 'Theodoric, the Ostrogoth, on destroying the Heruli 467 and their kingdom at Rome and Ravenna, ruled in Italy from A. D. 493 to 526',
        cites: 'Elliott',
      },
      {
        ref: 'SSTR 27.1',
        names: 'Theodoric',
        text: '“A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest.',
      },
      {
        ref: 'SSTR 27.2',
        names: 'Theodoric',
        text: 'The consulship and the senate were not abolished by Theodoric.',
      },
      {
        ref: 'PREX2 158.1',
        names: 'Theodoric',
        text: '“A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest.',
      },
      {
        ref: 'PREX2 158.2',
        names: 'Theodoric',
        text: 'The consulship and the senate were not abolished by Theodoric.',
      },
      {
        ref: 'SOT1 264.4',
        names: 'Theodoric',
        text: 'A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest. “ The',
      },
      {
        ref: 'SOT1 265.3',
        names: 'Theodoric',
        text: 'The consulship and the senate were not abolished by Theodoric. “ A Gothic historian applauds the consulship of Theodoric as the height of all',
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
        ref: 'DAR 207.2',
        names: 'Symmachus',
        text: 'Vatican copy of the Septuagint, which reads 2400, followed by Symmachus; and some copies noticed by Jerome, 2200, both evidently literal errors in excess',
        cites: 'Hales',
      },
      {
        ref: 'DAR 256.3',
        names: 'Symmachus',
        text: 'In 498, Symmachus ascended the pontifical throne as a recent convert from paganism.',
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
        ref: 'DAR 134.2',
        names: 'Belisarius',
        text: 'that the Catholics everywhere hailed as deliverers the army of Belisarius, the general of Justinian.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 135.1',
        names: 'Belisarius',
        text: 'The Vandals fell before the victorious arms of Belisarius in 534; and the Goths, retiring, left him in undisputed possession of Rome in 538.',
        shares: ['vandal-war-533'],
        dated: {
          words: '534',
          year: {
            year: 534,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 261.2',
        names: 'Belisarius',
        text: 'The management of the campaign was entrusted to Belisarius.',
      },
      {
        ref: 'DAR 262.1',
        names: 'Belisarius',
        text: 'Belisarius entered Rome Dec.',
      },
      {
        ref: 'DAR 465.1',
        names: 'Belisarius',
        text: 'The next revolution in Italy was in subjection to Belisarius, the general of Justinian, emperor of the East.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 466.1',
        names: 'Belisarius',
        text: 'D. 493 to 526 as an independent sovereign; and on Belisarius’s and Narses’s conquest of Italy from the Ostrogoths (a conquest preceded by wars',
        cites: 'Elliott',
      },
      {
        ref: 'SDP 94.2',
        names: 'Belisarius',
        text: 'emperor, whose seat was at Constantinople, working through the general Belisarius, was the power which overthrew the three kingdoms represented by the three horns',
      },
      {
        ref: 'SDP 230.2',
        names: 'Belisarius',
        text: 'The success of Justinian was due to the services, throughout the greater part of his reign, of the celebrated general Belisarius.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 231.2',
        names: 'Belisarius',
        text: 'A force of Romans, the largest Belisarius could command from the weakened empire, aided by recruits from the east, landed in Africa.',
      },
      {
        ref: 'SDP 232.1',
        names: 'Belisarius',
        text: 'Gibbon thus described the scene: “From the palace of Belisarius the procession was conducted through the streets to the hippodrome',
        cites: 'Gibbon',
      },
      {
        ref: 'SDP 233.1',
        names: 'Belisarius',
        text: 'Justinian was the reigning emperor, and most of the work was done by Belisarius, this same general, between the years 533 and 538.',
        dated: {
          words: '533',
          year: {
            year: 533,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'SSTR 28.1',
        names: 'Belisarius',
        text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the east.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 159.1',
        names: 'Belisarius',
        text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the East.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 265.4',
        names: 'Belisarius',
        text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the East.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 266.2',
        names: 'Belisarius',
        text: 'The city that had ruled the world, as if in mockery of human greatness, was conquered by the eunuch Narses, the successor of Belisarius.',
      },
      {
        ref: 'SOT1 266.3',
        names: 'Belisarius',
        text: 'from their country, some were rescued by an officer of Belisarius, and transported from Campania to Sicily; while others were too guilty to confide',
        cites: 'Gibbon’s',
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
        ref: 'DAR 256.2',
        names: 'Arthur',
        text: 'In England, Arthur, the first Christian king, founded the Christian worship on the ruins of the pagan.',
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
        ref: 'DAR 255.3',
        names: '508',
        text: 'As we approach the year A. D. 508, we behold a grand crisis ripening between Catholicism and the pagan influences still existing in the empire.',
        dated: {
          words: 'A. D. 508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 256.1',
        names: '508',
        text: 'From the time when these successes were fully accomplished, namely, 508, the papacy was triumphant so far as paganism was concerned; for though the',
      },
      {
        ref: 'DAR 256.2',
        names: '508',
        text: '2, p. 124), who claims to be exact in the chronology of events, states that he was elected monarch of Britain in 508.',
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 256.4',
        names: '508',
        text: 'In 508 their partizan zeal culminated in a whirlwind of fanaticism and civil war, which swept in fire and blood through the streets of the eastern capital.',
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 257.2',
        names: '508',
        text: 'Let it be marked that in this year, 508, paganism had so far declined, and Catholicism had so far relatively increased in strength, that',
      },
      {
        ref: 'DAR 258.2',
        names: '508',
        text: '“We now invite our modern Gamaliels to take a position with us in the place of the sanctuary of paganism (since claimed as the ‘patrimony of St. Peter’) in 508.',
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 258.4',
        names: '508',
        text: 'In 508 the mine is sprung beneath the throne of the Eastern empire.',
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 259.1',
        names: '508',
        text: 'From these evidences we think it clear that the daily, or paganism, was taken away in A. D. 508.',
        dated: {
          words: 'A. D. 508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 259.2',
        names: '508',
        text: 'From the year 508 his progress toward universal supremacy was without a parallel.',
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 313.2',
        names: '508',
        text: 'For the historical events showing how this was accomplished in 508, see on chapter 11:31.',
      },
      {
        ref: 'DAR 314.2',
        names: '508',
        text: 'with the 1290 years, which commenced, as shown above, in 508.',
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 233.2',
        names: '508',
        text: 'The last contest with paganism was in 508 when the Britons accepted Christianity; the “daily” spoken of in Daniel had been taken away.',
        dated: {
          words: '508',
          year: {
            year: 508,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 264.2',
        names: '508',
        text: 'time that the daily is taken away,” that is, from 508 A. D., “there shall be a thousand two hundred and ninety days” until',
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
      'Smith and Haskell date the taking away of "the daily", which they read as paganism, to 508, and gather several events around that year. In 507 Clovis, king of the Franks, defeated the Visigoths under Alaric II at Vouillé near Poitiers and drove them from most of Gaul. The eastern emperor Anastasius then honoured him with the insignia of a consul. Many scholars now put the baptism of Clovis as a Catholic in December 508, though tradition has it in 496.',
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
    landmark: 'daily-508',
  },
  {
    id: 'john-i-justin',
    name: 'Pope John I sent to Constantinople',
    kind: 'person',
    when: {
      from: {
        year: 523,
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
        ref: 'DAR 132.2',
        names: 'Pope John',
        text: 'commenced a persecution against the Arians in 523, Theodoric summoned Pope John into his presence, and thus addressed him: “If the emperor [Justin, the',
        cites: 'Justin',
      },
      {
        ref: 'DAR 257.1',
        names: 'uncle of Justinian',
        text: 'by the dying Anastasius, and more faithfully performed by the uncle of Justinian.',
        shares: ['justinian'],
        cites: 'Gibbon',
      },
    ],
    context:
      'John I was bishop of Rome from 523 to 526, while the Arian king Theodoric ruled Italy. Theodoric sent him to Constantinople to have the emperor Justin moderate a decree of 523 against the Arians, and threatened reprisals against the Catholics of the West if he failed. He was largely successful, but on his return Theodoric had him imprisoned at Ravenna, where he died of ill treatment.',
    references: [
      {
        title: 'Pope John I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_John_I',
        read: '2026-12-21',
        note: 'Backs the context of Pope John I sent to Constantinople, 523 AD–526 AD.',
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
        ref: 'DAR 201.2',
        names: 'Dionysius Exiguus',
        text: 'In the year which is now numbered A. D. 532, Dionysius Exiguus, a Scythian by birth, and a Roman abbot, who flourished in the',
        dated: {
          words: 'A. D. 532',
          year: {
            year: 532,
            era: 'AD',
          },
        },
        cites: 'Dion',
      },
      {
        ref: 'DAR 205.2',
        names: 'vulgar era',
        text: 'From this period downward we have the undisputed canon of Ptolemy, and the undoubted era of Nabonassar, extending below our vulgar era.',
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
        ref: 'DAR 132.2',
        names: 'Justinian',
        text: 'thus addressed him: “If the emperor [Justin, the predecessor of Justinian] does not think fit to revoke the edict which he has lately issued',
        cites: 'Justin',
      },
      {
        ref: 'DAR 134.2',
        names: 'Justinian',
        text: 'Such was the position of affairs, when, in 533, Justinian entered upon his Vandal and Gothic wars.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 134.3',
        names: 'Justinian',
        text: 'Justinian published a similar decree.”',
        cites: 'Justin',
      },
      {
        ref: 'DAR 135.2',
        names: 'Justinian',
        text: 'Procopius relates that the African war was undertaken by Justinian for the relief of the Christians (Catholics) in that quarter; and that when he',
        cites: 'Procopius',
      },
      {
        ref: 'DAR 135.3',
        names: 'Justinian',
        text: 'and the Goths out of Italy, by the arms of Justinian.” — Mosheim’s Church History, cent.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 141.1',
        names: 'Justinian',
        text: 'The edict of the emperor Justinian, dated A. D. 533, made the bishop of Rome the head of all the churches.',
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
        ref: 'DAR 201.2',
        names: 'Justinian',
        text: 'and a Roman abbot, who flourished in the reign of Justinian, invented the Christian era.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 257.1',
        names: 'Justinian',
        text: 'dying Anastasius, and more faithfully performed by the uncle of Justinian.',
        shares: ['john-i-justin'],
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 259.3',
        names: 'Justinian',
        text: 'When Justinian was about to commence the Vandal war, A. D. 533, an enterprise of no small magnitude and difficulty, he wished to secure',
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
        ref: 'DAR 260.1',
        names: 'Justinian',
        text: '“Justinian, pious, fortunate, renowned, triumphant, emperor, consul, etc., to John, the most holy archbishop of our city of Rome, and patriarch.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 260.5',
        names: 'Justinian',
        text: 'the following year, 534, observes that among the virtues of Justinian, “one shines as a star, — his reverence for the apostolic chair, to',
        cites: 'Justin',
      },
      {
        ref: 'DAR 260.6',
        names: 'Justinian',
        text: 'The “Novellae” of the Justinian code give unanswerable proof of the authenticity of the title.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 261.1',
        names: 'Justinian',
        text: 'the founder of the supremacy of Rome; they ascend to Justinian as the only legitimate source, and rightly date the title from the memorable',
        cites: 'Justin',
      },
      {
        ref: 'DAR 261.2',
        names: 'Justinian',
        text: 'Arians in faith, and strongly opposed to the religion of Justinian and the pope.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 262.3',
        names: 'Justinian',
        text: 'Nothing now stood in the way of the pope to prevent his exercising the power conferred upon him by Justinian five years before.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 407.3',
        names: 'Justinian',
        text: 'emperors from the days of Constantine until the reign of Justinian, when he gave the same judicial power to the bishop of Rome.” —',
        cites: 'Justin',
      },
      {
        ref: 'DAR 465.1',
        names: 'Justinian',
        text: '‘The Roman Consulship Extinguished by Justinian, A. D. 541,’ is the title of the last paragraph of the fortieth chapter of Gibbon’s History of',
        dated: {
          words: 'A. D. 541',
          year: {
            year: 541,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'SDP 94.2',
        names: 'Justinian',
        text: 'Vandals in 534, and the Ostrogoths in 538 A. D. Justinian, the emperor, whose seat was at Constantinople, working through the general Belisarius, was',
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
        ref: 'SDP 95.3',
        names: 'Justinian',
        text: 'This was A. D. 538, when the last of the three horns was plucked up and the decree Justinian made in 533 went into effect.',
        shares: ['justinian-decree-533'],
        cites: 'Justin',
      },
      {
        ref: 'SDP 230.1',
        names: 'Justinian',
        text: 'As Constantinople was the representative of this northern division in his day, so later, between 527 and 565, Justinian became champion of the Catholic cause.',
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
        ref: 'SDP 230.2',
        names: 'Justinian',
        text: '231 Justinian’s reign was the most brilliant period of Byzantine history after the death of Constantine, and historians agree that among his greatest military',
        cites: 'Justin',
      },
      {
        ref: 'SDP 231.1',
        names: 'Justinian',
        text: 'Under pretense of protecting the dethroned Hilderis, the emperor Justinian prepared for a war in Africa.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 231.2',
        names: 'Justinian',
        text: 'holy rites, and loudly proclaimed the creed of Athanasius and Justinian.”',
        cites: 'Justin',
      },
      {
        ref: 'SDP 232.1',
        names: 'Justinian',
        text: 'In the autumn of 534 Justinian granted a triumph to Belisarius.',
        dated: {
          words: '534',
          year: {
            year: 534,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'SDP 232.2',
        names: 'Justinian',
        text: '233 who remained plotted against the government and the general who represented Justinian.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 233.1',
        names: 'Justinian',
        text: 'Justinian was the reigning emperor, and most of the work was done by Belisarius, this same general, between the years 533 and 538.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 233.2',
        names: 'Justinian',
        text: 'The harvest of the seed sown in the days of Constantine was reaped in the reign of Justinian, whose military and civil power supported “the abomination that maketh desolate.”',
        cites: 'Justin',
      },
      {
        ref: 'SDP 233.3',
        names: 'Justinian',
        text: 'legacy to later times, is the work of this same Justinian.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 234.1',
        names: 'Justinian',
        text: 'Constantine and Justinian were the two men instrumental above all others in forming the papacy, and giving it civil power.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 235.2',
        names: 'Justinian',
        text: 'The work of Constantine and Justinian in gaining power for this new organization was parallel to the conquests of Cyrus, Alexander, and Cæsar in their conquests for their respective nations.',
        cites: 'Justin',
      },
      {
        ref: 'SSP 229.1',
        names: 'Justinian',
        text: 'laid the foundation of the papacy; but it remained for Justinian to complete the edifice in 533 a. d., by declaring that memorable decree',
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
        ref: 'SSP 296.2',
        names: 'Justinian',
        text: '533, when Justinian published his decree, recognizing the head of the Roman diocese as head of the government of Rome, and a. d.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 28.1',
        names: 'Justinian',
        text: '‘The Roman consulship extinguished by Justinian, A. D. 541,’ is the title of the last paragraph of the fortieth chapter of Gibbon’s History of',
        dated: {
          words: 'A. D. 541',
          year: {
            year: 541,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'SSTR 29.1',
        names: 'Justinian',
        text: 'by conferring on the pope all authority over the churches, Justinian laid his helping hand to the promotion of the papal supremacy, which afterwards',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.1',
        names: 'Justinian',
        text: 'The spiritual supremacy of the pope, it may be remembered, was acknowledged and maintained, after the fall of Rome, by the emperor Justinian.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 159.1',
        names: 'Justinian',
        text: '‘The Roman consulship extinguished by Justinian, A. D. 541,’ is the title of the last paragraph of the fortieth chapter of Gibbon’s History of',
        dated: {
          words: 'A. D. 541',
          year: {
            year: 541,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.2',
        names: 'Justinian',
        text: 'by conferring on the pope all authority over the churches, Justinian laid his helping hand to the promotion of the papal supremacy, 161 which',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 162.1',
        names: 'Justinian',
        text: 'The spiritual supremacy of the pope, it may be remembered, was acknowledged and maintained, after the fall of Rome, by the emperor Justinian.',
        cites: 'Justin',
      },
      {
        ref: 'PSC 161.1',
        names: 'Justinian',
        text: 'At the time when Justinian, emperor of Constantinople, decreed the bishop of Rome head of all bishops and churches, and by his arms reduced',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 265.4',
        names: 'Justinian',
        text: 'what barbarians had hallowed. “ The Roman consulship EXTINGUISHED by Justinian A. D. 541,” is the title of the last paragraph of the fortieth',
        dated: {
          words: 'A. D. 541',
          year: {
            year: 541,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'SOT1 266.3',
        names: 'Justinian',
        text: 'could long delay the progress of the conqueror ; and Justinian once more received the keys of Rome, which, under his reign had been',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 268.4',
        names: 'Justinian',
        text: 'by conferring on the pope all authority over the churches, Justinian laid his helping hand to the promotion of the papal suprem-',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 273.2',
        names: 'Justinian',
        text: 'The spiritual supremacy of the pope, it may be remembered, was acknowledged and maintained, after the fall of Rome, by the emperor Justinian.',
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
        ref: 'SOT1 275.3',
        names: 'Nushirvan',
        text: 'the Tigris and Euphrates, the reign of the grandson of Nushirvan was suddenly extended to the Hellespont and the Nile, the ancient limits of',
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
    ],
    differs: [],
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
        ref: 'DAR 135.1',
        names: 'The Vandals fell before the victorious arms of Belisarius',
        text: 'The Vandals fell before the victorious arms of Belisarius in 534; and the Goths, retiring, left him in undisputed possession of Rome in 538.',
        shares: ['vandals', 'belisarius'],
        dated: {
          words: '534',
          year: {
            year: 534,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 135.2',
        names: 'African war',
        text: 'Procopius relates that the African war was undertaken by Justinian for the relief of the Christians (Catholics) in that quarter; and that when he',
        cites: 'Procopius',
      },
      {
        ref: 'DAR 135.3',
        names: 'Vandals were driven out of Africa',
        text: 'transitory, and its prosperous days were entirely eclipsed when the Vandals were driven out of Africa, and the Goths out of Italy, by the',
        shares: ['vandals'],
      },
      {
        ref: 'DAR 259.3',
        names: 'Vandal war',
        text: 'When Justinian was about to commence the Vandal war, A. D. 533, an enterprise of no small magnitude and difficulty, he wished to secure',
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
        ref: 'SDP 231.1',
        names: 'Hilderis',
        text: 'The Vandals were Arians, but Hilderis, the grandson of their chief warrior, the noted Genseric, favored the Catholic faith.',
      },
      {
        ref: 'SDP 231.2',
        names: 'landed in Africa',
        text: 'A force of Romans, the largest Belisarius could command from the weakened empire, aided by recruits from the east, landed in Africa.',
      },
      {
        ref: 'SDP 232.1',
        names: 'granted a triumph to Belisarius',
        text: 'In the autumn of 534 Justinian granted a triumph to Belisarius.',
        dated: {
          words: '534',
          year: {
            year: 534,
            era: 'AD',
          },
        },
        cites: 'Justin',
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
        ref: 'DAR 134.2',
        names: 'that memorable',
        text: 'influence of the pope and the Catholic party, he issued that memorable decree which was to constitute the pope the head of all the',
      },
      {
        ref: 'DAR 141.1',
        names: 'A. D. 533',
        text: 'The edict of the emperor Justinian, dated A. D. 533, made the bishop of Rome the head of all the churches.',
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
        ref: 'DAR 259.3',
        names: 'A. D. 533',
        text: 'When Justinian was about to commence the Vandal war, A. D. 533, an enterprise of no small magnitude and difficulty, he wished to secure',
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
        ref: 'DAR 260.3',
        names: 'HEAD OF ALL THE',
        text: 'moved without the knowledge of your holiness, who is THE HEAD OF ALL THE HOLT CHURCHES; for in all things, as we have already',
        cites: 'Justin',
      },
      {
        ref: 'DAR 260.4',
        names: 'letter of that date',
        text: 'sent before the 25th of March, 533; for in his letter of that date to Epiphanius, he speaks of its having been already despatched',
        dated: {
          words: '533',
          year: {
            year: 533,
            era: 'AD',
          },
        },
        cites: 'Croly',
      },
      {
        ref: 'DAR 261.2',
        names: 'decree of Justinian',
        text: 'Such were the circumstances attending the decree of Justinian.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 546.3',
        names: 'letter of Justinian',
        text: 'or the establishment of papal supremacy, dates from the famous letter of Justinian, which was made effective in A. D. 538, constituting the pope',
        cites: 'Justin',
      },
      {
        ref: 'SDP 95.3',
        names: 'the decree Justinian made in 533',
        text: 'This was A. D. 538, when the last of the three horns was plucked up and the decree Justinian made in 533 went into effect.',
        shares: ['justinian'],
        cites: 'Justin',
      },
      {
        ref: 'SSP 229.1',
        names: 'in 533 a. d., by declaring that memorable decree',
        text: 'papacy; but it remained for Justinian to complete the edifice in 533 a. d., by declaring that memorable decree which constituted the pope the',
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
        ref: 'SSP 296.2',
        names: 'a. d. 533',
        text: 'were formed before a. d. 476. Between  a. d. 533, when Justinian published his decree, recognizing the head of the Roman',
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
      {
        title: 'Siege_of_Rome_(537–538)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Rome_(537%E2%80%93538)',
        read: '2026-12-21',
        note: "Backs the context of Justinian's letter to the pope, 533, 533 AD.",
      },
    ],
    differs: [],
    landmark: 'justinian-533',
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
        ref: 'DAR 262.1',
        names: 'Vigilius',
        text: 'After solemnly invoking the Holy Ghost, says Gibbon, they elected the deacon Vigilius, who, by a bribe of two hundred pounds of gold, had purchased the honor.',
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
        ref: 'DAR 129.1',
        names: '538',
        text: 'reached this position, as will hereafter appear, in A. D. 538; and the plucking up of the three horns took place before this, and',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 134.2',
        names: '538',
        text: 'the churches, and from the carrying out of which, in 538, the period of papal supremacy is to be dated.',
      },
      {
        ref: 'DAR 135.1',
        names: '538',
        text: 'The Vandals fell before the victorious arms of Belisarius in 534; and the Goths, retiring, left him in undisputed possession of Rome in 538.',
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 136.2',
        names: '538',
        text: 'D. 493, the Vandals in 534, and the Ostrogoths in 538.',
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 141.1',
        names: '538',
        text: 'this was not accomplished, as already shown, till A. D. 538.',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 254.2',
        names: '538',
        text: 'The man of sin was raised to his presumptuous throne by the defeat of the Arian Goths, who then held possession of Rome, in A. D. 538.',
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
        ref: 'DAR 261.2',
        names: 'Vitijes',
        text: 'On his approach toward Rome, several cities forsook Vitijes, their Gothic and heretical sovereign, and joined the armies of the Catholic emperor.',
      },
      {
        ref: 'DAR 262.1',
        names: 'They commenced in March, 537',
        text: 'They commenced in March, 537.',
        dated: {
          words: '537',
          year: {
            year: 537,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 262.2',
        names: 'siege of Rome',
        text: 'The whole nation of the Ostrogoths had been assembled for the siege of Rome; but success did not attend their efforts.',
      },
      {
        ref: 'DAR 313.2',
        names: '538',
        text: 'of the abomination of desolation, or the papal power, in 538, and consequently extends to 1828 But while we find nothing in the latter',
      },
      {
        ref: 'DAR 354.5',
        names: '538',
        text: 'D. 323, to the establishment of the papacy, A. D. 538.',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 358.5',
        names: '538',
        text: 'with the setting up of the papacy, 359 A. D. 538, the most natural division to be assigned to the church of Thyatira would',
      },
      {
        ref: 'DAR 405.2',
        names: '538',
        text: 'Constantine and the establishment of the papacy in A. D. 538 may be justly noted as the time when the darkest errors and grossest',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 408.2',
        names: '538',
        text: 'its unrebuked, unrestrained, and persecuting rule, commencing about A. D. 538, and extending to the time when the Reformers commenced their work of exposing',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 425.2',
        names: '538',
        text: 'The days, commencing in A. D. 538, ended in 1798; but before they ended, the spirit of persecution had been restrained by the Reformation',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 428.3',
        names: '538',
        text: 'are the days of papal supremacy, the 1260 years, from 538 to 1798; the tribulation is the oppression of Christians by the Catholic power',
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 500.6',
        names: '538',
        text: 'If we are correct in fixing upon A. D. 538 as the time of the commencement of the papal supremacy, the forty-two months, being',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 512.2',
        names: 'in 538',
        text: 'into the wilderness at the time the papacy was established, in 538, where it was nourished by the 513 word of God and the',
      },
      {
        ref: 'DAR 514.4',
        names: '538',
        text: 'of time before the church went into the wilderness in 538, cannot be his fall from heaven before the creation of the world; though',
      },
      {
        ref: 'DAR 546.3',
        names: '538',
        text: 'letter of Justinian, which was made effective in A. D. 538, constituting the pope the head of the church and the corrector of heretics.',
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
        ref: 'SDP 94.2',
        names: '538',
        text: 'in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian, the emperor, whose seat was at Constantinople, working through the',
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
        ref: 'SDP 95.3',
        names: '538',
        text: 'This was A. D. 538, when the last of the three horns was plucked up and the decree Justinian made in 533 went into effect.',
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
        ref: 'SDP 97.1',
        names: '538',
        text: 'and sixty years, as it is variously designated, began in 538, when three horns were plucked up to make way for the establishment of',
      },
      {
        ref: 'SDP 233.1',
        names: '538',
        text: 'Justinian was the reigning emperor, and most of the work was done by Belisarius, this same general, between the years 533 and 538.',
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
        ref: 'SDP 233.2',
        names: '538',
        text: 'By 538 the way was clear for the papacy to sit enthroned in Rome.',
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 234.1',
        names: '538',
        text: 'Every principle of truth was crushed, and with 538 was ushered in the Dark Ages.',
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 235.1',
        names: '538',
        text: 'As the year 457 B. C. was an important date in Jewish history, so 538 A. D. is a milepost in the history of the Christian church.',
        dated: {
          words: '538 A. D.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 263.2',
        names: '538',
        text: 'This prophetic period of twelve hundred and sixty years began in 538; the law of God was changed, and the Sabbath of the decalogue was trampled under foot of men.',
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 57.1',
        names: '538',
        text: 'The church between 312 and 538 a. d. joined hands with the civil power.',
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 61.2',
        names: '538',
        text: 'The message to Pergamos carries ecclesiastical history to the year 538 a. d., at which time the union between civil and ecclesiastical power, begun',
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 73',
        names: '538',
        text: 'A. D100.323.538.1798.1833.1844.',
      },
      {
        ref: 'SSP 120.1',
        names: '538',
        text: 'prophet” It began with the establishment of the papacy in 538 a. d., and continued twelve hundred and sixty years, or until 1798.',
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 192.1',
        names: '538',
        text: 'Ostrogoths were of short duration, having been, before the year 538, “plucked up” to make way for the enthroning of the ecclesiastical power, according',
      },
      {
        ref: 'SSP 195.2',
        names: '538',
        text: 'This power was established in Rome in 538 a. d. on the ruins of the Western Empire, and continued until 1798 a. d.',
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 220.2',
        names: '538',
        text: 'The papacy was established at Rome in 538 a. d. for twelve hundred and sixty years,-the “thousand two hundred and three score days” of',
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 229.1',
        names: '538',
        text: 'The decree could not go into effect until 538 a. d., when the last of the',
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 230.1',
        names: '538',
        text: 'From 538 a. d. may be reckoned that absolute power which lasted for forty and two prophetic months, during which time the mouth speaking great blasphemies was practically unchecked.',
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 296.2',
        names: '538',
        text: '538, when the last obstacle in the form of a rival power was taken out of the way in Italy, the woman mounted the beast.',
      },
      {
        ref: 'PSC 148.1',
        names: '538',
        text: 'This trumpet ceased sounding about A. D. 538.',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PSC 149.1',
        names: '538',
        text: 'This trumpet sounded about 538, when the bishop of Rome obtained the supremacy in the church, and began to prohibit the laity from reading',
      },
      {
        ref: 'PSC 154.1',
        names: 'raised the siege',
        text: 'the fall coming on and rains setting in, the Turks raised the siege and retired.',
      },
      {
        ref: 'PSC 161.1',
        names: '538',
        text: 'This took place A. D. 538.',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PSC 167.1',
        names: '538',
        text: 'They began A. D. 538.',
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
        ref: 'DAR 462.4',
        names: 'senate',
        text: 'The Western emperor with the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
        cites: 'Keith',
      },
      {
        ref: 'DAR 463.2',
        names: 'consuls',
        text: 'The symbols, sun, moon, and stars — for they are undoubtedly here used as symbols — evidently denote the great luminaries of the Roman government, — its emperors, senators, and consuls.',
      },
      {
        ref: 'DAR 463.4',
        names: 'senate',
        text: 'his own disgrace; and he signified his resignation to the senate; and that assembly, in their last act of obedience to a Roman prince',
        cites: 'Litch',
      },
      {
        ref: 'DAR 464.3',
        names: 'consulship',
        text: 'The consulship and the senate [“the moon and the stars”] were not abolished by Theodoric.',
      },
      {
        ref: 'DAR 465.1',
        names: 'A. D. 552',
        text: 'He defeated the Goths (A. D. 552), achieved ‘the conquest of Rome,’ and the fate of the senate was sealed.”',
        dated: {
          words: 'A. D. 552',
          year: {
            year: 552,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'DAR 465.3',
        names: 'senate',
        text: 'of Rome and its present degradation — abdicated; and the senate sent away the imperial insignia to Constantinople, professing to the emperor of the',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 466.1',
        names: 'senate',
        text: 'The senate of Rome continued to assemble as usual.',
        cites: 'Elliott',
      },
      {
        ref: 'SSP 150.1',
        names: 'senate',
        text: 'The senate yielded without reluctance, and Alaric placed the purple robe of the emperor on Attalus, the prefect of the city.',
      },
      {
        ref: 'SSP 155.2',
        names: 'senate',
        text: 'There was still a senate at Rome, and it purchased peace of the Huns.',
      },
      {
        ref: 'SSP 158.2',
        names: 'Senate',
        text: 'Augustulus offered his resignation, which was accepted by the Senate.',
      },
      {
        ref: 'SSTR 20.1',
        names: 'senate',
        text: '“‘The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating, by a solemn and suppliant embassy, the wrath of Attila.',
      },
      {
        ref: 'SSTR 22.4',
        names: 'senate',
        text: 'The western emperor, with the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
      },
      {
        ref: 'SSTR 25.2',
        names: 'senate',
        text: 'his own disgrace; and he signified his resignation to the senate; and that assembly, in their last act of obedience to a Roman prince',
      },
      {
        ref: 'SSTR 27.2',
        names: 'consulship',
        text: 'The consulship and the senate were not abolished by Theodoric.',
      },
      {
        ref: 'SSTR 28.1',
        names: 'consulship',
        text: '‘The Roman consulship extinguished by Justinian, A. D. 541,’ is the title of the last paragraph of the fortieth chapter of Gibbon’s History of',
        dated: {
          words: 'A. D. 541',
          year: {
            year: 541,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'SSTR 28.2',
        names: 'consul',
        text: '“The calamities of imperial Rome, in its downfall, were told to the very last of them, till Rome 29 was without an emperor, a consul, or a senate.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 151.1',
        names: 'senate',
        text: '“‘The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating, by a solemn and suppliant embassy, the wrath of Attila.',
      },
      {
        ref: 'PREX2 153.5',
        names: 'senate',
        text: 'The western emperor, with 154 the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
      },
      {
        ref: 'PREX2 156.2',
        names: 'senate',
        text: 'his own disgrace; and he signified his resignation to the senate; and that assembly, in their last act of obedience to a Roman prince',
      },
      {
        ref: 'PREX2 158.2',
        names: 'consulship',
        text: 'The consulship and the senate were not abolished by Theodoric.',
      },
      {
        ref: 'PREX2 159.1',
        names: 'consulship',
        text: '‘The Roman consulship extinguished by Justinian, A. D. 541,’ is the title of the last paragraph of the fortieth chapter of Gibbon’s History of',
        dated: {
          words: 'A. D. 541',
          year: {
            year: 541,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.1',
        names: 'consul',
        text: '“The calamities of imperial Rome, in its downfall, were told to the very last of them, till Rome was without an emperor, a consul, or a senate.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 231.4',
        names: 'senate',
        text: 'The senate and people trembled at their approach within an hundred and eighty miles of Rome, and anxiously compared the danger which they had',
      },
      {
        ref: 'SOT1 249.2',
        names: 'senate',
        text: '“ The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating by a solemn and suppliant embassy',
      },
      {
        ref: 'SOT1 252.4',
        names: 'senate',
        text: 'The western emperor, with the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
      },
      {
        ref: 'SOT1 255.4',
        names: 'senate',
        text: 'But the body of the senate and people firmly adhered to the cause of Anthemius; and the more effectual support of a Gothic army',
      },
      {
        ref: 'SOT1 262.3',
        names: 'senate',
        text: 'the administration of the diocese of Italy.—The deputies of the senate were received at Constantinople with some marks of displeasure and indignation ; and',
      },
      {
        ref: 'SOT1 264.3',
        names: 'consulship',
        text: '“ But he abstained, during his whole reign, from the use of the purple and diadem.* After an interval of seven years, Odoacer restored the consulship of the West.',
      },
      {
        ref: 'SOT1 265.3',
        names: 'consulship',
        text: 'The consulship and the senate were not abolished by Theodoric. “ A Gothic historian applauds the consulship of Theodoric as the height of all',
      },
      {
        ref: 'SOT1 265.4',
        names: 'consulship',
        text: 'did not spare what barbarians had hallowed. “ The Roman consulship EXTINGUISHED by Justinian A. D. 541,” is the title of the last paragraph',
        dated: {
          words: 'A. D. 541',
          year: {
            year: 541,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        ref: 'SOT1 266.2',
        names: 'senate',
        text: 'the emperorship, the consulate, and the senate, shone like the sun, the moon, and the stars.',
      },
      {
        ref: 'SOT1 266.3',
        names: 'Narses',
        text: '“ As soon as Narses had paid his devotion to the author of victory, and the blessed Virgin, his peculiar patroness, he praised, rewarded, and dismissed the Lombards.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 267.2',
        names: 'senate',
        text: 'Ascend six hundred years, and contemplate the kings of the earth soliciting an audience, as the slaves or freedmen of the Roman senate.',
      },
      {
        ref: 'SOT1 268.3',
        names: 'consul',
        text: 'last of them, till Rome was without an emperor, a consul, or a senate. “ Under the exarchs of Ravenna, Rome was degraded to',
      },
      {
        ref: 'SOT1 269.3',
        names: 'senate',
        text: 'The downfall of imperial Rome, closing with the EXTINCTION of the empire, the consulate, and the senate, is, we apprehend, the sole and exclusive theme of the first four trumpets.',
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
        ref: 'SOT1 266.3',
        names: 'Totila',
        text: 'beyond the Po, were inhumanly slain by the successor of Totila (king of the Goths.)',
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
        ref: 'DAR 135.4',
        names: 'Bavarians',
        text: 'the Allemanni in place 136 of the Huns, and the Bavarians in place of the Lombards, a variation which can be easily accounted for.',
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
        ref: 'DAR 63.1',
        names: 'Lombards',
        text: 'Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Lombards',
        text: 'the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
      },
      {
        ref: 'DAR 128.3',
        names: 'Lombards',
        text: 'three kingdoms plucked up to have been the Greeks, the Lombards, and the Franks; and Sir Isaac Newton supposes they were the Exarchate of',
        cites: 'Newton',
      },
      {
        ref: 'DAR 129.1',
        names: 'Lombards',
        text: 'way of all attempts to apply the prophecy to the Lombards and the other powers named above is, that they may come altogether too',
      },
      {
        ref: 'DAR 130.3',
        names: 'Lombards',
        text: 'the greater part of the remaining 131 West; while the Lombards, long attached to Arianism, and, as neighbors, most dangerous and hostile, established a',
      },
      {
        ref: 'DAR 135.4',
        names: 'Lombards',
        text: 'of the Huns, and the Bavarians in place of the Lombards, a variation which can be easily accounted for.',
      },
      {
        ref: 'DAR 136.1',
        names: 'Lombards',
        text: 'he prefers the second list, in which he puts the Lombards instead of the Heruli, the foregoing is good testimony that if we make',
      },
      {
        ref: 'SSP 192.1',
        names: 'Lombards',
        text: 'The ten tribes, namely, the Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the',
      },
      {
        ref: 'SOT1 266.3',
        names: 'Lombards',
        text: '“ As soon as Narses had paid his devotion to the author of victory, and the blessed Virgin, his peculiar patroness, he praised, rewarded, and dismissed the Lombards.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 325.2',
        names: 'Lombards',
        text: 'and other powers than that of Goths, Huns, Vandals, and Lombards, had to rise in later ages for its destruction, till Constantinople should yield',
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
        ref: 'DAR 470.1',
        names: 'Mohammed',
        text: 'from an obscure citizen of Mecca, inviting him to acknowledge Mohammed as the apostle of God.',
      },
      {
        ref: 'DAR 471.4',
        names: 'Mohammed',
        text: 'These robbers were the apostles of Mohammed; 472 their fanatic valor had emerged from the desert; and in the last eight years of his',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 472.1',
        names: 'conquest of Arabia',
        text: 'year 628; and the year 629 is marked by ‘the conquest of Arabia,’ and ‘the first war of the Mohammedans against the Roman empire.’',
        dated: {
          words: '629',
          year: {
            year: 629,
            era: 'AD',
          },
        },
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 472.2',
        names: 'Mohammed',
        text: 'inasmuch as it prepared the way for the followers of Mohammed to issue from their obscure country, and propagate their delusive doctrines with fire',
      },
      {
        ref: 'DAR 473.2',
        names: 'Mohammed',
        text: 'Such is a suitable symbol of the religion of Mohammed, of itself, or as compared with the pure light of the gospel of Jesus.',
      },
      {
        ref: 'DAR 474.1',
        names: 'Mohammed',
        text: 'After the death of Mohammed, he was succeeded in the command by Abubeker, A. D. 632, who, as soon as he had fairly established',
      },
      {
        ref: 'DAR 477.1',
        names: 'Mohammed',
        text: 'When Mohammed entered Medina (A. D. 622), and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 477.6',
        names: 'Mohammed',
        text: 'In the battle of Ohud (the second which Mohammed fought) with the Koreish of Mecca (A. D. 624), ‘seven hundred of them were armed with cuirasses.’”',
        dated: {
          words: 'A. D. 624',
          year: {
            year: 624,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 478.5',
        names: 'Mohammed',
        text: 'From the death of Mohammed until near the close of the thirteenth century, the Mohammedans were divided into various factions under several leaders, with',
      },
      {
        ref: 'SDP 246.1',
        names: 'Mohammed',
        text: 'By the power of the sword the followers of Mohammed strove to enter Europe.',
      },
      {
        ref: 'SSP 162.2',
        names: 'Mohammed',
        text: 'This man was Mohammed, the son of Abdallah, and the founder of a',
      },
      {
        ref: 'SSP 163.1',
        names: 'Mohammed',
        text: 'Mohammed was acquainted with them all as he mingled in the thoroughfares of Mecca, and in his journeys to Damascus, and seaports of Syria.',
      },
      {
        ref: 'SSP 163.2',
        names: 'Mohammed',
        text: 'Mohammed was of a serious mind, and it was his custom to retire one; month each year to a cave, a few miles from',
      },
      {
        ref: 'SSP 164.1',
        names: 'Mohammed',
        text: 'as a barrier wall, keeping in check the power of Mohammed; but when that power fell, the barrier was gone, the “bottomless pit” opened',
      },
      {
        ref: 'SSP 165.2',
        names: 'Mohammed',
        text: 'When Mohammed first advocated',
      },
      {
        ref: 'SSP 166.2',
        names: 'Mohammed',
        text: 'be slain without mercy, unless they accepted the faith of Mohammed and paid tribute.',
      },
      {
        ref: 'SSP 169.2',
        names: 'Mohammed',
        text: 'The crown worn by the Arab, was the turban which was unfurled when Mohammed became prince of Medina, and “to assume which is proverbially to turn Mussulman.”',
      },
      {
        ref: 'SSP 171.2',
        names: 'Mohammed',
        text: 'the armies for so many years after the death of Mohammed; but it is especially applicable to Othman, the founder of the Ottoman Empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 172.2',
        names: 'Mohammed',
        text: 'Asia Minor was completely in his hands, and the seven churches referred to in the first chapter of Revelation were desecrated by the religion of Mohammed.',
      },
      {
        ref: 'SSP 176.1',
        names: 'Mohammed',
        text: 'similar to the description of the cavalry who fought for Mohammed under the first woe.',
      },
      {
        ref: 'SSTR 31.5',
        names: 'Mahomet',
        text: 'an obscure citizen of Mecca, inviting him to 32 acknowledge Mahomet as the apostle of God.',
      },
      {
        ref: 'SSTR 34.4',
        names: 'conquest of Arabia',
        text: 'year 628; and the year 629 is marked by ‘the conquest of Arabia,’ ‘and the first war of the Mahometans 36 against the Roman',
        dated: {
          words: '629',
          year: {
            year: 629,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 37.1',
        names: 'Mahomet',
        text: 'Such is a suitable symbol of the religion of Mahomet, of itself, or as compared with the pure light of the gospel of Jesus.',
      },
      {
        ref: 'SSTR 37.2',
        names: 'Mahomet',
        text: '” ‘Mahomet alike instructed to preach and to fight; and the union of these opposite qualities, while it enhance his merit, contributed to his',
      },
      {
        ref: 'SSTR 37.3',
        names: 'Mahomet',
        text: 'the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword in one hand and the Koran in the other, erected',
      },
      {
        ref: 'SSTR 37.4',
        names: 'Mahomet',
        text: '“Mahomet, it may be said, has heretofore divided 38 the world with Jesus.',
      },
      {
        ref: 'SSTR 39.1',
        names: 'Mahomet',
        text: 'fourteen hundred mosques, for the exercise of the religion of Mahomet.',
      },
      {
        ref: 'SSTR 39.2',
        names: 'Mahomet',
        text: 'The regal and sacerdotal characters were united in the successors of Mahomet.',
      },
      {
        ref: 'SSTR 40.3',
        names: 'Mahomet',
        text: 'After the death of Mahomet, he was succeeded in the command by Abubeker, A. D. 632, who, as soon as he had fairly established',
      },
      {
        ref: 'SSTR 43.2',
        names: 'Mahomet',
        text: '‘Whosoever falls in battle,’ says Mahomet, ‘his sins are forgiven at the day of judgment: at the day of judgment his wounds shall be',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 44.2',
        names: 'Mahomet',
        text: 'When Mahomet entered Medina, (A. D. 622,) and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 45.4',
        names: 'Mahomet',
        text: 'In the battle of Ohud (the second which Mahomet fought) with the Koreish of Mecca, (A.D. 624,) ‘seven hundred of them were armed with cuirasses.’',
        dated: {
          words: 'A.D. 624',
          year: {
            year: 624,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 46.2',
        names: 'Mahomet',
        text: '“The authority of the companions of Mahomet expired with their lives: and the chiefs or emirs of the Arabian tribes left behind in the',
      },
      {
        ref: 'SSTR 47.5',
        names: 'Mahomet',
        text: 'From the death of Mahomet until near the close of the 13th century, the Mahometans were divided into various factions, under several leaders, with',
      },
      {
        ref: 'PREX2 163.2',
        names: 'Mahomet',
        text: 'from an obscure citizen of Mecca, inviting him to acknowledge Mahomet as the apostle of God.',
      },
      {
        ref: 'PREX2 166.2',
        names: 'Mahomet',
        text: 'These robbers were the apostles of Mahomet; their fanatic valor had emerged from the desert; and in the last eight years of his reign',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 166.3',
        names: 'Mahomet',
        text: 'Chosroes was suddenly to pass into oblivion before that of Mahomet; and the cresent seemed but to wait its rising till the falling of',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 168.2',
        names: 'Mahomet',
        text: 'Such is a suitable symbol of the religion of Mahomet, of itself, or as compared with the pure light of the gospel of Jesus.',
      },
      {
        ref: 'PREX2 168.3',
        names: 'Mahomet',
        text: '“‘Mahomet alike instructed to preach and to fight; and the union of these opposite qualities, while it enhanced his merit, contributed to his success',
      },
      {
        ref: 'PREX2 168.4',
        names: 'Mahomet',
        text: 'the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword in one hand, and the koran in the other, 169',
      },
      {
        ref: 'PREX2 169.1',
        names: 'Mahomet',
        text: '“Mahomet, it may be said, has heretofore divided the world with Jesus.',
      },
      {
        ref: 'PREX2 170.1',
        names: 'Mahomet',
        text: 'fourteen hundred mosques, for the exercise of the religion of Mahomet.',
      },
      {
        ref: 'PREX2 170.2',
        names: 'Mahomet',
        text: 'The regal and sacerdotal characters were united in the successors of Mahomet.',
      },
      {
        ref: 'PREX2 171.4',
        names: 'Mahomet',
        text: 'After the death of Mahomet, he was succeeded in the command by Abubeker, A. D. 632; who, as soon as he had fairly established',
      },
      {
        ref: 'PREX2 174.2',
        names: 'Mahomet',
        text: '‘Whosoever falls in battle,’ says Mahomet, ‘his sins are forgiven at the day of judgment: at the day of judgment his wounds shall be',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 175.4',
        names: 'Mahomet',
        text: 'When Mahomet entered Medina, (A. D. 622,) and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 176.5',
        names: 'Mahomet',
        text: 'In the battle of Ohud (the second which Mahomet fought) with the Koreish of Mecca, (A. D. 624.) ‘seven hundred of them were armed with cuirasses.’',
        dated: {
          words: 'A. D. 624',
          year: {
            year: 624,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 178.2',
        names: 'Mahomet',
        text: '“The authority of the companions of Mahomet expired with their lives: and the chiefs or emirs of the Arabian tribes left behind in the',
      },
      {
        ref: 'PREX2 179.2',
        names: 'Mahomet',
        text: 'From the death of Mahomet until near the close of the 13th century, the Mahommedans were divided into various factions, under several leaders, with',
      },
      {
        ref: 'MWV2 115.4',
        names: 'Mahomet',
        text: 'They, having embraced the errors of that fallen star, Mahomet, whose principles were promulgated by conquest and the sword, became one and perhaps the',
      },
      {
        ref: 'MWV2 116.2',
        names: 'Mahomet',
        text: 'of Pagan Rome, and the rise of the anti-Christians abomination, Mahomet promulgated a religion which evidently came from the bottomless pit; for it fostered',
      },
      {
        ref: 'PSC 150.1',
        names: 'Mahommed',
        text: 'had been expelled from his cloister, than the work of Mahommed himself.',
      },
      {
        ref: 'PSC 151.1',
        names: 'Mahommed',
        text: 'This was the first government, since the death of Mahommed, under which his followers were united. and as the name Apollyon signifies, great has',
      },
      {
        ref: 'APEC 114.3',
        names: 'Mahomet',
        text: 'After the death of Mahomet, his followers were divided into various factions, under several leaders.',
      },
      {
        ref: 'APEC 114.4',
        names: 'Mahomet',
        text: 'But this king was to be the angel, or chief minister, of the bottomless pit, or of the religion which arose from thence under Mahomet.',
      },
      {
        ref: 'SOT1 275.5',
        names: 'Mahomet',
        text: 'from an obscure citizen of Mecca, inviting him to acknowledge Mahomet as the apostle of God.',
      },
      {
        ref: 'SOT1 279.2',
        names: 'Mahomet',
        text: 'These robbers were the apostles of Mahomet; THEIR FANATIC VALOUR HAD EMERGED FROM THE DESERT; and in the last eight years of his reign',
      },
      {
        ref: 'SOT1 279.3',
        names: 'Mahomet',
        text: 'Each year, during the month of Ramadan, Mahomet withdrew from the world; in the cave of Hera, three miles from Mecca, he con-',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Mahomet',
        text: 'magnificence, like a star, Chosroes was invading the Roman empire, Mahomet, an obscure citizen, was preaching at Mecca, and observed with secret joy the',
      },
      {
        ref: 'SOT1 281.2',
        names: 'Mahomet',
        text: 'Chosroes was suddenly to pass into oblivion before that of Mahomet, and the crescent seemed but to wait its rising till the falling of',
      },
      {
        ref: 'SOT1 282.4',
        names: 'Mahomet',
        text: 'Such is a suitable symbol of the religion of Mahomet, of itself, or as compared with the pure light of the gospel of Jesus.',
      },
      {
        ref: 'SOT1 283.3',
        names: 'Mahomet',
        text: 'Mahomet was alike instructed to preach and to fight; and the union of these opposite qualities, while it enhanced his merit, contributed to his',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 283.4',
        names: 'Mahomet',
        text: 'the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the SWORD in one hand, and the KORAN in the other, erected',
      },
      {
        ref: 'SOT1 283.5',
        names: 'Mahomet',
        text: 'Mahomet, it may be said, has heretofore divided the world with Jesus.',
      },
      {
        ref: 'SOT1 284.5',
        names: 'Mahomet',
        text: 'the robbers from the desert, who were the apostles of Mahomet.',
      },
      {
        ref: 'SOT1 285.3',
        names: 'Mahomet',
        text: 'history of Mahometanism, and interwoven with the personal history of Mahomet, Gibbon justly remarks, that “the Christians of the seventh century had insensibly relapsed',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 286.2',
        names: 'Mahomet',
        text: 'fourteen hundred moschs, for the exercise of the religion of Mahomet.',
      },
      {
        ref: 'SOT1 286.3',
        names: 'Mahomet',
        text: 'regal and sacerdotal characters were united in the successors of Mahomet.',
      },
      {
        ref: 'SOT1 293.2',
        names: 'Mahomet',
        text: 'a sensual paradise. “ ‘ Whosoever falls in battle,’ says Mahomet, ‘ his sins are forgiven at the day of judgment: at the day',
      },
      {
        ref: 'SOT1 294.6',
        names: 'Mahomet',
        text: 'When Mahomet entered Medina, (A.D. 622), and was first received as its prince, a turban was unfurled before him to supply the deficiency of a standard.',
        dated: {
          words: 'A.D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 295.5',
        names: 'Mahomet',
        text: 'In the battle of Ohud (the second which Mahomet fought,) with the Koreish of Mecca, (A. D. 624) “ seven hundred of them were',
        dated: {
          words: 'A. D. 624',
          year: {
            year: 624,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 296.3',
        names: 'Mahomet',
        text: 'The authority of the companions of Mahomet expired with their lives; and the chiefs or emirs of the Arabian tribes left behind in the',
      },
      {
        ref: 'SOT1 297.2',
        names: 'Mahomet',
        text: 'legal and sacerdotal characters were united in the successors of Mahomet; and if the Koran was the rule of their actions, they were the',
      },
      {
        ref: 'SOT1 297.3',
        names: 'Mahomet',
        text: 'regal and sacerdotal characters were united in the successors of Mahomet, and the emirs continued to be tyrants, after the caliphs had been conquerors.',
      },
      {
        ref: 'SOT1 298.3',
        names: 'Mahomet',
        text: 'Temporal and spiritual conquest had been the sole occupation of Mahomet; and after supplying themselves with the necessaries of life, the whole revenue was scrupulously devoted to that salutary work.',
      },
      {
        ref: 'SOT1 299.3',
        names: 'Mahomet',
        text: 'of the Abassides, and the thirty-ninth of the successors of Mahomet, was the LAST who deserved the title of the Commander of the Faithful',
      },
      {
        ref: 'SOT1 301.3',
        names: 'Mahomet',
        text: 'Mahomet, because of their unbelief, pursued the Jews to the last moment of his life with implacable hatred.—“Seven hundred Jews were dragged in chains',
      },
      {
        ref: 'SOT1 307.3',
        names: 'Mahomet',
        text: '“ The whole body of the Turkish nation embraced with fervour and sincerity the religion of Mahomet.',
      },
      {
        ref: 'SOT1 329.8',
        names: 'Mahomet',
        text: 'dervish who was snatched to heaven in visionary converse with Mahomet, was answered by the credulity of the Christians, who beheld the Virgin Mary',
      },
      {
        ref: 'SOT1 330.4',
        names: 'Mahomet',
        text: '“ inauguration” of the Turkish sultan by the vicar of Mahomet, to be vicegerent over the Moslem world, could scarcely have escaped the peculiar',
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
        ref: 'DAR 128.3',
        names: 'Exarchate of Ravenna',
        text: 'the Franks; and Sir Isaac Newton supposes they were the Exarchate of Ravenna, the Lombards, and the Senate and Dukedom of Rome.',
        cites: 'Newton',
      },
      {
        ref: 'DAR 463.2',
        names: 'Exarch',
        text: 'of the world to a poor dukedom tributary to the Exarch of Ravenna.',
      },
      {
        ref: 'DAR 659.3',
        names: 'Exarch',
        text: 'of sixty years governed Rome under the title of the “Exarch of Ravenna.”',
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
        ref: 'SSP 165.2',
        names: 'Caled',
        text: 'It was in 632 that Caled, the lieutenant of the first caliph, began the conquest of Persia.',
        dated: {
          words: '632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 284.6',
        names: 'Caled',
        text: 'spirit of the man, or rather of the times, that Caled,—the foremost leader of the Saracens, who was called the sword of God,—professed his',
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
    id: 'gregory-i',
    name: 'Gregory the Great and the title of universal bishop',
    kind: 'person',
    when: {
      from: {
        year: 590,
        era: 'AD',
        date: '09-03',
      },
      to: {
        year: 604,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 261.1',
        names: 'Gregory the great',
        text: 'and assumed for himself the title of universal bishop; whereupon, Gregory the great, indignant at the usurpation, denounced John, and declared, with unconscious truth',
      },
    ],
    context:
      'Gregory I was bishop of Rome from 590 to 604. He won back papal authority in Spain and France and sent missionaries to England. In his day John IV, the patriarch of Constantinople, was the first there to take the title of Ecumenical Patriarch, and Gregory opposed it.',
    references: [
      {
        title: 'Pope Gregory I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Gregory_I',
        read: '2026-12-21',
        note: 'Backs the context of Gregory the Great and the title of universal bishop, 590 AD–604 AD.',
      },
      {
        title: 'John IV of Constantinople',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_IV_of_Constantinople',
        read: '2026-12-21',
        note: 'Backs the context of Gregory the Great and the title of universal bishop, 590 AD–604 AD.',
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
        ref: 'DAR 469.5',
        names: 'Chosroes',
        text: '“Constantinople was besieged, for the first time after the extinction of the Western empire, by Chosroes, the king of Persia.”',
      },
      {
        ref: 'DAR 470.1',
        names: 'Chosroes',
        text: '‘It is thus,’ exclaimed the Arabian prophet, ‘that God will tear the kingdom, and reject the supplication of Chosroes.’',
      },
      {
        ref: 'DAR 470.3',
        names: 'Chosroes',
        text: '“Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'DAR 470.4',
        names: 'Avars',
        text: 'though the monarch of the Persians and chagan of the Avars (the successor of Attila) had 471 divided between them the remains of the',
      },
      {
        ref: 'DAR 471.1',
        names: 'Heraclius',
        text: '“‘Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
      },
      {
        ref: 'DAR 471.2',
        names: 'battle of Nineveh',
        text: '“In the battle of Nineveh, which was fiercely fought from daybreak to the eleventh hour, twenty-eight standards, besides those which might be broken or',
      },
      {
        ref: 'DAR 471.4',
        names: 'Heraclius',
        text: '“Although a victorious army had been formed under the standard of Heraclius, the unnatural effort seems to have exhausted rather than exercised their strength.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 472.1',
        names: 'Chosroes',
        text: 'The bottomless pit needed but a key to open it, and that key was the fall of Chosroes.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 472.2',
        names: 'Chosroes',
        text: 'And the fall of Chosroes, the Persian king, may well be represented as the opening of the bottomless pit, inasmuch as it prepared the',
      },
      {
        ref: 'DAR 483.2',
        names: 'Avars',
        text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        cites: 'Elliott',
      },
      {
        ref: 'SSP 164.1',
        names: 'Chosroes',
        text: 'The rapid progress which attended the Saracen arms was due, in great measure, to the strife between the Romans and Chosroes, the head of the modern Persian Empire.',
      },
      {
        ref: 'SSTR 31.3',
        names: 'Chosroes',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.5',
        names: 'Chosroes',
        text: '“It is thus,” exclaimed the Arabian prophet, “that God will tear the kingdom, and reject the supplication of Chosroes.”',
      },
      {
        ref: 'SSTR 32.2',
        names: 'Chosroes',
        text: '“Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'SSTR 32.3',
        names: 'Heraclius',
        text: 'Heraclius subscribed these ignominious terms.',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Avars',
        text: 'though the monarch of the Persians and chagan of the Avars (the successor of Attila) had divided between them the remains of the kingdom',
      },
      {
        ref: 'SSTR 33.1',
        names: 'Heraclius',
        text: '“Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
      },
      {
        ref: 'SSTR 34.1',
        names: 'Chosroes',
        text: '“‘The Greeks and modern Persians minutely described how Chosroes was insulted, and famished, and tortured by the command of an inhuman son, who so',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Heraclius',
        text: 'a victorious army had been formed under the standard of Heraclius, the unnatural effort seems to have exhausted rather than exercised their strength.',
      },
      {
        ref: 'SSTR 36.2',
        names: 'Chosroes',
        text: '” ‘While Chosroes of Persia was pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire',
      },
      {
        ref: 'SSTR 37.3',
        names: 'Persian war',
        text: '” ‘While the state was exhausted by the Persian war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the',
      },
      {
        ref: 'PREX2 162.3',
        names: 'Chosroes',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 163.2',
        names: 'Chosroes',
        text: '“It is thus,” exclaimed the Arabian prophet, “that God will tear the kingdom, and reject the supplication of Chosroes.”',
      },
      {
        ref: 'PREX2 163.4',
        names: 'Chosroes',
        text: '“Chosroes subjugated the Roman possessions in Asia, and Africa.',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Avars',
        text: 'though the monarch of the Persians and chagan of the Avars (the successor of Attila) had divided between them the remains of the kingdom',
      },
      {
        ref: 'PREX2 164.2',
        names: 'Heraclius',
        text: '“‘Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
      },
      {
        ref: 'PREX2 165.1',
        names: 'Chosroes',
        text: '“‘The Greeks and modern Persians minutely described how Chosroes was insulted, and famished, and tortured by the command of an inhuman son, who so',
      },
      {
        ref: 'PREX2 166.2',
        names: 'Heraclius',
        text: 'a victorious army had been formed under the standard of Heraclius, the unnatural effort seems to have exhausted rather than exercised their strength.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 166.3',
        names: 'Chosroes',
        text: 'The bottomless pit needed but a key to open it; and that key was the fall of Chosroes.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 167.2',
        names: 'Chosroes',
        text: '“‘While Chosroes of Persia was pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of',
      },
      {
        ref: 'PREX2 168.4',
        names: 'Persian war',
        text: '“‘While the state was exhausted by the Persian war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword',
      },
      {
        ref: 'SOT1 270.3',
        names: 'Chosroes',
        text: 'Speaking of the great assault on the eastern empire by Chosroes, and his consequent discomfiture by Heraclius, (the next point to which we come,)',
      },
      {
        ref: 'SOT1 274.3',
        names: 'Chosroes',
        text: 'Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.',
      },
      {
        ref: 'SOT1 275.3',
        names: 'Chosroes',
        text: 'empire it is not easy to discern the figure of Chosroes himself, to separate his actions from those of his lieutenants, or to ascertain',
      },
      {
        ref: 'SOT1 275.5',
        names: 'Chosroes',
        text: 'God will tear the kingdom, and reject the supplication of Chosroes.’',
      },
      {
        ref: 'SOT1 276.2',
        names: 'Chosroes',
        text: 'Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Avars',
        text: 'the monarch of the Persians and the chagan of the Avars (the successor of Attila) had divided between them the remains of the kingdom',
      },
      {
        ref: 'SOT1 276.4',
        names: 'Heraclius',
        text: '“ Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
      },
      {
        ref: 'SOT1 277.2',
        names: 'battle of Nineveh',
        text: 'flaming signals of the European and Asiatic shores.* In the battle of Nineveh, which was fiercely fought from day-break to the eleventh hour, twenty-eight',
      },
      {
        ref: 'SOT1 278.2',
        names: 'Chosroes',
        text: 'The Greeks and Modern Persians minutely describe how Chosroes was insulted and famished, and tortured by the command of an inhuman son, who so.',
      },
      {
        ref: 'SOT1 279.2',
        names: 'Heraclius',
        text: 'a victorious army had been formed under the standard of Heraclius, the unnatural effort seems to have exhausted rather than exercised their strength.',
      },
      {
        ref: 'SOT1 279.3',
        names: 'Chosroes',
        text: 'The conquests and the fall of Chosroes alike opened a way for sword-propagated Mahometanism into the west and the east.',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Heraclius',
        text: 'first fruits of his mission; and the first expedition of Heraclius against the Persians, (A. D. 622,) is coeval with the commencement of the',
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 281.2',
        names: 'Chosroes',
        text: 'The bottomless pit needed but a key to open it; and that key was the fall of Chosroes.',
      },
      {
        ref: 'SOT1 283.4',
        names: 'Persian war',
        text: '“While the state was exhausted by the Persian war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the SWORD',
      },
      {
        ref: 'SOT1 337.2',
        names: 'Avars',
        text: 'It had hitherto defied Goths, Persians, Avars, Saracens, and Turks.',
      },
      {
        ref: 'SOT1 341.3',
        names: 'Chosroes',
        text: 'of fifty-three days, Constantinople, which had defied the power of Chosroes, the Chagan and the Caliphs, was irretrievably subdued by the arms of Mahomet',
        cites: 'Rycaut',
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
        ref: 'DAR 261.1',
        names: 'Phocas',
        text: 'Phocas, in 606, suppressed the claim of the bishop of Constantinople, and vindicated that of the bishop of Rome.',
      },
      {
        ref: 'SOT1 274.4',
        names: 'Phocas',
        text: '“ Under the reign of Phocas, (A. D. 611) the fortifications of Merdin, Dara, Amida, and Edessa were successively besieged, reduced, and destroyed by',
        dated: {
          words: 'A. D. 611',
          year: {
            year: 611,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 280.2',
        names: 'Phocas',
        text: 'In the reign of Phocas, A. D. 609, at the very time when, surrounded by a blaze of glory and magnificence, like a star',
        dated: {
          words: 'A. D. 609',
          year: {
            year: 609,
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
        title: 'Pantheon,_Rome',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pantheon,_Rome',
        read: '2026-12-21',
        note: 'Backs the context of Phocas and the title of universal bishop, 602 AD–610 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Keith, quoting Gibbon, dates the sieges of Merdin, Dara, Amida and Edessa "under the reign of Phocas, (a. d. 611)" (SOT1 274.4).',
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
        ref: 'DAR 276.1',
        names: 'Mussulmans',
        text: 'had intrenched themselves at St. Jean d’Acre, while swarms of Mussulmans gathered in the mountains of Samaria, ready to swoop down upon the French',
      },
      {
        ref: 'DAR 276.2',
        names: 'Mussulman',
        text: 'Napoleon was twice called away to save some French divisions from falling into the hands of the Mussulman hordes that filled the country.',
      },
      {
        ref: 'DAR 291.4',
        names: 'Moslems',
        text: 'Fanatical Moslems seem seized with a frenzy to destroy all the Armenian men and take their wives and children to slavery or a more lamentable fate.',
      },
      {
        ref: 'DAR 292.3',
        names: 'Moslems',
        text: 'Besides this, fanatical Moslems themselves show signs of dissatisfaction with the sultan, and threaten revolution.',
      },
      {
        ref: 'DAR 470.4',
        names: 'Mohammedanism',
        text: 'the Roman empire would not have opened a door for Mohammedanism, or for the progress of the Saracenic armed propagators of an imposture, though',
      },
      {
        ref: 'DAR 471.3',
        names: 'Mohammedan',
        text: 'region, who, propagating in their course the dark and delusive Mohammedan creed, speedily overspread both the Persian and the Roman empire.',
      },
      {
        ref: 'DAR 472.1',
        names: 'Mohammedans',
        text: '‘the conquest of Arabia,’ and ‘the first war of the Mohammedans against the Roman empire.’',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 473.2',
        names: 'Mohammedanism',
        text: 'which the winds, particularly from the southwest, diffuse in Arabia, Mohammedanism spread from thence its pestilential influence, — arose as suddenly and spread as',
      },
      {
        ref: 'DAR 474.2',
        names: 'Mohammedans',
        text: 'skulls, and give them no quarter till they either turn Mohammedans or pay tribute.’',
      },
      {
        ref: 'DAR 474.3',
        names: 'Mohammedanism',
        text: 'to fight against the religion of Jesus, and to propagate Mohammedanism in its stead, he repeated the words which it was foretold in the',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 474.4',
        names: 'Mohammedan',
        text: 'God in their foreheads, and who thereby became exempt from Mohammedan oppression?',
      },
      {
        ref: 'DAR 475.1',
        names: 'Mohammedans',
        text: 'Against these, the arms of the Mohammedans were directed.',
      },
      {
        ref: 'DAR 477.1',
        names: 'Mussulman',
        text: 'To assume the turban is proverbially to turn Mussulman.',
      },
      {
        ref: 'DAR 478.5',
        names: 'Mohammedans',
        text: 'Mohammed until near the close of the thirteenth century, the Mohammedans were divided into various factions under several leaders, with no general civil government',
      },
      {
        ref: 'DAR 478.6',
        names: 'Mohammedanism',
        text: 'That religion is Mohammedanism, and the sultan is its chief minister.',
      },
      {
        ref: 'DAR 480.2',
        names: 'Mohammedanism',
        text: 'The first woe was to continue from the rise of Mohammedanism until the end of the five months.',
      },
      {
        ref: 'DAR 483.3',
        names: 'Moslem',
        text: 'subverted, and her religion trampled in the dust by the Moslem conquerors.’',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 485.1',
        names: 'Mohammedans',
        text: 'This supremacy of the Mohammedans over the Greeks was to continue, as already noticed, three hundred and ninety-one years and fifteen days.',
      },
      {
        ref: 'DAR 485.3',
        names: 'Mohammedan',
        text: 'When Did Mohammedan Independence in Constantinople Depart? — For several years previous to 1840, the sultan had been embroiled in war with Mehemet Ali, pasha of Egypt.',
      },
      {
        ref: 'DAR 527.4',
        names: 'Mohammedanism',
        text: 'Mohammedanism is an effete system, which has ceased to be any important factor in the world’s progress.',
      },
      {
        ref: 'DAR 595.3',
        names: 'Mohammedans',
        text: 'He declares he has preached among Jews, Turks, Mohammedans, Parsees, Hindoos, Chaldeans, Yeseedes, Syrians, Sabeans, to pashas, sheiks, shahs, the kings of Organtsh and',
        cites: 'Scott',
      },
      {
        ref: 'DAR 648.6',
        names: 'Mohammedans',
        text: 'The millions of Mohammedans of Persia, Afghanistan, Toorkistan, and India will rush to the field of conquest in behalf of their religion.',
      },
      {
        ref: 'DAR 732.2',
        names: 'Mohammedans',
        text: 'Besides these 800,000,000 heathen, there are 110,000,000 Mohammedans and 240,000,000 of other false systems of religion, leaving only 100,000,000 nominal Protestants.',
      },
      {
        ref: 'SDP 193.1',
        names: 'Mohammedan',
        text: 'This will again be seen in the Mohammedan work of the Middle Ages during the supremacy of the fourth beast.',
      },
      {
        ref: 'SDP 238.3',
        names: 'Mohammedanism',
        text: 'God made use of the Moors who had accepted Mohammedanism to help deliver his people.',
      },
      {
        ref: 'SDP 244.1',
        names: 'Mohammedans',
        text: 'On the way he captured Malta, and then gained a victory over the Mohammedans of Egypt near the pyramids.',
      },
      {
        ref: 'SDP 245.3',
        names: 'Mohammedanism',
        text: 'This new work of Satan came in the form of Mohammedanism, which to-day holds about one sixth of the world’s population in its grasp.',
      },
      {
        ref: 'SDP 246.1',
        names: 'Mohammedanism',
        text: 'Mohammedanism is but another form of Egyptian darkness.',
      },
      {
        ref: 'SDP 247.1',
        names: 'Mohammedans',
        text: 'Egypt, but Syria and Turkey in Europe, belonged to the Mohammedans, and he has entered the “glorious land,” and a Moslem mosque occupies the',
      },
      {
        ref: 'SSP 163.2',
        names: 'Islamism',
        text: 'This was the beginning of Islamism.',
      },
      {
        ref: 'SSP 164.1',
        names: 'Mohammedanism',
        text: 'Mohammedanism united the scattered tribes, and sent them forth as the conquerors of nations.',
      },
      {
        ref: 'SSP 165.2',
        names: 'Mohammedan',
        text: 'To every man was offered death, or the acceptance of the Mohammedan doctrine.',
      },
      {
        ref: 'SSP 166.1',
        names: 'Mohammedan',
        text: 'skulls, and give them no quarter till they either turn Mohammedan or pay tribute.”',
      },
      {
        ref: 'SSP 167.1',
        names: 'Moslem',
        text: 'until the beginning of the next century, and then the Moslem faith was accepted from Syria to the Straits of Gibraltar.',
      },
      {
        ref: 'SSP 169.2',
        names: 'Mussulman',
        text: 'The crown worn by the Arab, was the turban which was unfurled when Mohammed became prince of Medina, and “to assume which is proverbially to turn Mussulman.”',
      },
      {
        ref: 'SSP 172.2',
        names: 'Moslems',
        text: 'A regular standing army of twenty-five thousand Moslems was organized by the son of Othman.',
      },
      {
        ref: 'SSP 192.1',
        names: 'Mohammedanism',
        text: 'The smoke from the “bottomless pit” beclouded the eastern sky, and the consideration of the Eastern Empire necessitates a study of Mohammedanism instead of Christianity.',
      },
      {
        ref: 'SSP 195.2',
        names: 'Mohammedanism',
        text: 'During this period the smoke of Mohammedanism hid the light of',
      },
      {
        ref: 'SSP 220.2',
        names: 'Mohammedanism',
        text: 'In the East, this flood was “smoke” from the “bottomless pit” in the form of Mohammedanism; in the West, it was the papacy.',
      },
      {
        ref: 'SSP 304.3',
        names: 'Mohammedanism',
        text: 'was seated upon seven hills; but finally, the rise of Mohammedanism in the East so occupied the eastern division of the empire that Rome',
      },
      {
        ref: 'SSP 339.1',
        names: 'Mohammedans',
        text: 'and the city itself is in the hands of the Mohammedans, the smoke of the bottomless pit.',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Mahometanism',
        text: 'the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators of an imposture, though',
      },
      {
        ref: 'SSTR 34.2',
        names: 'Mahometan',
        text: 'region, who, propagating in their course the dark and delusive Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Mahometans',
        text: '‘the conquest of Arabia,’ ‘and the first war of the Mahometans 36 against the Roman empire.’',
      },
      {
        ref: 'SSTR 37.1',
        names: 'Mahometanism',
        text: 'which the winds, particularly from the south-west, diffuse in Arabia, Mahometanism spread from thence its pestilential influence—and arose as suddenly, and spread as widely',
      },
      {
        ref: 'SSTR 37.3',
        names: 'Koran',
        text: 'sects, Mahomet, with the sword in one hand and the Koran in the other, erected his throne on the ruins of Christianity and of',
      },
      {
        ref: 'SSTR 39.2',
        names: 'Mahometan',
        text: 'The progress of the Mahometan religion diffused over this ample space a general resemblance of manners and opinions; the language and laws of the',
      },
      {
        ref: 'SSTR 40.4',
        names: 'Mahometans',
        text: 'skulls, and give them no quarter till they either turn Mahometans or pay tribute.’',
      },
      {
        ref: 'SSTR 41.1',
        names: 'Mahometanism',
        text: 'to fight against the religion of Jesus, and to propagate Mahometanism in its stead, he repeated the words which it was foretold in the',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 42.3',
        names: 'Koran',
        text: 'of Gaul, from the civil and religious yoke of the Koran; that protected the majesty of Rome, and delayed the servitude of Constantinople; that',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 44.2',
        names: 'Mussulman',
        text: 'To assume the turban is proverbial to turn Mussulman.',
      },
      {
        ref: 'SSTR 46.2',
        names: 'Koran',
        text: 'were united in the successors of Mahomet; and if the Koran was the rule of their actions, they were the supreme judges and interpreters',
      },
      {
        ref: 'SSTR 47.5',
        names: 'Mahometans',
        text: 'Mahomet until near the close of the 13th century, the Mahometans were divided into various factions, under several leaders, with no general civil government',
      },
      {
        ref: 'SSTR 48.1',
        names: 'Mahometanism',
        text: 'That religion is Mahometanism, and the Sultan is its chief minister.',
      },
      {
        ref: 'SSTR 50.5',
        names: 'Mahometanism',
        text: 'The first woe was to continue from the rise of Mahometanism until the end of the five months.',
      },
      {
        ref: 'SSTR 54.2',
        names: 'Moslems',
        text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
      },
      {
        ref: 'SSTR 55.1',
        names: 'Moslems',
        text: 'The same destructive secret had been revealed to the Moslems, by whom it was employed with the superior energy of zeal, riches and despotism.',
      },
      {
        ref: 'SSTR 57.1',
        names: 'Mahometan',
        text: 'The specified time for the continuance of Turkish or Mahometan supremacy over the Greeks, was an hour, day, month, and year.',
      },
      {
        ref: 'SSTR 57.4',
        names: 'Mahometans',
        text: 'pass to the question, has that supremacy departed from the Mahometans into Christian 58 hands, so that the Turks now exist and reign by',
      },
      {
        ref: 'SSTR 58.2',
        names: 'Islamism',
        text: '“The power of Islamism is broken forever; and there is no concealing the fact even from themselves.',
      },
      {
        ref: 'SSTR 58.3',
        names: 'Islamism',
        text: 'His deliberate and unequivocal testimony is, that, “the power of Islamism is broken forever.”',
      },
      {
        ref: 'SSTR 62.1',
        names: 'Mussulman',
        text: 'a view of putting a stop to the effusion of Mussulman blood, and to the various evils which would arise from a renewal of',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Mahometanism',
        text: 'the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators of an imposture, though',
      },
      {
        ref: 'PREX2 165.2',
        names: 'Mahometan',
        text: 'who, propagating in their course the dark and delusive 166 Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'PREX2 166.3',
        names: 'Mahometans',
        text: '‘the conquest of Arabia,’ ‘and the first war of the Mahometans against the Roman empire.’-And the fifth angel sounded, and I saw a star',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 168.2',
        names: 'Mahometanism',
        text: 'which the winds, particularly from the south-west, diffuse in Arabia, Mahometanism spread from thence its pestilential influence-and arose as suddenly, and spread as widely',
      },
      {
        ref: 'PREX2 170.2',
        names: 'Mahometan',
        text: 'The progress of the Mahometan religion diffused over this ample space a general resemblance of manners and opinions: the language and laws of the',
      },
      {
        ref: 'PREX2 171.5',
        names: 'Mahometans',
        text: 'skulls, and give them no quarter till they either turn Mahometans or pay tribute.’',
      },
      {
        ref: 'PREX2 173.1',
        names: 'Mahometanism',
        text: 'to fight against the religion of Jesus, and to propagate Mahometanism in its stead, he repeated the words which it was foretold in the',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 173.3',
        names: 'Koran',
        text: 'of Gaul, from the civil and religious yoke of the Koran; that protected the majesty of Rome, and delayed the servitude of Constantinople; that',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 175.4',
        names: 'Mussulman',
        text: 'To assume the turban, is proverbially to turn Mussulman.',
      },
      {
        ref: 'PREX2 178.2',
        names: 'Koran',
        text: 'were united in the successors of Mahomet; and if the Koran was the rule of their actions, they were the supreme judges and interpreters',
      },
      {
        ref: 'PREX2 179.2',
        names: 'Mahommedans',
        text: 'Mahomet until near the close of the 13th century, the Mahommedans were divided into various factions, under several leaders, with no general civil government',
      },
      {
        ref: 'PREX2 179.3',
        names: 'Mahommedism',
        text: 'That religion is Mahommedism, and the Sultan is its chief minister.',
      },
      {
        ref: 'PREX2 182.1',
        names: 'Mahommedism',
        text: 'The first wo was to continue from the rise of Mahommedism until the end of the five months.',
      },
      {
        ref: 'PREX2 185.2',
        names: 'Moslems',
        text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
        cites: 'Daubuz',
      },
      {
        ref: 'PREX2 187.1',
        names: 'Moslems',
        text: 'The same destructive secret had been revealed to the Moslems, by whom it was employed 188 with the superior energy of zeal, riches and despotism.',
      },
      {
        ref: 'PREX2 188.2',
        names: 'Mahometan',
        text: 'The specified time for the continuance of Turkish or Mahometan supremacy over the Greeks, was an hour, day, month, and year.',
      },
      {
        ref: 'PREX2 189.3',
        names: 'Mahometans',
        text: 'pass to the question, has that supremacy departed from the Mahometans into Christian hands, so that the Turks now exist and reign by the',
      },
      {
        ref: 'PREX2 189.5',
        names: 'Islamism',
        text: '“The power of Islamism is broken forever; 190 and there is no concealing the fact even from themselves.',
      },
      {
        ref: 'PREX2 190.1',
        names: 'Islamism',
        text: 'His deliberate and unequivocal testimony is, that “the power of Islamism is broken forever.”',
      },
      {
        ref: 'PREX2 193.4',
        names: 'Mussulman',
        text: 'a view of putting a stop to the effusion of Mussulman blood, and to the various evils which would arise from a renewal of',
      },
      {
        ref: 'MWV2 115.4',
        names: 'Mahometans',
        text: 'Ottoman uniting under his government the four contending nations of Mahometans, which had long contended for the power during the reign of the Saracen',
      },
      {
        ref: 'MWV2 117.2',
        names: 'Mahometan',
        text: 'And by reason of the Mahometan errors which would be believed or followed by a great multitude, the gospel and the pious influence of',
      },
      {
        ref: 'MWV2 117.3',
        names: 'Mahometan',
        text: 'read this text thus: And there came out from these Mahometan followers large armies, which should have great power to execute the judgments of',
      },
      {
        ref: 'MWV2 119.3',
        names: 'Mahometan',
        text: 'as before mentioned, and he was a follower of the Mahometan faith, and truly a servant or messenger of this doctrine of the bottomless',
      },
      {
        ref: 'MWV2 121.1',
        names: 'Mahometan',
        text: 'a representation of the four nations that had embraced the Mahometan religion, and were now under the control of the Ottoman, viz., Turks, Tartars',
      },
      {
        ref: 'PSC 150.1',
        names: 'Mahommedan',
        text: 'The sounding of this trumpet took place about A. D. 606, when the Mahommedan imposture took its rise.',
        dated: {
          words: 'A. D. 606',
          year: {
            year: 606,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PSC 151.1',
        names: 'Mahommedans',
        text: 'For near seven hundred years the Mahommedans were divided into several factions.',
      },
      {
        ref: 'APEC 113.2',
        names: 'Mohammedan',
        text: 'armies of horsemen) which came out of the smoke, (the Mohammedan errors,) for the propagation of his religion, were to torment a certain nation',
      },
      {
        ref: 'APEC 113.3',
        names: 'Mohammedan',
        text: 'When, then, were 114 the Mohammedan armies to commence their torment on a certain people for 150 years?',
      },
      {
        ref: 'APEC 117.1',
        names: 'Mohammedan',
        text: 'with certainty that the 9th chapter of Revelation predicts the Mohammedan government.',
      },
      {
        ref: 'APEC 118.6',
        names: 'Islamism',
        text: '“The power of Islamism is broken forever; and 119 there is no concealing the fact, even from themselves.',
      },
      {
        ref: 'APEC 120.3',
        names: 'Mohammedan',
        text: 'that paper, concludes his account of Eastern affairs thus: “The Mohammedan nations are effectually in the hands and at the mercy of the christian',
      },
      {
        ref: 'APEC 121.2',
        names: 'Mussulman',
        text: 'a view of putting a stop to the effusion of Mussulman blood, and to the various evils which would arise from a renewal of',
      },
      {
        ref: 'HST August 1,  1840, page 70.4',
        names: 'Mahometan',
        text: 'That chapter is by general consent applied to the Mahometan Religion, and the Ottoman government, as arising out of the Mahomedan system.',
      },
      {
        ref: 'HST August 1,  1840, page 70.5',
        names: 'Mahomedanism',
        text: 'the accompanying event, is believed to represent the rise of Mahomedanism, and a host of warlike armies, by which that religion was propagated.',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Mahometanism',
        text: 'the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators of an imposture, though',
      },
      {
        ref: 'SOT1 278.4',
        names: 'Mahometan',
        text: 'region, who, propagating in their course the dark and delusive Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'SOT1 279.3',
        names: 'Mahometanism',
        text: 'The conquests and the fall of Chosroes alike opened a way for sword-propagated Mahometanism into the west and the east.',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Mahometan',
        text: '622,) is coeval with the commencement of the Hegira, or Mahometan era.',
      },
      {
        ref: 'SOT1 281.2',
        names: 'Mahometans',
        text: 'the conquest of Arabia, and the first war of the Mahometans against the Roman empire.—And the fifth angel sounded, and I saw a star',
      },
      {
        ref: 'SOT1 282.4',
        names: 'Mahometanism',
        text: 'which the winds, particularly from the south-west, diffuse in Arabia, Mahometanism spread from hence its pestilential influence—and arose as suddenly, and spread as widely',
      },
      {
        ref: 'SOT1 284.6',
        names: 'Koran',
        text: 'were employed in prayer, meditation, and the study of the Koran.',
      },
      {
        ref: 'SOT1 285.3',
        names: 'Mahometanism',
        text: 'In introducing the history of Mahometanism, and interwoven with the personal history of Mahomet, Gibbon justly remarks, that “the Christians of the seventh century',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 286.3',
        names: 'Mahometan',
        text: 'The progress of the Mahometan religion diffused over this ample space a general resemblance of manners and opinions: the language and laws of the',
      },
      {
        ref: 'SOT1 290.2',
        names: 'Mahometans',
        text: 'sculls, and give them no quarter till they either turn Mahometans or pay tribute.',
      },
      {
        ref: 'SOT1 292.2',
        names: 'Koran',
        text: 'of Gaul, from the civil and religious yoke of the Koran; that protected the majesty of Rome, and delayed the servitude of Constantinople',
      },
      {
        ref: 'SOT1 293.2',
        names: 'Koran',
        text: 'The Koran inculcates, in the most absolute sense, the tenets of fate and predestination.',
      },
      {
        ref: 'SOT1 295.2',
        names: 'Mussulman',
        text: 'To assume the turban, is proverbially to turn Mussulman.',
      },
      {
        ref: 'SOT1 297.2',
        names: 'Koran',
        text: 'were united in the successors of Mahomet; and if the Koran was the rule of their actions, they were the supreme judges and interpreters',
      },
      {
        ref: 'SOT1 297.3',
        names: 'Mahometans',
        text: 'The Mahometans did not amalgamate with the Christian population, as other conquerors are',
      },
      {
        ref: 'SOT1 299.3',
        names: 'moslems',
        text: 'Four thousand and thirty of the moslems were buried in the field of battle.',
      },
      {
        ref: 'SOT1 300.2',
        names: 'Mahometans',
        text: 'Mahometans, in the words of Gibbon, and in the language of Revelation, drew their swords against each other; and the first woe was past.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 302.3',
        names: 'moslem',
        text: 'The Turks, like the Saracens, adopted the moslem faith ; and the Sultans succeeded to the caliphs as the vicegerents of the prophet.',
      },
      {
        ref: 'SOT1 303.3',
        names: 'Mahometan',
        text: 'The prophetic character or delineation of the Mahometan religion, and of the Turkish power, have not to be viewed as novel topics by the',
      },
      {
        ref: 'SOT1 303.4',
        names: 'Mahometanism',
        text: 'an exact representation of the rise, nature, and history of Mahometanism.',
      },
      {
        ref: 'SOT1 304.2',
        names: 'Mahometanism',
        text: 'Mahometanism is thus, in the first instance, described, so to speak, by itself, or without any express specification, of the Saracenic and Turkish powers.',
      },
      {
        ref: 'SOT1 304.3',
        names: 'Mahometanism',
        text: 'same pattern and parallel, in which Daniel thus first portrayed Mahometanism in one vision, and afterwards in another the empires of the Saracens and',
      },
      {
        ref: 'SOT1 306.2',
        names: 'Mahometanism',
        text: 'to the achievements of the king of fierce countenance, (or Mahometanism, as symbolized by the little horn of the he-goat,) and of the kings',
      },
      {
        ref: 'SOT1 306.3',
        names: 'Mahometanism',
        text: 'apprehend, that remains to complete the likeness, and to identify Mahometanism, under both its symbols, and the king of the south and the king',
      },
      {
        ref: 'SOT1 307.4',
        names: 'Koran',
        text: '“ With the belief of the Koran, the son of Seljuk imbibed a lively reverence for the successor of the prophet.',
      },
      {
        ref: 'SOT1 309.3',
        names: 'Moslem',
        text: 'the vicegerent of the commander of the faithful over the Moslem world, executed his commissioned trust, the beginning of the immediately succeeding paragraph bears',
      },
      {
        ref: 'SOT1 310.2',
        names: 'Moslems',
        text: 'brother be more worthy than myself to reign over the Moslems?’',
      },
      {
        ref: 'SOT1 312.4',
        names: 'Moslems',
        text: 'pursuit.”† In the siege of Antioch, “ one hundred thousand Moslems are said to have fallen by the sword.”‡ And Antioch was taken by',
      },
      {
        ref: 'SOT1 316.2',
        names: 'Mahometans',
        text: 'for the execution of the same purpose ; nay, though Mahometans disowned the representatives and successors of the commander of the faithful, and Saracens',
      },
      {
        ref: 'SOT1 316.3',
        names: 'Moslem',
        text: 'Of the LOOSING of the four sultanies, Gibbon speaks as freely as of the first investiture of the Turkish Sultan in his high office over the Moslem world.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 316.4',
        names: 'Moslems',
        text: 'Their hostility, (that of Halagou and his successors,) to the Moslems, inclined them to unite with the Greeks and Franks ; and their generosity',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 319.4',
        names: 'Mahometan',
        text: 'he strenuously laboured for the propagation of the law, he invaded, with impartial ambition, the Christian and Mahometan princes of Europe and Asia.',
      },
      {
        ref: 'SOT1 322.2',
        names: 'Mahometanism',
        text: 'the easy solution of the question before us, now that Mahometanism visibly verges to its close, and that the sum of its history may',
      },
      {
        ref: 'SOT1 330.4',
        names: 'Moslem',
        text: 'by the vicar of Mahomet, to be vicegerent over the Moslem world, could scarcely have escaped the peculiar attention of the least observant reader.',
      },
      {
        ref: 'SOT1 341.4',
        names: 'Moslem',
        text: 'Constantinople was irretrievably subdued. “ Her empire,” says Gibbon, “ was only subverted by the Latins; her religion was trampled in the dust by the Moslem conquerors.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 344.5',
        names: 'Moslems',
        text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
      },
      {
        ref: 'SOT1 345.3',
        names: 'Moslems',
        text: 'The same destructive secret had been revealed to the Moslems, by whom it was employed with the superior energy of zeal, riches, and despotism.',
      },
      {
        ref: 'SOT1 347.2',
        names: 'Moslems',
        text: 'over to the Moslems, communicated again a novel and more important discovery, and superintended the formation of new engines of destruction, by which, when',
      },
      {
        ref: 'SOT1 350.3',
        names: 'Mahometan',
        text: 'But the words of a Mahometan as well as of a sceptical historian, who describes the scene in the same terms with the prophet',
      },
      {
        ref: 'SOT1 351.2',
        names: 'Moslems',
        text: 'At length the Moslems placed their cannon in an effectual position, and threw up their intrenchments.',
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
    differs: [
      {
        pioneer: 'Litch dates the rise of the Mahometan religion about A. D. 606 (PSC 150.1).',
        reference:
          "Mohammed's first revelation is dated about 610, and he began to preach in public about 613.",
      },
    ],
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
        ref: 'DAR 470.1',
        names: 'Mecca',
        text: 'power, he received an epistle from an obscure citizen of Mecca, inviting him to acknowledge Mohammed as the apostle of God.',
      },
      {
        ref: 'DAR 470.4',
        names: 'Mecca',
        text: '“The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'DAR 472.1',
        names: 'Mecca',
        text: 'He had contemptuously torn the letter of an obscure citizen of Mecca.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 477.1',
        names: 'Medina',
        text: 'When Mohammed entered Medina (A. D. 622), and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 247.1',
        names: 'Mecca',
        text: 'the Turks who pass in caravans on their way to Mecca.',
      },
      {
        ref: 'SSP 162.2',
        names: 'Mecca',
        text: 'Near the close of the sixth century there was born in Mecca, of the princes of Arabia, a man who claimed direct descent from Ishmael, the son of Abraham.',
      },
      {
        ref: 'SSP 163.1',
        names: 'Mecca',
        text: 'Mohammed was acquainted with them all as he mingled in the thoroughfares of Mecca, and in his journeys to Damascus, and seaports of Syria.',
      },
      {
        ref: 'SSP 163.2',
        names: 'Mecca',
        text: 'His flight, from Mecca, called the Hegira, [a. d.622] is the era of his glory, and the date from which the Mohammedans compute their time.',
        dated: {
          words: 'a. d.622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 168.1',
        names: 'flight of Mohammed',
        text: 'Only forty-six years after the flight of Mohammed from Mecca, (a. d.',
      },
      {
        ref: 'SSP 169.2',
        names: 'Medina',
        text: 'The crown worn by the Arab, was the turban which was unfurled when Mohammed became prince of Medina, and “to assume which is proverbially to turn Mussulman.”',
      },
      {
        ref: 'SSTR 31.5',
        names: 'Mecca',
        text: 'power, he received an epistle from an obscure citizen of Mecca, inviting him to 32 acknowledge Mahomet as the apostle of God.',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Mecca',
        text: '“The king of Persia despised the obscure Saracen, 33 and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Mecca',
        text: 'He had contemptuously torn the letter of an obscure citizen of Mecca.',
      },
      {
        ref: 'SSTR 39.1',
        names: 'Mecca',
        text: 'One hundred years after his flight from Mecca, the arms and the reign of his successors extended from India to the Atlantic Ocean.',
      },
      {
        ref: 'SSTR 39.2',
        names: 'Hegira',
        text: '” ‘At the end of the first century of the Hegira, the caliphs were the most potent and absolute monarchs of the globe.',
      },
      {
        ref: 'SSTR 40.4',
        names: 'Medina',
        text: 'which they had kindled in every province; the camp of Medina was successively filled with the intrepid bands of the Saracens, who panted for',
      },
      {
        ref: 'SSTR 44.2',
        names: 'Medina',
        text: 'When Mahomet entered Medina, (A. D. 622,) and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 163.2',
        names: 'Mecca',
        text: 'power, he received an epistle from an obscure citizen of Mecca, inviting him to acknowledge Mahomet as the apostle of God.',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Mecca',
        text: '“The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'PREX2 166.3',
        names: 'Mecca',
        text: 'He had contemptuously torn the letter of an obscure citizen of Mecca.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 170.1',
        names: 'Mecca',
        text: 'One hundred years after his flight from Mecca, the arms and the reign of his successors extended from India to the Atlantic Ocean.',
      },
      {
        ref: 'PREX2 170.2',
        names: 'Hegira',
        text: '“‘At the end of the first century of the Hegira, the caliphs were the most potent and absolute monarchs of the globe.',
      },
      {
        ref: 'PREX2 171.5',
        names: 'Medina',
        text: 'which they had kindled in every province; the camp of Medina was successively filled with the intrepid bands of the Saracens, who panted for',
      },
      {
        ref: 'PREX2 175.4',
        names: 'Medina',
        text: 'When Mahomet entered Medina, (A. D. 622,) and was first received as its prince, ‘a turban was unfurled before him to supply the deficiency of a standard.’',
        dated: {
          words: 'A. D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 275.5',
        names: 'Mecca',
        text: 'power, he received an epistle from an obscure citizen of Mecca, inviting him to acknowledge Mahomet as the apostle of God.',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Mecca',
        text: 'The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'SOT1 279.3',
        names: 'Mecca',
        text: 'Each year, during the month of Ramadan, Mahomet withdrew from the world; in the cave of Hera, three miles from Mecca, he con-',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Mecca',
        text: 'the Roman empire, Mahomet, an obscure citizen, was preaching at Mecca, and observed with secret joy the progress of mutual destruction.',
      },
      {
        ref: 'SOT1 281.2',
        names: 'Mecca',
        text: 'He had contemptuously torn the letter of an obscure citizen of Mecca.',
      },
      {
        ref: 'SOT1 286.2',
        names: 'Mecca',
        text: 'One hundred years after his flight from Mecca, the arms and the reign of his successors extended from India to the Atlantic Ocean.”*',
      },
      {
        ref: 'SOT1 286.3',
        names: 'Hegira',
        text: '“ At the end of the first century of the Hegira, the caliphs were the most potent and absolute monarchs of the globe.—The regal',
      },
      {
        ref: 'SOT1 289.3',
        names: 'Medina',
        text: 'which they had kindled in every province; the camp of Medina was successively filled with the intrepid bands of the Saracens, who panted for',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 294.6',
        names: 'Medina',
        text: 'When Mahomet entered Medina, (A.D. 622), and was first received as its prince, a turban was unfurled before him to supply the deficiency of a standard.',
        dated: {
          words: 'A.D. 622',
          year: {
            year: 622,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 298.3',
        names: 'Hegira',
        text: 'The foundations of Bagdad were laid in the hundred and forty-fifth year of the Hegira.',
      },
      {
        ref: 'SOT1 301.3',
        names: 'Medina',
        text: 'were dragged in chains to the market-place of the city (Medina); they descended alive into the grave prepared for their execution and burial !',
      },
      {
        ref: 'SOT1 307.2',
        names: 'Mecca',
        text: 'But the mantle of the false prophet of Mecca was a martial cloak; and with it a sword was given, and peace was to be still taken from the earth.',
      },
      {
        ref: 'SOT1 333.7',
        names: 'Hegira',
        text: 'was the 25th of Dzoulcaada in the year of the Hegira 448.',
      },
      {
        ref: 'SOT1 333.8',
        names: 'Hegira',
        text: 'And from the commencement of the Hegira to the 25th of that month, A. H. 448 (or the 3d of February 1057) comprehends the',
      },
      {
        ref: 'SOT1 334.3',
        names: 'Hegira',
        text: 'the Christian era 621 196 to the beginning of the Hegira From do. to the 25th of Dzoulcaada 434 203 Prophetic period of preparation',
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
        title: 'Muhammad',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Muhammad',
        read: '2026-12-21',
        note: 'Backs the context of The Hegira, 622 AD.',
      },
    ],
    differs: [],
    landmark: 'hegira-622',
  },
  {
    id: 'uhud-625',
    name: 'The battle of Uhud',
    kind: 'battle',
    when: {
      from: {
        year: 625,
        era: 'AD',
        date: '03-23',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 477.6',
        names: 'battle of Ohud',
        text: 'In the battle of Ohud (the second which Mohammed fought) with the Koreish of Mecca (A. D. 624), ‘seven hundred of them were armed with cuirasses.’”',
      },
      {
        ref: 'SSTR 45.4',
        names: 'battle of Ohud',
        text: 'In the battle of Ohud (the second which Mahomet fought) with the Koreish of Mecca, (A.D. 624,) ‘seven hundred of them were armed with cuirasses.’',
      },
      {
        ref: 'PREX2 176.5',
        names: 'battle of Ohud',
        text: 'In the battle of Ohud (the second which Mahomet fought) with the Koreish of Mecca, (A. D. 624.) ‘seven hundred of them were armed with cuirasses.’',
      },
      {
        ref: 'SOT1 295.5',
        names: 'battle of Ohud',
        text: 'In the battle of Ohud (the second which Mahomet fought,) with the Koreish of Mecca, (A. D. 624) “ seven hundred of them were',
      },
    ],
    context:
      'The Muslims of Medina and the Quraysh of Mecca fought beside Mount Uhud, north of Medina, in March 625. The Quraysh had marched to avenge their defeat of the year before. The Muslims were winning when many of their archers left their post for the spoils, and the Meccan horse came round behind them. It was a setback for Mohammed, but not a decisive one.',
    references: [
      {
        title: 'Battle of Uhud',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Uhud',
        read: '2026-12-21',
        note: 'Backs the context of The battle of Uhud, 625 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Keith dates the battle of Ohud A. D. 624, and Smith, Litch and James White repeat him.',
        reference: 'The battle is dated 23 March 625, in the third year of the Hegira.',
      },
    ],
  },
  {
    id: 'banu-qurayza-627',
    name: 'The siege of the Banu Qurayza',
    kind: 'battle',
    when: {
      from: {
        year: 627,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'SSTR 45.4',
        names: 'victory over the Jews',
        text: 'And in his next victory over the Jews, ‘three hundred cuirasses, five hundred pikes, a thousand lances, composed the most useful portion of the spoil.’',
      },
      {
        ref: 'PREX2 176.5',
        names: 'victory over the Jews',
        text: 'And in his next victory over the Jews, ‘three hundred cuirasses, five hundred pikes, a thousand lances, composed the most useful portion of the spoil.’',
      },
      {
        ref: 'SOT1 295.5',
        names: 'victory over the Jews',
        text: 'of them were armed with cuirasses.”§ And in his next victory over the Jews, “ three hundred cuirasses, five hundred pikes, a thousand lances',
      },
    ],
    context:
      'The Banu Qurayza were a Jewish tribe of Medina. After the Quraysh gave up their attack on the town in the battle of the Trench, Mohammed besieged the tribe in its stronghold, and it surrendered in 627. Its men were put to death, and its stores fell to the Muslims, among them 1500 swords, 300 coats of mail, 2000 spears and 500 shields.',
    references: [
      {
        title: 'Siege of Banu Qurayza',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Banu_Qurayza',
        read: '2026-12-21',
        note: 'Backs the context of The siege of the Banu Qurayza, 627 AD.',
      },
    ],
    differs: [],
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
        ref: 'DAR 474.1',
        names: 'Abubeker',
        text: 'death of Mohammed, he was succeeded in the command by Abubeker, A. D. 632, who, as soon as he had fairly established his authority',
        dated: {
          words: 'A. D. 632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 474.2',
        names: 'When you fight the battles of the Lord',
        text: '“‘When you fight the battles of the Lord, acquit yourselves like men, without turning your backs; but let not your victory be stained with the blood of women and children.',
      },
      {
        ref: 'DAR 474.3',
        names: 'Abubeker',
        text: 'And the preceding are the only instructions recorded by Gibbon, as given by Abubeker to the chiefs whose duty it was to issue the commands to all the Saracen hosts.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 475.1',
        names: 'Abubeker',
        text: 'from the prophecy or from history, that those persons whom Abubeker 476 charged his followers not to molest were in possession of the seal',
      },
      {
        ref: 'SSP 166.1',
        names: 'Abubeker',
        text: 'Arabia were gathered for the conquest of Syria, the caliph Abubeker instructed the chiefs of the army as follows: “When you fight the battles',
      },
      {
        ref: 'SSTR 40.3',
        names: 'Abubeker',
        text: 'death of Mahomet, he was succeeded in the command by Abubeker, A. D. 632, who, as soon as he had fairly established his authority',
        dated: {
          words: 'A. D. 632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 40.4',
        names: 'Abubeker',
        text: 'As soon as their numbers were complete, Abubeker ascended the hill, reviewed the men, the horses, and the arms, and poured forth a fervent',
      },
      {
        ref: 'SSTR 41.1',
        names: 'Abubeker',
        text: 'the only instruction recorded by Gibbon, as given by 42 Abubeker to the chiefs whose duty it was to issue the commands to all',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 171.4',
        names: 'Abubeker',
        text: 'death of Mahomet, he was succeeded in the command by Abubeker, A. D. 632; who, as soon as he had fairly established his authority',
        dated: {
          words: 'A. D. 632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 171.5',
        names: 'Abubeker',
        text: 'As soon as their numbers were complete, Abubeker ascended the hill, reviewed the men, the horses, and the arms, and poured forth a fervent',
      },
      {
        ref: 'PREX2 173.1',
        names: 'Abubeker',
        text: 'And the preceding are the only instructions recorded by Gibbon, as given by Abubeker to the chiefs whose duty it was to issue the commands to all the Saracen hosts.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 289.2',
        names: 'Abubeker',
        text: 'No sooner had Abubeker (A. D. 632) restored the unity of faith and government, than he despatched a circular letter to the Arabian tribes.',
        dated: {
          words: 'A. D. 632',
          year: {
            year: 632,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 289.3',
        names: 'Abubeker',
        text: 'As soon as their numbers were complete, Abubeker ascended the hill, reviewed the men, the horses and the arms, and poured forth a fervent',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 290.3',
        names: 'Abubeker',
        text: 'And the preceding are the only instructions recorded by Gibbon, and given by Abubeker to the chiefs whose duty it was to issue the commands to all the Saracen hosts.',
        cites: 'Gibbon',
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
        ref: 'DAR 469.3',
        names: 'Saracens',
        text: 'sixth trumpets, or the first and second woes, to the Saracens and Turks.',
        cites: 'Keith',
      },
      {
        ref: 'DAR 469.4',
        names: 'Saracens',
        text: 'Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were the instruments by which a false religion became the',
        cites: 'Keith',
      },
      {
        ref: 'DAR 470.1',
        names: 'Arabian',
        text: '‘It is thus,’ exclaimed the Arabian prophet, ‘that God will tear the kingdom, and reject the supplication of Chosroes.’',
      },
      {
        ref: 'DAR 470.4',
        names: 'Saracen',
        text: '“The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'DAR 471.3',
        names: 'Saracens',
        text: 'time, and by the same means, for the multitude of Saracens from Arabia, like locusts from the same region, who, propagating in their course',
      },
      {
        ref: 'DAR 471.4',
        names: 'Saracens',
        text: 'town on the confines of Syria was pillaged by the Saracens, and they cut in pieces some troops who advanced to its relief, —',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 472.2',
        names: 'Arabian',
        text: 'In this instance it may appropriately refer to the unknown wastes of the Arabian desert, from the borders of which issued the hordes of Saracens, like swarms of locusts.',
      },
      {
        ref: 'DAR 473.4',
        names: 'Saracens',
        text: 'filled the world with darkness and delusion; and swarms of Saracens, like locusts, overspread the earth, and speedily extended their ravages over the Roman',
      },
      {
        ref: 'DAR 473.5',
        names: 'Arabs',
        text: 'injury, sheds its deadly venom on the quarrels of the Arabs; an indecent action, a contemptuous word, can be expiated only by the blood',
      },
      {
        ref: 'DAR 474.1',
        names: 'Arabian',
        text: 'his authority and government, despatched a circular letter to the Arabian tribes, from which the following is an extract: —',
      },
      {
        ref: 'DAR 474.3',
        names: 'Saracen',
        text: 'And the preceding are the only instructions recorded by Gibbon, as given by Abubeker to the chiefs whose duty it was to issue the commands to all the Saracen hosts.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 474.4',
        names: 'Saracens',
        text: 'Accordingly, we do not learn from history that any of these were involved in any of the calamities inflicted by the Saracens upon the objects of their hate.',
      },
      {
        ref: 'DAR 476.2',
        names: 'constant incursions',
        text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire; and yet they were',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 476.4',
        names: 'Saracens',
        text: 'all that they held dear constantly endangered, and the savage Saracens domineered over them, or left them only to a momentary repose, ever liable',
      },
      {
        ref: 'DAR 476.6',
        names: 'Arabian',
        text: '“The Arabian horse takes the lead throughout the world; and skill in horsemanship is the art and science of Arabia.',
      },
      {
        ref: 'DAR 477.1',
        names: 'Saracens',
        text: 'The turbans of the Saracens, like unto a coronet, were their ornament and their boast.',
      },
      {
        ref: 'DAR 477.2',
        names: 'Arab',
        text: '‘The gravity and firmness of the mind of the Arab is conspicuous in his outward demeanor; his only gesture is that of stroking his',
      },
      {
        ref: 'DAR 477.4',
        names: 'Arabs',
        text: 'The Arabs, unlike other men, had their hair as the hair of women, or uncut, as their practice is recorded by Pliny and others.',
      },
      {
        ref: 'DAR 477.6',
        names: 'Arabs',
        text: 'The Breastplate. — “The cuirass (or breastplate) was in use among the Arabs in the days of Mohammed.',
      },
      {
        ref: 'DAR 477.7',
        names: 'Arabs',
        text: 'The Sound of their Wings. — “The charge of the Arabs was not, like that of the Greeks and Romans, the efforts of a',
      },
      {
        ref: 'DAR 481.6',
        names: 'Arabian',
        text: 'blood of 130,000 Christians was a grateful sacrifice to the Arabian Prophet.”',
      },
      {
        ref: 'DAR 483.2',
        names: 'Saracens',
        text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 487.4',
        names: 'Saracens',
        text: 'The hordes of Saracens and Turks were let loose as a scourge and punishment upon apostate Christendom.',
      },
      {
        ref: 'DAR 533.1',
        names: 'Saracens',
        text: 'The symbols brought to view in Revelation 9, all are agreed in applying to the Saracens and Turks.',
      },
      {
        ref: 'DAR 594.4',
        names: 'Arabs',
        text: '“The Arabs of this place have a book called ‘Seera,’ which treats of the second coming of Christ, and his reign in glory!',
      },
      {
        ref: 'SSP 164.1',
        names: 'Arabs',
        text: 'The Arabs, or the Saracens, had never exercised any influence in the earth.',
      },
      {
        ref: 'SSP 165.1',
        names: 'Saracens',
        text: 'The Saracens themselves are called locusts by the prophet John, and the doctrine which impelled their actions was as a dense smoke, issuing out of a furnace.',
      },
      {
        ref: 'SSP 165.2',
        names: 'Saracen',
        text: 'In using this one figure the divine historian tells the whole story of the Saracen conquest.',
      },
      {
        ref: 'SSP 166.1',
        names: 'caliph',
        text: 'of Arabia were gathered for the conquest of Syria, the caliph Abubeker instructed the chiefs of the army as follows: “When you fight the',
      },
      {
        ref: 'SSP 166.2',
        names: 'Saracens',
        text: 'Syria was soon wholly in the hands of the Saracens.',
      },
      {
        ref: 'SSP 167.1',
        names: 'Arabs',
        text: 'In 711 the Arabs crossed these straits into Spain, and the horn of the Crescent, the Moslem standard, reached the Pyrenees.',
        dated: {
          words: '711',
          year: {
            year: 711,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 167.2',
        names: 'Saracens',
        text: 'This is the history of the Saracens as they marched south and west.',
      },
      {
        ref: 'SSP 168.1',
        names: 'Saracen',
        text: '668), the Saracen army appeared under the walls of Constantinople.',
        dated: {
          words: '668',
          year: {
            year: 668,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 169.1',
        names: 'Saracen',
        text: 'During the years 716 and 718 a Saracen army again overran Asia Minor, crossed the Hellespont, and for the first time, landed on European soil.',
        dated: {
          words: '718',
          year: {
            year: 718,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 169.2',
        names: 'Arabs',
        text: 'The failure of the Arabs to capture Constantinople during these years was due to the absence of a centralized government; for the Saracens were',
      },
      {
        ref: 'SSP 171.1',
        names: 'Arab',
        text: 'vividness of the prophetic description of the charge of the Arab cavalry, who were armed with scimiters, protected by cuirasses, and seated on horses',
      },
      {
        ref: 'SSP 171.2',
        names: 'Arab',
        text: 'This character might in truth be imputed to the Arab caliphs, who directed the armies for so many years after the death of Mohammed',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 172.2',
        names: 'Saracen',
        text: 'The Turkish power had been bound, in a measure, by Rome; for as long as Rome held Constantinople, the Saracen power was limited in the East.',
      },
      {
        ref: 'SSP 176.1',
        names: 'Saracens',
        text: 'The breastplate of iron and the scimiter of the Saracens, had been replaced by the firearms of the Turks, but the fury of the',
      },
      {
        ref: 'SSTR 30.3',
        names: 'Saracens',
        text: 'sixth trumpets, or the first and second wo, to the Saracens and Turks.',
      },
      {
        ref: 'SSTR 30.4',
        names: 'Saracens',
        text: 'Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were the instruments by which a false religion became the',
      },
      {
        ref: 'SSTR 31.5',
        names: 'Arabian',
        text: '“It is thus,” exclaimed the Arabian prophet, “that God will tear the kingdom, and reject the supplication of Chosroes.”',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Saracen',
        text: '“The king of Persia despised the obscure Saracen, 33 and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'SSTR 34.1',
        names: 'Arabian',
        text: 'were silenced and united under the common yoke of the Arabian Caliphs.’',
      },
      {
        ref: 'SSTR 34.2',
        names: 'Saracens',
        text: 'time, and by the same means, for the multitude of Saracens from Arabia, like locusts from the same region, who, propagating in their course',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Saracens',
        text: 'town on the confines of Syria was pillaged by the Saracens, and they cut in pieces some troops who advanced to its relief—an ordinary',
      },
      {
        ref: 'SSTR 37.2',
        names: 'caliphs',
        text: '‘The first caliphs ascended the pulpit to persuade and edify the congregation.’',
      },
      {
        ref: 'SSTR 37.3',
        names: 'Arabian',
        text: 'The genius of the Arabian prophet, the manners of his nation, and the spirit of his religion, involve the causes of the decline and',
      },
      {
        ref: 'SSTR 38.2',
        names: 'Saracens',
        text: 'filled the world with darkness and delusion; and swarms of Saracens, like locusts, overspread the earth, and speedily extended their ravages over the Roman',
      },
      {
        ref: 'SSTR 39.1',
        names: 'Saracens',
        text: '‘In the ten years of the administration of Omar, the Saracens reduced to his obedience thirty-six thousand cities or castles, destroyed four thousand churches',
      },
      {
        ref: 'SSTR 39.2',
        names: 'caliphs',
        text: '” ‘At the end of the first century of the Hegira, the caliphs were the most potent and absolute monarchs of the globe.',
      },
      {
        ref: 'SSTR 39.3',
        names: 'Arabs',
        text: 'injury, sheds its deadly venom on the quarrels of the Arabs:—an indecent action, a contemptuous word, can be expiated only by the blood of',
      },
      {
        ref: 'SSTR 40.3',
        names: 'Arabian',
        text: 'his authority and government, despatched a circular letter to the Arabian tribes, of which the following is an extract:—“This is to acquaint you that',
      },
      {
        ref: 'SSTR 40.4',
        names: 'Saracens',
        text: 'Medina was successively filled with the intrepid bands of the Saracens, who panted for action, complained of the heat of the season and the',
      },
      {
        ref: 'SSTR 41.1',
        names: 'Saracen',
        text: 'duty it was to issue the commands to all the Saracen hosts.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 43.2',
        names: 'Saracens',
        text: 'that they held dear constantly endangered; and when the savage Saracens domineered over them, or left them only to a momentary repose, ever liable',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 43.4',
        names: 'Arabian',
        text: 'English 44 breed, is derived from a mixture of the Arabian blood; the Bedouins preserve with superstitious care the honors and the memory of',
      },
      {
        ref: 'SSTR 44.1',
        names: 'Arabian',
        text: '“The Arabian horse takes the lead throughout the world; and skill in horsemanship is the art and science of Arabia.',
      },
      {
        ref: 'SSTR 44.2',
        names: 'Saracens',
        text: 'The turbans of the Saracens, like unto a coronet, were their ornament and their boast.',
      },
      {
        ref: 'SSTR 44.3',
        names: 'Arab',
        text: '‘The gravity and firmness of the mind of the Arab is conspicuous in his outward demeanor—his only gesture is that of stroking his beard',
      },
      {
        ref: 'SSTR 45.2',
        names: 'Arabs',
        text: 'The Arabs, unlike to other men, had their hair as the hair of women, or uncut, as their practice is recorded by Pliny and others.',
      },
      {
        ref: 'SSTR 45.4',
        names: 'Arabs',
        text: '“The cuirass (or breastplate) was in use among the Arabs in the days of Mahomet.',
      },
      {
        ref: 'SSTR 45.6',
        names: 'Arabs',
        text: '“The charge of the Arabs was not like that of the Greeks and Romans, the efforts of a firm and compact infantry: their military',
      },
      {
        ref: 'SSTR 46.2',
        names: 'emirs',
        text: 'of Mahomet expired with their lives: and the chiefs or emirs of the Arabian tribes left behind in the desert the spirit of equality',
      },
      {
        ref: 'SSTR 48.1',
        names: 'Caliph',
        text: '“The Sultan, or Grand Signior, as he is indifferently called, is also Supreme Caliph, or high priest, uniting in his person the highest spiritual dignity with the supreme secular authority.”',
      },
      {
        ref: 'SSTR 52.3',
        names: 'Arabian',
        text: 'blood of 130,000 Christians was a grateful sacrifice to the Arabian prophet.”',
      },
      {
        ref: 'SSTR 64.4',
        names: 'Arab',
        text: 'Confiding in the valor of his Arab army, and in the strength of the fortifications which defend his capital, he seems determined to abide',
      },
      {
        ref: 'PREX2 161.3',
        names: 'Saracens',
        text: 'sixth trumpets, or the first and second wo, to the Saracens and Turks.’',
      },
      {
        ref: 'PREX2 161.4',
        names: 'Saracens',
        text: 'Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were 162 the instruments by which a false religion became',
      },
      {
        ref: 'PREX2 163.2',
        names: 'Arabian',
        text: '“It is thus,” exclaimed the Arabian prophet, “that God will tear the kingdom, and reject the supplication of Chosroes.”',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Saracen',
        text: '“The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'PREX2 165.1',
        names: 'Arabian',
        text: 'were silenced and united under the common yoke of the Arabian Caliphs.’',
      },
      {
        ref: 'PREX2 165.2',
        names: 'Saracens',
        text: 'time, and by the same means, for the multitudes of Saracens from Arabia, like locusts from the same region, who, propagating in their course',
      },
      {
        ref: 'PREX2 166.2',
        names: 'Saracens',
        text: 'town on the confines of Syria was pillaged by the Saracens, and they cut in pieces some troops who advanced to its relief-an ordinary',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 168.3',
        names: 'caliphs',
        text: '‘The first caliphs ascended the pulpit to persuade and edify the congregation.’',
      },
      {
        ref: 'PREX2 168.4',
        names: 'Arabian',
        text: 'The genius of the Arabian prophet, the manners of his nation, and the spirit of his religion, involve the causes of the decline and',
      },
      {
        ref: 'PREX2 169.3',
        names: 'Saracens',
        text: 'filled the world with darkness and delusion; and swarms of Saracens, like locusts, overspread the earth, 170 and speedily extended their ravages over the',
      },
      {
        ref: 'PREX2 170.1',
        names: 'Saracens',
        text: '“‘In the ten years of the administration of Omar, the Saracens reduced to his obedience thirty-six thousand cities or castles, destroyed four thousand churches',
      },
      {
        ref: 'PREX2 170.2',
        names: 'caliphs',
        text: '“‘At the end of the first century of the Hegira, the caliphs were the most potent and absolute monarchs of the globe.',
      },
      {
        ref: 'PREX2 171.1',
        names: 'Arabs',
        text: 'injury, sheds its deadly venom on the quarrels of the Arabs:—an indecent action, a contemptuous word, can be expiated only by the blood of',
      },
      {
        ref: 'PREX2 171.4',
        names: 'Arabian',
        text: 'his authority and government, despatched a circular letter to the Arabian tribes, of which the following is an extract:—“This is to acquaint you that',
      },
      {
        ref: 'PREX2 171.5',
        names: 'Saracens',
        text: 'Medina was successively filled with the intrepid bands of the Saracens, who panted for action, complained of the heat of the season and the',
      },
      {
        ref: 'PREX2 173.1',
        names: 'Saracen',
        text: 'And the preceding are the only instructions recorded by Gibbon, as given by Abubeker to the chiefs whose duty it was to issue the commands to all the Saracen hosts.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 174.2',
        names: 'Saracens',
        text: 'that they held dear constantly endangered; and when the savage Saracens domineered over them, or left them only to a momentary repose, ever liable',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 175.2',
        names: 'Arabian',
        text: 'the English breed, is derived from a mixture of the Arabian blood; the Bedouins preserve with superstitious care the honors and the memory of',
      },
      {
        ref: 'PREX2 175.3',
        names: 'Arabian',
        text: '“The Arabian horse takes the lead throughout the world; and skill in horsemanship is the art and science of Arabia.',
      },
      {
        ref: 'PREX2 175.4',
        names: 'Saracens',
        text: 'The turbans of the Saracens, like unto a coronet, were their ornament 176 and their boast The rich booty abundantly supplied and frequently renewed them.',
      },
      {
        ref: 'PREX2 176.1',
        names: 'Arab',
        text: 'The gravity and firmness of the mind of the Arab is conspicuous in his outward demeanor,-his only gesture is that of stroking his beard',
      },
      {
        ref: 'PREX2 176.3',
        names: 'Arabs',
        text: 'The Arabs, unlike to other men, had their hair as the hair of women, or uncut, as their practice is recorded by Pliny and others.',
      },
      {
        ref: 'PREX2 176.5',
        names: 'Arabs',
        text: '“The cuirass (or breastplate) was in use among the Arabs in the days of Mahomet.',
      },
      {
        ref: 'PREX2 177.2',
        names: 'Arabs',
        text: '“The charge of the Arabs was not like that if the Greeks and Romans, the efforts of a irm and compact infantry: their military',
      },
      {
        ref: 'PREX2 178.2',
        names: 'emirs',
        text: 'of Mahomet expired with their lives: and the chiefs or emirs of the Arabian tribes left behind in the desert the spirit of equality',
      },
      {
        ref: 'PREX2 179.3',
        names: 'Caliph',
        text: '“The Sultan, or Grand Signior, as he is indifferently called, is also Supreme Caliph, or high priest, uniting in his person the highest spiritual dignity with the supreme secular authority.”',
      },
      {
        ref: 'PREX2 183.5',
        names: 'Arabian',
        text: 'blood of 130,000 Christians was a grateful sacrifice to the Arabian prophet.”',
      },
      {
        ref: 'PREX2 196.2',
        names: 'Arab',
        text: 'Confiding in the valor of his Arab army, and in the strength of the fortifications which defend his capital, he seems determined to abide',
      },
      {
        ref: 'ARSH May 29,  1860, page 4.38',
        names: 'Saracens',
        text: 'This was fulfilled by the Saracens.',
      },
      {
        ref: 'MWV2 115.4',
        names: 'Saracens',
        text: 'The fifth trumpet alludes to the rise of the Turkish empire under Ottoman, at the downfall of the Saracens.',
      },
      {
        ref: 'MWV2 121.1',
        names: 'Arabs',
        text: 'now under the control of the Ottoman, viz., Turks, Tartars, Arabs, and Saracens.',
      },
      {
        ref: 'SOT1 221.3',
        names: 'Saracen',
        text: 'sixth trumpets, or the first and second woe, characterise the Saracen and Turkish power.',
      },
      {
        ref: 'SOT1 272.5',
        names: 'Saracens',
        text: 'sixth trumpets, or the first and second woe, to the Saracens and Turks.',
      },
      {
        ref: 'SOT1 272.6',
        names: 'Saracens',
        text: 'empire declined, as it arose, by conquest ; but the Saracens and the Turks were the instruments by which a false religion became the',
      },
      {
        ref: 'SOT1 275.5',
        names: 'Arabian',
        text: 'and tore the epistle. ‘ It is thus,’ exclaimed the Arabian prophet, ‘ that God will tear the kingdom, and reject the supplication of',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Saracen',
        text: 'The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'SOT1 278.4',
        names: 'Saracens',
        text: 'time, and by the same means, for the multitudes of Saracens from Arabia, like locusts from the same region, who, propagating in their course',
      },
      {
        ref: 'SOT1 279.2',
        names: 'Saracens',
        text: 'town on the confines of Syria was pillaged by the Saracens, and they cut in pieces some troops who advanced to its relief: an',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Arab',
        text: 'An Arab lance, as Gibbon has remarked, might then have changed the fate of the world.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 283.3',
        names: 'caliphs',
        text: 'The first caliphs ascended the pulpit to persuade and edify the congregation.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 283.4',
        names: 'Arabian',
        text: 'The genius of the Arabian prophet, the manners of his nation, and the spirit of his religion, involve the causes of the decline and',
      },
      {
        ref: 'SOT1 284.6',
        names: 'Saracens',
        text: 'the world with darkness and delusion ; and swarms of Saracens, like locusts, overspread the earth, and speedily extended their ravages over the Roman',
      },
      {
        ref: 'SOT1 285.2',
        names: 'Saracens',
        text: 'The hosts of the Saracens were armies of fanatics.',
      },
      {
        ref: 'SOT1 285.3',
        names: 'Saracens',
        text: 'The rapidity and extent of the conquest of the Saracens is implied by other characteristics, and may be comprised in a single view.',
      },
      {
        ref: 'SOT1 286.2',
        names: 'Arabian',
        text: 'nimity or enthusiasm of the Arabian Caliphs.',
      },
      {
        ref: 'SOT1 286.3',
        names: 'caliphs',
        text: 'the end of the first century of the Hegira, the caliphs were the most potent and absolute monarchs of the globe.—The regal and sacerdotal',
      },
      {
        ref: 'SOT1 286.4',
        names: 'Arabs',
        text: '“ When the Arabs first issued from the desert, they must have been surprised at the ease and rapidity of their own success.',
      },
      {
        ref: 'SOT1 287.2',
        names: 'Saracens',
        text: 'hour, who strives to follow the rapid course of the Saracens, must study to explain by what means the church and state were saved',
      },
      {
        ref: 'SOT1 287.3',
        names: 'Saracens',
        text: 'the deserted city could supply a slender booty to the Saracens; their richest spoil was found in the churches and monasteries, which they stripped',
      },
      {
        ref: 'SOT1 287.6',
        names: 'Saracens',
        text: 'That the Saracens acted up to the character of a woe, may receive, though scarcely requiring, a specific illustration.',
      },
      {
        ref: 'SOT1 288.2',
        names: 'Arabs',
        text: 'injury, sheds its deadly venom on the quarrels of the Arabs:—an indecent action, a contemptuous word, can be expiated only by the blood of',
      },
      {
        ref: 'SOT1 288.3',
        names: 'Saracens',
        text: 'Such, in that respect, is the testimony of Gibbon ; and no less clearly does he illustrate the directly opposite fact, which as remarkably distinguished the incursions of the Saracens.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 289.2',
        names: 'Arabian',
        text: 'No sooner had Abubeker (A. D. 632) restored the unity of faith and government, than he despatched a circular letter to the Arabian tribes.',
      },
      {
        ref: 'SOT1 289.3',
        names: 'Saracens',
        text: 'Medina was successively filled with the intrepid bands of the Saracens, who panted for action, complained of the heat of the season and the',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 290.3',
        names: 'Saracen',
        text: 'And the preceding are the only instructions recorded by Gibbon, and given by Abubeker to the chiefs whose duty it was to issue the commands to all the Saracen hosts.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 290.4',
        names: 'Saracens',
        text: 'After the conquest of Spain, when the Saracens, having passed the Pyrenees, “proceeded',
      },
      {
        ref: 'SOT1 291.2',
        names: 'Arabs',
        text: 'check, in western Europe, was given to the hordes of Arabs, and, after a desultory combat of six days they were defeated by Charles',
      },
      {
        ref: 'SOT1 292.2',
        names: 'Saracens',
        text: 'Neither of these things was accomplished by the Saracens.',
      },
      {
        ref: 'SOT1 292.3',
        names: 'Saracens',
        text: 'that they held dear constantly endangered; and when the savage Saracens domineered over them, or left them only to a momentary repose, ever liable',
      },
      {
        ref: 'SOT1 293.2',
        names: 'Saracens',
        text: 'It is said in general terms, without an express appropriation of the words to Franks or Saracens, and in those days shall men seek death, &c.',
      },
      {
        ref: 'SOT1 294.4',
        names: 'Arabian',
        text: 'the English breed, is derived from a mixture of the Arabian blood; the Bedouins preserve with superstitious care the honours and the memory of',
      },
      {
        ref: 'SOT1 294.5',
        names: 'Arabian',
        text: 'The Arabian horse takes the lead throughout the world; and skill in horsemanship is the art and science of Arabia.',
      },
      {
        ref: 'SOT1 294.6',
        names: 'Saracens',
        text: 'The turbans of the Saracens, like unto',
      },
      {
        ref: 'SOT1 295.2',
        names: 'Arabs',
        text: 'And the Arabs were anciently distinguished by the mitres which they wore.',
      },
      {
        ref: 'SOT1 295.3',
        names: 'Arab',
        text: 'The gravity and firmness of the mind of the Arab is conspicuous in his outward demeanour,-his only gesture is that of stroking his beard, the venerable symbol of manhood.',
      },
      {
        ref: 'SOT1 295.4',
        names: 'Arabs',
        text: 'The Arabs, unlike to other men, had their hair as the hair of women, or uncut, as their practice is recorded by Pliny and others.',
      },
      {
        ref: 'SOT1 295.5',
        names: 'Arabs',
        text: 'The cuirass (or breastplate) was in use among the Arabs in the days of Mahomet.',
      },
      {
        ref: 'SOT1 296.2',
        names: 'Arabs',
        text: 'running to battle, ver. 9. “ The charge of the Arabs was not like that of the Greeks and Romans, the efforts of a',
      },
      {
        ref: 'SOT1 296.3',
        names: 'emirs',
        text: 'of Mahomet expired with their lives; and the chiefs or emirs of the Arabian tribes left behind in the desert the spirit of equality',
      },
      {
        ref: 'SOT1 297.3',
        names: 'emirs',
        text: 'characters were united in the successors of Mahomet, and the emirs continued to be tyrants, after the caliphs had been conquerors.',
      },
      {
        ref: 'SOT1 298.3',
        names: 'Bagdad',
        text: 'The foundations of Bagdad were laid in the hundred and forty-fifth year of the Hegira.',
      },
      {
        ref: 'SOT1 299.2',
        names: 'Saracen',
        text: 'tyrants who ruled over the subjugated nations; and Christendom was still humbled and affected by the Saracen invaders.',
      },
      {
        ref: 'SOT1 299.3',
        names: 'Saracens',
        text: 'In the year 632, the Saracens, for the first time invaded Syria.',
      },
      {
        ref: 'SOT1 300.2',
        names: 'emirs',
        text: 'each other, and the chief commanders, the emirs at Omra, imprisoned or deposed their sovereigns, and—violated the sanctity of the mosch and harem.',
      },
      {
        ref: 'SOT1 301.3',
        names: 'caliphate',
        text: 'was dragged from his throne to a dungeon, and the caliphate became a harmless thing.† One woe is past; and behold there come two',
      },
      {
        ref: 'SOT1 302.3',
        names: 'Saracens',
        text: 'The Turks, like the Saracens, adopted the moslem faith ; and the Sultans succeeded to the caliphs as the vicegerents of the prophet.',
      },
      {
        ref: 'SOT1 303.4',
        names: 'Saracens',
        text: 'identified, are introduced and delineated; and the kingdom of the Saracens, and more circumstantially',
      },
      {
        ref: 'SOT1 304.2',
        names: 'Saracenic',
        text: 'Mahometanism is thus, in the first instance, described, so to speak, by itself, or without any express specification, of the Saracenic and Turkish powers.',
      },
      {
        ref: 'SOT1 304.3',
        names: 'Saracens',
        text: 'one vision, and afterwards in another the empires of the Saracens and of the Turks, John in the Apocalypse represents them anew.',
      },
      {
        ref: 'SOT1 305.2',
        names: 'Saracens',
        text: 'And at the time of the end, the Saracens, and afterwards the Turks, came against an apostate and idolatrous church, headed by the pope, who magnified himself above all.',
      },
      {
        ref: 'SOT1 305.3',
        names: 'Saracens',
        text: 'clearly are they identified as representing the empires of the Saracens and of the Turks.',
      },
      {
        ref: 'SOT1 306.3',
        names: 'Saracens',
        text: 'may here be necessary to trace the connexion between the Saracens and the Turks, not only as espousing the same cause, and accomplishing the',
      },
      {
        ref: 'SOT1 306.4',
        names: 'Saracens',
        text: 'trace, in the words of Gibbon, the connexion between the Saracens and the Turks, or how the first and second woe were linked together',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 307.4',
        names: 'caliphs',
        text: 'But that sublime character was still disputed by the caliphs of Bagdad and Egypt, and each of the rivals was solicitous to prove his',
      },
      {
        ref: 'SOT1 308.2',
        names: 'Arabian',
        text: 'the Euphrates and Tigris were oppressed by the revolt of the Turkish and Arabian Emirs.',
      },
      {
        ref: 'SOT1 309.2',
        names: 'caliph',
        text: 'prerogatives of Sultan; and his name, after that of the caliph, WAS PRONOUNCED IN THE PUBLIC PRAYERS OF THE MOSLEMS.',
      },
      {
        ref: 'SOT1 309.3',
        names: 'Saracen',
        text: 'interesting paragraph, which so explicitly shows the connexion between the Saracen and Turkish powers, has been given at length; and, shewing as clearly how',
      },
      {
        ref: 'SOT1 310.2',
        names: 'caliph',
        text: 'The favourable judgment of heaven was ratified by the caliph; and for the first time, the sacred title of the commander of the faithful was communicated to a barbarian.',
      },
      {
        ref: 'SOT1 311.2',
        names: 'Arabian',
        text: 'shores of the Indian ocean ; the second expelled the Arabian princes of Aleppo and Damascus; and the third, our peculiar care, invaded the',
      },
      {
        ref: 'SOT1 312.2',
        names: 'Caliph',
        text: 'The two armies expected the signal, when the Caliph, forgetful of the majesty which secluded him from vulgar eyes, interposed his venerable mediation. ‘',
      },
      {
        ref: 'SOT1 312.5',
        names: 'emirs',
        text: 'The victors themselves were speedily encompassed and besieged by the innumerable forces of Kerboga, prince of Mosul, who, with twenty-eight Turkish emirs, advanced to the deliverance of Antioch.',
      },
      {
        ref: 'SOT1 313.2',
        names: 'Caliph',
        text: 'tians spent on the verge of destruction; and the proud lieutenant of the Caliph and the Sultan left them only the choice of servitude or death.',
      },
      {
        ref: 'SOT1 313.3',
        names: 'emirs',
        text: 'The twenty-eight emirs who marched with the standard of Kerboga, were his rivals or enemies; their hasty levies were drawn from the towns or',
      },
      {
        ref: 'SOT1 315.2',
        names: 'emirs',
        text: 'of Georgia and Armenia, the sultans of Iconium, and the emirs of Persia, were decided by the frown or smile of the Great Khan.',
      },
      {
        ref: 'SOT1 316.2',
        names: 'Saracens',
        text: 'representatives and successors of the commander of the faithful, and Saracens and Fatimites contended with the Turks ; yet not all the multitudes and',
      },
      {
        ref: 'SOT1 316.5',
        names: 'emirs',
        text: 'the emirs who had occupied the cities or the mountains; but',
      },
      {
        ref: 'SOT1 318.5',
        names: 'emirs',
        text: 'Roum and Anatolia, his military forces were surpassed by the emirs of Ghermian and Caramania, each of whom could bring into the field an',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 319.4',
        names: 'emirs',
        text: 'his obedience; he stripped of their hereditary possessions his brother emirs of Ghermian and Caramania, of Aidin and Sarukham ; and after the conquest',
      },
      {
        ref: 'SOT1 325.3',
        names: 'Saracens',
        text: 'of the first woe, or fifth trumpet, descriptive of the Saracens.',
      },
      {
        ref: 'SOT1 326.2',
        names: 'Saracens',
        text: 'the extinction of the western, survived the irruptions of the Saracens; but, after a long period of preparation, it was wholly over-thrown and utterly',
      },
      {
        ref: 'SOT1 330.4',
        names: 'Saracen',
        text: 'By that remarkable event the connexion was established, as to unity of object, between the Saracen and Turkish dominions, “ or the first and second woe.”',
      },
      {
        ref: 'SOT1 330.5',
        names: 'caliph',
        text: 'The inauguration and investiture of the sultan by the caliph, when the sword was literally put in his hand, is,—indiscriminately with other events, antecedent',
      },
      {
        ref: 'SOT1 331.4',
        names: 'caliph',
        text: 'margin, hostile intentions of Mahomet, 1451:-as the deliverance of the caliph of Bagdad by the first Turkish king, is in like manner related under',
      },
      {
        ref: 'SOT1 333.7',
        names: 'Bagdad',
        text: 'that the date of the entrance of Togrul Beg into Bagdad, and of his installation by the sultan, was the 25th of Dzoulcaada in',
      },
      {
        ref: 'SOT1 337.2',
        names: 'Saracens',
        text: 'It had hitherto defied Goths, Persians, Avars, Saracens, and Turks.',
      },
      {
        ref: 'SOT1 341.3',
        names: 'Caliphs',
        text: 'had defied the power of Chosroes, the Chagan and the Caliphs, was irretrievably subdued by the arms of Mahomet the Second.Second.',
        cites: 'Rycaut',
      },
      {
        ref: 'SOT1 341.5',
        names: 'Arabian',
        text: 'and thirty thousand Christians was a grateful sacrifice to the Arabian prophet.',
      },
      {
        ref: 'SOT1 342.2',
        names: 'emirs',
        text: 'of Nice to the crusaders, (A. D. 1097) the Turkish emirs obeyed the call of loyalty and of religion; the Turkmen hordes encamped round',
        dated: {
          words: 'A. D. 1097',
          year: {
            year: 1097,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 345.4',
        names: 'Saracens',
        text: '“ Constantinople, when besieged by the Saracens in 688 and 718, twice owed its deliverance to the novelty, the terrors, and the real efficacy of the Greek fire.',
        dated: {
          words: '688',
          year: {
            year: 688,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 346.2',
        names: 'caliph',
        text: 'imparted by Callinicus, a native of Hieropolis in Syria, who deserted from the service of the caliph to that of the emperor.',
      },
      {
        ref: 'SOT1 346.3',
        names: 'Saracens',
        text: 'The Saracens, as often repeated, were to hurt, or torment, but not to kill.',
      },
      {
        ref: 'SOT1 346.4',
        names: 'Saracens',
        text: 'part to be killed, which the Saracens never could effect, a Latin renegado, but be it remembered, an ill-requited engineer, if not a starved mechanic, passed',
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
        ref: 'SSTR 45.4',
        names: 'Aiznadin',
        text: 'imperial army of seventy thousand men, on the plain of Aiznadin, (A. D. 633,) the spoil taken by the Saracens ‘was inestimable; many banners',
        dated: {
          words: 'A. D. 633',
          year: {
            year: 633,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 176.5',
        names: 'Aiznadin',
        text: 'imperial army of seventy thousand men, on the plain of Aiznadin, (A. D. 633,) the spoil taken by the Saracens ‘was inestimable; many banners',
        dated: {
          words: 'A. D. 633',
          year: {
            year: 633,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 295.5',
        names: 'Aiznadin',
        text: 'imperial army of seventy thousand men, on the plain of Aiznadin, (A. D. 633,) the spoil taken by the Saracens “ was inestimable',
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
        ref: 'SSTR 45.6',
        names: 'Cadesia',
        text: 'The periods of the battle of Cadesia were distinguished by their peculiar appellations.',
      },
      {
        ref: 'PREX2 177.2',
        names: 'Cadesia',
        text: 'The periods of the battle of Cadesia were distinguished by their peculiar appellations.',
      },
      {
        ref: 'SOT1 296.2',
        names: 'Cadesia',
        text: 'The periods of the battle of Cadesia were distinguished by their peculiar appellations.',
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
      {
        title: 'Battle_of_Nahavand',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Nahavand',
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
        ref: 'SOT1 299.3',
        names: 'Yermuck',
        text: 'The battle of Yermuck was fought A. D. 636.',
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
      {
        title: 'Siege_of_Jerusalem_(636–637)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(636%E2%80%93637)',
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
        ref: 'SSP 167.1',
        names: 'conquest of Egypt was begun',
        text: 'In 638 the conquest of Egypt was begun.',
        dated: {
          words: '638',
          year: {
            year: 638,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 37.4',
        names: 'Greeks of Egypt',
        text: 'The Greeks of Egypt, whose numbers could scarcely equal a tenth of the nation, were overwhelmed by the universal defection.',
      },
      {
        ref: 'PREX2 169.1',
        names: 'Greeks of Egypt',
        text: 'The Greeks of Egypt, whose numbers could scarcely equal a tenth of the nation, were overwhelmed by the universal defection.',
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
      {
        title: 'Muslim_conquest_of_the_Iberian_Peninsula',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Muslim_conquest_of_the_Iberian_Peninsula',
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
        ref: 'SSP 167.1',
        names: 'caliph Othman',
        text: 'from the Nile to the Atlantic, was attempted by the caliph Othman in 647; but the Moors were not conquered until the beginning of',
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
        ref: 'SSTR 39.2',
        names: 'Ommiades',
        text: 'Under the last of the Ommiades, the Arabic empire extended two hundred days’ journey from east to west, from the confines of Tartary and',
      },
      {
        ref: 'PREX2 170.2',
        names: 'Ommiades',
        text: 'Under the last of the Ommiades, the Arabic empire extended two hundred days’ journey from east to west, from the confines of Tartary and',
      },
      {
        ref: 'SOT1 286.3',
        names: 'Ommiades',
        text: 'Under the last of the Ommiades, the Arabic empire extended two hundred days’ journey from east to west, from the confines of Tartary and',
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
        ref: 'SSP 168.1',
        names: 'use of fire, recently introduced',
        text: 'But they had underestimated the strength of the fortress, and were dismayed by the use of fire, recently introduced into Grecian warfare.',
      },
      {
        ref: 'SSP 169.1',
        names: 'Greek fire',
        text: 'Again Greek fire saved the threatened empire.',
      },
      {
        ref: 'SSTR 53.1',
        names: 'liquid fire',
        text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 184.3',
        names: 'liquid fire',
        text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        cites: 'Keith',
      },
      {
        ref: 'SOT1 343.2',
        names: 'liquid fire',
        text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
      },
      {
        ref: 'SOT1 345.4',
        names: 'Greek fire',
        text: '“ Constantinople, when besieged by the Saracens in 688 and 718, twice owed its deliverance to the novelty, the terrors, and the real efficacy of the Greek fire.',
      },
      {
        ref: 'SOT1 346.2',
        names: 'Greek fire',
        text: 'hints, it should seem that the principal ingredient of the Greek fire was the naphtha or liquid bitumen, a light, tenacious, and inflammable oil',
      },
      {
        ref: 'SOT1 347.2',
        names: 'Greek fire',
        text: 'But the Greek fire, by which, when itself a novelty, Constantinople had been twice preserved, was, after being known for eight centuries, to be',
      },
      {
        ref: 'SOT1 350.2',
        names: 'liquid fire',
        text: 'moment of assault; he could show the composition of the liquid fire, and tell the measure of the cannon’s mouth: but when all was',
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
        ref: 'SDP 238.3',
        names: 'Moors',
        text: 'God made use of the Moors who had accepted Mohammedanism to help deliver his people.',
      },
      {
        ref: 'SSP 167.1',
        names: 'Toledo',
        text: 'It was from Toledo, Salerno, and other Spanish centers of learning, that the light of scientific knowledge shone into the darkness of Europe during',
      },
      {
        ref: 'SSTR 39.2',
        names: 'Seville',
        text: 'the Koran were studied with equal devotion at Sarmacand and Seville: the Moor and the Indian embraced as countrymen and brothers in the pilgrimage',
      },
      {
        ref: 'PREX2 170.2',
        names: 'Seville',
        text: 'Koran were studied with equal devotion at 171 Sarmacand and Seville: the Moor and the Indian embraced as countrymen and brothers in the pilgrimage',
      },
      {
        ref: 'SOT1 286.3',
        names: 'Seville',
        text: 'the Koran were studied with equal devotion at Sarmacand and Seville: the Moor and the Indian embraced as countrymen and brothers in the pilgrimage',
      },
      {
        ref: 'SOT1 290.4',
        names: 'conquest of Spain',
        text: 'After the conquest of Spain, when the Saracens, having passed the Pyrenees, “proceeded',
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
        ref: 'DAR 405.3',
        names: 'worship of images',
        text: 'Hence also the celibacy of priests, the worship of images and relics, which in process of time almost utterly destroyed the Christian religion, or',
        cites: 'Mosheim',
      },
      {
        ref: 'DAR 439.5',
        names: 'worshiper of images',
        text: 'The worshiper of images could say, This idol before me is my god; his name is god, and these are his precepts.',
      },
      {
        ref: 'DAR 487.3',
        names: 'image worship',
        text: 'wood, may find a fulfillment in the saint worship and image worship of the Roman Catholic Church; while of murders, sorceries (pretended miracles through',
      },
      {
        ref: 'SSTR 29.1',
        names: 'worship of images',
        text: 'more appropriately pertaining to other prophecies, the defence of the worship of images first brought the spiritual and temporal powers of the pope and',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.2',
        names: 'worship of images',
        text: 'more appropriately pertaining to other prophecies, the defence of the worship of images first brought the spiritual and temporal powers of the pope and',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 268.4',
        names: 'worship of images',
        text: 'more appropriately pertaining to other prophecies, the defence of the worship of images first brought the spiritual and temporal powers of the pope and',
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
        ref: 'DAR 201.2',
        names: 'Charles Martel',
        text: 'began to prevail in the West about the time of Charles Martel and Pope Gregory II, A. D. 730; but was not sanctioned by',
      },
      {
        ref: 'SDP 246.1',
        names: 'battle of Tours',
        text: 'and for a time all Europe was threatened, but the battle of Tours (732) stopped the progress of the conquerors.',
        dated: {
          words: '732',
          year: {
            year: 732,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 167.1',
        names: 'Charles Martel',
        text: 'd., the onward progress of the Saracens was checked by Charles Martel, in the battle of Tours, in France, and relinquishing the hope of',
      },
      {
        ref: 'SSTR 42.3',
        names: 'events that rescued our ancestors',
        text: 'In this inquiry I shall unfold the events that rescued our ancestors of Britain, and our neighbors of Gaul, from the civil and religious',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 173.3',
        names: 'events that rescued our ancestors',
        text: 'In this inquiry I shall unfold the events that rescued our ancestors of Britain, and our neighbors of Gaul, from the civil and religious',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 287.3',
        names: 'Poitiers',
        text: 'to the flames: and the tutelary saints, both Hilary of Poitiers and Martin of Tours, forgot their miraculous powers in the defence of their',
      },
      {
        ref: 'SOT1 291.2',
        names: 'Charles Martel',
        text: 'a desultory combat of six days they were defeated by Charles Martel on the seventh.',
      },
      {
        ref: 'SOT1 292.2',
        names: 'events that rescued our ancestors',
        text: 'In this inquiry I shall unfold the events that rescued our ancestors of Britain, and our neighbours of Gaul, from the civil and religious',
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
        ref: 'SOT1 298.3',
        names: 'Abassides',
        text: 'The Abassides,” (who first ascended the throne of the caliphs about the middle of the eighth century) “ were impoverished by the multitude of their wants and their contempt of economy.',
      },
      {
        ref: 'SOT1 299.3',
        names: 'Rahdi',
        text: '“ the fallen state of the caliphs of Bagdad.” “ Rahdi, the twentieth of the Abassides, and the thirty-ninth of the successors of Mahomet',
      },
      {
        ref: 'SOT1 300.2',
        names: 'Bowides',
        text: 'servitude, till they were prompted by despair to invite the Bowides, the sultans of Persia, who silenced the factions of Bagdad by their irresistible',
      },
      {
        ref: 'SOT1 307.4',
        names: 'Fatimite',
        text: 'Mahmud the Gaznevide had declared himself in favour of Abas; and had treaded with indignity the robe of honour which was presented by the Fatimite ambassador.',
      },
      {
        ref: 'SOT1 308.2',
        names: 'Bowides',
        text: 'were crushed, the prostrate were spared, the prince of the Bowides disappeared; the heads of the most obstinate rebels were laid at the feet',
      },
      {
        ref: 'SOT1 309.2',
        names: 'Abassides',
        text: 'Yet in this revolution the Abassides acquired a larger measure of liberty and power.',
      },
      {
        ref: 'SOT1 313.3',
        names: 'Fatimites',
        text: 'restored in Palestine the civil and ecclesiastical authority of the Fatimites.',
      },
      {
        ref: 'SOT1 314.2',
        names: 'Fatimites',
        text: 'The Crusaders from the west, and the Fatimites on the south, won back the countries which the Turks had conquered, and the original region',
      },
      {
        ref: 'SOT1 316.2',
        names: 'Fatimites',
        text: 'successors of the commander of the faithful, and Saracens and Fatimites contended with the Turks ; yet not all the multitudes and millions of',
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
        ref: 'DAR 136.3',
        names: 'Vicegerent of the Son of God',
        text: 'Look at a few of the pope’s self-accepted titles: “Vicegerent of the Son of God,” “Our Lord God, the Pope,” “Another God upon earth,”',
      },
      {
        ref: 'DAR 579.5',
        names: 'Lateinos',
        text: 'This number, some attempt to find in the word Lateinos, the “Latin” kingdom.',
      },
      {
        ref: 'DAR 580.1',
        names: 'Vicarius Filii Dei',
        text: 'That title is this: Vicarius Filii Dei, “Vicegerent of the Son of God.”',
      },
      {
        ref: 'DAR 580.3',
        names: 'VICARIUS FILII DEI',
        text: 'on these full, blazing letters in front of his miter: “VICARIUS FILII DEI,” the Vicar of the Son of God.',
      },
      {
        ref: 'DAR 580.4',
        names: 'Vicar of Christ',
        text: 'at all; for the popes all assume to be the “Vicar of Christ” (see Standard Dictionary under “vicar”) and the Latin words given above',
      },
      {
        ref: 'SSP 243.2',
        names: 'Vicarius Filii Dei',
        text: 'is acknowledged as the vicegerent of the Son of God (Vicarius Filii Dei), in his name carries the number six hundred and sixty-six, for',
      },
    ],
    context:
      'Vicarius Filii Dei, "vicar of the Son of God", is a Latin title for the pope found in the forged Donation of Constantine of the eighth century and used in some medieval and later writings; the usual titles were vicar of Peter and, from the thirteenth century, vicar of Christ. Its Roman numeral letters add to 666, a reckoning popular with Protestant writers; claims that it was set on the papal tiara are not borne out. Irenaeus in the second century had proposed the Greek word Lateinos.',
    references: [
      {
        title: 'Vicarius Filii Dei',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vicarius_Filii_Dei',
        read: '2026-12-21',
        note: 'Backs the context of Vicarius Filii Dei, 750 AD–1890 AD.',
      },
      {
        title: 'Number_of_the_beast',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Number_of_the_beast',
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
        ref: 'DAR 66.2',
        names: 'Charlemagne',
        text: 'Charlemagne tried it.',
      },
      {
        ref: 'SDP 245.1',
        names: 'Charlemagne',
        text: 'He was proclaimed emperor in 1804, and, in imitation of Charlemagne, he received a crown from Pope Pius VII in Notre Dame.',
      },
      {
        ref: 'SSTR 29.1',
        names: 'Charlemagne',
        text: 'In the year of our Lord 800, the pope conferred on Charlemagne the title of emperor of the Romans.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.2',
        names: 'Charlemagne',
        text: 'In the year of our Lord 800, the pope conferred on Charlemagne the title of emperor of the Romans.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 269.2',
        names: 'Charlemagne',
        text: 'the year of our Lord 800, the pope conferred on Charlemagne the title of emperor of the Romans.—That title was again transferred from the',
      },
      {
        ref: 'SOT1 354.3',
        names: 'Charlemagne',
        text: 'In western Europe the imperial title had revived in the race of Charlemagne, and he and his successors had greatly exalted and aggrandized the Roman hierarchy.',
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
        ref: 'DAR 57.1',
        names: 'France',
        text: 'era, this empire took in the whole south of Europe, France, England, the greater part of the Netherlands, Switzerland, and the south of Germany',
      },
      {
        ref: 'DAR 63.1',
        names: 'France',
        text: 'The connection between these and some of the modern nations of Europe, is still traceable in the names, as England, Burgundy, Lombardy, France, etc.',
      },
      {
        ref: 'DAR 137.2',
        names: 'France',
        text: 'A million of poor Waldenses perished in France; nine hundred thousand orthodox Christians were slain in less than thirty years after the institution of the order of the Jesuits.',
      },
      {
        ref: 'DAR 141.1',
        names: 'French',
        text: 'For 538 + 1260 = 1798; and in the year 1798, Berthier, with a French army, entered Rome, proclaimed a republic, took the pope prisoner, and for a time abolished the papacy.',
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 144.1',
        names: 'France',
        text: 'In the same year, France, by whose bayonets the pope was kept upon his throne, was crushed by Prussia, and the last prop was taken from under the papacy.',
      },
      {
        ref: 'DAR 255.3',
        names: 'France',
        text: 'to the time of the conversion of Clovis, king of France, A. D. 496, the French and other 256 nations of Western Rome were',
      },
      {
        ref: 'DAR 264.2',
        names: 'French',
        text: 'there, as already noticed, the papacy was overthrown by the French, and has never since been able to wield the power it before possessed.',
      },
      {
        ref: 'DAR 265.1',
        names: 'France',
        text: 'A revolution exactly answering to this description did take place in France at the time indicated in the prophecy.',
      },
      {
        ref: 'DAR 266.2',
        names: 'France',
        text: '“France is the only nation in the world concerning which the authentic record survives, that as a nation she lifted her hand in open',
      },
      {
        ref: 'DAR 268.2',
        names: 'French',
        text: '26, 1792, an open profession of atheism was made by the National Convention; and corresponding societies and atheistical clubs were everywhere fearlessly held in the French nation.',
        cites: 'Smith’s',
      },
      {
        ref: 'DAR 268.8',
        names: 'France',
        text: 'Did such a change occur in France at this time? — It did.',
      },
      {
        ref: 'DAR 269.1',
        names: 'France',
        text: 'To this person, as the fittest representative of that reason whom they worshiped, the National Convention of France rendered public homage.',
        cites: 'Scott’s',
      },
      {
        ref: 'DAR 270.2',
        names: 'French',
        text: 'There the French will celebrate their true worship — that of Liberty and Reason.',
        shares: ['goddess-of-reason'],
        cites: 'Scott’s',
      },
      {
        ref: 'DAR 271.1',
        names: 'France',
        text: 'repeat their vows for the prosperity of the armies of France.',
      },
      {
        ref: 'DAR 271.2',
        names: 'French',
        text: 'There the French will celebrate their true worship, — that of Liberty and Reason.',
        shares: ['goddess-of-reason'],
        cites: 'Thiers’s',
      },
      {
        ref: 'DAR 271.4',
        names: 'France',
        text: 'till the appointment of Napoleon to the provisional consulate of France in 1799.',
        dated: {
          words: '1799',
          year: {
            year: 1799,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 272.1',
        names: 'France',
        text: 'which serves to identify the application of this prophecy to France, perhaps as clearly as any other particular, is the statement made in the',
      },
      {
        ref: 'DAR 272.4',
        names: 'France',
        text: 'of religion, who had hitherto languished in the prisons of France.” — Lockhart’s Life of Napoleon, Vol. I, p. 154.',
        cites: 'Alison, Vol. IV, p',
      },
      {
        ref: 'DAR 273.1',
        names: 'French',
        text: 'his own elevation, place himself at the head of the French government, and strike terror to the hearts of nations.',
      },
      {
        ref: 'DAR 273.4',
        names: 'France',
        text: 'calls for a conflict to spring up between Egypt and France, and Turkey and France, in 1798, which year, as we have seen, marked',
      },
      {
        ref: 'DAR 273.5',
        names: 'France',
        text: 'a resistless “whirlwind,” against “him,” that is, the government of France?',
      },
      {
        ref: 'DAR 274.1',
        names: 'French',
        text: 'Bonaparte, the historian will form his own opinion; but the French, or Bonaparte at least, contrived to make Egypt the aggressor.',
      },
      {
        ref: 'DAR 274.2',
        names: 'French',
        text: 'Again the historian says: “Besides, he [Bonaparte] had strong reasons to urge against them [the Mamelukes]; for they had never ceased to ill-treat the French.” — Id., p. 273.',
      },
      {
        ref: 'DAR 274.3',
        names: 'France',
        text: 'The beginning of the year 1798 found France indulging in immense projects against the English.',
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 275.1',
        names: 'French',
        text: 'fell into the hands of Berthier, the general of the French.',
      },
      {
        ref: 'DAR 275.2',
        names: 'French',
        text: 'The French fleet, which was his only channel of communication with France, was destroyed by the English under Nelson at Aboukir; and on September',
      },
      {
        ref: 'DAR 276.1',
        names: 'French',
        text: 'the mountains of Samaria, ready to swoop down upon the French when they should besiege Acre.',
      },
      {
        ref: 'DAR 276.2',
        names: 'French',
        text: 'Napoleon was twice called away to save some French divisions from falling into the hands of the Mussulman hordes that filled the country.',
      },
      {
        ref: 'DAR 276.3',
        names: 'French',
        text: 'whirlwind onset of the king of the north against the French power.',
      },
      {
        ref: 'DAR 277.1',
        names: 'France',
        text: 'of this portion of the prophecy to Napoleon or to France under his leadership, so far as we are acquainted with his history, we',
      },
      {
        ref: 'DAR 277.2',
        names: 'French',
        text: 'a transfer of the burden of the prophecy from the French power to the king of the north.',
      },
      {
        ref: 'DAR 278.2',
        names: 'French',
        text: 'The facts just stated relative to the campaign of the French against Turkey, and the repulse of the former at St. Jean d’Acre, were drawn chiefly from the Encyclopedia Americana.',
      },
      {
        ref: 'DAR 278.3',
        names: 'French',
        text: 'army had fallen victims to war and the plague, the French retired from St. Jean d’Acre, and after a fatiguing march of twenty-six days',
      },
      {
        ref: 'DAR 279.2',
        names: 'French',
        text: 'On the retreat of the French to Egypt, a Turkish fleet landed 18,000 men at Aboukir.',
      },
      {
        ref: 'DAR 279.3',
        names: 'French',
        text: 'Meantime, the English government, as the ally of the Turks, had resolved to wrest Egypt from the French.',
      },
      {
        ref: 'DAR 279.4',
        names: 'French',
        text: 'As between the French and Turks, how 280 did this question stand with the Egyptians? — They preferred French rule.',
      },
      {
        ref: 'DAR 280.3',
        names: 'French',
        text: '“History gives the following facts: When the French were driven out of Egypt, and the Turks took possession, the sultan permitted the Egyptians to',
      },
      {
        ref: 'DAR 281.2',
        names: 'France',
        text: 'England and France, it is true, soon came to the help of Turkey; but she went forth in the manner described, and as is',
      },
      {
        ref: 'DAR 282.2',
        names: 'France',
        text: 'In the Crimean war in 1853-1856, England, France, and Sardinia supported the Turks.',
        dated: {
          words: '1853',
          year: {
            year: 1853,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 283.3',
        names: 'France',
        text: 'definition; for to Russia it may mean one thing, to France another, and to Austria still another; but sifted of every side issue, it',
      },
      {
        ref: 'DAR 284.1',
        names: 'France',
        text: 'France, one of the parties, if not the chief one, in the alliance to uphold the Ottoman throne, was crushed by Prussia in the Franco-Prussian war of 1870.',
      },
      {
        ref: 'DAR 500.6',
        names: 'France',
        text: 'Did any kingdom, about 1798, manifest the same spirit? — Yes, France; in her national capacity she denied the being of God, and made war on the “Monarchy of heaven.”',
      },
      {
        ref: 'DAR 501.1',
        names: 'France',
        text: 'Did France have this character? — She did; fornication was established by law during the period spoken of.',
      },
      {
        ref: 'DAR 501.2',
        names: 'France',
        text: 'But did France “make war” on the Bible? — She did; and in 1793 a decree passed the French Assembly forbidding the Bible; and',
      },
      {
        ref: 'DAR 502.2',
        names: 'France',
        text: 'They would see what war infidel France had made on the Bible, but would not be led nationally to engage in the wicked work',
      },
      {
        ref: 'DAR 502.4',
        names: 'France',
        text: 'But the “triumphing of the wicked is short;” so was it in France, for their war on the Bible and Christianity well-nigh swallowed them all up.',
      },
      {
        ref: 'DAR 502.6',
        names: 'France',
        text: 'Nothing but the appalling results of the rejection of the Bible, could have induced France to take her hands off these witnesses.',
      },
      {
        ref: 'DAR 503.2',
        names: 'France',
        text: 'Have the Scriptures attained to such a state of exaltation as here indicated, since France made war upon them? — They have.',
      },
      {
        ref: 'DAR 504.2',
        names: 'France',
        text: 'France made war, in her revolution of 1793-98 and onward, on all titles of nobility.',
        dated: {
          words: '1793',
          year: {
            year: 1793,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 524.8',
        names: 'France',
        text: 'Both these specifications were fulfilled in the captivity and exile of the pope, and the temporary overthrow of the papacy by France in 1798.',
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 525.3',
        names: 'French',
        text: 'It was inflicted when the pope was taken prisoner by Berthier, the French general, and the papal government was for a time abolished, in 1798.',
      },
      {
        ref: 'DAR 529.8',
        names: 'French',
        text: 'fulfillment in the temporary overthrow of the popedom by the French in 1798, then we have the time definitely specified when we are to',
      },
      {
        ref: 'DAR 530.2',
        names: 'France',
        text: 'Russia has annexed 567,364 square miles; the United States, 1,968,009; France, 4,620; Prussia, 29,781; Sardinia, expanding into Italy, has increased by 83,041; the Indian',
      },
      {
        ref: 'DAR 531.4',
        names: 'France',
        text: 'England was not, nor was France, nor Russia, nor any European power.',
      },
      {
        ref: 'DAR 532.2',
        names: 'French',
        text: 'to the time when it was temporarily overthrown by the French in 1798.',
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 570.3',
        names: 'France',
        text: 'In France the question is also agitated.',
      },
      {
        ref: 'DAR 731.1',
        names: 'France',
        text: 'Pastors belonging to Protestant churches in France, Switzerland, Germany, and other continental countries, not only reject the fundamental doctrines of the faith, but also',
      },
      {
        ref: 'DAR 732.4',
        names: 'France',
        text: 'Facts constrain us to answer in the affirmative; for the same causes are operating everywhere to-day which a hundred years ago were at work in France.',
      },
      {
        ref: 'DAR 733.2',
        names: 'France',
        text: 'Its principles and spirit found congenial soil in France in the Revolution.',
      },
      {
        ref: 'DAR 733.3',
        names: 'France',
        text: 'before the Revolution of 1792, the promoters of infidelity in France are stated to have raised among themselves, and spent, a sum equal to',
      },
      {
        ref: 'DAR 734.2',
        names: 'France',
        text: 'The infidelity of to-day, in many respects, according to the quotation from D’Aubigné, leaves that of France at the time of the Revolution, far behind.',
      },
      {
        ref: 'DAR 734.4',
        names: 'France',
        text: 'These principles were carried into practice in France, and as the result the Revolution blossomed into all its horrid reality.',
      },
      {
        ref: 'DAR 734.7',
        names: 'France',
        text: 'Divorce became general, and the corruption of manners reached a hight never before known in France.',
      },
      {
        ref: 'DAR 735.1',
        names: 'France',
        text: 'The Commune. — This word is derived from a small territorial district in France governed by an officer called a mayor.',
      },
      {
        ref: 'DAR 735.3',
        names: 'France',
        text: 'Nihilists in Russia, Communists in Germany, Anarchists and Monarchists in France, Fenians and Land-Leaguers in Ireland, the different secret labor organizations in this country',
      },
      {
        ref: 'DAR 740.3',
        names: 'France',
        text: 'Knowing the danger to which his opinions exposed him, he went to France.',
      },
      {
        ref: 'DAR 741.4',
        names: 'France',
        text: 'famous throughout all Europe, and the kings of England and France invited him to their kingdoms; but he preferred to remain at Wittenberg, where',
      },
      {
        ref: 'DAR 742.2',
        names: 'France',
        text: 'He soon received the seeds of the reformed doctrine, and so strongly defended them that he was obliged to leave France.',
      },
      {
        ref: 'DAR 742.3',
        names: 'French',
        text: 'St. Andrew’s being taken by a French fleet, he was carried to Rouen, and condemned to the galleys, where he remained nineteen months.',
      },
      {
        ref: 'DAR 743.3',
        names: 'France',
        text: 'He visited France, Switzerland, and Italy, and on his return was president of a theological school, but his advocacy of Wesleyanism sundered the connection.',
      },
      {
        ref: 'SDP 81.1',
        names: 'French',
        text: 'French history of the period of the Revolution repeats the story.',
      },
      {
        ref: 'SDP 240.2',
        names: 'France',
        text: 'Such was the history of France.',
      },
      {
        ref: 'SDP 241.1',
        names: 'France',
        text: 'Scott, in the life of Napoleon, speaking of France in the year 1793, just a few years before the expiration of the allotted time',
        cites: 'Scott',
      },
      {
        ref: 'SDP 241.3',
        names: 'France',
        text: 'This was the fittest representation France could find of the reason which they exalted.',
      },
      {
        ref: 'SDP 242.1',
        names: 'France',
        text: 'ultimate result may be read in the awful annals of France.',
      },
      {
        ref: 'SDP 242.2',
        names: 'France',
        text: 'Having enthroned the “Goddess of Reason,” France passed laws which clearly reveal the result of such worship.',
      },
      {
        ref: 'SDP 242.3',
        names: 'France',
        text: 'The papacy in France was fast paving the road to self-annihilation.',
      },
      {
        ref: 'SDP 243.1',
        names: 'France',
        text: 'Complete overthrow stared France in the face until the control of affairs was assumed by the young military officer, Napoleon Bonaparte.',
      },
      {
        ref: 'SDP 243.2',
        names: 'France',
        text: 'When the Reformation was rejected by France, the tyranny of the monarchy knew no bounds.',
      },
      {
        ref: 'SDP 243.3',
        names: 'France',
        text: 'But France, having once rejected light, waded through blood in her demand for freedom.',
      },
      {
        ref: 'SDP 244.1',
        names: 'French',
        text: 'With the rapid movements of a master mind he carried victory for French arms throughout Europe.',
      },
      {
        ref: 'SDP 245.2',
        names: 'France',
        text: 'The struggle of France is a warning to those who see no harm in harboring the principles of antichrist, or those who, having known',
      },
      {
        ref: 'SDP 247.2',
        names: 'France',
        text: 'Even in his day Russia and France made friends, but the time had not yet come for the Turk to take his departure from',
      },
      {
        ref: 'SDP 247.3',
        names: 'France',
        text: 'Turkey, and, lest the crisis should be precipitated, England and France came to the rescue, and Russia was bidden to stand back.',
      },
      {
        ref: 'SDP 250.2',
        names: 'France',
        text: 'of Righteousness shone forth; but again the darkness gathered, and France, that nation of Europe which was a battlefield where Protestantism contended with the',
      },
      {
        ref: 'SDP 251.1',
        names: 'France',
        text: 'bear in his body the effects of the illness, so France coming out of the struggle is still scarred with the awfulness of her',
      },
      {
        ref: 'SSP 65.1',
        names: 'French',
        text: 'The civil power of the papacy was broken in 1798, when Pope Pius VI. was taken prisoner by the French; but the influence continues.',
      },
      {
        ref: 'SSP 73.3',
        names: 'France',
        text: 'was completely broken, and then the countries of southern Europe, France, Spain, Italy, and others, were free to choose between the principles of the',
      },
      {
        ref: 'SSP 129.1',
        names: 'French',
        text: 'In 1830 the French ministry',
        dated: {
          words: '1830',
          year: {
            year: 1830,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 131.1',
        names: 'France',
        text: 'The climax came, when in 1848, mob violence again broke out in France.',
      },
      {
        ref: 'SSP 167.1',
        names: 'France',
        text: 'checked by Charles Martel, in the battle of Tours, in France, and relinquishing the hope of gaining Europe on the west, the Mohammedans retreated',
      },
      {
        ref: 'SSP 197.2',
        names: 'France',
        text: 'feature, and at the educational centers in England, Germany, and France the heralds of truth received their inspiration and their training.',
      },
      {
        ref: 'SSP 201.1',
        names: 'France',
        text: 'as such by all historians, was felt throughout Europe; but France was unfortunate enough to have sown an abundance of seed, and consequently reaped',
      },
      {
        ref: 'SSP 201.2',
        names: 'France',
        text: 'The Reign of Terror had established itself in France.',
      },
      {
        ref: 'SSP 203.1',
        names: 'France',
        text: 'The restoration of the Christian religion in France, marked the beginning of its modern history.',
      },
      {
        ref: 'SSP 205.2',
        names: 'France',
        text: 'During this sounding, the righteous and wicked pass through the last great time of trouble, in comparison with which the Reign of Terror in France was a. light affliction.',
      },
      {
        ref: 'SSP 232.1',
        names: 'French',
        text: 'had extracted money from all nations, was captured by the French army, and died, shortly after, a prisoner, in fulfillment of the words “He',
      },
      {
        ref: 'SSP 306.1',
        names: 'France',
        text: 'France has never fully recovered; for she still bears arbitrary rule over her possessions.',
      },
      {
        ref: 'SSTR 29.1',
        names: 'France',
        text: 'That title was again transferred from the king of France to the 30 emperor of Germany.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 37.4',
        names: 'French',
        text: 'And even in the farthest extremity of continental Europe, the decline of the French monarchy invited the attacks of these insatiate fanatics.',
      },
      {
        ref: 'SSTR 64.4',
        names: 'French',
        text: '“By the French steamer of the 24th, we have advice from Egypt to the 16th.',
      },
      {
        ref: 'PREX2 160.2',
        names: 'France',
        text: 'That title was again transferred from the king of France to the emperor of Germany.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 169.1',
        names: 'French',
        text: 'And even in the farthest extremity of continental Europe, the decline of the French monarchy invited the attacks of these insatiate fanatics.',
      },
      {
        ref: 'PREX2 196.2',
        names: 'French',
        text: '“By the French steamer of the 24th, we have advices from Egypt to the 16th.',
      },
      {
        ref: 'PSC 162.1',
        names: 'France',
        text: 'Let any impartial person read the history of deistical France, and see if they did not feel the scorching and blighting influence of God’s judgments for their impiety.',
      },
      {
        ref: 'PSC 164.1',
        names: 'France',
        text: 'The beast from the bottomless pit, is atheistical France.',
      },
      {
        ref: 'PSC 167.1',
        names: 'French',
        text: 'In 1798, Rome was taken by the French, the pope deposed, and carried away captive to France, where he died in exile the next year.',
      },
      {
        ref: 'PSC 168.2',
        names: 'France',
        text: 'A tenth part of the city, (one of the ten kingdoms into which the empire was originally divided France,) fell, in the same hour in which the witnesses were slain.',
      },
      {
        ref: 'PSC 169.1',
        names: 'France',
        text: 'This tenth was France, one of the ten original horns of the beast.',
      },
      {
        ref: 'SOT1 269.2',
        names: 'France',
        text: 'the Romans.—That title was again transferred from the king of France to the emperor of Germany.',
      },
      {
        ref: 'SOT1 284.2',
        names: 'French',
        text: 'French monarchy invited the attacks of these insatiate fanatics.',
      },
      {
        ref: 'SOT1 291.2',
        names: 'France',
        text: 'the Waldenses, and when more than half the kingdom of France was in their hands, the first great check, in western Europe, was given',
      },
      {
        ref: 'SOT1 320.2',
        names: 'France',
        text: 'on the report of his danger, the bravest knights of France and Germany were eager to march under his standard and that of the',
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
        ref: 'DAR 57.1',
        names: 'Germany',
        text: 'greater part of the Netherlands, Switzerland, and the south of Germany, Hungary, Turkey, and Greece, not to speak of its possessions in Asia and',
      },
      {
        ref: 'DAR 263.5',
        names: 'German',
        text: 'The German states espoused the Protestant cause, protected the reformers, and restrained the work of persecution so furiously carried on by the papal church.',
      },
      {
        ref: 'DAR 266.2',
        names: 'Germany',
        text: 'there have been, and still continue to be, in England, Germany, Spain, and elsewhere; but France stands apart in the world’s history as the',
      },
      {
        ref: 'DAR 456.2',
        names: 'Germany',
        text: '“A furious tempest was excited among the nations of Germany, from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 518.2',
        names: 'Germany',
        text: 'And soon there was enough Protestant soil found in Switzerland, Germany, Holland, England, Norway, and Sweden, to swallow 519 up the flood of papal',
      },
      {
        ref: 'DAR 570.4',
        names: 'Germany',
        text: 'In Switzerland and Germany also this question is before the people.',
      },
      {
        ref: 'DAR 595.2',
        names: 'Germany',
        text: 'It has been extensively agitated in Germany, particularly in the south part among the Moravians.',
      },
      {
        ref: 'DAR 603.4',
        names: 'German',
        text: 'Prussia, Holland, Sweden, Norway, and a part of the smaller German states; England has Episcopacy for her state religion; and other countries have their',
      },
      {
        ref: 'DAR 625.2',
        names: 'Germany',
        text: 'England; Christiania, Norway; Melbourne, Australia; Cape Town, South Africa; Hamburg, Germany; Basel, Switzerland; Toronto, Canada; and Chicago, Ill.',
      },
      {
        ref: 'DAR 731.1',
        names: 'Germany',
        text: 'Pastors belonging to Protestant churches in France, Switzerland, Germany, and other continental countries, not only reject the fundamental doctrines of the faith, but also',
      },
      {
        ref: 'DAR 735.3',
        names: 'Germany',
        text: 'go by different names, as Nihilists in Russia, Communists in Germany, Anarchists and Monarchists in France, Fenians and Land-Leaguers in Ireland, the different secret',
      },
      {
        ref: 'DAR 739.1',
        names: 'Germany',
        text: 'Embracing the doctrines of the Reformation, he excited so much enmity among Romanists by his zeal and ability in expounding them, that he was compelled to seek refuge in Germany.',
      },
      {
        ref: 'DAR 740.3',
        names: 'Germany',
        text: 'and escaped to Ireland, thence to France, and finally to Germany, where he remained some years.',
      },
      {
        ref: 'DAR 741.3',
        names: 'German',
        text: 'He also translated the Bible into German.',
      },
      {
        ref: 'SDP 172.2',
        names: 'Germany',
        text: 'Jerusalem; forty years sealed the fate of the Reformation in Germany; and it was forty years from the preaching of the sealing message until',
      },
      {
        ref: 'SDP 239.2',
        names: 'German',
        text: 'Huss and Jerome in Bohemia lifted their voices against papal dogmas, and later Luther, the German monk, proclaimed liberty of conscience and salvation alone by faith in Jesus Christ.',
        cites: 'Jerome',
      },
      {
        ref: 'SDP 239.3',
        names: 'German',
        text: 'The Word of God became the lesson book for the German nation.',
      },
      {
        ref: 'SDP 243.1',
        names: 'Germany',
        text: 'The Reformation in Germany in the sixteenth century struck a deathblow to feudalism and the monarchy.',
      },
      {
        ref: 'SSP 70.1',
        names: 'Germany',
        text: 'Germany might have nourished it; England had an opportunity to cherish it; but it was in America that the new church found congenial environments',
      },
      {
        ref: 'SSP 71.1',
        names: 'Germany',
        text: 'In the days of Luther, Germany and the other countries of Europe, had an opportunity to develop this twofold nature of Protestantism.',
      },
      {
        ref: 'SSP 73.3',
        names: 'Germany',
        text: 'It was a world-wide wonder, not the work of any man, but the culmination of those principles born in Germany in the sixteenth century.',
      },
      {
        ref: 'SSP 129.1',
        names: 'Germany',
        text: '“In Saxony and in the minor states of Germany, disturbances were consequent on the tidings of the revolution at Paris.”',
      },
      {
        ref: 'SSP 131.1',
        names: 'Germany',
        text: 'In Germany “new ministries were installed which were pledged to a liberal policy.”',
      },
      {
        ref: 'SSP 150.1',
        names: 'Germany',
        text: 'between the territory of the Romans and the wilds of Germany, in the middle of a winter of uncommon severity, they came like the',
      },
      {
        ref: 'SSP 197.2',
        names: 'Germany',
        text: 'In Germany, the University of Wittenberg made the study of the Word its most prominent feature, and at the educational centers in England, Germany',
      },
      {
        ref: 'SSP 222.1',
        names: 'German',
        text: 'This was especially true among the German princes at the Diet of Spires, and the same spirit characterized William of Orange in the Netherlands',
      },
      {
        ref: 'SSP 234.1',
        names: 'Germany',
        text: 'The protest of the princes of Germany at the Diet of Spires, was like a pebble thrown into a lake; a wave was started',
      },
      {
        ref: 'SSP 235.1',
        names: 'Germany',
        text: 'When Germany refused full liberty, and clung to some forms of papal tyranny, Protestantism passed on to England.',
      },
      {
        ref: 'SSTR 7.1',
        names: 'Germany',
        text: 'haughty Rhodogast, or Radagaisus, marched from the northern extremity of Germany almost to the gates of Rome, and left the remains of his army',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 8.1',
        names: 'Germany',
        text: '“While the peace of Germany was secured by the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious',
      },
      {
        ref: 'SSTR 10.1',
        names: 'Germany',
        text: '“A furious tempest was excited among the nations of Germany; from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 18.2',
        names: 'Germany',
        text: 'The kings and nations of Germany and Scythia, from the Volga perhaps to the Danube, obeyed the warlike summons of Attila.',
      },
      {
        ref: 'SSTR 29.1',
        names: 'Germany',
        text: 'That title was again transferred from the king of France to the 30 emperor of Germany.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Germany',
        text: 'haughty Rhodogast, or Radagaisus, marched from the northern extremities of Germany almost to the gates of Rome, and left the remains of his army',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 139.1',
        names: 'Germany',
        text: '“While the peace of Germany was secured by the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious',
      },
      {
        ref: 'PREX2 141.1',
        names: 'Germany',
        text: '“A furious tempest was excited among the nations of Germany; from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 149.2',
        names: 'Germany',
        text: 'The kings and nations of Germany and Scythia, from the Volga perhaps to the Danube, obeyed the warlike summons of Attila.',
      },
      {
        ref: 'PREX2 160.2',
        names: 'Germany',
        text: 'That title was again transferred from the king of France to the emperor of Germany.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 228.3',
        names: 'Germany',
        text: 'The cohorts of Germany were summoned to the field of battle.—Orders were issued “to the most remote troops of the west to advance by',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Germany',
        text: 'Goths, a FURIOUS TEMPEST was excited among the nations of Germany, who yielded to the irresistible impulse, that appears to have been gradually communicated',
      },
      {
        ref: 'SOT1 231.8',
        names: 'Germany',
        text: 'While the peace of Germany was secured by the attach-',
      },
      {
        ref: 'SOT1 232.2',
        names: 'German',
        text: 'Rheims, Tournay, Arras, Amiens, experienced the cruel oppression of the German yoke; and the consuming flames of war spread from the banks of the',
      },
      {
        ref: 'SOT1 232.3',
        names: 'Germans',
        text: 'was broken, in regions which neither Goths, nor Vandals, nor Germans reached.',
      },
      {
        ref: 'SOT1 235.3',
        names: 'Germany',
        text: 'A FURIOUS TEMPEST was excited among the nations of Germany; from the NORTHERN EXTREMITY of which the barbarians marched almost to the gates of Rome.',
      },
      {
        ref: 'SOT1 269.2',
        names: 'Germany',
        text: 'transferred from the king of France to the emperor of Germany.',
      },
      {
        ref: 'SOT1 320.2',
        names: 'Germany',
        text: 'report of his danger, the bravest knights of France and Germany were eager to march under his standard and that of the cross.',
      },
      {
        ref: 'SOT1 328.3',
        names: 'Germany',
        text: 'of ground not more extensive than the lesser principalities of Germany or Italy, if the remains of Constantinople had not still represented the wealth',
      },
      {
        ref: 'SOT1 354.3',
        names: 'Germany',
        text: 'Italy, though threatened by Bajazet, yet escaped ; and the emperor of Germany was not always ignorant that Vienna and Europe were saved by the instrumentality of the Poles.',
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
        ref: 'DAR 136.3',
        names: 'Pope Nicholas',
        text: 'Said Pope Nicholas to Emperor Michael, “The pope, who is called God by Constantine, can never be bound or released by man; for God cannot be judged by man.”',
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
        ref: 'DAR 57.1',
        names: 'England',
        text: 'this empire took in the whole south of Europe, France, England, the greater part of the Netherlands, Switzerland, and the south of Germany, Hungary',
      },
      {
        ref: 'DAR 63.1',
        names: 'England',
        text: 'The connection between these and some of the modern nations of Europe, is still traceable in the names, as England, Burgundy, Lombardy, France, etc.',
      },
      {
        ref: 'DAR 130.3',
        names: 'Britain',
        text: 'A pagan people took possession of Britain; Arian kings seized the greater part of the remaining 131 West; while the Lombards, long attached to',
        shares: ['anglo-saxons'],
      },
      {
        ref: 'DAR 256.2',
        names: 'Britain',
        text: '2, p. 124), who claims to be exact in the chronology of events, states that he was elected monarch of Britain in 508.',
      },
      {
        ref: 'DAR 259.3',
        names: 'England',
        text: 'A work on the Apocalypse, by Rev. George Croly, of England, published in 1827, presents a detailed account of the events by which the',
        cites: 'Croly',
      },
      {
        ref: 'DAR 264.2',
        names: 'England',
        text: 'Especially was this the case in England.',
      },
      {
        ref: 'DAR 266.2',
        names: 'England',
        text: 'infidels, there have been, and still continue to be, in England, Germany, Spain, and elsewhere; but France stands apart in the world’s history as',
      },
      {
        ref: 'DAR 274.3',
        names: 'English',
        text: 'The beginning of the year 1798 found France indulging in immense projects against the English.',
      },
      {
        ref: 'DAR 274.4',
        names: 'England',
        text: 'Egypt was the vulnerable point through which to strike at England by intercepting her Eastern trade.',
      },
      {
        ref: 'DAR 275.2',
        names: 'English',
        text: 'only channel of communication with France, was destroyed by the English under Nelson at Aboukir; and on September 2 of this same year, 1798',
      },
      {
        ref: 'DAR 276.1',
        names: 'English',
        text: 'the same time appeared before St. Jean d’Acre with two English ships, reinforced the Turkish garrison of that place, and captured the apparatus for',
      },
      {
        ref: 'DAR 279.3',
        names: 'English',
        text: 'Meantime, the English government, as the ally of the Turks, had resolved to wrest Egypt from the French.',
      },
      {
        ref: 'DAR 281.2',
        names: 'England',
        text: 'England and France, it is true, soon came to the help of Turkey; but she went forth in the manner described, and as is',
      },
      {
        ref: 'DAR 282.2',
        names: 'England',
        text: 'And what are the facts? — In the war against France in 1798-1801, England and Russia assisted the sultan.',
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 284.1',
        names: 'England',
        text: 'England, a third, in an embarrassed condition financially could not think of entering into any contest in behalf of Turkey without the alliance of France.',
      },
      {
        ref: 'DAR 285.2',
        names: 'England',
        text: 'Once there, we can do without the gold of England.”',
      },
      {
        ref: 'DAR 287.3',
        names: 'England',
        text: 'England originated the idea of the congress, simply because it afforded her an opportunity of abandoning, without actual dishonor, a position she had assumed',
      },
      {
        ref: 'DAR 289.1',
        names: 'England',
        text: 'Europe has a vital interest in the matter, and particularly England, even if the conditions were not in themselves calculated to drive English creditors',
      },
      {
        ref: 'DAR 289.3',
        names: 'Great Britain',
        text: 'Russia and Great Britain proposed to make Greece a tributary state, retaining the sovereignty of the Porte.',
      },
      {
        ref: 'DAR 291.4',
        names: 'England',
        text: 'cold and hunger; and they stretch out despairing hands to England and America to save them from total destruction.',
      },
      {
        ref: 'DAR 457.5',
        names: 'Britain',
        text: 'Constantine the Second held Britain, Gaul, and Spain.',
      },
      {
        ref: 'DAR 485.3',
        names: 'England',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria, and Prussia interposed, and determined on a settlement of the difficulty; for it',
      },
      {
        ref: 'DAR 503.2',
        names: 'British',
        text: 'Shortly after, the British Bible Society was organized (1804); then followed the American Bible Society (1817); and these, with their almost innumerable auxiliaries, are scattering the Bible everywhere.',
        dated: {
          words: '1804',
          year: {
            year: 1804,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 503.3',
        names: 'England',
        text: 'One vessel carried out from England fifty-nine tons of Bibles for the emancipated slaves in the West Indies.',
      },
      {
        ref: 'DAR 518.2',
        names: 'England',
        text: 'there was enough Protestant soil found in Switzerland, Germany, Holland, England, Norway, and Sweden, to swallow 519 up the flood of papal fury, and',
      },
      {
        ref: 'DAR 529.1',
        names: 'English',
        text: 'Governor Pownal, an English statesman, in 1780, while our Revolution was in progress, predicted that this country would become independent, and that a civilizing',
      },
      {
        ref: 'DAR 529.3',
        names: 'England',
        text: 'De Tocqueville, a French writer, speaking of the separation of the United States from England, says: —',
      },
      {
        ref: 'DAR 531.4',
        names: 'England',
        text: 'England was not, nor was France, nor Russia, nor any European power.',
      },
      {
        ref: 'DAR 535.2',
        names: 'English',
        text: 'The growth of English America may be likened to a series of lyrics sung by separate singers, which, coalescing, at last make a vigorous',
      },
      {
        ref: 'DAR 536.4',
        names: 'English',
        text: 'Another permanent English settlement was made at Jamestown, Va., in 1607.',
      },
      {
        ref: 'DAR 555.1',
        names: 'English',
        text: 'Divers English Puritans oppose, against this point, that the observation of the first day is proved out of Scripture, where it is said, the first day of the week.',
      },
      {
        ref: 'DAR 570.2',
        names: 'England',
        text: 'The Christian Statesman of July 22, 1880, gave information from England to the effect that a “Working-man’s Lord’s-day Rest Association” had been formed there',
      },
      {
        ref: 'DAR 577.1',
        names: 'English',
        text: 'This has been repeated in London, where the office of a Seventh-day Adventist paper, The Present Truth, has been closed by the English authorities, on the same grounds.',
      },
      {
        ref: 'DAR 594.2',
        names: 'Great Britain',
        text: '“It is not merely in Great Britain that the expectation of the near return of the Redeemer is entertained, and the voice of warning',
      },
      {
        ref: 'DAR 595.2',
        names: 'English',
        text: 'English and American publications on this doctrine have been sent to Holland, Germany, India, Ireland, Constantinople, Rome, and to nearly every missionary station on the globe.',
      },
      {
        ref: 'DAR 595.3',
        names: 'Great Britain',
        text: 'a large proportion of the missionaries who have gone from Great Britain to make known the gospel to the heathen, and who are now',
        cites: 'Scott',
      },
      {
        ref: 'DAR 603.4',
        names: 'England',
        text: 'Sweden, Norway, and a part of the smaller German states; England has Episcopacy for her state religion; and other countries have their established religions',
      },
      {
        ref: 'DAR 605.1',
        names: 'England',
        text: 'Witness the long-continued oppression of dissenters by the Church of England.',
      },
      {
        ref: 'DAR 606.1',
        names: 'England',
        text: 'A custom common in the Church of England would seem to come under this head.',
      },
      {
        ref: 'DAR 625.2',
        names: 'England',
        text: 'The Present Truth, published in London, England, and the Bible Echo, and the Southern Sentinel, in Melbourne, Australia, are devoted to the advocacy of the same views.',
      },
      {
        ref: 'DAR 732.1',
        names: 'England',
        text: 'Professor J. Cairus, D. D., of Berwick, England, draws the following picture of the present generation: “The advance, so rapid and wonderful, of science',
      },
      {
        ref: 'DAR 738.4',
        names: 'English',
        text: '1324, styled the “Morning Star of the Reformation,” was an English divine, whose piety and talents procured him one of the highest ecclesiastical positions',
      },
      {
        ref: 'DAR 739.1',
        names: 'English',
        text: 'William Tyndale, an eminent English divine, was born about 1484.',
        dated: {
          words: '1484',
          year: {
            year: 1484,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 739.3',
        names: 'England',
        text: 'Hugh Latimer, born about 1490, one of the chief promoters of the Reformation in England, was educated at Cambridge, receiving the degree -of master of arts.',
      },
      {
        ref: 'DAR 740.2',
        names: 'English',
        text: 'Nicholas Ridley, a learned English bishop and martyr, educated at Pembroke College, Cambridge, was born about 1500.',
      },
      {
        ref: 'DAR 740.3',
        names: 'England',
        text: 'On his return to England, he found that plots were again being laid against his life, and escaped to Ireland, thence to France, and',
      },
      {
        ref: 'DAR 740.4',
        names: 'English',
        text: 'Cambridge, receiving holy orders, and was afterward chaplain to the English factory at Antwerp, where he became acquainted with Tyndale and Coverdale, and by',
      },
      {
        ref: 'DAR 741.4',
        names: 'England',
        text: 'moderation became famous throughout all Europe, and the kings of England and France invited him to their kingdoms; but he preferred to remain at',
      },
      {
        ref: 'DAR 742.3',
        names: 'England',
        text: 'After his liberation, he went to England, and was made chaplain to Edward VI, having refused a bishopric.',
      },
      {
        ref: 'DAR 742.4',
        names: 'English',
        text: 'John Bunyan, the most popular religious writer in the English language, was born in 1628.',
        dated: {
          words: '1628',
          year: {
            year: 1628,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 743.1',
        names: 'England',
        text: 'He finally returned to England to engage in missionary labors, but his design was not to withdraw from the established Church of England, but',
      },
      {
        ref: 'DAR 743.2',
        names: 'English',
        text: 'George Whitefield, an English clergyman, born in 1714, was educated at Oxford, where he received the degree of B. A., and where he became',
      },
      {
        ref: 'DAR 743.3',
        names: 'England',
        text: 'Peace being proclaimed, he went to England as a tutor.',
      },
      {
        ref: 'SDP 81.1',
        names: 'England',
        text: 'The history of England, the continental countries, and the United States today repeat the same story.',
      },
      {
        ref: 'SDP 128.1',
        names: 'English',
        text: 'Messiah, in the Hebrew, and Christ, in the Greek, are the same as “anointed” in English.',
      },
      {
        ref: 'SDP 239.1',
        names: 'English',
        text: 'Wycliffe, called “the Morning Star of the Reformation,” in the fourteenth century, translated the Bible into English.',
      },
      {
        ref: 'SDP 244.1',
        names: 'English',
        text: 'Near the Nile, however, Bonaparte was met and defeated by Lord Nelson, the greatest of English naval officers.',
      },
      {
        ref: 'SDP 247.2',
        names: 'England',
        text: 'for the Turk to take his departure from Europe, and England took the part of Egypt against the arms of Napoleon.',
      },
      {
        ref: 'SDP 247.3',
        names: 'England',
        text: 'trembled for Turkey, and, lest the crisis should be precipitated, England and France came to the rescue, and Russia was bidden to stand back.',
      },
      {
        ref: 'SSP 8.1',
        names: 'British',
        text: 'We speak of the British lion, the Russian bear, the American eagle; and every intelligent person understands what is meant, because nations themselves have',
      },
      {
        ref: 'SSP 70.1',
        names: 'English',
        text: 'The darkness was first broken when Wycliffe, “the morning star of the Reformation,” translated the Bible into the English language.',
      },
      {
        ref: 'SSP 72.1',
        names: 'England',
        text: 'Since the days of Wycliffe, there had been in England followers of God, walking in all the light which they had received.',
      },
      {
        ref: 'SSP 78.1',
        names: 'England',
        text: 'In England the same message was given by Edward Irving, a minister of the Church of England.',
      },
      {
        ref: 'SSP 129.1',
        names: 'British',
        text: 'grains, was an omen of the increasing liberality of the British government.',
      },
      {
        ref: 'SSP 131.1',
        names: 'England',
        text: 'The king, Louis Phillippe, abdicated, and escaped to England.',
      },
      {
        ref: 'SSP 162.1',
        names: 'British',
        text: 'The north of Asia had sent forth its hordes of barbarians, who passed like waves of the sea over the entire continent of Europe, even to the British Isles.',
      },
      {
        ref: 'SSP 177.1',
        names: 'England',
        text: 'At this juncture, England, Austria, Prussia and Russia, combined in the demand that the pasha should confine himself to Syria and Egypt.',
      },
      {
        ref: 'SSP 185.1',
        names: 'England',
        text: 'In America the movement was led by William Miller, in England, by Edward Irving; in Asia, by Joseph Wolff, a Christian Jew; in Sweden',
      },
      {
        ref: 'SSP 197.2',
        names: 'England',
        text: 'of God in the hands of the common people of England, until the full dawn of the Reformation, the restraint which had long been',
      },
      {
        ref: 'SSP 222.1',
        names: 'English',
        text: 'William of Orange in the Netherlands, and some of the English rulers; and the help which the earth gave, was seen especially in the',
      },
      {
        ref: 'SSP 235.1',
        names: 'England',
        text: 'When Germany refused full liberty, and clung to some forms of papal tyranny, Protestantism passed on to England.',
      },
      {
        ref: 'SSP 236.1',
        names: 'England',
        text: 'On the bleak New England shores, principles of Protestantism and republicanism struggled for existence.',
      },
      {
        ref: 'SSP 254.1',
        names: 'England',
        text: 'Miller, in America, Edward Irving, in England, Joseph Wolff, in Asia, with hundreds of colaborers, heralded to the world the glad news of the Saviour’s return.',
      },
      {
        ref: 'SSP 305.2',
        names: 'England',
        text: 'For years England, as a government, paid to Rome a tribute of a thousand marks.',
      },
      {
        ref: 'SSP 306.1',
        names: 'England',
        text: 'England had not lost the spirit when she taxed her colonies, and impressed their seamen.',
      },
      {
        ref: 'SSTR 60.2',
        names: 'England',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'SSTR 61.2',
        names: 'England',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty, for it',
      },
      {
        ref: 'PREX2 192.1',
        names: 'England',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'PREX2 193.2',
        names: 'England',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty; for it',
      },
      {
        ref: 'PSC 167.1',
        names: 'England',
        text: 'in the same year the Bible Society was formed in England, which has been instrumental, with the co-operation of other societies, in translating the',
      },
      {
        ref: 'APEC 118.3',
        names: 'England',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'APEC 121.3',
        names: 'England',
        text: 'The conference was composed of England, Russia, Austria, and Prussia, together with the Sultan’s ambassador.',
      },
      {
        ref: 'SOT1 294.4',
        names: 'English',
        text: 'The merit of the Barb, the Spanish and the English breed, is derived from a mixture of the Arabian blood; the Bedouins preserve with',
      },
      {
        ref: 'SOT1 341.5',
        names: 'English',
        text: 'The English word myriad may be said to be adopted, rather than derived from the Greek.',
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
        ref: 'DAR 67.2',
        names: 'Canute',
        text: 'From the time of Canute to the present age, it has been the policy of reigning monarchs, the beaten path which they have trodden',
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
        ref: 'DAR 67.1',
        names: 'mingle themselves with the seed of men',
        text: 'so the prophecy foreshadows this when it says, ‘They shall mingle themselves with the seed of men;’ i. e., marriages shall be formed, in',
      },
      {
        ref: 'SDP 194.1',
        names: 'intermarriage',
        text: 'Worldly policy of intermarriage was followed, and as Spurrell renders verse 6, “After some years they [the kings of the north and the south]',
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
        ref: 'DAR 480.3',
        names: 'sultanies',
        text: 'The Four Angels. — These were the four principal sultanies of which the Ottoman empire was composed, located in the country watered by the great river Euphrates.',
      },
      {
        ref: 'DAR 481.1',
        names: 'four angels',
        text: 'The four angels were loosed for an hour, a day, a month, and a year, to slay the third part of men.',
      },
      {
        ref: 'DAR 481.2',
        names: 'four angels',
        text: 'But although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'SSP 172.2',
        names: 'four angels',
        text: 'before which Christ offers the prayers of saints,-saying, “Loose the four angels which are bound in the great river Euphrates.”',
      },
      {
        ref: 'SSTR 50.3',
        names: 'four angels',
        text: 'Verse 14: “Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.”',
      },
      {
        ref: 'SSTR 50.4',
        names: 'four angels',
        text: 'Verse 15: “And the four angels were loosed, which were prepared for an hour, a day, a month, and a year, for to slay the third part of men.”',
      },
      {
        ref: 'SSTR 50.5',
        names: 'four angels',
        text: '“The four angels,” are the four principal sultanies of which the Ottoman empire is composed, located in the country of the Euphrates.',
      },
      {
        ref: 'SSTR 51.3',
        names: 'four angels',
        text: 'The four angels were loosed for an hour, a day, a month, and a year, to slay the third part of men.',
      },
      {
        ref: 'SSTR 51.4',
        names: 'four angels',
        text: 'But, although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'PREX2 181.4',
        names: 'four angels',
        text: 'Verse 14: “Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.”',
      },
      {
        ref: 'PREX2 181.5',
        names: 'four angels',
        text: 'Verse 15: “And the four angels were loosed, which were prepared for an hour, a day, a month, and a year, for to slay the third part of men.”',
      },
      {
        ref: 'PREX2 182.1',
        names: 'four angels',
        text: '“The four angels,” are the four principal sultanies of which the Ottoman empire is composed, located in the country of the Euphrates.',
      },
      {
        ref: 'PREX2 183.1',
        names: 'four angels',
        text: 'The four angels were loosed for an hour, a day, a month, and a year, to slay the third part of men.',
      },
      {
        ref: 'PREX2 183.2',
        names: 'four angels',
        text: 'But, although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'MWV2 115.4',
        names: 'Euphrates',
        text: 'in Bithynia, on or near the head waters of the Euphrates, as a scourge against this Papal abomination, now became a check to the',
      },
      {
        ref: 'MWV2 120.2',
        names: 'four angels',
        text: 'to the sixth angel which had the trumpet, loose the four angels which are bound in the great river Euphrates.”',
      },
      {
        ref: 'MWV2 121.1',
        names: 'four angels',
        text: '15th verse, “And the four angels were loosed, which were prepared for an hour, and a day, and a month, and a year, to slay the third part of men.”',
      },
      {
        ref: 'PSC 155.1',
        names: 'four angels',
        text: 'said to the sixth angel which had the trumpet—“Loose the four angels which are bound in the great river Euphrates.”',
      },
      {
        ref: 'PSC 157.1',
        names: 'Euphrates',
        text: 'The sixth woe yet continues, and will till the great river Euphrates is dried up, and the seventh trumpet sounds.',
      },
      {
        ref: 'PSC 158.2',
        names: 'Euphrates',
        text: 'This scene is to take place immediately after the end of the three hundred and ninety-one years and fifteen days, or the drying up of the great river Euphrates.',
      },
      {
        ref: 'APEC 115.2',
        names: 'four angels',
        text: 'to the sixth angel which had the trumpet, Loose the four angels which are bound 116 in the great river Euphrates.',
      },
      {
        ref: 'APEC 116.1',
        names: 'four angels',
        text: '“Loose the four angels which are bound in the great river Euphrates.',
      },
      {
        ref: 'APEC 116.2',
        names: 'four angels',
        text: '“The four angels” are the four principal nations of which the Ottoman empire is composed, located in the neighborhood of the Euphrates.',
      },
      {
        ref: 'APEC 116.4',
        names: 'four angels',
        text: 'The first period was fulfilled, and the four angels were loosed.',
      },
      {
        ref: 'HST August 1,  1840, page 70.7',
        names: 'four angels',
        text: 'to the sixth angel which had the trumpet, loose the four angels which are bound in the great River Euphrates.',
      },
      {
        ref: 'SOT1 270.2',
        names: 'four angels',
        text: 'as announced by the four trumpets that were sounded by four angels, its final doom is written, in characters that cannot be mistaken, and',
      },
      {
        ref: 'SOT1 302.5',
        names: 'four angels',
        text: 'to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.',
      },
      {
        ref: 'SOT1 311.2',
        names: 'Seljuk',
        text: 'dynasty, the ELDEST and principal branch of the house of Seljuk.',
      },
      {
        ref: 'SOT1 311.3',
        names: 'sultanies',
        text: 'Thus was the Turkish empire divided into the four sultanies of Persia, Kerman, Syria, and Roum.',
      },
      {
        ref: 'SOT1 311.4',
        names: 'Seljuk',
        text: 'A prince of the sop of Seljuk, had fallen in a battle against Alp Arsan, and the humane victor had dropt a tear over his grave.',
      },
      {
        ref: 'SOT1 312.2',
        names: 'Euphrates',
        text: 'Accompanied by his four brothers, he passed the Euphrates: the Turkish camp was soon seated in the neighbourhood of Hutaieh, in Phrygia: and his',
      },
      {
        ref: 'SOT1 312.3',
        names: 'Damascus',
        text: 'Damascus was reduced by famine and the sword.',
      },
      {
        ref: 'SOT1 313.4',
        names: 'sultanies',
        text: 'On the sub. division of their empire into four sultanies, their victorious career was not long unchallenged, but speedily retarded and restrained.',
      },
      {
        ref: 'SOT1 314.2',
        names: 'Euphrates',
        text: 'of their conquests, on the banks and borders of the Euphrates, became the disputed seat of their dominion, and was partly reft from them',
      },
      {
        ref: 'SOT1 314.3',
        names: 'Euphrates',
        text: 'a large portion of Europe.†—They spread beyond the Tigris and Euphrates, pillaged Aleppo and Damascus, and threatened to join the Franks in the deliverance',
      },
      {
        ref: 'SOT1 315.2',
        names: 'Iconium',
        text: 'Russia, the kings of Georgia and Armenia, the sultans of Iconium, and the emirs of Persia, were decided by the frown or smile of',
      },
      {
        ref: 'SOT1 316.2',
        names: 'sultanies',
        text: 'Kolagou Khan, could do any more than bind the Turkish sultanies for a season, who, in despite of all their power, when such restraining',
      },
      {
        ref: 'SOT1 316.3',
        names: 'sultanies',
        text: 'Of the LOOSING of the four sultanies, Gibbon speaks as freely as of the first investiture of the Turkish Sultan in his high office over the Moslem world.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 316.4',
        names: 'Seljukian',
        text: 'The fragments of the Seljukian monarchy were disputed by',
        shares: ['seljuk-sultans'],
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 317.2',
        names: 'sultanies',
        text: 'And having seen how the FOUR sultanies were formed and were BOUND ; their being LOOSED is the fact to which we have now',
      },
      {
        ref: 'SOT1 319.3',
        names: 'Euphrates',
        text: 'In the fourteen years of his reign, he incessantly moved at the head of his armies, from Boursa to Adrianople, from the Danube to the Euphrates; and though',
      },
      {
        ref: 'SOT1 319.4',
        names: 'Iconium',
        text: 'of Aidin and Sarukham ; and after the conquest of Iconium, THE ANCIENT KINGDOM OF THE SELJUKIANS AGAIN REVIVED IN THE OTTOMAN DYNASTY.',
      },
      {
        ref: 'SOT1 320.3',
        names: 'sultanies',
        text: 'The Seljukian kingdom was revived; the four sultanies into which it was divided were loosed; and conqueror after conqueror appeared, to maintain, with the',
      },
      {
        ref: 'SOT1 320.4',
        names: 'four angels',
        text: 'The four angels, thus numbered, identified with a special region, bound and loosed again, were also PREPARED for a measured and allotted time.',
      },
      {
        ref: 'SOT1 320.5',
        names: 'four angels',
        text: 'And the four angels were loosed which were prepared for an hour, and a day, and a month, and a year, for to slay the third part of men.',
      },
      {
        ref: 'SOT1 322.3',
        names: 'four angels',
        text: 'reader’s observation, if it be not indeed obvious, that the four angels were PREPARED for an hour, and a day, and a month, and',
      },
      {
        ref: 'SOT1 323.3',
        names: 'four angels',
        text: 'The command also was given to loose the four angels which are prepared,’ words which directly imply that the time of preparation had begun before the time of loosing.',
      },
      {
        ref: 'SOT1 327.2',
        names: 'sultanies',
        text: 'Even on the subdivision of his mighty empire into four sultanies, we behold how the valiant Soliman pursued his conquests, from the Euphrates to',
      },
      {
        ref: 'SOT1 328.2',
        names: 'Seljukian',
        text: 'race of Othman arose, to retrace the steps of the Seljukian monarchs, but not to stop till they should reach the goal.',
      },
      {
        ref: 'SOT1 330.4',
        names: 'Seljuk',
        text: 'his empire ; and whether he was a descendant of Seljuk or of Othman, he never lost sight of the great aim of his',
        shares: ['seljuk-sultans'],
      },
      {
        ref: 'SOT1 341.4',
        names: 'sultanies',
        text: 'The work was that day executed for which the four Turkish sultanies, that were bound in the Euphrates and again loosed, had been so long prepared.',
      },
      {
        ref: 'SOT1 341.5',
        names: 'Tauris',
        text: 'TURKISH HORSE overspread a frontier of six hundred miles from Tauris to Arzeroum, and the blood of one hundred and thirty thousand Christians was',
      },
      {
        ref: 'SOT1 342.2',
        names: 'Seljukian',
        text: 'And, after the division of the Seljukian empire into four sultanies, the hordes of Turkmans overspread the plain of western Asia.',
      },
      {
        ref: 'SOT1 351.4',
        names: 'four angels',
        text: 'The four angels were loosed, which were prepared for an hour and a day, and a month and a year, for to slay the third part of men.',
      },
      {
        ref: 'SOT1 353.5',
        names: 'Turkmans',
        text: 'The Turkmans were not ashamed or afraid to measure their courage and numbers with the proudest sovereigns of Asia.',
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
        ref: 'DAR 481.6',
        names: 'first invasion of the Roman territories by the Turks',
        text: 'Gibbon thus describes the first invasion of the Roman territories by the Turks: “The myriads of Turkish horse overspread a frontier of six hundred',
        shares: ['rome'],
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 52.3',
        names: 'first invasion of the Roman territories by the Turks',
        text: 'Gibbon describes the first invasion of the Roman territories by the Turks, thus: “The myriads of Turkish horse overspread a frontier of six hundred',
        shares: ['rome'],
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 183.5',
        names: 'first invasion of the Roman territories by the Turks',
        text: 'Gibbon describes the first invasion of the Roman territories by the Turks, thus:—“The myriads of Turkish horse overspread a frontier of six hundred miles',
        shares: ['rome'],
        cites: 'Gibbon',
      },
      {
        ref: 'PSC 155.1',
        names: 'Seljukan Turks',
        text: 'They refer to the four nations of the Seljukan Turks of which the Ottoman empire was composed, 156 located near the river Euphrates, at Aleppo, Iconium, Damascus and Bagdat.',
      },
      {
        ref: 'SOT1 304.2',
        names: 'Turks',
        text: 'of the Turks, under the names of the king of the south, and the king of the north, are described with all the accuracy of actual history.',
      },
      {
        ref: 'SOT1 304.3',
        names: 'Turks',
        text: 'in another the empires of the Saracens and of the Turks, John in the Apocalypse represents them anew.',
      },
      {
        ref: 'SOT1 305.2',
        names: 'Turks',
        text: 'And at the time of the end, the Saracens, and afterwards the Turks, came against an apostate and idolatrous church, headed by the pope, who magnified himself above all.',
      },
      {
        ref: 'SOT1 305.3',
        names: 'Turks',
        text: 'as representing the empires of the Saracens and of the Turks.',
      },
      {
        ref: 'SOT1 306.3',
        names: 'Turks',
        text: 'necessary to trace the connexion between the Saracens and the Turks, not only as espousing the same cause, and accomplishing the same ends, but',
      },
      {
        ref: 'SOT1 306.4',
        names: 'Gaznevides',
        text: 'elected a king or sultan, on the defeat of the Gaznevides and the subjection of Persia, and how they afterwards came like a whirlwind',
      },
      {
        ref: 'SOT1 307.3',
        names: 'Togrul',
        text: 'fast, and in every city a mosch was completed, before Togrul presumed to lay the foundations of a palace.',
      },
      {
        ref: 'SOT1 307.4',
        names: 'Mahmud the Gaznevide',
        text: 'Mahmud the Gaznevide had declared himself in favour of Abas; and had treaded with indignity the robe of honour which was presented by the Fatimite ambassador.',
      },
      {
        ref: 'SOT1 308.2',
        names: 'Togrul',
        text: 'the most obstinate rebels were laid at the feet of Togrul; and he inflicted a lesson of obedience on the people of Mosul and',
      },
      {
        ref: 'SOT1 309.2',
        names: 'Togrul',
        text: 'The royal nuptials were followed by the death of Togrul himself (A. D. 1063.)',
        dated: {
          words: 'A. D. 1063',
          year: {
            year: 1063,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 309.3',
        names: 'Alp Arsan',
        text: 'In August 1071, in another fatal day, in which Alp Arsan flew to the scene of action, the Asiatic provinces of Rome were irretrievably',
      },
      {
        ref: 'SOT1 309.4',
        names: 'Alp Arsan',
        text: '- During the life of Alp Arsan, his eldest son (Malek Shah,) had been acknowledged as the future Sultan of the',
      },
      {
        ref: 'SOT1 310.2',
        names: 'Malek Shah',
        text: 'their scimitars, and assembled their followers; and the triple victory—of Malek Shah established his own reputation and the right of primogeniture.',
      },
      {
        ref: 'SOT1 310.3',
        names: 'Turkish',
        text: 'So sudden was the rise, and so vast the extent of the Turkish empire.',
      },
      {
        ref: 'SOT1 311.2',
        names: 'Malek Shah',
        text: '“ The greatness and unity of the Turkish empire expired in the person of Malek Shah.',
      },
      {
        ref: 'SOT1 311.3',
        names: 'Turkish',
        text: 'Thus was the Turkish empire divided into the four sultanies of Persia, Kerman, Syria, and Roum.',
      },
      {
        ref: 'SOT1 311.4',
        names: 'Alp Arsan',
        text: 'A prince of the sop of Seljuk, had fallen in a battle against Alp Arsan, and the humane victor had dropt a tear over his grave.',
      },
      {
        ref: 'SOT1 312.2',
        names: 'Alp Arsan',
        text: 'revenge, unsheathed their scimitars against the son of Alp Arsan.',
      },
      {
        ref: 'SOT1 312.3',
        names: 'Turks',
        text: 'The Hellespont alone staid the progress of the Turks.',
      },
      {
        ref: 'SOT1 312.5',
        names: 'Turkish',
        text: 'The victors themselves were speedily encompassed and besieged by the innumerable forces of Kerboga, prince of Mosul, who, with twenty-eight Turkish emirs, advanced to the deliverance of Antioch.',
      },
      {
        ref: 'SOT1 313.2',
        names: 'Sultan',
        text: 'tians spent on the verge of destruction; and the proud lieutenant of the Caliph and the Sultan left them only the choice of servitude or death.',
      },
      {
        ref: 'SOT1 313.3',
        names: 'Malek Shaw',
        text: 'But at the time of the crusade, the inheritance of Malek Shaw was disputed by his sons; their private ambition was insensible of the',
      },
      {
        ref: 'SOT1 313.4',
        names: 'Turks',
        text: 'No sooner had the Turks entered the Holy Land and taken possession of Jerusalem, than Europe was in motion and in arms; and nations',
      },
      {
        ref: 'SOT1 314.2',
        names: 'Turks',
        text: 'From these countries, formerly overflowed by them, the Turks were repelled.',
      },
      {
        ref: 'SOT1 314.3',
        names: 'Seljukian',
        text: 'at Constantinople, and his feeble successors, the last of the Seljukian dynasty, were finally extirpated by the Khans of Persia.‡—Fifteen hundred thousand Moguls and',
      },
      {
        ref: 'SOT1 315.3',
        names: 'Turks',
        text: 'The Turks, for a long period, were thus restrained and bound.',
      },
      {
        ref: 'SOT1 315.4',
        names: 'Turks',
        text: 'incredible loss of treasure and of blood, forced back the Turks to the regions where their conquests began: and the Moguls, from the farthest',
      },
      {
        ref: 'SOT1 316.2',
        names: 'Turkish',
        text: 'known world met to eradicate the Turkish power ; though the lion-hearted Richard of England, and also the great Mogul, traversed at different periods',
      },
      {
        ref: 'SOT1 316.3',
        names: 'Sultan',
        text: 'Of the LOOSING of the four sultanies, Gibbon speaks as freely as of the first investiture of the Turkish Sultan in his high office over the Moslem world.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 316.4',
        names: 'Seljukian',
        text: 'The fragments of the Seljukian monarchy were disputed by',
        shares: ['euphrates-sultanies'],
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 320.3',
        names: 'Seljukian',
        text: 'The Seljukian kingdom was revived; the four sultanies into which it was divided were loosed; and conqueror after conqueror appeared, to maintain, with the',
      },
      {
        ref: 'SOT1 327.2',
        names: 'Malek Shah',
        text: 'Before the close of the same century; we see Malek Shah, the monarch of Asia, whose will was the law, or else to whom',
      },
      {
        ref: 'SOT1 328.2',
        names: 'Seljuk',
        text: 'stantinople seemed a dream that was past, and an object that the sons of Seljuk could never realize.',
      },
      {
        ref: 'SOT1 330.4',
        names: 'Seljuk',
        text: 'his empire ; and whether he was a descendant of Seljuk or of Othman, he never lost sight of the great aim of his',
        shares: ['euphrates-sultanies'],
      },
      {
        ref: 'SOT1 332.3',
        names: '1057',
        text: 'Huns, vol. iii. p. 197,-not only is the exact year (1057) in which the sultan was installed in his high office, expressly stated, but',
        dated: {
          words: '1057',
          year: {
            year: 1057,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 333.3',
        names: '1057',
        text: 'Commencing in the year 1057, its expiry, within the period of a year, is a matter perfectly plain.',
      },
      {
        ref: 'SOT1 333.4',
        names: '1057',
        text: 'A. D. 1057 396',
        dated: {
          words: 'A. D. 1057',
          year: {
            year: 1057,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 333.7',
        names: 'Togrul Beg',
        text: 'and d’Herbelot, states that the date of the entrance of Togrul Beg into Bagdad, and of his installation by the sultan, was the 25th',
      },
      {
        ref: 'SOT1 333.8',
        names: '1057',
        text: 'that month, A. H. 448 (or the 3d of February 1057) comprehends the period of four hundred and thirty-four years, and two hundred and',
        dated: {
          words: '1057',
          year: {
            year: 1057,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 342.2',
        names: 'Alp Arsan',
        text: 'Two hundred thousand soldiers marched under the banner of Alp Arsan.',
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
        ref: 'DAR 137.1',
        names: 'crusades',
        text: 'Wars, crusades, massacres, inquisitions, and persecutions of all kinds, — these were their weapons of extinction.',
      },
      {
        ref: 'DAR 284.3',
        names: 'Crusades',
        text: 'that, with a feeling akin to that which inspired the Crusades, she is actuated by an intense desire to drive the Crescent from the',
      },
      {
        ref: 'SSP 171.2',
        names: 'Crusades',
        text: 'The Crusades had',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 305.2',
        names: 'Crusades',
        text: 'During the time of the Crusades, nations arose as a whole people, at',
      },
      {
        ref: 'SOT1 312.4',
        names: 'crusaders',
        text: 'fallen by the sword.”‡ And Antioch was taken by the crusaders.',
      },
      {
        ref: 'SOT1 312.5',
        names: 'Kerboga',
        text: 'The victors themselves were speedily encompassed and besieged by the innumerable forces of Kerboga, prince of Mosul, who, with twenty-eight Turkish emirs, advanced to the deliverance of Antioch.',
      },
      {
        ref: 'SOT1 313.3',
        names: 'crusade',
        text: 'But at the time of the crusade, the inheritance of Malek Shaw was disputed by his sons; their private ambition was insensible of the',
      },
      {
        ref: 'SOT1 313.4',
        names: 'Crusade',
        text: 'Crusade followed after crusade.',
      },
      {
        ref: 'SOT1 314.2',
        names: 'Crusaders',
        text: 'The Crusaders from the west, and the Fatimites on the south, won back the countries which the Turks had conquered, and the original region',
      },
      {
        ref: 'SOT1 314.3',
        names: 'deliverance of Jerusalem',
        text: 'and Damascus, and threatened to join the Franks in the deliverance of Jerusalem.',
      },
      {
        ref: 'SOT1 315.3',
        names: 'crusaders',
        text: 'of the thirteenth century, sent forth its swarms of armed crusaders; and innumerable calamities followed in their train, no less disastrous eventually to the',
      },
      {
        ref: 'SOT1 315.4',
        names: 'Crusaders',
        text: 'The Crusaders, from the farthest west, with incredible loss of treasure and of blood, forced back the Turks to the regions where their conquests',
      },
      {
        ref: 'SOT1 317.2',
        names: 'Crusaders',
        text: 'Acre was stormed and taken by the Mamelukes, and the Crusaders lost their last inch of ground in Palestine. “ A mournful and solitary',
      },
      {
        ref: 'SOT1 327.2',
        names: 'Alexius',
        text: 'pursued his conquests, from the Euphrates to the Bosphorus, till Alexius, the emperor, trembled behind the walls of his capital, when he saw before',
      },
      {
        ref: 'SOT1 338.3',
        names: 'crusade',
        text: 'Europe could not, or did not, afford one crusade for the preservation of the last capital of the Roman empire, though it had sent',
      },
      {
        ref: 'SOT1 342.2',
        names: 'crusaders',
        text: 'On the surrender of Nice to the crusaders, (A. D. 1097) the Turkish emirs obeyed the call of loyalty and of religion; the Turkmen',
        dated: {
          words: 'A. D. 1097',
          year: {
            year: 1097,
            era: 'AD',
          },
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
        ref: 'DAR 125.3',
        names: 'Waldenses',
        text: 'Witness the cruel persecutions of the Waldenses, the Albigenses, and Protestants in general, by the papal power.',
      },
      {
        ref: 'DAR 137.2',
        names: 'Waldenses',
        text: 'A million of poor Waldenses perished in France; nine hundred thousand orthodox Christians were slain in less than thirty years after the institution of the order of the Jesuits.',
      },
      {
        ref: 'DAR 137.3',
        names: 'Waldenses',
        text: 'The Inquisition, the persecutions of the Waldenses, the ravages of the Duke of Alva, the fires of Smithfield, the tortures at Goa, — indeed',
      },
      {
        ref: 'DAR 263.1',
        names: 'Waldenses',
        text: 'Prominent among these stand the Waldenses, Albigenses, Huguenots, etc.',
      },
      {
        ref: 'DAR 517.1',
        names: 'Piedmont',
        text: 'caves and the hidden recesses of the valleys of the Piedmont may be taken as representative places, where the truth of the gospel was',
      },
      {
        ref: 'SDP 26.2',
        names: 'Waldenses',
        text: 'There were consecrated youth among the Waldenses who entered worldly universities, and, while gaining their education, scattered the seeds of the Reformation.',
      },
      {
        ref: 'SDP 238.1',
        names: 'Waldenses',
        text: 'The Waldenses could trace their ancestry back to the days of Paul, and from Asia Minor, where that apostle first preached, to the wild',
      },
      {
        ref: 'SSP 66.1',
        names: 'Waldenses',
        text: 'Among these were the Waldenses of Italy, and others scattered all through Europe, who retained the Word of God, and trusted in His promises.',
      },
      {
        ref: 'SSP 68.2',
        names: 'Piedmont',
        text: 'As a beacon on a hill, seen from afar, the light shone from the valleys of the Piedmont.',
      },
      {
        ref: 'SSTR 6.1',
        names: 'Piedmont',
        text: 'within the fortification of Asta, a town of Liguria or Piedmont, situate on the banks of the Tanarus.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 137.1',
        names: 'Piedmont',
        text: 'within the fortification of Asta, a town of Liguria or Piedmont, situate on the banks of the Tanarus.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 229.2',
        names: 'Piedmont',
        text: 'within the fortification of Asta, a town of Liguria or Piedmont, situate on the banks of the Tanarus.',
      },
      {
        ref: 'SOT1 291.2',
        names: 'Piedmont',
        text: 'the Rhone,”* which brought them near to the borders of Piedmont, and the valleys of the Waldenses, and when more than half the kingdom',
      },
      {
        ref: 'SOT1 359.3',
        names: 'Waldenses',
        text: 'The Waldenses, though persecuted and oppressed on all sides, and from every quarter, raised their voices even in their remote vallies and lurking places',
      },
      {
        ref: 'SOT1 360.2',
        names: 'Piedmont',
        text: 'faith, could scarcely escape the gibbet; and the vallies of Piedmont continued to be stained with the blood of the Waldenses, the purest in',
      },
    ],
    context:
      'The Waldenses took their name from Peter Waldo, a merchant of Lyon who about 1170 gave away his goods and sent out lay preachers with the Gospels in the common tongue. Condemned as heretics in 1184, they survived in the valleys of Piedmont and Dauphiné, holding to Scripture above church tradition. They joined the Reformation in 1532 and suffered massacres, notably the Piedmontese Easter of 1655. They gained civil rights in Piedmont only in 1848.',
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
    id: 'third-crusade',
    name: 'The Third Crusade',
    kind: 'battle',
    when: {
      from: {
        year: 1189,
        era: 'AD',
      },
      to: {
        year: 1192,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'SOT1 316.2',
        names: 'the lion-hearted Richard of England',
        text: 'known world met to eradicate the Turkish power ; though the lion-hearted Richard of England, and also the great Mogul, traversed at different periods',
      },
    ],
    context:
      "Saladin took Jerusalem in 1187, and the kings of France and England and the emperor Frederick Barbarossa set out to win it back. The crusade recaptured Acre and Jaffa and undid most of Saladin's conquests on the coast. Richard I of England led it in its last years, but it did not take Jerusalem.",
    references: [
      {
        title: 'Third Crusade',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Third_Crusade',
        read: '2026-12-21',
        note: 'Backs the context of The Third Crusade, 1189 AD–1192 AD.',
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
        ref: 'MWV2 115.4',
        names: 'Tartars',
        text: 'during the reign of the Saracen empire, viz., the Saracens, Tartars, Arabs, and Turks.',
      },
      {
        ref: 'MWV2 121.1',
        names: 'Tartars',
        text: 'were now under the control of the Ottoman, viz., Turks, Tartars, Arabs, and Saracens.',
      },
      {
        ref: 'SOT1 314.2',
        names: 'Zinghis Khan',
        text: 'Europe had exhausted its strength, a new conqueror of Asia, Zinghis Khan, the emperor of the Moguls, repressed anew the power of the Turks',
      },
      {
        ref: 'SOT1 314.3',
        names: 'Moguls',
        text: 'on a previous knowledge of the great eruptions of the Moguls and Tartars; whose rapid progress may be compared with the primitive convulsions of',
      },
      {
        ref: 'SOT1 315.2',
        names: 'Great Khan',
        text: 'Persia, were decided by the frown or smile of the Great Khan.',
      },
      {
        ref: 'SOT1 315.4',
        names: 'Moguls',
        text: 'Turks to the regions where their conquests began: and the Moguls, from the farthest east, took up the task of repressing them.',
      },
      {
        ref: 'SOT1 316.2',
        names: 'Mogul',
        text: 'though the lion-hearted Richard of England, and also the great Mogul, traversed at different periods the same plains for the execution of the same',
      },
      {
        ref: 'SOT1 316.4',
        names: 'Halagou',
        text: '“ Their hostility, (that of Halagou and his successors,) to the Moslems, inclined them to unite with the Greeks and Franks ; and their',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 316.6',
        names: 'Zinghis',
        text: 'the greatest and most accomplished princes of the house of Zinghis, REMOVED THIS SALUTARY CONTROL; and the decline of the Moguls gave FREE SCOPE',
      },
      {
        ref: 'SOT1 317.2',
        names: 'Moguls',
        text: 'It was not solely the decline of the Moguls that gave free scope to the Ottomans.',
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
        ref: 'DAR 125.3',
        names: 'Albigenses',
        text: 'Witness the cruel persecutions of the Waldenses, the Albigenses, and Protestants in general, by the papal power.',
      },
      {
        ref: 'DAR 137.3',
        names: 'Innocent III',
        text: 'In the year 1208 a crusade was proclaimed by Pope Innocent III against the Waldenses and Albigenses, in which a million men perished.',
      },
      {
        ref: 'DAR 263.1',
        names: 'Albigenses',
        text: 'Prominent among these stand the Waldenses, Albigenses, Huguenots, etc.',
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
        ref: 'DAR 740.2',
        names: 'friars',
        text: 'By his influence with the young king, the priories and revenues devoted to the maintenance of corrupt friars and monks were used for charitable purposes.',
      },
      {
        ref: 'SOT1 358.4',
        names: 'Benedictine',
        text: 'The rich monks, particularly those of the Benedictine and Augustine orders, perverted their revenues to the gratification of their lusts, and renouncing in their',
      },
      {
        ref: 'SOT1 358.5',
        names: 'Dominicans',
        text: 'remotest aspect of science, the mendicants, and more especially the Dominicans and the Franciscans, were chargeable with irregularities of another kind.',
      },
      {
        ref: 'SOT1 360.2',
        names: 'mendicant',
        text: 'The rights and privileges of others were encroached on by greedy mendicant monks.',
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
    id: 'papal-tribute-england',
    name: 'King John makes England a fief of the pope',
    kind: 'decree',
    when: {
      from: {
        year: 1213,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'SSP 305.2',
        names: 'tribute of a thousand marks',
        text: 'For years England, as a government, paid to Rome a tribute of a thousand marks.',
      },
    ],
    context:
      'King John of England had quarrelled with Pope Innocent III and settled with him in May 1213. He surrendered the kingdom to the papacy and received it back for a feudal service of 1,000 marks a year. Of this, 700 marks were for England and 300 for Ireland. He also promised compensation to the church for the revenue it had lost.',
    references: [
      {
        title: 'John, King of England',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John,_King_of_England',
        read: '2026-12-21',
        note: 'Backs the context of King John makes England a fief of the pope, 1213 AD.',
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
        ref: 'DAR 137.1',
        names: 'inquisitions',
        text: 'Wars, crusades, massacres, inquisitions, and persecutions of all kinds, — these were their weapons of extinction.',
      },
      {
        ref: 'DAR 137.2',
        names: 'Inquisition',
        text: 'The Inquisition destroyed, by various tortures, one hundred and fifty thousand within thirty years.',
      },
      {
        ref: 'DAR 137.3',
        names: 'Inquisition',
        text: 'The Inquisition, the persecutions of the Waldenses, the ravages of the Duke of Alva, the fires of Smithfield, the tortures at Goa, — indeed',
      },
      {
        ref: 'DAR 548.4',
        names: 'Fernando Nunez',
        text: 'through the operation of the same spirit that inspired a Fernando Nunez or a Torquemada.',
      },
      {
        ref: 'SDP 96.1',
        names: 'inquisition',
        text: 'The rack and the inquisition were her instruments, and no man escaped the scrutiny of the man’s eye in the little horn.',
      },
      {
        ref: 'SDP 236.2',
        names: 'inquisition',
        text: 'The inquisition was instituted to force men’s conscience.',
      },
      {
        ref: 'SSP 232.1',
        names: 'execution for conscience sake',
        text: 'Reformation shone forth in the sixteenth century; the last public execution for conscience sake was in Seville, Spain, in 1776; and in 1798, the',
        dated: {
          words: '1776',
          year: {
            year: 1776,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 306.1',
        names: 'Inquisition',
        text: 'Gallileo, who introduced the truth of astronomical discoveries into Italy, incurred the displeasure of Rome, and was pursued by the Inquisition.',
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
        ref: 'DAR 282.2',
        names: 'Austria',
        text: 'In the war between Turkey and Egypt in 1838-1840, England, Russia, Austria, and Prussia intervened in behalf of Turkey.',
        dated: {
          words: '1838',
          year: {
            year: 1838,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 283.3',
        names: 'Austria',
        text: 'it may mean one thing, to France another, and to Austria still another; but sifted of every side issue, it may be reduced to',
      },
      {
        ref: 'DAR 284.1',
        names: 'Austria',
        text: 'Austria had not recovered from the blow she received in her preceding war with Prussia; and Italy was busy with the matter of stripping',
      },
      {
        ref: 'DAR 285.3',
        names: 'House of Austria',
        text: 'The eleventh article reads: “Interest the House of Austria in the expulsion of the Turks from Europe, and quiet their dissensions at the moment',
      },
      {
        ref: 'DAR 289.3',
        names: 'Austria',
        text: 'Bosnia has gone under the protection of Austria, as Roumania did under that of Russia in 1829.',
      },
      {
        ref: 'DAR 485.3',
        names: 'Austria',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria, and Prussia interposed, and determined on a settlement of the difficulty; for it',
      },
      {
        ref: 'DAR 530.2',
        names: 'Austria',
        text: 'The principal states that have lost territory are Turkey, Mexico, Austria, Denmark, and the Netherlands.”',
      },
      {
        ref: 'DAR 571.1',
        names: 'Austria',
        text: 'Austria also shares in the general movement.',
      },
      {
        ref: 'DAR 571.2',
        names: 'Austria',
        text: '“A telegram from Vienna, Austria, says: ‘A meeting of 3000 workmen was held to-day, at which a resolution was passed protesting against Sunday work.',
      },
      {
        ref: 'SDP 244.1',
        names: 'Austrians',
        text: 'He defeated the Austrians and captured Milan; he forced the pope, and various cities of Italy, to purchase peace by giving up their art collections.',
      },
      {
        ref: 'SSP 131.1',
        names: 'Austria',
        text: '132 and Austria were thoroughly disturbed by the movement for freedom and national unity.”',
      },
      {
        ref: 'SSP 177.1',
        names: 'Austria',
        text: 'At this juncture, England, Austria, Prussia and Russia, combined in the demand that the pasha should confine himself to Syria and Egypt.',
      },
      {
        ref: 'SSTR 61.2',
        names: 'Austria',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty, for it',
      },
      {
        ref: 'PREX2 193.2',
        names: 'Austria',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty; for it',
      },
      {
        ref: 'APEC 121.3',
        names: 'Austria',
        text: 'The conference was composed of England, Russia, Austria, and Prussia, together with the Sultan’s ambassador.',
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
    ],
    differs: [],
  },
  {
    id: 'acre-1291',
    name: 'The fall of Acre',
    kind: 'fall',
    when: {
      from: {
        year: 1291,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'SOT1 317.2',
        names: 'Acre',
        text: 'In the year 1291, Acre was stormed and taken by the Mamelukes, and the Crusaders lost their last inch of ground in Palestine. “',
      },
    ],
    context:
      'Acre was the last great stronghold of the crusader kingdom of Jerusalem. The Mamluk sultanate of Egypt took it by siege in 1291. Crusading went on for some centuries more, but no further crusade to the Levant followed the loss of the city.',
    references: [
      {
        title: 'Siege of Acre (1291)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Acre_(1291)',
        read: '2026-12-21',
        note: 'Backs the context of The fall of Acre, 1291 AD.',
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
        ref: 'DAR 478.5',
        names: 'Othman',
        text: 'Near the close of the thirteenth century, Othman founded a government which has since been known as the Ottoman government, or empire, extending over',
      },
      {
        ref: 'DAR 479.2',
        names: 'Nicomedia',
        text: 'Decline and Fall, etc., “Othman first entered the territory of Nicomedia on the 27th day of July, 1299.”',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 479.3',
        names: 'July 27, 1299',
        text: 'But the period of torment could not begin before the first attack of the tormentors, which was, as above stated, July 27, 1299.',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 479.5',
        names: 'July 27, 1299',
        text: 'Commencing July 27, 1299, the one hundred and fifty years reach to 1449.',
        cites: 'Litch',
      },
      {
        ref: 'SSP 171.2',
        names: '1299',
        text: '“It was on July 27 a. d., 1299,” says Gibbon, “that Othman first invaded the territory of Nicomedia; and the singular accuracy of the',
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
        ref: 'SSP 172.2',
        names: '1299',
        text: 'To show that in 1299 power was given “to hurt men five months” we have the testimony of historians.',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 47.5',
        names: 'Othman',
        text: 'Near the close of the 13th century, Othman founded a government, which has since been known as the Ottoman government, or empire, extending over',
      },
      {
        ref: 'SSTR 49.2',
        names: 'Nicomedia',
        text: '“Othman first entered the territory of Nicomedia on the 27th day of July, 1299.”',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 49.3',
        names: '1299',
        text: 'But the period of torment could not begin before the first attack of the tormentors, which was as above, July 27th, 1299.',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 49.5',
        names: '1299',
        text: 'Commencing July 27th, 1299, the one hundred and fifty years reach to 1449.',
      },
      {
        ref: 'PREX2 179.2',
        names: 'Othman',
        text: 'Near the close of the 13th century, Othman founded a government, which has since been known as the Ottoman government, or empire, extending over',
      },
      {
        ref: 'PREX2 180.4',
        names: 'Nicomedia',
        text: 'According to Gibbon,(“Decl. and Fall,” etc) “Othman first entered the territory of Nicomedia on the 27th day of July, 1299.”',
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
        ref: 'PREX2 180.5',
        names: '1299',
        text: 'But the period of torment could not begin before the first attack of the tormentors, which was as above, July 27th, 1299.',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 181.1',
        names: '1299',
        text: 'Commencing July 27th, 1299, the one hundred and fifty years reach to 1449.',
      },
      {
        ref: '1687.151',
        names: '1299',
        text: 'July 27th, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.19',
        names: 'July 27, 1299',
        text: '5th Trumpet—Commenced to sound July 27, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
      },
      {
        ref: 'MWV2 119.3',
        names: 'Othoman',
        text: 'styled in history the founder of the Turkish empire, was Othoman or Ottoman, from whom the empire took its name, and has been called',
      },
      {
        ref: 'MWV2 119.4',
        names: 'foundation of the Turkish empire in Bithynia',
        text: 'the fifth trumpet and the first woe, commencing at the foundation of the Turkish empire in Bithynia, in the year A. D. 1298, and',
        dated: {
          words: 'A. D. 1298',
          year: {
            year: 1298,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PSC 153.1',
        names: '1299',
        text: 'Others, among whom is Gibbon, in his Decline and Fall of the Roman Empire, 1299.',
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
        ref: 'PSC 154.1',
        names: '1299',
        text: 'If we date the origin of this empire in 1299, the hundred and fifty years would end 1449.',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'APEC 114.3',
        names: 'Othman',
        text: 'They were then united under one government, under Othman, the founder of the Ottoman or Turkish empire.',
      },
      {
        ref: 'APEC 114.4',
        names: '1299',
        text: 'This empire was established A. D. 1299.',
        dated: {
          words: 'A. D. 1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'APEC 115.1',
        names: '1299',
        text: 'Beginning in 1299, the 150 years would end A. D. 1449.',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'APEC 116.4',
        names: '1299',
        text: 'first onset of the Ottomans upon the Greeks, July 27th, 1299, then the whole period will end in August, 1840.',
      },
      {
        ref: 'APEC 124.1',
        names: '1299',
        text: 'The 541 years 15 days, commencing July 27th 1299, would end on the 11th of August; just the day Rifat Bey arrived at Alexandria.',
      },
      {
        ref: 'HST August 1,  1840, page 70.6',
        names: '1299',
        text: 'And, according to Gibbon, Ottoman first entered the territory of Nicomedia, and commenced his attack on the Greeks on July 27th, 1299.',
        dated: {
          words: 'July 27th, 1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
        cites: 'Gibbon',
      },
      {
        ref: 'HST August 1,  1840, page 70.9',
        names: '1299',
        text: 'Accordingly, from 1299 to 1449, the Turks were continually tormenting the Greeks by petty incursions and wars, yet without conqeoring them.',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 317.2',
        names: '1299',
        text: 'of July, in the year 1301,* (erroneously stated by Gibbon 1299,) “ of the Christian era, that Othman first invaded the territory of Nicomedia',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 318.4',
        names: 'Othman',
        text: '“The annals of the twenty-seven years of his (Othman’s) reign would exhibit a repetition of the same inroads; and his hereditary troops were multiplied',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 318.5',
        names: 'Othman',
        text: 'younger, was vanquished and wounded by (Orchan) the son of Othman; he subdued the whole province or kingdom of Bythinia, as far as the',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 328.2',
        names: 'Othman',
        text: 'the Turks were almost simultaneously broken, and the race of Othman arose, to retrace the steps of the Seljukian monarchs, but not to stop',
      },
      {
        ref: 'SOT1 330.4',
        names: 'Othman',
        text: 'and whether he was a descendant of Seljuk or of Othman, he never lost sight of the great aim of his race, to plant',
      },
    ],
    context:
      "Osman, the founder of the Ottoman dynasty, led a small Turkish principality in northwest Asia Minor on the borders of the Byzantine empire. Gibbon, following the Byzantine historian Pachymeres, dates his first invasion of the territory of Nicomedia to 27 July 1299; modern historians place his victory over a Byzantine force at Bapheus near Nicomedia in 1302. Osman's son Orhan took Bursa in 1326 and Nicomedia in 1337, and the Ottomans crossed into Europe in 1354.",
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
        title: 'Fall_of_Gallipoli',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fall_of_Gallipoli',
        read: '2026-12-21',
        note: 'Backs the context of Othman attacks the Greeks, 1299 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Miller dates the foundation of the Turkish empire A. D. 1298 (MWV2 119.4), and Litch notes that he does (PSC 153.1).',
        reference:
          "Gibbon, whom the others follow, dates Othman's first invasion of the territory of Nicomedia July 27, 1299; later historians put the battle in 1301 or 1302.",
      },
    ],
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
        ref: 'DAR 57.1',
        names: 'Turkey',
        text: 'of the Netherlands, Switzerland, and the south of Germany, Hungary, Turkey, and Greece, not to speak of its possessions in Asia and Africa.',
      },
      {
        ref: 'DAR 273.3',
        names: 'Turkey',
        text: 'years wholly included within the dominions of the sultan of Turkey.',
      },
      {
        ref: 'DAR 273.4',
        names: 'Turkey',
        text: 'a conflict to spring up between Egypt and France, and Turkey and France, in 1798, which year, as we have seen, marked the beginning',
      },
      {
        ref: 'DAR 273.5',
        names: 'Turkey',
        text: 'Egypt did “push,” or make a comparatively feeble resistance, while Turkey did come like a resistless “whirlwind,” against “him,” that is, the government of',
      },
      {
        ref: 'DAR 274.1',
        names: 'Grand Seignior',
        text: 'to ravage the country or to wrest it from the Grand Seignior, but merely to deliver it from the domination of the Mamelukes, and',
      },
      {
        ref: 'DAR 275.2',
        names: 'Turkey',
        text: 'September 2 of this same year, 1798, the sultan of Turkey, under feelings of jealousy against France, artfully fostered by the English embassadors at',
      },
      {
        ref: 'DAR 276.1',
        names: 'Turkey',
        text: 'Was the coming of the king of the north, or Turkey, like the whirlwind in comparison with the pushing of Egypt?',
      },
      {
        ref: 'DAR 276.3',
        names: 'Turkey',
        text: 'Others apply them to the king of the north, and accordingly point for a fulfillment to events in the history of Turkey.',
      },
      {
        ref: 'DAR 277.1',
        names: 'Turkey',
        text: 'It must, then, be fulfilled by Turkey, unless it can be shown (1) that the expression “king of the north” does not apply to',
      },
      {
        ref: 'DAR 277.2',
        names: 'Turkey',
        text: 'emerged in triumph from that struggle; and that power was Turkey.',
      },
      {
        ref: 'DAR 278.2',
        names: 'Turkey',
        text: 'The facts just stated relative to the campaign of the French against Turkey, and the repulse of the former at St. Jean d’Acre, were drawn chiefly from the Encyclopedia Americana.',
      },
      {
        ref: 'DAR 278.3',
        names: 'Turk',
        text: '“countries,” fell back again under the oppressive rule of the Turk.',
      },
      {
        ref: 'DAR 279.2',
        names: 'Turkish',
        text: 'On the retreat of the French to Egypt, a Turkish fleet landed 18,000 men at Aboukir.',
      },
      {
        ref: 'DAR 279.3',
        names: 'Turks',
        text: 'Meantime, the English government, as the ally of the Turks, had resolved to wrest Egypt from the French.',
      },
      {
        ref: 'DAR 279.4',
        names: 'Turkey',
        text: 'In R. R. Madden’s Travels in Egypt, Nubia, Turkey, and Palestine in the years 1824-1827, published in London in 1829, it is stated that',
        dated: {
          words: '1824',
          year: {
            year: 1824,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 280.3',
        names: 'Turks',
        text: 'When the French were driven out of Egypt, and the Turks took possession, the sultan permitted the Egyptians to reorganize their government as it',
      },
      {
        ref: 'DAR 280.4',
        names: 'Turks',
        text: '“the unconquered Arabs,” who have sought the friendship of the Turks, and many of whom are tributary to them to the present time.',
        cites: 'Clarke',
      },
      {
        ref: 'DAR 281.1',
        names: 'Turkish',
        text: 'In another portion of his comment, he says: “If the Turkish power be understood, as in the preceding verses, it may mean that the',
      },
      {
        ref: 'DAR 281.2',
        names: 'Turkey',
        text: 'Tidings from these powers troubled him (Turkey).',
      },
      {
        ref: 'DAR 281.4',
        names: 'Turkey',
        text: 'If the application to which we have given the preference in passing over these verses, is correct, we must look to Turkey to make the move here indicated.',
      },
      {
        ref: 'DAR 282.1',
        names: 'Turkish',
        text: 'the seas,” the Dead Sea and the Mediterranean, is a Turkish province; and if the Turk should be obliged to retire hastily from Europe',
      },
      {
        ref: 'DAR 282.2',
        names: 'Turkey',
        text: 'In the war between Turkey and Egypt in 1838-1840, England, Russia, Austria, and Prussia intervened in behalf of Turkey.',
        dated: {
          words: '1838',
          year: {
            year: 1838,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 283.2',
        names: 'Turkey',
        text: 'All eyes are now turned with interest toward Turkey; and the unanimous opinion of statesmen is, that the Turk is destined soon to be driven from Europe.',
      },
      {
        ref: 'DAR 283.3',
        names: 'Turk',
        text: 'may be reduced to this, — the driving of the Turk into Asia, and a scramble for his territory.”',
      },
      {
        ref: 'DAR 283.5',
        names: 'Ottoman',
        text: 'to be a grand rush for the estate of the Ottoman?',
      },
      {
        ref: 'DAR 284.1',
        names: 'Ottoman',
        text: 'France, one of the parties, if not the chief one, in the alliance to uphold the Ottoman throne, was crushed by Prussia in the Franco-Prussian war of 1870.',
      },
      {
        ref: 'DAR 284.2',
        names: 'Turkey',
        text: 'military purposes, if she would carry out her designs against Turkey; hence her determination to disregard that treaty just at the time when none',
      },
      {
        ref: 'DAR 284.3',
        names: 'Turkey',
        text: 'of the Baltic; but 285 the real design was against Turkey.',
      },
      {
        ref: 'DAR 285.2',
        names: 'Turkey',
        text: 'the true sovereign of the world); excite war continually in Turkey and Persia; establish fortresses in the Black Sea; get control of the sea',
      },
      {
        ref: 'DAR 285.3',
        names: 'Turks',
        text: '“Interest the House of Austria in the expulsion of the Turks from Europe, and quiet their dissensions at the moment of the conquest of',
      },
      {
        ref: 'DAR 285.5',
        names: 'Turks',
        text: '“In 1696, Peter the Great wrested the Sea of Azov from the Turks, and kept it.',
      },
      {
        ref: 'DAR 286.2',
        names: 'Turkey',
        text: '“In the course of a few years, Russia will have Constantinople, part of Turkey, and all of Greece.',
      },
      {
        ref: 'DAR 286.3',
        names: 'Turkey',
        text: 'Kossuth, also, took the same view of the political board, when he said: “In Turkey will be decided the fate of the world.”',
      },
      {
        ref: 'DAR 287.1',
        names: 'Turk',
        text: 'agreement, to keep each other out, and suffer the unspeakable Turk to drag along his sickly Asiatic existence on the soil of Europe.',
      },
      {
        ref: 'DAR 287.3',
        names: 'Turkey',
        text: 'Turkey is the only aggrieved party in this dextrous arrangement.',
      },
      {
        ref: 'DAR 288.1',
        names: 'Turkey',
        text: '24th of April in that year, Russia declared war against Turkey, ostensibly to defend the Christians against the inhuman barbarity of the Turks, really',
      },
      {
        ref: 'DAR 288.3',
        names: 'Turkey',
        text: '“According to the latest version of the peace conditions, Turkey — besides her territorial losses, the surrender of a few 289 ironclads, the repairs',
      },
      {
        ref: 'DAR 289.1',
        names: 'Turkey',
        text: 'any time, by the seizure of the remainder of European Turkey.',
      },
      {
        ref: 'DAR 289.2',
        names: 'Turkish',
        text: 'an instructive and very suggestive exhibit of the shrinkage of Turkish territory within the past sixty years, and especially as the result of the',
      },
      {
        ref: 'DAR 289.3',
        names: 'Turkey',
        text: 'will take the trouble to look at a map of Turkey in Europe dating back about sixty years, and compare that with the new',
      },
      {
        ref: 'DAR 291.3',
        names: 'Turkish',
        text: 'been in the same direction, foreboding greater pressure upon the Turkish government in the direction of its expulsion from the soil of Europe.',
      },
      {
        ref: 'DAR 291.4',
        names: 'Turks',
        text: 'In 1895 the world was startled by the report of the terrible atrocities inflicted by the Turks and Kurds upon the Armenians.',
      },
      {
        ref: 'DAR 292.1',
        names: 'Turk',
        text: 'Thus all evidence goes to show that the Turk must soon leave Europe.',
      },
      {
        ref: 'DAR 292.3',
        names: 'Turkey',
        text: 'Note. — Since the foregoing was written, the situation in Turkey has grown continually worse.',
      },
      {
        ref: 'DAR 293.2',
        names: 'Turk',
        text: 'the glorious holy mountain; or, in other words, when the Turk, driven from Europe, shall hastily make Jerusalem his temporary seat of government.',
      },
      {
        ref: 'DAR 444.2',
        names: 'Turkey',
        text: 'The sudden conclusion of the Franco-German war of 1870 and the recent war between Turkey and Russia, may be cited as still later examples.',
        shares: ['russo-turkish-war'],
      },
      {
        ref: 'DAR 469.3',
        names: 'Turks',
        text: 'or the first and second woes, to the Saracens and Turks.',
        cites: 'Keith',
      },
      {
        ref: 'DAR 469.4',
        names: 'Turks',
        text: 'as it arose, by conquest; but the Saracens and the Turks were the instruments by which a false religion became the scourge of an',
        cites: 'Keith',
      },
      {
        ref: 'DAR 474.4',
        names: 'Turkish',
        text: 'the prophecy asserts is that the attacks of this desolating Turkish power are not directed against them but against another class.',
      },
      {
        ref: 'DAR 478.5',
        names: 'Ottoman',
        text: 'founded a government which has since been known as the Ottoman government, or empire, extending over all the principal Mohammedan tribes, consolidating them into',
      },
      {
        ref: 'DAR 478.6',
        names: 'Sultan',
        text: '“The Sultan, or grand Seignior, as he is indifferently called, is also 479 Supreme Caliph, or high priest, uniting in his person the highest',
      },
      {
        ref: 'DAR 479.1',
        names: 'Ottoman',
        text: 'Such has always been the character of the Ottoman government.',
      },
      {
        ref: 'DAR 479.3',
        names: 'Ottoman',
        text: 'that the period should begin with the foundation of the Ottoman empire; but this is evidently an error; for they were not only to',
      },
      {
        ref: 'DAR 479.5',
        names: 'Turks',
        text: 'During that whole period the Turks were engaged in an almost perpetual warfare with the Greek empire, but yet without conquering it.',
        cites: 'Litch',
      },
      {
        ref: 'DAR 480.3',
        names: 'Ottoman',
        text: 'The Four Angels. — These were the four principal sultanies of which the Ottoman empire was composed, located in the country watered by the great river Euphrates.',
      },
      {
        ref: 'DAR 480.4',
        names: 'Turkish',
        text: 'But he would not venture to ascend the throne without the consent of Amurath, the Turkish sultan.',
      },
      {
        ref: 'DAR 480.5',
        names: 'Turks',
        text: 'voluntary surrender of that independence into the hands of the Turks.',
      },
      {
        ref: 'DAR 481.1',
        names: 'Ottoman',
        text: 'This period amounts to three hundred ninety-one years and fifteen days, during which Ottoman supremacy was to exist in Constantinople.',
      },
      {
        ref: 'DAR 481.3',
        names: 'Ottoman',
        text: 'And the eastern city of the Caesars became the seat of the Ottoman empire.',
      },
      {
        ref: 'DAR 481.6',
        names: 'Turkish',
        text: 'of the Roman territories by the Turks: “The myriads of Turkish horse overspread a frontier of six hundred miles, from Taurus to Erzeroum; and',
      },
      {
        ref: 'DAR 482.2',
        names: 'Turkish',
        text: 'according to this view, would be accurately met in the Turkish uniform, which was composed largely of red, or scarlet, blue, and yellow.',
      },
      {
        ref: 'DAR 483.1',
        names: 'Turks',
        text: 'Respecting the use of firearms by the Turks in their campaign against Constantinople, Elliott (Horae Apocalypticae, Vol. I, pp. 482-484) thus speaks: —',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.2',
        names: 'Ottoman',
        text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.3',
        names: 'Sultan',
        text: 'sulphur, and charcoal;’ tells of its earlier use by the Sultan Amurath, and also, as before said, of Mahomet’s foundry of larger cannon at',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 484.2',
        names: 'Turks',
        text: 'It was by means of these agents, — gunpowder, firearms, and cannon, — that Constantinople was finally overcome, and given into the hands of the Turks.',
      },
      {
        ref: 'DAR 484.3',
        names: 'Turkish',
        text: 'It is a remarkable fact that the horse’s tail is a well-known Turkish standard, a symbol of office and authority.',
      },
      {
        ref: 'DAR 485.1',
        names: 'Ottoman',
        text: 'Judging from the manner of the commencement of the Ottoman supremacy, that it was by a voluntary acknowledgment on the part of the Greek',
      },
      {
        ref: 'DAR 485.3',
        names: 'Turkish',
        text: 'frigates as the 486 sad remains of the once powerful Turkish fleet.',
      },
      {
        ref: 'DAR 486.1',
        names: 'Ottoman',
        text: 'A conference of these powers was held in London, the Sheik Effendi Bey Likgis being present as Ottoman plenipotentiary.',
      },
      {
        ref: 'DAR 486.2',
        names: 'pasha',
        text: 'The sultan despatched Rifat Bey on a government steamer to Alexandria, to communicate the ultimatum to the pasha.',
      },
      {
        ref: 'DAR 487.4',
        names: 'Turks',
        text: 'The hordes of Saracens and Turks were let loose as a scourge and punishment upon apostate Christendom.',
      },
      {
        ref: 'DAR 530.2',
        names: 'Turkey',
        text: 'The principal states that have lost territory are Turkey, Mexico, Austria, Denmark, and the Netherlands.”',
      },
      {
        ref: 'DAR 533.1',
        names: 'Turks',
        text: 'The symbols brought to view in Revelation 9, all are agreed in applying to the Saracens and Turks.',
      },
      {
        ref: 'DAR 595.2',
        names: 'Turk',
        text: 'At the Turk’s Islands, it has been received to some extent among the Wesleyans.',
      },
      {
        ref: 'DAR 595.3',
        names: 'Ottoman',
        text: 'the Red Sea, Mesopotamia, the Crimea, Persia, Georgia, throughout the Ottoman empire, in Greece, Arabia, Toorkistan, Bokhara, 596 Afghanistan, Cashmere, Hindostan, Thibet, Holland, Scotland',
        cites: 'Scott',
      },
      {
        ref: 'DAR 647.1',
        names: 'Euphrates',
        text: 'The Sixth Plague. — What is the great River Euphrates, upon which this vial is poured out? — One view is that it is',
      },
      {
        ref: 'DAR 647.2',
        names: 'Euphrates',
        text: 'The Euphrates is only about 1400 miles in length, or about one third the size of the Mississippi.',
      },
      {
        ref: 'DAR 647.3',
        names: 'Euphrates',
        text: 'It would be as necessary to dry up the River Tigris as the Euphrates; for that is nearly as large as the latter.',
      },
      {
        ref: 'DAR 647.4',
        names: 'Euphrates',
        text: 'The Euphrates can 648 hardly be an exception to this visitation of drought; hence not much would remain to be literally dried up under the sixth vial.',
      },
      {
        ref: 'DAR 648.1',
        names: 'Euphrates',
        text: 'upon men; but if the drying up of the literal Euphrates is all that is brought to view, this plague is not of such',
      },
      {
        ref: 'DAR 648.2',
        names: 'Ottoman',
        text: 'of the territory watered by that river, which is the Ottoman, or Turkish, empire.',
      },
      {
        ref: 'DAR 648.3',
        names: 'Euphrates',
        text: 'In this latter text, all must concede that the Euphrates symbolizes the Turkish power; and being the first and only other occurrence of the',
      },
      {
        ref: 'DAR 648.4',
        names: 'Turkish',
        text: 'The drying up of the river in this sense would be the consumption of the Turkish empire, accompanied with more or less destruction of its subjects.',
      },
      {
        ref: 'DAR 648.6',
        names: 'Ottoman',
        text: 'Again: it may be asked how the way of the kings of the East will be prepared by the drying up, or consumption, of the Ottoman power?',
      },
      {
        ref: 'DAR 649.1',
        names: 'Turkish',
        text: 'as one of their strongest arguments, the fact that the Turkish empire is now wasting away, and this takes place under the sixth vial.',
      },
      {
        ref: 'SDP 244.1',
        names: 'Turks',
        text: 'Later, he defeated the Turks of Egypt at Aboukir.',
      },
      {
        ref: 'SDP 246.1',
        names: 'Turks',
        text: 'In 1453, however, Constantinople was captured, and has since remained in the hands of the Turks, the boldest advocates of the doctrine of Mohammed.',
      },
      {
        ref: 'SDP 247.1',
        names: 'Turkey',
        text: 'Not only Egypt, but Syria and Turkey in Europe, belonged to the Mohammedans, and he has entered the “glorious land,” and a Moslem mosque',
      },
      {
        ref: 'SDP 247.2',
        names: 'Turk',
        text: 'friends, but the time had not yet come for the Turk to take his departure from Europe, and England took the part of Egypt',
      },
      {
        ref: 'SDP 247.3',
        names: 'Turkey',
        text: 'Turkey is known universally as the “Sick Man of the East,” and the only reason he does not die is because intoxicants are administered',
      },
      {
        ref: 'SDP 248.1',
        names: 'Turkey',
        text: 'foreheads of the faithful, and while this work goes forward, Turkey stands as a national guidepost to the world, that men may know what',
      },
      {
        ref: 'SDP 248.2',
        names: 'Turkey',
        text: 'No man knows when Turkey will take its departure from Europe, but when that move is made, earth’s history will be short.',
      },
      {
        ref: 'SDP 251.1',
        names: 'Turk',
        text: 'Nations should turn their gaze toward the present occupants of that city and patiently await the removal of the Turk into the “glorious land.”',
      },
      {
        ref: 'SSP 78.2',
        names: 'Ottoman',
        text: 'In 1838 Josiah Litch and William Miller published an exposition of the ninth chapter of Revelation, in which it was predicted that the Ottoman Empire would fall in 1840.',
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
        ref: 'SSP 149.1',
        names: 'Turks',
        text: 'While the three divisions are referred to, the first division into an eastern and western empire, is also preserved, until the capture of Constantinople by the Turks.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SSP 171.2',
        names: 'Ottoman',
        text: 'it is especially applicable to Othman, the founder of the Ottoman Empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 172.2',
        names: 'Turkish',
        text: 'So near was the Turkish rule to the throne that in 1346 Orchan, the successor of Othman, demanded and obtained, as a wife, the',
        dated: {
          words: '1346',
          year: {
            year: 1346,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 176.1',
        names: 'Turkish',
        text: 'The characteristics, given by the prophet in describing the Turkish forces under the second woe, are similar to the description of the cavalry who',
      },
      {
        ref: 'SSP 176.2',
        names: 'Turkey',
        text: 'At the end of this period, Turkey would cease to be an independent power.',
      },
      {
        ref: 'SSP 177.1',
        names: 'pasha',
        text: 'In 1839 the pasha was victorious in battle over the Turkish army, and he sent another force under command of his son into Syria',
        dated: {
          words: '1839',
          year: {
            year: 1839,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 178.1',
        names: 'Turkey',
        text: 'Since that time Turkey has been known everywhere as the “Sick Man of the East.”',
      },
      {
        ref: 'SSP 179.1',
        names: 'Turkey',
        text: 'as well as upon earth; for when the capital of Turkey is removed to Palestine, then Christ, finishing His work in the sanctuary, throws',
      },
      {
        ref: 'SSP 186.1',
        names: 'Turkish',
        text: 'Said those who were proclaiming the second advent: “If the Turkish power ceases in 1840, that may be considered a sign that the correct',
      },
      {
        ref: 'SSP 191.1',
        names: 'Ottoman',
        text: 'of the Greek Empire and the setting up of the Ottoman power, clearly portraying the four periods in Turkish history: first, its rise; second',
      },
      {
        ref: 'SSP 204.1',
        names: 'Turkish',
        text: 'The close was marked by the transfer of Turkish power into the hands of the western nations.',
      },
      {
        ref: 'SSP 284.1',
        names: 'Turkish',
        text: 'The Turkish power designated as the River Euphrates, which has separated between the East and the West, gives way; and like the rushing together',
      },
      {
        ref: 'SSTR 30.3',
        names: 'Turks',
        text: 'or the first and second wo, to the Saracens and Turks.',
      },
      {
        ref: 'SSTR 30.4',
        names: 'Turks',
        text: 'as it arose, by conquest; but the Saracens and the Turks were the instruments by which a false religion became the scourge of an',
      },
      {
        ref: 'SSTR 47.5',
        names: 'Ottoman',
        text: 'founded a government, which has since been known as the Ottoman government, or empire, extending over all the principal Mahometan tribes, consolidating them into',
      },
      {
        ref: 'SSTR 48.1',
        names: 'Sultan',
        text: 'That religion is Mahometanism, and the Sultan is its chief minister.',
      },
      {
        ref: 'SSTR 48.2',
        names: 'Sultan',
        text: 'to the heads of religion at Constantinople,” that is, the Sultan.',
      },
      {
        ref: 'SSTR 48.3',
        names: 'Ottoman',
        text: 'Such has always been the character of th Ottoman government.',
      },
      {
        ref: 'SSTR 48.4',
        names: 'Sultan',
        text: 'Says Perkins,—“He,” the Sultan, “has unlimited power over the lives and property of his subjects, especially of the high officers of state whom he',
      },
      {
        ref: 'SSTR 49.1',
        names: 'Ottoman',
        text: 'All the above marks apply to the Ottoman government in a striking manner.',
      },
      {
        ref: 'SSTR 49.3',
        names: 'Ottoman',
        text: 'that the period should begin with the foundation of the Ottoman empire; but this is evidently an error: for they not only were to',
      },
      {
        ref: 'SSTR 49.5',
        names: 'Turks',
        text: 'During that whole period the Turks were engaged in an almost perpetual war with the Greek empire, but yet without conquering it.',
      },
      {
        ref: 'SSTR 50.5',
        names: 'Ottoman',
        text: '“The four angels,” are the four principal sultanies of which the Ottoman empire is composed, located in the country of the Euphrates.',
      },
      {
        ref: 'SSTR 50.6',
        names: 'Turkish',
        text: 'But he would not venture to ascend the throne without the consent of Amurath, the Turkish Sultan.',
      },
      {
        ref: 'SSTR 51.2',
        names: 'Turks',
        text: 'voluntary surrender of that independence into the hands of the Turks, by saying, “I cannot reign unless you permit.”',
      },
      {
        ref: 'SSTR 51.3',
        names: 'Ottoman',
        text: 'This period amounts to three hundred and ninety-one years and fifteen days; during which Ottoman supremacy was to exist in Constantinople.',
      },
      {
        ref: 'SSTR 51.4',
        names: 'Ottoman',
        text: 'And the eastern 52 city of the Caesars became the seat of the Ottoman empire.',
      },
      {
        ref: 'SSTR 52.3',
        names: 'Turkish',
        text: 'the Roman territories by the Turks, thus: “The myriads of Turkish horse overspread a frontier of six hundred miles from Tauris to Azeroum, and',
      },
      {
        ref: 'SSTR 53.1',
        names: 'Othmans',
        text: 'as Mr. Daubuz observes, ‘has a literal accomplishment; for the Othmans, from the first time of their appearance, have affected to wear such warlike',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 54.2',
        names: 'Turkish',
        text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
      },
      {
        ref: 'SSTR 55.1',
        names: 'Turkish',
        text: 'But the Turkish approaches were soon sunk in trenches, or covered with ruins.',
      },
      {
        ref: 'SSTR 57.1',
        names: 'Turkish',
        text: 'The specified time for the continuance of Turkish or Mahometan supremacy over the Greeks, was an hour, day, month, and year.',
      },
      {
        ref: 'SSTR 57.2',
        names: 'Ottoman',
        text: 'Judging from the manner of the commencement of the Ottoman supremacy, that it was by a voluntary acknowledgement on the part of the Greek',
      },
      {
        ref: 'SSTR 57.4',
        names: 'Turks',
        text: 'from the Mahometans into Christian 58 hands, so that the Turks now exist and reign by the sufferance and permission of the Christian powers',
      },
      {
        ref: 'SSTR 58.3',
        names: 'Turkish',
        text: 'Mr. Goodell has been for years a missionary in the Turkish dominions, and is competent to judge of the state of the government.',
      },
      {
        ref: 'SSTR 59.1',
        names: 'Ottoman',
        text: 'in an attack on Mr. Miller for saying that the Ottoman empire fell in 1840, says:—“How can an honest man have the hardihood to',
      },
      {
        ref: 'SSTR 59.2',
        names: 'sultan',
        text: 'If Christian Europe has done this, then it is now, to all intents and purposes, a Christian government, and is only ruled nominally by the sultan, as their vassal.',
      },
      {
        ref: 'SSTR 59.3',
        names: 'Ottoman',
        text: 'We could not have selected and put together words more fully expressive of the idea of the present state of the Ottoman empire.',
      },
      {
        ref: 'SSTR 60.1',
        names: 'Ottoman',
        text: 'The London Morning Herald, ‘after the capture of St. Jean d’Acre, speaking of the state of things in the Ottoman empire, says:—“We (the allies) have conquered St. Jean d’Acre.',
      },
      {
        ref: 'SSTR 60.2',
        names: 'Sultan',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'SSTR 60.3',
        names: 'Sultan',
        text: 'The Sultan has been entirely, in all the great questions which have come up, under the dictation of the Christian kingdoms of Europe.',
      },
      {
        ref: 'SSTR 60.5',
        names: 'Sultan',
        text: 'For several years the Sultan has been embroiled in war with Mehemet Ali, Pacha of Egypt.',
      },
      {
        ref: 'SSTR 61.1',
        names: 'Sultan',
        text: 'until, in a general battle between the armies of the Sultan and Mehemet, the Sultan’s army was entirely cut up and destroyed, and his',
      },
      {
        ref: 'SSTR 61.2',
        names: 'Sultan',
        text: 'if let alone, Mehemet would soon become master of the Sultan’s throne.',
      },
      {
        ref: 'SSTR 61.3',
        names: 'Ottoman',
        text: 'The following extract from an official document, which appeared in the Moniteur Ottoman, Aug.',
      },
      {
        ref: 'SSTR 62.1',
        names: 'Sublime Porte',
        text: 'The Sublime Porte, with a view of putting a stop to the effusion of Mussulman blood, and to the various evils which would arise',
      },
      {
        ref: 'SSTR 62.3',
        names: 'Sublime Porte',
        text: '“His Excellency, Sheikh Effendi, the Bey Likgis, was therefore despatched as plenipotentiary to represent the Sublime Porte at the conference which took place in London, for the purpose in question.',
      },
      {
        ref: 'SSTR 63.3',
        names: 'Sultan',
        text: 'That the Sultan, conscious of his own weakness, did voluntarily accept the intervention of the great Christian powers of Europe to settle his difficulties, which he could not settle himself.',
      },
      {
        ref: 'SSTR 63.5',
        names: 'Sultan',
        text: 'That the ultimatum of the London conference left it with the Sultan to arrange the affair with Mehemet, if he could.',
      },
      {
        ref: 'SSTR 63.6',
        names: 'Sultan',
        text: 'That if Mehemet rejected the Sultan’s offer, the ultimatum admitted of no change or qualification; the great powers stood pledged to coerce him into submission.',
      },
      {
        ref: 'SSTR 63.7',
        names: 'Sultan',
        text: 'The Sultan did despatch Rifat Bey in a government 64 steamer (which left Constantinople Aug.',
      },
      {
        ref: 'SSTR 64.1',
        names: 'Sultan',
        text: 'This was a voluntary governmental act of the Sultan.',
      },
      {
        ref: 'SSTR 64.4',
        names: 'Turkish',
        text: 'During the interval of his absence, the Turkish government steamer, which had reached Alexandria on the 11th, with the envoy Rifat Bey on board',
      },
      {
        ref: 'SSTR 65.2',
        names: 'Ottoman',
        text: 'Alexandria with the ultimatum on the 11th of August, that Ottoman supremacy died, or was dead, that day?',
      },
      {
        ref: 'SSTR 65.4',
        names: 'Porte',
        text: 'lifetime, but afterward to depend on the will of the Porte; and even this latter is only to be granted him on the condition',
      },
      {
        ref: 'SSTR 66.1',
        names: 'Porte',
        text: 'in answer to a question put to them by the Porte, as to the plan to be adopted in such an event, throw the',
      },
      {
        ref: 'SSTR 66.4',
        names: 'Sultan',
        text: '“Yesterday,” the 11th of August, the Sultan applied in his own capital, to the ambassadors of four Christian nations, to know the measures which',
      },
      {
        ref: 'SSTR 67.1',
        names: 'Sultan',
        text: 'Where was the Sultan’s independence that day?',
      },
      {
        ref: 'SSTR 67.2',
        names: 'Ottoman',
        text: 'According to previous calculation, therefore, Ottoman Supremacy did depart on the eleventh of August, into the hands of the great Christian powers of Europe.',
      },
      {
        ref: 'PREX2 161.3',
        names: 'Turks',
        text: 'or the first and second wo, to the Saracens and Turks.’',
      },
      {
        ref: 'PREX2 161.4',
        names: 'Turks',
        text: 'as it arose, by conquest; but the Saracens and the Turks were 162 the instruments by which a false religion became the scourge of',
      },
      {
        ref: 'PREX2 179.2',
        names: 'Ottoman',
        text: 'founded a government, which has since been known as the Ottoman government, or empire, extending over all the principal Mahommedan tribes, consolidating them into',
      },
      {
        ref: 'PREX2 179.3',
        names: 'Sultan',
        text: 'That religion is Mahommedism, and the Sultan is its chief minister.',
      },
      {
        ref: 'PREX2 179.4',
        names: 'Sultan',
        text: 'to the heads of religion at Constantinople,” that is the Sultan.',
      },
      {
        ref: 'PREX2 180.1',
        names: 'Ottoman',
        text: 'Such has always been the character of the Ottoman government.',
      },
      {
        ref: 'PREX2 180.2',
        names: 'Sultan',
        text: 'Says Perkins,—“He,” the Sultan, “has unlimited power over the lives and property of his subjects, especially of the high officers of state, whom he',
      },
      {
        ref: 'PREX2 180.3',
        names: 'Ottoman',
        text: 'All the above marks apply to the Ottoman government in a striking manner.',
      },
      {
        ref: 'PREX2 180.5',
        names: 'Ottoman',
        text: 'that the period should begin with the foundation of the Ottoman empire; but this is evidently an error: for they not only were to',
      },
      {
        ref: 'PREX2 181.1',
        names: 'Turks',
        text: 'During that whole period the Turks were engaged in an almost perpetual war with the Greek empire, but yet without conquering it.',
      },
      {
        ref: 'PREX2 182.1',
        names: 'Ottoman',
        text: '“The four angels,” are the four principal sultanies of which the Ottoman empire is composed, located in the country of the Euphrates.',
      },
      {
        ref: 'PREX2 182.2',
        names: 'Turkish',
        text: 'But he would not venture to ascend the throne without the consent of Amurath, the Turkish Sultan.',
      },
      {
        ref: 'PREX2 182.4',
        names: 'Turks',
        text: 'surrender of that independence into the 183 hands of the Turks, by saying, “I cannot reign unless you permit.”',
      },
      {
        ref: 'PREX2 183.1',
        names: 'Ottoman',
        text: 'This period amounts to three hundred and ninety-one years and fifteen days; during which Ottoman supremacy was to exist in Constantinople.',
      },
      {
        ref: 'PREX2 183.2',
        names: 'Ottoman',
        text: 'And the eastern city of the Cæsars became the seat of the Ottoman empire.',
      },
      {
        ref: 'PREX2 183.5',
        names: 'Turkish',
        text: 'of the Roman territories by the Turks, thus:—“The myriads of Turkish horse overspread a frontier of six hundred miles from Tauris to Azeroum, 184',
      },
      {
        ref: 'PREX2 184.3',
        names: 'Othmans',
        text: 'as Mr. Daubuz observes, ‘has a literal accomplishment; for the Othmans, from the first time of their appearance, have affected to wear such warlike',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 185.2',
        names: 'Turkish',
        text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
        cites: 'Daubuz',
      },
      {
        ref: 'PREX2 187.1',
        names: 'Turkish',
        text: 'But the Turkish approaches were soon sank in trenches, or covered with ruins.',
      },
      {
        ref: 'PREX2 188.2',
        names: 'Turkish',
        text: 'The specified time for the continuance of Turkish or Mahometan supremacy over the Greeks, was an hour, day, month, and year.',
      },
      {
        ref: 'PREX2 189.1',
        names: 'Ottoman',
        text: 'Judging from the manner of the commencement of the Ottoman supremacy, that it was by a voluntary acknowledgment on the part of the Greek',
      },
      {
        ref: 'PREX2 189.3',
        names: 'Turks',
        text: 'departed from the Mahometans into Christian hands, so that the Turks now exist and reign by the sufferance and permission of the Christian powers',
      },
      {
        ref: 'PREX2 190.1',
        names: 'Turkish',
        text: 'Mr. Goodell has been for years a missionary in the Turkish dominions, and is competent to judge of the state of the government.',
      },
      {
        ref: 'PREX2 190.2',
        names: 'Ottoman',
        text: 'in an attack on Mr. Miller for saying that the Ottoman empire fell in 1840, says:—“How can an honest man have the hardihood to',
      },
      {
        ref: 'PREX2 191.1',
        names: 'sultan',
        text: 'If Christian Europe has done this, then it is now, to all intents and purposes, a Christian government, and is only ruled nominally by the sultan, as their vassal.',
      },
      {
        ref: 'PREX2 191.2',
        names: 'Ottoman',
        text: 'We could not have selected and put together words more fully expressive of the idea of the present state of the Ottoman empire.',
      },
      {
        ref: 'PREX2 191.4',
        names: 'Ottoman',
        text: 'The London Morning Herald, after the capture of St. Jean d’Acre, speaking of the state of things in the Ottoman empire, says:—“We (the allies) have conquered St. Jean d’Acre.',
      },
      {
        ref: 'PREX2 192.1',
        names: 'Sultan',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'PREX2 192.2',
        names: 'Sultan',
        text: 'The Sultan has been entirely, in all the great questions which have come up, under the dictation of the Christian kingdoms of Europe.',
      },
      {
        ref: 'PREX2 192.4',
        names: 'Sultan',
        text: 'For several years the Sultan has been embroiled in war with Mehemet Ali, Pacha of Egypt.',
      },
      {
        ref: 'PREX2 193.1',
        names: 'Sultan',
        text: 'until, in a general battle between the armies of the Sultan and Mehemet, the Sultan’s army was entirely cut up and destroyed, and his',
      },
      {
        ref: 'PREX2 193.2',
        names: 'Sultan',
        text: 'if let alone, Mehemet would soon become master of the Sultan’s throne.',
      },
      {
        ref: 'PREX2 193.3',
        names: 'Ottoman',
        text: 'The following extract from an official document, which appeared in the Moniteur Ottoman, Aug.',
      },
      {
        ref: 'PREX2 193.4',
        names: 'Sublime Porte',
        text: 'The Sublime Porte, with a view of putting a stop to the effusion of Mussulman blood, and to the various evils which would arise',
      },
      {
        ref: 'PREX2 194.2',
        names: 'Sublime Porte',
        text: 'Bey Likgis, was therefore despatched as plenipotentiary to represent the Sublime Porte at the conference which took place in London, for the purpose in',
      },
      {
        ref: 'PREX2 195.2',
        names: 'Sultan',
        text: 'That the Sultan, conscious of his own weakness, did voluntarily accept the intervention of the great Christian powers of Europe to settle his difficulties, which he could not settle himself.',
      },
      {
        ref: 'PREX2 195.4',
        names: 'Sultan',
        text: 'That the ultimatum of the London conference left it with the Sultan to arrange the affair with Mehemet, if he could.',
      },
      {
        ref: 'PREX2 195.5',
        names: 'Sultan',
        text: 'That if Mehemet rejected the Sultan’s offer, the ultimatum admitted of no change or qualification; the great powers stood pledged to coerce him into submission.',
      },
      {
        ref: 'PREX2 195.6',
        names: 'Sultan',
        text: '5 The Sultan did despatch Rifat Bey, in a government steamer, (which left Constantinople Aug.',
      },
      {
        ref: 'PREX2 195.7',
        names: 'Sultan',
        text: 'This was a voluntary governmental act of the Sultan.',
      },
      {
        ref: 'PREX2 196.2',
        names: 'Turkish',
        text: 'During the interval of this absence, the Turkish government steamer, which had reached Alexandria on the 11th, with the envoy Rifat Bey on board',
      },
      {
        ref: 'PREX2 197.2',
        names: 'Ottoman',
        text: 'Alexandria with the ultimatum on the 11th of August, that Ottoman supremacy died, or was dead, that day?',
      },
      {
        ref: 'PREX2 197.4',
        names: 'Porte',
        text: 'lifetime, but afterward to depend on the will of the Porte; and even this latter is only to be granted him on the condition',
      },
      {
        ref: 'PREX2 198.1',
        names: 'Porte',
        text: 'in answer to a question put to them by the Porte, as to the plan to be adopted in such an event, throw the',
      },
      {
        ref: 'PREX2 198.4',
        names: 'Sultan',
        text: '“Yesterday,” the 11th of August, the Sultan applied, in his own capital, to the ambassadors of four Christian nations, to know them measures which',
      },
      {
        ref: 'PREX2 198.5',
        names: 'Sultan',
        text: 'Where was the Sultan’s independence that day?',
      },
      {
        ref: 'PREX2 198.6',
        names: 'Ottoman',
        text: 'According to previous calculation, therefore, 199 Ottoman Supremacy did depart on the eleventh of August into the hands of the great Christian powers of Europe.',
      },
      {
        ref: '1687.151',
        names: 'Turkish',
        text: 'July 27th, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.19',
        names: 'Turkish',
        text: '5th Trumpet—Commenced to sound July 27, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.20',
        names: 'Ottoman',
        text: '11, 1840, when the Ottoman supremacy ceased.',
      },
      {
        ref: 'MWV2 115.4',
        names: 'Turkish',
        text: 'The fifth trumpet alludes to the rise of the Turkish empire under Ottoman, at the downfall of the Saracens.',
      },
      {
        ref: 'MWV2 118.1',
        names: 'Turkish',
        text: 'the sentiment to me conveyed in the text: And the Turkish armies would not have power to destroy the Papal powers for 150 years',
      },
      {
        ref: 'MWV2 118.2',
        names: 'Turkish',
        text: 'a saying among them, that they “had rather see the Turkish turban on the throne of the Eastern Empire, than the Pope’s tiara.”',
      },
      {
        ref: 'MWV2 118.3',
        names: 'Turkish',
        text: 'In this verse we have a description of the Turkish armies.',
      },
      {
        ref: 'MWV2 119.1',
        names: 'Turks',
        text: 'By their breastplates I understand shields, which the Turks carried in their battles; and history tells us that when they charged an enemy,they made',
      },
      {
        ref: 'MWV2 119.2',
        names: 'Turkish',
        text: 'The Turkish horsemen had each a cimeter which hung in a scabbard at their waist, that they used in close combat after they had',
      },
      {
        ref: 'MWV2 119.3',
        names: 'Turkish',
        text: 'The Turkish government had a king when they began, as before mentioned, and he was a follower of the Mahometan faith, and truly a',
      },
      {
        ref: 'MWV2 119.4',
        names: 'Ottoman',
        text: 'been examining, and the events which have transpired concerning the Ottoman empire, with the descriptive character given of them in this prophecy,—we cannot, I',
      },
      {
        ref: 'MWV2 120.2',
        names: 'Ottoman',
        text: 'about to suffer the four principal nations of which the Ottoman empire was composed, which had in vain 121 attempted to subdue the Eastern',
      },
      {
        ref: 'MWV2 121.1',
        names: 'Ottoman',
        text: 'Mahometan religion, and were now under the control of the Ottoman, viz., Turks, Tartars, Arabs, and Saracens.',
      },
      {
        ref: 'MWV2 122.1',
        names: 'Turks',
        text: 'but a short time previous to this trump-sounding, and the Turks claimed the honor (if honor it can be called) of inventing gun powder',
      },
      {
        ref: 'MWV2 123.1',
        names: 'Turks',
        text: 'centuries, to the commencing of the sixth trumpet, when the Turks were let loose upon those kingdoms under the control of Papacy, conquered all',
      },
      {
        ref: 'MWV2 123.2',
        names: 'Turkish',
        text: 'the year 1839 will see the final dissolution of the Turkish empire, for then the sixth trumpet will have finished its sounding, which, if',
      },
      {
        ref: 'PSC 151.1',
        names: 'Ottoman',
        text: 'thirteenth century, a powerful leader arose by the name of Ottoman, and united the contending parties under one government, which is still known by',
      },
      {
        ref: 'PSC 153.1',
        names: 'Ottoman',
        text: 'It was given them after the rise of the Ottoman empire, to torment or harass and weaken men (the Roman empire in the east) five months.',
      },
      {
        ref: 'PSC 154.1',
        names: 'Ottoman',
        text: 'During that length of time, the eastern empire of Rome was harassed beyond measure by the Ottoman power, but was not subjected entirely to it.',
      },
      {
        ref: 'PSC 154.2',
        names: 'Turkish',
        text: 'to ascend the throne without the permission of Amurath, the Turkish sultan.',
      },
      {
        ref: 'PSC 155.1',
        names: 'Ottoman',
        text: 'They refer to the four nations of the Seljukan Turks of which the Ottoman empire was composed, 156 located near the river Euphrates, at Aleppo, Iconium, Damascus and Bagdat.',
      },
      {
        ref: 'PSC 156.1',
        names: 'Turks',
        text: 'Since the fifth trumpet sounded, there has been an astonishing change in the arms of the Turks.',
      },
      {
        ref: 'APEC 114.3',
        names: 'Ottoman',
        text: 'They were then united under one government, under Othman, the founder of the Ottoman or Turkish empire.',
      },
      {
        ref: 'APEC 114.4',
        names: 'Turkish',
        text: 'Like the Pope of Rome, the Turkish Sultan has exercised supreme power, both civil and ecclesiastical, throughout his dominions.',
      },
      {
        ref: 'APEC 115.1',
        names: 'Turkish',
        text: 'ascend his brother’s throne, he sent ambassadors to Amurath, the Turkish Sultan, to ask his permission; and having obtained it, he assumed the government',
      },
      {
        ref: 'APEC 116.1',
        names: 'Ottomans',
        text: 'The same power which had restrained the Ottomans to the work of tormenting men five months, on the sounding of the sixth angel commanded that restraint to be taken off.',
      },
      {
        ref: 'APEC 116.2',
        names: 'Ottoman',
        text: '“The four angels” are the four principal nations of which the Ottoman empire is composed, located in the neighborhood of the Euphrates.',
      },
      {
        ref: 'APEC 116.3',
        names: 'Turks',
        text: 'Accordingly, when the 150 years ended, the Turks were loosed, and the independence of the Greeks ceased, by their voluntarily acknowledging that they only',
      },
      {
        ref: 'APEC 116.4',
        names: 'Ottomans',
        text: 'Hence, we may expect that when the second period closes, with it will close the reign of the Ottomans 117 in Constantinople.',
      },
      {
        ref: 'APEC 117.1',
        names: 'Turkish',
        text: 'world, there is nothing improbable in the idea that the Turkish power will fall in the course of the present year.',
      },
      {
        ref: 'APEC 117.2',
        names: 'Turkish',
        text: 'After the fall of Constantinople, or the Turkish power located there, we may not look for any very signal event to take place as',
      },
      {
        ref: 'APEC 118.1',
        names: 'Ottoman',
        text: 'Has, then, the Ottoman supremacy in Constantinople been broken, or has it been lost?',
      },
      {
        ref: 'APEC 118.2',
        names: 'Ottoman',
        text: 'The London Morning Herald, after the capture of St. Jean d’Acre, speaking of the state of things in the Ottoman empire, says: “We (the allies) have conquered St. Jean d’Acre.',
      },
      {
        ref: 'APEC 118.3',
        names: 'Sultan',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'APEC 118.4',
        names: 'Sultan',
        text: 'The Sultan has been entirely, in all the great questions which have come up, under the dictation of the christian kingdoms of Europe: and',
      },
      {
        ref: 'APEC 119.2',
        names: 'Ottoman',
        text: 'The following is an extract from a London paper; the article is headed, “The Waning of the Ottoman Empire.”',
      },
      {
        ref: 'APEC 120.1',
        names: 'Turkish',
        text: 'The object of the writer is to show the relative condition of the Turkish and christian powers of Europe.',
      },
      {
        ref: 'APEC 120.4',
        names: 'Turkish',
        text: 'Turkish supremacy is gone, and is in the hands of christian powers.',
      },
      {
        ref: 'APEC 120.5',
        names: 'Ottoman',
        text: 'When did the Ottoman Independence depart?',
      },
      {
        ref: 'APEC 120.7',
        names: 'Turkish',
        text: 'For some years Mehemet Ali, Pacha of Egypt, 121 had manifested a disposition to throw off the Turkish yoke and maintain an independent government.',
      },
      {
        ref: 'APEC 121.1',
        names: 'Ottoman',
        text: 'The following extracts from the translation of an official document which appeared in the “Moniteur Ottoman,” of Aug.',
      },
      {
        ref: 'APEC 121.2',
        names: 'Porte',
        text: 'upon taking measures to arrange said differences, and the sublime Porte, with a view of putting a stop to the effusion of Mussulman blood',
      },
      {
        ref: 'APEC 121.3',
        names: 'Sultan',
        text: 'The conference was composed of England, Russia, Austria, and Prussia, together with the Sultan’s ambassador.',
      },
      {
        ref: 'APEC 122.1',
        names: 'Ottoman',
        text: 'listening to pacific overtures, the powers have, together with the Ottoman Plenipotentiary, drawn up and signed a treaty whereby the Sultan offers the Pacha',
      },
      {
        ref: 'APEC 122.2',
        names: 'Sultan',
        text: 'The reason why the Sultan thus submitted the decision of the question to the Christian powers is intimated in a manifesto which he issued',
      },
      {
        ref: 'APEC 122.3',
        names: 'Porte',
        text: '“The Porte, in order to counteract this, (the pretensions of Mehemet,) has deemed it necessary 123 to publish a manifesto, laying before its subjects',
      },
      {
        ref: 'APEC 123.1',
        names: 'Sultan',
        text: 'we can place any confidence in the declaration of the Sultan, he did feel his throne to be in danger; and this was his',
      },
      {
        ref: 'APEC 123.2',
        names: 'Sultan',
        text: 'conference, it seems, was put into the hands of the Sultan, to treat with Mehemet, and if possible settle the difficulty without the further',
      },
      {
        ref: 'APEC 123.4',
        names: 'Sultan',
        text: 'the question of war or peace was taken from the Sultan’s hands and placed in Mehemet’s, so that the Sultan could no longer control',
      },
      {
        ref: 'APEC 124.2',
        names: 'Sultan',
        text: 'On the 15th of August, Mehemet gave his answer to the Sultan in the following note:—',
      },
      {
        ref: 'APEC 124.5',
        names: 'Ottoman',
        text: 'This was the decisive stroke, and under it the Ottoman power was thrown into the hands of the Christian nations of Europe: And the',
      },
      {
        ref: 'APEC 124.6',
        names: 'Ottoman',
        text: 'previous calculation, the end of 541 years 15 days, the Ottoman Supremacy departed; and that on the 15th of August, the control of the',
      },
      {
        ref: 'APEC 124.7',
        names: 'Turkish',
        text: 'After the prediction of the Turkish power, the Revelator continues, chap. 10th, and relates what he saw farther.',
      },
      {
        ref: 'HST August 1,  1840, page 70.4',
        names: 'Ottoman',
        text: 'That chapter is by general consent applied to the Mahometan Religion, and the Ottoman government, as arising out of the Mahomedan system.',
      },
      {
        ref: 'HST August 1,  1840, page 70.5',
        names: 'Ottoman',
        text: 'which has continued to the present time; I mean the Ottoman or Turkish empire.',
      },
      {
        ref: 'HST August 1,  1840, page 70.6',
        names: 'Ottoman',
        text: 'The Ottoman government was established about A. D. 1293 or 9.',
      },
      {
        ref: 'HST August 1,  1840, page 70.8',
        names: 'Ottoman',
        text: 'began, the restraining power by which the nation composing the Ottoman empire ware held in check and only permitted to torment men, was taken',
      },
      {
        ref: 'HST August 1,  1840, page 70.9',
        names: 'Turks',
        text: 'Accordingly, from 1299 to 1449, the Turks were continually tormenting the Greeks by petty incursions and wars, yet without conqeoring them.',
        dated: {
          words: '1299',
          year: {
            year: 1299,
            era: 'AD',
          },
        },
      },
      {
        ref: 'HST August 1,  1840, page 70.10',
        names: 'Turkish',
        text: 'Constantinople and reign, he sent his embassadors to Anereth, the Turkish sultan, and requested and obtained his permission to reign; and was then proclaimed',
      },
      {
        ref: 'HST August 1,  1840, page 70.12',
        names: 'Turks',
        text: 'fulfilled before Deacozes ascended the throne by permission of the Turks, and that the391 years 15 days commenced at the close of the first',
      },
      {
        ref: 'SOT1 221.3',
        names: 'Turkish',
        text: 'or the first and second woe, characterise the Saracen and Turkish power.',
      },
      {
        ref: 'SOT1 272.5',
        names: 'Turks',
        text: 'or the first and second woe, to the Saracens and Turks.',
      },
      {
        ref: 'SOT1 272.6',
        names: 'Turks',
        text: 'it arose, by conquest ; but the Saracens and the Turks were the instruments by which a false religion became the scourge of an',
      },
      {
        ref: 'SOT1 293.2',
        names: 'Turks',
        text: 'Their influence in every age has exalted the courage of the Saracens and Turks.',
      },
      {
        ref: 'SOT1 299.3',
        names: 'Turkish',
        text: 'The revolt of the provinces circumscribed their dominions within the walls of Bagdad.”*—“ The African and the Turkish guards drew their swords against',
      },
      {
        ref: 'SOT1 302.3',
        names: 'Turks',
        text: 'The Turks, like the Saracens, adopted the moslem faith ; and the Sultans succeeded to the caliphs as the vicegerents of the prophet.',
      },
      {
        ref: 'SOT1 302.4',
        names: 'Ottomans',
        text: '“ The rise and progress of the Ottomans (says Gibbon), the present sovereigns of Constantinople, are connected with the most important scenes of modern history.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 303.3',
        names: 'Turkish',
        text: 'character or delineation of the Mahometan religion, and of the Turkish power, have not to be viewed as novel topics by the reader',
      },
      {
        ref: 'SOT1 314.3',
        names: 'Ottomans',
        text: '“ The rise and progress of the Ottomans, the present sovereigns of Constantinople, are connected with the most important scenes in modern history',
      },
      {
        ref: 'SOT1 316.6',
        names: 'Turkish',
        text: 'depredations, and to preserve the peace and balance of the Turkish frontier.',
      },
      {
        ref: 'SOT1 317.2',
        names: 'Ottomans',
        text: 'It was not solely the decline of the Moguls that gave free scope to the Ottomans.',
      },
      {
        ref: 'SOT1 318.4',
        names: 'Turkish',
        text: 'captives and volunteers.”* “In the establishment and restoration of the Turkish empire, the first merit must doubtless be assigned to the personal qualities of',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 318.6',
        names: 'Turkish',
        text: '“ The Turkish scimitar,” (a great sword was given him,) “ was wielded with the same spirit by Amurath the First, the son of Orchan.',
      },
      {
        ref: 'SOT1 319.2',
        names: 'Ottoman',
        text: 'followed at his summons the court and camp of the Ottoman prince.',
      },
      {
        ref: 'SOT1 319.4',
        names: 'Turkish',
        text: 'Whatever yet adhered to the Greek Empire in Thrace, Macedonia, and Thessaly, acknowledged a Turkish master; an obsequious bishop led him through the Straits of Thermopylæ into Greeee.',
      },
      {
        ref: 'SOT1 320.2',
        names: 'Turkish',
        text: 'this august title, and he turned his arms against the kingdom of Hungary, the perpetual theatre of the Turkish victories and defeats.',
      },
      {
        ref: 'SOT1 322.3',
        names: 'Turks',
        text: 'than the time which intervened from the loosing of the Turks to the height of their conquests, or the commencement of their fall.',
      },
      {
        ref: 'SOT1 326.2',
        names: 'Turkish',
        text: 'in the description of the second woe-trumpet, or of the Turkish monarchy.',
      },
      {
        ref: 'SOT1 327.2',
        names: 'Turkish',
        text: 'short period of twenty years alone intervened from the first Turkish invasion of it, when they came like a whirlwind, until the emperor was',
      },
      {
        ref: 'SOT1 328.2',
        names: 'Turks',
        text: 'In the year 1353 the Turks were established in Europe.',
        dated: {
          words: '1353',
          year: {
            year: 1353,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 329.2',
        names: 'Ottomans',
        text: 'capital of the world was threatened by an army of Ottomans.',
      },
      {
        ref: 'SOT1 329.7',
        names: 'Ottoman',
        text: 'In 1421 the Ottoman empire was reunited under Amurath II, who, in the following year, laid siege in vain to Constantinople, with “an army of two hundred thousand Turks.”',
        dated: {
          words: '1421',
          year: {
            year: 1421,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 330.2',
        names: 'janizaries',
        text: 'While he led his janizaries to new conquests in Europe and Asia, the Byzantine empire was indulged in a servile and precarious respite of thirty years.”*',
      },
      {
        ref: 'SOT1 330.4',
        names: 'Turkish',
        text: 'The marked era of the solemn “ inauguration” of the Turkish sultan by the vicar of Mahomet, to be vicegerent over the Moslem world',
      },
      {
        ref: 'SOT1 331.3',
        names: 'Turks',
        text: 'The siege of Constantinople by the Turks attracts our attention to the person and character of the great destroyer.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 331.4',
        names: 'Turkish',
        text: 'the deliverance of the caliph of Bagdad by the first Turkish king, is in like manner related under the date 1055.',
      },
      {
        ref: 'SOT1 333.8',
        names: 'Turkish',
        text: 'The Arabic, or Turkish, year is lunar, consisting of 354 days, in a cycle of 30 years, each cycle containing eleven intercalary or additional days.',
      },
      {
        ref: 'SOT1 334.4',
        names: 'Turks',
        text: 'and dates which close up the period during which the Turks were prepared for to slay the third part of men, and the elucidation',
      },
      {
        ref: 'SOT1 335.2',
        names: 'Turk',
        text: 'of the ambassadors of the emperor, the haughty and indignant Turk, marking the change of time by a change of tone, as if he',
      },
      {
        ref: 'SOT1 335.3',
        names: 'Ottoman',
        text: 'Return, and inform your king, that the present Ottoman is far different from his predecessors; that his resolutions surpass their wishes; and that he performs more than they could resolve.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SOT1 335.4',
        names: 'Turkish',
        text: 'spot of Asomaton was covered with an active swarm of Turkish artificers, and the materials by sea and land were diligently transported from Europe',
      },
      {
        ref: 'SOT1 335.6',
        names: 'Turks',
        text: 'The Greeks and the Turks,’ continues Gibbon, passed',
        cites: 'Josephus',
      },
      {
        ref: 'SOT1 336.2',
        names: 'sultan',
        text: 'with pieces of gold, hastened to the palace, adored the sultan, and offered, according to the oriental custom, the slight tribute of his duty',
      },
      {
        ref: 'SOT1 336.3',
        names: 'Turkish',
        text: 'fall of Constantinople.t In the beginning of the spring, the Turkish vanguard swept the towns and villages as far as the gates of Constantinople',
      },
      {
        ref: 'SOT1 337.2',
        names: 'Turks',
        text: 'It had hitherto defied Goths, Persians, Avars, Saracens, and Turks.',
      },
      {
        ref: 'SOT1 337.4',
        names: 'Ottoman',
        text: 'and maintained a Christian fortress in the heart of the Ottoman empire.—Mahomet began to meditate a retreat, and the siege would have been speedily',
      },
      {
        ref: 'SOT1 338.2',
        names: 'Turkish',
        text: 'of obedient myriads—In the course of a single night, this Turkish fleet painfully climbed the hill, steered over the plain, and was launched from',
      },
      {
        ref: 'SOT1 339.3',
        names: 'Turks',
        text: 'So soon as the last day of the period of PREPARATION was come, the Turks had no fears, and the Greeks had no hopes.',
      },
      {
        ref: 'SOT1 339.4',
        names: 'Turks',
        text: 'no longer be averted, terminated the time for which the Turks were prepared for to slay the third part of men.',
      },
      {
        ref: 'SOT1 340.2',
        names: 'Sultan',
        text: 'that the sword was put in the hands of the Sultan, and nearly the same period had elapsed since a Turkish king had set',
      },
      {
        ref: 'SOT1 340.4',
        names: 'Turks',
        text: 'was in vain, the Turks were prepared to slay.',
      },
      {
        ref: 'SOT1 340.5',
        names: 'Turkish',
        text: 'The Turkish Sultan was desirous of sparing the blood of his soldiers; still more desirous of securing for his own use the Byzantine treasures',
      },
      {
        ref: 'SOT1 341.4',
        names: 'Turkish',
        text: 'The work was that day executed for which the four Turkish sultanies, that were bound in the Euphrates and again loosed, had been so long prepared.',
      },
      {
        ref: 'SOT1 341.5',
        names: 'Turks',
        text: 'Greek text, he thus announces the first irruption of the Turks into the Roman territories, in words which we here cannot but repeat—The MYRIADS',
      },
      {
        ref: 'SOT1 342.2',
        names: 'Turkish',
        text: 'surrender of Nice to the crusaders, (A. D. 1097) the Turkish emirs obeyed the call of loyalty and of religion; the Turkmen hordes encamped',
      },
      {
        ref: 'SOT1 342.3',
        names: 'Othmans',
        text: 'as Mr. Daubuz observes, has a literal accomplishment; for the Othmans, from the first time of their',
        cites: 'Daubuz',
      },
      {
        ref: 'SOT1 343.2',
        names: 'Spahis',
        text: 'Of the Spahis particularly some have red and some have yellow standards, and others red or yellow mixed with other colours.',
      },
      {
        ref: 'SOT1 344.5',
        names: 'Turkish',
        text: 'A founder of cannon, a Dane or Hungarian, who had been almost starved in the Greek service, deserted to the Moslems, and was liberally entertained by the Turkish sultan.',
      },
      {
        ref: 'SOT1 345.3',
        names: 'Turkish',
        text: 'But the Turkish approaches were soon sunk in trenches, or covered with ruins.',
      },
      {
        ref: 'SOT1 347.2',
        names: 'Turkish',
        text: 'time made in the walls of Constantinople, by which the Turkish avengers of idolatry and transgressions entered.',
      },
      {
        ref: 'SOT1 347.4',
        names: 'Turks',
        text: 'the Goths on Rome to the last assault of the Turks on Constantinople,-the tragic scene,—the issue of a mad ambition and of a corrupted',
      },
      {
        ref: 'SOT1 348.2',
        names: 'Turks',
        text: 'day-break, without the customary signal of the morning gun, the Turks assaulted the city by sea and land; and the similitude of a twined',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 349.2',
        names: 'Ottoman',
        text: 'From the lines, the gallies and the bridge, the Ottoman artillery thundered on all sides ; and the camp, and the city, the Greeks',
      },
      {
        ref: 'SOT1 350.2',
        names: 'Turks',
        text: 'walls of Constantinople were the field of combat, where the Turks were to crown their victories, or the Greeks to save the empire,—when from',
      },
      {
        ref: 'SOT1 352.2',
        names: 'Turks',
        text: 'of Turks; and the Greeks, now driven from the vantage ground, were overwhelmed by increasing multitudes.',
      },
      {
        ref: 'SOT1 352.3',
        names: 'sultan',
        text: 'till the eighth hour of the same day, when the sultan himself passed in triumph through the gate of St. Romanus.',
      },
      {
        ref: 'SOT1 354.2',
        names: 'Turks',
        text: 'The Turks long continued to maintain the power by which they overflowed the countries, and won Constantinople.',
      },
      {
        ref: 'SOT1 354.3',
        names: 'Turks',
        text: 'The Turks were chiefly limited to the east, as the barbarians of northern Europe had overthrown the original empire of the west.',
      },
      {
        ref: 'SOT1 361.3',
        names: 'Turkish',
        text: 'kingdom in Europe and Asia I shall abandon to the Turkish arms; but the final extinction of the two last dynasties which have reigned',
      },
    ],
    context:
      'The Ottoman Turks rose from a small principality in northwest Asia Minor founded by Osman about 1299. They crossed into Europe in 1354, took Constantinople in 1453 and under Selim I and Suleiman the Magnificent ruled Egypt, Arabia, the Balkans and Hungary, with the sultan as caliph of Islam. From the late seventeenth century they lost ground to Austria and Russia and in the nineteenth century were called the sick man of Europe, kept alive by the rivalries of the great powers. The empire ended in 1922 after defeat in the First World War.',
    references: [
      {
        title: 'Ottoman Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ottoman_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Ottoman empire, 1299 AD–1922 AD.',
      },
      {
        title: 'Fall_of_Gallipoli',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fall_of_Gallipoli',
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
        ref: 'SSP 172.2',
        names: 'Orchan',
        text: 'was the Turkish rule to the throne that in 1346 Orchan, the successor of Othman, demanded and obtained, as a wife, the daughter of',
        dated: {
          words: '1346',
          year: {
            year: 1346,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 318.5',
        names: 'Orchan',
        text: 'The emperor Andronicus the younger, was vanquished and wounded by (Orchan) the son of Othman; he subdued the whole province or kingdom of Bythinia',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 318.6',
        names: 'Orchan',
        text: '“ The Turkish scimitar,” (a great sword was given him,) “ was wielded with the same spirit by Amurath the First, the son of Orchan.',
      },
      {
        ref: 'SOT1 319.3',
        names: 'Bajazet',
        text: 'The character of Bajazet, the son and successor of Amurath, is strongly expressed in his surname of Ilderim, or the lightning; and he might',
      },
      {
        ref: 'SOT1 319.4',
        names: 'Angora',
        text: 'From Angora and Amasia to Erzeroum, the northern regions of Anatolia were reduced to his obedience; he stripped of their hereditary possessions his brother',
      },
      {
        ref: 'SOT1 320.2',
        names: 'Bajazet',
        text: 'In the battle of Nicopolis, Bajazet defeated a confederate army of a hundred thousand Christians, who had proudly boasted, that if the sky should',
      },
      {
        ref: 'SOT1 328.2',
        names: 'Bajazet',
        text: 'To take that city passed the power of Bajazet, who held as his own all the countries from the Euphrates to the Danube, and',
      },
      {
        ref: 'SOT1 328.3',
        names: 'Bajazet',
        text: 'The epistle of Bajazet to the emperor was conceived in these words:—By the divine clemency our invincible scimitar (great sword given to take peace',
      },
      {
        ref: 'SOT1 329.5',
        names: 'Timour',
        text: 'By the victory of Timour, or Tamer-',
      },
      {
        ref: 'SOT1 329.7',
        names: 'Bajazet',
        text: 'The story of the cage of Bajazet is an everlasting memorial of his captivity ; and the fall of Constantinople was indefinitely delayed, and',
      },
      {
        ref: 'SOT1 338.3',
        names: 'Tamerlane',
        text: 'Nor did another Tamerlane arise, to stay, a second time, the fall of the imperial throne, as he before, “at the fatal moment,” had',
      },
      {
        ref: 'SOT1 342.2',
        names: 'Orchan',
        text: 'When the Turks, after being bound were again loosed; all the troops of Orchan consisted of loose squadrons of Turkman cavalry.',
      },
      {
        ref: 'SOT1 354.3',
        names: 'Bajazet',
        text: 'Italy, though threatened by Bajazet, yet escaped ; and the emperor of Germany was not always ignorant that Vienna and Europe were saved by the instrumentality of the Poles.',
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
        ref: 'DAR 482.2',
        names: 'gunpowder',
        text: 'of the verse undoubtedly has reference to the use of gunpowder and firearms for purposes of war, which were then but recently introduced.',
      },
      {
        ref: 'DAR 483.1',
        names: 'firearms',
        text: 'Respecting the use of firearms by the Turks in their campaign against Constantinople, Elliott (Horae Apocalypticae, Vol. I, pp. 482-484) thus speaks: —',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.2',
        names: 'artillery',
        text: '‘the fire and the smoke and the sulphur,’ to the artillery and firearms of Mahomet, that the killing of the third part of men',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.3',
        names: 'gunpowder',
        text: 'it, he gives the history of the recent invention of gunpowder, ‘that mixture of saltpeter, sulphur, and charcoal;’ tells of its earlier use by',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 484.2',
        names: 'gunpowder',
        text: 'It was by means of these agents, — gunpowder, firearms, and cannon, — that Constantinople was finally overcome, and given into the hands of the Turks.',
      },
      {
        ref: 'SSP 172.2',
        names: 'firearms',
        text: 'Mohammed II. tested the loyalty of his soldiers, warned his ministers against the bribery of the Romans, studied the art of war and the use of firearms.',
      },
      {
        ref: 'SSP 176.1',
        names: 'firearms',
        text: 'the scimiter of the Saracens, had been replaced by the firearms of the Turks, but the fury of the charge in the fifteenth century',
      },
      {
        ref: 'SSTR 53.1',
        names: 'gunpowder',
        text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 54.2',
        names: 'artillery',
        text: '” ‘Among the implements of destruction, he studied with peculiar care the recent and tremendous discovery of the Latins, and his artillery surpassed whatever had yet appeared in the world.',
      },
      {
        ref: 'SSTR 55.1',
        names: 'cannon',
        text: '“In the siege, ‘the incessant volleys of lances and arrows were accompanied with the smoke, the sound and the fire of their musketry and cannon.',
      },
      {
        ref: 'SSTR 56.1',
        names: 'gunpowder',
        text: 'This historical sketch from Gibbon, of the use of gunpowder, fire-arms and cannon, as the instrumentality 57 by which the city was finally overcome',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 184.3',
        names: 'gunpowder',
        text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 185.2',
        names: 'artillery',
        text: '“‘Among the implements of destruction, he studied with peculiar care the recent and tremendous 186 discovery of the Latins, and his artillery surpassed whatever had yet appeared in the world.',
        cites: 'Daubuz',
      },
      {
        ref: 'PREX2 187.1',
        names: 'cannon',
        text: '“In the siege, ‘the incessant volleys of lances and arrows were accompanied with the smoke, the sound, and the fire of their musketry and cannon.',
      },
      {
        ref: 'PREX2 188.1',
        names: 'gunpowder',
        text: 'This historical sketch from Gibbon, of the use of gunpowder, fire-arms and cannon, as the instrumentality by which the city was finally overcome, is',
        cites: 'Gibbon',
      },
      {
        ref: '1687.156',
        names: 'gunpowder',
        text: 'Its chief characteristic was the use of gunpowder and fire arms, for purposes of war, which were then but recently introduced.',
      },
      {
        ref: 'MWV2 122.1',
        names: 'gunpowder',
        text: 'Fire, smoke, and brimstone, would be the most visible component parts of gunpowder.',
      },
      {
        ref: 'PSC 156.1',
        names: 'fire arms',
        text: 'This description has long been considered by expositors as a description of fire arms and gunpowder.',
      },
      {
        ref: 'SOT1 343.2',
        names: 'gunpowder',
        text: 'Brimstone, the flame of which is jacinth, was an ingredient both of the liquid fire and of gunpowder.',
      },
      {
        ref: 'SOT1 344.5',
        names: 'artillery',
        text: 'Among the implements of destruction, he studied with peculiar care the recent and tremendous discovery of the Latins, and his artillery surpassed whatever had yet appeared in the world.',
      },
      {
        ref: 'SOT1 345.3',
        names: 'cannon',
        text: 'In the siege, the incessant vollies of lances and arrows were accompanied with the SMOKE, the sound, and the FIRE of their musketry and cannon.',
      },
      {
        ref: 'SOT1 347.3',
        names: 'artillery',
        text: 'A circumstance that distinguishes the siege of Constantinople is the reunion of the ancient and modern artillery.',
      },
      {
        ref: 'SOT1 348.2',
        names: 'cannon',
        text: 'The preceding night had been strenuously employed; the troops, the cannon, and the fascines were advanced to the edge of the ditch, which in',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 349.2',
        names: 'artillery',
        text: 'From the lines, the gallies and the bridge, the Ottoman artillery thundered on all sides ; and the camp, and the city, the Greeks',
      },
      {
        ref: 'SOT1 350.2',
        names: 'cannon',
        text: 'of the liquid fire, and tell the measure of the cannon’s mouth: but when all was in action, and the walls of Constantinople were',
      },
      {
        ref: 'SOT1 351.2',
        names: 'cannon',
        text: 'At length the Moslems placed their cannon in an effectual position, and threw up their intrenchments.',
      },
      {
        ref: 'SOT1 351.6',
        names: 'cannon',
        text: 'The double walls were reduced by the cannon to a heap of ruins.',
        cites: 'Gibbon',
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
        title: 'Orbán (ironmaster)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Orb%C3%A1n_(ironmaster)',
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
        ref: 'DAR 738.4',
        names: 'Wycliffe',
        text: 'John de Wycliffe, born about 1324, styled the “Morning Star of the Reformation,” was an English divine, whose piety and talents procured him one',
      },
      {
        ref: 'DAR 738.5',
        names: 'Wycliffe',
        text: 'Obtaining some of the writings of Wycliffe, he saw the errors and corruption of the Romish Church, which he freely exposed, though persecuted by several popes.',
      },
      {
        ref: 'DAR 738.6',
        names: 'Wycliffe',
        text: 'At Paris he received the degree of master of arts, and at Oxford he became acquainted with the writings of Wycliffe, translating many of them into his own language.',
      },
      {
        ref: 'SDP 239.1',
        names: 'Wycliffe',
        text: 'Wycliffe, called “the Morning Star of the Reformation,” in the fourteenth century, translated the Bible into English.',
      },
      {
        ref: 'SSP 67.1',
        names: 'Wycliffe',
        text: 'when the morning star arises, so the early Reformers, from Wycliffe to Luther and his contemporaries, opened the Scriptures, and the first rays of',
      },
      {
        ref: 'SSP 70.1',
        names: 'Wycliffe',
        text: 'The darkness was first broken when Wycliffe, “the morning star of the Reformation,” translated the Bible into the English language.',
      },
      {
        ref: 'SSP 72.1',
        names: 'Wycliffe',
        text: 'Since the days of Wycliffe, there had been in England followers of God, walking in all the light which they had received.',
      },
      {
        ref: 'SSP 197.2',
        names: 'Wycliffe',
        text: 'From the close of the fourteenth century, when Wycliffe’s translation placed the Word of God in the hands of the common people of England',
      },
      {
        ref: 'SSP 306.2',
        names: 'Wycliffe',
        text: 'Wycliffe, Huss, Jerome, Luther, Melanchthon,-these, and hundreds of others, God used as a mouthpiece to proclaim the impending fall of Rome.',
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
        ref: 'SOT1 318.6',
        names: 'Amurath the First',
        text: '“ The Turkish scimitar,” (a great sword was given him,) “ was wielded with the same spirit by Amurath the First, the son of Orchan.',
      },
      {
        ref: 'SOT1 319.3',
        names: 'son and successor of Amurath',
        text: 'The character of Bajazet, the son and successor of Amurath, is strongly expressed in his surname of Ilderim, or the lightning; and he might',
      },
      {
        ref: 'SOT1 328.2',
        names: 'Amurath I',
        text: 'Adrianople became the seat of the government of Amurath I., and his dominion reached to “ the verge of the capital.”',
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
        title: 'Fall_of_Gallipoli',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fall_of_Gallipoli',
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
        ref: 'DAR 483.2',
        names: 'Adrianople',
        text: 'Then the foundry was established at Adrianople, the cannon cast, the artillery prepared, and the siege began.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.3',
        names: 'Adrianople',
        text: 'as before said, of Mahomet’s foundry of larger cannon at Adrianople; then, in the progress of the siege itself, describes how ‘the volleys of',
        cites: 'Elliott',
      },
      {
        ref: 'SSP 172.2',
        names: 'Adrianople',
        text: 'Between 1360 and 1389, the third sovereign of the Turks, conquered, Thrace, and fixed the capital of his empire and his religion at Adrianople, almost within the shadow of Constantinople.',
      },
      {
        ref: 'SSTR 54.2',
        names: 'Adrianople',
        text: 'On this assurance a foundery was established at Adrianople; the metal was prepared; and at the end of three months Urban produced a piece',
      },
      {
        ref: 'PREX2 185.2',
        names: 'Adrianople',
        text: 'On this assurance a foundery was established at Adrianople; the metal was prepared; and at the end of three months Urban produced a piece',
        cites: 'Daubuz',
      },
      {
        ref: 'SOT1 318.6',
        names: 'Adrianople',
        text: 'Hæmus and the verge of the capital ; and that Adrianople was chosen for the royal seat of his government and religion in Europe.',
      },
      {
        ref: 'SOT1 319.3',
        names: 'Adrianople',
        text: 'In the fourteen years of his reign, he incessantly moved at the head of his armies, from Boursa to Adrianople, from the Danube to the Euphrates; and though',
      },
      {
        ref: 'SOT1 328.2',
        names: 'Adrianople',
        text: 'Adrianople became the seat of the government of Amurath I., and his dominion reached to “ the verge of the capital.”',
      },
      {
        ref: 'SOT1 344.5',
        names: 'Adrianople',
        text: 'On this assurance a foundery was established at Adrianople; the metal was prepared; and at the end of three months Urban produced a piece',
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
        ref: 'DAR 738.5',
        names: 'Huss',
        text: 'John Huss, the celebrated reformer, was a native of Bohemia, born in 1370, and educated at the university at Prague, where he received the',
      },
      {
        ref: 'DAR 738.6',
        names: 'Jerome of Prague',
        text: 'Jerome of Prague, who derived his surname from the town where he was born somewhere between 1360 and 1370, completed his studies at the',
        cites: 'Jerome',
      },
      {
        ref: 'SDP 239.2',
        names: 'Huss',
        text: 'Huss and Jerome in Bohemia lifted their voices against papal dogmas, and later Luther, the German monk, proclaimed liberty of conscience and salvation alone by faith in Jesus Christ.',
        cites: 'Jerome',
      },
      {
        ref: 'SSP 117.1',
        names: 'Huss and Jerome',
        text: 'Such men as Huss and Jerome, Ridley, Cranmer, and Latimer, suffered for the Word of God.',
        cites: 'Jerome',
      },
      {
        ref: 'SSP 306.2',
        names: 'Huss, Jerome',
        text: 'Wycliffe, Huss, Jerome, Luther, Melanchthon,-these, and hundreds of others, God used as a mouthpiece to proclaim the impending fall of Rome.',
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
        ref: 'SOT1 320.2',
        names: 'Sigismond',
        text: 'Sigismond, the Hungarian king, was the son and brother of the emperors of the West; his cause was that of Europe and THE CHURCH',
      },
      {
        ref: 'SOT1 329.2',
        names: 'Nicopolis',
        text: 'empire; their power had been broken on the plains of Nicopolis; and they could not aid the feeble Palæologus, when the ancient capital of',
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
        ref: 'DAR 738.6',
        names: 'Constance',
        text: 'This was not granted, but on his way home he was seized, carried to Constance, and after the martyrdom of Huss, threatened with like torments.',
      },
      {
        ref: 'SOT1 356.3',
        names: 'Constance',
        text: '“ The necessity of the reformation of the church in its head and members, as to discipline and manners, was acknowledged by the councils of Constance and Basil.',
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
        ref: 'DAR 480.4',
        names: 'Amurath',
        text: 'But he would not venture to ascend the throne without the consent of Amurath, the Turkish sultan.',
      },
      {
        ref: 'DAR 481.2',
        names: 'Amurath, the sultan',
        text: 'Amurath, the sultan to whom the submission of Constantine XIII was made, and by whose permission he reigned in Constantinople, soon after died, and',
      },
      {
        ref: 'DAR 483.3',
        names: 'Amurath',
        text: 'and charcoal;’ tells of its earlier use by the Sultan Amurath, and also, as before said, of Mahomet’s foundry of larger cannon at Adrianople',
        shares: ['deacozes-1449'],
        cites: 'Elliott',
      },
      {
        ref: 'SSTR 50.6',
        names: 'Amurath',
        text: 'But he would not venture to ascend the throne without the consent of Amurath, the Turkish Sultan.',
      },
      {
        ref: 'SSTR 51.4',
        names: 'Amurath',
        text: 'Amurath, the sultan to whom the submission of Deacozes was made, and by whose permission he reigned in Constantinople, soon after died, and was',
      },
      {
        ref: 'PREX2 182.2',
        names: 'Amurath',
        text: 'But he would not venture to ascend the throne without the consent of Amurath, the Turkish Sultan.',
      },
      {
        ref: 'PREX2 183.2',
        names: 'Amurath',
        text: 'Amurath, the sultan to whom the submission of Deacozes was made, and by whose permission he reigned in Constantinople, soon after died, and was',
      },
      {
        ref: 'PSC 154.1',
        names: 'besieged Coria',
        text: 'The year 1448, Amurath the Turkish sultan, besieged Coria, one of the strongest cities in the Roman empire.',
      },
      {
        ref: 'HST August 1,  1840, page 70.10',
        names: 'Anereth',
        text: 'throne of Constantinople and reign, he sent his embassadors to Anereth, the Turkish sultan, and requested and obtained his permission to reign; and was',
      },
      {
        ref: 'SOT1 329.7',
        names: 'Amurath II',
        text: 'In 1421 the Ottoman empire was reunited under Amurath II, who, in the following year, laid siege in vain to Constantinople, with “an army of two hundred thousand Turks.”',
      },
      {
        ref: 'SOT1 330.3',
        names: 'Scanderbeg',
        text: 'The exploits of Hunniades and Scanderbeg delayed, to the last, the ruin of the Greek empire.',
      },
      {
        ref: 'SOT1 331.2',
        names: 'Amurath II',
        text: 'ascended the throne on the death of his father Amurath II.',
      },
    ],
    context:
      'Murad II, the Amurath of older writers, was Ottoman sultan from 1421 to 1451. He besieged Constantinople in 1422 and took Thessalonica in 1430, and defeated the crusade of the Hungarians and Poles at Varna in 1444, where the young king Ladislas was killed. In December 1446 his guns broke the Hexamilion wall across the isthmus of Corinth, and in October 1448 he defeated John Hunyadi at the second battle of Kosovo.',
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
        title: 'Battle of Kosovo (1448)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Kosovo_(1448)',
        read: '2026-12-21',
        note: "Backs the context of Murad II's wars, 1421 AD–1451 AD.",
      },
      {
        title: 'Hexamilion wall',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Hexamilion_wall',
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
        ref: 'SOT1 330.2',
        names: 'After a siege of two months, Amurath',
        text: 'After a siege of two months, Amurath was recalled to Boursa by a domestic revolt, which had been kindled by Greek treachery, and was',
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
        ref: 'DAR 479.5',
        names: '1449',
        text: 'Commencing July 27, 1299, the one hundred and fifty years reach to 1449.',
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
        ref: 'DAR 480.4',
        names: 'Constantine, his brother, succeeded',
        text: 'died, but left no children to inherit his throne, and Constantine, his brother, succeeded to it. *Some historians have given this date as 1448',
      },
      {
        ref: 'DAR 480.5',
        names: 'Constantine virtually said',
        text: 'The authority and supremacy of the Turkish power was acknowledged when Constantine virtually said, “I cannot reign unless you permit.”',
      },
      {
        ref: 'DAR 481.2',
        names: 'Constantine XIII',
        text: 'Amurath, the sultan to whom the submission of Constantine XIII was made, and by whose permission he reigned in Constantinople, soon after died, and',
      },
      {
        ref: 'DAR 483.3',
        names: 'Amurath',
        text: 'and charcoal;’ tells of its earlier use by the Sultan Amurath, and also, as before said, of Mahomet’s foundry of larger cannon at Adrianople',
        shares: ['murad-ii'],
        cites: 'Elliott',
      },
      {
        ref: 'DAR 485.1',
        names: 'July 27, 1449',
        text: 'Commencing when the one hundred and fifty years ended, July 27, 1449, the period would end Aug.',
      },
      {
        ref: 'SSP 172.1',
        names: 'July 27, 1449',
        text: 'It closed July 27, 1449.',
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 172.2',
        names: 'Constantine, his successor',
        text: 'Constantine, his successor, could claim no territory beyond the limits of the city, and the throne was already held by virtue of the grace of Amurath, the Turkish ruler.',
      },
      {
        ref: 'SSP 176.2',
        names: 'July 27, 1449',
        text: 'Three hundred and ninety-one years and fifteen days from July 27, 1449, brings us to August 11, 1840.',
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 49.5',
        names: '1449',
        text: 'Commencing July 27th, 1299, the one hundred and fifty years reach to 1449.',
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 50.6',
        names: '1449',
        text: 'In the year 1449, John Paleologus, the Greek emperor, died, but left no children to inherit his throne, and Constantine Deacozes succeeded to it.',
      },
      {
        ref: 'SSTR 51.1',
        names: 'Paleologus',
        text: 'Ducas, the historian, counts John Paleologus for the last Greek emperor, without doubt, because he did not consider as such a prince who had',
      },
      {
        ref: 'SSTR 51.4',
        names: 'Deacozes',
        text: 'Amurath, the sultan to whom the submission of Deacozes was made, and by whose permission he reigned in Constantinople, soon after died, and was',
      },
      {
        ref: 'SSTR 57.2',
        names: '1449',
        text: 'Commencing when the one hundred and fifty years ended, in 1449, the period would end August 11th, 1840.',
      },
      {
        ref: 'PREX2 181.1',
        names: '1449',
        text: 'Commencing July 27th, 1299, the one hundred and fifty years reach to 1449.',
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 182.2',
        names: '1449',
        text: 'In the year 1449, John Paleologus, the Greek emperor, died, but left no children to inherit his throne, and Constantine Deacozes succeeded to it.',
      },
      {
        ref: 'PREX2 182.3',
        names: 'Paleologus',
        text: 'Ducas, the historian, counts John Paleologus for the last Greek emperor, without doubt, because, he did not consider as such a prince who had',
      },
      {
        ref: 'PREX2 183.2',
        names: 'Deacozes',
        text: 'Amurath, the sultan to whom the submission of Deacozes was made, and by whose permission he reigned in Constantinople, soon after died, and was',
      },
      {
        ref: 'PREX2 189.1',
        names: '1449',
        text: 'Commencing when, the one hundred and fifty years ended, in 1449, the period would end August 11th, 1840.',
      },
      {
        ref: '1687.151',
        names: '1449',
        text: 'It extended 150 years to 1449.',
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: '1687.154',
        names: '1449',
        text: 'This trumpet commenced July 27th, 1449, when the 150 years of the previous one ended.',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.20',
        names: 'July 27, 1449',
        text: '6th Trumpet—Commenced July 27, 1449, and continued 391 years and 15 days, until Aug.',
      },
      {
        ref: 'PSC 154.1',
        names: '1449',
        text: 'If we date the origin of this empire in 1299, the hundred and fifty years would end 1449.',
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PSC 154.2',
        names: '1449',
        text: '155 This happened A. D. 1449.',
        dated: {
          words: 'A. D. 1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PSC 155.1',
        names: '1449',
        text: 'Up to the period of 1449, they had indeed tormented the Christian empire, but could not subject it.',
      },
      {
        ref: 'PSC 157.1',
        names: '1449',
        text: 'to the calculations already made, that the five months ended 1449, the hour, fifteen days, the day, one year, the month, thirty years, and',
      },
      {
        ref: 'APEC 115.1',
        names: '1449',
        text: 'Beginning in 1299, the 150 years would end A. D. 1449.',
        dated: {
          words: 'A. D. 1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'HST August 1,  1840, page 70.6',
        names: '1449',
        text: 'The time, 150years would bring us to 1449, when the fifth trumpet, would end, and the sixth begin to sound.',
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'HST August 1,  1840, page 70.9',
        names: '1449',
        text: 'Accordingly, from 1299 to 1449, the Turks were continually tormenting the Greeks by petty incursions and wars, yet without conqeoring them.',
        dated: {
          words: '1449',
          year: {
            year: 1449,
            era: 'AD',
          },
        },
      },
      {
        ref: 'HST August 1,  1840, page 70.10',
        names: 'brother dared ascend the throne',
        text: 'was a time of peace in the empire, before that brother dared ascend the throne of Constantinople and reign, he sent his embassadors to',
      },
      {
        ref: 'HST August 1,  1840, page 70.12',
        names: 'Deacozes',
        text: 'first period, 150 years to have been exactly fulfilled before Deacozes ascended the throne by permission of the Turks, and that the391 years 15',
      },
      {
        ref: 'SOT1 352.2',
        names: 'prudent despair of Constantine',
        text: 'The prudent despair of Constantine cast away the purple: amidst the tumult he fell by an unknown hand, and his body was buried under a mountain of the SLAIN.',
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
    id: 'columbus',
    name: 'Christopher Columbus',
    kind: 'person',
    when: {
      from: {
        year: 1451,
        era: 'AD',
      },
      to: {
        year: 1506,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 535.2',
        names: 'Columbus',
        text: 'There Columbus saw land; there Spain began her baneful and brilliant Western empire; thence Cortez departed for Mexico, De Soto for the Mississippi, Balboa',
      },
      {
        ref: 'SSP 235.1',
        names: 'From 1492 and onward',
        text: 'From 1492 and onward, Europe heard reports of a new land beyond the seas.',
        dated: {
          words: '1492',
          year: {
            year: 1492,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 306.1',
        names: 'Columbus',
        text: 'The treatment of Columbus by the Spanish government, one of the daughters of Rome, is an illustration of the tyranny exercised over body and mind.',
      },
    ],
    context:
      'Christopher Columbus was a navigator from Genoa who made four voyages across the Atlantic in the name of the Catholic Monarchs of Spain. He sought a western sea passage to the East Indies. His voyages were the first known European contact with the Caribbean and with Central and South America, and opened the way for Europe to explore and settle the continent.',
    references: [
      {
        title: 'Christopher Columbus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Christopher_Columbus',
        read: '2026-12-21',
        note: 'Backs the context of Christopher Columbus, 1451 AD–1506 AD.',
      },
    ],
    differs: [],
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
        ref: 'SOT1 359.3',
        names: 'Savanavola',
        text: 'Even in Italy, many, and among others the famous Savanavola, had the courage to declare, that Rome was become the image of Babylon; and',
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
        ref: 'DAR 481.2',
        names: 'Mohammed II',
        text: 'died, and was succeeded in the empire, in 1451, by Mohammed II, who set his heart on securing Constantinople as the seat of his',
      },
      {
        ref: 'DAR 481.3',
        names: '1453',
        text: 'The siege commenced on the 6th of April, 1453, and ended in the capture of the city, and the death of the last of',
      },
      {
        ref: 'DAR 481.6',
        names: 'siege of Constantinople',
        text: 'Some suppose 200,000 twice told is meant, and, following some historians, they find that number of Turkish warriors in the siege of Constantinople.',
        shares: ['constantinople'],
      },
      {
        ref: 'DAR 483.2',
        names: 'Sultan Mahomet',
        text: 'Hence the anxiety of the Sultan Mahomet to find that which would remove the obstacle.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.3',
        names: 'Mahomet',
        text: 'by the Sultan Amurath, and also, as before said, of Mahomet’s foundry of larger cannon at Adrianople; then, in the progress of the siege',
        cites: 'Elliott',
      },
      {
        ref: 'SDP 246.1',
        names: 'Constantinople was captured',
        text: 'In 1453, however, Constantinople was captured, and has since remained in the hands of the Turks, the boldest advocates of the doctrine of Mohammed.',
      },
      {
        ref: 'SSP 149.1',
        names: 'capture of Constantinople by the Turks',
        text: 'While the three divisions are referred to, the first division into an eastern and western empire, is also preserved, until the capture of Constantinople by the Turks.',
        shares: ['ottoman-empire'],
      },
      {
        ref: 'SSP 172.2',
        names: 'Mohammed II',
        text: 'The death of Amurath in 1451, and the succession of Mohammed II., a wily man full of ambition and restless of restraint, did not retard the conquest.',
      },
      {
        ref: 'SSP 191.1',
        names: 'downfall of the Greek',
        text: 'ninth chapter, follows events which occurred in connection with the downfall of the Greek Empire and the setting up of the Ottoman power, clearly',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'SSTR 31.1',
        names: 'subversion of the eastern',
        text: 'that fell on apostate Christendom, and finally led to the subversion of the eastern empire.”',
        shares: ['byzantine-empire'],
        cites: 'Justin',
      },
      {
        ref: 'SSTR 37.3',
        names: 'fall of the eastern',
        text: 'of his religion, involve the causes of the decline and fall of the eastern empire; and our eyes are curiously intent on one of',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'SSTR 51.4',
        names: 'Mahomet II',
        text: 'died, and was succeeded in the empire, in 1451, by Mahomet II., who set his heart on Constantinople, and determined to make it a',
      },
      {
        ref: 'SSTR 52.1',
        names: 'siege of Constantinople',
        text: 'The arms and mode of warfare by which the siege of Constantinople was to be overthrown, and held in subjection were distinctly noticed by the revelator.—1.',
        shares: ['constantinople'],
      },
      {
        ref: 'SSTR 52.3',
        names: 'siege of Constantinople',
        text: 'Some suppose 200.000 twice told is meant, and then following some historians, find that number of Turkish warriors in the siege of Constantinople.',
        shares: ['constantinople'],
      },
      {
        ref: 'SSTR 54.2',
        names: 'Mahomet',
        text: 'Mahomet was satisfied with the answer to his first question, which he eagerly pressed on the artist,—“Am I able to cast a cannon capable',
      },
      {
        ref: 'SSTR 55.1',
        names: 'Mahomet',
        text: 'The great cannon of Mahomet has been separately noticed; an important and visible object in the history of the times; but that enormous engine',
      },
      {
        ref: 'SSTR 56.1',
        names: 'city was finally overcome',
        text: 'fire-arms and cannon, as the instrumentality 57 by which the city was finally overcome is so illustrative of the text, that one can hardly',
      },
      {
        ref: 'PREX2 162.1',
        names: 'subversion of the eastern',
        text: 'that fell on apostate Christendom, and finally led to the subversion of the eastern empire.”',
        shares: ['byzantine-empire'],
        cites: 'Justin',
      },
      {
        ref: 'PREX2 168.4',
        names: 'fall of the eastern',
        text: 'of his religion, involve the causes of the decline and fall of the eastern empire; and our eyes are curiously intent on one of',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'PREX2 183.2',
        names: 'Mahomet II',
        text: 'died, and was succeeded in the empire, in 1451, by Mahomet II., who set his heart on Constantinople, and determined to make it a',
      },
      {
        ref: 'PREX2 183.3',
        names: 'siege of Constantinople',
        text: 'The arms and mode of warfare by which the siege of Constantinople was to be overthrown, and held in subjection were distinctly noticed by the revelator.—l.',
        shares: ['constantinople'],
      },
      {
        ref: 'PREX2 183.5',
        names: 'siege of Constantinople',
        text: 'Some suppose 200,000 twice told is meant, and then following some historians, find that number of Turkish warriors in the siege of Constantinople.',
        shares: ['constantinople'],
      },
      {
        ref: 'PREX2 185.2',
        names: 'Mahomet',
        text: 'Mahomet was satisfied with the answer to his first question, which he eagerly pressed on the artist,—“Am I able to cast a cannon capable',
        cites: 'Daubuz',
      },
      {
        ref: 'PREX2 187.1',
        names: 'Mahomet',
        text: 'The great cannon of Mahomet has been separately noticed; an important and visible object in the history of the times; but that enormous engine',
      },
      {
        ref: 'PREX2 188.1',
        names: 'city was finally overcome',
        text: 'gunpowder, fire-arms and cannon, as the instrumentality by which the city was finally overcome, is so illustrative of the text, that one can hardly',
      },
      {
        ref: 'MWV2 119.2',
        names: 'downfall of the Greek',
        text: 'or Turkish empire was first established in Bithynia, until the downfall of the Greek or Eastern Empire, when the Turks took Constantinople, was five',
      },
      {
        ref: 'MWV2 121.2',
        names: 'Mahomet II',
        text: 'of the fact is, that the history informs us that Mahomet II, came against Constantinople about the year A. D. 1450, with 122 an',
      },
      {
        ref: 'MWV2 122.1',
        names: 'taking of Constantinople',
        text: 'that guns were first used by the Turks at the taking of Constantinople, they having one single cannon that took 70 yoke of oxen',
        shares: ['constantinople'],
      },
      {
        ref: 'PSC 155.1',
        names: '1453',
        text: 'This they effected, A. D. 1453, four years after the emperor obtained permission to ascend the throne.',
        dated: {
          words: 'A. D. 1453',
          year: {
            year: 1453,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 273.2',
        names: 'subversion of the eastern',
        text: 'that fell on apostate Christendom, and finally led to the subversion of the eastern empire.',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'SOT1 283.4',
        names: 'fall of the eastern',
        text: 'of his religion, involve the causes of the decline and fall of the eastern empire; and our eyes are curiously intent on one of',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'SOT1 328.2',
        names: 'fall of Constantinople',
        text: 'But still a century elapsed before the fall of Constantinople.',
      },
      {
        ref: 'SOT1 329.6',
        names: 'fall of Constantinople',
        text: 'lane, the fall of Constantinople was delayed about fifty years.',
      },
      {
        ref: 'SOT1 329.7',
        names: 'fall of Constantinople',
        text: 'is an everlasting memorial of his captivity ; and the fall of Constantinople was indefinitely delayed, and the doubt must have arisen in the',
      },
      {
        ref: 'SOT1 330.5',
        names: 'Mahomet II',
        text: 'For by the same authority, with all concurrent history, we learn, that on the 9th of February 1451, Mahomet II., the conqueror of Constantinople',
      },
      {
        ref: 'SOT1 331.3',
        names: 'Mahomet',
        text: 'an army the Asiatic provinces; but after humbling the pride, Mahomet accepted the submission of the Caramanian, that he might not be diverted by',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 331.4',
        names: 'Mahomet',
        text: 'subsequent paragraph is titled in the margin, hostile intentions of Mahomet, 1451:-as the deliverance of the caliph of Bagdad by the first Turkish king',
      },
      {
        ref: 'SOT1 333.6',
        names: '1453',
        text: 'A. D. 1453',
        dated: {
          words: 'A. D. 1453',
          year: {
            year: 1453,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 334.4',
        names: 'siege of Constantinople',
        text: 'and the elucidation of the subsequent predictions descriptive of the siege of Constantinople and the subversion of the eastern empire, may, as well as',
        shares: ['constantinople'],
      },
      {
        ref: 'SOT1 334.6',
        names: 'Mahomet',
        text: '“ Mahomet II. though the proudest of men, could stoop from ambition to the basest arts of dissimulation and deceit.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 335.3',
        names: 'present Ottoman',
        text: 'Return, and inform your king, that the present Ottoman is far different from his predecessors; that his resolutions surpass their wishes; and that he performs more than they could resolve.',
        shares: ['ottoman-empire'],
      },
      {
        ref: 'SOT1 335.4',
        names: 'Mahomet',
        text: 'Mahomet himself pressed and directed the work with indefatigable ardour.',
      },
      {
        ref: 'SOT1 335.5',
        names: 'Mahomet',
        text: 'to have been altogether a stranger to the breast of Mahomet the second, when his work too was to be done.',
      },
      {
        ref: 'SOT1 336.2',
        names: 'Mahomet',
        text: 'In Mahomet, that sentiment was inflamed by the ardour of his youth and temper.',
      },
      {
        ref: 'SOT1 336.3',
        names: 'Mahomet',
        text: 'While Mahomet threatened the capital of the East, the Greek emperor implored with fervent prayers the assistance of earth and heaven.',
      },
      {
        ref: 'SOT1 337.4',
        names: 'Mahomet',
        text: 'maintained a Christian fortress in the heart of the Ottoman empire.—Mahomet began to meditate a retreat, and the siege would have been speedily raised',
      },
      {
        ref: 'SOT1 338.2',
        names: 'Galata',
        text: 'suburb of Galata, their free passage or total destruction must depend upon the option of the Genoese.',
      },
      {
        ref: 'SOT1 338.4',
        names: 'Mahomet',
        text: 'Mahomet II.',
      },
      {
        ref: 'SOT1 339.2',
        names: 'gate of St. Romanus',
        text: 'THE OTTOMAN CANNON; many breaches were opened; and near the gate of St. Romanus, four towers had been levelled with the ground.',
      },
      {
        ref: 'SOT1 339.3',
        names: 'Mahomet',
        text: 'Though only a few days before Mahomet had begun to meditate a retreat, and the siege would have been speedily raised if the advice',
      },
      {
        ref: 'SOT1 339.4',
        names: '1453',
        text: 'The siege commenced on the 6th of April 1453.',
        dated: {
          words: '1453',
          year: {
            year: 1453,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 340.5',
        names: 'Mahomet',
        text: 'The avarice of Mahomet might have been satisfied with an annual sum of one hundred thousand ducats; but his ambition grasped the capital of',
      },
      {
        ref: 'SOT1 340.6',
        names: 'Mahomet',
        text: 'Mahomet, says Sir Paul Rycaut, resolved to continue the siege.',
        cites: 'Rycaut',
      },
      {
        ref: 'SOT1 341.3',
        names: 'Mahomet',
        text: 'and general attack, the military judgment and astrological knowledge of Mahomet advised him to expect the morning, the memorable twenty-ninth of May, in the',
        cites: 'Rycaut',
      },
      {
        ref: 'SOT1 341.4',
        names: 'Constantinople was irretrievably',
        text: 'Constantinople was irretrievably subdued. “ Her empire,” says Gibbon, “ was only subverted by the Latins; her religion was trampled in the dust by the Moslem conquerors.',
        shares: ['constantinople'],
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 342.2',
        names: 'siege of Constantinople',
        text: 'The whole mass of the Turkish powers at the siege of Constantinople, is magnified by Ducas, Chalcondyles, and Leonard of Chios, to the amount',
        shares: ['constantinople'],
      },
      {
        ref: 'SOT1 344.5',
        names: 'Mahomet',
        text: 'Mahomet was satisfied with the answer to his first question, which he eagerly pressed on the artist, Am I able to cast a cannon',
      },
      {
        ref: 'SOT1 345.3',
        names: 'Mahomet',
        text: 'The great cannon of Mahomet has been separately noticed; an important and visible object in the history of the times; but that enormous engine',
      },
      {
        ref: 'SOT1 346.4',
        names: 'Latin renegado',
        text: 'part to be killed, which the Saracens never could effect, a Latin renegado, but be it remembered, an ill-requited engineer, if not a starved mechanic, passed',
      },
      {
        ref: 'SOT1 347.3',
        names: 'siege of Constantinople',
        text: 'A circumstance that distinguishes the siege of Constantinople is the reunion of the ancient and modern artillery.',
        shares: ['constantinople'],
      },
      {
        ref: 'SOT1 348.2',
        names: 'Mahomet',
        text: 'and general attack, the military judgment and astrological knowledge of Mahomet advised him to expect the morning, the memorable twenty-ninth of May, in the',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 352.3',
        names: 'twenty-ninth of May',
        text: 'From the first hour of the memorable twenty-ninth of May, disorder and rapine prevailed in Constantinople, till the eighth hour of the same day',
      },
      {
        ref: 'SOT1 353.2',
        names: 'Mahomet the Second',
        text: 'ment of idolatry, Mahomet the Second passed in triumph through the gate of St. Romanus.',
      },
      {
        ref: 'SOT1 355.2',
        names: 'taking of Constantinople',
        text: 'Half a century expired from the taking of Constantinople to the beginning of the Reformation ; and how lamentable is it still, notwithstanding the',
        shares: ['constantinople'],
      },
      {
        ref: 'SOT1 357.5',
        names: 'siege of Constantinople',
        text: 'elevated to the popedom, during the very time of the siege of Constantinople, instead of repenting of the works of the hands of his',
        shares: ['constantinople'],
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
        ref: 'SOT1 357.5',
        names: 'Callistus III',
        text: 'same authority, and from the same page, it appears, that Callistus III., who was elevated to the popedom, during the very time of the',
      },
      {
        ref: 'SOT1 357.6',
        names: 'Sixtus IV',
        text: 'Sixtus IV., by two decrees, granted indulgences to those who should celebrate the feast of the conception, and say the office composed by Nogarol',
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
        ref: 'DAR 4.1',
        names: 'Luther',
        text: 'system of literal interpretation, used by such men as Tyndale, Luther, and all the Reformers, and furnishing the basis for every advance step which',
      },
      {
        ref: 'DAR 139.1',
        names: 'Luther',
        text: 'Luther having said that the church (meaning the true church) never burned heretics, Bellarmine, understanding it of the Romish Church, made answer: “This argument',
      },
      {
        ref: 'DAR 263.5',
        names: 'Luther',
        text: 'The great Reformation by Luther and his co-workers furnished the help here foretold.',
      },
      {
        ref: 'DAR 490.1',
        names: 'Luther',
        text: 'Paul reasoned of a Judgment to come, indefinitely future; and Luther placed it at least three hundred years off from his day.',
      },
      {
        ref: 'DAR 518.2',
        names: 'Luther',
        text: 'God raised up the noble Luther and his colaborers to expose the true character of the papacy, and break the power with which superstition',
      },
      {
        ref: 'DAR 536.3',
        names: 'Luther',
        text: 'A short time before the great Reformation in the days of Martin Luther, not four hundred years ago, this Western Hemisphere was discovered.',
      },
      {
        ref: 'DAR 548.3',
        names: 'Luther',
        text: 'own part, I wait to see the day when a Luther shall spring up in this country, who shall found a great American Catholic',
      },
      {
        ref: 'DAR 548.4',
        names: 'a Luther',
        text: 'be seen, not, indeed, raised up through the instrumentality of a Luther, but rather through the operation of the same spirit that inspired a',
      },
      {
        ref: 'DAR 560.1',
        names: 'Luther',
        text: 'kept this day had the mark of the beast; then Luther, Whitefield, the Wesleys, and all who have done a good and noble work',
      },
      {
        ref: 'DAR 589.1',
        names: 'Luther',
        text: 'seem disposed to make quite a determined stand, claiming that Luther and his colaborers gave the first message, and that the two following messages',
      },
      {
        ref: 'DAR 603.4',
        names: 'Lutheran',
        text: 'Church is the established church of Russia and Greece; the Lutheran Church is the established church of Prussia, Holland, Sweden, Norway, and a part',
      },
      {
        ref: 'DAR 664.2',
        names: 'Lutheran',
        text: 'The Lutheran, the Presbyterian, and the Episcopalian churches are all branches of the [Roman] Catholic.',
      },
      {
        ref: 'DAR 741.3',
        names: 'Luther',
        text: 'Martin Luther, the greatest of reformers, was born in Saxony, in 1483.',
      },
      {
        ref: 'DAR 741.4',
        names: 'Luther',
        text: 'Philip Melanchthon, the famous reformer and friend of Luther, was born in the grand duchy of Baden in 1497.',
      },
      {
        ref: 'DAR 742.1',
        names: 'Luther',
        text: 'Ulric Zwingli, whose name in the annals of Protestant reformers ranks second only to that of Luther, was born in 1484.',
        dated: {
          words: '1484',
          year: {
            year: 1484,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 239.2',
        names: 'Luther',
        text: 'Huss and Jerome in Bohemia lifted their voices against papal dogmas, and later Luther, the German monk, proclaimed liberty of conscience and salvation alone by faith in Jesus Christ.',
        cites: 'Jerome',
      },
      {
        ref: 'SDP 239.3',
        names: 'Luther',
        text: 'Luther was assisted in his',
      },
      {
        ref: 'SDP 252.1',
        names: 'Luther',
        text: 'In the days of Luther and the Reformers the stream widened, and again the light flashed like streaks of lightning, piercing the darkness.',
      },
      {
        ref: 'SSP 67.1',
        names: 'Luther',
        text: 'morning star arises, so the early Reformers, from Wycliffe to Luther and his contemporaries, opened the Scriptures, and the first rays of light brought',
      },
      {
        ref: 'SSP 71.1',
        names: 'Luther',
        text: 'In the days of Luther, Germany and the other countries of Europe, had an opportunity to develop this twofold nature of Protestantism.',
      },
      {
        ref: 'SSP 74.1',
        names: 'Luther',
        text: 'As Luther found in Christ a Saviour',
      },
      {
        ref: 'SSP 234.1',
        names: 'Luther',
        text: 'The Reformation, in which Luther played such an important part, was more far reaching in its results than its most sanguine advocates could imagine',
      },
      {
        ref: 'SSP 306.2',
        names: 'Luther',
        text: 'Wycliffe, Huss, Jerome, Luther, Melanchthon,-these, and hundreds of others, God used as a mouthpiece to proclaim the impending fall of Rome.',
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
        ref: 'DAR 740.3',
        names: 'Zwingli',
        text: 'monks, but his attention being directed to the writings of Zwingli, after a diligent study of the Scriptures, he became a zealous advocate of',
      },
      {
        ref: 'DAR 742.1',
        names: 'Zwingli',
        text: 'Ulric Zwingli, whose name in the annals of Protestant reformers ranks second only to that of Luther, was born in 1484.',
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
        ref: 'SOT1 357.6',
        names: 'Alexander VI',
        text: 'Alexander VI., the last pope of the fifteenth century, having become the head of the church by bribery and largesses to the cardinals of',
      },
      {
        ref: 'SOT1 360.2',
        names: 'Alexander VI',
        text: 'could have admitted of a deeper stain, the debaucheries of Alexander VI. would have tinged it.',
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
        ref: 'DAR 531.4',
        names: 'New World',
        text: 'For a young and rising power at that epoch, we are obliged to turn our eyes to the New World.',
      },
      {
        ref: 'DAR 536.3',
        names: 'Hemisphere was discovered',
        text: 'A short time before the great Reformation in the days of Martin Luther, not four hundred years ago, this Western Hemisphere was discovered.',
      },
      {
        ref: 'SDP 246.1',
        names: 'discovery of America',
        text: 'The discovery of America was due to the closing of the eastern passage to the rich islands of the Indian Ocean by the Mohammedans in Constantinople and',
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
        ref: 'DAR 4.1',
        names: 'Tyndale',
        text: 'the system of literal interpretation, used by such men as Tyndale, Luther, and all the Reformers, and furnishing the basis for every advance step',
      },
      {
        ref: 'DAR 739.1',
        names: 'Tyndale',
        text: 'William Tyndale, an eminent English divine, was born about 1484.',
      },
      {
        ref: 'DAR 740.4',
        names: 'Tyndale',
        text: 'the English factory at Antwerp, where he became acquainted with Tyndale and Coverdale, and by their aid published a complete English version of the',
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
        ref: 'DAR 741.3',
        names: 'Augsburg',
        text: 'The confession of Augsburg, the standard of their faith, was then drawn up.',
      },
      {
        ref: 'DAR 741.4',
        names: 'Melanchthon',
        text: 'Philip Melanchthon, the famous reformer and friend of Luther, was born in the grand duchy of Baden in 1497.',
      },
      {
        ref: 'SDP 239.3',
        names: 'Melanchthon',
        text: '240 work of reform by Melanchthon, the noted teacher in Wittenberg.',
      },
      {
        ref: 'SSP 306.2',
        names: 'Melanchthon',
        text: 'Wycliffe, Huss, Jerome, Luther, Melanchthon,-these, and hundreds of others, God used as a mouthpiece to proclaim the impending fall of Rome.',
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
        ref: 'DAR 739.2',
        names: 'Henry VIII',
        text: 'He was also a servile adherent of Henry VIII.',
      },
      {
        ref: 'DAR 739.3',
        names: 'Henry VIII',
        text: 'Henry VIII, being pleased with his discourses, made him bishop of Worcester; but being opposed to some of the king’s measures, Latimer finally resigned.',
      },
      {
        ref: 'DAR 740.1',
        names: 'Henry VIII',
        text: 'John Bradford was born in the first part of the reign of Henry VIII.',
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
        ref: 'DAR 605.1',
        names: 'Geneva',
        text: 'Witness the burning of Michael Servetus by the Protestants of Geneva with John Calvin at their head.',
      },
      {
        ref: 'DAR 742.2',
        names: 'Calvinists',
        text: 'John Calvin, an eminent reformer, and founder of the religious sect known as Calvinists, was born in 1509.',
        dated: {
          words: '1509',
          year: {
            year: 1509,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 742.3',
        names: 'Geneva',
        text: 'Thence he went to Geneva, where he was much esteemed by Calvin, to whose doctrines he was much attached.',
      },
      {
        ref: 'DAR 743.2',
        names: 'Calvinistic',
        text: 'Having differed from the Wesleys in some belief, they finally separated, which gave rise to the two classes, Calvinistic and Wesleyan Methodists.',
      },
      {
        ref: 'DAR 743.3',
        names: 'Geneva',
        text: 'He was of noble birth, and was educated at the university of Geneva.',
      },
      {
        ref: 'SSP 78.1',
        names: 'Geneva',
        text: 'Gaussen, finding that many mature minds claimed that prophecy could not be interpreted, gave the message of the soon coming of Christ to the children of Geneva.',
      },
    ],
    context:
      "John Calvin was a French lawyer's son, trained in law and the new humanist learning, who joined the reform about 1533 and had to flee France. In 1536 he published at Basel the first edition of his Institutes of the Christian Religion, the most widely read statement of Protestant teaching, and the same year was drawn into the reform of Geneva. Expelled in 1538, he spent three years at Strasbourg ministering to French refugees and taking part in the colloquies with Catholic theologians, then returned to Geneva in 1541 and led its church until his death in 1564. His academy trained preachers for France, the Netherlands, Scotland and England, and the Reformed churches that followed his teaching came to be called Calvinist.",
    references: [
      {
        title: 'John Calvin',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_Calvin',
        read: '2026-12-21',
        note: 'Backs the context of John Calvin and Geneva, 1509 AD–1564 AD.',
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
        ref: 'DAR 605.1',
        names: 'Servetus',
        text: 'Witness the burning of Michael Servetus by the Protestants of Geneva with John Calvin at their head.',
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
        ref: 'DAR 136.3',
        names: 'Venetian prelate',
        text: 'A Venetian prelate in the fourth session of the Lateran, addressed the pope as follows: “Thou art our Shepherd, our Physician, in short, a second God upon earth.”',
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
    ],
    differs: [],
  },
  {
    id: 'balboa',
    name: 'Balboa reaches the Pacific',
    kind: 'person',
    when: {
      from: {
        year: 1513,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 535.2',
        names: 'Balboa',
        text: 'thence Cortez departed for Mexico, De Soto for the Mississippi, Balboa for the Pacific, and Pizarro for Peru.',
      },
    ],
    context:
      'Vasco Núñez de Balboa was a Spanish explorer and governor who came to the New World in 1500. In 1510 he founded Santa María la Antigua del Darién, the first lasting European settlement on the American mainland. In 1513 he crossed the Isthmus of Panama and became the first European to come upon the Pacific Ocean from the Americas.',
    references: [
      {
        title: 'Vasco Núñez de Balboa',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vasco_N%C3%BA%C3%B1ez_de_Balboa',
        read: '2026-12-21',
        note: 'Backs the context of Balboa reaches the Pacific, 1513 AD.',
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
        ref: 'DAR 742.3',
        names: 'John Knox',
        text: 'John Knox, the celebrated Scotch reformer, was born in 1505, and was educated at St. Andrew’s University.',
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
    ],
    differs: [
      {
        pioneer: 'Smith writes that John Knox was born in 1505 (DAR 742.3).',
        reference:
          'His birth is not recorded; historians put it between 1505 and 1515, and usually give about 1514.',
      },
    ],
  },
];
