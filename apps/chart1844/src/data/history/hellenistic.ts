import type { HistoryRecord } from './schema.ts';

/** The records of history from Alexander to Actium: Grecia, the Seleucids and Ptolemies, and the rise of Rome. */
export const hellenistic: ReadonlyArray<HistoryRecord> = [
  {
    id: 'bessus',
    name: 'Bessus and Nabarzanes',
    kind: 'person',
    when: {
      from: {
        year: 330,
        era: 'BC',
      },
      to: {
        year: 329,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 54.3',
          by: 'Uriah Smith',
          text: 'At length two traitors, Bessus and Nabarzanes, seized the unfortunate prince, shut him up in a close cart, and fled with him as their prisoner toward Bactria.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
    ],
    context:
      'Bessus was the Persian satrap of Bactria and Nabarzanes a high officer of Darius III. After Gaugamela they seized the fleeing king and, as Alexander closed in, in 330 BC stabbed him and left him dying. Bessus proclaimed himself king as Artaxerxes V, but he was handed over to Alexander in 329 BC and put to death; Nabarzanes surrendered and was pardoned.',
    references: [
      {
        title: 'Bessus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Bessus',
        read: '2026-12-21',
        note: 'Backs the context of Bessus and Nabarzanes, 330 BC–329 BC.',
      },
      {
        title: 'Nabarzanes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nabarzanes',
        read: '2026-12-21',
        note: 'Backs the context of Bessus and Nabarzanes, 330 BC–329 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'alexander-india',
    name: "Alexander's campaign in India",
    kind: 'invasion',
    when: {
      from: {
        year: 327,
        era: 'BC',
      },
      to: {
        year: 325,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 52.2',
          by: 'Uriah Smith',
          text: 'subdued all the East from the AEgean Sea to the River Indus, and thus erected the most extensive 53 empire that up to that',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 286.4',
          by: 'Alexander Keith',
          text: 'in the career of victory to the banks of the Indus and the summit of the Pyrenees; when they had repeatedly tried the edge',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'In 327 BC Alexander crossed the Hindu Kush into the Indus valley, and in 326 he defeated King Porus at the Hydaspes river. When he wanted to press on to the Ganges, his exhausted army mutinied at the Hyphasis and he turned back. He sailed down the Indus and led part of the army home through the Gedrosian desert, where many died, reaching Persia in 324 BC.',
    references: [
      {
        title: 'Indian campaign of Alexander the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Indian_campaign_of_Alexander_the_Great',
        read: '2026-12-21',
        note: "Backs the context of Alexander's campaign in India, 327 BC–325 BC.",
      },
    ],
    differs: [],
  },
  {
    id: 'roxana',
    name: 'Roxana and Alexander IV',
    kind: 'person',
    when: {
      from: {
        year: 327,
        era: 'BC',
      },
      to: {
        year: 310,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 147.3',
          by: 'Uriah Smith',
          text: 'It is also very remarkable that Alexander’s son by Roxana was named Alexander AEgus, or the son of the goat; and some of Alexander’s',
        },
        prophecy: {
          verse: 'Daniel 8:5',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 150.1',
          by: 'Uriah Smith',
          text: 'By him, and Alexander’s infant sons, Alexander AEgus and Hercules, the name and show of the Macedonian empire were for a time sustained; but',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
    ],
    context:
      "Roxana was a Bactrian noblewoman whom Alexander married in 327 BC. Her son, Alexander IV, was born after his father's death in 323 and named joint king with Alexander's half-brother Philip Arrhidaeus, but the generals ruled. Cassander held mother and son captive in Macedon and had both murdered about 310 BC, ending the house of Alexander.",
    references: [
      {
        title: 'Roxana',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roxana',
        read: '2026-12-21',
        note: 'Backs the context of Roxana and Alexander IV, 327 BC–310 BC.',
      },
      {
        title: 'Alexander IV of Macedon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Alexander_IV_of_Macedon',
        read: '2026-12-21',
        note: 'Backs the context of Roxana and Alexander IV, 327 BC–310 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'alexander-death',
    name: "Alexander's death at Babylon",
    kind: 'fall',
    when: {
      from: {
        year: 323,
        era: 'BC',
        date: '06-10',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 273.3',
          by: 'Uriah Smith',
          text: 'for these powers other than those which shortly after the death of Alexander, constituted respectively the southern and northern divisions of his empire.',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 185.2',
          by: 'S. N. Haskell',
          text: 'It was while in Babylon, directing affairs in that ancient Eastern capital, that Alexander died, probably as a result of intemperance and excess.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Alexander died in Nebuchadnezzar's old palace at Babylon on 10 or 11 June 323 BC, after a fever of some days that followed heavy drinking at a banquet. Ancient writers suspected poison, and modern ones suggest malaria or typhoid. He left a half-brother of weak mind and an unborn son, and his generals divided the rule, beginning forty years of wars among the successors.",
    references: [
      {
        title: 'Death of Alexander the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Death_of_Alexander_the_Great',
        read: '2026-12-21',
        note: "Backs the context of Alexander's death at Babylon, 323 BC.",
      },
    ],
    differs: [],
    landmark: 'alexander-dies',
  },
  {
    id: 'diadochi-division',
    name: "The division of Alexander's empire (Ipsus)",
    kind: 'other',
    when: {
      from: {
        year: 323,
        era: 'BC',
      },
      to: {
        year: 301,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 59.1',
          by: 'Uriah Smith',
          text: 'four heads of the leopard of chapter 7, and the four horns of the goat of chapter 8.',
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
          ref: 'DAR 117.3',
          by: 'Uriah Smith',
          text: 'Cassander had Macedon and Greece in the west; Lysimachus had Thrace and the parts of Asia on the Hellespont and Bosporus in the north',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
        cites: 'Rollin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 149.3',
          by: 'Uriah Smith',
          text: 'the great horn was broken; and for it came up four notable ones toward the four winds of heaven.',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 151.3',
          by: 'Uriah Smith',
          text: 'The little horn came out of one of the four horns of the goat.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 180.2',
          by: 'Uriah Smith',
          text: 'Now that being broken, whereas four stood up for it, four kingdoms shall stand up out of the nation, but not in his power.',
        },
        prophecy: {
          verse: 'Daniel 8:20',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 223.1',
          by: 'Uriah Smith',
          text: 'stand up, his kingdom shall be broken, and shall be divided toward the four winds of heaven; and not to his posterity, nor according',
        },
        prophecy: {
          verse: 'Daniel 11:3',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 224.2',
          by: 'Uriah Smith',
          text: 'Alexander’s empire was divided, the different portions lay toward the four winds of heaven, west, north, east, and south; these divisions of course to',
        },
        prophecy: {
          verse: 'Daniel 11:5',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 480.1',
          by: 'Uriah Smith',
          text: 'And the sixth angel sounded, and I heard a voice from the four horns of the golden altar which is before God, 14.',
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
          ref: 'DAR 532.2',
          by: 'Uriah Smith',
          text: 'The four parts of the great image of Daniel 2 represent four kingdoms, — Babylon, or Chaldea, Medo-Persia, Greece, and Rome.',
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
          ref: 'DAR 726.3',
          by: 'Uriah Smith',
          text: 'his angels, Gather together unto me my elect from the four winds of heaven.',
        },
        prophecy: {
          verse: 'Revelation 22:20',
          symbol: 'The river and tree of life',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 89.2',
          by: 'S. N. Haskell',
          text: '90 Daniel seven by the four winds of heaven which strove upon the great sea.',
        },
        prophecy: {
          verse: 'Daniel 7:1',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 92.1',
          by: 'S. N. Haskell',
          text: 'It also had four heads, which symbolized the division of Alexander’s empire after his death, when his four generals took his kingdom and dominion was given to them.',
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
          ref: 'SDP 92.3',
          by: 'S. N. Haskell',
          text: 'stand up, his kingdom shall be broken, and shall be divided toward the four winds of heaven; and not to his posterity, nor according',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 108.4',
          by: 'S. N. Haskell',
          text: '“When he was strong, the great horn was broken, and for it came up four notable ones toward the four winds of heaven.”',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 114.3',
          by: 'S. N. Haskell',
          text: 'Now that being broken, whereas four stood up for it, four kingdoms shall stand up out of the nation, but not in his power.',
        },
        prophecy: {
          verse: 'Daniel 8:13',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 179.3',
          by: 'S. N. Haskell',
          text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 188.1',
          by: 'S. N. Haskell',
          text: 'should hold Egypt; Seleucus should take Syria and the east; Lysimachus had Thrace and Asia Minor, and Cassander was located in Greece.',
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
          ref: 'SDP 188.2',
          by: 'S. N. Haskell',
          text: 'In 281 B. C., after intrigues too numerous to mention, Seleucus met Lysimachus and slew him in battle.',
        },
        prophecy: {
          verse: 'Daniel 11:4',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'of the sixth trumpet a voice was heard from the four horns of the altar,-the altar before which Christ offers the prayers of saints,-saying',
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
          ref: 'SSTR 50.2',
          by: 'James White',
          text: 'Verse 13: “And the sixth angel sounded, and I heard a voice from the four horns of the golden altar which is before God.”',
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
          ref: 'SSTR 50.5',
          by: 'James White',
          text: 'This command came from the four horns of the golden alter which is before God.',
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
          ref: 'PREX2 181.3',
          by: 'Josiah Litch',
          text: 'Verse 13: “And the sixth angel sounded, and I heard a voice, from the four horns of the golden altar which is before God.”',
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
          ref: 'PREX2 182.1',
          by: 'Josiah Litch',
          text: 'This command came from the four horns of the golden altar which is before God.',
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
          ref: 'MWV2 120.2',
          by: 'William Miller',
          text: 'sixth angel sounded, and I heard a voice from the four horns of the golden altar which is before God,” 14th verse, “Saying to',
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
          text: 'The sixth trumpet sounded; and a voice from the four horns of the golden altar which is before God, said to the sixth angel',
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
          text: 'sixth angel sounded, and I heard a voice from the four horns of the golden altar which is before God, saying to the sixth',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
    ],
    context:
      "After Alexander's death in 323 BC his generals, the Diadochi, fought for his empire for over twenty years. At Ipsus in Phrygia in 301 BC Seleucus, Lysimachus and Cassander defeated Antigonus, who died there, and his lands were shared out. The empire was then held in four main parts: Cassander had Macedon and Greece, Lysimachus Thrace and much of Asia Minor, Seleucus Syria and the East, and Ptolemy Egypt. Within twenty years Lysimachus's kingdom was absorbed, leaving three great Hellenistic monarchies.",
    references: [
      {
        title: 'Diadochi',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Diadochi',
        read: '2026-12-21',
        note: "Backs the context of The division of Alexander's empire (Ipsus), 323 BC–301 BC.",
      },
      {
        title: 'Battle of Ipsus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Ipsus',
        read: '2026-12-21',
        note: "Backs the context of The division of Alexander's empire (Ipsus), 323 BC–301 BC.",
      },
      {
        title: 'Battle of Ipsus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Ipsus',
        read: '2026-12-21',
        note: "Backs the context of The division of Alexander's empire (Ipsus), 323 BC–301 BC.",
      },
    ],
    differs: [],
    landmark: 'four-kingdoms-301',
  },
  {
    id: 'philip-arrhidaeus',
    name: 'Philip III Arrhidaeus',
    kind: 'reign',
    when: {
      from: {
        year: 323,
        era: 'BC',
      },
      to: {
        year: 317,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 150.1',
          by: 'Uriah Smith',
          text: 'It was finally agreed, after a seven days’ contest, that his natural brother, Philip Aridaeus, should be declared king.',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
    ],
    context:
      "Philip Arrhidaeus was a half-brother of Alexander the Great, said to be of weak mind, whom the Macedonian army proclaimed king after Alexander's death in 323 BC, jointly with the infant Alexander IV. The regents and generals governed in their names while they fought each other. In 317 BC Olympias, Alexander's mother, had him put to death.",
    references: [
      {
        title: 'Philip III of Macedon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Philip_III_of_Macedon',
        read: '2026-12-21',
        note: 'Backs the context of Philip III Arrhidaeus, 323 BC–317 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'seleucids',
    name: 'Seleucid kingdom',
    kind: 'power',
    when: {
      from: {
        year: 312,
        era: 'BC',
      },
      to: {
        year: 63,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 150.1',
          by: 'Uriah Smith',
          text: 'from whom came the line of kings known as the “Seleucidae,” so famous in history; and (4) Ptolemy, son of Lagus, who had Egypt',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 151.4',
          by: 'Uriah Smith',
          text: 'over the Syrian portion of Alexander’s empire, thus constituting the Syrian horn of the goat, until that country was conquered by the Romans, twenty-six',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 225.4',
          by: 'Uriah Smith',
          text: 'Especially was this the case with Ptolemy Philadelphus, the second king of Egypt, and Antiochus Theos, third king of Syria.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 231.3',
          by: 'Uriah Smith',
          text: '“Antiochus, king of Syria, and Philip, king of Macedonia, during the reign of Ptolemy Philopater, had discovered the strongest zeal for the interests of',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
        cites: 'Rollin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 245.1',
          by: 'Uriah Smith',
          text: 'The Jews, being grievously oppressed by the Syrian kings, sent an embassy to Rome, to solicit the aid of the Romans, and to join',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 202.3',
          by: 'S. N. Haskell',
          text: 'heir to the throne of Egypt, and the kings of Macedon and Syria planned his overthrow and the division of his empire.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "The Seleucid kingdom was founded by Seleucus I, who won Babylon in 312 BC and later most of Alexander's Asian conquests, ruling from Antioch in Syria. It fought the Ptolemies of Egypt in six Syrian Wars for Palestine, which it finally won in 200 BC. Defeated by Rome in 190 BC and losing its eastern provinces to the Parthians, it shrank to Syria and was annexed by Pompey in 63 BC. Smith reads its kings as the king of the north of Daniel 11.",
    references: [
      {
        title: 'Seleucid Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Seleucid_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Seleucid kingdom, 312 BC–63 BC.',
      },
      {
        title: 'Seleucid kingdom',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Seleucid-kingdom',
        read: '2026-12-21',
        note: 'Backs the context of Seleucid kingdom, 312 BC–63 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'ptolemies',
    name: 'Ptolemaic kingdom of Egypt',
    kind: 'power',
    when: {
      from: {
        year: 305,
        era: 'BC',
      },
      to: {
        year: 30,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 150.1',
          by: 'Uriah Smith',
          text: 'of Lagus, who had Egypt, and from whom sprang the “Lagidae.”',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 225.4',
          by: 'Uriah Smith',
          text: 'There were frequent wars between the kings of Egypt and Syria.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 227.1',
          by: 'Uriah Smith',
          text: 'kept for some years afterward by the garrisons of the kings of Egypt.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 274.3',
          by: 'Uriah Smith',
          text: 'Egypt, the land of the Pharaohs and the Ptolemies, would be a noble field for new triumphs.” — White’s History of France, p. 469.',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 197.2',
          by: 'S. N. Haskell',
          text: 'with the design of swallowing the entire dominion of the Ptolemies, But the Most High ruleth in the kingdoms of men, and Antiochus was',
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
          ref: 'SDP 211.2',
          by: 'S. N. Haskell',
          text: 'with Arsinoë, a representative of the royal family of the Ptolemies.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "The Ptolemaic kingdom was the Macedonian dynasty that ruled Egypt from Ptolemy I's coronation in 305 BC to Cleopatra's death in 30 BC, with Alexandria, its Library and Museum, as the Greek capital. The kings, all named Ptolemy, often married their sisters and took the place of the pharaohs. For a century they held Palestine, which they lost to the Seleucids in 200 BC; from then on they leaned more and more on Rome. Smith reads them as the king of the south of Daniel 11.",
    references: [
      {
        title: 'Ptolemaic Kingdom',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemaic_Kingdom',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemaic kingdom of Egypt, 305 BC–30 BC.',
      },
      {
        title: 'Ptolemaic dynasty',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Ptolemaic-dynasty',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemaic kingdom of Egypt, 305 BC–30 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'ptolemy-i',
    name: 'Ptolemy I Soter',
    kind: 'reign',
    when: {
      from: {
        year: 305,
        era: 'BC',
      },
      to: {
        year: 282,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 150.1',
          by: 'Uriah Smith',
          text: 'known as the “Seleucidae,” so famous in history; and (4) Ptolemy, son of Lagus, who had Egypt, and from whom sprang the “Lagidae.”',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 190.1',
          by: 'S. N. Haskell',
          text: 'In the days of Ptolemy Soter, many Jews flocked into Egypt, and those who remained in Jerusalem and Palestine imbibed many of the ideas of the Greeks.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Ptolemy, son of Lagus, a Macedonian general and friend of Alexander, took Egypt as his share after Alexander's death and seized Alexander's body for burial there. He made himself king in 305 BC and founded the dynasty that ruled Egypt for three centuries, with Alexandria as its capital, where he began the Museum and the Library. He held Palestine and Coele-Syria against his rivals. In Smith's reading he is the first king of the south of Daniel 11.",
    references: [
      {
        title: 'Ptolemy I Soter',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_I_Soter',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy I Soter, 305 BC–282 BC.',
      },
      {
        title: 'Ptolemy I Soter',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Ptolemy-I-Soter',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy I Soter, 305 BC–282 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'seleucus-i',
    name: 'Seleucus I Nicator',
    kind: 'reign',
    when: {
      from: {
        year: 305,
        era: 'BC',
      },
      to: {
        year: 281,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'In the year 294 B. C., Seleucus Nicator built the city of New Babylon in its neighborhood, and took much of the material and',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: '294 B. C.',
          year: {
            year: 294,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 117.3',
          by: 'Uriah Smith',
          text: 'Egypt, Lydia, Arabia, Palestine, and Coele-Syria in the south; and Seleucus had Syria and all the rest of Alexander’s dominions in the east.',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
        cites: 'Rollin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 150.1',
          by: 'Uriah Smith',
          text: 'the neighboring countries; (2) Lysimachus, who had Asia Minor; (3) Seleucus, who had Syria and Babylon, and from whom came the line of kings',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 151.4',
          by: 'Uriah Smith',
          text: 'From the time that Seleucus made himself king over the Syrian portion of Alexander’s empire, thus constituting the Syrian horn of the goat, until',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 223.2',
          by: 'Uriah Smith',
          text: 'The kingdom was rent into four divisions, and taken possession of by Alexander’s four ablest, or perhaps most ambitious and unprincipled generals, — Cassander, Lysimachus, Seleucus, and Ptolemy.',
        },
        prophecy: {
          verse: 'Daniel 11:3',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 224.2',
          by: 'Uriah Smith',
          text: 'Hellespont and Bosporus, which lay to the north of Palestine; Seleucus had Syria and Babylon, which lay principally to the east; and Ptolemy had',
        },
        prophecy: {
          verse: 'Daniel 11:5',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'Egypt, requiring his return home, he plundered the kingdom of Seleucus, took forty thousand talents of silver and precious vessels, and two thousand five',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 228.2',
          by: 'Uriah Smith',
          text: 'The elder of these, Seleucus, first took the throne.',
        },
        prophecy: {
          verse: 'Daniel 11:10',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 109.1',
          by: 'S. N. Haskell',
          text: 'Ptolemy had Egypt to the south; Seleucus took Syria and the eastern division; Lysimachus had Asia Minor and territory to the north; while Cassander had Greece or the western division.',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 188.1',
          by: 'S. N. Haskell',
          text: 'B. C. it was settled that Ptolemy should hold Egypt; Seleucus should take Syria and the east; Lysimachus had Thrace and Asia Minor, and',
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
          ref: 'SDP 188.2',
          by: 'S. N. Haskell',
          text: 'In 281 B. C., after intrigues too numerous to mention, Seleucus met Lysimachus and slew him in battle.',
        },
        prophecy: {
          verse: 'Daniel 11:4',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
    ],
    context:
      "Seleucus was one of Alexander's officers who after his death won Babylon in 312 BC, the start of the Seleucid era used for centuries in the East. He took the eastern provinces as far as India, helped defeat Antigonus at Ipsus in 301 BC, and founded Antioch in Syria and Seleucia on the Tigris. His Seleucid kingdom, the king of the north of Daniel 11 in Smith's reading, was the largest of the successor states. He was murdered in 281 BC by Ptolemy Ceraunus.",
    references: [
      {
        title: 'Seleucus I Nicator',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Seleucus_I_Nicator',
        read: '2026-12-21',
        note: 'Backs the context of Seleucus I Nicator, 305 BC–281 BC.',
      },
      {
        title: 'Seleucus I Nicator',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Seleucus-I-Nicator',
        read: '2026-12-21',
        note: 'Backs the context of Seleucus I Nicator, 305 BC–281 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'laodice',
    name: 'Laodice I',
    kind: 'person',
    when: {
      from: {
        year: 285,
        era: 'BC',
      },
      to: {
        year: 236,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 225.4',
          by: 'Uriah Smith',
          text: 'that Antiochus Theos should put away his former 226 wife, Laodice, and her two sons, and should marry Berenice, the daughter of Ptolemy Philadelphus.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'north, that is, of Seleucus Callinicus, who, with his mother, Laodice, reigned in Syria.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 194.1',
          by: 'S. N. Haskell',
          text: 'Antiochus put away his lawful wife, Laodice, in order to marry Berenice, and the results of this transgression of God’s law are given by the pen of inspiration.',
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
          ref: 'SDP 195.1',
          by: 'S. N. Haskell',
          text: 'Ptolemy Euergetes then returned to his own kingdom, where he outlived Antiochus Callinicus, the son of Laodice.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Laodice was the first wife of Antiochus II, put aside when he married Berenice of Egypt. When Antiochus died in 246 BC, apparently at her hands, she had Berenice and her infant son killed at Antioch so that her own son Seleucus II would reign. The murders brought Berenice's brother Ptolemy III into Syria with an army.",
    references: [
      {
        title: 'Laodice I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Laodice_I',
        read: '2026-12-21',
        note: 'Backs the context of Laodice I, c. 285 BC–236 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'library-of-alexandria',
    name: 'The library of Alexandria',
    kind: 'founding',
    when: {
      from: {
        year: 285,
        era: 'BC',
      },
      to: {
        year: 391,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 237.1',
          by: 'Uriah Smith',
          text: 'the buildings of the city took fire, and the famous Alexandrian library, containing nearly 400,000 volumes, was destroyed.',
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
          ref: 'SDP 192.1',
          by: 'S. N. Haskell',
          text: 'Ptolemy Philadelphus founded the Alexandrian Library, and it was he who encouraged the translation of the Old Testament into Greek.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "The Ptolemies made Alexandria the learned capital of the Greek world: Ptolemy I or his son Ptolemy II Philadelphus founded the Museum and its great library, which gathered hundreds of thousands of scrolls. The city's Jewish community, writing in Greek, produced the Septuagint, and the Jewish philosopher Philo explained the Scriptures as allegories of Greek philosophy. Christian teachers there, Clement and Origen, followed his method in the catechetical school of the second and third centuries. Much of the library was lost in fires and wars, from Caesar's siege of 48 BC to the destruction of the Serapeum in 391.",
    references: [
      {
        title: 'Library of Alexandria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Library_of_Alexandria',
        read: '2026-12-21',
        note: 'Backs the context of The library of Alexandria, c. 285 BC–391 AD.',
      },
      {
        title: 'Catechetical School of Alexandria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Catechetical_School_of_Alexandria',
        read: '2026-12-21',
        note: 'Backs the context of The library of Alexandria, c. 285 BC–391 AD.',
      },
      {
        title: 'Philo',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Philo',
        read: '2026-12-21',
        note: 'Backs the context of The library of Alexandria, c. 285 BC–391 AD.',
      },
      {
        title: 'Library of Alexandria',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Library-of-Alexandria',
        read: '2026-12-21',
        note: 'Backs the context of The library of Alexandria, c. 285 BC–391 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'ptolemy-ii',
    name: 'Ptolemy II Philadelphus',
    kind: 'reign',
    when: {
      from: {
        year: 283,
        era: 'BC',
      },
      to: {
        year: 246,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 225.4',
          by: 'Uriah Smith',
          text: 'Especially was this the case with Ptolemy Philadelphus, the second king of Egypt, and Antiochus Theos, third king of Syria.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'He had no sooner succeeded his 227 father, Ptolemy Philadelphus, in the kingdom of Egypt, than, burning to avenge the death of his sister',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 188.2',
          by: 'S. N. Haskell',
          text: '189 The Ptolemy who gained Egypt was surnamed Soter, or Saviour, and on his death he was succeeded by his son, Ptolemy Philadelphus.',
        },
        prophecy: {
          verse: 'Daniel 11:4',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 192.1',
          by: 'S. N. Haskell',
          text: 'Ptolemy Philadelphus founded the Alexandrian Library, and it was he who encouraged the translation of the Old Testament into Greek.',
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
          ref: 'SDP 194.1',
          by: 'S. N. Haskell',
          text: 'daughter of the king of the south [Berenice, daughter of Ptolemy Philadelphus] shall come to the king of the north [Antiochus Theos] to make',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
    ],
    context:
      'Ptolemy II, son of Ptolemy I, ruled Egypt at the height of its Hellenistic wealth, enlarging the Library and Museum of Alexandria and building the Pharos lighthouse. He fought the Seleucids in the first two Syrian Wars. To end the second he gave his daughter Berenice in marriage to Antiochus II about 252 BC, with a great dowry. Tradition credits him with ordering the Greek translation of the Law, the beginning of the Septuagint.',
    references: [
      {
        title: 'Ptolemy II Philadelphus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_II_Philadelphus',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy II Philadelphus, 283 BC–246 BC.',
      },
      {
        title: 'Ptolemy II Philadelphus',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Ptolemy-II-Philadelphus',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy II Philadelphus, 283 BC–246 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'antiochus-i',
    name: 'Antiochus I Soter',
    kind: 'reign',
    when: {
      from: {
        year: 281,
        era: 'BC',
      },
      to: {
        year: 261,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 188.2',
          by: 'S. N. Haskell',
          text: 'The Seleucus who gained the three divisions was succeeded by his son Antiochus Soter, who was killed by the Gauls in Asia Minor.',
        },
        prophecy: {
          verse: 'Daniel 11:4',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
    ],
    context:
      "Antiochus I, son of Seleucus I, ruled the Seleucid kingdom from his father's murder in 281 BC. He won the name Soter, saviour, by defeating the Gauls, or Galatians, who had invaded Asia Minor, in the so-called Elephant Battle about 275 BC, and fought the First Syrian War against Ptolemy II. He died in 261 BC; later tradition, which some modern writers follow, says he fell in battle with the Gauls.",
    references: [
      {
        title: 'Antiochus I Soter',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Antiochus_I_Soter',
        read: '2026-12-21',
        note: 'Backs the context of Antiochus I Soter, 281 BC–261 BC.',
      },
      {
        title: 'Antiochus I Soter',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Antiochus-I-Soter',
        read: '2026-12-21',
        note: 'Backs the context of Antiochus I Soter, 281 BC–261 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'berenice',
    name: 'Berenice Phernophorus',
    kind: 'person',
    when: {
      from: {
        year: 280,
        era: 'BC',
      },
      to: {
        year: 246,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 225.4',
          by: 'Uriah Smith',
          text: '226 wife, Laodice, and her two sons, and should marry Berenice, the daughter of Ptolemy Philadelphus.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'This branch out of the same root with Berenice was her brother, Ptolemy Euergetes.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 194.1',
          by: 'S. N. Haskell',
          text: 'associated; for the daughter of the king of the south [Berenice, daughter of Ptolemy Philadelphus] shall come to the king of the north [Antiochus',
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
          ref: 'SDP 195.1',
          by: 'S. N. Haskell',
          text: 'This aroused the royal house of Egypt, and a brother of Berenice, a shoot from her roots, advanced into the territory of Antiochus with a large army.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Berenice, daughter of Ptolemy II, was married to the Seleucid king Antiochus II about 252 BC to seal a peace, and was called Phernophorus, the dowry-bringer, for her great dowry. After her husband's death in 246 BC she and her young son were murdered at Antioch by agents of Laodice, the wife he had divorced, before her brother Ptolemy III could reach her. Ptolemy III avenged her by invading the Seleucid kingdom in the Third Syrian War and marching as far as the Euphrates.",
    references: [
      {
        title: 'Berenice Phernophorus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Berenice_Phernophorus',
        read: '2026-12-21',
        note: 'Backs the context of Berenice Phernophorus, c. 280 BC–246 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'punic-wars',
    name: 'Carthage and the Punic wars',
    kind: 'other',
    when: {
      from: {
        year: 264,
        era: 'BC',
      },
      to: {
        year: 146,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 471.1',
          by: 'Uriah Smith',
          text: '“‘Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 33.1',
          by: 'James White',
          text: '“Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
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
          ref: 'PREX2 164.2',
          by: 'Josiah Litch',
          text: '“‘Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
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
          ref: 'SOT1 276.4',
          by: 'Alexander Keith',
          text: '“ Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      "Carthage, a Phoenician city in today's Tunisia, ruled the western Mediterranean's trade and fought Rome in three Punic wars. In the second, Hannibal crossed the Alps and won great victories in Italy, but Rome outlasted him and won at Zama in 202 BC. In the third, Rome besieged Carthage and razed it in 146 BC, the same year it destroyed Corinth. Rome founded a new Carthage on the site a century later, which the Vandals took in 439.",
    references: [
      {
        title: 'Punic Wars',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Punic_Wars',
        read: '2026-12-21',
        note: 'Backs the context of Carthage and the Punic wars, 264 BC–146 BC.',
      },
      {
        title: 'Ancient Carthage',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ancient_Carthage',
        read: '2026-12-21',
        note: 'Backs the context of Carthage and the Punic wars, 264 BC–146 BC.',
      },
      {
        title: 'Punic Wars',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Punic-Wars',
        read: '2026-12-21',
        note: 'Backs the context of Carthage and the Punic wars, 264 BC–146 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'antiochus-ii',
    name: 'Antiochus II Theos',
    kind: 'reign',
    when: {
      from: {
        year: 261,
        era: 'BC',
      },
      to: {
        year: 246,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 225.4',
          by: 'Uriah Smith',
          text: 'Especially was this the case with Ptolemy Philadelphus, the second king of Egypt, and Antiochus Theos, third king of Syria.',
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
          ref: 'SDP 188.2',
          by: 'S. N. Haskell',
          text: 'The third in the line of Greco-Syriac kings was Antiochus Theos, who was reigning in Syria while Ptolemy Philadelphus was on the Egyptian throne.',
        },
        prophecy: {
          verse: 'Daniel 11:4',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 194.1',
          by: 'S. N. Haskell',
          text: 'Ptolemy Philadelphus] shall come to the king of the north [Antiochus Theos] to make agreements.”',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
    ],
    context:
      "Antiochus II, called Theos (god), was a Seleucid king who fought Ptolemy II in the Second Syrian War. The peace was sealed by his marriage to Ptolemy's daughter Berenice about 252 BC, for which he put away his first wife Laodice. He later went back to Laodice and died at Ephesus in 246 BC, it was said poisoned by her, setting off a war over the succession.",
    references: [
      {
        title: 'Antiochus II Theos',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Antiochus_II_Theos',
        read: '2026-12-21',
        note: 'Backs the context of Antiochus II Theos, 261 BC–246 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'septuagint',
    name: 'The Septuagint',
    kind: 'other',
    when: {
      from: {
        year: 250,
        era: 'BC',
      },
      to: {
        year: 100,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 84.2',
          by: 'Uriah Smith',
          text: 'At the end of verse 30 the Septuagint adds: “And he advanced them to be governors over all the Jews that were in his kingdom.”',
        },
        prophecy: {
          verse: 'Daniel 3:26',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 89.1',
          by: 'Uriah Smith',
          text: 'The Septuagint has the singular, the Spirit of the holy God.',
        },
        prophecy: {
          verse: 'Daniel 4:4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 119.4',
          by: 'Uriah Smith',
          text: 'The Septuagint has ἐτέθησαν (etethesan), which is defined to mean “to set, put, place; to set up; to erect.”',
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
          ref: 'DAR 191.1',
          by: 'Uriah Smith',
          text: 'Seventy weeks are determined upon thy people and upon thy holy city, to finish the transgression, and to make an end of sins, and',
        },
        prophecy: {
          verse: 'Daniel 9:24',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 207.2',
          by: 'Uriah Smith',
          text: 'all the ancient versions, except the Vatican copy of the Septuagint, which reads 2400, followed by Symmachus; and some copies noticed by Jerome, 2200',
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
          ref: 'DAR 220.4',
          by: 'Uriah Smith',
          text: 'The word with is, in the Septuagint, meta, and signifies, not against; but in common with, along-side of; that is, the angel of God',
        },
        prophecy: {
          verse: 'Daniel 10:18',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 225.2',
          by: 'Uriah Smith',
          text: 'The Septuagint translates the verse thus: “And the king of the south shall be strong, and one of his [Alexander’s] princes shall be strong above him.”',
        },
        prophecy: {
          verse: 'Daniel 11:5',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 310.3',
          by: 'Uriah Smith',
          text: 'A literal translation of the Septuagint seems to present it in a clearer light: “When he shall have finished the scattering of the power of the holy people.”',
        },
        prophecy: {
          verse: 'Daniel 12:5',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 316.1',
          by: 'Uriah Smith',
          text: 'The reading of the Septuagint seems to look very plainly in this direction: “But go thy way and rest; for there are yet days',
        },
        prophecy: {
          verse: 'Daniel 12:12',
          symbol: 'The 1290 and 1335 days',
          links: ['daniel-twelve', '1290-miller', '1335-miller', '1290-snow', '1335-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 349.3',
          by: 'Uriah Smith',
          text: 'in the last; the tree of life in the “paradise” (Septuagint) in Eden at the beginning, and the tree of life in the paradise',
        },
        prophecy: {
          verse: 'Revelation 2:1',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 551.1',
          by: 'Uriah Smith',
          text: 'The Hebrew has דָּת (dath), law, and the Septuagint reads, νόμος (nomos) in the singular, “the law,” which more directly suggests the law of God.',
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
          ref: 'DAR 688.2',
          by: 'Uriah Smith',
          text: 'The Septuagint, or oldest Greek version, renders it by ἀποπομπαῖος (apopompaios), a word applied by the Greeks to a malign deity sometimes appeased by sacrifices.',
        },
        prophecy: {
          verse: 'Revelation 20:1',
          symbol: 'The thousand years',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 718.1',
          by: 'Uriah Smith',
          text: 'The Septuagint has μῆνα ἐκ μηνὸς (mēna ek mēnos), “from month to month.”',
        },
        prophecy: {
          verse: 'Revelation 22:1',
          symbol: 'The river and tree of life',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 737.1',
          by: 'Uriah Smith',
          text: 'The Septuagint makes the same distinction, using in Daniel 4:16, etc., ἕπτὰ καίροι but in Leviticus simply the adverb, ἑπτάκις.',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 122.2',
          by: 'S. N. Haskell',
          text: 'knows the thoughts of the prophet, and hence he says, “Seventy weeks are determined upon [or allotted to] thy people and upon thy holy',
        },
        prophecy: {
          verse: 'Daniel 9:22',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
    ],
    context:
      'The Septuagint is the old Greek translation of the Hebrew Scriptures, made in Alexandria for the Greek-speaking Jews of Egypt. Legend in the Letter of Aristeas says seventy-two elders translated the Law for Ptolemy II Philadelphus; the Pentateuch was done in the third century BC and the rest over the next century or two. It was the Bible of the early church, and its Daniel and Esther carry additions not in the Hebrew.',
    references: [
      {
        title: 'Septuagint',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Septuagint',
        read: '2026-12-21',
        note: 'Backs the context of The Septuagint, c. 250 BC–100 BC.',
      },
      {
        title: 'Septuagint',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Septuagint',
        read: '2026-12-21',
        note: 'Backs the context of The Septuagint, c. 250 BC–100 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'parthians',
    name: 'Parthians',
    kind: 'power',
    when: {
      from: {
        year: 247,
        era: 'BC',
      },
      to: {
        year: 224,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'The violence of Parthian princes hastened its ruin.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 31.2',
          by: 'S. N. Haskell',
          text: 'Every nationality,-Parthians, Medes, Elamites, and dwellers in Mesopotamia, representing the far North and East, met in trade, with citizens of Rome, Egypt, and Cyrene',
        },
        prophecy: {
          verse: 'Revelation 1:4',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
    ],
    context:
      "The Parthians were an Iranian people who broke away from the Seleucid kingdom about 247 BC and under the Arsacid kings built an empire from the Euphrates to the Indus. Their mounted archers destroyed Crassus's Roman army at Carrhae in 53 BC, and they stood as Rome's great rival in the East for nearly three centuries. They were overthrown in AD 224 by the Persian Sasanians.",
    references: [
      {
        title: 'Parthian Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Parthian_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Parthians, 247 BC–224 AD.',
      },
      {
        title: 'Parthia',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Parthia',
        read: '2026-12-21',
        note: 'Backs the context of Parthians, 247 BC–224 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'ptolemy-iii',
    name: 'Ptolemy III Euergetes',
    kind: 'reign',
    when: {
      from: {
        year: 246,
        era: 'BC',
      },
      to: {
        year: 222,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'This branch out of the same root with Berenice was her brother, Ptolemy Euergetes.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 228.4',
          by: 'Uriah Smith',
          text: 'Ptolemy Philopater succeeded his father, Euergetes, in the kingdom of Egypt, being advanced to the crown not long after Antiochus Magnus had succeeded his brother in the government of Syria.',
        },
        prophecy: {
          verse: 'Daniel 11:11',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 195.1',
          by: 'S. N. Haskell',
          text: 'Ptolemy Euergetes, son of Ptolemy Philadelphus, is here described.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'Ptolemy III, called Euergetes (benefactor), came to the throne of Egypt in 246 BC and at once invaded the Seleucid kingdom to avenge his sister Berenice, the Third Syrian War. He marched as far as Babylon and brought back great plunder, including, an inscription says, Egyptian gods the Persians had carried away, which earned his title. A revolt in Egypt called him home, and peace came in 241 BC.',
    references: [
      {
        title: 'Ptolemy III Euergetes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_III_Euergetes',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy III Euergetes, 246 BC–222 BC.',
      },
      {
        title: 'Third Syrian War',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Third_Syrian_War',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy III Euergetes, 246 BC–222 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'seleucus-ii',
    name: 'Seleucus II Callinicus',
    kind: 'reign',
    when: {
      from: {
        year: 246,
        era: 'BC',
      },
      to: {
        year: 225,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.1',
          by: 'Uriah Smith',
          text: 'Neither did his seed by Berenice succeed him in the kingdom; for Laodice so managed affairs as to secure the throne for her eldest son, Seleucus Callinicus.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'territory of the king of the north, that is, of Seleucus Callinicus, who, with his mother, Laodice, reigned in Syria.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 228.2',
          by: 'Uriah Smith',
          text: 'The sons of Seleucus Callinicus were Seleucus Ceraunus and Antiochus Magnus.',
        },
        prophecy: {
          verse: 'Daniel 11:10',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 195.1',
          by: 'S. N. Haskell',
          text: 'Ptolemy Euergetes then returned to his own kingdom, where he outlived Antiochus Callinicus, the son of Laodice.',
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
          ref: 'SOT1 346.2',
          by: 'Alexander Keith',
          text: 'imparted by Callinicus, a native of Hieropolis in Syria, who deserted from the service of the caliph to that of the emperor.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Seleucus II, son of Antiochus II and Laodice, came to the throne in 246 BC amid the Third Syrian War, losing much of his kingdom to Ptolemy III; a fleet he sent was wrecked in a storm. He then fought a war with his own brother Antiochus Hierax, and the Parthians and Bactrians broke away. He died after a fall from his horse in 225 BC.',
    references: [
      {
        title: 'Seleucus II Callinicus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Seleucus_II_Callinicus',
        read: '2026-12-21',
        note: 'Backs the context of Seleucus II Callinicus, 246 BC–225 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'attalus',
    name: 'Attalus of Pergamum',
    kind: 'reign',
    when: {
      from: {
        year: 241,
        era: 'BC',
      },
      to: {
        year: 197,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.2',
          by: 'Uriah Smith',
          text: 'Palestine and Coele-Syria (Antiochus being engaged in a war with Attalus in Lesser Asia), and reduced all Judea into subjection to the authority of',
        },
        prophecy: {
          verse: 'Daniel 11:15',
          symbol: 'The king of the south and the king of the north',
          links: [],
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
          ref: 'SSP 157.2',
          by: 'S. N. Haskell',
          text: 'A Roman, Attalus, was seated on the throne by Alaric, the Goth, and recognized as sovereign by the rightful heir to the throne.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
    ],
    context:
      "Attalus I made Pergamum in northwest Asia Minor a kingdom after defeating the invading Galatians, and was Rome's ally against Philip V of Macedon and against the Seleucids. His successors kept the alliance, and Attalus III left the kingdom to Rome in his will in 133 BC, when it became the province of Asia. Pergamum under the Attalids was famed for its library and for the Great Altar of Zeus.",
    references: [
      {
        title: 'Attalus I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Attalus_I',
        read: '2026-12-21',
        note: 'Backs the context of Attalus of Pergamum, 241 BC–197 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'seleucus-iii',
    name: 'Seleucus III Ceraunus',
    kind: 'reign',
    when: {
      from: {
        year: 225,
        era: 'BC',
      },
      to: {
        year: 223,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 228.2',
          by: 'Uriah Smith',
          text: 'The sons of Seleucus Callinicus were Seleucus Ceraunus and Antiochus Magnus.',
        },
        prophecy: {
          verse: 'Daniel 11:10',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
    ],
    context:
      'Seleucus III, called Ceraunus (thunderbolt), elder son of Seleucus II, reigned only three years. Campaigning in Asia Minor against Attalus of Pergamum, he was murdered by his officers in 223 BC, and his younger brother Antiochus III succeeded. His brief reign left the Seleucid realm weakened, and his cousin Achaeus soon set himself up as king in Asia Minor.',
    references: [
      {
        title: 'Seleucus III Ceraunus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Seleucus_III_Ceraunus',
        read: '2026-12-21',
        note: 'Backs the context of Seleucus III Ceraunus, 225 BC–223 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'antiochus-iii',
    name: 'Antiochus III the Great',
    kind: 'reign',
    when: {
      from: {
        year: 222,
        era: 'BC',
      },
      to: {
        year: 187,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 152.2',
          by: 'Uriah Smith',
          text: 'Antiochus the Great, the father of Epiphanes, being terribly defeated in a war with the Romans, was enabled to procure peace only by the',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 228.2',
          by: 'Uriah Smith',
          text: 'The sons of Seleucus Callinicus were Seleucus Ceraunus and Antiochus Magnus.',
        },
        prophecy: {
          verse: 'Daniel 11:10',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 228.4',
          by: 'Uriah Smith',
          text: 'Ptolemy Philopater succeeded his father, Euergetes, in the kingdom of Egypt, being advanced to the crown not long after Antiochus Magnus had succeeded his brother in the government of Syria.',
        },
        prophecy: {
          verse: 'Daniel 11:11',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 195.2',
          by: 'S. N. Haskell',
          text: 'The first was weak and inefficient; the younger, Antiochus Magnus, who took the throne in the course of a few years, was stronger.',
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
          ref: 'SDP 195.3',
          by: 'S. N. Haskell',
          text: 'About the time of the accession of Antiochus Magnus to the Syrian throne, Ptolemy Philopater took the throne in Egypt.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 206.1',
          by: 'S. N. Haskell',
          text: 'Antiochus the Great in the single battle of Magnesia (B. C. 190) lost all his conquests in Asia Minor.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: 'B. C. 190',
          year: {
            year: 190,
            era: 'BC',
          },
        },
      },
    ],
    context:
      'Antiochus III restored the Seleucid kingdom, winning back the eastern provinces in a long campaign to Bactria and India. Defeated by Ptolemy IV at Raphia in 217 BC, he beat the Egyptians at Panium in 200 and took Palestine for good. Invading Greece, he was driven out by Rome at Thermopylae in 191 and crushed at Magnesia in 190 BC; the Peace of Apamea cost him Asia Minor and a huge indemnity. He was killed in 187 robbing a temple in Elymais to pay it.',
    references: [
      {
        title: 'Antiochus III the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Antiochus_III_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Antiochus III the Great, 222 BC–187 BC.',
      },
      {
        title: 'Antiochus III the Great',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Antiochus-III-the-Great',
        read: '2026-12-21',
        note: 'Backs the context of Antiochus III the Great, 222 BC–187 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'philip-v',
    name: 'Philip V of Macedon',
    kind: 'reign',
    when: {
      from: {
        year: 221,
        era: 'BC',
      },
      to: {
        year: 179,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 230.4',
          by: 'Uriah Smith',
          text: 'At the same time, Philip, king of Macedon, entered into a league with Antiochus to divide the dominions of Ptolemy 231 between them, each',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.1',
          by: 'Uriah Smith',
          text: 'His first act was to provide against the threatened invasion of the two confederated kings, Philip and Antiochus.',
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
          ref: 'SDP 107.2',
          by: 'S. N. Haskell',
          text: 'He was but a young man of twenty when, by the death of his father, Philip of Macedon, he fell heir to a small dominion.',
        },
        prophecy: {
          verse: 'Daniel 8:7',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 184.2',
          by: 'S. N. Haskell',
          text: 'He was not a Greek, but a Macedonian, the son of Philip of Macedon.',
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
          ref: 'SDP 200.1',
          by: 'S. N. Haskell',
          text: 'hands of a child, Ptolemy Epiphanes, and when two men, Philip of Macedon and Antiochus of Syria, although jealous of each other, were willing',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'Philip V, king of Macedon, allied with Hannibal against Rome in 215 BC and, about 202, made a pact with Antiochus III to divide the lands of the boy king Ptolemy V. Rome made war on him and defeated him at Cynoscephalae in 197 BC, freeing the Greek cities from Macedon. He was the father of Perseus, the last king, defeated at Pydna.',
    references: [
      {
        title: 'Philip V of Macedon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Philip_V_of_Macedon',
        read: '2026-12-21',
        note: 'Backs the context of Philip V of Macedon, 221 BC–179 BC.',
      },
      {
        title: 'Philip V',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Philip-V',
        read: '2026-12-21',
        note: 'Backs the context of Philip V of Macedon, 221 BC–179 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'ptolemy-iv',
    name: 'Ptolemy IV Philopator',
    kind: 'reign',
    when: {
      from: {
        year: 221,
        era: 'BC',
      },
      to: {
        year: 204,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 228.4',
          by: 'Uriah Smith',
          text: 'Ptolemy Philopater succeeded his father, Euergetes, in the kingdom of Egypt, being advanced to the crown not long after Antiochus Magnus had succeeded his brother in the government of Syria.',
        },
        prophecy: {
          verse: 'Daniel 11:11',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 230.2',
          by: 'Uriah Smith',
          text: 'The peace concluded between Ptolemy Philopater and Antiochus, lasted fourteen years.',
        },
        prophecy: {
          verse: 'Daniel 11:13',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 231.3',
          by: 'Uriah Smith',
          text: 'Syria, and Philip, king of Macedonia, during the reign of Ptolemy Philopater, had discovered the strongest zeal for the interests of that monarch, and',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
        cites: 'Rollin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 550.4',
          by: 'Uriah Smith',
          text: 'Prideaux says that Ptolemy Philopater ordered all the Jews who applied to be enrolled as citizens of Alexandria to have the form of an',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
        cites: 'Prideaux',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 195.3',
          by: 'S. N. Haskell',
          text: 'About the time of the accession of Antiochus Magnus to the Syrian throne, Ptolemy Philopater took the throne in Egypt.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 196.1',
          by: 'S. N. Haskell',
          text: 'Ptolemy Philopater did even worse things, for in self-esteem he entered Jerusalem, and attempted to profane the temple by himself offering sacrifice.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'Ptolemy IV Philopator was a weak king of Egypt dominated by his ministers Sosibius and Agathocles. His army, strengthened by native Egyptians, defeated Antiochus III at Raphia near Gaza in 217 BC, one of the great battles of the age. Ancient writers, followed by 3 Maccabees, tell that he then tried to enter the Jerusalem temple. His reign closed in luxury and native revolts, and he died in 204 BC.',
    references: [
      {
        title: 'Ptolemy IV Philopator',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_IV_Philopator',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy IV Philopator, 221 BC–204 BC.',
      },
      {
        title: 'Battle of Raphia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Raphia',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy IV Philopator, 221 BC–204 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'agathocles',
    name: 'Agathocles, minister of Egypt',
    kind: 'person',
    when: {
      from: {
        year: 205,
        era: 'BC',
      },
      to: {
        year: 203,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 230.4',
          by: 'Uriah Smith',
          text: 'Agathocles, his prime minister, having possession of the king’s person, and conducting the affairs of the kingdom in his stead, was so dissolute and',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
    ],
    context:
      "Agathocles was a courtier of Ptolemy IV who, with his sister Agathoclea, the king's mistress, ruled through him. At the king's death in 204 BC they hid it, had the queen murdered and made themselves regents for the child Ptolemy V. The Alexandrian mob rose in 203 BC and tore them to pieces.",
    references: [
      {
        title: 'Agathocles (Egyptian courtier)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Agathocles_(Egyptian_courtier)',
        read: '2026-12-21',
        note: 'Backs the context of Agathocles, minister of Egypt, 205 BC–203 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'ptolemy-v',
    name: 'Ptolemy V Epiphanes',
    kind: 'reign',
    when: {
      from: {
        year: 204,
        era: 'BC',
      },
      to: {
        year: 180,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 230.2',
          by: 'Uriah Smith',
          text: 'Meanwhile Ptolemy died from intemperance and debauchery, and was succeeded by his son, Ptolemy Epiphanes, a child then four or five years old.',
        },
        prophecy: {
          verse: 'Daniel 11:13',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 197.2',
          by: 'S. N. Haskell',
          text: 'Ptolemy Philopater was succeeded by his son Ptolemy Epiphanes, who was in his minority.',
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
          ref: 'SDP 200.1',
          by: 'S. N. Haskell',
          text: 'the southern division was in the hands of a child, Ptolemy Epiphanes, and when two men, Philip of Macedon and Antiochus of Syria, although',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Ptolemy V came to the throne of Egypt at about five years old in 204 BC, and his reign began with palace murders and revolts. Antiochus III and Philip V of Macedon agreed to divide his overseas lands, and Antiochus took Palestine in 200 BC. Egypt appealed to Rome, which set itself up as the boy's guardian; Antiochus married his daughter Cleopatra to him in 193. The Rosetta Stone records a decree of his coronation in 196 BC.",
    references: [
      {
        title: 'Ptolemy V Epiphanes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_V_Epiphanes',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy V Epiphanes, 204 BC–180 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'aristomenes',
    name: 'Aristomenes of Egypt',
    kind: 'person',
    when: {
      from: {
        year: 202,
        era: 'BC',
      },
      to: {
        year: 192,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.1',
          by: 'Uriah Smith',
          text: 'by the Roman Senate to M. Emilius Lepidus, who appointed Aristomenes, an old and experienced minister of that court, his guardian.',
        },
        prophecy: {
          verse: 'Daniel 11:15',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
    ],
    context:
      'Aristomenes was an Acarnanian in Egyptian service who became chief minister for the young Ptolemy V after the fall of Agathocles. He governed well for some years and put down conspiracies, among them that of Scopas, but was forced to drink poison about 192 BC when the king grew tired of his counsel. The Greek historian Polybius, the chief source for his career, praised his early government of Egypt.',
    references: [
      {
        title: 'Aristomenes of Acarnania',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Aristomenes_of_Acarnania',
        read: '2026-12-21',
        note: 'Backs the context of Aristomenes of Egypt, 202 BC–192 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'scopas',
    name: 'Scopas and the battle of Panium',
    kind: 'battle',
    when: {
      from: {
        year: 200,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.2',
          by: 'Uriah Smith',
          text: 'To this end he despatched Scopas, a famous general of AEtolia, then in the service of the Egyptians, into his native country to raise reinforcements for the army.',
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
          ref: 'DAR 588.2',
          by: 'Uriah Smith',
          text: 'Christ’s own words, the judgment of Sodom and Gomorrah, Tyre, Sidon, Chorazin, and Capernaum, was located indefinitely in the future from that day.',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 65.2',
          by: 'S. N. Haskell',
          text: 'that not only the Jews, but Moab, Edom, Tyre and Sidon, Ammon, Egypt, Arabia, and even Media and Persia knew that the fall of',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
    ],
    context:
      'Scopas was an Aetolian general in Egyptian service who recovered Judea for Ptolemy V in 201 BC. In 200 BC Antiochus III routed him at Panium, near the sources of the Jordan, and besieged him in Sidon, where famine forced him to surrender. Palestine passed from the Ptolemies to the Seleucids, and the Jews welcomed Antiochus.',
    references: [
      {
        title: 'Battle of Panium',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Panium',
        read: '2026-12-21',
        note: 'Backs the context of Scopas and the battle of Panium, 200 BC.',
      },
      {
        title: 'Scopas of Aetolia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Scopas_of_Aetolia',
        read: '2026-12-21',
        note: 'Backs the context of Scopas and the battle of Panium, 200 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'magnesia',
    name: 'Battle of Magnesia and Peace of Apamea',
    kind: 'battle',
    when: {
      from: {
        year: 190,
        era: 'BC',
      },
      to: {
        year: 188,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 206.1',
          by: 'S. N. Haskell',
          text: 'Antiochus the Great in the single battle of Magnesia (B. C. 190) lost all his conquests in Asia Minor.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: 'B. C. 190',
          year: {
            year: 190,
            era: 'BC',
          },
        },
      },
    ],
    context:
      'At Magnesia in western Asia Minor, late in 190 BC, the Roman army under Lucius Cornelius Scipio, with his brother Africanus and King Eumenes of Pergamum, routed the far larger army of Antiochus III. By the Peace of Apamea in 188 BC Antiochus gave up all Asia Minor beyond the Taurus, his elephants and fleet, paid fifteen thousand talents, and gave hostages, among them his son, later Antiochus IV. Scipio took the name Asiaticus.',
    references: [
      {
        title: 'Battle of Magnesia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Magnesia',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Magnesia and Peace of Apamea, 190 BC–188 BC.',
      },
      {
        title: 'Treaty of Apamea',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Treaty_of_Apamea',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Magnesia and Peace of Apamea, 190 BC–188 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'seleucus-iv',
    name: 'Seleucus IV Philopator and Heliodorus',
    kind: 'reign',
    when: {
      from: {
        year: 187,
        era: 'BC',
      },
      to: {
        year: 175,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 239.3',
          by: 'Uriah Smith',
          text: 'Then shall stand up in his estate a raiser of taxes in the glory of the kingdom: but within few days he shall be',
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
          ref: 'DAR 244.2',
          by: 'Uriah Smith',
          text: 'The second was a raiser of taxes; and he reigned in the glory of the kingdom, and died neither in anger nor in battle, but peacefully in his own bed.',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 214.1',
          by: 'S. N. Haskell',
          text: 'Thus was Cæsar Augustus, the raiser of taxes, brought to the head of the fourth kingdom.',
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
          ref: 'SDP 214.3',
          by: 'S. N. Haskell',
          text: 'watching for MarginThen shall stand up in his estate a raiser of taxes in the glory of the kingdom: but within few days he',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
    ],
    context:
      'Seleucus IV, son of Antiochus III, inherited a kingdom burdened by the tribute owed to Rome under the Peace of Apamea. 2 Maccabees tells that he sent his minister Heliodorus to seize the treasure of the Jerusalem temple and that Heliodorus was driven off by a vision. Heliodorus murdered him in 175 BC, and his brother Antiochus IV took the throne.',
    references: [
      {
        title: 'Seleucus IV Philopator',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Seleucus_IV_Philopator',
        read: '2026-12-21',
        note: 'Backs the context of Seleucus IV Philopator and Heliodorus, 187 BC–175 BC.',
      },
      {
        title: 'Heliodorus (minister)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Heliodorus_(minister)',
        read: '2026-12-21',
        note: 'Backs the context of Seleucus IV Philopator and Heliodorus, 187 BC–175 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'antiochus-iv',
    name: 'Antiochus IV Epiphanes',
    kind: 'reign',
    when: {
      from: {
        year: 175,
        era: 'BC',
      },
      to: {
        year: 164,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 151.2',
          by: 'Uriah Smith',
          text: 'The first is that the “little horn” here introduced denotes the Syrian king, Antiochus Epiphanes; the second, that it denotes the Roman power.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 230.2',
          by: 'Uriah Smith',
          text: 'Meanwhile Ptolemy died from intemperance and debauchery, and was succeeded by his son, Ptolemy Epiphanes, a child then four or five years old.',
        },
        prophecy: {
          verse: 'Daniel 11:13',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 190.2',
          by: 'S. N. Haskell',
          text: 'But after the death of Seleucus, when Antiochus, called Epiphanes, took the kingdom, Jason, the brother of Onias labored underhand to be high priest',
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
          ref: 'SDP 200.1',
          by: 'S. N. Haskell',
          text: 'southern division was in the hands of a child, Ptolemy Epiphanes, and when two men, Philip of Macedon and Antiochus of Syria, although jealous',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'Antiochus IV, a Seleucid king called Epiphanes (god manifest) and nicknamed Epimanes (the madman), invaded Egypt in 169 and 168 BC; the second time a Roman envoy, Popillius Laenas, drew a circle round him in the sand and made him promise to withdraw. In 167 BC he plundered the Jerusalem temple, set up the worship of Zeus in it and forbade the Jewish law, provoking the Maccabean revolt. He died on campaign in Persia in 164 BC. Many interpreters read him as the little horn of Daniel 8, a reading Smith rejects.',
    references: [
      {
        title: 'Antiochus IV Epiphanes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Antiochus_IV_Epiphanes',
        read: '2026-12-21',
        note: 'Backs the context of Antiochus IV Epiphanes, 175 BC–164 BC.',
      },
      {
        title: 'Antiochus IV Epiphanes',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Antiochus-IV-Epiphanes',
        read: '2026-12-21',
        note: 'Backs the context of Antiochus IV Epiphanes, 175 BC–164 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'jason-hellenizers',
    name: 'Jason and the Hellenizing high priests',
    kind: 'other',
    when: {
      from: {
        year: 175,
        era: 'BC',
      },
      to: {
        year: 164,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 190.2',
          by: 'S. N. Haskell',
          text: 'death of Seleucus, when Antiochus, called Epiphanes, took the kingdom, Jason, the brother of Onias labored underhand to be high priest, promising unto the',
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
          ref: 'SDP 193.1',
          by: 'S. N. Haskell',
          text: 'Both were Hellenized, but the northern represented more truly Greek principles, while the southern division was strongly tinctured with the old Egyptian ideas both of government and religion.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
    ],
    context:
      "When Antiochus IV came to the throne in 175 BC, Jason, brother of the high priest Onias III, bought the high priesthood from him with a large sum and leave to make Jerusalem a Greek city, with a gymnasium where young priests exercised in Greek fashion. Three years later Menelaus outbid him, and Onias was murdered. The struggle between the Hellenizers and loyal Jews led to Antiochus's attack on Jerusalem and the temple and so to the Maccabean revolt, as told in 2 Maccabees.",
    references: [
      {
        title: 'Jason (high priest)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Jason_(high_priest)',
        read: '2026-12-21',
        note: 'Backs the context of Jason and the Hellenizing high priests, 175 BC–164 BC.',
      },
      {
        title: 'Onias III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Onias_III',
        read: '2026-12-21',
        note: 'Backs the context of Jason and the Hellenizing high priests, 175 BC–164 BC.',
      },
      {
        title: 'Menelaus (High Priest)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Menelaus_(High_Priest)',
        read: '2026-12-21',
        note: 'Backs the context of Jason and the Hellenizing high priests, 175 BC–164 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'pydna-168',
    name: 'Rome conquers Macedon (Pydna)',
    kind: 'battle',
    when: {
      from: {
        year: 168,
        era: 'BC',
        date: '06-22',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 153.4',
          by: 'Uriah Smith',
          text: 'But 154 seven years before this, that is, in B. C. 168, Rome had conquered Macedonia, and made that country a part of its empire.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'B. C. 168',
          year: {
            year: 168,
            era: 'BC',
          },
        },
      },
    ],
    context:
      "At Pydna in northern Greece, on 22 June 168 BC, the Roman army of Lucius Aemilius Paullus destroyed the Macedonian phalanx of King Perseus. Perseus was captured and paraded in Rome, and the Antigonid kingdom of Macedon was broken into four republics, made a Roman province in 146 BC. The battle showed the Roman legion's superiority over the phalanx and left Rome the arbiter of the Greek East.",
    references: [
      {
        title: 'Battle of Pydna',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Pydna',
        read: '2026-12-21',
        note: 'Backs the context of Rome conquers Macedon (Pydna), 168 BC.',
      },
      {
        title: 'Battle of Pydna',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Pydna',
        read: '2026-12-21',
        note: 'Backs the context of Rome conquers Macedon (Pydna), 168 BC.',
      },
    ],
    differs: [],
    landmark: 'pydna',
  },
  {
    id: 'maccabees',
    name: 'The Maccabean revolt',
    kind: 'other',
    when: {
      from: {
        year: 167,
        era: 'BC',
      },
      to: {
        year: 160,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 153.4',
          by: 'Uriah Smith',
          text: '1 Maccabees 8; Josephus’s Antiquities, book 12, chap. 10, sec.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
        cites: 'Josephus’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 510.4',
          by: 'Uriah Smith',
          text: 'of six months, says: “Such was the end of the Asmonean dynasty, exactly 130 years after the first victories of Judas Maccabaeus, and in',
        },
        prophecy: {
          verse: 'Revelation 12:4',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 181.2',
          by: 'S. N. Haskell',
          text: 'during this period is given in the two books of Maccabees in the Apocrapha, and marginal references will be made in some instances from',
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
          ref: 'SDP 197.3',
          by: 'S. N. Haskell',
          text: '2 Maccabees 5:19.',
        },
        prophecy: {
          verse: 'Daniel 11:13',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 232.2',
          by: 'S. N. Haskell',
          text: '2 Maccabees 2:4-8.',
        },
        prophecy: {
          verse: 'Daniel 11:28',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        cites: 'Justin',
      },
    ],
    context:
      "In 167 BC the priest Mattathias and his sons began a revolt against Antiochus IV's suppression of Judaism. His son Judas Maccabeus defeated several Seleucid armies, retook Jerusalem and rededicated the temple in December 164 BC, the feast of Hanukkah. Judas was killed in 160 BC, but his brothers carried on and the family, the Hasmoneans, ruled Judea as high priests and kings until Rome came in 63 BC.",
    references: [
      {
        title: 'Maccabean Revolt',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Maccabean_Revolt',
        read: '2026-12-21',
        note: 'Backs the context of The Maccabean revolt, 167 BC–160 BC.',
      },
      {
        title: 'Maccabean revolt',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Maccabean-revolt',
        read: '2026-12-21',
        note: 'Backs the context of The Maccabean revolt, 167 BC–160 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'roman-jewish-league',
    name: 'The league of the Jews with Rome',
    kind: 'decree',
    when: {
      from: {
        year: 161,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 153.4',
          by: 'Uriah Smith',
          text: 'Rome became connected with the Jews, the people of God at that time, by the famous Jewish League B. C. 161.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 230.4',
          by: 'Uriah Smith',
          text: 'the same time, Philip, king of Macedon, entered into a league with Antiochus to divide the dominions of Ptolemy 231 between them, each proposing',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 234.1',
          by: 'Uriah Smith',
          text: 'Rome became connected with the people of God, the Jews, by alliance, B. C. 161, from which date it holds a prominent place in the prophetic calendar.',
        },
        prophecy: {
          verse: 'Daniel 11:16',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 244.1',
          by: 'Uriah Smith',
          text: 'And after the league made with him he shall work deceitfully: for he shall come up, and shall become strong with a small people.',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 246.7',
          by: 'Uriah Smith',
          text: 'and 24, we are brought down this side of the league between the Jews and the Romans, B. C. 161, to the time when',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 216.2',
          by: 'S. N. Haskell',
          text: 'the everlasting covenant was crushed by those who sought to confederate together; they placed him in the tomb; they joined hands with Satan, as',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 224.3',
          by: 'S. N. Haskell',
          text: 'With these Constantine made a league.',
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
          ref: 'SDP 225.3',
          by: 'S. N. Haskell',
          text: 'And after the league made with him, he shall work deceitfully: for he shall come up, and shall become strong with a small people.',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
      },
    ],
    context:
      "In 161 BC Judas Maccabeus sent envoys to Rome, and the senate made a treaty of friendship and alliance with the Jewish nation, recorded in 1 Maccabees 8 and Josephus. Rome was then extending its influence in the East by backing the enemies of the Seleucid and Macedonian kings. The treaty gave the Jews little help at the time, as Judas fell in battle soon after, but it was renewed by his brothers and drew Judea into Rome's sphere a century before Pompey took Jerusalem.",
    references: [
      {
        title: 'Roman–Jewish treaty (161 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roman%E2%80%93Jewish_treaty_(161_BC)',
        read: '2026-12-21',
        note: 'Backs the context of The league of the Jews with Rome, 161 BC.',
      },
      {
        title: 'Judas Maccabeus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Judas_Maccabeus',
        read: '2026-12-21',
        note: 'Backs the context of The league of the Jews with Rome, 161 BC.',
      },
    ],
    differs: [
      {
        pioneer: 'Smith dates the league B. C. 161, as do 1 Maccabees and the historians.',
        reference:
          'The 1843 chart and the landmark of the page date it 158 B.C.; historians date the treaty to 161 BC.',
      },
    ],
    landmark: 'league-158',
  },
  {
    id: 'mithridates',
    name: 'Mithridates VI of Pontus',
    kind: 'reign',
    when: {
      from: {
        year: 120,
        era: 'BC',
      },
      to: {
        year: 63,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 234.2',
          by: 'Uriah Smith',
          text: 'On Pompey’s return from his expedition against Mithridates, king of Pontus, two competitors, Hyrcanus and Aristobulus, were struggling for the crown of Judea.',
        },
        prophecy: {
          verse: 'Daniel 11:16',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 237.2',
          by: 'Uriah Smith',
          text: 'Mithridates set out for Egypt with an army raised in Syria and Cilicia.',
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
          ref: 'DAR 238.4',
          by: 'Uriah Smith',
          text: 'War with Pharnaces, king of the Cimmerian Bosporus, at length drew him away from Egypt.',
        },
        prophecy: {
          verse: 'Daniel 11:18',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 212.2',
          by: 'S. N. Haskell',
          text: 'famous dispatch to Rome, “I came, I saw, I conquered” (Veni, Vidi, Vici).',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Mithridates VI, king of Pontus on the Black Sea, was Rome's most stubborn enemy in the East, massacring the Romans of Asia in 88 BC and fighting three wars until Pompey defeated him; he died in 63 BC. His son Pharnaces II tried to win back the kingdom during Rome's civil war, but Julius Caesar crushed him at Zela in 47 BC in a five-day campaign, reported to Rome in three words, veni, vidi, vici. His wars and Rome's answer to them brought Asia Minor and Syria firmly under Roman rule.",
    references: [
      {
        title: 'Mithridates VI Eupator',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Mithridates_VI_Eupator',
        read: '2026-12-21',
        note: 'Backs the context of Mithridates VI of Pontus, 120 BC–63 BC.',
      },
      {
        title: 'Battle of Zela',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Zela',
        read: '2026-12-21',
        note: 'Backs the context of Mithridates VI of Pontus, 120 BC–63 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'pompey',
    name: 'Pompey the Great',
    kind: 'person',
    when: {
      from: {
        year: 106,
        era: 'BC',
      },
      to: {
        year: 48,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.5',
          by: 'Uriah Smith',
          text: 'Syria was conquered, and added to the Roman empire, when Pompey, B. C. 65, deprived Antiochus Asiaticus of his possessions, and reduced Syria to a Roman province.',
        },
        prophecy: {
          verse: 'Daniel 11:16',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'B. C. 65',
          year: {
            year: 65,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 235.4',
          by: 'Uriah Smith',
          text: 'The Roman people accepted the charge, and appointed Pompey as guardian of the young heirs of Egypt.',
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
          ref: 'DAR 238.4',
          by: 'Uriah Smith',
          text: 'Some apply it further back in Caesar’s life, and think they find a fulfillment in his quarrel with Pompey.',
        },
        prophecy: {
          verse: 'Daniel 11:18',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 239.2',
          by: 'Uriah Smith',
          text: 'After this conquest, Caesar defeated the last remaining fragments of Pompey’s party, Cato and Scipio in Africa, and Labienus and Varus in Spain.',
        },
        prophecy: {
          verse: 'Daniel 11:19',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 210.1',
          by: 'S. N. Haskell',
          text: 'As the republic lost power, a corporation composed of Cæsar, Pompey, and Crassus took the reins of government.',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 210.2',
          by: 'S. N. Haskell',
          text: 'The Roman army, with Pompey as leader, swept through Asia Minor and Syria, and the entire kingdom of the Seleucidæ fell at his feet.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'Gnaeus Pompeius, Pompey the Great, cleared the Mediterranean of pirates in 67 BC and ended the Mithridatic war, then reorganized the East, making Syria a Roman province. In 63 BC he besieged Jerusalem, took the temple mount and entered the holy of holies, making Judea a client of Rome. Allied and then at war with Julius Caesar, he was defeated at Pharsalus in 48 BC and fled to Egypt, where he was murdered as he landed.',
    references: [
      {
        title: 'Pompey',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pompey',
        read: '2026-12-21',
        note: 'Backs the context of Pompey the Great, 106 BC–48 BC.',
      },
      {
        title: 'Battle of Pharsalus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Pharsalus',
        read: '2026-12-21',
        note: 'Backs the context of Pompey the Great, 106 BC–48 BC.',
      },
      {
        title: 'Pompey the Great',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Pompey-the-Great',
        read: '2026-12-21',
        note: 'Backs the context of Pompey the Great, 106 BC–48 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'julius-caesar',
    name: 'Julius Caesar',
    kind: 'person',
    when: {
      from: {
        year: 100,
        era: 'BC',
      },
      to: {
        year: 44,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 236.1',
          by: 'Uriah Smith',
          text: 'A quarrel having not long after broken out between Pompey and Caesar, the famous battle of Pharsalia was fought between the two generals, Pompey, being defeated, fled into Egypt.',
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
          ref: 'DAR 238.4',
          by: 'Uriah Smith',
          text: 'Some apply it further back in Caesar’s life, and think they find a fulfillment in his quarrel with Pompey.',
        },
        prophecy: {
          verse: 'Daniel 11:18',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 239.2',
          by: 'Uriah Smith',
          text: 'After this conquest, Caesar defeated the last remaining fragments of Pompey’s party, Cato and Scipio in Africa, and Labienus and Varus in Spain.',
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
          text: 'Augustus Caesar succeeded his uncle, Julius, by whom he had been adopted as his successor.',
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
          ref: 'DAR 240.4',
          by: 'Uriah Smith',
          text: 'Tiberius Caesar next appeared after Augustus Caesar on the Roman throne.',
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
          ref: 'DAR 243.2',
          by: 'Uriah Smith',
          text: 'Luke informs us (3: 1-3) that in the fifteenth year of the reign of Tiberius Caesar John the Baptist commenced his ministry.',
        },
        prophecy: {
          verse: 'Daniel 11:22',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 244.2',
          by: 'Uriah Smith',
          text: 'ruled over the Roman empire; namely, Julius, Augustus, and Tiberius Caesar.',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 247.1',
          by: 'Uriah Smith',
          text: 'Mark Antony, Augustus Caesar, and Lepidus constituted the Triumvirate which had sworn to avenge the death of Julius Caesar.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 249.3',
          by: 'Uriah Smith',
          text: 'Thirdly, when Antony arrived at Libya, he found that the forces which he had there left under Scarpus to guard the frontier, had declared for Caesar.',
        },
        prophecy: {
          verse: 'Daniel 11:26',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 250.1',
          by: 'Uriah Smith',
          text: 'Antony and Caesar were formerly in alliance.',
        },
        prophecy: {
          verse: 'Daniel 11:27',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 250.3',
          by: 'Uriah Smith',
          text: 'The first was fulfilled in the return of Caesar after his expedition against Egypt and Antony.',
        },
        prophecy: {
          verse: 'Daniel 11:28',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 574.1',
          by: 'Uriah Smith',
          text: 'that is, to “render to Caesar the things that are Caesar’s, and unto God the things that are God’s,” and lead it to form',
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
          ref: 'SDP 210.1',
          by: 'S. N. Haskell',
          text: 'As the republic lost power, a corporation composed of Cæsar, Pompey, and Crassus took the reins of government.',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 211.2',
          by: 'S. N. Haskell',
          text: 'Cæsar entered Alexandria shortly after and espoused the cause of Cleopatra who had been obliged to flee from MarginTell us therefore, What thinkest thou?',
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
          ref: 'SDP 212.3',
          by: 'S. N. Haskell',
          text: 'Cæsar was an organizer as well as a warrior, and displayed greater liberality and breadth of ideas than any previous ruler.',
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
          ref: 'SSP 228.1',
          by: 'S. N. Haskell',
          text: 'A new and unheard of power had arisen which could not be met and vanquished, as Cæsar had subdued the foes of Rome.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 324.2',
          by: 'Alexander Keith',
          text: 'year was estimated and fixed, in the time of Julius Cæsar, at 365¼ days—every fourth being leap year.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Gaius Julius Caesar conquered Gaul between 58 and 50 BC, crossed the Rubicon into Italy in 49 and defeated Pompey at Pharsalus in 48. Following Pompey to Egypt he took the side of Cleopatra, then beat Pharnaces at Zela and the Pompeians in Africa and Spain. Made dictator for life, he reformed the calendar, the Julian calendar, but was murdered in the senate house by Brutus, Cassius and others on the Ides of March, 44 BC. His name became the title of the Roman emperors.',
    references: [
      {
        title: 'Julius Caesar',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Julius_Caesar',
        read: '2026-12-21',
        note: 'Backs the context of Julius Caesar, 100 BC–44 BC.',
      },
      {
        title: 'Julius Caesar',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Julius-Caesar',
        read: '2026-12-21',
        note: 'Backs the context of Julius Caesar, 100 BC–44 BC.',
      },
    ],
    differs: [],
    landmark: 'julius-caesar',
  },
  {
    id: 'mark-antony',
    name: 'Mark Antony',
    kind: 'person',
    when: {
      from: {
        year: 83,
        era: 'BC',
      },
      to: {
        year: 30,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 238.2',
          by: 'Uriah Smith',
          text: 'Cleopatra afterward joined herself to Antony, the enemy of Augustus Caesar, and exerted her whole power against Rome.',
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
          ref: 'DAR 239.4',
          by: 'Uriah Smith',
          text: 'Combining with Mark Antony and Lepidus to avenge the death of Caesar, they formed what is called the triumvirate form of government.',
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
          ref: 'DAR 247.1',
          by: 'Uriah Smith',
          text: 'Mark Antony, Augustus Caesar, and Lepidus constituted the Triumvirate which had sworn to avenge the death of Julius Caesar.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 249.3',
          by: 'Uriah Smith',
          text: 'The cause of Antony’s overthrow was the desertion of his allies and friends, those that fed of the portion of his meat.',
        },
        prophecy: {
          verse: 'Daniel 11:26',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 250.1',
          by: 'Uriah Smith',
          text: 'Antony and Caesar were formerly in alliance.',
        },
        prophecy: {
          verse: 'Daniel 11:27',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 250.3',
          by: 'Uriah Smith',
          text: 'The first was fulfilled in the return of Caesar after his expedition against Egypt and Antony.',
        },
        prophecy: {
          verse: 'Daniel 11:28',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 213.2',
          by: 'S. N. Haskell',
          text: 'Lepidus, one of the second triumvirates, soon died; Antony, a second member, enamored by Cleopatra, entrapped in the net of Egyptian darkness, cast himself',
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
          ref: 'SDP 227.2',
          by: 'S. N. Haskell',
          text: '228 three hundred and sixty years, “a time,” after the victory of Octavius over Antony at Actium, which placed him as sole ruler on the Roman throne.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
    ],
    context:
      "Marcus Antonius was Caesar's lieutenant who, with Octavian and Lepidus, formed the Second Triumvirate in 43 BC and defeated Caesar's murderers at Philippi in 42. Ruling the East, he became Cleopatra's partner, though married to Octavian's sister Octavia, whom he divorced in 32 BC. Rome declared war on Cleopatra; after Actium Antony fled to Egypt and killed himself in 30 BC.",
    references: [
      {
        title: 'Mark Antony',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Mark_Antony',
        read: '2026-12-21',
        note: 'Backs the context of Mark Antony, 83 BC–30 BC.',
      },
      {
        title: 'Mark Antony Roman triumvir',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Mark-Antony-Roman-triumvir',
        read: '2026-12-21',
        note: 'Backs the context of Mark Antony, 83 BC–30 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'ptolemy-auletes',
    name: 'Ptolemy XII Auletes',
    kind: 'reign',
    when: {
      from: {
        year: 80,
        era: 'BC',
      },
      to: {
        year: 51,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 235.4',
          by: 'Uriah Smith',
          text: 'Ptolemy Auletes died B. C. 51.',
        },
        prophecy: {
          verse: 'Daniel 11:17',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'B. C. 51',
          year: {
            year: 51,
            era: 'BC',
          },
        },
      },
    ],
    context:
      "Ptolemy XII, nicknamed Auletes (the flute-player), held Egypt's throne by buying Rome's favor. Driven out by the Alexandrians in 58 BC, he was restored in 55 BC by the Roman governor of Syria, Gabinius. In his will he left the kingdom to his children Cleopatra and Ptolemy XIII under the guardianship of the Roman people.",
    references: [
      {
        title: 'Ptolemy XII Auletes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_XII_Auletes',
        read: '2026-12-21',
        note: 'Backs the context of Ptolemy XII Auletes, 80 BC–51 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'arsinoe-iv',
    name: 'Arsinoe IV',
    kind: 'person',
    when: {
      from: {
        year: 68,
        era: 'BC',
      },
      to: {
        year: 41,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 211.2',
          by: 'S. N. Haskell',
          text: 'city, enthroned Cleopatra and graced his triumph in Rome with Arsinoë, a representative of the royal family of the Ptolemies.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Arsinoe IV, younger sister of Cleopatra VII, was proclaimed queen by the Alexandrians during Caesar's war there in 48-47 BC. Captured, she was led in Caesar's triumph in Rome in 46 BC, but the crowd's sympathy spared her life, and she lived in exile at Ephesus. Mark Antony had her killed there in 41 BC at Cleopatra's urging.",
    references: [
      {
        title: 'Arsinoe IV',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Arsinoe_IV',
        read: '2026-12-21',
        note: 'Backs the context of Arsinoe IV, c. 68 BC–41 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'hasmonean-brothers',
    name: 'Hyrcanus and Aristobulus',
    kind: 'other',
    when: {
      from: {
        year: 67,
        era: 'BC',
      },
      to: {
        year: 63,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 234.2',
          by: 'Uriah Smith',
          text: 'On Pompey’s return from his expedition against Mithridates, king of Pontus, two competitors, Hyrcanus and Aristobulus, were struggling for the crown of Judea.',
        },
        prophecy: {
          verse: 'Daniel 11:16',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 237.2',
          by: 'Uriah Smith',
          text: 'Antipater the Idumean joined him, with 3000 Jews.',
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
          ref: 'DAR 510.4',
          by: 'Uriah Smith',
          text: 'the seventieth year from the assumption of the diadem by Aristobulus I.”',
        },
        prophecy: {
          verse: 'Revelation 12:4',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
    ],
    context:
      "After the Hasmonean queen Salome Alexandra died in 67 BC, her sons Hyrcanus II and Aristobulus II fought over the kingship of Judea. Both appealed to Pompey, who in 63 BC took Jerusalem from Aristobulus's party and set up Hyrcanus as high priest under Rome. The Idumean Antipater, Hyrcanus's adviser, gained power through Rome, and his son Herod became king.",
    references: [
      {
        title: 'Hyrcanus II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Hyrcanus_II',
        read: '2026-12-21',
        note: 'Backs the context of Hyrcanus and Aristobulus, 67 BC–63 BC.',
      },
      {
        title: 'Aristobulus II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Aristobulus_II',
        read: '2026-12-21',
        note: 'Backs the context of Hyrcanus and Aristobulus, 67 BC–63 BC.',
      },
      {
        title: 'Antipater the Idumaean',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Antipater_the_Idumaean',
        read: '2026-12-21',
        note: 'Backs the context of Hyrcanus and Aristobulus, 67 BC–63 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'syria-province',
    name: 'Pompey makes Syria a Roman province',
    kind: 'founding',
    when: {
      from: {
        year: 64,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.5',
          by: 'Uriah Smith',
          text: 'Syria was conquered, and added to the Roman empire, when Pompey, B. C. 65, deprived Antiochus Asiaticus of his possessions, and reduced Syria to a Roman province.',
        },
        prophecy: {
          verse: 'Daniel 11:16',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
    ],
    context:
      "In 64 BC Pompey, settling the East after the Mithridatic war, deposed Antiochus XIII Asiaticus, one of the last Seleucid claimants, and made Syria a Roman province, ending the Seleucid dynasty. The next year he intervened in the Hasmonean quarrel and took Jerusalem. Syria, with its capital at Antioch, became Rome's main base against Parthia.",
    references: [
      {
        title: 'Roman Syria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roman_Syria',
        read: '2026-12-21',
        note: 'Backs the context of Pompey makes Syria a Roman province, 64 BC.',
      },
      {
        title: 'Antiochus XIII Asiaticus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Antiochus_XIII_Asiaticus',
        read: '2026-12-21',
        note: 'Backs the context of Pompey makes Syria a Roman province, 64 BC.',
      },
    ],
    differs: [
      {
        pioneer: "Smith dates Pompey's conquest of Syria B. C. 65.",
        reference: "Historians date Pompey's annexation of Syria to 64 BC.",
      },
    ],
  },
  {
    id: 'first-triumvirate',
    name: 'The first triumvirate',
    kind: 'other',
    when: {
      from: {
        year: 60,
        era: 'BC',
      },
      to: {
        year: 53,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 210.1',
          by: 'S. N. Haskell',
          text: 'As the republic lost power, a corporation composed of Cæsar, Pompey, and Crassus took the reins of government.',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 211.2',
          by: 'S. N. Haskell',
          text: 'It was during the rule of the first triumvirate that Egypt, the kingdom of the south, was again entered by Rome.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'In 60 BC Julius Caesar, Pompey and Marcus Crassus, the richest man in Rome, made a private alliance to control Roman politics, called the first triumvirate. Caesar got the consulship and then the command in Gaul, Pompey land for his veterans, and Crassus favours for his business friends. Crassus was killed fighting the Parthians at Carrhae in 53 BC, and the rivalry of Caesar and Pompey led to civil war in 49 BC.',
    references: [
      {
        title: 'First Triumvirate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/First_Triumvirate',
        read: '2026-12-21',
        note: 'Backs the context of The first triumvirate, 60 BC–53 BC.',
      },
      {
        title: 'Marcus Licinius Crassus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Marcus_Licinius_Crassus',
        read: '2026-12-21',
        note: 'Backs the context of The first triumvirate, 60 BC–53 BC.',
      },
      {
        title: 'Marcus Licinius Crassus',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Marcus-Licinius-Crassus',
        read: '2026-12-21',
        note: 'Backs the context of The first triumvirate, 60 BC–53 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'livia',
    name: 'Livia',
    kind: 'person',
    when: {
      from: {
        year: 58,
        era: 'BC',
      },
      to: {
        year: 29,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 240.4',
          by: 'Uriah Smith',
          text: 'as Augustus was about to nominate his successor, his wife, Livia, besought him to nominate Tiberius (her son by a former husband); but the',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
    ],
    context:
      "Livia Drusilla was the wife of Augustus and mother, by her first husband, of Tiberius and Drusus. She was influential throughout her husband's reign and was suspected by ancient writers of clearing her son's way to the throne. After Augustus's death she remained powerful under Tiberius until her own death in AD 29.",
    references: [
      {
        title: 'Livia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Livia',
        read: '2026-12-21',
        note: 'Backs the context of Livia, 58 BC–29 AD.',
      },
      {
        title: 'Livia Drusilla',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Livia-Drusilla',
        read: '2026-12-21',
        note: 'Backs the context of Livia, 58 BC–29 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'cleopatra',
    name: 'Cleopatra VII',
    kind: 'reign',
    when: {
      from: {
        year: 51,
        era: 'BC',
      },
      to: {
        year: 30,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 235.4',
          by: 'Uriah Smith',
          text: 'He left the crown and kingdom of Egypt to his eldest son and daughter, Ptolemy and Cleopatra.',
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
          ref: 'DAR 247.1',
          by: 'Uriah Smith',
          text: 'Antony was sent into Egypt on government business, but fell a victim to the arts and charms of Cleopatra, Egypt’s dissolute queen.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 249.3',
          by: 'Uriah Smith',
          text: 'First, Cleopatra, as already described, suddenly withdrew from the battle, taking sixty ships of the line with her.',
        },
        prophecy: {
          verse: 'Daniel 11:26',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 250.3',
          by: 'Uriah Smith',
          text: 'his victories in a three-days’ triumph, — a triumph which Cleopatra herself would have graced, as one of the royal captives, had she not',
        },
        prophecy: {
          verse: 'Daniel 11:28',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 211.2',
          by: 'S. N. Haskell',
          text: 'The Roman senate in whose charge Cleopatra and her brother, Ptolemy Dionysius, had been placed by their father, had requested Pompey to visit Egypt to settle difficulties.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        cites: 'Dion',
      },
    ],
    context:
      'Cleopatra VII was the last Ptolemaic ruler of Egypt, able, learned and the only one of her line to speak Egyptian. She held her throne through Julius Caesar, by whom she had a son, and then through Mark Antony, whom she married and who gave her and her children eastern lands. Defeated with Antony at Actium in 31 BC, she killed herself in 30 BC, and Egypt became a Roman province.',
    references: [
      {
        title: 'Cleopatra',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cleopatra',
        read: '2026-12-21',
        note: 'Backs the context of Cleopatra VII, 51 BC–30 BC.',
      },
      {
        title: 'Cleopatra queen of Egypt',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Cleopatra-queen-of-Egypt',
        read: '2026-12-21',
        note: 'Backs the context of Cleopatra VII, 51 BC–30 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'alexandrian-war',
    name: "Caesar's Alexandrian war",
    kind: 'battle',
    when: {
      from: {
        year: 48,
        era: 'BC',
      },
      to: {
        year: 47,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 235.4',
          by: 'Uriah Smith',
          text: 'He left the crown and kingdom of Egypt to his eldest son and daughter, Ptolemy and Cleopatra.',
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
          ref: 'SDP 211.2',
          by: 'S. N. Haskell',
          text: 'The Roman senate in whose charge Cleopatra and her brother, Ptolemy Dionysius, had been placed by their father, had requested Pompey to visit Egypt to settle difficulties.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        cites: 'Dion',
      },
    ],
    context:
      "When Caesar came to Alexandria after Pharsalus, Egypt was split between the boy king Ptolemy XIII, ruled by his minister Pothinus and general Achillas, and his sister Cleopatra, whom they had driven out. Cleopatra had herself carried to Caesar, the story says in a bedroll by Apollodorus, and Caesar backed her. Besieged in the palace quarter through the winter, he held out until relief came; Ptolemy XIII drowned in the Nile in 47 BC, and Cleopatra ruled with Rome's support.",
    references: [
      {
        title: 'Siege of Alexandria (47 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Alexandria_(47_BC)',
        read: '2026-12-21',
        note: "Backs the context of Caesar's Alexandrian war, 48 BC–47 BC.",
      },
      {
        title: 'Ptolemy XIII Theos Philopator',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_XIII_Theos_Philopator',
        read: '2026-12-21',
        note: "Backs the context of Caesar's Alexandrian war, 48 BC–47 BC.",
      },
    ],
    differs: [],
  },
  {
    id: 'caesar-africa-spain',
    name: "Caesar's wars in Africa and Spain",
    kind: 'battle',
    when: {
      from: {
        year: 46,
        era: 'BC',
      },
      to: {
        year: 45,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 239.2',
          by: 'Uriah Smith',
          text: 'After this conquest, Caesar defeated the last remaining fragments of Pompey’s party, Cato and Scipio in Africa, and Labienus and Varus in Spain.',
        },
        prophecy: {
          verse: 'Daniel 11:19',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
    ],
    context:
      "After Pharsalus the followers of Pompey regrouped in Africa under Metellus Scipio and Cato with King Juba. Caesar beat them at Thapsus in 46 BC, and Cato killed himself at Utica. Pompey's sons and Labienus raised Spain, and at Munda in 45 BC Caesar won his last and hardest battle, ending the civil war.",
    references: [
      {
        title: 'Battle of Thapsus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Thapsus',
        read: '2026-12-21',
        note: "Backs the context of Caesar's wars in Africa and Spain, 46 BC–45 BC.",
      },
      {
        title: 'Battle of Munda',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Munda',
        read: '2026-12-21',
        note: "Backs the context of Caesar's wars in Africa and Spain, 46 BC–45 BC.",
      },
    ],
    differs: [],
  },
  {
    id: 'triumvirate',
    name: 'Second Triumvirate and Philippi',
    kind: 'other',
    when: {
      from: {
        year: 43,
        era: 'BC',
      },
      to: {
        year: 36,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.1',
          by: 'Uriah Smith',
          text: 'Egypt was entrusted by the Roman Senate to M. Emilius Lepidus, who appointed Aristomenes, an old and experienced minister of that court, his guardian.',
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
          ref: 'DAR 239.2',
          by: 'Uriah Smith',
          text: 'Cassius, Brutus, and other conspirators rushed upon him, and he fell, pierced with twenty-three wounds.',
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
          text: 'Combining with Mark Antony and Lepidus to avenge the death of Caesar, they formed what is called the triumvirate form of government.',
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
          ref: 'DAR 247.1',
          by: 'Uriah Smith',
          text: 'Mark Antony, Augustus Caesar, and Lepidus constituted the Triumvirate which had sworn to avenge the death of Julius Caesar.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 659.3',
          by: 'Uriah Smith',
          text: 'follows: (1) kingly; (2) consular; (3) decemvirate; (4) dictatorial; (5) triumvirate; (6) imperial; and (7) papal.',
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
          ref: 'SDP 211.2',
          by: 'S. N. Haskell',
          text: 'It was during the rule of the first triumvirate that Egypt, the kingdom of the south, was again entered by Rome.',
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
          ref: 'SSP 227.3',
          by: 'S. N. Haskell',
          text: 'This was the triumvirate.',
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
          text: 'the consuls, the tribunes, the decemvirs, and then to the triumvirs, and finally the revolution which turned it into an empire, had each placed',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
    ],
    context:
      "After Caesar's murder, Octavian, Antony and Lepidus took power together in 43 BC as triumvirs, proscribing their enemies, among them Cicero. In 42 BC they defeated Caesar's murderers Brutus and Cassius at Philippi in Macedonia; both killed themselves. Lepidus was pushed aside in 36 BC, leaving Octavian in the West and Antony in the East.",
    references: [
      {
        title: 'Second Triumvirate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Second_Triumvirate',
        read: '2026-12-21',
        note: 'Backs the context of Second Triumvirate and Philippi, 43 BC–36 BC.',
      },
      {
        title: 'Battle of Philippi',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Philippi',
        read: '2026-12-21',
        note: 'Backs the context of Second Triumvirate and Philippi, 43 BC–36 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'herod-the-great',
    name: 'Herod the Great',
    kind: 'reign',
    when: {
      from: {
        year: 37,
        era: 'BC',
      },
      to: {
        year: 4,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 140.2',
          by: 'Uriah Smith',
          text: '“When Herod died,” says a forcible writer, “he went down to the grave with infamy; and earth had one murderer, one persecutor, less, and hell one victim more.',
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
          ref: 'DAR 201.2',
          by: 'Uriah Smith',
          text: 'But Christ was born before the death of Herod; and it was afterward ascertained on the clearest evidence that the death of Herod occurred in April, U. C. 750.',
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
          ref: 'DAR 510.4',
          by: 'Uriah Smith',
          text: 'after describing the siege of Jerusalem by the Romans and Herod, and its capitulation in the spring of B. C. 37, after an obstinate',
        },
        prophecy: {
          verse: 'Revelation 12:4',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
        dated: {
          words: 'B. C. 37',
          year: {
            year: 37,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 214.3',
          by: 'S. N. Haskell',
          text: 'was born in Bethlehem of Judea in the days of Herod the king behold, there came wise men from the east to Jerusalem, saying',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 211.1',
          by: 'S. N. Haskell',
          text: 'There was in the days of Herod, the king of Judæa, a certain priest named Zacharias, of the course of Abia: and his wife',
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
          ref: 'SSP 214.2',
          by: 'S. N. Haskell',
          text: 'Herod sat as king, but only by consent of the emperor, to whom he paid tribute.',
        },
        prophecy: {
          verse: 'Revelation 12:3',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 215.1',
          by: 'S. N. Haskell',
          text: 'The history of the decree of Herod, who caused the slaying of “all the children that were in Bethlehem, and in all the coasts',
        },
        prophecy: {
          verse: 'Revelation 12:4',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 242.2',
          by: 'S. N. Haskell',
          text: 'Then Herod, when he saw that he was mocked of the wise men, was exceeding wroth, and sent forth, and slew all the children',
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
          ref: 'SSP 354.2',
          by: 'S. N. Haskell',
          text: 'of Bethlehem, weeping for their children in the days of Herod, and was a type of every mother in Israel called to mourn the',
        },
        prophecy: {
          verse: 'Revelation 21',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
    ],
    context:
      'Herod, an Idumean, was made king of Judea by the Roman senate in 40 BC and took Jerusalem in 37 BC. A ruthless but able ruler under Rome, he rebuilt the temple on a grand scale and built Caesarea and the fortresses of Masada and Herodium. He had several of his own family killed. He died in 4 BC, which places the birth of Jesus a little before that year.',
    references: [
      {
        title: 'Herod the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Herod_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Herod the Great, 37 BC–4 BC.',
      },
      {
        title: 'Herod king of Judaea',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Herod-king-of-Judaea',
        read: '2026-12-21',
        note: 'Backs the context of Herod the Great, 37 BC–4 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'actium-31',
    name: 'Battle of Actium',
    kind: 'battle',
    when: {
      from: {
        year: 31,
        era: 'BC',
        date: '09-02',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 246.7',
          by: 'Uriah Smith',
          text: 'The war was the war between Egypt and Rome; and the battle was the battle of Actium.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 227.2',
          by: 'S. N. Haskell',
          text: '228 three hundred and sixty years, “a time,” after the victory of Octavius over Antony at Actium, which placed him as sole ruler on the Roman throne.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 338.3',
          by: 'Alexander Keith',
          text: 'The pope sent a legate to the emperor ; but no army of Romans, in the hour of need, embarked anew from Brundusium to Byzantium.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "On 2 September 31 BC, off Actium on the Ambracian Gulf of western Greece, Octavian's fleet under Agrippa defeated the fleet of Antony and Cleopatra. Cleopatra's ships broke away and Antony followed, and his army surrendered. Egypt fell the next year, leaving Octavian sole master of the Roman world, and Rome's civil wars were over.",
    references: [
      {
        title: 'Battle of Actium',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Actium',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Actium, 31 BC.',
      },
      {
        title: 'Battle of Actium',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Actium',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Actium, 31 BC.',
      },
    ],
    differs: [],
    landmark: 'actium',
  },
];
