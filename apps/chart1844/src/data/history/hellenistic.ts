import type { NamedRecord } from './schema.ts';

/** The records of history from Alexander to Actium: Grecia, the Seleucids and Ptolemies, and the rise of Rome. */
export const hellenistic: ReadonlyArray<NamedRecord> = [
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
        ref: 'DAR 54.3',
        names: 'Bessus',
        text: 'At length two traitors, Bessus and Nabarzanes, seized the unfortunate prince, shut him up in a close cart, and fled with him as their prisoner toward Bactria.',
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
        ref: 'DAR 55.2',
        names: 'campaign into India',
        text: 'He entered upon a pompous campaign into India, because, according to Grecian fable, Bacchus and Hercules, two sons of Jupiter, whose son he also',
      },
    ],
    context:
      'In 327 BC Alexander crossed the Hindu Kush into the Indus valley, and in 326 he defeated King Porus at the Hydaspes river. When he wanted to press on to the Ganges, his exhausted army mutinied at the Hyphasis and he turned back. He sailed down the Indus and led part of the army home through the Gedrosian desert, where many died.',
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
        ref: 'DAR 147.3',
        names: 'Alexander’s son',
        text: 'It is also very remarkable that Alexander’s son by Roxana was named Alexander AEgus, or the son of the goat; and some of Alexander’s',
      },
      {
        ref: 'DAR 150.1',
        names: 'Alexander AEgus',
        text: 'By him, and Alexander’s infant sons, Alexander AEgus and Hercules, the name and show of the Macedonian empire were for a time sustained; but',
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
        ref: 'DAR 55.2',
        names: 'B. C. 323',
        text: 'which he died eleven days later, in May or June, B. C. 323, while yet he stood only at the threshold of mature life',
        dated: {
          words: 'B. C. 323',
          year: {
            year: 323,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 223.2',
        names: 'B. C. 323',
        text: 'His will led him, B. C. 323, into a drunken debauch, as the result of which he died as the fool dieth; and his',
        dated: {
          words: 'B. C. 323',
          year: {
            year: 323,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 273.3',
        names: 'death of Alexander',
        text: 'for these powers other than those which shortly after the death of Alexander, constituted respectively the southern and northern divisions of his empire.',
      },
      {
        ref: 'SDP 185.2',
        names: 'Alexander died',
        text: 'It was while in Babylon, directing affairs in that ancient Eastern capital, that Alexander died, probably as a result of intemperance and excess.',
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
        ref: 'DAR 150.1',
        names: 'Philip Aridaeus',
        text: 'It was finally agreed, after a seven days’ contest, that his natural brother, Philip Aridaeus, should be declared king.',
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
        ref: 'DAR 59.1',
        names: 'four horns',
        text: 'four heads of the leopard of chapter 7, and the four horns of the goat of chapter 8.',
      },
      {
        ref: 'DAR 64.2',
        names: 'four horns',
        text: 'The division of the Grecian kingdom, denoted by the four horns of the goat and the four heads of the leopard, dates back to',
      },
      {
        ref: 'DAR 117.3',
        names: 'Cassander',
        text: 'Cassander had Macedon and Greece in the west; Lysimachus had Thrace and the parts of Asia on the Hellespont and Bosporus in the north',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 117.4',
        names: 'four horns',
        text: 'The leopard had four heads, the rough goat four horns, the kingdom was to have four divisions; and thus it was.',
      },
      {
        ref: 'DAR 150.1',
        names: 'four winds of heaven',
        text: 'for four notable horns were to come up toward the four winds of heaven in place of the great horn that was broken.',
      },
      {
        ref: 'DAR 151.3',
        names: 'four horns',
        text: 'The little horn came out of one of the four horns of the goat.',
      },
      {
        ref: 'DAR 180.3',
        names: 'four horns',
        text: 'by the second phase of the goat, when it had four horns which came up in the place of the first, which was broken.',
      },
      {
        ref: 'DAR 223.2',
        names: 'Cassander',
        text: 'The kingdom was rent into four divisions, and taken possession of by Alexander’s four ablest, or perhaps most ambitious and unprincipled generals, — Cassander, Lysimachus, Seleucus, and Ptolemy.',
      },
      {
        ref: 'DAR 224.2',
        names: 'four winds of heaven',
        text: 'Alexander’s empire was divided, the different portions lay toward the four winds of heaven, west, north, east, and south; these divisions of course to',
      },
      {
        ref: 'DAR 225.1',
        names: 'Cassander',
        text: 'Cassander was very soon conquered by Lysimachus, and his kingdom, Greece and Macedon, annexed to Thrace.',
      },
      {
        ref: 'SDP 92.1',
        names: 'four generals',
        text: 'It also had four heads, which symbolized the division of Alexander’s empire after his death, when his four generals took his kingdom and dominion was given to them.',
      },
      {
        ref: 'SDP 108.4',
        names: 'four notable ones',
        text: '“When he was strong, the great horn was broken, and for it came up four notable ones toward the four winds of heaven.”',
      },
      {
        ref: 'SDP 109.1',
        names: 'Lysimachus',
        text: 'Ptolemy had Egypt to the south; Seleucus took Syria and the eastern division; Lysimachus had Asia Minor and territory to the north; while Cassander had Greece or the western division.',
      },
      {
        ref: 'SDP 179.3',
        names: 'four kingdoms',
        text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SDP 188.1',
        names: 'Lysimachus',
        text: 'should hold Egypt; Seleucus should take Syria and the east; Lysimachus had Thrace and Asia Minor, and Cassander was located in Greece.',
      },
      {
        ref: 'SDP 188.2',
        names: 'Lysimachus',
        text: 'In 281 B. C., after intrigues too numerous to mention, Seleucus met Lysimachus and slew him in battle.',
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
    ],
    differs: [],
    landmark: 'four-kingdoms-301',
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
        ref: 'DAR 150.1',
        names: 'Seleucidae',
        text: 'from whom came the line of kings known as the “Seleucidae,” so famous in history; and (4) Ptolemy, son of Lagus, who had Egypt',
      },
      {
        ref: 'DAR 151.2',
        names: 'Syrian king',
        text: 'The first is that the “little horn” here introduced denotes the Syrian king, Antiochus Epiphanes; the second, that it denotes the Roman power.',
      },
      {
        ref: 'DAR 151.4',
        names: 'Syrian horn',
        text: 'over the Syrian portion of Alexander’s empire, thus constituting the Syrian horn of the goat, until that country was conquered by the Romans, twenty-six',
      },
      {
        ref: 'DAR 152.1',
        names: 'Syrian kings',
        text: 'apply the little horn to any one of these twenty-six Syrian kings, it should certainly be applied to the most powerful and illustrious of',
      },
      {
        ref: 'DAR 225.4',
        names: 'king of Syria',
        text: 'Especially was this the case with Ptolemy Philadelphus, the second king of Egypt, and Antiochus Theos, third king of Syria.',
      },
      {
        ref: 'DAR 226.5',
        names: 'kingdom of Seleucus',
        text: 'raised in Egypt, requiring his return home, he plundered the kingdom of Seleucus, took forty thousand talents of silver and precious vessels, and two',
      },
      {
        ref: 'DAR 227.1',
        names: 'kingdom of Seleucus',
        text: 'Justin asserts that if Ptolemy had not been recalled into Egypt by a domestic sedition, he would have possessed the whole kingdom of Seleucus.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 228.4',
        names: 'Syrian king',
        text: 'with a numerous army to check the progress of the Syrian king.',
      },
      {
        ref: 'DAR 231.3',
        names: 'king of Syria',
        text: '“Antiochus, king of Syria, and Philip, king of Macedonia, during the reign of Ptolemy Philopater, had discovered the strongest zeal for the interests of',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 245.1',
        names: 'Syrian kings',
        text: 'The Jews, being grievously oppressed by the Syrian kings, sent an embassy to Rome, to solicit the aid of the Romans, and to join',
      },
      {
        ref: 'SDP 188.2',
        names: 'Syriac kings',
        text: 'The third in the line of Greco-Syriac kings was Antiochus Theos, who was reigning in Syria while Ptolemy Philadelphus was on the Egyptian throne.',
      },
      {
        ref: 'SDP 193.1',
        names: 'Syriac division',
        text: 'Consequently it must be right to conclude that it is the Greco-Syriac division, rather than the Egyptian division, which will do the work of which Alexander was the forerunner.',
      },
      {
        ref: 'SDP 195.3',
        names: 'Syrian throne',
        text: 'About the time of the accession of Antiochus Magnus to the Syrian throne, Ptolemy Philopater took the throne in Egypt.',
      },
      {
        ref: 'SDP 202.3',
        names: 'Macedon and Syria',
        text: 'heir to the throne of Egypt, and the kings of Macedon and Syria planned his overthrow and the division of his empire.',
      },
      {
        ref: 'SDP 210.2',
        names: 'Eastern empire',
        text: 'Antioch and every fortified station of the Eastern empire crumbled as he advanced.',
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
        title: 'Seleucid empire',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Seleucid-Empire',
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
        ref: 'DAR 150.1',
        names: 'Lagidae',
        text: 'of Lagus, who had Egypt, and from whom sprang the “Lagidae.”',
      },
      {
        ref: 'DAR 154.1',
        names: 'Egypt was made a province of the Roman empire',
        text: 'Egypt was made a province of the Roman empire B. C. 30, and continued such for some centuries.',
        dated: {
          words: 'B. C. 30',
          year: {
            year: 30,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 225.4',
        names: 'kings of Egypt',
        text: 'There were frequent wars between the kings of Egypt and Syria.',
      },
      {
        ref: 'DAR 226.5',
        names: 'kingdom of Egypt',
        text: 'no sooner succeeded his 227 father, Ptolemy Philadelphus, in the kingdom of Egypt, than, burning to avenge the death of his sister, Berenice, he',
      },
      {
        ref: 'DAR 227.1',
        names: 'kings of Egypt',
        text: 'kept for some years afterward by the garrisons of the kings of Egypt.',
      },
      {
        ref: 'DAR 228.2',
        names: 'Egyptian general',
        text: 'after which Antiochus returned and overcame in battle Nicholaus, the Egyptian general, and had thoughts of invading Egypt itself.',
      },
      {
        ref: 'DAR 228.4',
        names: 'kingdom of Egypt',
        text: 'Ptolemy Philopater succeeded his father, Euergetes, in the kingdom of Egypt, being advanced to the crown not long after Antiochus Magnus had succeeded his brother in the government of Syria.',
      },
      {
        ref: 'DAR 230.2',
        names: 'throne of Egypt',
        text: 'leisure for any enterprise, when young Epiphanes came to the throne of Egypt; and thinking this too good an opportunity for enlarging his dominion',
      },
      {
        ref: 'DAR 231.2',
        names: 'king of Egypt',
        text: 'The Romans interfered in behalf of the young king of Egypt, determined that he should be protected from the ruin devised by Antiochus and Philip.',
      },
      {
        ref: 'DAR 233.1',
        names: 'king of Egypt',
        text: 'The tuition of the young king of Egypt was entrusted by the Roman Senate to M. Emilius Lepidus, who appointed Aristomenes, an old and',
      },
      {
        ref: 'DAR 233.3',
        names: 'generals of Egypt',
        text: 'Three of the ablest generals of Egypt, with their best forces, were sent to raise the siege, but without success.',
      },
      {
        ref: 'DAR 235.4',
        names: 'kingdom of Egypt',
        text: 'He left the crown and kingdom of Egypt to his eldest son and daughter, Ptolemy and Cleopatra.',
      },
      {
        ref: 'DAR 274.3',
        names: 'Ptolemies',
        text: 'Egypt, the land of the Pharaohs and the Ptolemies, would be a noble field for new triumphs.” — White’s History of France, p. 469.',
      },
      {
        ref: 'SDP 188.2',
        names: 'Egyptian throne',
        text: 'The third in the line of Greco-Syriac kings was Antiochus Theos, who was reigning in Syria while Ptolemy Philadelphus was on the Egyptian throne.',
      },
      {
        ref: 'SDP 193.1',
        names: 'Egyptian division',
        text: 'Consequently it must be right to conclude that it is the Greco-Syriac division, rather than the Egyptian division, which will do the work of which Alexander was the forerunner.',
      },
      {
        ref: 'SDP 197.2',
        names: 'Ptolemies',
        text: 'with the design of swallowing the entire dominion of the Ptolemies, But the Most High ruleth in the kingdoms of men, and Antiochus was',
      },
      {
        ref: 'SDP 202.3',
        names: 'throne of Egypt',
        text: 'C. that the child, Ptolemy Epiphanes, fell heir to the throne of Egypt, and the kings of Macedon and Syria planned his overthrow and',
      },
      {
        ref: 'SDP 206.1',
        names: 'king of Egypt',
        text: 'It was Antiochus IV who proposed to unite with Philip V of Macedon against the young king of Egypt when Rome interfered.',
      },
      {
        ref: 'SDP 211.2',
        names: 'Ptolemies',
        text: 'with Arsinoë, a representative of the royal family of the Ptolemies.',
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
        ref: 'DAR 117.3',
        names: 'Ptolemy',
        text: 'of Asia on the Hellespont and Bosporus in the north; Ptolemy received Egypt, Lydia, Arabia, Palestine, and Coele-Syria in the south; and Seleucus had',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 150.1',
        names: 'Ptolemy, son of Lagus',
        text: 'known as the “Seleucidae,” so famous in history; and (4) Ptolemy, son of Lagus, who had Egypt, and from whom sprang the “Lagidae.”',
      },
      {
        ref: 'DAR 223.2',
        names: 'Ptolemy',
        text: 'The kingdom was rent into four divisions, and taken possession of by Alexander’s four ablest, or perhaps most ambitious and unprincipled generals, — Cassander, Lysimachus, Seleucus, and Ptolemy.',
      },
      {
        ref: 'DAR 224.2',
        names: 'Ptolemy',
        text: 'Syria and Babylon, which lay principally to the east; and Ptolemy had Egypt and the neighboring countries, which lay to the south.',
      },
      {
        ref: 'DAR 225.2',
        names: 'Ptolemy',
        text: 'Ptolemy annexed Cyprus, Phoenicia, Caria, Cyrene, and many islands and cities to Egypt.',
      },
      {
        ref: 'SDP 109.1',
        names: 'Ptolemy',
        text: 'Ptolemy had Egypt to the south; Seleucus took Syria and the eastern division; Lysimachus had Asia Minor and territory to the north; while Cassander had Greece or the western division.',
      },
      {
        ref: 'SDP 188.1',
        names: 'Ptolemy',
        text: 'Finally in 302 B. C. it was settled that Ptolemy should hold Egypt; Seleucus should take Syria and the east; Lysimachus had Thrace and',
        dated: {
          words: '302 B. C.',
          year: {
            year: 302,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 188.2',
        names: 'Ptolemy',
        text: 'Seleucus, the king of the north, now held territory which had formerly belonged to three generals, while Ptolemy retained the southern division.',
      },
      {
        ref: 'SDP 190.1',
        names: 'Ptolemy Soter',
        text: 'In the days of Ptolemy Soter, many Jews flocked into Egypt, and those who remained in Jerusalem and Palestine imbibed many of the ideas of the Greeks.',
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
        ref: 'DAR 51.2',
        names: 'Seleucus Nicator',
        text: 'In the year 294 B. C., Seleucus Nicator built the city of New Babylon in its neighborhood, and took much of the material and',
        dated: {
          words: '294 B. C.',
          year: {
            year: 294,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 117.3',
        names: 'Seleucus',
        text: 'Egypt, Lydia, Arabia, Palestine, and Coele-Syria in the south; and Seleucus had Syria and all the rest of Alexander’s dominions in the east.',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 150.1',
        names: 'Seleucus',
        text: 'the neighboring countries; (2) Lysimachus, who had Asia Minor; (3) Seleucus, who had Syria and Babylon, and from whom came the line of kings',
      },
      {
        ref: 'DAR 151.4',
        names: 'Seleucus',
        text: 'From the time that Seleucus made himself king over the Syrian portion of Alexander’s empire, thus constituting the Syrian horn of the goat, until',
      },
      {
        ref: 'DAR 223.2',
        names: 'Seleucus',
        text: 'The kingdom was rent into four divisions, and taken possession of by Alexander’s four ablest, or perhaps most ambitious and unprincipled generals, — Cassander, Lysimachus, Seleucus, and Ptolemy.',
      },
      {
        ref: 'DAR 224.2',
        names: 'Seleucus',
        text: 'Hellespont and Bosporus, which lay to the north of Palestine; Seleucus had Syria and Babylon, which lay principally to the east; and Ptolemy had',
      },
      {
        ref: 'DAR 225.1',
        names: 'Seleucus',
        text: 'And Lysimachus was in turn conquered by Seleucus, and Macedon and Thrace annexed to Syria.',
      },
      {
        ref: 'DAR 225.2',
        names: 'Seleucus',
        text: 'This must refer to Seleucus, who, as already stated, having annexed Macedon and Thrace to Syria, thus became possessor of three parts out of',
      },
      {
        ref: 'SDP 109.1',
        names: 'Seleucus',
        text: 'Ptolemy had Egypt to the south; Seleucus took Syria and the eastern division; Lysimachus had Asia Minor and territory to the north; while Cassander had Greece or the western division.',
      },
      {
        ref: 'SDP 188.1',
        names: 'Seleucus',
        text: 'B. C. it was settled that Ptolemy should hold Egypt; Seleucus should take Syria and the east; Lysimachus had Thrace and Asia Minor, and',
      },
      {
        ref: 'SDP 188.2',
        names: 'Seleucus',
        text: 'In 281 B. C., after intrigues too numerous to mention, Seleucus met Lysimachus and slew him in battle.',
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
        ref: 'DAR 225.4',
        names: 'Laodice',
        text: 'that Antiochus Theos should put away his former 226 wife, Laodice, and her two sons, and should marry Berenice, the daughter of Ptolemy Philadelphus.',
      },
      {
        ref: 'DAR 226.1',
        names: 'Laodice',
        text: 'And so it proved; for some time shortly after, in a fit of love, Antiochus brought back his former wife, Laodice, and her children, to court again.',
      },
      {
        ref: 'DAR 226.2',
        names: 'Laodice',
        text: 'Laodice, not content with poisoning her husband, Antiochus, caused Berenice to be murdered.',
        cites: 'Jerome',
      },
      {
        ref: 'DAR 226.5',
        names: 'Laodice',
        text: 'north, that is, of Seleucus Callinicus, who, with his mother, Laodice, reigned in Syria.',
      },
      {
        ref: 'DAR 227.1',
        names: 'Laodice',
        text: 'Appian informs us that Laodice, having killed Antiochus, and after him both Berenice and her child, Ptolemy, the son of Philadelphus, to revenge those',
        cites: 'Appian',
      },
      {
        ref: 'SDP 194.1',
        names: 'Laodice',
        text: 'Antiochus put away his lawful wife, Laodice, in order to marry Berenice, and the results of this transgression of God’s law are given by the pen of inspiration.',
      },
      {
        ref: 'SDP 195.1',
        names: 'Laodice',
        text: 'Ptolemy Euergetes then returned to his own kingdom, where he outlived Antiochus Callinicus, the son of Laodice.',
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
        ref: 'DAR 237.1',
        names: 'Alexandrian library',
        text: 'the buildings of the city took fire, and the famous Alexandrian library, containing nearly 400,000 volumes, was destroyed.',
      },
      {
        ref: 'SDP 192.1',
        names: 'Alexandrian Library',
        text: 'Ptolemy Philadelphus founded the Alexandrian Library, and it was he who encouraged the translation of the Old Testament into Greek.',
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
        ref: 'DAR 225.4',
        names: 'Ptolemy Philadelphus',
        text: 'Especially was this the case with Ptolemy Philadelphus, the second king of Egypt, and Antiochus Theos, third king of Syria.',
      },
      {
        ref: 'DAR 226.5',
        names: 'Ptolemy Philadelphus',
        text: 'He had no sooner succeeded his 227 father, Ptolemy Philadelphus, in the kingdom of Egypt, than, burning to avenge the death of his sister',
      },
      {
        ref: 'DAR 227.1',
        names: 'Philadelphus',
        text: 'him both Berenice and her child, Ptolemy, the son of Philadelphus, to revenge those murders, invaded Syria, slew Laodice, and proceeded as far as',
      },
      {
        ref: 'SDP 188.2',
        names: 'Ptolemy Philadelphus',
        text: '189 The Ptolemy who gained Egypt was surnamed Soter, or Saviour, and on his death he was succeeded by his son, Ptolemy Philadelphus.',
      },
      {
        ref: 'SDP 192.1',
        names: 'Ptolemy Philadelphus',
        text: 'Ptolemy Philadelphus founded the Alexandrian Library, and it was he who encouraged the translation of the Old Testament into Greek.',
      },
      {
        ref: 'SDP 194.1',
        names: 'Ptolemy Philadelphus',
        text: 'daughter of the king of the south [Berenice, daughter of Ptolemy Philadelphus] shall come to the king of the north [Antiochus Theos] to make',
      },
      {
        ref: 'SDP 195.1',
        names: 'Ptolemy Philadelphus',
        text: 'Ptolemy Euergetes, son of Ptolemy Philadelphus, is here described.',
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
        title: 'Lighthouse_of_Alexandria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Lighthouse_of_Alexandria',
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
        ref: 'SDP 188.2',
        names: 'Antiochus Soter',
        text: 'The Seleucus who gained the three divisions was succeeded by his son Antiochus Soter, who was killed by the Gauls in Asia Minor.',
      },
    ],
    context:
      "Antiochus I, son of Seleucus I, ruled the Seleucid kingdom from his father's murder in 281 BC. He won the name Soter, saviour, by defeating the Gauls, or Galatians, who had invaded Asia Minor, in the so-called Elephant Battle about 275 BC, and fought the First Syrian War against Ptolemy II. He died in 261 BC; Haskell says the Gauls killed him.",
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
        ref: 'DAR 225.4',
        names: 'Berenice',
        text: '226 wife, Laodice, and her two sons, and should marry Berenice, the daughter of Ptolemy Philadelphus.',
      },
      {
        ref: 'DAR 226.1',
        names: 'Berenice',
        text: 'of his temper, Antiochus should again disgrace her, and recall Berenice; and conceiving that nothing short of his death would be an effectual safeguard',
      },
      {
        ref: 'DAR 226.2',
        names: 'Berenice',
        text: '“But she [Berenice] shall be given up.”',
        cites: 'Jerome',
      },
      {
        ref: 'DAR 226.5',
        names: 'Berenice',
        text: 'This branch out of the same root with Berenice was her brother, Ptolemy Euergetes.',
      },
      {
        ref: 'DAR 227.1',
        names: 'Berenice',
        text: 'us that Laodice, having killed Antiochus, and after him both Berenice and her child, Ptolemy, the son of Philadelphus, to revenge those murders, invaded',
      },
      {
        ref: 'SDP 194.1',
        names: 'Berenice',
        text: 'associated; for the daughter of the king of the south [Berenice, daughter of Ptolemy Philadelphus] shall come to the king of the north [Antiochus',
      },
      {
        ref: 'SDP 195.1',
        names: 'Berenice',
        text: 'This aroused the royal house of Egypt, and a brother of Berenice, a shoot from her roots, advanced into the territory of Antiochus with a large army.',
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
      {
        title: 'Ptolemy_III_Euergetes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_III_Euergetes',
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
        ref: 'DAR 471.1',
        names: 'Scipio and Hannibal',
        text: '“‘Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
      },
      {
        ref: 'SDP 204.3',
        names: 'for one hundred years Rome fought for supremacy',
        text: 'Carthage, a rival city on the south of the Mediterranean, was the first point of attack, and for one hundred years Rome fought for supremacy.',
      },
      {
        ref: 'SSTR 33.1',
        names: 'Scipio and Hannibal',
        text: '“Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
      },
      {
        ref: 'PREX2 164.2',
        names: 'Scipio and Hannibal',
        text: '“‘Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
      },
      {
        ref: 'SOT1 276.4',
        names: 'Scipio and Hannibal',
        text: '“ Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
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
        ref: 'DAR 225.4',
        names: 'Antiochus Theos',
        text: 'Especially was this the case with Ptolemy Philadelphus, the second king of Egypt, and Antiochus Theos, third king of Syria.',
      },
      {
        ref: 'DAR 226.1',
        names: 'Antiochus',
        text: '“But she shall not retain the power of the arm;” that is, her interest and power with Antiochus.',
      },
      {
        ref: 'DAR 226.2',
        names: 'Antiochus',
        text: 'Laodice, not content with poisoning her husband, Antiochus, caused Berenice to be murdered.',
        cites: 'Jerome',
      },
      {
        ref: 'DAR 227.1',
        names: 'Antiochus',
        text: 'Appian informs us that Laodice, having killed Antiochus, and after him both Berenice and her child, Ptolemy, the son of Philadelphus, to revenge those',
        cites: 'Appian',
      },
      {
        ref: 'SDP 188.2',
        names: 'Antiochus Theos',
        text: 'The third in the line of Greco-Syriac kings was Antiochus Theos, who was reigning in Syria while Ptolemy Philadelphus was on the Egyptian throne.',
      },
      {
        ref: 'SDP 194.1',
        names: 'Antiochus Theos',
        text: 'Ptolemy Philadelphus] shall come to the king of the north [Antiochus Theos] to make agreements.”',
      },
    ],
    context:
      "Antiochus II, called Theos (god), was a Seleucid king who fought Ptolemy II in the Second Syrian War. The peace was sealed by his marriage to Ptolemy's daughter Berenice, for which he put away his first wife Laodice. He later went back to Laodice and died at Ephesus in 246 BC, it was said poisoned by her, setting off a war over the succession.",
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
        ref: 'DAR 84.2',
        names: 'Septuagint',
        text: 'At the end of verse 30 the Septuagint adds: “And he advanced them to be governors over all the Jews that were in his kingdom.”',
      },
      {
        ref: 'DAR 89.1',
        names: 'Septuagint',
        text: 'The Septuagint has the singular, the Spirit of the holy God.',
      },
      {
        ref: 'DAR 119.4',
        names: 'Septuagint',
        text: 'The Septuagint has ἐτέθησαν (etethesan), which is defined to mean “to set, put, place; to set up; to erect.”',
      },
      {
        ref: 'DAR 192.2',
        names: 'Septuagint',
        text: 'is the version used in the Vatican copy of the Septuagint, as being the most faithful), it is rendered by συνετμήθησαν (sunetmethesan), were cut',
      },
      {
        ref: 'DAR 192.3',
        names: 'Septuagint',
        text: '“Thus Chaldaic and Rabbinical authority, and that of the earliest versions, the Septuagint and Vulgate, give the single signification of cutting off, to this verb.”',
      },
      {
        ref: 'DAR 207.2',
        names: 'Septuagint',
        text: 'all the ancient versions, except the Vatican copy of the Septuagint, which reads 2400, followed by Symmachus; and some copies noticed by Jerome, 2200',
        cites: 'Hales',
      },
      {
        ref: 'DAR 220.4',
        names: 'Septuagint',
        text: 'The word with is, in the Septuagint, meta, and signifies, not against; but in common with, along-side of; that is, the angel of God',
      },
      {
        ref: 'DAR 225.2',
        names: 'Septuagint',
        text: 'The Septuagint translates the verse thus: “And the king of the south shall be strong, and one of his [Alexander’s] princes shall be strong above him.”',
      },
      {
        ref: 'DAR 310.3',
        names: 'Septuagint',
        text: 'A literal translation of the Septuagint seems to present it in a clearer light: “When he shall have finished the scattering of the power of the holy people.”',
      },
      {
        ref: 'DAR 316.1',
        names: 'Septuagint',
        text: 'The reading of the Septuagint seems to look very plainly in this direction: “But go thy way and rest; for there are yet days',
      },
      {
        ref: 'DAR 349.3',
        names: 'Septuagint',
        text: 'in the last; the tree of life in the “paradise” (Septuagint) in Eden at the beginning, and the tree of life in the paradise',
      },
      {
        ref: 'DAR 551.1',
        names: 'Septuagint',
        text: 'the Septuagint reads, νόμος (nomos) in the singular,',
      },
      {
        ref: 'DAR 688.2',
        names: 'Septuagint',
        text: 'The Septuagint, or oldest Greek version, renders it by ἀποπομπαῖος',
      },
      {
        ref: 'DAR 688.4',
        names: 'Septuagint',
        text: 'He who is called in the Septuagint',
      },
      {
        ref: 'DAR 718.1',
        names: 'Septuagint',
        text: 'The Septuagint has μῆνα ἐκ μηνὸς (mēna ek mēnos), “from month to month.” The re',
      },
      {
        ref: 'DAR 737.1',
        names: 'Septuagint',
        text: 'The Septuagint makes the same distinction, using in Daniel 4:16, etc., ἕπτὰ καίροι but in Leviticus simply the adverb, ἑπτάκις.',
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
        ref: 'DAR 51.2',
        names: 'Parthian',
        text: 'The violence of Parthian princes hastened its ruin.',
      },
      {
        ref: 'SSP 31.2',
        names: 'Parthians',
        text: 'Every nationality,-Parthians, Medes, Elamites, and dwellers in Mesopotamia, representing the far North and East, met in trade, with citizens of Rome, Egypt, and Cyrene',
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
        note: 'Backs the context of Parthians, 247 BC–224 AD, but for what it says of 53, which the part read does not give.',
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
        ref: 'DAR 226.5',
        names: 'Ptolemy Euergetes',
        text: 'This branch out of the same root with Berenice was her brother, Ptolemy Euergetes.',
      },
      {
        ref: 'DAR 227.1',
        names: 'Euergetes',
        text: 'From Polybius we learn that Ptolemy, surnamed Euergetes, being greatly incensed at the cruel treatment of his sister, Berenice, marched with an army into',
        cites: 'Polybius',
      },
      {
        ref: 'DAR 228.4',
        names: 'Euergetes',
        text: 'Ptolemy Philopater succeeded his father, Euergetes, in the kingdom of Egypt, being advanced to the crown not long after Antiochus Magnus had succeeded his brother in the government of Syria.',
      },
      {
        ref: 'SDP 195.1',
        names: 'Ptolemy Euergetes',
        text: 'Ptolemy Euergetes, son of Ptolemy Philadelphus, is here described.',
      },
      {
        ref: 'SDP 195.2',
        names: 'Ptolemy Euergetes',
        text: 'Ptolemy Euergetes held much of Syria on the death of Antiochus Callinicus.',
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
        ref: 'DAR 226.1',
        names: 'Seleucus Callinicus',
        text: 'Neither did his seed by Berenice succeed him in the kingdom; for Laodice so managed affairs as to secure the throne for her eldest son, Seleucus Callinicus.',
      },
      {
        ref: 'DAR 226.5',
        names: 'Seleucus Callinicus',
        text: 'territory of the king of the north, that is, of Seleucus Callinicus, who, with his mother, Laodice, reigned in Syria.',
      },
      {
        ref: 'DAR 227.1',
        names: 'Seleucus Callinicus',
        text: 'more years than the king 228 of the north; for Seleucus Callinicus died in exile, of a fall from his horse; and Ptolemy Euergetes',
      },
      {
        ref: 'DAR 228.2',
        names: 'Seleucus Callinicus',
        text: 'The sons of Seleucus Callinicus were Seleucus Ceraunus and Antiochus Magnus.',
      },
      {
        ref: 'SDP 195.1',
        names: 'Callinicus',
        text: 'Ptolemy Euergetes then returned to his own kingdom, where he outlived Antiochus Callinicus, the son of Laodice.',
      },
      {
        ref: 'SDP 195.2',
        names: 'Callinicus',
        text: 'Ptolemy Euergetes held much of Syria on the death of Antiochus Callinicus.',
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
        ref: 'DAR 233.2',
        names: 'Attalus',
        text: 'Palestine and Coele-Syria (Antiochus being engaged in a war with Attalus in Lesser Asia), and reduced all Judea into subjection to the authority of',
      },
      {
        ref: 'DAR 233.3',
        names: 'Attalus',
        text: 'For Antiochus, desisting from his war with Attalus at the dictation of the Romans, took speedy steps for the recovery of Palestine and Coele-Syria',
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
      {
        title: 'Attalus III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Attalus_III',
        read: '2026-12-22',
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
        ref: 'DAR 228.2',
        names: 'Seleucus Ceraunus',
        text: 'The sons of Seleucus Callinicus were Seleucus Ceraunus and Antiochus Magnus.',
      },
      {
        ref: 'SDP 195.2',
        names: 'first was weak and inefficient',
        text: 'The first was weak and inefficient; the younger, Antiochus Magnus, who took the throne in the course of a few years, was stronger.',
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
      {
        title: 'Attalus_I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Attalus_I',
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
        ref: 'DAR 152.2',
        names: 'Antiochus the Great',
        text: 'Antiochus the Great, the father of Epiphanes, being terribly defeated in a war with the Romans, was enabled to procure peace only by the',
      },
      {
        ref: 'DAR 228.2',
        names: 'Antiochus Magnus',
        text: 'The sons of Seleucus Callinicus were Seleucus Ceraunus and Antiochus Magnus.',
      },
      {
        ref: 'DAR 228.4',
        names: 'Antiochus Magnus',
        text: 'Ptolemy Philopater succeeded his father, Euergetes, in the kingdom of Egypt, being advanced to the crown not long after Antiochus Magnus had succeeded his brother in the government of Syria.',
      },
      {
        ref: 'DAR 229.2',
        names: 'Antiochus',
        text: 'would probably have become master of the whole kingdom of Antiochus; but content with making only a few menaces and a few threats, he',
      },
      {
        ref: 'DAR 230.2',
        names: 'Antiochus',
        text: 'The peace concluded between Ptolemy Philopater and Antiochus, lasted fourteen years.',
      },
      {
        ref: 'DAR 230.4',
        names: 'Antiochus',
        text: 'Antiochus was not the only one who rose up against the infant Ptolemy.',
      },
      {
        ref: 'DAR 231.2',
        names: 'Antiochus',
        text: 'The Romans interfered in behalf of the young king of Egypt, determined that he should be protected from the ruin devised by Antiochus and Philip.',
      },
      {
        ref: 'DAR 231.3',
        names: 'Antiochus',
        text: '“Antiochus, king of Syria, and Philip, king of Macedonia, during the reign of Ptolemy Philopater, had discovered the strongest zeal for the interests of',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 233.2',
        names: 'Antiochus',
        text: 'Having equipped an army, he marched into Palestine and Coele-Syria (Antiochus being engaged in a war with Attalus in Lesser Asia), and reduced all',
      },
      {
        ref: 'DAR 233.3',
        names: 'Antiochus',
        text: 'For Antiochus, desisting from his war with Attalus at the dictation of the Romans, took speedy steps for the recovery of Palestine and Coele-Syria',
      },
      {
        ref: 'DAR 233.5',
        names: 'Antiochus',
        text: 'Although Egypt could not stand before Antiochus, the king of the north, Antiochus could not stand before the Romans, who now came against him.',
      },
      {
        ref: 'SDP 195.2',
        names: 'Antiochus Magnus',
        text: 'The first was weak and inefficient; the younger, Antiochus Magnus, who took the throne in the course of a few years, was stronger.',
      },
      {
        ref: 'SDP 195.3',
        names: 'Antiochus Magnus',
        text: 'About the time of the accession of Antiochus Magnus to the Syrian throne, Ptolemy Philopater took the throne in Egypt.',
      },
      {
        ref: 'SDP 197.2',
        names: 'Antiochus Magnus',
        text: 'Peace was finally concluded between Philopater and Antiochus Magnus, which lasted fourteen years, until the death of Ptolemy.',
      },
      {
        ref: 'SDP 206.1',
        names: 'Antiochus the Great',
        text: 'Antiochus the Great in the single battle of Magnesia (B. C. 190) lost all his conquests in Asia Minor.',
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
    differs: [
      {
        pioneer:
          'Haskell says that “Antiochus IV” proposed to unite with Philip V of Macedon against the young king of Egypt (SDP 206.1).',
        reference:
          'The king who made that agreement with Philip V about 203 BC was Antiochus III; Antiochus IV did not reign until 175 BC.',
      },
    ],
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
        ref: 'DAR 230.4',
        names: 'Philip, king of Macedon',
        text: 'At the same time, Philip, king of Macedon, entered into a league with Antiochus to divide the dominions of Ptolemy 231 between them, each',
      },
      {
        ref: 'DAR 231.2',
        names: 'Philip',
        text: 'The Romans interfered in behalf of the young king of Egypt, determined that he should be protected from the ruin devised by Antiochus and Philip.',
      },
      {
        ref: 'DAR 231.3',
        names: 'Philip and Antiochus',
        text: 'the Romans against them, who entirely subverted the kingdoms of Philip and Antiochus, and reduced their successors to almost as great calamities as those',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 233.1',
        names: 'Philip and Antiochus',
        text: 'His first act was to provide against the threatened invasion of the two confederated kings, Philip and Antiochus.',
      },
      {
        ref: 'SDP 200.1',
        names: 'Philip',
        text: 'hands of a child, Ptolemy Epiphanes, and when two men, Philip of Macedon and Antiochus of Syria, although jealous of each other, were willing',
      },
      {
        ref: 'SDP 206.1',
        names: 'Philip V',
        text: 'It was Antiochus IV who proposed to unite with Philip V of Macedon against the young king of Egypt when Rome interfered.',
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
        title: 'Perseus_of_Macedon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Perseus_of_Macedon',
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
        ref: 'DAR 228.4',
        names: 'Ptolemy Philopater',
        text: 'Ptolemy Philopater succeeded his father, Euergetes, in the kingdom of Egypt, being advanced to the crown not long after Antiochus Magnus had succeeded his brother in the government of Syria.',
      },
      {
        ref: 'DAR 229.2',
        names: 'Ptolemy',
        text: 'Ptolemy lacked the prudence to make a good use of his victory.',
      },
      {
        ref: 'DAR 229.3',
        names: 'transactions with the Jews',
        text: 'But the lifting up of his heart was more especially manifested in his transactions with the Jews.',
      },
      {
        ref: 'DAR 230.2',
        names: 'Ptolemy Philopater',
        text: 'The peace concluded between Ptolemy Philopater and Antiochus, lasted fourteen years.',
      },
      {
        ref: 'DAR 231.3',
        names: 'Ptolemy Philopater',
        text: 'Syria, and Philip, king of Macedonia, during the reign of Ptolemy Philopater, had discovered the strongest zeal for the interests of that monarch, and',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 550.4',
        names: 'Ptolemy Philopater',
        text: 'Prideaux says that Ptolemy Philopater ordered all the Jews who applied to be enrolled as citizens of Alexandria to have the form of an',
        cites: 'Prideaux',
      },
      {
        ref: 'SDP 195.3',
        names: 'Ptolemy Philopater',
        text: 'About the time of the accession of Antiochus Magnus to the Syrian throne, Ptolemy Philopater took the throne in Egypt.',
      },
      {
        ref: 'SDP 196.1',
        names: 'Ptolemy Philopater',
        text: 'Ptolemy Philopater did even worse things, for in self-esteem he entered Jerusalem, and attempted to profane the temple by himself offering sacrifice.',
      },
      {
        ref: 'SDP 197.2',
        names: 'Philopater',
        text: 'Peace was finally concluded between Philopater and Antiochus Magnus, which lasted fourteen years, until the death of Ptolemy.',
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
        ref: 'DAR 230.4',
        names: 'Agathocles',
        text: 'Agathocles, his prime minister, having possession of the king’s person, and conducting the affairs of the kingdom in his stead, was so dissolute and',
      },
    ],
    context:
      "Agathocles was a courtier of Ptolemy IV who, with his sister Agathoclea, the king's mistress, ruled through him. At the king's death in 204 BC they hid it, had the queen murdered and made themselves regents for the child Ptolemy V. The Alexandrian mob rose in 203 BC and tore them to pieces.",
    references: [
      {
        title: 'Agathocles of Egypt',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Agathocles_of_Egypt',
        read: '2026-12-21',
        note: 'Backs the context of Agathocles, minister of Egypt, 205 BC–203 BC.',
      },
      {
        title: 'Agathoclea (mistress)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Agathoclea_(mistress)',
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
        ref: 'DAR 230.2',
        names: 'Ptolemy Epiphanes',
        text: 'Meanwhile Ptolemy died from intemperance and debauchery, and was succeeded by his son, Ptolemy Epiphanes, a child then four or five years old.',
      },
      {
        ref: 'DAR 230.4',
        names: 'Ptolemy',
        text: 'Antiochus was not the only one who rose up against the infant Ptolemy.',
      },
      {
        ref: 'DAR 232.2',
        names: 'Ptolemy',
        text: 'If those who combined against Ptolemy are referred to, all that need be said is that they did speedily fall; and if it applies',
        cites: 'Polybius',
      },
      {
        ref: 'SDP 197.2',
        names: 'Ptolemy Epiphanes',
        text: 'Ptolemy Philopater was succeeded by his son Ptolemy Epiphanes, who was in his minority.',
      },
      {
        ref: 'SDP 200.1',
        names: 'Ptolemy Epiphanes',
        text: 'the southern division was in the hands of a child, Ptolemy Epiphanes, and when two men, Philip of Macedon and Antiochus of Syria, although',
      },
      {
        ref: 'SDP 202.3',
        names: 'Ptolemy Epiphanes',
        text: 'was in the year 201 B. C. that the child, Ptolemy Epiphanes, fell heir to the throne of Egypt, and the kings of Macedon',
        dated: {
          words: '201 B. C.',
          year: {
            year: 201,
            era: 'BC',
          },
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
        ref: 'DAR 233.1',
        names: 'Aristomenes',
        text: 'by the Roman Senate to M. Emilius Lepidus, who appointed Aristomenes, an old and experienced minister of that court, his guardian.',
      },
    ],
    context:
      'Aristomenes was an Acarnanian in Egyptian service who became chief minister for the young Ptolemy V after the fall of Agathocles. He governed well for some years and put down conspiracies, among them that of Scopas, but was forced to drink poison about 192 BC when the king grew tired of his counsel. The Greek historian Polybius, the chief source for his career, praised his early government of Egypt.',
    references: [
      {
        title: 'Aristomenes of Alyzeia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Aristomenes_of_Alyzeia',
        read: '2026-12-21',
        note: 'Backs the context of Aristomenes of Egypt, 202 BC–192 BC.',
      },
      {
        title: 'Ptolemy V Epiphanes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_V_Epiphanes',
        read: '2026-12-21',
        note: 'Backs the context of Aristomenes of Egypt, 202 BC–192 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'lepidus-guardian',
    name: 'Marcus Aemilius Lepidus, guardian of the king of Egypt',
    kind: 'person',
    when: {
      from: {
        year: 201,
        era: 'BC',
      },
      to: {
        year: 200,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 233.1',
        names: 'M. Emilius Lepidus',
        text: 'king of Egypt was entrusted by the Roman Senate to M. Emilius Lepidus, who appointed Aristomenes, an old and experienced minister of that court',
      },
      {
        ref: 'SDP 206.2',
        names: 'a Roman senator',
        text: 'education of the heir to the throne was in the hand of a Roman senator, and a Roman army stood ready to defend the country against all attacks',
      },
    ],
    context:
      'Marcus Aemilius Lepidus was one of three envoys Rome sent to Egypt about 201 BC to tell of its victory over Carthage and to keep the alliance. Ptolemy V was then a young boy, and there is a tradition that Lepidus acted for a time as his guardian. On the same journey he met Philip V of Macedon, who was besieging Abydus, and tried to turn him from the war. He was later consul, censor and chief priest.',
    references: [
      {
        title: 'Marcus Aemilius Lepidus (consul 187 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Marcus_Aemilius_Lepidus_(consul_187_BC)',
        read: '2026-12-21',
        note: 'Backs the context of Marcus Aemilius Lepidus, guardian of the king of Egypt, 201 BC–200 BC.',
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
        ref: 'DAR 233.2',
        names: 'Scopas',
        text: 'To this end he despatched Scopas, a famous general of AEtolia, then in the service of the Egyptians, into his native country to raise reinforcements for the army.',
      },
      {
        ref: 'DAR 233.3',
        names: 'Scopas',
        text: 'Scopas was sent to oppose him.',
      },
    ],
    context:
      'Scopas was an Aetolian general in Egyptian service who recovered Judaea for Ptolemy V in 201 BC. In 200 BC Antiochus III routed him at Panium, near the sources of the Jordan, and besieged him in Sidon, where famine forced him to surrender. Palestine passed from the Ptolemies to the Seleucids.',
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
        ref: 'DAR 152.2',
        names: 'terribly defeated in a war with the Romans',
        text: 'Antiochus the Great, the father of Epiphanes, being terribly defeated in a war with the Romans, was enabled to procure peace only by the',
      },
      {
        ref: 'SDP 206.1',
        names: 'Magnesia',
        text: 'Antiochus the Great in the single battle of Magnesia (B. C. 190) lost all his conquests in Asia Minor.',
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
        ref: 'DAR 151.2',
        names: 'Antiochus Epiphanes',
        text: 'The first is that the “little horn” here introduced denotes the Syrian king, Antiochus Epiphanes; the second, that it denotes the Roman power.',
      },
      {
        ref: 'DAR 151.3',
        names: 'Antiochus',
        text: 'I. Does it mean Antiochus?',
      },
      {
        ref: 'DAR 151.4',
        names: 'Antiochus Epiphanes',
        text: 'The eighth of these, in order, was Antiochus Epiphanes.',
      },
      {
        ref: 'DAR 152.1',
        names: 'Antiochus Epiphanes',
        text: 'to the most powerful and illustrious of them all; but Antiochus Epiphanes did not by any means sustain this character.',
      },
      {
        ref: 'DAR 152.2',
        names: 'Epiphanes',
        text: 'Antiochus the Great, the father of Epiphanes, being terribly defeated in a war with the Romans, was enabled to procure peace only by the',
      },
      {
        ref: 'DAR 152.3',
        names: 'Antiochus',
        text: 'The little horn waxed exceeding great; but this Antiochus did not wax exceeding great; on the contrary, he did not enlarge his dominion, except',
      },
      {
        ref: 'DAR 152.4',
        names: 'Antiochus',
        text: 'How absurd, then, to apply this to Antiochus, who was obliged to abandon Egypt at the dictation of the Romans, to whom he paid',
      },
      {
        ref: 'DAR 153.1',
        names: 'Antiochus',
        text: 'But Antiochus died one hundred and sixty-four years before our Lord was born.',
      },
      {
        ref: 'DAR 153.2',
        names: 'Antiochus',
        text: 'It has been an easy matter to show that the little horn does not denote Antiochus.',
      },
    ],
    context:
      'Antiochus IV, a Seleucid king called Epiphanes (god manifest) and nicknamed Epimanes (the madman), invaded Egypt twice, and in 168 BC a Roman envoy, Popillius Laenas, drew a circle round him in the sand and made him promise to withdraw. In 167 BC he plundered the Jerusalem temple, set up the worship of Zeus in it and forbade the Jewish law, provoking the Maccabean revolt. He died on campaign in Persia in 164 BC. Many interpreters read him as the little horn of Daniel 8, a reading Smith rejects.',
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
        ref: 'SDP 191.2',
        names: 'Hellenized',
        text: 'The whole Jewish teaching was Hellenized; and when John the Baptist was born, his mother and father were commanded to leave the city of',
      },
      {
        ref: 'SDP 193.1',
        names: 'Hellenized',
        text: 'Both were Hellenized, but the northern represented more truly Greek principles, while the southern division was strongly tinctured with the old Egyptian ideas both of government and religion.',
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
        ref: 'DAR 153.4',
        names: 'conquered Macedonia',
        text: 'But 154 seven years before this, that is, in B. C. 168, Rome had conquered Macedonia, and made that country a part of its empire.',
        dated: {
          words: 'B. C. 168',
          year: {
            year: 168,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 235.3',
        names: 'previously conquered Macedon',
        text: 'Rome had previously conquered Macedon and Thrace.',
        shares: ['grecia'],
      },
      {
        ref: 'SDP 205.2',
        names: 'Macedonians who were able to govern themselves were carried to Rome',
        text: 'A few years later all those Macedonians who were able to govern themselves were carried to Rome, while those left were inexperienced men who soon played into the',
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
        ref: 'DAR 245.2',
        names: 'Judas was high priest',
        text: 'of John, and by Jason, the son of Eleazer, when Judas was high priest of the nation, and Simon, his brother, was general of',
        cites: 'Prideaux',
      },
      {
        ref: 'DAR 510.4',
        names: 'Asmonean',
        text: 'of six months, says: “Such was the end of the Asmonean dynasty, exactly 130 years after the first victories of Judas Maccabaeus, and in',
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
        title: 'Maccabees',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Maccabees',
        read: '2026-12-21',
        note: 'Backs the context of The Maccabean revolt, 167 BC–160 BC, but for what it says of 160 and 63, which the part read does not give.',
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
        ref: 'DAR 153.4',
        names: 'B. C. 161',
        text: 'Rome became connected with the Jews, the people of God at that time, by the famous Jewish League B. C. 161.',
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 234.1',
        names: 'B. C. 161',
        text: 'Rome became connected with the people of God, the Jews, by alliance, B. C. 161, from which date it holds a prominent place in the prophetic calendar.',
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 244.2',
        names: 'league',
        text: 'The “him” with whom the league here spoken of is made, must be the same power which has been the subject of the prophecy',
      },
      {
        ref: 'DAR 245.1',
        names: 'league',
        text: 'directly connected with the people of God by the Jewish league, B. C. 161; from which point we are then taken down in a',
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 245.2',
        names: 'league',
        text: '“The decree of the senate concerning a league of assistance and friendship with the nation of the Jews.',
        cites: 'Prideaux',
      },
      {
        ref: 'DAR 246.7',
        names: 'league',
        text: 'and 24, we are brought down this side of the league between the Jews and the Romans, B. C. 161, to the time when',
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 93.2',
        names: 'Greece in 161 B. C.',
        text: 'The fourth beast, Rome, which succeeded Greece in 161 B. C., had ten horns, which, said the angel, “are ten kings that shall arise.”',
        shares: ['grecia'],
        dated: {
          words: '161 B. C.',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
    ],
    context:
      "In 161 BC Judas Maccabeus sent envoys to Rome, and the senate made a treaty of friendship and alliance with the Jewish nation, recorded in 1 Maccabees 8 and Josephus. Rome was then extending its influence in the East by backing the enemies of the Seleucid and Macedonian kings. The treaty gave the Jews little help at the time, as Judas fell in battle soon after, but it was renewed by his brothers and drew Judea into Rome's sphere a century before Pompey took Jerusalem.",
    references: [
      {
        title: 'Roman–Jewish Treaty',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roman%E2%80%93Jewish_Treaty',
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
        pioneer:
          "Smith dates the league B. C. 161 (DAR 153.4, 234.1, 245.1) and starts Rome's place in the prophecy there.",
        reference:
          'Historians place the treaty at about 161 BC, as he does; whether it did more than warn off the Seleucids is disputed.',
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
        ref: 'DAR 234.2',
        names: 'Mithridates',
        text: 'On Pompey’s return from his expedition against Mithridates, king of Pontus, two competitors, Hyrcanus and Aristobulus, were struggling for the crown of Judea.',
      },
      {
        ref: 'DAR 238.4',
        names: 'Pharnaces',
        text: 'War with Pharnaces, king of the Cimmerian Bosporus, at length drew him away from Egypt.',
      },
      {
        ref: 'SDP 212.2',
        names: 'Veni',
        text: 'famous dispatch to Rome, “I came, I saw, I conquered” (Veni, Vidi, Vici).',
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
        ref: 'DAR 154.3',
        names: 'B. C. 63',
        text: 'The Romans made it a province of their empire, B. C. 63, and eventually destroyed the city and the temple, and scattered the Jews',
        dated: {
          words: 'B. C. 63',
          year: {
            year: 63,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 233.5',
        names: 'Pompey',
        text: 'Syria was conquered, and added to the Roman empire, when Pompey, B. C. 65, deprived Antiochus Asiaticus of his possessions, and reduced Syria to a Roman province.',
        dated: {
          words: 'B. C. 65',
          year: {
            year: 65,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 234.1',
        names: 'B. C. 63',
        text: 'It did not, however, acquire jurisdiction over Judea by actual conquest till B. C. 63; and then in the following manner.',
        dated: {
          words: 'B. C. 63',
          year: {
            year: 63,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 234.2',
        names: 'Pompey',
        text: 'On Pompey’s return from his expedition against Mithridates, king of Pontus, two competitors, Hyrcanus and Aristobulus, were struggling for the crown of Judea.',
      },
      {
        ref: 'DAR 234.3',
        names: 'Pompey',
        text: 'Pompey, not to be deceived in this way with impunity, put Aristobulus, whom he had retained with him, in irons, and immediately marched against Jerusalem with his whole army.',
      },
      {
        ref: 'DAR 235.1',
        names: 'Pompey',
        text: 'Having put an end to the war, Pompey demolished the walls of Jerusalem, transferred several cities from the jurisdiction of Judea to that of',
      },
      {
        ref: 'DAR 235.4',
        names: 'Pompey',
        text: 'The Roman people accepted the charge, and appointed Pompey as guardian of the young heirs of Egypt.',
      },
      {
        ref: 'DAR 236.1',
        names: 'Pompey',
        text: 'A quarrel having not long after broken out between Pompey and Caesar, the famous battle of Pharsalia was fought between the two generals, Pompey, being defeated, fled into Egypt.',
      },
      {
        ref: 'DAR 238.4',
        names: 'Pompey',
        text: 'Some apply it further back in Caesar’s life, and think they find a fulfillment in his quarrel with Pompey.',
      },
      {
        ref: 'DAR 239.2',
        names: 'Pompey',
        text: 'After this conquest, Caesar defeated the last remaining fragments of Pompey’s party, Cato and Scipio in Africa, and Labienus and Varus in Spain.',
      },
      {
        ref: 'DAR 510.4',
        names: 'Judea became a Roman province',
        text: 'Judea became a Roman province sixty-three years before the birth of the Messiah.',
      },
      {
        ref: 'SDP 210.1',
        names: 'Pompey',
        text: 'Crassus controlled the money, Pompey had the army, and Cæsar was the master mind.',
      },
      {
        ref: 'SDP 210.2',
        names: 'Pompey',
        text: 'The Roman army, with Pompey as leader, swept through Asia Minor and Syria, and the entire kingdom of the Seleucidæ fell at his feet.',
      },
      {
        ref: 'SDP 211.2',
        names: 'Pompey',
        text: 'The Roman senate in whose charge Cleopatra and her brother, Ptolemy Dionysius, had been placed by their father, had requested Pompey to visit Egypt to settle difficulties.',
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
        ref: 'DAR 236.1',
        names: 'Caesar',
        text: 'A quarrel having not long after broken out between Pompey and Caesar, the famous battle of Pharsalia was fought between the two generals, Pompey, being defeated, fled into Egypt.',
      },
      {
        ref: 'DAR 236.2',
        names: 'Caesar',
        text: 'Caesar replied that he acted by virtue of the will of their father Auletes, who had put his children under the guardianship of the',
      },
      {
        ref: 'DAR 236.3',
        names: 'Caesar',
        text: 'raising it upon his Herculean shoulders, sought the apartments of Caesar.',
      },
      {
        ref: 'DAR 237.1',
        names: 'Caesar',
        text: 'Caesar at length decreed that the brother and sister should occupy the throne jointly, according to the intent of the will.',
      },
      {
        ref: 'DAR 237.2',
        names: 'Caesar',
        text: 'The war growing more threatening, Caesar sent into all the neighboring countries for help.',
      },
      {
        ref: 'DAR 238.2',
        names: 'Caesar',
        text: 'The passion which Caesar had conceived for Cleopatra, by whom he had one son, is assigned by the historian as the sole reason of',
      },
      {
        ref: 'DAR 238.4',
        names: 'Caesar',
        text: 'Some apply it further back in Caesar’s life, and think they find a fulfillment in his quarrel with Pompey.',
      },
      {
        ref: 'DAR 239.2',
        names: 'Caesar',
        text: 'After this conquest, Caesar defeated the last remaining fragments of Pompey’s party, Cato and Scipio in Africa, and Labienus and Varus in Spain.',
      },
      {
        ref: 'DAR 239.4',
        names: 'Caesar',
        text: 'Combining with Mark Antony and Lepidus to avenge the death of Caesar, they formed what is called the triumvirate form of government.',
      },
      {
        ref: 'DAR 247.1',
        names: 'Julius Caesar',
        text: 'Mark Antony, Augustus Caesar, and Lepidus constituted the Triumvirate which had sworn to avenge the death of Julius Caesar.',
      },
      {
        ref: 'SDP 210.1',
        names: 'Cæsar',
        text: 'Crassus controlled the money, Pompey had the army, and Cæsar was the master mind.',
      },
      {
        ref: 'SDP 211.2',
        names: 'Cæsar',
        text: 'Cæsar entered Alexandria shortly after and espoused the cause of Cleopatra who had been obliged to flee from',
      },
      {
        ref: 'SDP 212.1',
        names: 'Cæsar',
        text: 'Cæsar as a general stood in a position to accomplish for the fourth kingdom what Nebuchadnezzar, Cyrus, and Alexander had done for the former',
      },
      {
        ref: 'SDP 212.2',
        names: 'Cæsar',
        text: 'Leaving Egypt, Cæsar passed along the coast of Palestine and Asia Minor, receiving the submission of all peoples with such rapidity that he sent',
      },
      {
        ref: 'SDP 212.3',
        names: 'Cæsar',
        text: 'Cæsar was an organizer as well as a warrior, and displayed greater liberality and breadth of ideas than any previous ruler.',
      },
      {
        ref: 'SDP 213.1',
        names: 'Julius Cæsar',
        text: 'It was the year 44 B. C. when the plans of Julius Cæsar were cut short by his untimely death.',
        dated: {
          words: '44 B. C.',
          year: {
            year: 44,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 213.2',
        names: 'Cæsar',
        text: 'own sword and died; Octavius, an adopted son of Julius Cæsar, alone remained.',
      },
      {
        ref: 'SDP 235.2',
        names: 'Cæsar',
        text: 'The work of Constantine and Justinian in gaining power for this new organization was parallel to the conquests of Cyrus, Alexander, and Cæsar in their conquests for their respective nations.',
      },
      {
        ref: 'SSP 228.1',
        names: 'Cæsar',
        text: 'A new and unheard of power had arisen which could not be met and vanquished, as Cæsar had subdued the foes of Rome.',
      },
      {
        ref: 'SOT1 324.2',
        names: 'Cæsar',
        text: 'year was estimated and fixed, in the time of Julius Cæsar, at 365¼ days—every fourth being leap year.',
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
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Julius-Caesar-Roman-ruler',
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
        ref: 'DAR 238.2',
        names: 'Antony',
        text: 'Cleopatra afterward joined herself to Antony, the enemy of Augustus Caesar, and exerted her whole power against Rome.',
      },
      {
        ref: 'DAR 239.4',
        names: 'Mark Antony',
        text: 'Combining with Mark Antony and Lepidus to avenge the death of Caesar, they formed what is called the triumvirate form of government.',
      },
      {
        ref: 'DAR 247.1',
        names: 'Mark Antony',
        text: 'Mark Antony, Augustus Caesar, and Lepidus constituted the Triumvirate which had sworn to avenge the death of Julius Caesar.',
      },
      {
        ref: 'DAR 247.2',
        names: 'Antony',
        text: 'Antony assembled his fleet at Samos.',
      },
      {
        ref: 'DAR 248.1',
        names: 'Antony',
        text: 'He had but half as many ships as Antony, and only eighty thousand foot.',
      },
      {
        ref: 'DAR 248.2',
        names: 'Antony',
        text: 'Antony’s most experienced generals advised him not to hazard a battle by sea with his inexperienced mariners, but to send Cleopatra back to Egypt',
      },
      {
        ref: 'DAR 248.3',
        names: 'Antony',
        text: 'The world was the stake for which these stern warriors, Antony and 249 Caesar, now played.',
      },
      {
        ref: 'DAR 249.3',
        names: 'Antony',
        text: 'The cause of Antony’s overthrow was the desertion of his allies and friends, those that fed of the portion of his meat.',
      },
      {
        ref: 'DAR 250.1',
        names: 'Antony',
        text: 'Antony and Caesar were formerly in alliance.',
      },
      {
        ref: 'DAR 250.3',
        names: 'Antony',
        text: 'The first was fulfilled in the return of Caesar after his expedition against Egypt and Antony.',
      },
      {
        ref: 'SDP 213.2',
        names: 'Antony',
        text: 'Lepidus, one of the second triumvirates, soon died; Antony, a second member, enamored by Cleopatra, entrapped in the net of Egyptian darkness, cast himself',
      },
      {
        ref: 'SDP 227.2',
        names: 'Antony',
        text: '228 three hundred and sixty years, “a time,” after the victory of Octavius over Antony at Actium, which placed him as sole ruler on the Roman throne.',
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
        title: 'Mark Antony',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Mark-Antony-Roman-triumvir',
        read: '2026-12-21',
        note: 'Backs the context of Mark Antony, 83 BC–30 BC, but for what it says of 32, which the part read does not give.',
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
        ref: 'DAR 235.4',
        names: 'Ptolemy Auletes',
        text: 'Ptolemy Auletes died B. C. 51.',
        dated: {
          words: 'B. C. 51',
          year: {
            year: 51,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 236.2',
        names: 'Auletes',
        text: 'he acted by virtue of the will of their father Auletes, who had put his children under the guardianship of the senate and people',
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
        ref: 'SDP 211.2',
        names: 'Arsinoë',
        text: 'city, enthroned Cleopatra and graced his triumph in Rome with Arsinoë, a representative of the royal family of the Ptolemies.',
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
        ref: 'DAR 234.2',
        names: 'Hyrcanus',
        text: 'On Pompey’s return from his expedition against Mithridates, king of Pontus, two competitors, Hyrcanus and Aristobulus, were struggling for the crown of Judea.',
      },
      {
        ref: 'DAR 234.3',
        names: 'Aristobulus',
        text: 'Pompey, not to be deceived in this way with impunity, put Aristobulus, whom he had retained with him, in irons, and immediately marched against Jerusalem with his whole army.',
      },
      {
        ref: 'DAR 237.2',
        names: 'Antipater the Idumean',
        text: 'Antipater the Idumean joined him, with 3000 Jews.',
      },
      {
        ref: 'DAR 510.4',
        names: 'Aristobulus',
        text: 'the seventieth year from the assumption of the diadem by Aristobulus I.”',
      },
      {
        ref: 'SDP 210.2',
        names: 'rulers of the Jews',
        text: 'Pompey, called upon to decide between rulers of the Jews, entered Jerusalem, and, as in times past, the knowledge of the God of Israel was made known to',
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
        ref: 'DAR 154.2',
        names: 'conquered Syria',
        text: 'Rome conquered Syria B. C. 65, and made it a province.',
        dated: {
          words: 'B. C. 65',
          year: {
            year: 65,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 233.5',
        names: 'Antiochus Asiaticus',
        text: 'Syria was conquered, and added to the Roman empire, when Pompey, B. C. 65, deprived Antiochus Asiaticus of his possessions, and reduced Syria to a Roman province.',
        dated: {
          words: 'B. C. 65',
          year: {
            year: 65,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 235.3',
        names: 'conquest of Syria and Judea by the Romans',
        text: 'Verse 16 brought us down to the conquest of Syria and Judea by the Romans.',
      },
      {
        ref: 'SDP 210.2',
        names: 'entire kingdom of the Seleucidæ fell at his feet',
        text: 'The Roman army, with Pompey as leader, swept through Asia Minor and Syria, and the entire kingdom of the Seleucidæ fell at his feet.',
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
      {
        title: 'Siege_of_Jerusalem_(63_BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(63_BC)',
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
        ref: 'SDP 210.1',
        names: 'Cæsar, Pompey, and Crassus',
        text: 'As the republic lost power, a corporation composed of Cæsar, Pompey, and Crassus took the reins of government.',
      },
      {
        ref: 'SDP 211.2',
        names: 'first triumvirate',
        text: 'It was during the rule of the first triumvirate that Egypt, the kingdom of the south, was again entered by Rome.',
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
        ref: 'DAR 240.4',
        names: 'Livia',
        text: 'as Augustus was about to nominate his successor, his wife, Livia, besought him to nominate Tiberius (her son by a former husband); but the',
      },
      {
        ref: 'DAR 241.5',
        names: 'Livia',
        text: 'On the death of Livia, A. D. 29, the only restraint upon his actions and those of the detestable Sejanus, was removed, and the',
        dated: {
          words: 'A. D. 29',
          year: {
            year: 29,
            era: 'AD',
          },
        },
        cites: 'Tacitus',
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
        ref: 'DAR 235.4',
        names: 'Cleopatra',
        text: 'He left the crown and kingdom of Egypt to his eldest son and daughter, Ptolemy and Cleopatra.',
        shares: ['alexandrian-war'],
      },
      {
        ref: 'DAR 236.1',
        names: 'Cleopatra',
        text: 'Caesar therefore assumed the appointment which had been given to Pompey, as guardian of Ptolemy and Cleopatra.',
      },
      {
        ref: 'DAR 236.2',
        names: 'Cleopatra',
        text: 'In the most haughty manner he decreed that Ptolemy and Cleopatra should disband their armies, appear before him for a settlement of their differences, and abide by his decision.',
        shares: ['alexandrian-war'],
      },
      {
        ref: 'DAR 236.3',
        names: 'Cleopatra',
        text: 'Cleopatra, aware of the foible of the great Roman conqueror, judged that the beauty of her presence would be more effectual in securing judgment',
      },
      {
        ref: 'DAR 237.1',
        names: 'Cleopatra',
        text: 'Pothinus, the chief minister of state, having been principally instrumental in expelling Cleopatra from the throne, feared the result of her restoration.',
      },
      {
        ref: 'DAR 238.2',
        names: 'Cleopatra',
        text: 'The passion which Caesar had conceived for Cleopatra, by whom he had one son, is assigned by the historian as the sole reason of',
      },
      {
        ref: 'DAR 247.1',
        names: 'Cleopatra',
        text: 'Antony was sent into Egypt on government business, but fell a victim to the arts and charms of Cleopatra, Egypt’s dissolute queen.',
      },
      {
        ref: 'DAR 247.2',
        names: 'Cleopatra',
        text: 'Surpassing all in magnificence came the galley of Cleopatra, floating like a palace of gold beneath a cloud of purple sails.',
      },
      {
        ref: 'DAR 248.2',
        names: 'Cleopatra',
        text: 'battle by sea with his inexperienced mariners, but to send Cleopatra back to Egypt, and hasten at once into Thrace or Macedonia, and trust',
      },
      {
        ref: 'DAR 248.3',
        names: 'Cleopatra',
        text: 'long doubtful, was at length decided by the course which Cleopatra pursued; for she, frightened at the din of battle, took to flight when',
      },
      {
        ref: 'DAR 249.3',
        names: 'Cleopatra',
        text: 'First, Cleopatra, as already described, suddenly withdrew from the battle, taking sixty ships of the line with her.',
      },
      {
        ref: 'DAR 250.3',
        names: 'Cleopatra',
        text: 'his victories in a three-days’ triumph, — a triumph which Cleopatra herself would have graced, as one of the royal captives, had she not',
      },
      {
        ref: 'SDP 211.2',
        names: 'Cleopatra',
        text: 'The Roman senate in whose charge Cleopatra and her brother, Ptolemy Dionysius, had been placed by their father, had requested Pompey to visit Egypt to settle difficulties.',
      },
      {
        ref: 'SDP 212.1',
        names: 'queen of Egypt',
        text: 'He was fascinated and corrupted by the queen of Egypt.',
      },
      {
        ref: 'SDP 213.2',
        names: 'Cleopatra',
        text: 'second triumvirates, soon died; Antony, a second member, enamored by Cleopatra, entrapped in the net of Egyptian darkness, cast himself upon his own sword',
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
        title: 'Cleopatra',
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
        ref: 'DAR 235.4',
        names: 'Ptolemy and Cleopatra',
        text: 'He left the crown and kingdom of Egypt to his eldest son and daughter, Ptolemy and Cleopatra.',
        shares: ['cleopatra'],
      },
      {
        ref: 'DAR 236.1',
        names: 'Ptolemy and Cleopatra',
        text: 'He found Egypt in commotion from intestine disturbances, Ptolemy and Cleopatra having become hostile to each other, and she being deprived of her share in the government.',
      },
      {
        ref: 'DAR 236.2',
        names: 'Ptolemy and Cleopatra',
        text: 'In the most haughty manner he decreed that Ptolemy and Cleopatra should disband their armies, appear before him for a settlement of their differences, and abide by his decision.',
        shares: ['cleopatra'],
      },
      {
        ref: 'DAR 236.3',
        names: 'Appolodorus',
        text: 'Laying herself at full length in a bundle of clothes, Appolodorus, her Sicilian servant, wrapped 237 it up in a cloth; tied it with',
      },
      {
        ref: 'DAR 237.1',
        names: 'Pothinus',
        text: 'Pothinus, the chief minister of state, having been principally instrumental in expelling Cleopatra from the throne, feared the result of her restoration.',
      },
      {
        ref: 'DAR 237.2',
        names: 'Mithridates set out for Egypt',
        text: 'Mithridates set out for Egypt with an army raised in Syria and Cilicia.',
      },
      {
        ref: 'DAR 238.1',
        names: 'B. C. 47',
        text: 'Without this, he must have failed; with it, he completely subdued Egypt to his power, B. C. 47.',
        dated: {
          words: 'B. C. 47',
          year: {
            year: 47,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 238.2',
        names: 'Egyptian war',
        text: 'reason of his undertaking so dangerous a campaign as the Egyptian war.',
      },
      {
        ref: 'SDP 211.2',
        names: 'Ptolemy Dionysius',
        text: 'The Roman senate in whose charge Cleopatra and her brother, Ptolemy Dionysius, had been placed by their father, had requested Pompey to visit Egypt to settle difficulties.',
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
        ref: 'DAR 239.2',
        names: 'Cato and Scipio',
        text: 'After this conquest, Caesar defeated the last remaining fragments of Pompey’s party, Cato and Scipio in Africa, and Labienus and Varus in Spain.',
      },
      {
        ref: 'SDP 212.2',
        names: 'brought western Africa',
        text: 'strengthened the senate, settled disturbances in the army, and later brought western Africa, which had revolted, into submission.',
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
        ref: 'DAR 239.4',
        names: 'triumvirate',
        text: 'Combining with Mark Antony and Lepidus to avenge the death of Caesar, they formed what is called the triumvirate form of government.',
      },
      {
        ref: 'DAR 247.1',
        names: 'Lepidus',
        text: 'Mark Antony, Augustus Caesar, and Lepidus constituted the Triumvirate which had sworn to avenge the death of Julius Caesar.',
      },
      {
        ref: 'DAR 659.3',
        names: 'triumvirate',
        text: 'follows: (1) kingly; (2) consular; (3) decemvirate; (4) dictatorial; (5) triumvirate; (6) imperial; and (7) papal.',
      },
      {
        ref: 'SDP 213.2',
        names: 'Lepidus',
        text: 'Lepidus, one of the second triumvirates, soon died; Antony, a second member, enamored by Cleopatra, entrapped in the net of Egyptian darkness, cast himself',
      },
      {
        ref: 'SSP 227.3',
        names: 'triumvirate',
        text: 'This was the triumvirate.',
      },
      {
        ref: 'SSP 296.1',
        names: 'triumvirs',
        text: 'the consuls, the tribunes, the decemvirs, and then to the triumvirs, and finally the revolution which turned it into an empire, had each placed',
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
        ref: 'DAR 140.2',
        names: 'Herod',
        text: '“When Herod died,” says a forcible writer, “he went down to the grave with infamy; and earth had one murderer, one persecutor, less, and hell one victim more.',
      },
      {
        ref: 'DAR 201.2',
        names: 'Herod',
        text: 'But Christ was born before the death of Herod; and it was afterward ascertained on the clearest evidence that the death of Herod occurred in April, U. C. 750.',
      },
      {
        ref: 'DAR 510.4',
        names: 'Herod',
        text: 'after describing the siege of Jerusalem by the Romans and Herod, and its capitulation in the spring of B. C. 37, after an obstinate',
        dated: {
          words: 'B. C. 37',
          year: {
            year: 37,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 511.3',
        names: 'Herod',
        text: 'need be given to any one who has read how Herod, in a fiendish effort to destroy the infant Jesus, sent forth and slew',
      },
      {
        ref: 'DAR 512.1',
        names: 'Herod',
        text: 'As we have said, Rome, in the person of Herod, attempted to destroy Jesus Christ when he sent forth and destroyed all the children',
      },
      {
        ref: 'SSP 214.2',
        names: 'Herod',
        text: 'Herod sat as king, but only by consent of the emperor, to whom he paid tribute.',
      },
      {
        ref: 'SSP 215.1',
        names: 'Herod',
        text: 'The history of the decree of Herod, who caused the slaying of “all the children that were in Bethlehem, and in all the coasts',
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
        title: 'Herod',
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
        ref: 'DAR 246.7',
        names: 'Actium',
        text: 'The war was the war between Egypt and Rome; and the battle was the battle of Actium.',
      },
      {
        ref: 'DAR 248.1',
        names: 'Brundusium',
        text: 'The season being far consumed in these preparations, Caesar made his rendezvous at Brundusium, and Antony at Corcyra, till the following year.',
      },
      {
        ref: 'DAR 248.2',
        names: 'Ambracian Gulf',
        text: 'The fleets at length entered the Ambracian Gulf in Epirus, and the land forces were drawn up on either shore in plain view.',
      },
      {
        ref: 'DAR 248.3',
        names: 'Ambracia',
        text: '2, B. C. 31, at the mouth of the gulf of Ambracia, near the city of Actium.',
      },
      {
        ref: 'DAR 249.3',
        names: 'withdrew from the battle',
        text: 'First, Cleopatra, as already described, suddenly withdrew from the battle, taking sixty ships of the line with her.',
      },
      {
        ref: 'SDP 227.2',
        names: 'Actium',
        text: '228 three hundred and sixty years, “a time,” after the victory of Octavius over Antony at Actium, which placed him as sole ruler on the Roman throne.',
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
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Actium-ancient-Roman-history',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Actium, 31 BC.',
      },
    ],
    differs: [],
    landmark: 'actium',
  },
];
