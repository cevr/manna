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
      'Bessus was the satrap of Bactria who, with Nabarzanes and other Persian nobles, conspired against Darius III after the defeat at Gaugamela in 331 BC. To win time for their escape they killed the king and left his body by the road. In the autumn of 330 BC Bessus declared himself king as Artaxerxes V; Nabarzanes surrendered to Alexander and was pardoned. He died in the summer of 329 BC.',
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
      'In 327 BC Alexander the Great began his campaign in India, and in 326 he defeated Porus in the battle of the Hydaspes. His exhausted and homesick troops mutinied at the Hyphasis river and refused to go on. He turned south along the Indus, conquering tribes there, and then west across the Gedrosian desert.',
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
      "Roxana was a Bactrian or Sogdian princess whom Alexander the Great married in 327 BC. Her son Alexander IV was born in 323 BC, the year of his father's death. By a compromise Philip Arrhidaeus was made king, and the child, if a son, was to be co-ruler with him. Cassander, who had been made the boy's guardian, ordered mother and son to be killed, by most datings between 311 and 309 BC. One view is that they were killed in the spring of 310 BC, and that this was concealed until the summer.",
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
      'Alexander the Great died in the palace of Nebuchadnezzar II at Babylon between the evenings of 10 and 11 June 323 BC, at the age of 32. Diodorus records that at a banquet he drank a large bowl of wine and was struck with pain. Some have thought he was poisoned; a medical report of 1998 gives typhoid fever as the probable cause.',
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
      'Philip III Arrhidaeus, a half-brother of Alexander the Great, was king of Macedonia from 323 until his execution in 317 BC. His wife Eurydice helped to remove the first two regents set over them, Peithon and Arrhidaeus. In 317 BC Polyperchon and Olympias, the mother of Alexander, invaded Macedonia, whose troops would not fight her, and Philip was executed that year.',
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
      'The Diadochi were the generals, families and friends of Alexander the Great, rivals who fought for his empire after his death in 323 BC. At Ipsus in Phrygia in 301 BC Antigonus and his son Demetrius faced the coalition of Cassander, Lysimachus and Seleucus. The battle ended the unity of the empire: Cassander ruled Macedon, Lysimachus Thrace, Seleucus Babylonia and Persia, and Ptolemy kept Egypt.',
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
      'The Seleucid empire was founded in 312 BC by the Macedonian general Seleucus I Nicator, and ruled from Seleucia and later Antioch. Seleucus had beaten Demetrius at Gaza, and with a small force he seized Babylonia. It fought the Ptolemies in the Syrian Wars for Syria and Palestine. Its decline followed the first defeat by the Romans in 190 BC, and Wikipedia dates to 63 BC its annexation by Rome under Pompey. Rebels in its eastern areas undermined it, and the Parthians took over the old Persian lands. The battle of Panium in 200 BC gave what they had fought for to the Seleucids for good.',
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
      'The Ptolemies were a Macedonian Greek dynasty that ruled Egypt from 305 BC, when Ptolemy I Soter founded their kingdom, until the death of Cleopatra VII in 30 BC, with Alexandria and its Library and Museion as their capital. The dynasty was founded by Ptolemy I Soter, a companion of Alexander, and ruled until the death of Cleopatra VII in 30 BC. Ptolemy I had taken Coele-Syria and Palestine, which set the scene for the Syrian Wars. Ptolemies married their own sisters, as one did about 173 BC. They lost lands to the Seleucid empire about 200 BC.',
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
      "Ptolemy I Soter, son of Lagus and Arsinoe, was a Macedonian general of Alexander the Great and the founder of the Ptolemaic kingdom of Egypt. By Wikipedia's dates he was its king from 305 or 304 BC to his death in 282 BC, his line ruled Egypt until 30 BC, and he had the Library and the Lighthouse of Alexandria built. In the wars of the successors he gained a claim to Judea, which the Seleucid king Seleucus I disputed.",
    references: [
      {
        title: 'Ptolemy I Soter',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_I_Soter',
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
      'Seleucus, one of the generals of Alexander the Great, was made governor of Babylon in 321 BC and seized it for good in 312 BC, the start of the Seleucid kingdom. He carried his kingdom east as far as India, where Chandragupta stopped him. He went as far as the Indus, helped to beat Antigonus at Ipsus in 301 BC with his war elephants, and founded Antioch and Seleucia on the Tigris. He was the founder of the Seleucid empire and its dynasty. In 281 BC, on coming to Thrace, he was murdered by Ptolemy Ceraunus.',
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
      'Laodice I was the first wife of Antiochus II, who divorced her to marry Berenice, daughter of Ptolemy II. In the late summer of 246 BC she had Berenice and her son murdered; her own son was Seleucus II. Ptolemy III, the brother of Berenice, declared war in his anger and invaded the Seleucid empire.',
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
      "The Library of Alexandria was founded about 295 BC to gather all the books of the world; some sources put it under Ptolemy II Philadelphus, and estimates of its scrolls run from 40,000 to 700,000. The Jewish philosopher Philo read the Scriptures in the Greek of the Septuagint and used allegory to bring them into harmony with Greek philosophy. Clement and Origen, the first great names of the church in Egypt, led the Catechetical School of Alexandria. Caesar's fire in the siege of 48 BC destroyed part of the library, and its daughter library in the Serapeum met its end in 391.",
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
      'Ptolemy II Philadelphus, son of Ptolemy I, was king of Ptolemaic Egypt from 284 to 246 BC, and in his reign the lighthouse called the Pharos of Alexandria was built. He furthered the Museum and the Library of Alexandria. In a Second Syrian War with the Seleucids, from 260 to 253 BC, he lost many of his gains from the first. The peace was sealed in 252 BC by the marriage of his daughter Berenice to Antiochus, with a large dowry. The Letter of Aristeas makes him the driving force behind the Septuagint, the translation of the Hebrew Bible into Greek.',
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
      'Antiochus I Soter was a Seleucid king who followed his father, Seleucus I Nicator, in 281 BC. He is said to have won the title Soter, savior, for his victory in 275 BC with Indian war elephants over the Gauls who had broken into Anatolia; at the end of that year the First Syrian War began, against Ptolemy. He died on 2 June 261 BC.',
    references: [
      {
        title: 'Antiochus I Soter',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Antiochus_I_Soter',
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
      'Berenice, called Phernophorus, "dowry bearer", was an Egyptian princess who about 252 BC married the Seleucid king Antiochus II Theos, after the peace that ended the Second Syrian War. Antiochus divorced his wife Laodice I for her; in 246 BC Berenice was murdered. Her brother Ptolemy III invaded the Seleucid empire in the Third Syrian War, from 246 to 241 BC, and nearly won all of it. Early in 245 BC he put a governor over the land beyond the Euphrates.',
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
      'Carthage was a Phoenician city on a peninsula near present-day Tunis, and with Rome the leading power of the western Mediterranean. The Second Punic War began in 218 BC; Hannibal crossed the Alps into Italy, but the decisive battle of Zama was lost in October 202 BC. In the Third Punic War Rome destroyed Carthage, in 146 BC. A century later Julius Caesar had it built again as a Roman city, and it became one of the chief cities of Roman Africa.',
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
      "Antiochus II, called Theos (god), was the Seleucid king from 261 to 246 BC, and began the Second Syrian War with Ptolemaic Egypt. In the peace with Ptolemy II he divorced Laodice and married Ptolemy's daughter Berenice. He died suddenly in 246 BC, and Laodice was widely accused of poisoning him.",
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
      'The Septuagint is the oldest known Greek translation of the Old Testament from the Hebrew, made for the Jews of Egypt, whose common language was Greek. The Letter of Aristeas tells that seventy-two translators made it at the request of Ptolemy II Philadelphus; the Torah was probably done about the middle of the third century BC and the rest in the second. Early Christians searched it for prophecies fulfilled in Christ, and its Esther has additions.',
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
      'The Parthian or Arsacid empire was a great Iranian power from 247 BC to AD 224, named for its founder Arsaces I, and reached across the Iranian plateau and the valley of the Tigris and Euphrates. The Parthians destroyed the army of Crassus at Carrhae in 53 BC. They fell in AD 224 when Ardashir I, a ruler in Persis, killed their last king and founded the Sasanian empire.',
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
      'Ptolemy III, called Euergetes (benefactor), became king of Ptolemaic Egypt in 246 BC and invaded the Seleucid empire in the Third Syrian War, from 246 to 241 BC. He pushed through Syria into Mesopotamia and took Babylon about the turn of the year. He was honored for bringing back to Egypt statues that the Persians had seized. A revolt in Egypt called him home, and in 241 BC he made peace and kept what he had won in Asia Minor and northern Syria.',
    references: [
      {
        title: 'Ptolemy III Euergetes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ptolemy_III_Euergetes',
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
      'Seleucus II was made king in July 246 BC by his mother Laodice, on the death of his father Antiochus II; Ptolemy held Syria that winter, and a fleet Seleucus sent against him was wrecked by storms. His brother Antiochus Hierax beat him at Ancyra about 237 BC, and he tried without success to win Parthia back. He died in 225 BC of a fall from his horse.',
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
      'Attalus I ruled Pergamon in Asia Minor from 241 to 197 BC, beat the Galatians at the river Caecus, and stood by Rome in its wars with Philip V of Macedon. Attalus III, the last king of his line, reigned from 138 to 133 BC and left the kingdom to Rome in his will. A monument Attalus I set up in Pergamon for his victories was dedicated to Zeus and Athena.',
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
      'Seleucus III, called Ceraunus, was the eldest son of Seleucus II Callinicus and died in 223 BC. Courtiers murdered him in Asia Minor on a campaign against Attalus I of Pergamon, and Antiochus III, his younger brother, took the kingship. Achaeus carried on the campaign and advanced quickly through Asia Minor.',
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
      'Antiochus III, called the Great, was a Seleucid king from 223 to 187 BC who built the empire up again in the East. From 212 to 205 BC he marched east, reached India and brought local kings into alliance. Ptolemy IV beat him at Raphia in 217 BC, but in 200 he defeated Scopas at Panium, near the sources of the Jordan, and won Palestine. Rome defeated him at Thermopylae in 191 BC and at Magnesia in 190; the Treaty of Apamea took from him the lands beyond the Taurus and laid on him an indemnity of 15,000 talents. He was killed in 187 BC while plundering a temple of Bel in Elymais.',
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
      'Philip V, king of Macedon from 221 to 179 BC, made a treaty with Hannibal of Carthage in 215 BC, and later agreed with Antiochus III to seize lands of the boy king Ptolemy V. Rome defeated him in the Second Macedonian War: in June 197 BC Flamininus marched north, and they met at Cynoscephalae in Thessaly. Perseus, his successor, lost to Rome at Pydna and ended as a prisoner in Rome.',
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
      'Ptolemy IV Philopator, son of Ptolemy III, left the government of Egypt largely to his courtiers Sosibius and Agathocles. On 22 June 217 BC his army met that of Antiochus III at Raphia, one of the largest battles of the Hellenistic age. The book of 3 Maccabees makes him a tyrant who tried to enter the temple at Jerusalem. Ancient writers blamed his love of luxury; he died in 204 BC, in circumstances never cleared up.',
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
      "Agathocles was a minister of Ptolemy IV of Egypt, and his sister Agathoclea was the king's favorite mistress. On the death of the king in 204 BC he and his allies hid the news, to have time to plunder the treasury. With Sosibios he had Arsinoe III murdered, and he then acted as guardian of the young Ptolemy V. In 203 or 202 BC the people of Alexandria, worn out by his outrages, rose against him.",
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
      "Ptolemy V Epiphanes was still a small boy when he became king of Ptolemaic Egypt, by Wikipedia's dates in 204 BC. Wikipedia has his father and mother die in July or August of 204 BC, when he was five years old. Antiochus III invaded Palestine again in 200 BC and beat the Ptolemaic general Scopas decisively at Panium. In the winter of 194 to 193 BC, at sixteen, he married Cleopatra I, daughter of Antiochus, as part of the peace. The Rosetta Stone goes back to his crowning at Memphis in 196 BC, when he came of age.",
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
      'Aristomenes of Alyzeia, an Acarnanian, was regent and chief minister of Egypt while Ptolemy V was a boy. Under him Scopas and Dicaearchus claimed the throne, stirred up a revolution and were executed. In 192 BC the young king, in a moment of anger, ordered him to drink poison. He had been a friend and flatterer of Agathocles.',
    references: [
      {
        title: 'Aristomenes of Alyzeia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Aristomenes_of_Alyzeia',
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
      'In 201 BC Marcus Aemilius Lepidus and two colleagues were sent by the Roman senate to Ptolemy V of Egypt, to announce the victory over Carthage and to hold the alliance. Ptolemy was then a young boy, and there is a tradition that Lepidus acted for a time as his guardian. From Alexandria he went to Philip, who was besieging Abydus, and tried to persuade him to give up the siege. He was later consul, censor and Pontifex Maximus.',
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
      'Scopas was an Aetolian general in the service of Ptolemaic Egypt who at first brought all Judaea under Ptolemy. In 200 BC the Seleucids beat him at Panium; he shut himself up in Sidon until famine made him surrender. Coele-Syria then passed to the Seleucids, and the Ptolemies signed a peace with Antiochus in 195 BC.',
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
      'At Magnesia, in December 190 or January 189 BC, a Roman army under the consul Lucius Cornelius Scipio, with Eumenes II of Pergamon, fought Antiochus III the Great. By the Treaty of Apamea in 188 BC Antiochus gave twenty hostages, and his lands in Asia Minor west of the Taurus went to Pergamon and Rhodes. The Seleucids had also to pay 15,000 talents of silver, beginning immediately and ending with yearly instalments over twelve years. Scipio is known as Asiaticus.',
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
      'Antiochus IV, called Epiphanes, was the Seleucid king from 175 BC; in 168 BC he attacked Egypt a second time, and a Roman envoy, Popillius Laenas, drew a line round him in the sand, a circle he was not to leave without an answer. He outlawed Jewish rites and turned the temple in Jerusalem to a cult that took in the worship of Zeus, and the Maccabees rebelled. He died in 164 BC. Shortly before his end he is said to have attacked a temple in Persia. Wikipedia says that scholars generally take the King of the North in the Book of Daniel to be him.',
    references: [
      {
        title: 'Antiochus IV Epiphanes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Antiochus_IV_Epiphanes',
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
      'When Antiochus IV Epiphanes came to the throne in 175 BC, the high priest Onias had to give way to his brother Jason, a Hellenizer, who was allowed to set up a Greek city and a gymnasium at Jerusalem. Menelaus then outbid Jason, and Antiochus confirmed him as high priest. Onias, who had been high priest, was murdered, and Jews and Greeks alike mourned him. The attack on Jerusalem that followed, and the decrees against the Jews, led in the end to the Maccabean Revolt.',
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
      'At Pydna, on 22 June 168 BC, the Roman general Lucius Aemilius Paullus beat King Perseus of Macedonia in the decisive battle of the Third Macedonian War. Perseus was led in chains in a triumph at Rome, and the kingdom was divided into four republics. The battle raised Rome still higher in the Hellenistic world and ended the Antigonid line of kings.',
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
      'The Maccabees were a priestly Jewish family who rose in revolt when the Seleucid king Antiochus IV put down Jewish worship and desecrated the temple. In 167 BC the priest Mattathias defied the decree, would not offer the pagan sacrifice, and fled with his sons to the hills to make war from there. Under Judas Maccabeus they held off the Seleucid armies and rededicated the temple, in 165 BC by one dating. They then founded the Hasmonean dynasty, which ruled Judea for over a century. The Roman general Pompey put an end to the independence of their kingdom in 63 BC. The feast of Hanukkah keeps the memory of the rededication, on 25 Kislev, 164 BC by the other dating.',
    references: [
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
      'In 161 BC Judas Maccabeus made a treaty with the Roman Republic, by the account of 1 Maccabees 8 and Josephus. Rome had by then defeated the Seleucid empire in the war of 192 to 189 BC and Macedonia in that of 171 to 168 BC. The treaty lost its meaning with the civil war between Aristobulus II and Hyrcanus II, who both appealed to the Roman general Pompey.',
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
      'Mithridates VI, king of Pontus from 120 to 63 BC, was one of the most determined enemies of the Roman Republic. The Romans raised a large army against him after the massacre of 88 BC, and Pompey defeated him in the end; he fled to the lands north of the Black Sea in 66 BC. His son Pharnaces II led a rebellion against him in 63 BC, and Julius Caesar beat Pharnaces at Zela in 47 BC, a victory so swift that he said of it veni, vidi, vici. His push westward into Asia Minor had made war with Rome certain, and Pompey annexed Pontus in 63 BC.',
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
      'Pompey the Great, a Roman general and statesman, defeated the pirates of the Mediterranean in 67 BC, and Wikipedia dates to 64 BC, in his war with Mithridates, his making of the cities of Syria into a Roman province. In early 63 BC he marched south from Antioch; the followers of Aristobulus would not let the Romans into Jerusalem. After he took Jerusalem he stood in the Holy of Holies, set up Hyrcanus as high priest and client ruler, and took Aristobulus to Rome a captive. In 60 BC he had joined Crassus and Caesar in the alliance called the First Triumvirate. Caesar defeated him near Pharsalus in 48 BC, and he fled to Egypt and was murdered.',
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
      'Gaius Julius Caesar fought as governor in Gaul, crossed the Rubicon in January 49 BC and so began a civil war, and beat Pompey at Pharsalus on 9 August 48 BC. Caesar told in his own books of his campaigns in Gaul from 58 to 52 BC, and by conquering it brought much of western Europe into the Roman world. He followed Pompey to Egypt, where he judged between Ptolemy XIII and Cleopatra, and then defeated Pharnaces at Zela. He replaced the old calendar with the Julian, and was murdered by Brutus and Cassius on the Ides of March, 15 March 44 BC. His surname became a title of emperors, and Kaiser and Tsar come from it.',
    references: [
      {
        title: 'Julius Caesar',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Julius_Caesar',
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
      "After Caesar's murder in 44 BC, Mark Antony joined Lepidus and Octavian in the Second Triumvirate, which beat Caesar's killers at Philippi in 42 BC. They held power as triumvirs from 43 BC. From Ephesus he ruled Rome's East and dealt with its client kingdoms. In October 40 BC he married Octavia, the sister of Octavian; he later joined himself to Cleopatra. In 32 BC the senate took his powers from him and declared war on Cleopatra. When Octavian invaded Egypt in August of 30 BC, Antony killed himself with his sword. He had lost the war for the Roman world at Actium, on 2 September 31 BC.",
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
      'Ptolemy XII, king of Egypt until his death in 51 BC, was called Auletes, "the flautist", for his playing at the festivals of Dionysus. He reigned from 80 to 58 BC, and again from 55 BC. He recovered his throne in 55 BC by paying Aulus Gabinius 10,000 talents to invade Egypt. His will gave Egypt to his daughter Cleopatra VII and her brother Ptolemy XIII together. He made the people of Rome the executors of that will.',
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
      "Arsinoe IV, the youngest daughter of Ptolemy XII, was queen of Ptolemaic Egypt with her brother Ptolemy XIII in 48 and 47 BC, against her sister Cleopatra VII, whom she besieged in Alexandria. Julius Caesar took her prisoner and led her in his triumph at Rome in 46 BC, where the crowd pitied her. Caesar spared her life and let her live in the sanctuary of Artemis at Ephesus. In 41 BC Mark Antony had her put to death at Cleopatra's urging.",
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
        ref: 'SDP 210.2',
        names: 'rulers of the Jews',
        text: 'Pompey, called upon to decide between rulers of the Jews, entered Jerusalem, and, as in times past, the knowledge of the God of Israel was made known to',
      },
    ],
    context:
      'When Queen Salome of the Hasmoneans died in 67 BC, her sons Hyrcanus and Aristobulus II fought over the succession in Judea. When Pompey reached Syria in 63 BC both brothers sent envoys to him. Pompey favored Hyrcanus, and Aristobulus was taken to Rome a prisoner while Hyrcanus became high priest again. Antipater, the adviser of Hyrcanus, opened the way for his son Herod the Great to become king of Judea under Rome.',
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
      'Wikipedia has Syria become a Roman province in 64 BC, when Pompey put to death the Seleucid king Antiochus XIII Asiaticus and deposed his successor. In 63 BC, asked to settle a dispute over the Hasmonean throne, Pompey besieged and took Jerusalem. Under the early empire three legions in Syria guarded the border with Parthia.',
    references: [
      {
        title: 'Roman Syria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roman_Syria',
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
        reference: "Wikipedia dates Pompey's annexation of Syria to 64 BC.",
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
      'The First Triumvirate of 60 BC was an informal alliance of Pompey, Crassus and Julius Caesar, whose mediation reconciled the others; Caesar became consul in 59 BC. Caesar had the command in Gaul, which was then renewed for five years more. Pompey wanted land for his veterans. Crassus and much of his army were killed by the Parthians at Carrhae in 53 BC, and in January 49 BC came civil war.',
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
      "Livia Drusilla was the wife of Augustus and, by her first husband, the mother of Tiberius and Drusus. She was her husband's confidante, and was rumored to have caused the deaths of several of his relatives. After Augustus died in AD 14 she kept her influence under Tiberius until her own death in AD 29.",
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
      "Cleopatra VII was the queen of Ptolemaic Egypt from 51 to 30 BC, and its last active pharaoh. She had great influence on Roman politics and is known for her ties with Julius Caesar and Mark Antony. Octavian beat her fleet and Antony's at Actium in 31 BC; after her death Egypt became a province of the Roman empire. She is said to have killed herself, probably by poison, so as not to be led in his triumph at Rome.",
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
      "Pompey had fled to Alexandria for help after Caesar defeated him at Pharsalus. Caesar reached Egypt when King Ptolemy XIII and his sister Queen Cleopatra were at odds; Pothinus, Theodotus and Achillas, the king's advisers, wanted her removed. Caesar took Cleopatra's part and became her lover, and her brother allied himself with her sister Arsinoe against her. Outnumbered by Achillas, Caesar shut himself up in the Royal Quarter; when Roman reinforcements came he won the battle of the Nile in 47 BC, and Ptolemy fled.",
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
      "The leaders of the Pompeian party in Africa were Metellus Scipio and Marcus Cato, with the Numidian king Juba. Pompey himself had led the republicans until the battle of Pharsalus in 48 BC, and his death followed soon afterwards. Caesar destroyed their army at Thapsus in April 46 BC, and Scipio, Cato and Juba killed themselves soon after. Pompey's sons Gnaeus and Sextus and Titus Labienus led the last forces, and Munda in southern Spain, on 17 March 45 BC, was the final battle of the war.",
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
      "Octavian, Antony and Lepidus were made triumvirs by law on 27 November 43 BC, for five years. Cicero, for his activism against Antony, was among those they proscribed. In 42 BC Antony and Octavian fought Brutus and Cassius, the leaders of Julius Caesar's assassins, at Philippi in Macedonia, the last battle of that war. After it Antony took the east and Octavian the west; Lepidus was confined to Africa, and forced out in 36 BC.",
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
      "Herod was made king of Judea by the Roman senate, in 40 BC by Josephus, and went back to win the kingdom from Antigonus. The Senate gave him an army against a Parthian invasion. Wikipedia gives Schürer's date for his siege of Jerusalem, the summer of 37 BC. He rebuilt the temple on a grander scale from about 20 BC, and built the fortresses of Masada and Herodium and the city of Caesarea. He put to death several of his own family, his wife Mariamne among them. He died in 4 BC; the Gospel of Matthew puts the birth of Jesus near the end of his life.",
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
    differs: [
      {
        pioneer: 'Smith has Jerusalem yield to Herod in the spring of B. C. 37 (DAR 510.4).',
        reference: 'Wikipedia gives a chronology that dates the siege to the summer of 37 BC.',
      },
    ],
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
      "On 2 September 31 BC, off Actium on the western coast of Greece, Octavian's fleet under Agrippa met the joined fleets of Antony and Cleopatra. Cleopatra got away, and Antony broke off and followed her with a few ships. The victory made Octavian master of the Roman world.",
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
