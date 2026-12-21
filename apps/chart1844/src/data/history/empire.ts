import type { HistoryRecord } from './schema.ts';

/** The records of history from Augustus to the fall of the western empire in 476. */
export const empire: ReadonlyArray<HistoryRecord> = [
  {
    id: 'temple-of-janus',
    name: 'Temple of Janus shut',
    kind: 'other',
    when: {
      from: {
        year: 29,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 240.2',
          by: 'Uriah Smith',
          text: 'In his reign, the temple of Janus was for the third time shut since the foundation of Rome, signifying that all the world was',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
    ],
    context:
      'The doors of the shrine of Janus in the Roman Forum stood open in war and were shut when Rome was at peace everywhere. Tradition said they had been shut only twice before Augustus, who closed them three times, first in 29 BC after Actium. Christian writers like Orosius linked this peace with the birth of Christ.',
    references: [
      {
        title: 'Temple of Janus (Roman Forum)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Temple_of_Janus_(Roman_Forum)',
        read: '2026-12-21',
        note: 'Backs the context of Temple of Janus shut, 29 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'augustus',
    name: 'Augustus Caesar',
    kind: 'reign',
    when: {
      from: {
        year: 27,
        era: 'BC',
      },
      to: {
        year: 14,
        era: 'AD',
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
          text: 'from his elevation to the throne to reign jointly with Augustus, his step-father, in August, A. D. 12.',
        },
        prophecy: {
          verse: 'Daniel 11:22',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'A. D. 12',
          year: {
            year: 12,
            era: 'AD',
          },
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 244.2',
          by: 'Uriah Smith',
          text: 'noticed, who successively ruled over the Roman empire; namely, Julius, Augustus, and Tiberius Caesar.',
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
          ref: 'DAR 463.2',
          by: 'Uriah Smith',
          text: 'Bishop Newton remarks that the last emperor of Western Rome was Momyllus, who in derision was called Augustulus, or the “diminutive Augustus.”',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 35.5',
          by: 'S. N. Haskell',
          text: 'And it came to pass in those days, that there went out a decree from Cæsar Augustus, that all the world should be taxed.',
        },
        prophecy: {
          verse: 'Daniel 2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 129.1',
          by: 'S. N. Haskell',
          text: 'MarginAnd it came to pass in those days, that there went out a decree from Cæsar Augustus, that all the world should be taxed.',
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
          ref: 'SDP 208.2',
          by: 'S. N. Haskell',
          text: 'The very name Augustus, which was applied to a long line of emperors, meant divine.',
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
          text: 'be taxed in obedience to the command of this same Augustus, was born a Saviour, even Christ the Lord.',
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
          ref: 'SDP 224.1',
          by: 'S. N. Haskell',
          text: 'Consequently he associated with himself a man by the name of Maximian, giving him the title of Augustus.',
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
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 214.1',
          by: 'S. N. Haskell',
          text: '“There appeared another wonder in heaven;” it was the opposing power of Satan embodied in the ruling monarchy of earth-the empire of Rome, with Cæsar Augustus at its head.',
        },
        prophecy: {
          verse: 'Revelation 12:9',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 242.2',
          by: 'S. N. Haskell',
          text: 'eye of the government as truly as the enrollment of Augustus Cæsar, the taxgatherer of Rome, brought the parents of Jesus to the attention',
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
          ref: 'SOT1 227.3',
          by: 'Alexander Keith',
          text: 'presumptuous enough to invade the repose of the successor of Augustus.',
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
          ref: 'SOT1 262.3',
          by: 'Alexander Keith',
          text: 'The unfortunate Augustus was made the instrument of his own disgrace; and he signified his resignation to the SENATE; and that assembly, in their',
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
          ref: 'SOT1 286.2',
          by: 'Alexander Keith',
          text: 'the same rigour and success they invaded the successors of Augustus and those of Artaxerxes ; and the rival monarchies at the same time',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Octavian, grand-nephew and heir of Julius Caesar, defeated Antony and Cleopatra at Actium in 31 BC and in 27 BC received the name Augustus, becoming the first Roman emperor while keeping the forms of the republic. His long rule brought peace after a century of civil war, the Pax Romana, and much building in Rome. The taxing decree of Luke 2 is set in his reign. He died in AD 14.',
    references: [
      {
        title: 'Augustus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Augustus',
        read: '2026-12-21',
        note: 'Backs the context of Augustus Caesar, 27 BC–14 AD.',
      },
      {
        title: 'Augustus Roman emperor',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Augustus-Roman-emperor',
        read: '2026-12-21',
        note: 'Backs the context of Augustus Caesar, 27 BC–14 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'varus-teutoburg',
    name: 'Defeat of Varus in Germany',
    kind: 'battle',
    when: {
      from: {
        year: 9,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 241.2',
          by: 'Uriah Smith',
          text: 'After the defeat of Varus and his legions, he was sent to check the progress of the victorious Germans, and acted in that war with equal spirit and prudence.',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
    ],
    context:
      'In AD 9 German tribes led by Arminius destroyed three Roman legions under Quinctilius Varus in the Teutoburg forest, and Augustus is said to have cried, "Varus, give me back my legions." Rome gave up the plan of a province to the Elbe. Augustus\'s stepson Drusus had campaigned in Germany until his death in 9 BC, and Drusus\'s son Germanicus led avenging campaigns from AD 14 to 16; Germanicus died in the East in 19, many suspecting poison. The Rhine remained the frontier between the Roman empire and free Germany for centuries after.',
    references: [
      {
        title: 'Battle of the Teutoburg Forest',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_the_Teutoburg_Forest',
        read: '2026-12-21',
        note: 'Backs the context of Defeat of Varus in Germany, 9 AD.',
      },
      {
        title: 'Germanicus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Germanicus',
        read: '2026-12-21',
        note: 'Backs the context of Defeat of Varus in Germany, 9 AD.',
      },
      {
        title: 'Nero Claudius Drusus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nero_Claudius_Drusus',
        read: '2026-12-21',
        note: 'Backs the context of Defeat of Varus in Germany, 9 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'sejanus',
    name: 'Sejanus',
    kind: 'person',
    when: {
      from: {
        year: 14,
        era: 'AD',
      },
      to: {
        year: 31,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 204.1',
          by: 'Uriah Smith',
          text: 'V and AElius Sejanus (u. c.',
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
          ref: 'DAR 241.5',
          by: 'Uriah Smith',
          text: 'including the suspicious death of Germanicus, the detestable administration of Sejanus, the poisoning of Drusus, with all the extraordinary mixture of tyranny with occasional',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
        cites: 'Tacitus',
      },
    ],
    context:
      'Lucius Aelius Sejanus was prefect of the praetorian guard under Tiberius and, after the emperor withdrew to Capri, the most powerful man in Rome. In AD 31 he held the consulship with Tiberius himself, but that October Tiberius denounced him to the senate and he was executed with many of his followers. Old writers date the crucifixion by that consulship of Tiberius and Sejanus.',
    references: [
      {
        title: 'Sejanus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sejanus',
        read: '2026-12-21',
        note: 'Backs the context of Sejanus, 14 AD–31 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'tiberius',
    name: 'Tiberius',
    kind: 'reign',
    when: {
      from: {
        year: 14,
        era: 'AD',
      },
      to: {
        year: 37,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 204.1',
          by: 'Uriah Smith',
          text: 'Cassiodorius Senator, about A. D. 514: ‘In the consulate of Tiberius Caesar Aug.',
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
          ref: 'DAR 242.4',
          by: 'Uriah Smith',
          text: 'and in fulfillment we should look for the arms of Tiberius, the overflower, to be overflown, or, in other words, for him to suffer',
        },
        prophecy: {
          verse: 'Daniel 11:22',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 244.2',
          by: 'Uriah Smith',
          text: 'successively ruled over the Roman empire; namely, Julius, Augustus, and Tiberius Caesar.',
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
          ref: 'SDP 216.1',
          by: 'S. N. Haskell',
          text: 'Most of the life of the Saviour was spent during the reign of Tiberius, the successor of Augustus, whom Gabriel described to Daniel as a “vile person.”',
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
          ref: 'SDP 216.2',
          by: 'S. N. Haskell',
          text: '217 Christ’s ministry was during the reign of Tiberius, and while that vile person worked, planned, mistrusted, and killed, the Man of God went',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 256.4',
          by: 'Alexander Keith',
          text: '“ Since the age of Tiberius, the decay of agriculture had been felt in Italy; and it was a just subject of complaint, that',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Tiberius, stepson and adopted son of Augustus, was Roman emperor from AD 14 to 37. Capable but suspicious, he left Rome for Capri in 26 and let his prefect Sejanus run affairs until he had him executed for conspiracy in 31. Luke dates John the Baptist's preaching to his fifteenth year, and Jesus was crucified under his governor Pontius Pilate.",
    references: [
      {
        title: 'Tiberius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Tiberius',
        read: '2026-12-21',
        note: 'Backs the context of Tiberius, 14 AD–37 AD.',
      },
      {
        title: 'Tiberius',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Tiberius',
        read: '2026-12-21',
        note: 'Backs the context of Tiberius, 14 AD–37 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'caligula',
    name: 'Caligula and the death of Tiberius',
    kind: 'reign',
    when: {
      from: {
        year: 37,
        era: 'AD',
      },
      to: {
        year: 41,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 240.2',
          by: 'Uriah Smith',
          text: 'anger nor in battle, but peacefully in his bed, at Nola, whither he had gone to seek repose and health, A. D. 14, in',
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
          ref: 'DAR 241.5',
          by: 'Uriah Smith',
          text: 'and dissolute retirement, A. D. 26, to the isle of Capreae, in the 242 bay of Naples, never to return to Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
        cites: 'Tacitus',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 243.1',
          by: 'Uriah Smith',
          text: 'he stopped at a country house near the promontory of Micenum, where, on the 16th of March, 37, he sunk into a lethargy, in',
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
          work: 'sstr',
          ref: 'SSTR 12.1',
          by: 'James White',
          text: 'Apennines were felled; the arsenals and manufactories of Ravenna and Misenum were restored, Italy and Gaul vied with each other in liberal contributions to',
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
          ref: 'PREX2 143.2',
          by: 'Josiah Litch',
          text: 'Appenines were felled; the arsenals and manufactures of Ravenna and Misenum were restored; Italy and Gaul vied with each other in liberal contributions to',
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
          work: 'keith-signs',
          ref: 'SOT1 242.4',
          by: 'Alexander Keith',
          text: 'Appenines were felled; the arsenals and manufactures of Ravenna and Misenum were restored ; Italy and Gaul vied with each other in liberal contributions',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Tiberius died at Misenum on the Bay of Naples in March 37, aged seventy-seven; Tacitus says the prefect Macro had him smothered when he revived from a seeming death. His grand-nephew Gaius, nicknamed Caligula, succeeded and was at first popular, but his rule became cruel and erratic, and he was murdered by his guards in 41. Augustus had died at Nola in Campania in AD 14.',
    references: [
      {
        title: 'Caligula',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Caligula',
        read: '2026-12-21',
        note: 'Backs the context of Caligula and the death of Tiberius, 37 AD–41 AD.',
      },
      {
        title: 'Naevius Sutorius Macro',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Naevius_Sutorius_Macro',
        read: '2026-12-21',
        note: 'Backs the context of Caligula and the death of Tiberius, 37 AD–41 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'pagan-persecutions',
    name: 'Persecution under the pagan emperors',
    kind: 'other',
    when: {
      from: {
        year: 64,
        era: 'AD',
      },
      to: {
        year: 313,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 226.1',
          by: 'S. N. Haskell',
          text: 'just superiority above the imperfect heroism and profane philosophy of Trajan and the Antonines, the mature age of Constantine forfeited the reputation which he',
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
          ref: 'SSP 45.1',
          by: 'S. N. Haskell',
          text: 'No hand was raised against the throne; and yet Christianity crept within those palace walls, and Paul preached to some of Nero’s household.',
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
          ref: 'SSP 112.2',
          by: 'S. N. Haskell',
          text: 'This carries us through the period known as the triumph of paganism, corresponding to the Smyrna church.',
        },
        prophecy: {
          verse: 'Revelation 6:2',
          symbol: 'The first seal: the white horse',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 146.3',
          by: 'Josiah Litch',
          text: 'This trumpet sounded about A. D. 64, when Nero commenced his persecutions against Christians.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: 'A. D. 64',
          year: {
            year: 64,
            era: 'AD',
          },
        },
      },
    ],
    context:
      "The Christians of the Roman empire were persecuted from time to time from Nero's punishment of them for the fire of Rome in 64. Under Trajan, about 112, the rule was that Christians were not sought out but were executed if accused and they would not sacrifice. The first empire-wide persecutions came under Decius in 250 and Valerian in 257-258, and the last and greatest under Diocletian from 303. They ended with the toleration granted by Galerius in 311 and Constantine and Licinius in 313.",
    references: [
      {
        title: 'Persecution of Christians in the Roman Empire',
        source:
          'Wikipedia, https://en.wikipedia.org/wiki/Persecution_of_Christians_in_the_Roman_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Persecution under the pagan emperors, 64 AD–313 AD.',
      },
      {
        title: 'persecution',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/persecution',
        read: '2026-12-21',
        note: 'Backs the context of Persecution under the pagan emperors, 64 AD–313 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'vespasian',
    name: 'Vespasian',
    kind: 'reign',
    when: {
      from: {
        year: 69,
        era: 'AD',
      },
      to: {
        year: 79,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 251.1',
          by: 'Uriah Smith',
          text: 'Under Vespasian the Romans invaded Judea, and took the cities of Galilee, Chorazin, Bethsaida, and Capernaum, where Christ had been rejected.',
        },
        prophecy: {
          verse: 'Daniel 11:28',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
    ],
    context:
      "Titus Flavius Vespasianus was a general of plain Italian family whom Nero sent in 67 to put down the Jewish revolt in Judea. While he was reducing Galilee and the country around Jerusalem, Rome passed through the civil wars of the year of the four emperors, and in 69 his legions in the East proclaimed him emperor. He went to Rome and left the siege of Jerusalem to his son Titus, who took the city in 70. His ten years' reign restored order and the treasury after Nero, began the Colosseum, and founded the Flavian dynasty that his sons Titus and Domitian continued.",
    references: [
      {
        title: 'Vespasian',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vespasian',
        read: '2026-12-21',
        note: 'Backs the context of Vespasian, 69 AD–79 AD.',
      },
      {
        title: 'Vespasian',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Vespasian',
        read: '2026-12-21',
        note: 'Backs the context of Vespasian, 69 AD–79 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'titus-70',
    name: 'Titus destroys Jerusalem',
    kind: 'fall',
    when: {
      from: {
        year: 70,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 25.2',
          by: 'Uriah Smith',
          text: 'The second was under Zedekiah, when the city endured the most formidable siege it ever sustained, except that by Titus, in A. D. 70.',
        },
        prophecy: {
          verse: 'Daniel 1:1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
        dated: {
          words: 'A. D. 70',
          year: {
            year: 70,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 101.1',
          by: 'Uriah Smith',
          text: 'drinks       But Timon’s silver treads upon his lips.”       — Shakespeare, “Titus Andronicus.”',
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
          ref: 'DAR 202.1',
          by: 'Uriah Smith',
          text: 'end, though the outward observance was kept up till the destruction of Jerusalem, A. D. 70.',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
        dated: {
          words: 'A. D. 70',
          year: {
            year: 70,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 250.4',
          by: 'Uriah Smith',
          text: 'The next great enterprise of the Romans after the overthrow of Egypt, was the expedition against Judea, and the capture and destruction of Jerusalem.',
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
          ref: 'DAR 255.1',
          by: 'Uriah Smith',
          text: 'But it may be asked how this can be the papacy; since Christ spoke of it in connection with the destruction of Jerusalem.',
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
          ref: 'DAR 510.4',
          by: 'Uriah Smith',
          text: 'of the World, Vol. III, p. 181, after describing the siege of Jerusalem by the Romans and Herod, and its capitulation in the spring',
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
          ref: 'DAR 609.4',
          by: 'Uriah Smith',
          text: 'That the coming of Christ is a spiritual, not a literal event, and was fulfilled at the destruction of Jerusalem, or is fulfilled in conversion, in death, in Spiritualism, etc.',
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
          ref: 'DAR 729.3',
          by: 'Uriah Smith',
          text: 'doomed city; nor our Lord, when he foretold the utter destruction of Jerusalem, and gave his people directions how to escape it.',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 14.3',
          by: 'S. N. Haskell',
          text: 'There is a Hebrew maxim which says that “Jerusalem was destroyed because the education of her children was neglected.”',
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
          ref: 'SDP 40.6',
          by: 'S. N. Haskell',
          text: 'Titus 3:1.',
        },
        prophecy: {
          verse: 'Daniel 3:7',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 112.2',
          by: 'S. N. Haskell',
          text: 'Titus 3:9.',
        },
        prophecy: {
          verse: 'Daniel 8:12',
          symbol: 'The daily taken away',
          links: ['little-horn-rome', 'the-daily'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 130.2',
          by: 'S. N. Haskell',
          text: 'forty years the city was captured by the army of Titus, the temple was burned, and the Jews were scattered to the ends of',
        },
        prophecy: {
          verse: 'Daniel 9:26',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 172.2',
          by: 'S. N. Haskell',
          text: 'severe temptation as a figure of the time before the destruction of Jerusalem; forty years sealed the fate of the Reformation in Germany; and',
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
          ref: 'SDP 190.1',
          by: 'S. N. Haskell',
          text: 'They had been warned against fleeing to Egypt for protection in the days of Nebuchadnezzar at the siege of Jerusalem.',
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
          ref: 'SSP 22.1',
          by: 'S. N. Haskell',
          text: 'The city of Jerusalem was destroyed by the army of Titus, and John was banished to the Isle of Patmos.',
        },
        prophecy: {
          verse: 'Revelation 1',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 32.2',
          by: 'S. N. Haskell',
          text: 'Titus 1:4.',
        },
        prophecy: {
          verse: 'Revelation 1',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 43.1',
          by: 'S. N. Haskell',
          text: 'Titus 1:13-16.',
        },
        prophecy: {
          verse: 'Revelation 2:2',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 48.1',
          by: 'S. N. Haskell',
          text: 'Titus 1:9-11.',
        },
        prophecy: {
          verse: 'Revelation 2:10',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 51.2',
          by: 'S. N. Haskell',
          text: 'Titus 1:9-13.',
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
          ref: 'SSP 69.1',
          by: 'S. N. Haskell',
          text: 'Titus 2:13.',
        },
        prophecy: {
          verse: 'Revelation 2:26',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 132.2',
          by: 'S. N. Haskell',
          text: 'Titus 2:14.',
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
          ref: 'SSP 143.1',
          by: 'S. N. Haskell',
          text: 'Titus 2:13.',
        },
        prophecy: {
          verse: 'Revelation 8:1',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'Titus 1:15.',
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
          ref: 'SSP 200.1',
          by: 'S. N. Haskell',
          text: 'Titus 1:11.',
        },
        prophecy: {
          verse: 'Revelation 11:7',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 359.3',
          by: 'S. N. Haskell',
          text: 'Titus 1:2.',
        },
        prophecy: {
          verse: 'Revelation 21',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 221.2',
          by: 'Alexander Keith',
          text: 'and the power of the Roman empire, after the subversion of Jerusalem, extended over the world, and was unchallenged by a single foe.',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      "The Jewish revolt against Rome that broke out in AD 66 ended with the siege of Jerusalem by Titus, son of the emperor Vespasian, in 70. After months of siege and famine the Romans broke in, and the temple was burned in August; the city was razed and many thousands were killed or enslaved. Josephus, who watched from the Roman camp, wrote the history of the war. The arch of Titus in Rome shows the temple's treasures carried in triumph.",
    references: [
      {
        title: 'Siege of Jerusalem (70 CE)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(70_CE)',
        read: '2026-12-21',
        note: 'Backs the context of Titus destroys Jerusalem, 70 AD.',
      },
      {
        title: 'Siege of Jerusalem 70',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Siege-of-Jerusalem-70',
        read: '2026-12-21',
        note: 'Backs the context of Titus destroys Jerusalem, 70 AD.',
      },
    ],
    differs: [],
    landmark: 'jerusalem-ad-70',
  },
  {
    id: 'domitian',
    name: 'Domitian',
    kind: 'reign',
    when: {
      from: {
        year: 81,
        era: 'AD',
      },
      to: {
        year: 96,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 336.1',
          by: 'Uriah Smith',
          text: 'A. D. 94, as is generally supposed, under the emperor Domitian; and from this fact the date assigned to the writing of the Revelation',
        },
        prophecy: {
          verse: 'Revelation 1:9',
          symbol: "John's vision on Patmos",
          links: [],
        },
        dated: {
          words: 'A. D. 94',
          year: {
            year: 94,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 147.2',
          by: 'Josiah Litch',
          text: 'sounded when the persecution 148 of the Christians commenced under Domitian, A. D. 94, which continued to rage for most of the time with',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        dated: {
          words: 'A. D. 94',
          year: {
            year: 94,
            era: 'AD',
          },
        },
      },
    ],
    context:
      "Domitian, son of Vespasian and brother of Titus, was Roman emperor from 81 to 96. He governed efficiently but grew suspicious and cruel, demanded to be addressed as lord and god, and in his last years put to death or banished senators and some of his own family, among them Christians or Jewish sympathizers such as Flavius Clemens. Early Christian writers, Irenaeus and Eusebius, place John's exile to Patmos in his reign. He was murdered in 96.",
    references: [
      {
        title: 'Domitian',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Domitian',
        read: '2026-12-21',
        note: 'Backs the context of Domitian, 81 AD–96 AD.',
      },
      {
        title: 'Domitian',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Domitian',
        read: '2026-12-21',
        note: 'Backs the context of Domitian, 81 AD–96 AD.',
      },
    ],
    differs: [],
    landmark: 'patmos',
  },
  {
    id: 'nicolaitans',
    name: 'Nicolaitans',
    kind: 'other',
    when: {
      from: {
        year: 90,
        era: 'AD',
      },
      to: {
        year: 200,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 345.2',
          by: 'Uriah Smith',
          text: 'But this thou hast, that thou hatest the deeds of the Nicolaitanes, which I also hate.',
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
          ref: 'DAR 354.3',
          by: 'Uriah Smith',
          text: 'So hast thou also them that hold the doctrine of the Nicolaitanes, which thing I hate.',
        },
        prophecy: {
          verse: 'Revelation 2:12',
          symbol: 'The church of Pergamos',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 377.1',
          by: 'Uriah Smith',
          text: 'They are not accused of harboring any Jezebel in their midst, or of countenancing the doctrines of Balaam or the Nicolaitanes.',
        },
        prophecy: {
          verse: 'Revelation 3:14',
          symbol: 'The church of Laodicea',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 46.2',
          by: 'S. N. Haskell',
          text: 'The Nicolaitanes, referred to in verse six, are said by Mosheim to have been a branch of the Gnostics, a sect living in Asia',
        },
        prophecy: {
          verse: 'Revelation 2:4',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
        cites: 'Mosheim',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 57.2',
          by: 'S. N. Haskell',
          text: 'The doctrine of the Nicolaitanes, as described under the church of Ephesus, was a mingling of the pure teachings of Christ with the philosophy of the Greeks.',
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
          ref: 'SSP 58.2',
          by: 'S. N. Haskell',
          text: 'So hast thou also them that hold the doctrine of the Nicolaitanes, which thing I hate.',
        },
        prophecy: {
          verse: 'Revelation 2:15',
          symbol: 'The church of Pergamos',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 292.3',
          by: 'S. N. Haskell',
          text: 'So hast thou also them that hold the doctrine of the Nicolaitanes, which thing I hate.',
        },
        prophecy: {
          verse: 'Revelation 17:5',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
    ],
    context:
      'The Nicolaitans are a sect condemned in the letters to Ephesus and Pergamos. Irenaeus and later church fathers connected them with Nicolas, one of the seven deacons of Acts 6, and said they taught that Christians might eat food offered to idols and live loosely. Nothing more certain is known of them, and later writers used the name for various errors.',
    references: [
      {
        title: 'Nicolaism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nicolaism',
        read: '2026-12-21',
        note: 'Backs the context of Nicolaitans, c. 90 AD–200 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'patmos',
    name: 'Patmos',
    kind: 'place',
    when: {
      from: {
        year: 95,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 6.1',
          by: 'Uriah Smith',
          text: 'of Babylon twenty-five hundred years ago, and by John on Patmos eighteen hundred years ago; and these movements — hear it, ye children of',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 326.3',
          by: 'Uriah Smith',
          text: 'written therein; for the time is at hand.’” — Thompson’s Patmos, pp. 28, 29.',
        },
        prophecy: {
          verse: 'Revelation 1:1',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 327.3',
          by: 'Uriah Smith',
          text: 'Miletus was nearer than any of the seven to Patmos, where John had his vision; and it was an important station for the church',
        },
        prophecy: {
          verse: 'Revelation 1:4',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 335.3',
          by: 'Uriah Smith',
          text: 'of Jesus Christ, was in the isle, that is called Patmos, for the word of God, and for the testimony of Jesus Christ.',
        },
        prophecy: {
          verse: 'Revelation 1:9',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 338.4',
          by: 'Uriah Smith',
          text: 'is dated by the writer, John, in the Isle of Patmos, and upon the Lord’s day.',
        },
        prophecy: {
          verse: 'Revelation 1:10',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 511.3',
          by: 'Uriah Smith',
          text: 'response to the picture held up by the seer of Patmos, they would exclaim to the world, We are the nation which that picture',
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
          ref: 'SDP 134.2',
          by: 'S. N. Haskell',
          text: 'This temple was opened to the wondering gaze of the lonely seer on the Isle of Patmos, and also to Moses on Mount Sinai.',
        },
        prophecy: {
          verse: 'Daniel 8:14',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 156.1',
          by: 'S. N. Haskell',
          text: 'Then it was that he looked up and beheld the Son of God by his side, the same who appeared to John on the Isle of Patmos.',
        },
        prophecy: {
          verse: 'Daniel 10',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 265.1',
          by: 'S. N. Haskell',
          text: 'to him, together with the Revelation given to John on Patmos, and the warnings sent of God through the spirit of prophecy in the',
        },
        prophecy: {
          verse: 'Daniel 12:13',
          symbol: 'The 1290 and 1335 days',
          links: ['daniel-twelve', '1290-miller', '1335-miller', '1290-snow', '1335-snow'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 3.4',
          by: 'S. N. Haskell',
          text: 'The “Story of the Seer of Patmos” is a treatise on the book of Revelation, given in a narrative style, interesting alike to old and young.',
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 11.2',
          by: 'S. N. Haskell',
          text: 'which give light upon the story of the Seer of Patmos.',
        },
        prophecy: {
          verse: 'Revelation 1',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 30.1',
          by: 'S. N. Haskell',
          text: 'century, Gabriel was bidden to open to the Prophet on Patmos the signs, or symbols, by which John might understand the history of the',
        },
        prophecy: {
          verse: 'Revelation 1',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 33.1',
          by: 'S. N. Haskell',
          text: 'of Jesus Christ, was in the isle that is called Patmos, for the word of God, and for the testimony of Jesus Christ.',
        },
        prophecy: {
          verse: 'Revelation 1:6',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 34.2',
          by: 'S. N. Haskell',
          text: 'To John on Patmos it was a day of holy joy.',
        },
        prophecy: {
          verse: 'Revelation 1:8',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 35.1',
          by: 'S. N. Haskell',
          text: 'of Jesus Christ, was in the isle that is called Patmos, for the word of God, and for the testimony of Jesus Christ.',
        },
        prophecy: {
          verse: 'Revelation 1:9',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 44.1',
          by: 'S. N. Haskell',
          text: 'the light as it spread from that center, and from Patmos his heart turned to the believers on the mainland.',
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
          ref: 'SSP 92.1',
          by: 'S. N. Haskell',
          text: 'sweet to the prophet John, as he lived alone on Patmos; and the actual meeting with Christ in that first vision, which opened before',
        },
        prophecy: {
          verse: 'Revelation 4',
          symbol: 'The throne in heaven',
          links: ['holy-place'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 145.1',
          by: 'S. N. Haskell',
          text: 'The prophet on Patmos was given a threefold view of events which would take place between the time in which he lived, and the',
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
          text: 'To the prophet on Patmos, it had been revealed that “their power was to hurt men five months.”',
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
          ref: 'SSP 181.1',
          by: 'S. N. Haskell',
          text: 'the apostles, and opened the eyes of the prophet on Patmos.',
        },
        prophecy: {
          verse: 'Revelation 10:1',
          symbol: 'The angel with the little book',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 224.2',
          by: 'S. N. Haskell',
          text: 'Patmos is described as a desolate, rocky MarginHe that is spiritual judgeth all things.',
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
          ref: 'SSP 270.1',
          by: 'S. N. Haskell',
          text: 'This company stand on a sea of glass, which, to the prophet on Patmos, looked like the smooth waters of the Mediterranean, reflecting the glories of a sunset.',
        },
        prophecy: {
          verse: 'Revelation 15',
          symbol: 'The seven last plagues prepared',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 289.1',
          by: 'S. N. Haskell',
          text: 'On the other hand, the history presented to John on the isle of Patmos was primarily an ecclesiastical history.',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 345.1',
          by: 'S. N. Haskell',
          text: 'The prophet on Patmos had been condemned, his name recorded on the books of Rome as a criminal and an exile; what joy, then',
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
          ref: 'SSTR 1.1',
          by: 'James White',
          text: 'Under that government John was in banishment on the isle of Patmos, “for the word of God, and the testimony of Jesus Christ.”',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 132.1',
          by: 'Josiah Litch',
          text: 'Under that government John was in banishment in the isle of Patmos, “for the word of God, and the testimony of Jesus Christ.”',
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
          ref: 'SOT1 332.2',
          by: 'Alexander Keith',
          text: 'modern historians ceases to bear admissible and incontrovertible testimony to the divine reality and irrefragable truth of the visions of the exile of Patmos, who bore the testimony of Jesus.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Patmos is a small, rocky island of the Dodecanese in the Aegean Sea, off the coast of Asia Minor near Miletus. The Romans used such islands as places of banishment. A monastery of St John was founded there in 1088 over the cave where tradition says John received the Revelation, and travellers in the nineteenth century describe its single town on the heights above the harbor.',
    references: [
      {
        title: 'Patmos',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Patmos',
        read: '2026-12-21',
        note: 'Backs the context of Patmos, c. 95 AD.',
      },
      {
        title: 'Patmos',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Patmos',
        read: '2026-12-21',
        note: 'Backs the context of Patmos, c. 95 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'antonines',
    name: 'The Antonine emperors',
    kind: 'reign',
    when: {
      from: {
        year: 96,
        era: 'AD',
      },
      to: {
        year: 192,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 226.1',
          by: 'S. N. Haskell',
          text: 'the imperfect heroism and profane philosophy of Trajan and the Antonines, the mature age of Constantine forfeited the reputation which he had acquired in',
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
          ref: 'SOT1 255.4',
          by: 'Alexander Keith',
          text: 'length Ricimer made a furious assault on the bridge of Hadrian, or St. Angelo; and the narrow pass was defended with almost equal valour',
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
          ref: 'SOT1 266.3',
          by: 'Alexander Keith',
          text: 'Neither the fortifications of Hadrian’s mole, nor of the port, could long delay the progress of the conqueror ; and Justinian once more received',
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
      'From the accession of Nerva in 96 to the death of Marcus Aurelius in 180, Rome was ruled by the so-called five good emperors, Nerva, Trajan, Hadrian, Antoninus Pius and Marcus Aurelius, each adopting his successor, an age Gibbon called the happiest in the history of mankind. Trajan carried the empire to its widest extent in 117. Marcus Aurelius, a Stoic philosopher, spent his reign fighting on the Danube; under him Christians suffered local persecution. His son Commodus, murdered in 192, ended the line.',
    references: [
      {
        title: 'Nerva–Antonine dynasty',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nerva%E2%80%93Antonine_dynasty',
        read: '2026-12-21',
        note: 'Backs the context of The Antonine emperors, 96 AD–192 AD.',
      },
      {
        title: 'Five Good Emperors',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Five_Good_Emperors',
        read: '2026-12-21',
        note: 'Backs the context of The Antonine emperors, 96 AD–192 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'gnostics',
    name: 'The Gnostics',
    kind: 'other',
    when: {
      from: {
        year: 100,
        era: 'AD',
      },
      to: {
        year: 300,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 46.2',
          by: 'S. N. Haskell',
          text: 'said by Mosheim to have been a branch of the Gnostics, a sect living in Asia, who denied the divinity of Christ, and “boasted',
        },
        prophecy: {
          verse: 'Revelation 2:4',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
        cites: 'Mosheim',
      },
    ],
    context:
      'Gnostics were members of various religious movements of the second and third centuries that taught salvation through secret knowledge, gnosis. Most held that the material world was the work of a lower god and that Christ was a heavenly being who only seemed to take a body. Teachers such as Valentinus and Basilides drew many followers, and church writers such as Irenaeus wrote at length against them. Mosheim and other historians counted the Nicolaitans among their forerunners.',
    references: [
      {
        title: 'Gnosticism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Gnosticism',
        read: '2026-12-21',
        note: 'Backs the context of The Gnostics, c. 100 AD–300 AD.',
      },
      {
        title: 'gnosticism',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/gnosticism',
        read: '2026-12-21',
        note: 'Backs the context of The Gnostics, c. 100 AD–300 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'clement-alexandria',
    name: 'Clement of Alexandria',
    kind: 'person',
    when: {
      from: {
        year: 150,
        era: 'AD',
      },
      to: {
        year: 215,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 229.2',
          by: 'S. N. Haskell',
          text: 'Here it was that such men as Origen and Clement, recognized Fathers of the church, adopted the philosophy of the Greeks, and applied to',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Titus Flavius Clemens, known as Clement of Alexandria, was a Christian teacher of the late second century who headed the catechetical school of Alexandria, the great Greek city of Egypt and a centre of learning. Trained in Greek philosophy, he held that it had prepared the Greeks for Christ as the law had prepared the Jews, and he wrote to show the faith to educated pagans in their own terms. Origen, his pupil, carried the school's method of reading Scripture through allegory further. Writers in the 1800s often named the two as the source of the mingling of philosophy with the church's teaching.",
    references: [
      {
        title: 'Clement of Alexandria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Clement_of_Alexandria',
        read: '2026-12-21',
        note: 'Backs the context of Clement of Alexandria, c. 150 AD–215 AD.',
      },
      {
        title: 'Clement of Alexandria',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Clement-of-Alexandria',
        read: '2026-12-21',
        note: 'Backs the context of Clement of Alexandria, c. 150 AD–215 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'origen',
    name: 'Origen',
    kind: 'person',
    when: {
      from: {
        year: 185,
        era: 'AD',
      },
      to: {
        year: 253,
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
          text: 'The first is the mystical or spiritualizing system invented by Origen, to the shame of sound criticism and the curse of Christendom; the second',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 388.5',
          by: 'Uriah Smith',
          text: 'only creature, but even a human being, especially one from Origen, who uses it of our Lord Jesus.”',
        },
        prophecy: {
          verse: 'Revelation 4:6',
          symbol: 'The throne in heaven',
          links: ['holy-place'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 688.4',
          by: 'Uriah Smith',
          text: 'Origen was the most learned of the Fathers, and on such a point as this, the meaning of a Hebrew word, his testimony is 689 reliable.',
        },
        prophecy: {
          verse: 'Revelation 20:1',
          symbol: 'The thousand years',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 229.2',
          by: 'S. N. Haskell',
          text: 'Here it was that such men as Origen and Clement, recognized Fathers of the church, adopted the philosophy of the Greeks, and applied to',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'Origen of Alexandria was the most learned Christian scholar of the third century, head of the catechetical school there and later at Caesarea. He compiled the Hexapla, comparing the Hebrew and Greek texts of the Old Testament side by side, and wrote commentaries and the defense Against Celsus. His allegorical method of reading Scripture shaped later interpretation. He was tortured in the persecution under Decius and died soon after.',
    references: [
      {
        title: 'Origen',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Origen',
        read: '2026-12-21',
        note: 'Backs the context of Origen, c. 185 AD–253 AD.',
      },
      {
        title: 'Origen',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Origen',
        read: '2026-12-21',
        note: 'Backs the context of Origen, c. 185 AD–253 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'paschal-councils',
    name: 'The second-century councils on the date of Easter',
    kind: 'council',
    when: {
      from: {
        year: 190,
        era: 'AD',
      },
      to: {
        year: 198,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 204.2',
          by: 'Uriah Smith',
          text: '“In this year, and in this day, agree also the Council of Cesarea, A. D. 196 or 198, the Alexandrian Chronicle, Maximus Monachus, Nicephorus',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
        dated: {
          words: 'A. D. 196',
          year: {
            year: 196,
            era: 'AD',
          },
        },
        cites: 'Hales, Vol. I, pp',
      },
    ],
    context:
      "Late in the second century the churches disagreed over when to keep the yearly feast of Christ's death and resurrection: the churches of Asia Minor kept it on the fourteenth day of the Jewish month Nisan, whatever the day of the week, while Rome and most others kept it on the following Sunday. Pope Victor of Rome, about 190, asked the bishops to meet in councils, and synods in Palestine under Theophilus of Caesarea and Narcissus of Jerusalem, as well as in Rome, Pontus and Gaul, sided with the Sunday practice. The Christian historian Eusebius records these councils in his Church History, book five. Later chronologers quoted the Palestinian council for its view of the date of the crucifixion.",
    references: [
      {
        title: 'Quartodecimanism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Quartodecimanism',
        read: '2026-12-21',
        note: 'Backs the context of The second-century councils on the date of Easter, c. 190 AD–198 AD.',
      },
      {
        title: 'Easter controversy',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Easter_controversy',
        read: '2026-12-21',
        note: 'Backs the context of The second-century councils on the date of Easter, c. 190 AD–198 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'cyprian',
    name: 'Cyprian of Carthage',
    kind: 'person',
    when: {
      from: {
        year: 200,
        era: 'AD',
      },
      to: {
        year: 258,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 721.3',
          by: 'Uriah Smith',
          text: 'And Cyprian, whose writings antedate any extant Greek manuscript (Ante-Nicene Library, Vol. XIII, p. 122), quotes the text as reading, “Blessed are they that do his commandments.”',
        },
        prophecy: {
          verse: 'Revelation 22:13',
          symbol: 'The river and tree of life',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 51.1',
          by: 'S. N. Haskell',
          text: 'In illustration of this spirit, history gives the details of the execution of Cyprian, bishop of Carthage.',
        },
        prophecy: {
          verse: 'Revelation 2',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
    ],
    context:
      'Cyprian, a wealthy teacher of rhetoric, was converted about 246 and became bishop of Carthage about 248. He hid during the persecution of Decius in 250 and afterward wrote on the unity of the church and on the readmission of those who had lapsed. In the persecution of Valerian he was tried and beheaded outside Carthage on 14 September 258, before a large crowd of his flock.',
    references: [
      {
        title: 'Cyprian',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cyprian',
        read: '2026-12-21',
        note: 'Backs the context of Cyprian of Carthage, c. 200 AD–258 AD.',
      },
      {
        title: 'Saint Cyprian',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Saint-Cyprian',
        read: '2026-12-21',
        note: 'Backs the context of Cyprian of Carthage, c. 200 AD–258 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'alemanni',
    name: 'Alemanni',
    kind: 'power',
    when: {
      from: {
        year: 213,
        era: 'AD',
      },
      to: {
        year: 496,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 135.4',
          by: 'Uriah Smith',
          text: 'remarks on chap. 2:42, only in that he put the Allemanni in place 136 of the Huns, and the Bavarians in place of the',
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
          ref: 'DAR 737.4',
          by: 'Uriah Smith',
          text: 'Some name the Huns as one of these divisions, others put the Alemanni in place of the Huns.',
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 8.1',
          by: 'James White',
          text: 'the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed a state of',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 139.1',
          by: 'Josiah Litch',
          text: 'the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed a state of',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 232.2',
          by: 'Alexander Keith',
          text: 'ment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed the state of quiet',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      'The Alemanni were a confederation of Germanic tribes on the upper Rhine and Danube, first named in 213, who raided Gaul and Italy for two centuries. They settled in Alsace and northern Switzerland in the fifth century. Clovis defeated them about 496, the battle tradition links to his conversion, and they came under Frankish rule; their name survives in the French word for Germany.',
    references: [
      {
        title: 'Alemanni',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Alemanni',
        read: '2026-12-21',
        note: 'Backs the context of Alemanni, 213 AD–496 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'porphyry',
    name: 'Porphyry of Tyre',
    kind: 'person',
    when: {
      from: {
        year: 234,
        era: 'AD',
      },
      to: {
        year: 305,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 23.1',
          by: 'Uriah Smith',
          text: 'and literal predictions been fulfilled down to the time of Porphyry, A. D. 250, that he declared (the only loophole he could devise for',
        },
        dated: {
          words: 'A. D. 250',
          year: {
            year: 250,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'Porphyry was a Neoplatonist philosopher from Tyre who studied under Plotinus in Rome. Around 270 he wrote a long work Against the Christians, of which only fragments survive, quoted by Jerome and others. In it he argued that the book of Daniel was written in the time of Antiochus Epiphanes, after the events it describes. His work was later ordered burned by Christian emperors, but his reading of Daniel became the starting point of later critical scholarship.',
    references: [
      {
        title: 'Porphyry (philosopher)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Porphyry_(philosopher)',
        read: '2026-12-21',
        note: 'Backs the context of Porphyry of Tyre, c. 234 AD–305 AD.',
      },
      {
        title: 'Porphyry',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Porphyry',
        read: '2026-12-21',
        note: 'Backs the context of Porphyry of Tyre, c. 234 AD–305 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'goths',
    name: 'Goths',
    kind: 'power',
    when: {
      from: {
        year: 238,
        era: 'AD',
      },
      to: {
        year: 711,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 130.2',
          by: 'Uriah Smith',
          text: 'Eastern Church, p. 151) says: “The whole of the vast Gothic population which descended on the Roman empire, so far as it was Christian',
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
          ref: 'DAR 254.2',
          by: 'Uriah Smith',
          text: 'The Heruli, Goths, and Vandals, who conquered Rome, embraced the Arian faith, and became enemies of the Catholic Church.',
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
          work: 'dar',
          ref: 'DAR 254.4',
          by: 'Uriah Smith',
          text: 'it was literally fulfilled; for Rome was sacked by the Goths, and Vandals, and the imperial power of the West ceased through the conquest',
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
          ref: 'DAR 270.2',
          by: 'Uriah Smith',
          text: 'To-day an immense multitude are assembled under its Gothic roofs, which, for the first time, will re-echo the voice of truth.',
        },
        prophecy: {
          verse: 'Daniel 11:38',
          symbol: 'The king that does according to his will',
          links: [],
        },
        cites: 'Scott’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 455.5',
          by: 'Uriah Smith',
          text: 'The first sore and heavy judgment which fell on Western Rome in its downward course, was the war with the Goths under Alaric, who opened the way for later inroads.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 458.1',
          by: 'Uriah Smith',
          text: 'and the first trumpet refers to the ravages of the Goths under Alaric, in this we naturally look for the next succeeding act of',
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
          ref: 'DAR 464.2',
          by: 'Uriah Smith',
          text: '‘The royalty of Theodoric was proclaimed by the Goths (March 5, A. D. 493), with the tardy, reluctant, ambiguous consent of the emperor of the East.’',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        dated: {
          words: 'A. D. 493',
          year: {
            year: 493,
            era: 'AD',
          },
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
          ref: 'SSP 150.1',
          by: 'S. N. Haskell',
          text: 'In the year 395, the Goths, with their renowned leader, Alaric, invaded the Eastern Roman Empire.',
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
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'The power here brought to view is distinguished from the Goths by the fact that its force was felt upon the sea instead of on the land.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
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
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 3.1',
          by: 'James White',
          text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself, “the scourge of God.”',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 24.1',
          by: 'James White',
          text: 'passed for realizing the project, which the terror of the Goths had first suggested, of transferring the court of Rome to the shores of',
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
          ref: 'PREX2 134.2',
          by: 'Josiah Litch',
          text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself “the scourge of God.”',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 155.1',
          by: 'Josiah Litch',
          text: 'passed for realizing the project, which the terror of the Goths had first suggested, of transferring the court of Rome to the shores of',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.15',
          by: 'James White',
          text: '1st Trumpet—(Revelation 8:7.)—The invasion of the Roman empire by the Northern Goths, under Alaric, a. d.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 161.1',
          by: 'Josiah Litch',
          text: 'and by his arms reduced Rome, rescued it from the Goths, and left the way open for the bishop to exercise his authority in',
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
          ref: 'SOT1 224.4',
          by: 'Alexander Keith',
          text: 'At the beginning of the 30th chapter of his history, Gibbon thus describes the first irruption of the Goths on the Roman empire :—',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 237.4',
          by: 'Alexander Keith',
          text: 'Rome itself was in the possession of savage and merciless Goths.',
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
          ref: 'SOT1 251.2',
          by: 'Alexander Keith',
          text: 'cording to the observation of a Gothic historian, bore the stamp of his national origin.',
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
          ref: 'SOT1 258.3',
          by: 'Alexander Keith',
          text: 'passed for realizing the project, which the terror of the Goths had first suggested, of transferring the court of Rome to the shores of',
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
          text: 'at an end ; and other powers than that of Goths, Huns, Vandals, and Lombards, had to rise in later ages for its destruction',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Goths were a Germanic people who moved from the Baltic to the Black Sea and from the 230s raided the Roman empire. In the fourth century they split into the Visigoths and the Ostrogoths. The Visigoths crossed the Danube in 376, beat the Romans at Adrianople and sacked Rome under Alaric in 410; the Ostrogoths ruled Italy under Theodoric. Both peoples were Arian Christians, converted by Ulfilas.',
    references: [
      {
        title: 'Goths',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Goths',
        read: '2026-12-21',
        note: 'Backs the context of Goths, c. 238 AD–711 AD.',
      },
      {
        title: 'Goth',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Goth',
        read: '2026-12-21',
        note: 'Backs the context of Goths, c. 238 AD–711 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'heruli',
    name: 'Heruli, with the Rugians and Scyrri',
    kind: 'power',
    when: {
      from: {
        year: 250,
        era: 'AD',
      },
      to: {
        year: 550,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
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
          ref: 'DAR 118.4',
          by: 'Uriah Smith',
          text: 'The three horns plucked up before it were the Heruli, the Ostrogoths, and the Vandals.',
        },
        prophecy: {
          verse: 'Daniel 7:8',
          symbol: 'The little horn and the three horns plucked up',
          links: ['little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 129.2',
          by: 'Uriah Smith',
          text: 'powers, or horns, plucked up before the papacy, were the Heruli, the Vandals, and the Ostrogoths; and this position rests upon the following statements',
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
          ref: 'DAR 254.2',
          by: 'Uriah Smith',
          text: 'The Heruli, Goths, and Vandals, who conquered Rome, embraced the Arian faith, and became enemies of the Catholic Church.',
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
          work: 'dar',
          ref: 'DAR 465.3',
          by: 'Uriah Smith',
          text: 'consummation), about this time, I say, Odoacer, chief of the Heruli, — a barbarian remnant of the host of Attila, left on the Alpine',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 94.2',
          by: 'S. N. Haskell',
          text: '95 three divisions which were plucked up were the Heruli in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 230.1',
          by: 'S. N. Haskell',
          text: 'The Vandals, who settled in Africa, were among the followers of Arius, and so also were the Heruli and Ostrogoths who settled in Italy.',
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
          ref: 'SSP 159.2',
          by: 'S. N. Haskell',
          text: 'by faith an Arian, and his kingdom, that of the Heruli, was the first of the horns, according to Daniel 7:8, to be plucked',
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
          work: 'ssp',
          ref: 'SSP 229.1',
          by: 'S. N. Haskell',
          text: 'The Heruli, the Vandals, and the Ostrogoths were of the Arian faith and opposed to the bishop of Rome.',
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
          ref: 'SOT1 254.2',
          by: 'Alexander Keith',
          text: 'of the bravest subjects of Attila—the Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria, (PIEDMONT,) and',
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
          ref: 'SOT1 260.4',
          by: 'Alexander Keith',
          text: 'province, and Edecon, a valiant chieftain of the tribe of Scyrri, returned at the same time from Constantinople to the royal camp.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Heruli were a Germanic people who appear in the third century raiding the Black Sea and Aegean, and who with the Rugians, Sciri and Turcilingi of the middle Danube served in large numbers as soldiers of the western empire after Attila's realm fell apart. In 476 these troops in Italy demanded a third of the land and, when refused, made Odoacer, himself of Scirian descent, their king, so that his realm is often called the kingdom of the Heruli. That rule ended when Theodoric's Ostrogoths overthrew Odoacer between 489 and 493. Heruli fought on as mercenaries for Justinian in the sixth century and then vanish from the record.",
    references: [
      {
        title: 'Heruli',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Heruli',
        read: '2026-12-21',
        note: 'Backs the context of Heruli, with the Rugians and Scyrri, c. 250 AD–550 AD.',
      },
      {
        title: 'Rugii',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Rugii',
        read: '2026-12-21',
        note: 'Backs the context of Heruli, with the Rugians and Scyrri, c. 250 AD–550 AD.',
      },
      {
        title: 'Sciri',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sciri',
        read: '2026-12-21',
        note: 'Backs the context of Heruli, with the Rugians and Scyrri, c. 250 AD–550 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'franks',
    name: 'Franks',
    kind: 'power',
    when: {
      from: {
        year: 260,
        era: 'AD',
      },
      to: {
        year: 843,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'time of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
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
          text: 'up to have been the Greeks, the Lombards, and the Franks; and Sir Isaac Newton supposes they were the Exarchate of Ravenna, the Lombards',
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
          ref: 'DAR 201.2',
          by: 'Uriah Smith',
          text: 'German Synod, in the time of Carolomannus, Duke of the Franks, which, in the preface, was said to be assembled ‘Anno ab incarnatione Dom.',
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
          ref: 'DAR 462.3',
          by: 'Uriah Smith',
          text: 'They traversed, both in their march and in their return, the territories of the Franks; and they massacred their hostages as well as their captives.',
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
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time, or a few years later, settled within the borders',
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
          ref: 'SSTR 8.1',
          by: 'James White',
          text: 'peace of Germany was secured by the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 22.3',
          by: 'James White',
          text: 'their march and in their return, the territories of the Franks; and they massacred their hostages as well as their captives.',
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
          ref: 'PREX2 139.1',
          by: 'Josiah Litch',
          text: 'peace of Germany was secured by the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 153.4',
          by: 'Josiah Litch',
          text: 'their march and in their return, the territories of the Franks; and they massacred their hostages as well as their captives.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 231.7',
          by: 'Alexander Keith',
          text: 'The victorious confederates, after having vanquished the Franks, pursued their march, and, on the last day of the year, in a season when the',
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
          ref: 'SOT1 252.3',
          by: 'Alexander Keith',
          text: 'their march and in their return, the territories of the Franks; and they massacred their hostages as well as their captives.',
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
          ref: 'SOT1 293.2',
          by: 'Alexander Keith',
          text: 'It is said in general terms, without an express appropriation of the words to Franks or Saracens, and in those days shall men seek death, &c.',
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
          ref: 'SOT1 313.3',
          by: 'Alexander Keith',
          text: '“ The prudence or fortune of the Franks had delayed their invasion till the decline of the Turkish empire.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Franks were a group of Germanic peoples on the lower Rhine who served and fought Rome and settled in northern Gaul in the fifth century. Clovis united them, defeated the last Roman ruler in Gaul in 486, and became a Catholic, not an Arian, about 496, winning the support of the Gallo-Roman bishops. His kingdom became France and Germany; under Charlemagne it ruled most of western Europe, and was divided among his grandsons in 843.',
    references: [
      {
        title: 'Franks',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Franks',
        read: '2026-12-21',
        note: 'Backs the context of Franks, c. 260 AD–843 AD.',
      },
      {
        title: 'Frank people',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Frank-people',
        read: '2026-12-21',
        note: 'Backs the context of Franks, c. 260 AD–843 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'tetrarchy',
    name: 'Diocletian and the tetrarchy',
    kind: 'reign',
    when: {
      from: {
        year: 284,
        era: 'AD',
      },
      to: {
        year: 305,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 224.1',
          by: 'S. N. Haskell',
          text: 'Consequently he associated with himself a man by the name of Maximian, giving him the title of Augustus.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'Diocletian, a soldier from Dalmatia, became emperor in 284 after half a century of civil war. In 286 he made his fellow officer Maximian a second Augustus to rule the West, and in 293 each took a junior emperor, a Caesar, Galerius in the East and Constantius Chlorus in the West, the arrangement called the tetrarchy. He reformed the army, provinces, taxes and coinage and ruled like an eastern monarch. In 305 he and Maximian abdicated, and the system soon broke down in civil war from which Constantine emerged.',
    references: [
      {
        title: 'Tetrarchy',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Tetrarchy',
        read: '2026-12-21',
        note: 'Backs the context of Diocletian and the tetrarchy, 284 AD–305 AD.',
      },
      {
        title: 'Diocletian',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Diocletian',
        read: '2026-12-21',
        note: 'Backs the context of Diocletian and the tetrarchy, 284 AD–305 AD.',
      },
      {
        title: 'Maximian',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Maximian',
        read: '2026-12-21',
        note: 'Backs the context of Diocletian and the tetrarchy, 284 AD–305 AD.',
      },
      {
        title: 'Diocletian',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Diocletian',
        read: '2026-12-21',
        note: 'Backs the context of Diocletian and the tetrarchy, 284 AD–305 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'diocletian-persecution',
    name: 'The persecution under Diocletian',
    kind: 'other',
    when: {
      from: {
        year: 303,
        era: 'AD',
      },
      to: {
        year: 313,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 352.3',
          by: 'Uriah Smith',
          text: 'And it is a noticeable fact that the last and most bloody of the ten persecutions continued just ten years, under Diocletian, from A. D. 302 to A. D. 312.',
        },
        prophecy: {
          verse: 'Revelation 2:8',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
        dated: {
          words: 'A. D. 302',
          year: {
            year: 302,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 224.1',
          by: 'S. N. Haskell',
          text: 'Some radical change was necessary to prevent complete disruption, and Diocletian, the reigning emperor, conceived the idea of partitioning the territory.',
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
          ref: 'SSP 51.2',
          by: 'S. N. Haskell',
          text: '52 the edict of persecution, by the emperor Diocletian, and his assistant, Galerius.',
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
          ref: 'SSP 53.2',
          by: 'S. N. Haskell',
          text: 'The ten years’ persecution, which took place during the reign of Diocletian, failed to accomplish the design of its instigator, and a wonderful reaction followed.',
        },
        prophecy: {
          verse: 'Revelation 2:11',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 274.4',
          by: 'Alexander Keith',
          text: 'Egypt itself, the only province which had been exempt since the time of Diocletian from foreign and domestic wars, was again subdued by the successors of Cyrus.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      "Diocletian, emperor from 284 to 305, restored order to the empire by dividing its rule among four emperors and reforming taxes and the army. In February 303, urged on by his colleague Galerius, he issued edicts to destroy churches and scriptures, to imprison clergy and to force all to sacrifice. The Great Persecution was fiercest in the East and lasted until Galerius's edict of toleration in 311 and the Edict of Milan in 313. Church tradition counted ten persecutions under the pagan emperors, this the last and worst.",
    references: [
      {
        title: 'Diocletianic Persecution',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Diocletianic_Persecution',
        read: '2026-12-21',
        note: 'Backs the context of The persecution under Diocletian, 303 AD–313 AD.',
      },
      {
        title: 'Diocletian',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Diocletian',
        read: '2026-12-21',
        note: 'Backs the context of The persecution under Diocletian, 303 AD–313 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Smith gives the persecution under Diocletian ten years, from A. D. 302 to A. D. 312.',
        reference:
          "Diocletian's first edict was issued in February 303, and the persecution ended with the edicts of toleration of 311 and 313.",
      },
    ],
  },
  {
    id: 'constantine',
    name: 'Constantine the Great',
    kind: 'reign',
    when: {
      from: {
        year: 306,
        era: 'AD',
      },
      to: {
        year: 337,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 127.3',
          by: 'Uriah Smith',
          text: 'a general council was called at Nicaea, by the emperor Constantine, A. D. 325, to consider and adjust it.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: 'A. D. 325',
          year: {
            year: 325,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 154.6',
          by: 'Uriah Smith',
          text: 'The seat of government was removed by Constantine in A. D. 330 to Constantinople.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'A. D. 330',
          year: {
            year: 330,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 249.1',
          by: 'Uriah Smith',
          text: 'And it hence becomes a noteworthy fact that the seat of empire was removed from Rome to Constantinople by Constantine the Great in that very year.',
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
          ref: 'DAR 252.4',
          by: 'Uriah Smith',
          text: 'On the death of Constantine, the Roman empire was divided into three parts, between his three sons, Constantius, Constantine II, and Constans.',
        },
        prophecy: {
          verse: 'Daniel 11:29',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 255.2',
          by: 'Uriah Smith',
          text: 'from paganism to Christianity, as on the conversion, so-called, of Constantine, but such an eradication of paganism from all the elements of the empire',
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
          ref: 'DAR 354.1',
          by: 'Uriah Smith',
          text: 'But we soon reach the days of Constantine, when the church presents a new phase, rendering a far different name and another message applicable to her history.',
        },
        prophecy: {
          verse: 'Revelation 2:8',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 354.5',
          by: 'Uriah Smith',
          text: 'by this church may be located from the days of Constantine, 355 or perhaps, rather, from his professed conversion to Christianity, A. D. 323',
        },
        prophecy: {
          verse: 'Revelation 2:12',
          symbol: 'The church of Pergamos',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 402.2',
          by: 'Uriah Smith',
          text: 'series of events reaching down perhaps to the time of Constantine, and the seven trumpets another series from that time farther on, cannot be',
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
          ref: 'DAR 404.2',
          by: 'Uriah Smith',
          text: 'its climax as we come down to the days of Constantine, the first so-called Christian emperor, whose conversion to Christianity is dated by Mosheim',
        },
        prophecy: {
          verse: 'Revelation 6:3',
          symbol: 'The second seal: the red horse',
          links: ['seven-seals'],
        },
        cites: 'Mosheim',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 405.2',
          by: 'Uriah Smith',
          text: 'The time that intervened between the reign of Constantine and the establishment of the papacy in A. D. 538 may be justly noted as',
        },
        prophecy: {
          verse: 'Revelation 6:5',
          symbol: 'The third seal: the black horse',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 457.5',
          by: 'Uriah Smith',
          text: 'The Roman empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,” etc., in allusion to',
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
          ref: 'DAR 480.4',
          by: 'Uriah Smith',
          text: 'died, but left no children to inherit his throne, and Constantine, his brother, succeeded to it. *Some historians have given this date as 1448',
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
          ref: 'DAR 483.2',
          by: 'Uriah Smith',
          text: 'Eleven hundred years and more had now elapsed since her foundation by Constantine.',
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
          ref: 'SDP 224.2',
          by: 'S. N. Haskell',
          text: 'Constantine was a Cæsar in the western division of the empire, and marching toward the East, he subdued, one by one, all rivals in the government.',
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
          text: 'The clothing of paganism in Christian garments was never more complete than in the days of Constantine.',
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
          ref: 'SDP 227.2',
          by: 'S. N. Haskell',
          text: 'Constantine selected the site of Constantinople with more than human wisdom.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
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
          work: 'sdp',
          ref: 'SDP 245.3',
          by: 'S. N. Haskell',
          text: 'From the founding of Constantinople by Constantine in 330, the power which held that city had maintained control of the Mediterranean, for Constantinople is',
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
          ref: 'SSP 50.1',
          by: 'S. N. Haskell',
          text: 'The foundation was laid during the two centuries preceding the reign of Constantine for those evils which were fully developed during the two centuries following.',
        },
        prophecy: {
          verse: 'Revelation 2:8',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 53.2',
          by: 'S. N. Haskell',
          text: 'Christianity for two or more centuries following the accession of Constantine the Great, to the Roman throne may be learned from the message delivered',
        },
        prophecy: {
          verse: 'Revelation 2:11',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 55.2',
          by: 'S. N. Haskell',
          text: 'the fourth and fifth centuries, and for “Balac” is read “Constantine,” or “the Roman Emperor,” the exact history of the church is portrayed.',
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
          ref: 'SSP 149.1',
          by: 'S. N. Haskell',
          text: 'In the days of Constantine the empire was divided, Rome being the western capital, and Constantinople the eastern.',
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
          ref: 'SSP 149.2',
          by: 'S. N. Haskell',
          text: 'As early as the days of Constantine, hordes of barbarians pressed upon the frontiers of the Roman territory.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'Constantine, his successor, could claim no territory beyond the limits of the city, and the throne was already held by virtue of the grace of Amurath, the Turkish ruler.',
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
          ref: 'SSP 229.1',
          by: 'S. N. Haskell',
          text: 'Constantine removed his capital from Rome to Constantinople.',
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
          ref: 'SSP 292.3',
          by: 'S. N. Haskell',
          text: 'Through the days of Constantine she made greater advances until she took her seat on the beast.',
        },
        prophecy: {
          verse: 'Revelation 17:5',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 2.1',
          by: 'James White',
          text: 'The empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,” etc., in allusion to the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 25.1',
          by: 'James White',
          text: 'But the imperial power had first been transferred to Constantinople, by Constantine; and it was afterwards divided between the east and the west.',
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
          ref: 'PREX2 133.1',
          by: 'Josiah Litch',
          text: 'The empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,“ etc, in allusion to the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 156.1',
          by: 'Josiah Litch',
          text: 'But the imperial power had first been transferred to Constantinople, by Constantine; and it was afterwards divided between the east and the west.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 121.2',
          by: 'William Miller',
          text: 'had stood more than ten centuries from its foundation by Constantine.',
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
          ref: 'PSC 147.2',
          by: 'Josiah Litch',
          text: 'time with greater or less rigor, until the days of Constantine, A. D. 312, During that period, it is probable that one third of',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        dated: {
          words: 'A. D. 312',
          year: {
            year: 312,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 148.1',
          by: 'Josiah Litch',
          text: 'This angel sounded as the Arian heresy made its appearance, in the reign of Constantine.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 154.2',
          by: 'Josiah Litch',
          text: '“John Paleologus emperor of Constantinople, was dead, and his brother, Constantine Dracozes,*The original publication had the spelling “Deacozes.” would not venture to ascend the',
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
          ref: 'APEC 115.1',
          by: 'Josiah Litch',
          text: 'children to succeed him in the throne; and his brother Constantine Dracozes*The original publication had the spelling “Deacozes.” was to succeed him.',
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
          ref: 'SOT1 232.3',
          by: 'Alexander Keith',
          text: 'In the year 407, the British army revolted ;—a name became the passport to empire, and Constantine, a private soldier, was seated on the throne.',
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
          ref: 'SOT1 259.4',
          by: 'Alexander Keith',
          text: 'But the imperial power had first been transferred to Constantinople, by Constantine ; and it was afterwards divided between the east and the west.',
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
          ref: 'SOT1 330.4',
          by: 'Alexander Keith',
          text: 'plant the crescent above the cross in the city of Constantine.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Constantine was proclaimed emperor by the army at York in 306 and won the West at the Milvian Bridge in 312, after a vision of the cross, by his own account. With Licinius he granted Christians freedom of worship in 313, made himself sole emperor in 324, called the Council of Nicaea in 325 and founded Constantinople as a new capital in 330. His law of 321 made the venerable day of the sun a day of rest for the courts and towns. He was baptized on his deathbed in 337.',
    references: [
      {
        title: 'Constantine the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constantine_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Constantine the Great, 306 AD–337 AD.',
      },
      {
        title: 'Constantine I Roman emperor',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Constantine-I-Roman-emperor',
        read: '2026-12-21',
        note: 'Backs the context of Constantine the Great, 306 AD–337 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'tripartite-division',
    name: 'The empire divided in three',
    kind: 'other',
    when: {
      from: {
        year: 311,
        era: 'AD',
      },
      to: {
        year: 340,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 154.4',
          by: 'Uriah Smith',
          text: 'The great red dragon (Revelation 12:4) is said to have cast down a third part of the stars of heaven to the ground.',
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
          ref: 'DAR 196.2',
          by: 'Uriah Smith',
          text: 'But more than this, the period of seventy weeks is divided into three grand divisions, and one of these is again divided, and the',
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
          ref: 'DAR 225.2',
          by: 'Uriah Smith',
          text: 'annexed Macedon and Thrace to Syria, thus became possessor of three parts out of four of Alexander’s dominion, and established a more powerful kingdom',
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
          ref: 'DAR 252.4',
          by: 'Uriah Smith',
          text: 'On the death of Constantine, the Roman empire was divided into three parts, between his three sons, Constantius, Constantine II, and Constans.',
        },
        prophecy: {
          verse: 'Daniel 11:29',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 455.1',
          by: 'Uriah Smith',
          text: 'blood, and they were cast upon the earth: and the third part of trees was burnt up, and all green grass was burnt up.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 457.4',
          by: 'Uriah Smith',
          text: 'And the second angel sounded, and as it were a great mountain burning with fire was cast into the sea: and the third part of the sea became blood; 9.',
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
          ref: 'DAR 460.2',
          by: 'Uriah Smith',
          text: 'as it were a lamp, and it fell upon the third part of the rivers, and upon the fountains of waters.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 463.1',
          by: 'Uriah Smith',
          text: 'And the fourth angel sounded, and the third part of the sun was smitten, and the third part of the moon, and the third',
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
          ref: 'DAR 478.3',
          by: 'Uriah Smith',
          text: 'same they were afterward to slay (see verse 15); “the third part of men,” or third of the Roman empire, — the Greek division',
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
          ref: 'DAR 480.1',
          by: 'Uriah Smith',
          text: 'And the four angels were loosed, which were prepared for an hour, and a day, and a month, and a year, for to slay the third part of men.',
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
          ref: 'DAR 483.2',
          by: 'Uriah Smith',
          text: 'artillery and firearms of Mahomet, that the killing of the third part of men, i. e., the capture of Constantinople, and by consequence the',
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
          ref: 'DAR 484.1',
          by: 'Uriah Smith',
          text: 'By these three was the third part of men killed, by the fire, and by the smoke, and by the brimstone, which issued out of their mouths.',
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
          ref: 'DAR 510.3',
          by: 'Uriah Smith',
          text: 'And his tail drew the third part of the stars of heaven, and did cast them to the earth; and the dragon stood before',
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
          ref: 'DAR 604.1',
          by: 'Uriah Smith',
          text: 'The great city, Babylon, is spoken of as composed of three divisions.',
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
          ref: 'DAR 652.7',
          by: 'Uriah Smith',
          text: 'And the great city was divided into three parts, and the cities of the nations fell: and great Babylon came in remembrance before God',
        },
        prophecy: {
          verse: 'Revelation 16:17',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 94.2',
          by: 'S. N. Haskell',
          text: '95 three divisions which were plucked up were the Heruli in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
        cites: 'Justin',
      },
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
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 78.3',
          by: 'S. N. Haskell',
          text: 'And the four angels were loosed, which were prepared for an hour, and a day, and a month, and a year, for to slay the third part of men.',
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
          ref: 'SSP 149.1',
          by: 'S. N. Haskell',
          text: 'At the death of Constantine, three divisions were made in order to seat each one of his three sons on a throne; this triple',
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
          ref: 'SSP 149.2',
          by: 'S. N. Haskell',
          text: 'blood, and they were cast upon the earth: and the third part of trees was burnt up, and all green grass was burnt up.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: '“The second angel sounded, and as it were a great mountain burning with fire was cast into the sea: and the third part of the sea became blood.”',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 154.1',
          by: 'S. N. Haskell',
          text: 'And the third part of the creatures which were in the sea, and had life, died; and the third part of the ships were destroyed.',
        },
        prophecy: {
          verse: 'Revelation 8:9',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 155.2',
          by: 'S. N. Haskell',
          text: 'as it were a lamp, and it fell upon the third part of the rivers, and upon the fountains of waters.',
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
          ref: 'SSP 157.2',
          by: 'S. N. Haskell',
          text: 'And the fourth angel sounded, and the third part of the sun was smitten, and the third part of the moon, and the third',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'And the four angels were loosed, which were prepared for an hour, and a day, and a month, and a year, for to slay the third part of men.',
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
          ref: 'SSP 176.2',
          by: 'S. N. Haskell',
          text: 'MarginBy these three was the third part of men killed, by the fire, and by the smoke, and by the brimstone, which issued out of their mouths.',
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
          ref: 'SSP 204.1',
          by: 'S. N. Haskell',
          text: 'the number of the subjects, or in other words, taking one-third part of His kingdom; when the judgment is ended, then is given to',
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
          ref: 'SSP 214.2',
          by: 'S. N. Haskell',
          text: 'removing of the kings, the “dragon,” through Rome, cast the third part of the stars of heaven to the earth.',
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
          text: 'And his tail drew the third part of the stars of heaven, and did cast them to the earth: and the dragon stood before',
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
          ref: 'SSP 286.3',
          by: 'S. N. Haskell',
          text: 'And the great city was divided into three parts, and the cities of the nations fell: and great Babylon came in remembrance before God',
        },
        prophecy: {
          verse: 'Revelation 16:18',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 2.1',
          by: 'James White',
          text: 'The empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,” etc., in allusion to the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 2.5',
          by: 'James White',
          text: 'blood, and they were cast upon the earth; and the third part of trees was burnt up, and all green grass was burnt up.”',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 11.2',
          by: 'James White',
          text: 'burning with fire was cast into the sea; and the third part of the sea became blood; and the third part of the creatures',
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
          ref: 'SSTR 23.3',
          by: 'James White',
          text: '“And the fourth angel sounded, and the third part of the sun was smitten, and the third part of the moon, and the third',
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
          ref: 'SSTR 40.2',
          by: 'James White',
          text: 'On the sounding of the first angel, the third part of the trees was burnt up, and all green grass was burnt up.',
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
          ref: 'SSTR 47.3',
          by: 'James White',
          text: 'Undoubtedly, the same they were afterwards to slay; [see verse 15.] “The third part of men,” or third of the Roman empire—the Greek division of it.',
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
          ref: 'SSTR 54.1',
          by: 'James White',
          text: 'Verse 18: “By these three was the third part of men killed, by the fire, and by the smoke, and by the brimstone, which issued out of their mouths.”',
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
          ref: 'PREX2 133.1',
          by: 'Josiah Litch',
          text: 'The empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,“ etc, in allusion to the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 133.5',
          by: 'Josiah Litch',
          text: 'blood, and they were cast upon the earth; and the third part of trees was burnt up, and all green grass was burnt up.”',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 142.3',
          by: 'Josiah Litch',
          text: 'burning with fire was cast into the sea; and the third part of the sea Became blood; and the third part of the 143',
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
          ref: 'PREX2 154.3',
          by: 'Josiah Litch',
          text: 'Verse 12: “And the fourth angel sounded, and the third part of the sun was smitten, and the third part of the moon, and',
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
          ref: 'PREX2 171.3',
          by: 'Josiah Litch',
          text: 'On the sounding of the first angel, the third part of the trees was burnt up, and all green grass was burnt up.',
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
          ref: 'PREX2 178.5',
          by: 'Josiah Litch',
          text: 'Undoubtedly, the same they were afterwards to slay; [see verse 15.] “The third part of men,” or third of the Roman empire-the Greek division of it.',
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
          ref: 'PREX2 185.1',
          by: 'Josiah Litch',
          text: 'Verse 18: “By these three was the third part of men killed, by the fire, and by the smoke, and by the brimstone, which issued out of their mouths.”',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 120.2',
          by: 'William Miller',
          text: 'now to take Constantinople, and to overrun and subdue one third part of Europe, which was the fact about the middle of the fifteenth',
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
          ref: 'PSC 146.3',
          by: 'Josiah Litch',
          text: 'The third part of trees was burnt up, and all green grass was burnt up.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 147.2',
          by: 'Josiah Litch',
          text: '“The second angel sounded; and as it were a great mountain burning with fire was cast into the sea; and the third part of the sea became blood.”',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 148.1',
          by: 'Josiah Litch',
          text: 'This star fell on a third part of the rivers and fountains of waters.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 149.1',
          by: 'Josiah Litch',
          text: '“The fourth angel sounded, and a third part of the sun, moon and stars, were darkened; so that the day and night shone not for a third part of them.”',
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
          ref: 'PSC 155.1',
          by: 'Josiah Litch',
          text: 'And the four angels were loosed which were prepared for an hour, a day, and a month, and a year, for to slay the third part of men.',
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
          text: '“And the four angels were loosed, which were prepared for an hour, and a day, and a month, and a year, to slay the third part of men.”',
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
          ref: 'SOT1 224.3',
          by: 'Alexander Keith',
          text: 'blood, and they were cast upon the earth: and the third part of trees was burnt up, and all green grass was burnt up.',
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
          ref: 'SOT1 241.3',
          by: 'Alexander Keith',
          text: 'no longer a part of the Roman empire ; the third part of the sea became blood, and the third part of the creatures',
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
          ref: 'SOT1 246.4',
          by: 'Alexander Keith',
          text: 'on the sounding of the first trumpet, nor yet the third part of the sea, as expressive of the second, by which the African',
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
          ref: 'SOT1 257.4',
          by: 'Alexander Keith',
          text: 'And the fourth angel sounded, and the third part of the sun was smitten, and the third part of the moon, and the third',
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
          ref: 'SOT1 288.3',
          by: 'Alexander Keith',
          text: 'On the sounding of the first angel, the third part of the trees was burnt up, and all green grass was burnt up, chap. viii. ver. 7.',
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
          text: 'And the four angels were loosed, which were prepared for an hour, and a day, and a month, and a year, for to slay the third part of men.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'After the abdication of Diocletian the empire was shared among several rulers; by 311 Constantine held the West, Licinius the Balkans and Maximin Daia the East. Constantine became sole ruler in 324, and at his death in 337 the empire was divided among his three sons. Commentators who read "the third part" of the trumpets as the Roman world built on these threefold divisions.',
    references: [
      {
        title: 'Licinius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Licinius',
        read: '2026-12-21',
        note: 'Backs the context of The empire divided in three, 311 AD–340 AD.',
      },
      {
        title: 'Maximinus II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Maximinus_II',
        read: '2026-12-21',
        note: 'Backs the context of The empire divided in three, 311 AD–340 AD.',
      },
      {
        title: 'Tetrarchy',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Tetrarchy',
        read: '2026-12-21',
        note: 'Backs the context of The empire divided in three, 311 AD–340 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'ulfilas',
    name: 'Ulfilas',
    kind: 'person',
    when: {
      from: {
        year: 311,
        era: 'AD',
      },
      to: {
        year: 383,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 130.2',
          by: 'Uriah Smith',
          text: 'Our first Teutonic version of the Scriptures was by an Arian missionary, Ulfilas.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
    ],
    context:
      'Ulfilas was a bishop of Gothic and Cappadocian descent consecrated about 341 to preach among the Goths north of the Danube. He invented an alphabet for Gothic and translated the Bible into it, the oldest book in a Germanic language. He taught the Arian view of Christ, and through him the Goths and their neighbours became Arian Christians.',
    references: [
      {
        title: 'Wulfila',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Wulfila',
        read: '2026-12-21',
        note: 'Backs the context of Ulfilas, c. 311 AD–383 AD.',
      },
      {
        title: 'Ulfilas',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Ulfilas',
        read: '2026-12-21',
        note: 'Backs the context of Ulfilas, c. 311 AD–383 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'constantine-conversion',
    name: "Constantine's conversion",
    kind: 'other',
    when: {
      from: {
        year: 312,
        era: 'AD',
        date: '10-28',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 348.1',
          by: 'Uriah Smith',
          text: 'How many who professed Christianity during that period thus came short and were rejected, we know not; doubtless many.',
        },
        prophecy: {
          verse: 'Revelation 2:1',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 224.2',
          by: 'S. N. Haskell',
          text: 'It was about the year 312, when, confronted by bitter foes, whose strength he recognized, this rising light assumed a policy never before followed.',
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
          ref: 'SSP 57.1',
          by: 'S. N. Haskell',
          text: 'The church between 312 and 538 a. d. joined hands with the civil power.',
        },
        prophecy: {
          verse: 'Revelation 2',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 147.2',
          by: 'Josiah Litch',
          text: 'or less rigor, until the days of Constantine, A. D. 312, During that period, it is probable that one third of the Christians who',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        dated: {
          words: 'A. D. 312',
          year: {
            year: 312,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 269.3',
          by: 'Alexander Keith',
          text: 'And the hypocritical profession of the faith by many, was one of the first results of the conversion of Constantine.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Before his battle with his rival Maxentius at the Milvian Bridge outside Rome on 28 October 312, Constantine is said to have seen a cross of light or a dream bidding him conquer by the sign of Christ. He won, and from then on favored the Christian church, granting freedom of worship in 313, gifts to the bishops and laws on its behalf. He kept the pagan title of chief priest and was baptized only on his deathbed in 337; his turning made Christianity the religion of the empire's rulers.",
    references: [
      {
        title: 'Battle of the Milvian Bridge',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_the_Milvian_Bridge',
        read: '2026-12-21',
        note: "Backs the context of Constantine's conversion, 312 AD.",
      },
      {
        title: 'Religious policies of Constantine the Great',
        source:
          'Wikipedia, https://en.wikipedia.org/wiki/Religious_policies_of_Constantine_the_Great',
        read: '2026-12-21',
        note: "Backs the context of Constantine's conversion, 312 AD.",
      },
    ],
    differs: [],
    landmark: 'constantine-converted',
  },
  {
    id: 'edict-of-milan',
    name: 'The edict of Milan',
    kind: 'decree',
    when: {
      from: {
        year: 313,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 227.1',
          by: 'S. N. Haskell',
          text: 'In 312 the edict of Milan granted universal toleration; in 321 the first law for the worship of Sunday was published; in 325 was',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: '321',
          year: {
            year: 321,
            era: 'AD',
          },
        },
      },
    ],
    context:
      "In 313 Constantine and Licinius, meeting at Milan, agreed to grant Christians and all others freedom to follow the religion each chose, and to return confiscated church property. The agreement, known as the edict of Milan, ended the persecution of the church throughout the empire. It followed Constantine's victory at the Milvian Bridge in October 312.",
    references: [
      {
        title: 'Edict of Milan',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Edict_of_Milan',
        read: '2026-12-21',
        note: 'Backs the context of The edict of Milan, 313 AD.',
      },
      {
        title: 'Edict of Milan',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Edict-of-Milan',
        read: '2026-12-21',
        note: 'Backs the context of The edict of Milan, 313 AD.',
      },
    ],
    differs: [
      {
        pioneer: 'Haskell dates the edict of Milan 312 (SDP 227.1).',
        reference:
          'The agreement of Constantine and Licinius at Milan is dated 313; the Milvian Bridge battle was in October 312.',
      },
    ],
  },
  {
    id: 'arianism',
    name: 'Arius and Arianism',
    kind: 'other',
    when: {
      from: {
        year: 318,
        era: 'AD',
      },
      to: {
        year: 589,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 127.3',
          by: 'Uriah Smith',
          text: 'Arius, parish priest of the ancient and influential church of Alexandria, sprung his doctrine upon the world, occasioning so fierce a controversy in the',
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
          ref: 'DAR 254.2',
          by: 'Uriah Smith',
          text: 'The Heruli, Goths, and Vandals, who conquered Rome, embraced the Arian faith, and became enemies of the Catholic Church.',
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
          work: 'dar',
          ref: 'DAR 258.4',
          by: 'Uriah Smith',
          text: 'The bloody contest which placed him in the chair was decided by the interposition of an Arian king.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 94.2',
          by: 'S. N. Haskell',
          text: 'and the reason for their overthrow was their adherence to Arianism in opposition to the orthodox Catholic faith.',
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
          ref: 'SDP 229.1',
          by: 'S. N. Haskell',
          text: 'Athanasius, the leader of one faction, was archdeacon, and afterward bishop of Alexandria, and his opponent, Arius, was presbyter in the same city.',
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
          text: '“The Arians, conscious that their reign had expired, resigned the temple to the Catholics, who rescued their saint from profane hands, performed the holy',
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
          ref: 'SDP 232.2',
          by: 'S. N. Haskell',
          text: '“The Arians deplored the ruin of their church triumphant above a century in Africa; and they were justly provoked by the laws of the',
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
          work: 'ssp',
          ref: 'SSP 159.2',
          by: 'S. N. Haskell',
          text: 'Odoacer was by faith an Arian, and his kingdom, that of the Heruli, was the first of the horns, according to Daniel 7:8, to',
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
          ref: 'SSP 229.1',
          by: 'S. N. Haskell',
          text: 'The Heruli, the Vandals, and the Ostrogoths were of the Arian faith and opposed to the bishop of Rome.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 148.1',
          by: 'Josiah Litch',
          text: 'This angel sounded as the Arian heresy made its appearance, in the reign of Constantine.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 161.1',
          by: 'Josiah Litch',
          text: 'The great object of Justinian, in clothing the bishop of Rome with supreme authority in the church, was, if possible, to put an end to the Arian heresy.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
        cites: 'Justin',
      },
    ],
    context:
      "Arius, a priest of Alexandria, taught from about 318 that the Son of God was created by the Father and not of the same eternal being. The Council of Nicaea condemned him in 325, but his teaching was favored by several emperors and spread to the Goths through the missionary Ulfilas. The Goths, Vandals, Burgundians and Lombards who took the western provinces were Arians, divided by faith from their Catholic subjects. The Catholic Franks' victories and conversions such as the Visigoths' in 589 ended Arianism as a power.",
    references: [
      {
        title: 'Arianism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Arianism',
        read: '2026-12-21',
        note: 'Backs the context of Arius and Arianism, c. 318 AD–589 AD.',
      },
      {
        title: 'Arius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Arius',
        read: '2026-12-21',
        note: 'Backs the context of Arius and Arianism, c. 318 AD–589 AD.',
      },
      {
        title: 'Arianism',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Arianism',
        read: '2026-12-21',
        note: 'Backs the context of Arius and Arianism, c. 318 AD–589 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'sunday-law-321',
    name: "Constantine's Sunday law",
    kind: 'decree',
    when: {
      from: {
        year: 321,
        era: 'AD',
        date: '03-07',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 227.1',
          by: 'S. N. Haskell',
          text: 'In 312 the edict of Milan granted universal toleration; in 321 the first law for the worship of Sunday was published; in 325 was',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: '321',
          year: {
            year: 321,
            era: 'AD',
          },
        },
      },
    ],
    context:
      "On 7 March 321 Constantine ordered that on the venerable day of the sun judges and city people and all crafts should rest, though country people might freely work their fields. The law does not name Christ, and Constantine still honored the sun god, but it made the first day of the week the empire's day of rest. Later laws of Christian emperors and church councils, such as Laodicea about 364, added to the obligation.",
    references: [
      {
        title: 'Constantine the Great and Christianity',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constantine_the_Great_and_Christianity',
        read: '2026-12-21',
        note: "Backs the context of Constantine's Sunday law, 321 AD.",
      },
      {
        title: 'Sunday',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sunday',
        read: '2026-12-21',
        note: "Backs the context of Constantine's Sunday law, 321 AD.",
      },
      {
        title: 'Sunday day of week',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Sunday-day-of-week',
        read: '2026-12-21',
        note: "Backs the context of Constantine's Sunday law, 321 AD.",
      },
    ],
    differs: [],
    landmark: 'sunday-law-321',
  },
  {
    id: 'council-nicaea',
    name: 'Council of Nicaea',
    kind: 'council',
    when: {
      from: {
        year: 325,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 127.3',
          by: 'Uriah Smith',
          text: 'the Christian church that a general council was called at Nicaea, by the emperor Constantine, A. D. 325, to consider and adjust it.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: 'A. D. 325',
          year: {
            year: 325,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 404.3',
          by: 'Uriah Smith',
          text: 'He legislated for the church, called the Council of Nicaea, and was most prominent in that Council.',
        },
        prophecy: {
          verse: 'Revelation 6:3',
          symbol: 'The second seal: the red horse',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 721.3',
          by: 'Uriah Smith',
          text: 'And Cyprian, whose writings antedate any extant Greek manuscript (Ante-Nicene Library, Vol. XIII, p. 122), quotes the text as reading, “Blessed are they that do his commandments.”',
        },
        prophecy: {
          verse: 'Revelation 22:13',
          symbol: 'The river and tree of life',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 226.1',
          by: 'S. N. Haskell',
          text: 'same year of his reign in which he convened the Council of Nice, was polluted by the execution, or rather murder, of his eldest',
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
          ref: 'SOT1 324.2',
          by: 'Alexander Keith',
          text: 'year, occasioned an error, which was first rectified by the council of Nice, A D. 325; and afterwards in the sixteenth century, as is',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The first general council of the church met at Nicaea in Asia Minor in 325, called by the emperor Constantine to settle the dispute raised by Arius. About three hundred bishops attended; they condemned Arius and adopted a creed declaring the Son of one substance with the Father, and fixed a common reckoning for Easter. Arius and the bishops who would not sign were banished to Illyria, though the struggle over his teaching went on for the rest of the century.',
    references: [
      {
        title: 'First Council of Nicaea',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/First_Council_of_Nicaea',
        read: '2026-12-21',
        note: 'Backs the context of Council of Nicaea, 325 AD.',
      },
      {
        title: 'Council of Nicaea Christianity 325',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/event/Council-of-Nicaea-Christianity-325',
        read: '2026-12-21',
        note: 'Backs the context of Council of Nicaea, 325 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'constantinople',
    name: 'Constantinople',
    kind: 'place',
    when: {
      from: {
        year: 330,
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
          ref: 'DAR 132.2',
          by: 'Uriah Smith',
          text: 'I will therefore have you to repair forthwith to Constantinople, and there to remonstrate, both in my name and your own, against the violent',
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
          ref: 'DAR 154.6',
          by: 'Uriah Smith',
          text: 'The seat of government was removed by Constantine in A. D. 330 to Constantinople.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'A. D. 330',
          year: {
            year: 330,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 249.1',
          by: 'Uriah Smith',
          text: 'And it hence becomes a noteworthy fact that the seat of empire was removed from Rome to Constantinople by Constantine the Great in that very year.',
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
          ref: 'DAR 252.4',
          by: 'Uriah Smith',
          text: 'The removal of the seat of empire to Constantinople was the signal for the downfall of the empire.',
        },
        prophecy: {
          verse: 'Daniel 11:29',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 253.3',
          by: 'Uriah Smith',
          text: 'In verse 29, the transfer of empire to Constantinople we understand to be mentioned.',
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
          ref: 'DAR 254.4',
          by: 'Uriah Smith',
          text: 'removal of the seat of empire from 255 Rome to Constantinople, which contributed its measure of influence to the downfall of Rome.',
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
          ref: 'DAR 275.2',
          by: 'Uriah Smith',
          text: 'jealousy against France, artfully fostered by the English embassadors at Constantinople, and exasperated that Egypt, so long a semi-dependency of the Ottoman empire, should',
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
          ref: 'DAR 285.2',
          by: 'Uriah Smith',
          text: '“To take every possible means of gaining Constantinople and the Indies (for he who rules there will be the true sovereign of the world)',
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
          ref: 'DAR 355.3',
          by: 'Uriah Smith',
          text: 'and at that time many of them suffered martyrdom in Constantinople and Rome, where the bishops and popes began to exercise the power which',
        },
        prophecy: {
          verse: 'Revelation 2:12',
          symbol: 'The church of Pergamos',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 457.5',
          by: 'Uriah Smith',
          text: 'Constantius possessed the East, and fixed his residence at Constantinople, the metropolis of the empire.',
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
          ref: 'DAR 463.4',
          by: 'Uriah Smith',
          text: 'seat of universal empire shall be transferred from Rome to Constantinople; and they basely renounce the right of choosing their master, the only vestige',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Litch',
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
          ref: 'DAR 476.2',
          by: 'Uriah Smith',
          text: 'constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire; and yet they were not',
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
          work: 'dar',
          ref: 'DAR 479.5',
          by: 'Uriah Smith',
          text: 'They seized upon and held several of the Greek provinces, but still Greek independence was maintained in Constantinople.',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Litch',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 481.1',
          by: 'Uriah Smith',
          text: 'This period amounts to three hundred ninety-one years and fifteen days, during which Ottoman supremacy was to exist in Constantinople.',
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
          text: 'Some suppose 200,000 twice told is meant, and, following some historians, they find that number of Turkish warriors in the siege of Constantinople.',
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
          ref: 'DAR 483.1',
          by: 'Uriah Smith',
          text: 'Respecting the use of firearms by the Turks in their campaign against Constantinople, Elliott (Horae Apocalypticae, Vol. I, pp. 482-484) thus speaks: —',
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
          ref: 'DAR 595.2',
          by: 'Uriah Smith',
          text: 'English and American publications on this doctrine have been sent to Holland, Germany, India, Ireland, Constantinople, Rome, and to nearly every missionary station on the globe.',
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
          ref: 'DAR 654.2',
          by: 'Uriah Smith',
          text: 'our countryman, the late Commodore Porter, in his Letters from Constantinople and its Environs, Vol. I, p. 44.',
        },
        prophecy: {
          verse: 'Revelation 16:17',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 94.2',
          by: 'S. N. Haskell',
          text: '538 A. D. Justinian, the emperor, whose seat was at Constantinople, working through the general Belisarius, was the power which overthrew the three kingdoms',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 95.3',
          by: 'S. N. Haskell',
          text: 'A church was organized, and for years this church of Rome ranked with the churches of Jerusalem, Constantinople, and others.',
        },
        prophecy: {
          verse: 'Daniel 7:20',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 225.3',
          by: 'S. N. Haskell',
          text: 'neglect of their master who resided in the new capital, Constantinople.',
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
          ref: 'SDP 227.2',
          by: 'S. N. Haskell',
          text: 'Constantine selected the site of Constantinople with more than human wisdom.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 230.1',
          by: 'S. N. Haskell',
          text: 'itself, the northern kingdom, which now had its seat at Constantinople, was the Catholic faith, as proclaimed at Nice.',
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
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The seat of the pagan Roman government was removed to Constantinople, MarginEzra 7:11-26.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 245.3',
          by: 'S. N. Haskell',
          text: 'From the founding of Constantinople by Constantine in 330, the power which held that city had maintained control of the Mediterranean, for Constantinople is',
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
          work: 'sdp',
          ref: 'SDP 247.3',
          by: 'S. N. Haskell',
          text: 'The time will come when he will remove from Constantinople, and take up his abode in Palestine; that is, plant his tabernacle between the Mediterranean and Red Seas.',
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
          text: 'struggle between the north and the south, and pointed to Constantinople as the seat of contention in the last days.',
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
          ref: 'SSP 53.2',
          by: 'S. N. Haskell',
          text: 'Constantinople, Jerusalem, Ephesus and Alexandria,-all contended for supremacy, but Rome, the seat of the dragon, was finally the acknowledged head of the Christian church.',
        },
        prophecy: {
          verse: 'Revelation 2:11',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 149.1',
          by: 'S. N. Haskell',
          text: 'In the days of Constantine the empire was divided, Rome being the western capital, and Constantinople the eastern.',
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
          ref: 'SSP 161.2',
          by: 'S. N. Haskell',
          text: 'eastern third of the world, and which finally centered about Constantinople, the capital of the Eastern Empire, show, with equal clearness, the wonderful foresight',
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
          text: 'Constantinople had numerous emperors, but the Greek government grew weaker, and the time of its destruction was stealthily approaching.',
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
          text: 'the Greek emperor, and the princess left her home in Constantinople to live in the harem of the Turk.',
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
          ref: 'SSP 176.2',
          by: 'S. N. Haskell',
          text: 'There are four great waymarks in the world’s history connected with Constantinople.',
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
          ref: 'SSP 229.1',
          by: 'S. N. Haskell',
          text: 'Constantine removed his capital from Rome to Constantinople.',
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
          ref: 'SSP 304.3',
          by: 'S. N. Haskell',
          text: 'Constantinople was for some time a rival of the rising queen; she, too, was seated upon seven hills; but finally, the rise of Mohammedanism',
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
          ref: 'SSTR 3.3',
          by: 'James White',
          text: 'from the woody shores of Dalmatia, to the walls of Constantinople.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon, Vol. 5, p',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 13.2',
          by: 'James White',
          text: 'The fleet that sailed from Constantinople to Carthage, consisted of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded one hundred thousand men.',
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
          ref: 'SSTR 24.1',
          by: 'James White',
          text: 'to the shores of Africa, and transforming Carthage into another Constantinople.',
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
          work: 'sstr',
          ref: 'SSTR 42.3',
          by: 'James White',
          text: 'constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were not',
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
          ref: 'SSTR 48.2',
          by: 'James White',
          text: 'nothing; they “must go to the heads of religion at Constantinople,” that is, the Sultan.',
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
          ref: 'SSTR 51.3',
          by: 'James White',
          text: 'This period amounts to three hundred and ninety-one years and fifteen days; during which Ottoman supremacy was to exist in Constantinople.',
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
          text: 'Some suppose 200.000 twice told is meant, and then following some historians, find that number of Turkish warriors in the siege of Constantinople.',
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
          text: 'the arrow and the spear that the Turkish warriors encompassed Constantinople; and the breastplates of the horsemen, in reference to the more destructive implements',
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
          text: 'or stone of sufficient size to batter the walls of Constantinople?”',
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
          ref: 'PREX2 134.4',
          by: 'Josiah Litch',
          text: 'from the woody shores of Dalmatia, to the walls of Constantinople.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon, vol. V',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 144.2',
          by: 'Josiah Litch',
          text: 'The fleet that sailed from Constantinople to Carthage, consisted of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded one hundred thousand men.',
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
          ref: 'PREX2 155.1',
          by: 'Josiah Litch',
          text: 'to the shores of Africa, and transforming Carthage into another Constantinople.',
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
          work: 'prex2',
          ref: 'PREX2 173.3',
          by: 'Josiah Litch',
          text: 'constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were not',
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
          ref: 'PREX2 179.4',
          by: 'Josiah Litch',
          text: 'they “must 180 go to the heads of religion at Constantinople,” that is the Sultan.',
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
          ref: 'PREX2 183.1',
          by: 'Josiah Litch',
          text: 'This period amounts to three hundred and ninety-one years and fifteen days; during which Ottoman supremacy was to exist in Constantinople.',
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
          text: 'Some suppose 200,000 twice told is meant, and then following some historians, find that number of Turkish warriors in the siege of Constantinople.',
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
          text: 'the arrow and the spear that the Turkish warriors encompassed Constantinople; and the breastplates of the horsemen, in reference to the more destructive implements',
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
          text: 'or stone of sufficient size to batter the walls of Constantinople?”',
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
          text: 'the east, by the aid of the eastern emperor at Constantinople.',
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
          text: 'in vain 121 attempted to subdue the Eastern Empire at Constantinople, and made but little progress in conquering Europe, now to take Constantinople, and',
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
          ref: 'PSC 154.2',
          by: 'Josiah Litch',
          text: '“John Paleologus emperor of Constantinople, was dead, and his brother, Constantine Dracozes,*The original publication had the spelling “Deacozes.” would not venture to ascend the',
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
          text: 'The Turks very soon after this addressed themselves to the work of reducing Constantinople.',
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
          work: 'apec',
          ref: 'APEC 116.4',
          by: 'Josiah Litch',
          text: 'Hence, we may expect that when the second period closes, with it will close the reign of the Ottomans 117 in Constantinople.',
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
          ref: 'HST August 1,  1840, page 70.2',
          by: 'Josiah Litch',
          text: 'time to be directed especially towards the affairs of the east—Constantinople, and the surrounding nations.',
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
          ref: 'HST August 1,  1840, page 70.10',
          by: 'Josiah Litch',
          text: 'the empire, before that brother dared ascend the throne of Constantinople and reign, he sent his embassadors to Anereth, the Turkish sultan, and requested',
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
          ref: 'SOT1 225.2',
          by: 'Alexander Keith',
          text: 'from the woody shores of Dalmatia, to the walls of Constantinople.—The Goths were directed by the bold and artful genius of Alaric.—In the midst',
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
          ref: 'SOT1 242.3',
          by: 'Alexander Keith',
          text: 'After Genseric had secured the empire of the Mediterranean, the emperors of Rome and of Constantinople strove in vain to dispossess him of his power.',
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
          ref: 'SOT1 246.2',
          by: 'Alexander Keith',
          text: 'enterprise had been concerted between the courts of Ravenna and Constantinople, for the recovery of that valuable province, and the ports of Sicily were',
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
          ref: 'SOT1 258.3',
          by: 'Alexander Keith',
          text: 'to the shores of Africa, and transforming Carthage into another Constantinople.',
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
          ref: 'SOT1 302.4',
          by: 'Alexander Keith',
          text: '“ The rise and progress of the Ottomans (says Gibbon), the present sovereigns of Constantinople, are connected with the most important scenes of modern history.',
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
      'Constantinople was founded by Constantine on the site of Byzantium on the Bosporus and dedicated in 330 as the new capital of the Roman empire. For over a thousand years it was the capital of the eastern Roman, or Byzantine, empire and the largest and richest Christian city, defended by its land and sea walls. The Crusaders sacked it in 1204, and the Ottoman Turks took it in 1453 and made it their capital, Istanbul, which it remained until 1923.',
    references: [
      {
        title: 'Constantinople',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constantinople',
        read: '2026-12-21',
        note: 'Backs the context of Constantinople, 330 AD–1453 AD.',
      },
      {
        title: 'Istanbul',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Istanbul',
        read: '2026-12-21',
        note: 'Backs the context of Constantinople, 330 AD–1453 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'rouran',
    name: 'The Avars of the steppe (Geougen)',
    kind: 'power',
    when: {
      from: {
        year: 330,
        era: 'AD',
      },
      to: {
        year: 555,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 7.1',
          by: 'James White',
          text: '“About four years after the victorious Toulan had assumed the title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched',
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
          ref: 'PREX2 138.2',
          by: 'Josiah Litch',
          text: '“About four years after the victorious Toulan had assumed the title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched',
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
          work: 'keith-signs',
          ref: 'SOT1 230.3',
          by: 'Alexander Keith',
          text: 'About four years after the victorious Toulan had assumed the title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      "The Rouran, whom Gibbon calls the Geougen, were a nomad confederation that ruled the Mongolian steppe from the late fourth century. Their leader Shelun, Gibbon's Toulun, took the title of khagan about 402, the first known use of the title. Their power drove other peoples westward, and when the Turks overthrew them in 552-555, some fled west and may have been the Avars who reached Europe.",
    references: [
      {
        title: 'Rouran Khaganate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Rouran_Khaganate',
        read: '2026-12-21',
        note: 'Backs the context of The Avars of the steppe (Geougen), c. 330 AD–555 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'seat-of-empire-330',
    name: 'The seat of empire moved to Constantinople',
    kind: 'founding',
    when: {
      from: {
        year: 330,
        era: 'AD',
        date: '05-11',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 127.1',
          by: 'Uriah Smith',
          text: 'It was the seat of empire, the capital of the nations.',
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
          ref: 'DAR 249.1',
          by: 'Uriah Smith',
          text: 'And it hence becomes a noteworthy fact that the seat of empire was removed from Rome to Constantinople by Constantine the Great in that very year.',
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
          ref: 'DAR 252.4',
          by: 'Uriah Smith',
          text: 'The removal of the seat of empire to Constantinople was the signal for the downfall of the empire.',
        },
        prophecy: {
          verse: 'Daniel 11:29',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 254.4',
          by: 'Uriah Smith',
          text: 'pagan and all other opposing religions, it would signify the removal of the seat of empire from 255 Rome to Constantinople, which contributed its',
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
          ref: 'DAR 481.2',
          by: 'Uriah Smith',
          text: 'But although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The seat of the pagan Roman government was removed to Constantinople, MarginEzra 7:11-26.',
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
          ref: 'SSTR 1.2',
          by: 'James White',
          text: 'The first decisive step in the downfall of Rome, was the removal of the seat of empire from the west to the east.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 28.2',
          by: 'James White',
          text: 'the emperor of which, after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee',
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
          ref: 'SSTR 51.4',
          by: 'James White',
          text: 'But, although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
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
          ref: 'PREX2 132.2',
          by: 'Josiah Litch',
          text: 'The first decisive step, as has been already remarked, in the downfall of Rome, was the removal of the seat of empire from the west to the east.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 160.1',
          by: 'Josiah Litch',
          text: 'the emperor of which, after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee',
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
          ref: 'PREX2 183.2',
          by: 'Josiah Litch',
          text: 'But, although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 233.3',
          by: 'Alexander Keith',
          text: 'For after the seat of empire was transferred to Ravenna, and the existence of the imperial throne was no longer compromised, even by the',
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
          ref: 'SOT1 268.3',
          by: 'Alexander Keith',
          text: 'the emperor of which, after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'On 11 May 330 Constantine dedicated his new city on the Bosporus as the capital of the empire, moving the court and building a senate house there. Rome kept its senate and the bishop of Rome his see, but the emperors no longer lived there. Writers on prophecy took the move as the step that left the city of Rome to the bishops, and the empire divided into East and West after 395.',
    references: [
      {
        title: 'Constantinople',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constantinople',
        read: '2026-12-21',
        note: 'Backs the context of The seat of empire moved to Constantinople, 330 AD.',
      },
      {
        title: 'Constantine the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constantine_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of The seat of empire moved to Constantinople, 330 AD.',
      },
    ],
    differs: [],
    landmark: 'constantinople-330',
  },
  {
    id: 'festival-customs',
    name: 'Christmas, Easter and Halloween customs',
    kind: 'other',
    when: {
      from: {
        year: 336,
        era: 'AD',
      },
      to: {
        year: 1858,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 55.1',
          by: 'S. N. Haskell',
          text: 'Nations and peoples to-day, unconscious of their origin, are perpetuating Babylonian religious customs when they celebrate Christmas with feasting, lighted candles, holly, and mistletoe.',
        },
        prophecy: {
          verse: 'Daniel 4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
    ],
    context:
      "The church at Rome was keeping 25 December as the birth of Christ by 336, a date that fell near the Roman winter feasts of the Saturnalia and of the Unconquered Sun. Holly, mistletoe, candles and feasting came into Christmas from Roman and northern European winter customs, Easter eggs from spring customs of northern Europe, and Halloween's games from the Celtic feast of Samhain joined to All Hallows' Eve. The Scottish minister Alexander Hislop's The Two Babylons of 1858 argued that such customs came down from the religion of ancient Babylon, a claim widely repeated by Protestant writers though historians do not accept its chain of descent.",
    references: [
      {
        title: 'Christmas',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Christmas',
        read: '2026-12-21',
        note: 'Backs the context of Christmas, Easter and Halloween customs, 336 AD–1858 AD.',
      },
      {
        title: 'Saturnalia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Saturnalia',
        read: '2026-12-21',
        note: 'Backs the context of Christmas, Easter and Halloween customs, 336 AD–1858 AD.',
      },
      {
        title: 'The Two Babylons',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/The_Two_Babylons',
        read: '2026-12-21',
        note: 'Backs the context of Christmas, Easter and Halloween customs, 336 AD–1858 AD.',
      },
      {
        title: 'Halloween',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Halloween',
        read: '2026-12-21',
        note: 'Backs the context of Christmas, Easter and Halloween customs, 336 AD–1858 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'constantius-ii',
    name: 'Constantius II and Constans',
    kind: 'reign',
    when: {
      from: {
        year: 337,
        era: 'AD',
      },
      to: {
        year: 361,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 252.4',
          by: 'Uriah Smith',
          text: 'On the death of Constantine, the Roman empire was divided into three parts, between his three sons, Constantius, Constantine II, and Constans.',
        },
        prophecy: {
          verse: 'Daniel 11:29',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 457.5',
          by: 'Uriah Smith',
          text: 'This division of the Roman kingdom 458 was made at the death of Constantine, between his three sons, Constantius, Constantine II, and Constans.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
    ],
    context:
      "On Constantine's death in 337 his three sons divided the empire. Constantine II was killed fighting his brother Constans in 340, and Constans was overthrown by the usurper Magnentius in 350, leaving Constantius II sole emperor from 353 to 361. Constantius favoured the Arian party, exiling Athanasius and pressing councils to adopt creeds that avoided the Nicene term. He died marching against his cousin Julian.",
    references: [
      {
        title: 'Constantius II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constantius_II',
        read: '2026-12-21',
        note: 'Backs the context of Constantius II and Constans, 337 AD–361 AD.',
      },
      {
        title: 'Constans',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constans',
        read: '2026-12-21',
        note: 'Backs the context of Constantius II and Constans, 337 AD–361 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'barbarian-kingdoms',
    name: 'The ten kingdoms of western Rome',
    kind: 'power',
    when: {
      from: {
        year: 351,
        era: 'AD',
      },
      to: {
        year: 483,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.5',
          by: 'Uriah Smith',
          text: 'Rome, before its division into ten kingdoms, lost that iron tenacity which it possessed to a superlative degree during the first centuries of its career.',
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
          ref: 'DAR 66.2',
          by: 'Uriah Smith',
          text: 'But the ten kingdoms did not become one.',
        },
        prophecy: {
          verse: 'Daniel 2:43',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 69.2',
          by: 'Uriah Smith',
          text: 'this side of the division of the Roman empire into ten kingdoms; which division was accomplished, as already noticed, between 351 and 483.',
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
          ref: 'DAR 118.2',
          by: 'Uriah Smith',
          text: 'As already noticed in chapter 2, Rome was divided into ten kingdoms, enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the',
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
          ref: 'DAR 125.2',
          by: 'Uriah Smith',
          text: 'The rise of the ten horns, or the division of Rome into ten kingdoms, between the years A. D. 351 and 483, has already been noticed.',
        },
        prophecy: {
          verse: 'Daniel 7:21',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: 'A. D. 351',
          year: {
            year: 351,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 126.3',
          by: 'Uriah Smith',
          text: 'Perhaps enough has already been said respecting the fourth beast (Rome) and the ten horns, or ten kingdoms, which arose therefrom.',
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
          ref: 'DAR 454.3',
          by: 'Uriah Smith',
          text: 'the breaking up of the old Roman empire into its ten divisions, of which, in the first four trumpets, we have a description.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 504.2',
          by: 'Uriah Smith',
          text: 'strength unto the [papal] beast;” or is one of the ten kingdoms that arose out of the Western empire of Rome, as indicated by',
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
          ref: 'DAR 533.2',
          by: 'Uriah Smith',
          text: 'Rome, with the ten kingdoms into which it was divided, as represented by the ten toes of the image, the ten horns of the',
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
          ref: 'DAR 660.2',
          by: 'Uriah Smith',
          text: 'The Ten Horns. — On this subject, see remarks on Daniel 7:8, where they are shown to represent the ten kingdoms 661 that arose out of the Roman empire.',
        },
        prophecy: {
          verse: 'Revelation 17:12',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 737.4',
          by: 'Uriah Smith',
          text: 'The ten kingdoms which arose out of the old Roman empire, are symbolized by the ten horns on the fourth beast of Daniel 7.',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 94.1',
          by: 'S. N. Haskell',
          text: 'Judgment came to Rome when these barbarians overran the empire with fire and sword, and the kingdom was divided into ten parts.',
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
          text: 'the vision of Daniel 7, the Roman kingdom would be divided into ten parts, represented by the ten horns of the fourth beast, and',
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
          ref: 'SDP 235.1',
          by: 'S. N. Haskell',
          text: 'It is the period during which the little horn, that plucked up three of the ten divisions of the Roman empire, should bear sway.',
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
          ref: 'SSP 159.2',
          by: 'S. N. Haskell',
          text: 'Rome was now broken into fragments, and the ten divisions presented to the prophet Daniel were each given power.',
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
          ref: 'SSP 228.1',
          by: 'S. N. Haskell',
          text: 'The pagan Roman Empire was broken into ten divisions as described in the MarginRuth 4:2.',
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
          ref: 'SSP 296.2',
          by: 'S. N. Haskell',
          text: 'These are the ten divisions of the Roman Empire, prophesied of in the eighth chapter of Revelation, and symbolized by the mixture of iron',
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
          ref: 'PSC 168.2',
          by: 'Josiah Litch',
          text: 'A tenth part of the city, (one of the ten kingdoms into which the empire was originally divided France,) fell, in the same hour in which the witnesses were slain.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
    ],
    context:
      'Between the late fourth and the late fifth century the western Roman empire was overrun by Germanic and other peoples who set up their own kingdoms on its soil. Writers on prophecy from the 1700s on listed ten such kingdoms to match the ten horns and toes, the lists varying; Smith follows a list of Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons and Lombards, placing the division between 351 and 483. Historians date the main settlements from the Gothic crossing of the Danube in 376 to the end of the western emperors in 476. From these kingdoms grew the nations of western Europe.',
    references: [
      {
        title: 'Migration Period',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Migration_Period',
        read: '2026-12-21',
        note: 'Backs the context of The ten kingdoms of western Rome, 351 AD–483 AD.',
      },
      {
        title: 'Migration Period',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Migration-Period',
        read: '2026-12-21',
        note: 'Backs the context of The ten kingdoms of western Rome, 351 AD–483 AD.',
      },
    ],
    differs: [],
    landmark: 'ten-kingdoms-483',
  },
  {
    id: 'stilicho',
    name: 'Stilicho',
    kind: 'person',
    when: {
      from: {
        year: 359,
        era: 'AD',
      },
      to: {
        year: 408,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 6.1',
          by: 'James White',
          text: '“When Stilicho seemed to abandon his sovereign in the unguarded palace of Milan, he had probably calculated the term of his absence, the distance',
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
          text: '“When Stilicho seemed to abandon his sovereign in the unguarded palace of Milan, he had probably calculated the term of his absence, the distance',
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
          ref: 'SOT1 225.4',
          by: 'Alexander Keith',
          text: 'When resisted and attacked by Stilicho, the general of the Romans, Alaric concluded a treaty with the eastern emperor, and',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      "Flavius Stilicho, a general of Vandal descent, governed the western empire for the boy emperor Honorius after 395. He fought Alaric to a standstill at Pollentia in 402 and Verona in 403, and destroyed Radagaisus's horde at Faesulae in 406. Suspected of plotting with Alaric, he was executed at Honorius's order in 408, leaving Italy without a defender.",
    references: [
      {
        title: 'Stilicho',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Stilicho',
        read: '2026-12-21',
        note: 'Backs the context of Stilicho, c. 359 AD–408 AD.',
      },
      {
        title: 'Flavius Stilicho',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Flavius-Stilicho',
        read: '2026-12-21',
        note: 'Backs the context of Stilicho, c. 359 AD–408 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'julian',
    name: 'Julian the Apostate',
    kind: 'reign',
    when: {
      from: {
        year: 361,
        era: 'AD',
      },
      to: {
        year: 363,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 127.1',
          by: 'Uriah Smith',
          text: '“All the inhabitants of the earth belong to her,” said Julian; and Claudian declared her to be “the fountain of laws.”',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 226.3',
          by: 'Alexander Keith',
          text: 'country of Panonia, as far as the foot of the Julian Alps ; his passage of those mountains, which were strongly guarded by troops',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      'Julian, nephew of Constantine, was raised a Christian but turned to the old gods. Proclaimed emperor by his troops in Gaul in 360, he became sole ruler in 361 and tried to restore pagan worship, removing Christian privileges and even planning to rebuild the Jewish temple at Jerusalem. He was killed on campaign against Persia in 363, and the attempt to revive paganism died with him.',
    references: [
      {
        title: 'Julian (emperor)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Julian_(emperor)',
        read: '2026-12-21',
        note: 'Backs the context of Julian the Apostate, 361 AD–363 AD.',
      },
      {
        title: 'Julian Roman emperor',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Julian-Roman-emperor',
        read: '2026-12-21',
        note: 'Backs the context of Julian the Apostate, 361 AD–363 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'alaric',
    name: 'Alaric',
    kind: 'person',
    when: {
      from: {
        year: 370,
        era: 'AD',
      },
      to: {
        year: 410,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 130.2',
          by: 'Uriah Smith',
          text: 'The first conqueror of Rome, Alaric, and the first conqueror of Africa, Genseric, were Arians.',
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
          ref: 'DAR 455.5',
          by: 'Uriah Smith',
          text: 'The first sore and heavy judgment which fell on Western Rome in its downward course, was the war with the Goths under Alaric, who opened the way for later inroads.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 458.1',
          by: 'Uriah Smith',
          text: 'first trumpet refers to the ravages of the Goths under Alaric, in this we naturally look for the next succeeding act of invasion which',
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
          ref: 'DAR 466.1',
          by: 'Uriah Smith',
          text: 'but prematurely pronounced on the first taking of Rome by Alaric, — might be considered as at length accomplished: ‘Clarissimum terrarum lumen extinctum est,’',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 150.1',
          by: 'S. N. Haskell',
          text: 'In the year 395, the Goths, with their renowned leader, Alaric, invaded the Eastern Roman Empire.',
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
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 3.1',
          by: 'James White',
          text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself, “the scourge of God.”',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 15.1',
          by: 'James White',
          text: 'by Gibbon, and associated in equal rank with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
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
          ref: 'PREX2 134.2',
          by: 'Josiah Litch',
          text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself “the scourge of God.”',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 146.2',
          by: 'Josiah Litch',
          text: 'by Gibbon, and associated in equal rank with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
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
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.15',
          by: 'James White',
          text: '1st Trumpet—(Revelation 8:7.)—The invasion of the Roman empire by the Northern Goths, under Alaric, a. d.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 225.2',
          by: 'Alexander Keith',
          text: 'Goths were directed by the bold and artful genius of Alaric.—In the midst of a divided court, and a discontented people, the emperor Arcadius',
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
          ref: 'SOT1 237.4',
          by: 'Alexander Keith',
          text: 'Alaric died, A. D. 410,—the very year of the sack of Rome.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: 'A. D. 410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 335.5',
          by: 'Alexander Keith',
          text: 'Alaric, as recorded by Gibbon, solemnly assevered, that he felt a secret and preternatural impulse, which directed, and even compelled, his march to the gates of Rome.',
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
      'Alaric was the leader, and from 395 the king, of the Visigoths. After the death of Theodosius he ravaged Greece in 395-396 and twice invaded Italy, in 401-403 and from 408, held back for a time by the general Stilicho. When the emperor Honorius, safe in Ravenna, would not grant his demands, he besieged Rome three times and on 24 August 410 his Goths entered and sacked it for three days. He died later that year in southern Italy and was buried, legend says, under the bed of the river Busento.',
    references: [
      {
        title: 'Alaric I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Alaric_I',
        read: '2026-12-21',
        note: 'Backs the context of Alaric, c. 370 AD–410 AD.',
      },
      {
        title: 'Alaric',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Alaric',
        read: '2026-12-21',
        note: 'Backs the context of Alaric, c. 370 AD–410 AD.',
      },
    ],
    differs: [],
    landmark: 'alaric-410',
  },
  {
    id: 'huns',
    name: 'Huns',
    kind: 'power',
    when: {
      from: {
        year: 370,
        era: 'AD',
      },
      to: {
        year: 469,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'respect to the time of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'Rome was divided into ten kingdoms, enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the',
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
          ref: 'DAR 135.4',
          by: 'Uriah Smith',
          text: 'that he put the Allemanni in place 136 of the Huns, and the Bavarians in place of the Lombards, a variation which can be',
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
          ref: 'DAR 257.1',
          by: 'Uriah Smith',
          text: 'by the success of Vitalian, who, with an army of Huns and Bulgarians, for the most part idolaters, declared himself the champion of the',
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
          ref: 'DAR 461.3',
          by: 'Uriah Smith',
          text: 'he carried on at the head of his hordes of Huns.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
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
          ref: 'DAR 737.4',
          by: 'Uriah Smith',
          text: 'Some name the Huns as one of these divisions, others put the Alemanni in place of the Huns.',
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 155.2',
          by: 'S. N. Haskell',
          text: 'hundred years previous to the final downfall of Rome, the Huns, one of the wildest of the Scythian tribes, had pressed upon the empire',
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
          ref: 'SSP 156.1',
          by: 'S. N. Haskell',
          text: '157 by the Visigoths, and the Huns retreated to northern Italy.',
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
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time, or a few years',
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
          ref: 'SSTR 7.1',
          by: 'James White',
          text: 'Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in their new seats, added their active',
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
          ref: 'SSTR 16.1',
          by: 'James White',
          text: 'world, prevented their designs, by exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the',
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
          ref: 'SSTR 24.1',
          by: 'James White',
          text: 'after the waters were made bitter, and when hordes of Huns mingled with other savages in the northern regions of Italy.',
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
          ref: 'PREX2 138.2',
          by: 'Josiah Litch',
          text: 'Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in their new seats, added their active',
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
          ref: 'PREX2 147.2',
          by: 'Josiah Litch',
          text: 'world, prevented their designs, by exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the',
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
          ref: 'PREX2 155.1',
          by: 'Josiah Litch',
          text: 'after the waters were made bitter, and when hordes of Huns mingled with other savages in the northern regions of Italy.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.16',
          by: 'James White',
          text: '2d Trumpet—The invasion of the mighty and numerous hordes of the Huns, under Attila, a. d.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 228.3',
          by: 'Alexander Keith',
          text: 'recalled; and a numerous body of the cavalry of the Alani was persuaded to engage in the service of the emperor, who anxiously expected',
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
          ref: 'SOT1 246.2',
          by: 'Alexander Keith',
          text: 'world, prevented their designs, by exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the',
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
          ref: 'SOT1 258.3',
          by: 'Alexander Keith',
          text: 'after the waters were made bitter, and when hordes of Huns mingled with other savages in the northern regions of Italy.',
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
          text: 'an end ; and other powers than that of Goths, Huns, Vandals, and Lombards, had to rise in later ages for its destruction, till',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Huns were nomadic horsemen from the steppes of Central Asia who appeared north of the Black Sea about 370, crushing the Alans and Ostrogoths and driving the Visigoths into the Roman empire. Under Attila in the 440s they ruled a great empire from the Rhine to the steppe, plundering the Balkans, Gaul and Italy. After Attila's death in 453 their subject peoples rose against his sons and the Hunnic empire broke up within a few years.",
    references: [
      {
        title: 'Huns',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Huns',
        read: '2026-12-21',
        note: 'Backs the context of Huns, c. 370 AD–469 AD.',
      },
      {
        title: 'Hun people',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Hun-people',
        read: '2026-12-21',
        note: 'Backs the context of Huns, c. 370 AD–469 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'ostrogoths',
    name: 'Ostrogoths',
    kind: 'power',
    when: {
      from: {
        year: 370,
        era: 'AD',
      },
      to: {
        year: 553,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'to the time of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'divided into ten kingdoms, enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the',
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
          ref: 'DAR 118.4',
          by: 'Uriah Smith',
          text: 'The three horns plucked up before it were the Heruli, the Ostrogoths, and the Vandals.',
        },
        prophecy: {
          verse: 'Daniel 7:8',
          symbol: 'The little horn and the three horns plucked up',
          links: ['little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 129.2',
          by: 'Uriah Smith',
          text: 'before the papacy, were the Heruli, the Vandals, and the Ostrogoths; and this position rests upon the following statements of historians.',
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
          ref: 'DAR 261.2',
          by: 'Uriah Smith',
          text: 'into effect; for Rome and Italy were held by the Ostrogoths, who were Arians in faith, and strongly opposed to the religion of Justinian',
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
          work: 'sdp',
          ref: 'SDP 94.2',
          by: 'S. N. Haskell',
          text: 'the Heruli in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian, the emperor, whose seat was at Constantinople, working',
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
          ref: 'SDP 230.1',
          by: 'S. N. Haskell',
          text: 'The Vandals, who settled in Africa, were among the followers of Arius, and so also were the Heruli and Ostrogoths who settled in Italy.',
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
          work: 'ssp',
          ref: 'SSP 229.1',
          by: 'S. N. Haskell',
          text: 'The Heruli, the Vandals, and the Ostrogoths were of the Arian faith and opposed to the bishop of Rome.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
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
          ref: 'SOT1 254.2',
          by: 'Alexander Keith',
          text: 'Many thousands of the bravest subjects of Attila—the Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria',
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
          ref: 'SOT1 261.2',
          by: 'Alexander Keith',
          text: 'of Attila into the Scythian desert, or to obey the Ostrogoths, who had usurped the dominion of Pannonia.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Ostrogoths, the eastern Goths, lived north of the Black Sea until the Huns subdued them about 370. After Attila's empire fell they settled in the Balkans, and in 488 their king Theodoric, sent by the eastern emperor Zeno, invaded Italy and overthrew Odoacer. Theodoric's Arian kingdom of Italy flourished, but under Justinian the general Belisarius took Rome in 536, beat off their siege of it in 538, and by 553 the Ostrogothic kingdom was destroyed.",
    references: [
      {
        title: 'Ostrogoths',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ostrogoths',
        read: '2026-12-21',
        note: 'Backs the context of Ostrogoths, c. 370 AD–553 AD.',
      },
      {
        title: 'Ostrogoth',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Ostrogoth',
        read: '2026-12-21',
        note: 'Backs the context of Ostrogoths, c. 370 AD–553 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'collyridians',
    name: 'Worship of Mary in the East',
    kind: 'other',
    when: {
      from: {
        year: 375,
        era: 'AD',
      },
      to: {
        year: 700,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 285.3',
          by: 'Alexander Keith',
          text: 'saints, and angels, the objects of popular veneration; and the Collyridian heretics, who flourished in the fruitful soil of Arabia, invested the virgin Mary',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Epiphanius of Salamis, writing about 375, describes the Collyridians, a group of women in Arabia who offered cakes to the Virgin Mary as a goddess, which he condemned. The Council of Ephesus in 431 named Mary Theotokos, bearer of God, and devotion to her grew in the eastern and western churches over the following centuries. Gibbon and Protestant writers pointed to this growth as part of the state of religion in the East when Islam arose.',
    references: [
      {
        title: 'Collyridianism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Collyridianism',
        read: '2026-12-21',
        note: 'Backs the context of Worship of Mary in the East, 375 AD–700 AD.',
      },
      {
        title: 'Council of Ephesus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Council_of_Ephesus',
        read: '2026-12-21',
        note: 'Backs the context of Worship of Mary in the East, 375 AD–700 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'visigoths',
    name: 'Visigoths',
    kind: 'power',
    when: {
      from: {
        year: 376,
        era: 'AD',
      },
      to: {
        year: 711,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'the time of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'ten kingdoms, enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and',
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
          ref: 'DAR 255.3',
          by: 'Uriah Smith',
          text: 'Between that time and A. D. 508, by alliances, capitulations, and conquests, the Arborici, the Roman garrisons in the West, Brittany, the Burgundians, and the Visigoths, were brought into subjection.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 156.1',
          by: 'S. N. Haskell',
          text: '157 by the Visigoths, and the Huns retreated to northern Italy.',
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
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'namely, the Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by',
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
          ref: 'SSTR 5.2',
          by: 'James White',
          text: 'custom, on a shield, and solemnly proclaimed king of the Visigoths.',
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
          work: 'sstr',
          ref: 'SSTR 18.2',
          by: 'James White',
          text: 'An alliance was formed between the Romans and Visigoths.',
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
          ref: 'PREX2 149.2',
          by: 'Josiah Litch',
          text: 'An alliance was formed between the Romans and Visigoths.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 226.2',
          by: 'Alexander Keith',
          text: 'custom, on a shield, and solemnly proclaimed king of the Visigoths.',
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
          ref: 'SOT1 248.2',
          by: 'Alexander Keith',
          text: 'after a long and laborious march, fixed his camp under the walls of Orleans.—An alliance was formed between the Romans and Visigoths.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Visigoths, the western Goths, crossed the Danube into the Roman empire fleeing the Huns in 376 and destroyed a Roman army at Adrianople in 378. Under Alaric they sacked Rome in 410, and then settled in southern Gaul with their capital at Toulouse. Driven out of Gaul by the Franks in 507, they ruled Spain from Toledo, became Catholic in 589, and fell to the Muslim invasion of 711.',
    references: [
      {
        title: 'Visigoths',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Visigoths',
        read: '2026-12-21',
        note: 'Backs the context of Visigoths, c. 376 AD–711 AD.',
      },
      {
        title: 'Visigoth',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Visigoth',
        read: '2026-12-21',
        note: 'Backs the context of Visigoths, c. 376 AD–711 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'theodosius-i',
    name: 'Theodosius I and the division of the empire',
    kind: 'reign',
    when: {
      from: {
        year: 379,
        era: 'AD',
      },
      to: {
        year: 395,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.2',
          by: 'Uriah Smith',
          text: 'division into ten kingdoms, was divided into two parts, the Western and Eastern empires, corresponding to the two legs of the image; and as',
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
          ref: 'DAR 455.5',
          by: 'Uriah Smith',
          text: 'After the death of Theodosius, the Roman emperor, in January, 395, before the end of the winter, the Goths under Alaric were in arms against the empire.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 150.1',
          by: 'S. N. Haskell',
          text: 'injury, the haughty barbarian sent the ensigns of royalty to Honorius, the real emperor, who was trembling MarginThe lords of the heathen have broken',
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
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'While Honorius, who had experienced the invasion of the Goths, was still nominally the emperor of Rome, the Vandals were making their presence felt in Spain.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 155.2',
          by: 'S. N. Haskell',
          text: 'Theodosius, the emperor of the East, bought peace by paying an annual tribute of three hundred and fifty pounds of gold, and bestowing the',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 3.1',
          by: 'James White',
          text: 'After the death of Theodosius, the Roman emperor, in January, 395, before the end of the winter, the Goths, under Alaric, were in arms against the empire.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 16.1',
          by: 'James White',
          text: 'were already filled with the military and naval forces of Theodosius.',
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
          ref: 'PREX2 134.2',
          by: 'Josiah Litch',
          text: 'After the death of Theodosius, the Roman emperor, in January, 395, before the end of the winter, the Goths, under Alaric, were in arms against the empire.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 147.2',
          by: 'Josiah Litch',
          text: 'were already filled with the military and naval forces of Theodosius.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 224.5',
          by: 'Alexander Keith',
          text: 'Rome could be ignorant of their obligations to the great Theodosius, they were too soon convinced, how painfully the spirit and abilities of their',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 238.3',
          by: 'Alexander Keith',
          text: 'distressful circumstances, had supported, with active difficulty, the cause of Honorius, was tempted, in the year of his consulship, to assume the character of',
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
          ref: 'SOT1 246.2',
          by: 'Alexander Keith',
          text: 'were already filled with the military and naval forces of Theodosius.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Theodosius I, emperor from 379, settled the Goths within the empire after Adrianople and made Nicene Christianity the state religion, banning pagan sacrifice in 391-392. He was the last emperor to rule both halves of the empire. At his death in Milan in January 395 it was divided between his young sons, Arcadius in the East at Constantinople and Honorius in the West, and was never again united.',
    references: [
      {
        title: 'Theodosius I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Theodosius_I',
        read: '2026-12-21',
        note: 'Backs the context of Theodosius I and the division of the empire, 379 AD–395 AD.',
      },
      {
        title: 'Theodosius I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Theodosius-I',
        read: '2026-12-21',
        note: 'Backs the context of Theodosius I and the division of the empire, 379 AD–395 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'vulgate',
    name: 'The Vulgate',
    kind: 'other',
    when: {
      from: {
        year: 382,
        era: 'AD',
      },
      to: {
        year: 405,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 119.4',
          by: 'Uriah Smith',
          text: 'Dr. Clarke says that the word “might be translated erected; so the Vulgate, positi sunt [were placed], and so all the versions.”',
        },
        prophecy: {
          verse: 'Daniel 7:9',
          symbol: 'The judgment and the Son of man',
          links: [],
        },
        cites: 'Clarke',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 192.2',
          by: 'Uriah Smith',
          text: 'The idea of cutting off is preserved in the Vulgate, where the phrase is “abbreviatae sunt,” are shortened.',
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
          ref: 'DAR 215.1',
          by: 'Uriah Smith',
          text: 'By the River Hiddekel the Syriac understands the Euphrates; the Vulgate, Greek, and Arabic, the Tigris; hence Wintle concludes that the prophet had this',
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
          ref: 'DAR 341.3',
          by: 'Uriah Smith',
          text: 'thirty-one others; some editions; the Syriac, Coptic, AEthiopic, Armenian, Slavonic, Vulgate, Arethas, Andreas, and Primasius.',
        },
        prophecy: {
          verse: 'Revelation 1:11',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
    ],
    context:
      'The Vulgate is the Latin translation of the Bible made chiefly by Jerome, who began revising the Gospels at the request of Pope Damasus in 382 and then translated most of the Old Testament from Hebrew. It slowly replaced the older Latin versions and became the standard Bible of the western church in the Middle Ages. The Council of Trent declared it authentic in 1546.',
    references: [
      {
        title: 'Vulgate',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vulgate',
        read: '2026-12-21',
        note: 'Backs the context of The Vulgate, c. 382 AD–405 AD.',
      },
      {
        title: 'Vulgate',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Vulgate',
        read: '2026-12-21',
        note: 'Backs the context of The Vulgate, c. 382 AD–405 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'count-boniface',
    name: 'Count Boniface',
    kind: 'person',
    when: {
      from: {
        year: 390,
        era: 'AD',
      },
      to: {
        year: 432,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'They were at first invited into Africa by Count Boniface, one of the Roman generals.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 239.2',
          by: 'Alexander Keith',
          text: 'the Vandals to accept the invitation which they received from Count Boniface; and the death of Gonderic served only to forward and animate the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Boniface, Roman count of Africa, was a leading general of the western empire under the regent Galla Placidia. Tradition, followed by Procopius and Gibbon, says that, deceived by his rival Aetius into thinking himself condemned, he invited the Vandals into Africa in 429, though modern historians doubt the story. He fought Genseric unsuccessfully, returned to Italy, and died in 432 of a wound from a battle with Aetius.',
    references: [
      {
        title: 'Bonifacius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Bonifacius',
        read: '2026-12-21',
        note: 'Backs the context of Count Boniface, c. 390 AD–432 AD.',
      },
      {
        title: 'Saint Boniface',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Saint-Boniface',
        read: '2026-12-21',
        note: 'Backs the context of Count Boniface, c. 390 AD–432 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Haskell, following Gibbon, writes that the Vandals were first invited into Africa by Count Boniface (SSP 151.1).',
        reference:
          'Modern historians doubt that Boniface invited the Vandals; the story comes from Procopius, written a century later.',
      },
    ],
  },
  {
    id: 'byzantine-empire',
    name: 'The Greek, or eastern Roman, empire',
    kind: 'power',
    when: {
      from: {
        year: 395,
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
          ref: 'DAR 463.4',
          by: 'Uriah Smith',
          text: 'had lately been restored, after a short rebellion, to the Byzantine throne.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Litch',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 472.2',
          by: 'Uriah Smith',
          text: 'sword, till they had spread their darkness over all the Eastern empire.',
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
          ref: 'DAR 479.2',
          by: 'Uriah Smith',
          text: 'But when did Othman make his first assault on the Greek empire? — According to Gibbon, Decline and Fall, etc., “Othman first entered the',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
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
          ref: 'DAR 481.6',
          by: 'Uriah Smith',
          text: 'Some think 200,000,000 to mean all the Turkish warriors during the three hundred and ninety-one years and fifteen days of their triumph over the Greeks.',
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
          text: 'of gunpowder by the Turks in their warfare against the Eastern empire.',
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
          work: 'ssp',
          ref: 'SSP 161.2',
          by: 'S. N. Haskell',
          text: 'and which finally centered about Constantinople, the capital of the Eastern Empire, show, with equal clearness, the wonderful foresight and wisdom of the Saviour.',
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
          text: 'Othman of Nicomedia, which was the eastern frontier of the Greek Empire, Gibbon continues: “The annals of the twenty-seven years of his reign would',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 191.1',
          by: 'S. N. Haskell',
          text: 'events which occurred in connection with the downfall of the Greek Empire and the setting up of the Ottoman power, clearly portraying the four',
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
          ref: 'SSTR 2.1',
          by: 'James White',
          text: 'western divisions fell, and under the fifth and sixth the eastern empire was crushed; but under the seventh trumpet great Babylon entire will sink',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 15.2',
          by: 'James White',
          text: 'Attila invaded the eastern empire in the year 441.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        dated: {
          words: '441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 25.1',
          by: 'James White',
          text: 'And the Eastern empire was not yet doomed to destruction.',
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
          ref: 'SSTR 31.1',
          by: 'James White',
          text: 'apostate Christendom, and finally led to the subversion of the eastern empire.”',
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
          work: 'sstr',
          ref: 'SSTR 49.2',
          by: 'James White',
          text: 'But when did Othman make his first assault on the Greek empire?',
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
          ref: 'SSTR 52.3',
          by: 'James White',
          text: 'Some think 200,000,000 to mean all the Turkish warriors during the 391 years, fifteen days of their triumph over the Greeks.',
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
          ref: 'SSTR 57.1',
          by: 'James White',
          text: 'The specified time for the continuance of Turkish or Mahometan supremacy over the Greeks, was an hour, day, month, and year.',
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
          ref: 'PREX2 133.1',
          by: 'Josiah Litch',
          text: 'western divisions fell, and under the fifth and sixth the eastern empire was crushed; but under the seventh trumpet great Babylon entire will sink',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 146.3',
          by: 'Josiah Litch',
          text: 'Attila invaded the eastern empire in the year 441.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        dated: {
          words: '441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 156.1',
          by: 'Josiah Litch',
          text: 'And the Eastern empire was not yet doomed to destruction.',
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
          ref: 'PREX2 162.1',
          by: 'Josiah Litch',
          text: 'apostate Christendom, and finally led to the subversion of the eastern empire.”',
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
          work: 'prex2',
          ref: 'PREX2 165.1',
          by: 'Josiah Litch',
          text: '“‘The Greeks and modern Persians minutely described how Chosroes was insulted, and famished, and tortured by the command of an inhuman son, who so',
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
          ref: 'PREX2 180.4',
          by: 'Josiah Litch',
          text: 'But when did Othman make his first assault on the Greek empire?',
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
          ref: 'PREX2 183.5',
          by: 'Josiah Litch',
          text: 'Some think 200,000,000 to mean all the Turkish warriors during the 391 years, fifteen days of their triumph over the Greeks.',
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
          ref: 'PREX2 188.2',
          by: 'Josiah Litch',
          text: 'The specified time for the continuance of Turkish or Mahometan supremacy over the Greeks, was an hour, day, month, and year.',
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
          work: 'mwv2',
          ref: 'MWV2 118.2',
          by: 'William Miller',
          text: 'rather see the Turkish turban on the throne of the Eastern Empire, than the Pope’s tiara.”',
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
          text: 'composed, which had in vain 121 attempted to subdue the Eastern Empire at Constantinople, and made but little progress in conquering Europe, now to',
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
          text: 'During that length of time, the eastern empire of Rome was harassed beyond measure by the Ottoman power, but was not subjected entirely to it.',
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
          text: 'When the sixth trumpet sounded, God seems to have overawed the Greek emperor, and all power of independence seems, as in a moment, to have fled.',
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
          ref: 'APEC 114.4',
          by: 'Josiah Litch',
          text: '“And on the 27th day of July, 1299, Othman first invaded the territory of Nicomedia,” to commence his attack on the Greek empire.',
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
          ref: 'APEC 116.2',
          by: 'Josiah Litch',
          text: 'They had hitherto been confined to the work of tormenting the Greeks, without politically putting them to death.',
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
          ref: 'HST August 1,  1840, page 70.5',
          by: 'Josiah Litch',
          text: 'I think it is very generally agreed that the Greek empire was the people whom they were to torment, and ultimately politically to put to death.',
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
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 229.4',
          by: 'Alexander Keith',
          text: 'The eastern empire had been devastated ; and, facilitated and extended by the extreme heat of the season, the FIRE had consumed the villages',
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
          ref: 'SOT1 245.4',
          by: 'Alexander Keith',
          text: 'Attila invaded the eastern empire in the year 441.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: '441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 246.2',
          by: 'Alexander Keith',
          text: 'exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the motive, or pretence, of a',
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
          ref: 'SOT1 259.4',
          by: 'Alexander Keith',
          text: 'And the Eastern empire was not yet doomed to destruction.',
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
          ref: 'SOT1 273.2',
          by: 'Alexander Keith',
          text: 'apostate Christendom, and finally led to the subversion of the eastern empire.',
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
          ref: 'SOT1 312.2',
          by: 'Alexander Keith',
          text: 'faith, unite your forces in an holy war against the Greeks, the enemies of God and his apostle.’',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'After the death of Theodosius I in 395 the Roman empire was ruled for good by two courts, and the eastern half, governed from Constantinople, outlived the western by nearly a thousand years. Its people called themselves Romans, but its language and church were Greek, so the writers of the 1800s, following Gibbon, called it the Greek or Lower empire; modern historians call it Byzantine. Under Justinian in the 500s it won back Italy and Africa, then lost Syria, Egypt and Africa to the Arabs in the 600s, and most of Asia Minor to the Seljuk Turks after Manzikert in 1071. The Crusaders took Constantinople in 1204, and the restored empire of the Palaeologi shrank to the capital and a few provinces as the Ottomans spread through Anatolia and the Balkans. Its end came when Mehmed II took Constantinople on 29 May 1453.',
    references: [
      {
        title: 'Byzantine Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Byzantine_Empire',
        read: '2026-12-21',
        note: 'Backs the context of The Greek, or eastern Roman, empire, 395 AD–1453 AD.',
      },
      {
        title: 'Byzantine Empire',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Byzantine-Empire',
        read: '2026-12-21',
        note: 'Backs the context of The Greek, or eastern Roman, empire, 395 AD–1453 AD.',
      },
      {
        title:
          'Edward Gibbon, The History of the Decline and Fall of the Roman Empire, chapters 48 to 68',
        source: 'https://www.gutenberg.org/ebooks/731',
        read: '2026-12-21',
        note: 'Backs the context of The Greek, or eastern Roman, empire, 395 AD–1453 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'vandals',
    name: 'Vandals',
    kind: 'power',
    when: {
      from: {
        year: 400,
        era: 'AD',
      },
      to: {
        year: 534,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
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
          ref: 'DAR 118.4',
          by: 'Uriah Smith',
          text: 'The three horns plucked up before it were the Heruli, the Ostrogoths, and the Vandals.',
        },
        prophecy: {
          verse: 'Daniel 7:8',
          symbol: 'The little horn and the three horns plucked up',
          links: ['little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 129.2',
          by: 'Uriah Smith',
          text: 'horns, plucked up before the papacy, were the Heruli, the Vandals, and the Ostrogoths; and this position rests upon the following statements of historians.',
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
          ref: 'DAR 253.3',
          by: 'Uriah Smith',
          text: 'We have but to think of the terrible onslaught of the Vandals upon Rome under the fierce Genseric, to answer readily in the affirmative.',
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
          ref: 'DAR 254.4',
          by: 'Uriah Smith',
          text: 'literally fulfilled; for Rome was sacked by the Goths, and Vandals, and the imperial power of the West ceased through the conquest of Rome',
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
          ref: 'DAR 458.1',
          by: 'Uriah Smith',
          text: 'The next great invasion was that of “the terrible Genseric,” at the head of the Vandals.',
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
          ref: 'DAR 465.1',
          by: 'Uriah Smith',
          text: '“But, in their prophetic order, the consulship and the senate of Rome met their fate, though they fell not by the hands of Vandals or of Goths.',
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
          text: 'which were plucked up were the Heruli in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian, the emperor, whose',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 230.1',
          by: 'S. N. Haskell',
          text: 'The Vandals, who settled in Africa, were among the followers of Arius, and so also were the Heruli and Ostrogoths who settled in Italy.',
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
          text: 'The Vandal army numbered 160,000 fighting men.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'While Honorius, who had experienced the invasion of the Goths, was still nominally the emperor of Rome, the Vandals were making their presence felt in Spain.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 154.1',
          by: 'S. N. Haskell',
          text: 'His vessels were manned with the bravest of the Vandals and Moors, who in the darkness of the night, towed a large number of',
        },
        prophecy: {
          verse: 'Revelation 8:9',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 157.1',
          by: 'S. N. Haskell',
          text: 'The Vandal king, Genseric, was in the height of his power, and continued to ravage the southern coasts until the final overthrow, about twelve years later.',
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
          text: 'The Vandals tormented the government until life was a burden.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'ten tribes, namely, the Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks',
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
          ref: 'SSP 229.1',
          by: 'S. N. Haskell',
          text: 'The Heruli, the Vandals, and the Ostrogoths were of the Arian faith and opposed to the bishop of Rome.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 7.1',
          by: 'James White',
          text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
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
          ref: 'SSTR 12.2',
          by: 'James White',
          text: '“Italy continued to be long afflicted by the incessant depredations of the Vandal pirates.',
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
          ref: 'SSTR 24.3',
          by: 'James White',
          text: 'It had survived the assaults of Goths and Vandals, and Huns.',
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
          ref: 'PREX2 138.2',
          by: 'Josiah Litch',
          text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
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
          ref: 'PREX2 143.3',
          by: 'Josiah Litch',
          text: '“Italy continued to be long afflicted by the incessant depredations of the Vandal pirates.',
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
          ref: 'PREX2 155.3',
          by: 'Josiah Litch',
          text: 'It had survived the assaults of Goths and Vandals, and Huns.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.17',
          by: 'James White',
          text: '3d Trumpet—The devastation made by the Vandals, under Genseric, and their persecutions, a. d.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 230.3',
          by: 'Alexander Keith',
          text: 'regions, which the ancients have assigned to the Suevi, the Vandals, and the Burgundians, might embrace the resolution of abandoning, to the fugitives of',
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
          ref: 'SOT1 238.6',
          by: 'Alexander Keith',
          text: 'their station; to invite the arms of the Suevi, the Vandals, and the Alarici; and to swell the torrent which was poured with irresistible',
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
          ref: 'SOT1 246.2',
          by: 'Alexander Keith',
          text: '“ The alliance of Attila, (A. D. 441,) maintained the Vandals in the possession of Africa.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: 'A. D. 441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 259.3',
          by: 'Alexander Keith',
          text: 'It had survived the assaults of Goths, and Vandals, and Huns.',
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
          text: 'end ; and other powers than that of Goths, Huns, Vandals, and Lombards, had to rise in later ages for its destruction, till Constantinople',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The Vandals were a Germanic people who crossed the Rhine in 406, passed through Gaul into Spain, and in 429 under Genseric crossed to North Africa. They took Carthage in 439, built a fleet that raided the Mediterranean, and sacked Rome in 455. Being Arians they persecuted the Catholic clergy of Africa. Justinian's general Belisarius destroyed their kingdom in 533-534.",
    references: [
      {
        title: 'Vandals',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vandals',
        read: '2026-12-21',
        note: 'Backs the context of Vandals, c. 400 AD–534 AD.',
      },
      {
        title: 'Vandal people',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Vandal-people',
        read: '2026-12-21',
        note: 'Backs the context of Vandals, c. 400 AD–534 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'ravenna',
    name: 'Ravenna',
    kind: 'place',
    when: {
      from: {
        year: 402,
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
          text: 'and Sir Isaac Newton supposes they were the Exarchate of Ravenna, the Lombards, and the Senate and Dukedom of Rome.',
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
          text: 'world to a poor dukedom tributary to the Exarch of Ravenna.',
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
          text: 'years governed Rome under the title of the “Exarch of Ravenna.”',
        },
        prophecy: {
          verse: 'Revelation 17:8',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 150.1',
          by: 'S. N. Haskell',
          text: 'and advanced a constantly increasing army to the city of Ravenna, where the pusillanimous emperor had his capital.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 7.2',
          by: 'James White',
          text: 'the north might escape the knowledge of the court of Ravenna, till the dark cloud, which was collected along the coast of the Baltic',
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
          ref: 'SSTR 12.1',
          by: 'James White',
          text: 'of the Apennines were felled; the arsenals and manufactories of Ravenna and Misenum were restored, Italy and Gaul vied with each other in liberal',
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
          ref: 'SSTR 24.1',
          by: 'James White',
          text: 'And the marshes of Ravenna ceased to be a security, after the waters were made bitter, and when hordes of Huns mingled with other',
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
          ref: 'PREX2 138.3',
          by: 'Josiah Litch',
          text: 'the North might escape the knowledge of the court of Ravenna, till the dark cloud, 139 which was collected along the coast of the',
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
          ref: 'PREX2 143.2',
          by: 'Josiah Litch',
          text: 'of the Appenines were felled; the arsenals and manufactures of Ravenna and Misenum were restored; Italy and Gaul vied with each other in liberal',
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
          ref: 'PREX2 155.1',
          by: 'Josiah Litch',
          text: 'And the marshes of Ravenna ceased to be a security, after the waters were made bitter, and when hordes of Huns mingled with other',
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
          ref: 'SOT1 229.5',
          by: 'Alexander Keith',
          text: 'of renewed invasions, Honorius fixed the seat of government at Ravenna, a strongly fortified city, situated on the banks of the Po, and surrounded',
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
          ref: 'SOT1 242.4',
          by: 'Alexander Keith',
          text: 'of the Appenines were felled; the arsenals and manufactures of Ravenna and Misenum were restored ; Italy and Gaul vied with each other in',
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
          ref: 'SOT1 246.2',
          by: 'Alexander Keith',
          text: 'An enterprise had been concerted between the courts of Ravenna and Constantinople, for the recovery of that valuable province, and the ports of Sicily',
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
          ref: 'SOT1 258.3',
          by: 'Alexander Keith',
          text: 'And the marshes of Ravenna ceased to be a security, after the waters were made bitter, and when hordes of Huns mingled with other',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Ravenna, a city near the Adriatic coast protected by marshes, became the capital of the western Roman empire in 402 when Honorius moved there from Milan. It was later the capital of Odoacer and of Theodoric's Ostrogothic kingdom, and after Justinian's reconquest the seat of the eastern empire's governor, the exarch, until the Lombards took it in 751. Its mosaics of the fifth and sixth centuries survive.",
    references: [
      {
        title: 'Ravenna',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ravenna',
        read: '2026-12-21',
        note: 'Backs the context of Ravenna, 402 AD–751 AD.',
      },
      {
        title: 'Ravenna Italy',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Ravenna-Italy',
        read: '2026-12-21',
        note: 'Backs the context of Ravenna, 402 AD–751 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'radagaisus',
    name: 'Radagaisus',
    kind: 'invasion',
    when: {
      from: {
        year: 405,
        era: 'AD',
      },
      to: {
        year: 406,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 131.1',
          by: 'Uriah Smith',
          text: 'Machiavelli, in his History of Florence, p. 14, says: “Nearly all the wars which the northern barbarians carried on in Italy, it may be',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Machiavelli',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 737.5',
          by: 'Uriah Smith',
          text: 'Machiavelli, the historian of Florence, writing simply as a historian, names the Huns as one of the nations principally concerned in the breaking up of the Roman empire.',
        },
        cites: 'Machiavelli',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 7.1',
          by: 'James White',
          text: 'title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched from the northern extremity of Germany almost to the gates',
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
          ref: 'PREX2 138.2',
          by: 'Josiah Litch',
          text: 'title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched from the northern extremities of Germany almost to the gates',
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
          work: 'keith-signs',
          ref: 'SOT1 230.3',
          by: 'Alexander Keith',
          text: 'title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched from the northern extremities of Germany almost to the gates',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      'Radagaisus, a pagan Gothic king, invaded Italy late in 405 with a great host of Goths and other peoples from beyond the Danube and besieged Florence. Stilicho surrounded his army on the hills of Faesulae in 406, starved it into surrender, and had him executed; thousands of his followers were sold as slaves. The next winter Vandals, Alans and Suevi crossed the frozen Rhine into Gaul.',
    references: [
      {
        title: 'Radagaisus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Radagaisus',
        read: '2026-12-21',
        note: 'Backs the context of Radagaisus, 405 AD–406 AD.',
      },
      {
        title: 'Radagaisus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Radagaisus',
        read: '2026-12-21',
        note: 'Backs the context of Radagaisus, 405 AD–406 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'burgundians',
    name: 'Burgundians',
    kind: 'power',
    when: {
      from: {
        year: 406,
        era: 'AD',
      },
      to: {
        year: 534,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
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
          ref: 'DAR 130.1',
          by: 'Uriah Smith',
          text: 'Again he says (p. 547): “The Ostrogoths, the Burgundians, the Suevi, and the Vandals, who had listened to the eloquence of the Latin clergy',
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
          ref: 'DAR 255.3',
          by: 'Uriah Smith',
          text: 'Between that time and A. D. 508, by alliances, capitulations, and conquests, the Arborici, the Roman garrisons in the West, Brittany, the Burgundians, and the Visigoths, were brought into subjection.',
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
          ref: 'DAR 462.3',
          by: 'Uriah Smith',
          text: '“One of his lieutenants chastised and almost exterminated the Burgundians of the Rhine.',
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
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time, or a few years later, settled',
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
          ref: 'SSTR 7.1',
          by: 'James White',
          text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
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
          ref: 'SSTR 22.3',
          by: 'James White',
          text: '“‘One of his lieutenants chastised and almost exterminated the Burgundians of the Rhine.',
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
          ref: 'PREX2 138.2',
          by: 'Josiah Litch',
          text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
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
          ref: 'PREX2 153.4',
          by: 'Josiah Litch',
          text: '“‘One of his lieutenants chastised and almost exterminated the Burgundians of the Rhine.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 230.3',
          by: 'Alexander Keith',
          text: 'ancients have assigned to the Suevi, the Vandals, and the Burgundians, might embrace the resolution of abandoning, to the fugitives of Sarmatia, their woods',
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
          ref: 'SOT1 252.3',
          by: 'Alexander Keith',
          text: '“ One of his lieutenants chastised and almost exterminated the Burgundians of the Rhine.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Burgundians were an east Germanic people who settled on the middle Rhine around Worms about 411; the Huns, in Roman service, crushed them there in 437, an event remembered in the Nibelungen legend. The survivors were resettled in Savoy and built a kingdom along the Rhone around Lyon and Geneva, which issued a notable law code. The Franks conquered it in 534, and its name lives on in Burgundy.',
    references: [
      {
        title: 'Burgundians',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Burgundians',
        read: '2026-12-21',
        note: 'Backs the context of Burgundians, c. 406 AD–534 AD.',
      },
      {
        title: 'Kingdom of the Burgundians',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Kingdom_of_the_Burgundians',
        read: '2026-12-21',
        note: 'Backs the context of Burgundians, c. 406 AD–534 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'rhine-crossing-406',
    name: 'The crossing of the Rhine',
    kind: 'invasion',
    when: {
      from: {
        year: 406,
        era: 'AD',
        date: '12-31',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 8.1',
          by: 'James White',
          text: 'The flourishing city of Mentz was surprised and destroyed; and many thousand Christians were inhumanly massacred in the church.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 139.1',
          by: 'Josiah Litch',
          text: 'The flourishing city of Mentz was surprised and destroyed; and many thousand Christians were inhumanly massacred in the church.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 231.7',
          by: 'Alexander Keith',
          text: 'This memorable passage of the Suevi, the Vandals, the Alani, and the Burgundians, who never afterwards retreated, may be considered as the fall of',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      'On the last day of 406, by the traditional date, a great mass of Vandals, Alans and Suevi crossed the Rhine near Mainz into Gaul, which the Roman frontier armies, stripped to defend Italy, could not hold. They ravaged Gaul for three years and in 409 passed into Spain. The crossing began the permanent settlement of barbarian peoples in the western provinces.',
    references: [
      {
        title: 'Crossing of the Rhine',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Crossing_of_the_Rhine',
        read: '2026-12-21',
        note: 'Backs the context of The crossing of the Rhine, 406 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'suevi',
    name: 'Suevi',
    kind: 'power',
    when: {
      from: {
        year: 406,
        era: 'AD',
      },
      to: {
        year: 585,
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
          text: 'their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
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
          ref: 'DAR 130.1',
          by: 'Uriah Smith',
          text: 'Again he says (p. 547): “The Ostrogoths, the Burgundians, the Suevi, and the Vandals, who had listened to the eloquence of the Latin clergy',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time',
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
          ref: 'SSTR 7.1',
          by: 'James White',
          text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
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
          ref: 'PREX2 138.2',
          by: 'Josiah Litch',
          text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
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
          work: 'keith-signs',
          ref: 'SOT1 230.3',
          by: 'Alexander Keith',
          text: 'of those regions, which the ancients have assigned to the Suevi, the Vandals, and the Burgundians, might embrace the resolution of abandoning, to the',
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
          ref: 'SOT1 238.6',
          by: 'Alexander Keith',
          text: 'to desert their station; to invite the arms of the Suevi, the Vandals, and the Alarici; and to swell the torrent which was poured',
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
          ref: 'SOT1 254.2',
          by: 'Alexander Keith',
          text: 'of Attila—the Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria, (PIEDMONT,) and their formidable strength was',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Suevi or Suebi were Germanic peoples who crossed the Rhine with the Vandals and Alans in 406 and settled in the northwest of Spain, in Galicia, where they founded a kingdom in 409. It was the first barbarian kingdom in the West to strike its own coins and, for a time, to become Catholic. The Visigoths conquered it in 585.',
    references: [
      {
        title: 'Suebi',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Suebi',
        read: '2026-12-21',
        note: 'Backs the context of Suevi, 406 AD–585 AD.',
      },
      {
        title: 'Kingdom of the Suebi',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Kingdom_of_the_Suebi',
        read: '2026-12-21',
        note: 'Backs the context of Suevi, 406 AD–585 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'theodosius-ii',
    name: 'Theodosius II',
    kind: 'reign',
    when: {
      from: {
        year: 408,
        era: 'AD',
      },
      to: {
        year: 450,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 134.3',
          by: 'Uriah Smith',
          text: 'An edict of Theodosius II and of Valentinian III proclaimed the Roman bishop ‘rector of the whole church.’',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
    ],
    context:
      'Theodosius II became eastern Roman emperor as a child in 408 and reigned forty-two years, guided by his sister Pulcheria and his ministers. In his reign the great land walls of Constantinople were built, the Theodosian Code of laws was issued in 438, and tribute was paid to Attila to keep the Huns from the city. He died after a riding accident in 450.',
    references: [
      {
        title: 'Theodosius II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Theodosius_II',
        read: '2026-12-21',
        note: 'Backs the context of Theodosius II, 408 AD–450 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'ataulf',
    name: 'Ataulf',
    kind: 'reign',
    when: {
      from: {
        year: 410,
        era: 'AD',
      },
      to: {
        year: 415,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 150.1',
          by: 'S. N. Haskell',
          text: 'of Alaric, in 410, he was succeeded by his brother-in-law, Adolphus, who allied himself with the Romans; he assumed the character of a Roman',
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
          ref: 'SOT1 237.4',
          by: 'Alexander Keith',
          text: 'And, in the year 412, the Goths voluntarily retreated from Italy under the conduct of his successor Adolphus.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Ataulf, Alaric's brother-in-law, succeeded him as king of the Visigoths in 410 and led them out of Italy into Gaul in 412. In 414 at Narbonne he married Galla Placidia, the emperor Honorius's sister, taken captive at Rome, and he is reported to have wished to restore the Roman name with Gothic strength. He was murdered at Barcelona in 415; his successors settled the Visigoths in southern Gaul and Spain as federates of the empire.",
    references: [
      {
        title: 'Ataulf',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ataulf',
        read: '2026-12-21',
        note: 'Backs the context of Ataulf, 410 AD–415 AD.',
      },
      {
        title: 'Galla Placidia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Galla_Placidia',
        read: '2026-12-21',
        note: 'Backs the context of Ataulf, 410 AD–415 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'sack-of-rome-410',
    name: 'The sack of Rome by the Goths',
    kind: 'fall',
    when: {
      from: {
        year: 410,
        era: 'AD',
        date: '08-24',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 457.1',
          by: 'Uriah Smith',
          text: 'And, in the pillage and fire of Rome, the streets of the city were filled with dead bodies; the flames consumed many public and',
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
          ref: 'DAR 466.1',
          by: 'Uriah Smith',
          text: 'Apocalyptic figure of the text, but prematurely pronounced on the first taking of Rome by Alaric, — might be considered as at length accomplished',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 150.1',
          by: 'S. N. Haskell',
          text: 'On the death of Alaric, in 410, he was succeeded by his brother-in-law, Adolphus, who allied himself with the Romans; he assumed the character',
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
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'The sack of Rome by the Goths had been a terrible calamity; but that by the Vandals, forty-five years later, was still worse.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 9.1',
          by: 'James White',
          text: 'After this invasion of the empire by Radagaisus, Alaric again returned, invaded Italy in 408, and in 410 he besieged, took, and sacked Rome, and died the same year.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: '410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 140.1',
          by: 'Josiah Litch',
          text: 'After this invasion of the empire by Radagaisus, Alaric again returned, invaded Italy in 408, and in 410 he besieged, took, and sacked Rome, and died the same year.',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: '410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 233.5',
          by: 'Alexander Keith',
          text: 'clemency of the Goths, have freely confessed that (in the sack of Rome) a cruel slaughter was made of the Romans; and that the',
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
          ref: 'SOT1 237.4',
          by: 'Alexander Keith',
          text: 'Alaric died, A. D. 410,—the very year of the sack of Rome.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: 'A. D. 410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'On 24 August 410 the Visigoths of Alaric entered Rome through the Salarian Gate and plundered the city for three days, the first time in eight hundred years it had fallen to a foreign enemy. Churches were mostly spared, but the shock throughout the Roman world was immense; Jerome wept in Bethlehem, and Augustine began The City of God in answer to pagans who blamed the Christians. The emperor Honorius stayed safe behind the marshes of Ravenna throughout.',
    references: [
      {
        title: 'Sack of Rome (410)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sack_of_Rome_(410)',
        read: '2026-12-21',
        note: 'Backs the context of The sack of Rome by the Goths, 410 AD.',
      },
      {
        title: 'Sack of Rome 410',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Sack-of-Rome-410',
        read: '2026-12-21',
        note: 'Backs the context of The sack of Rome by the Goths, 410 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'valentinian-iii',
    name: 'Valentinian III',
    kind: 'reign',
    when: {
      from: {
        year: 425,
        era: 'AD',
      },
      to: {
        year: 455,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 134.3',
          by: 'Uriah Smith',
          text: 'An edict of Theodosius II and of Valentinian III proclaimed the Roman bishop ‘rector of the whole church.’',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 23.1',
          by: 'James White',
          text: '“‘In the space of twenty years since the death of Valentinian,’ [two years subsequent to the death of Attila,] ‘nine emperors had successively disappeared',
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
          ref: 'PREX2 154.1',
          by: 'Josiah Litch',
          text: '‘In the space of twenty years since the death of Valentinian,’ (two years subsequent to the death of Attila,) ‘nine emperors had successively disappeared',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 241.2',
          by: 'Alexander Keith',
          text: 'the coast of Lucania, awakened and alarmed the mother of Valentinian, and the sister of Theodosius,” &c.*',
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
          ref: 'SOT1 257.2',
          by: 'Alexander Keith',
          text: 'Valentinian,” (two years subsequent to the death of Attila,) “ nine emperors had successively disappeared; and the son of Orestes, a youth recommended only',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Valentinian III became western emperor as a boy in 425, his mother Galla Placidia ruling for him and his general Aetius holding the empire together. In his reign the Vandals took Africa and Attila invaded Gaul and Italy. In 454 he murdered Aetius with his own hand, and the next year he was killed by Aetius's followers; within weeks Genseric sacked Rome.",
    references: [
      {
        title: 'Valentinian III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Valentinian_III',
        read: '2026-12-21',
        note: 'Backs the context of Valentinian III, 425 AD–455 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'genseric',
    name: 'Genseric',
    kind: 'reign',
    when: {
      from: {
        year: 428,
        era: 'AD',
      },
      to: {
        year: 477,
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
          text: 'The first conqueror of Rome, Alaric, and the first conqueror of Africa, Genseric, were Arians.',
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
          ref: 'DAR 253.3',
          by: 'Uriah Smith',
          text: 'We have but to think of the terrible onslaught of the Vandals upon Rome under the fierce Genseric, to answer readily in the affirmative.',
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
          ref: 'DAR 458.1',
          by: 'Uriah Smith',
          text: 'The history illustrative of the sounding of the second trumpet evidently relates to the invasion and conquest of Africa, and afterward of Italy, by the terrible Genseric.',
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
          ref: 'DAR 465.3',
          by: 'Uriah Smith',
          text: 'death of Attila, and much less 466 from that of Genseric (who, ere his death, had indeed visited and ravaged the eternal city in',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Elliott',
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
          work: 'ssp',
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'In 428 the terrible Genseric became MarginThe nations shall see and be confounded at all their might.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        dated: {
          words: '428',
          year: {
            year: 428,
            era: 'AD',
          },
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 154.1',
          by: 'S. N. Haskell',
          text: 'Genseric asked and obtained a five days’ truce.',
        },
        prophecy: {
          verse: 'Revelation 8:9',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 155.1',
          by: 'S. N. Haskell',
          text: 'Genseric was again recognized as the tyrant of the sea.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 11.3',
          by: 'James White',
          text: 'It relates to the invasion and conquest of Africa, and afterward of Italy, by 12 the terrible Genseric.',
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
          ref: 'PREX2 143.1',
          by: 'Josiah Litch',
          text: 'It relates to the invasion and conquest of Africa, and afterward of Italy, by the terrible Genseric.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.17',
          by: 'James White',
          text: '3d Trumpet—The devastation made by the Vandals, under Genseric, and their persecutions, a. d.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 239.3',
          by: 'Alexander Keith',
          text: 'mountain was soon seen to arise ; and the terrible Genseric appeared, whose name deserves an equal rank with the names of Alaric and',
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
          ref: 'SOT1 246.2',
          by: 'Alexander Keith',
          text: 'But the subtle Genseric, who spread his negotiations round the world, prevented their designs, by exciting the king of the Huns (Attila) to invade',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Genseric, king of the Vandals from 428, led his people from Spain across to Africa in 429, took Carthage in 439 and built a sea power that ruled the western Mediterranean, taking Sicily, Sardinia, Corsica and the Balearics. In 455 he sacked Rome. He defeated the great fleets sent against him in 460 and 468, persecuted the Catholics as an Arian, and died, still undefeated, in 477.',
    references: [
      {
        title: 'Gaiseric',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Gaiseric',
        read: '2026-12-21',
        note: 'Backs the context of Genseric, 428 AD–477 AD.',
      },
      {
        title: 'Gaiseric',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Gaiseric',
        read: '2026-12-21',
        note: 'Backs the context of Genseric, 428 AD–477 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'christological-schisms',
    name: 'The Nestorian and Monophysite schisms',
    kind: 'other',
    when: {
      from: {
        year: 431,
        era: 'AD',
      },
      to: {
        year: 680,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 257.1',
          by: 'Uriah Smith',
          text: 'the satisfaction of the pope, and the establishment of the Council of Chalcedon, an orthodox treaty, reluctantly signed by the dying Anastasius, and more',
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
          work: 'sstr',
          ref: 'SSTR 37.3',
          by: 'James White',
          text: 'the Persian war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword in one hand and the Koran',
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
          text: 'the Persian war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword in one hand, and the koran',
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
          text: 'Jew, whom he met in his Syrian journeys, and a Nestorian monk who had been expelled from his cloister, than the work of Mahommed',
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
          ref: 'SOT1 275.2',
          by: 'Alexander Keith',
          text: 'army advanced from the Euphrates to the Thracian Bosphorus ; Chalcedon surrendered after a long siege, and a Persian camp was maintained for ten',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      "The fifth-century church split over how Christ's divine and human natures are joined. The Council of Ephesus in 431 condemned Nestorius, patriarch of Constantinople, and his followers formed the Church of the East in Persia. The Council of Chalcedon in 451 defined two natures in one person, which the Monophysites, strong in Egypt, Syria and Armenia, rejected. The emperors' efforts to force agreement alienated these provinces, which some historians count among the reasons they fell so quickly to the Arabs in the 630s and 640s.",
    references: [
      {
        title: 'Nestorianism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nestorianism',
        read: '2026-12-21',
        note: 'Backs the context of The Nestorian and Monophysite schisms, 431 AD–680 AD.',
      },
      {
        title: 'Miaphysitism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Miaphysitism',
        read: '2026-12-21',
        note: 'Backs the context of The Nestorian and Monophysite schisms, 431 AD–680 AD.',
      },
      {
        title: 'Council of Chalcedon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Council_of_Chalcedon',
        read: '2026-12-21',
        note: 'Backs the context of The Nestorian and Monophysite schisms, 431 AD–680 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'attila',
    name: 'Attila',
    kind: 'reign',
    when: {
      from: {
        year: 434,
        era: 'AD',
      },
      to: {
        year: 453,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 460.1',
          by: 'Uriah Smith',
          text: 'deserved an equal rank with the names of Alaric and Attila.”',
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
          ref: 'DAR 461.3',
          by: 'Uriah Smith',
          text: 'has allusion to the desolating wars and furious invasions of Attila against the Roman power, which he carried on at the head of his',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 465.3',
          by: 'Uriah Smith',
          text: 'Some twenty years or more from the death of Attila, and much less 466 from that of Genseric (who, ere his death, had indeed',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 470.2',
          by: 'Uriah Smith',
          text: '“It was not, like that designative of Attila, on a single spot that the star fell, but upon the earth.',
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
          ref: 'SSP 155.2',
          by: 'S. N. Haskell',
          text: 'In 433 Attila and his brother became joint rulers of the barbarians, and in a treaty MarginThey make the king glad with their wickedness, and the princes with their lies.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
        dated: {
          words: '433',
          year: {
            year: 433,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 156.1',
          by: 'S. N. Haskell',
          text: 'After concluding such a treaty with the emperor of the East, Attila gathered his hordes and marched into Gaul.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 15.1',
          by: 'James White',
          text: 'given in the third trumpet, and to the achievements of Attila, the third name mentioned by Gibbon, and associated in equal rank with those',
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
          ref: 'SSTR 32.1',
          by: 'James White',
          text: '“It was not, like that designative of Attila, on a single spot that the star fell, but upon the earth.',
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
          ref: 'PREX2 146.2',
          by: 'Josiah Litch',
          text: 'given in the third trumpet, and to the achievements of Attila, the third name mentioned by Gibbon, and associated in equal rank with those',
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
          ref: 'PREX2 163.3',
          by: 'Josiah Litch',
          text: '“It was not, like that designative of Attila, on a single spot that the star fell, but upon the earth.',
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
          ref: 'ARSH February 9,  1864, page 83.16',
          by: 'James White',
          text: '2d Trumpet—The invasion of the mighty and numerous hordes of the Huns, under Attila, a. d.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 239.3',
          by: 'Alexander Keith',
          text: 'deserves an equal rank with the names of Alaric and Attila, in the destruction of the Roman empire; or, in other words, who, as',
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
          ref: 'SOT1 246.2',
          by: 'Alexander Keith',
          text: '“ The alliance of Attila, (A. D. 441,) maintained the Vandals in the possession of Africa.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: 'A. D. 441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 257.2',
          by: 'Alexander Keith',
          text: 'Valentinian,” (two years subsequent to the death of Attila,) “ nine emperors had successively disappeared; and the son of Orestes, a youth recommended only',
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
          ref: 'SOT1 275.6',
          by: 'Alexander Keith',
          text: 'It was not, like that designative of Attila, on a single spot that the star fell, but upon the earth.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Attila ruled the Huns from 434, alone from 445 after killing his brother Bleda, over an empire of many peoples north of the Danube. He ravaged the Balkans and forced heavy tribute from the eastern emperors, invaded Gaul in 451 and was checked at the Catalaunian Plains, then in 452 invaded Italy, destroying Aquileia, before turning back after meeting Pope Leo I. He died in 453 on his wedding night, of a burst blood vessel, and his empire fell apart.',
    references: [
      {
        title: 'Attila',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Attila',
        read: '2026-12-21',
        note: 'Backs the context of Attila, 434 AD–453 AD.',
      },
      {
        title: 'Attila',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Attila',
        read: '2026-12-21',
        note: 'Backs the context of Attila, 434 AD–453 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          "Haskell writes that Attila and his brother became joint rulers in 433; James White's synopsis dates the second trumpet, the Huns under Attila, a. d. 433.",
        reference: 'Historians date the joint rule of Attila and Bleda from 434.',
      },
    ],
    landmark: 'attila-453',
  },
  {
    id: 'papacy',
    name: 'The papacy',
    kind: 'power',
    when: {
      from: {
        year: 440,
        era: 'AD',
      },
      to: {
        year: 1870,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.6',
          by: 'Uriah Smith',
          text: 'Yet such an effort is made by some — by Romanists universally, and by such Protestants as still cling to Romish errors.',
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
          ref: 'DAR 118.4',
          by: 'Uriah Smith',
          text: 'This little horn, as we shall have occasion to notice more fully hereafter, was the papacy.',
        },
        prophecy: {
          verse: 'Daniel 7:8',
          symbol: 'The little horn and the three horns plucked up',
          links: ['little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 122.1',
          by: 'Uriah Smith',
          text: 'the purpose of deliberately decreeing that the occupant of the papal throne, the man of sin, possesses this prerogative of God, and cannot err.',
        },
        prophecy: {
          verse: 'Daniel 7:11',
          symbol: 'The judgment and the Son of man',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 125.2',
          by: 'Uriah Smith',
          text: 'The answer is, Yes; the spiritual kingdom of the papacy.',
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
          ref: 'DAR 126.3',
          by: 'Uriah Smith',
          text: 'As stated on verse 8, we find the fulfillment of the prophecy concerning this horn in the rise and work of the papacy.',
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
          ref: 'DAR 143.2',
          by: 'Uriah Smith',
          text: 'After beholding the dark and desolate picture of papal oppression upon the church, the prophet is permitted once more to turn his eyes upon',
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
          ref: 'DAR 153.1',
          by: 'Uriah Smith',
          text: 'We answer, Romanists take that view to avoid the application of the prophecy to themselves; and many Protestants follow them, in order to oppose',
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
          ref: 'DAR 157.2',
          by: 'Uriah Smith',
          text: 'meant; and by “the transgression of desolation” is meant the papacy.',
        },
        prophecy: {
          verse: 'Daniel 8:13',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 192.2',
          by: 'Uriah Smith',
          text: 'version of Daniel (which is the version used in the Vatican copy of the Septuagint, as being the most faithful), it is rendered by',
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
          ref: 'DAR 201.2',
          by: 'Uriah Smith',
          text: 'But it was not established till the time of Pope Eugenius IV, A. D. 1431, who ordered this era to be used in the',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
        dated: {
          words: 'A. D. 1431',
          year: {
            year: 1431,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 254.2',
          by: 'Uriah Smith',
          text: 'The Heruli, Goths, and Vandals, who conquered Rome, embraced the Arian faith, and became enemies of the Catholic Church.',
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
          work: 'dar',
          ref: 'DAR 254.4',
          by: 'Uriah Smith',
          text: 'of the empire who were working in behalf of the papacy against the pagan and all other opposing religions, it would signify the removal',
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
          ref: 'DAR 262.5',
          by: 'Uriah Smith',
          text: 'the holy Scriptures, and think more of the decrees of popes and the decisions of councils than they do of the word of God',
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
          ref: 'DAR 263.3',
          by: 'Uriah Smith',
          text: 'The long period of papal persecution against those who were struggling to maintain the truth and instruct their fellow men in ways of righteousness, is here brought to view.',
        },
        prophecy: {
          verse: 'Daniel 11:33',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 263.5',
          by: 'Uriah Smith',
          text: 'In Revelation 12, where this same papal persecution is brought to view, we read that the earth helped the woman by opening her mouth',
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
          ref: 'DAR 264.2',
          by: 'Uriah Smith',
          text: 'The religious state of that kingdom was fluctuating, it being sometimes under Protestant, and sometimes papal jurisdiction, according to the religion of the ruling house.',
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
          ref: 'DAR 264.4',
          by: 'Uriah Smith',
          text: 'The king here introduced cannot denote the same power which was last noticed, namely, the papal power; for the specifications will not hold good if applied to that power.',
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
          ref: 'DAR 275.1',
          by: 'Uriah Smith',
          text: 'The downfall of the papacy, which marked the termination of the 1260 years, and, according to verse 35, showed the commencement of the time',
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
          ref: 'DAR 284.1',
          by: 'Uriah Smith',
          text: 'and Italy was busy with the matter of stripping the pope of his temporal power, and making Rome the capital of the nation.',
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
          ref: 'DAR 296.3',
          by: 'Uriah Smith',
          text: 'in the oppression and slaughter of the church by the papal power, is already past; while the time of trouble of Daniel 12:1, is',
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
          ref: 'DAR 310.3',
          by: 'Uriah Smith',
          text: 'The 1260 years mark the period of papal supremacy.',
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
          ref: 'DAR 313.2',
          by: 'Uriah Smith',
          text: 'the setting up of the abomination of desolation, or the papal power, in 538, and consequently extends to 1828 But while we find nothing',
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
          text: 'to Christianity, A. D. 323, to the establishment of the papacy, A. D. 538.',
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
          text: 'been correctly located, terminating with the setting up of the papacy, 359 A. D. 538, the most natural division to be assigned to the',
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
          text: 'between the reign of Constantine and the establishment of the papacy in A. D. 538 may be justly noted as the time when the',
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
          text: 'It must refer to the time in which the papacy bore its unrebuked, unrestrained, and persecuting rule, commencing about A. D. 538, and extending',
        },
        prophecy: {
          verse: 'Revelation 6:7',
          symbol: 'The fourth seal: the pale horse',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 409.3',
          by: 'Uriah Smith',
          text: 'Following the period of the papal persecution, the time covered by this seal would commence when the Reformation began to undermine the antichristian papal',
        },
        prophecy: {
          verse: 'Revelation 6:9',
          symbol: 'The fifth seal: the souls under the altar',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 425.2',
          by: 'Uriah Smith',
          text: 'this side of the long and bloody persecution of the papal power.',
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
          ref: 'DAR 442.2',
          by: 'Uriah Smith',
          text: 'all Christendom, through the combined influences of paganism and the papacy, have been beguiled into the keeping of the first day.',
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
          ref: 'DAR 457.2',
          by: 'Uriah Smith',
          text: 'was impatient to exalt the saints and martyrs of the Catholic Church on the altars of Diana and Hercules.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
        cites: 'Gibbon’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 475.1',
          by: 'Uriah Smith',
          text: 'These were doubtless a class of monks, or some other division of the Roman Catholic Church.',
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
          ref: 'DAR 476.2',
          by: 'Uriah Smith',
          text: 'attacks, grievously to afflict an idolatrous church, of which the pope was the head.',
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
          work: 'dar',
          ref: 'DAR 487.3',
          by: 'Uriah Smith',
          text: 'fulfillment in the saint worship and image worship of the Roman Catholic Church; while of murders, sorceries (pretended miracles through the agency of departed',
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
          ref: 'DAR 489.1',
          by: 'Uriah Smith',
          text: 'In Daniel 11, from verse 30, the papal power is brought to view.',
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
          ref: 'DAR 498.2',
          by: 'Uriah Smith',
          text: 'holy city forty and two months during the period of papal supremacy.',
        },
        prophecy: {
          verse: 'Revelation 11:1',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 499.2',
          by: 'Uriah Smith',
          text: 'These days are the same as the forty-two months of the preceding verse, and refer to the period of papal triumph.',
        },
        prophecy: {
          verse: 'Revelation 11:3',
          symbol: 'The holy city trodden and the witnesses 1260 days',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 500.6',
          by: 'Uriah Smith',
          text: 'D. 538 as the time of the commencement of the papal supremacy, the forty-two months, being 1260 prophetic days, or years, would bring us',
        },
        prophecy: {
          verse: 'Revelation 11:7',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
        dated: {
          words: '1260',
          year: {
            year: 1260,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 504.2',
          by: 'Uriah Smith',
          text: '(See chapter 17:18: “And the woman which thou sawest is that great city which reigneth over the kings [kingdoms] of the earth.”) That city is the papal Roman power.',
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
          ref: 'DAR 512.2',
          by: 'Uriah Smith',
          text: 'the church fled into the wilderness at the time the papacy was established, in 538, where it was nourished by the 513 word of',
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
          ref: 'DAR 513.2',
          by: 'Uriah Smith',
          text: 'of the 1260 years, which marked the end of the papal supremacy in 1798.',
        },
        prophecy: {
          verse: 'Revelation 12:7',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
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
          ref: 'DAR 518.1',
          by: 'Uriah Smith',
          text: 'By its false doctrines the papacy had so corrupted all nations as to have control absolutely, for long centuries, of the civil power.',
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
          ref: 'DAR 521.1',
          by: 'Uriah Smith',
          text: 'whole brought to view in its two phases, pagan and papal; hence these two symbols have each the seven heads and ten horns.',
        },
        prophecy: {
          verse: 'Revelation 13:1',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 527.3',
          by: 'Uriah Smith',
          text: 'The dragon, pagan Rome, and the leopard beast, papal Rome, present before us great organizations standing as the representatives of two great systems of false religion.',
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
          ref: 'DAR 580.1',
          by: 'Uriah Smith',
          text: 'the number of the beast, is the title which the pope applies to himself, and allows others to apply to him.',
        },
        prophecy: {
          verse: 'Revelation 13:18',
          symbol: 'The number of the beast',
          links: ['sea-beast', 'rome-666'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 590.2',
          by: 'Uriah Smith',
          text: 'This message warns against the worship of the beast, which refers, beyond question, to the papal beast.',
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
          ref: 'DAR 646.1',
          by: 'Uriah Smith',
          text: 'It is poured upon the seat of the beast, the papacy.',
        },
        prophecy: {
          verse: 'Revelation 16:10',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 657.2',
          by: 'Uriah Smith',
          text: 'That this apostate woman, as presented in this chapter, is a symbol of the Roman Catholic Church, is generally believed by Protestants.',
        },
        prophecy: {
          verse: 'Revelation 17:1',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 659.2',
          by: 'Uriah Smith',
          text: 'Time passed on, and it degenerated into popery, and again assumed its bloodthirsty and oppressive character, and then it constituted the beast that “yet',
        },
        prophecy: {
          verse: 'Revelation 17:8',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 661.1',
          by: 'Uriah Smith',
          text: 'on verse 12: “The prediction defines the epoch of the papacy by the formation of the ten kingdoms of the Western empire.',
        },
        prophecy: {
          verse: 'Revelation 17:12',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 662.1',
          by: 'Uriah Smith',
          text: 'This chapter has, naturally, more especial reference to the old mother, or Catholic Babylon.',
        },
        prophecy: {
          verse: 'Revelation 17:15',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 663.2',
          by: 'Uriah Smith',
          text: 'Babylon is a term which embraces not only the Roman Catholic Church, but religious bodies which have sprung from her, bringing many of her errors and traditions along with them.',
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
          ref: 'DAR 686.1',
          by: 'Uriah Smith',
          text: 'The papacy has long been in the field, and has come to the closing scenes in its career.',
        },
        prophecy: {
          verse: 'Revelation 19:11',
          symbol: 'The marriage supper and the rider on the white horse',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 738.4',
          by: 'Uriah Smith',
          text: 'Having openly preached against the corruptions of the Roman Church, he was displaced, the pope issuing several bulls against him for heresy.',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 26.2',
          by: 'S. N. Haskell',
          text: 'The papal authorities could not, by the most careful inquiries, find out who had introduced the so-called heresy; and yet the work had been',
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
          ref: 'SDP 41.1',
          by: 'S. N. Haskell',
          text: 'We sometimes call it papal; it is likewise Babylonian.',
        },
        prophecy: {
          verse: 'Daniel 3',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 95.2',
          by: 'S. N. Haskell',
          text: 'This power was the little horn known as the papacy.',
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
          ref: 'SDP 112.2',
          by: 'S. N. Haskell',
          text: 'To John this transfer from paganism to the papacy is represented as a transfer of power from the dragon to the beast.',
        },
        prophecy: {
          verse: 'Daniel 8:12',
          symbol: 'The daily taken away',
          links: ['little-horn-rome', 'the-daily'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 113.2',
          by: 'S. N. Haskell',
          text: 'daily sacrifice [pagan Rome] and the transgression of desolation [the papacy] to give both the sanctuary and the host to be trodden underfoot?”',
        },
        prophecy: {
          verse: 'Daniel 8:21',
          symbol: 'The rough goat and its four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 208.2',
          by: 'S. N. Haskell',
          text: 'Although religion was subservient to the state, yet the form of religion in Rome played an important part in its history, especially in the second or papal phase.',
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
          ref: 'SDP 230.1',
          by: 'S. N. Haskell',
          text: 'As Constantinople was the representative of this northern division in his day, so later, between 527 and 565, Justinian became champion of the Catholic cause.',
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
          work: 'sdp',
          ref: 'SDP 232.2',
          by: 'S. N. Haskell',
          text: 'The loss of life was terrible in those wars for the supremacy of one creed above another, and the path to the papal crown was bloodstained.',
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
          text: 'the fountain of living waters, and 234 time when the papacy was formed, and who was the one who supported it by arms, should',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.1',
          by: 'S. N. Haskell',
          text: 'The latter, which witnessed the setting up of the papacy, is the date from which to reckon that other prophetic period, “a time and',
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
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The fully developed papacy was not the work of one nor of two years any more than the universal power of Babylon, Medo-Persia, or Greece was an immediate acquisition.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 240.2',
          by: 'S. N. Haskell',
          text: 'Truth had been proclaimed within her borders, but again the papacy rose up to do according to his will.',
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
          ref: 'SDP 245.3',
          by: 'S. N. Haskell',
          text: 'About the time that the papacy was growing into a full-fledged monarchy, recognized among nations of the earth, another power had birth.',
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
          ref: 'SDP 250.2',
          by: 'S. N. Haskell',
          text: '251 finally blending with the truth in such a manner as to form the papacy.',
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
          ref: 'SSP 5',
          by: 'S. N. Haskell',
          text: 'the Sea,”227\nThe Law of God as Changed by the Papacy,231\nThe Three Messages,260\n“I Saw a Woman Sit upon a Scarlet Colored Beast,”291',
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 53.2',
          by: 'S. N. Haskell',
          text: 'The doctrine of Him who said, “He that is greatest among you shall be your servant,” was reversed, and the papal hierarchy grew apace.',
        },
        prophecy: {
          verse: 'Revelation 2:11',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 62.1',
          by: 'S. N. Haskell',
          text: 'Those who established a state religion, replacing paganism by the papacy, were most diligent workers.',
        },
        prophecy: {
          verse: 'Revelation 2:18',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 64.1',
          by: 'S. N. Haskell',
          text: 'half a time-the three and one half years of the papal supremacy, the period covered by the message to Thyatira.',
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
          ref: 'SSP 65.1',
          by: 'S. N. Haskell',
          text: 'But as there was a day of recompense with Jezebel, so there will be with the oppressive power of the papacy.',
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
          ref: 'SSP 67.1',
          by: 'S. N. Haskell',
          text: 'Justification by faith was the doctrine which broke the power of the papacy.',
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
          text: 'The period covered by Thyatira was the era of papal persecution.',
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
          ref: 'SSP 75.2',
          by: 'S. N. Haskell',
          text: 'itself aloft like a mighty oak, the rootlets of the papacy were planted with the oak, and soon the vine encircled the tree, and',
        },
        prophecy: {
          verse: 'Revelation 3:1',
          symbol: 'The church of Sardis',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 115.2',
          by: 'S. N. Haskell',
          text: 'This was the period when Christianity was replaced by the papacy, and man was exalted as vicegerent of God on earth.',
        },
        prophecy: {
          verse: 'Revelation 6:6',
          symbol: 'The third seal: the black horse',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 120.1',
          by: 'S. N. Haskell',
          text: 'Daniel the prophet” It began with the establishment of the papacy in 538 a. d., and continued twelve hundred and sixty years, or until',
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
          ref: 'SSP 159.2',
          by: 'S. N. Haskell',
          text: 'Within the next few years every obstacle was cleared away, and the papacy had a clear road to the throne.',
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
          ref: 'SSP 161.2',
          by: 'S. N. Haskell',
          text: 'still controlled affairs; and preceding the setting up of the papacy, the eye of the Infinite One saw those who would give the last',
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
          ref: 'SSP 195.2',
          by: 'S. N. Haskell',
          text: 'The power which trod the people of God under foot for twelve hundred and sixty years was the papacy.',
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
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'The organization of the order of Jesuits, in reality a papacy of the papacy, sent into the world a body of active workers, shrewd',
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
          ref: 'SSP 203.1',
          by: 'S. N. Haskell',
          text: 'Not only was the reign of papal tyranny at an end, but the power of the monarchy was shaken; and the vast army of',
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
          ref: 'SSP 214.1',
          by: 'S. N. Haskell',
          text: 'the Saviour; and in its modified form, known as the papacy, held the church of God in bondage for twelve hundred and sixty years.',
        },
        prophecy: {
          verse: 'Revelation 12:9',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 217.1',
          by: 'S. N. Haskell',
          text: 'The days of papal tyranny and persecution are shown when the “woman” was in the wilderness for twelve hundred and sixty years; and the',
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
          ref: 'SSP 228.1',
          by: 'S. N. Haskell',
          text: 'This plucking up of three horns to give place to the papacy, the seventh head, is. made clear in the seventh chapter of Daniel.',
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
          ref: 'SSP 230.3',
          by: 'S. N. Haskell',
          text: 'Daniel 7:25 [Catholic Trans.]\n Hosea 4:17-19.',
        },
        prophecy: {
          verse: 'Revelation 13:6',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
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
          ref: 'SSP 240.1',
          by: 'S. N. Haskell',
          text: 'The professed Protestant nation is imitating the papal power of Rome, thus forming the image to the beast.',
        },
        prophecy: {
          verse: 'Revelation 13:12',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 243.2',
          by: 'S. N. Haskell',
          text: 'is worn on the insignia of the head of the papal hierarchy, is given, that men may be left without excuse.',
        },
        prophecy: {
          verse: 'Revelation 13:16',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 257.2',
          by: 'S. N. Haskell',
          text: 'This is the papacy renewed, the making of an image to the beast.',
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
          ref: 'SSP 259.1',
          by: 'S. N. Haskell',
          text: 'commandment is the only one of the decalogue that the papacy has really thought to change, and those who in the face of light',
        },
        prophecy: {
          verse: 'Revelation 14:9',
          symbol: 'The third angel',
          links: ['third-angel'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 283.2',
          by: 'S. N. Haskell',
          text: 'Paganism (the dragon), the papacy (the beast), and fallen Protestantism (the false prophet), join hands.',
        },
        prophecy: {
          verse: 'Revelation 16',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 298.1',
          by: 'S. N. Haskell',
          text: 'the empire, it was still the ruling principle; during the papacy, the seventh, it disappeared to all outward appearances, but was nevertheless the controlling',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 298.2',
          by: 'S. N. Haskell',
          text: 'Reformation, when the whore was hated by the horns, the papacy was crushed; but in the last days the principles of paganism as shown',
        },
        prophecy: {
          verse: 'Revelation 17:11',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 300.1',
          by: 'S. N. Haskell',
          text: 'with the government of Rome, and was known as the papacy, God called her Babylon the Great, the Mother of Harlots, He showed by',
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
          ref: 'SSTR 1.1',
          by: 'James White',
          text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 10.4',
          by: 'James White',
          text: '‘The public devotion of the age was impatient to exalt the saints and martyrs of the Catholic church on the altars of Diana and Hercules.',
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
          work: 'sstr',
          ref: 'SSTR 29.1',
          by: 'James White',
          text: 'images first brought the spiritual and temporal powers of the pope and of the emperor into violent collision; and, by conferring on the pope',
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
          text: '“We have passed the period, in the political history of the world, when the western empire was extinguished; and the way was thereby opened for the exaltation of the papacy.',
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
          work: 'sstr',
          ref: 'SSTR 42.3',
          by: 'James White',
          text: 'attacks, grievously to afflict an idolatrous church, of which the pope was the head.',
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
          ref: 'PREX2 132.1',
          by: 'Josiah Litch',
          text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 142.1',
          by: 'Josiah Litch',
          text: '‘The public devotion of the age was impatient to exalt the saints and martyrs of the Catholic church on the altars of Diana and Hercules.',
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
          ref: 'PREX2 160.2',
          by: 'Josiah Litch',
          text: 'images first brought the spiritual and temporal powers of the pope and of the emperor into violent collision; and, by conferring on the pope',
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
          text: '“We have passed the period, in the political history of the world, when the western empire was extinguished; and the way was thereby opened for the exaltation of the papacy.',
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
          work: 'prex2',
          ref: 'PREX2 173.3',
          by: 'Josiah Litch',
          text: 'attacks, grievously to afflict an idolatrous church, of which the pope was the head.',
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
          work: 'mwv2',
          ref: 'MWV2 115.4',
          by: 'William Miller',
          text: 'The last three trumpets will claim our attention in 116 this discourse; the first four having their accomplishment under Rome Pagan; to the last three under Rome Papal.',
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
          text: 'third part of the governments or kingdoms of which the Papal beast had the control, which was true in the end.',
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
          ref: 'PSC 160.1',
          by: 'Josiah Litch',
          text: 'hundred and sixty years; that is, during the reign of popery.',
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
          ref: 'APEC 114.4',
          by: 'Josiah Litch',
          text: 'Like the Pope of Rome, the Turkish Sultan has exercised supreme power, both civil and ecclesiastical, throughout his dominions.',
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
          ref: 'SOT1 255.3',
          by: 'Alexander Keith',
          text: 'the Milvian bridge, already possessed two quarters of Rome, the Vatican and the Janiculum, which are separated by the Tiber from the rest of',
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
          ref: 'SOT1 264.3',
          by: 'Alexander Keith',
          text: 'He revered the monastic and episcopal characters ; and the silence of the Catholics attests the toleration which they enjoyed.”†',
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
          ref: 'SOT1 272.7',
          by: 'Alexander Keith',
          text: 'the way was thereby opened for the exaltation of the papacy.',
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
          ref: 'SOT1 305.2',
          by: 'Alexander Keith',
          text: 'And at the time of the end, the Saracens, and afterwards the Turks, came against an apostate and idolatrous church, headed by the pope, who magnified himself above all.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "The papacy is the office and government of the bishop of Rome as head of the Catholic Church. From Leo I in the 440s the popes claimed authority over the whole church as successors of Peter; as the western empire fell they became the chief power in Rome, and from 756 they ruled the Papal States in central Italy. At its medieval height under Gregory VII and Innocent III the papacy claimed authority over kings. The Reformation took much of northern Europe from it, the French Revolution's armies took the pope prisoner in 1798, and in 1870 the kingdom of Italy took Rome and ended the popes' temporal rule.",
    references: [
      {
        title: 'Papacy',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Papacy',
        read: '2026-12-21',
        note: 'Backs the context of The papacy, c. 440 AD–1870 AD.',
      },
      {
        title: 'Papal States',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Papal_States',
        read: '2026-12-21',
        note: 'Backs the context of The papacy, c. 440 AD–1870 AD.',
      },
      {
        title: 'papacy',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/papacy',
        read: '2026-12-21',
        note: 'Backs the context of The papacy, c. 440 AD–1870 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'attila-balkans-447',
    name: 'Attila ravages Thrace',
    kind: 'invasion',
    when: {
      from: {
        year: 441,
        era: 'AD',
      },
      to: {
        year: 447,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 17.3',
          by: 'James White',
          text: 'From the Hellespont to Thermophlae, and the suburbs of Constantinople, he ravaged, without resistance and without mercy, the provinces of Thrace and Macedonia.',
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
          ref: 'PREX2 148.4',
          by: 'Josiah Litch',
          text: 'From the Hellespont to Thermopylæ, and the suburbs of Constantinople, he ravaged, without resistance and without mercy, the provinces of Thrace and Macedonia.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 247.3',
          by: 'Alexander Keith',
          text: 'From the Hellespont to Thermopylæ, and the suburbs of Constantinople, he ravaged, without resistance and without mercy, the provinces of Thrace and Macedonia.',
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
          ref: 'SOT1 275.2',
          by: 'Alexander Keith',
          text: 'first campaign, another army advanced from the Euphrates to the Thracian Bosphorus ; Chalcedon surrendered after a long siege, and a Persian camp was',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      "In 441-442 and again in 447 Attila's Huns invaded the eastern empire's Balkan provinces, destroying cities along the Danube and through Thrace, and in 447, after an earthquake had thrown down part of the walls of Constantinople, they reached the outskirts of the capital, which the prefect hastily rebuilt. The emperor Theodosius II bought peace with a large payment and a yearly tribute of over two thousand pounds of gold, and gave up a strip of land south of the Danube. The Balkan provinces were left wasted, and Attila turned west to Gaul in 451.",
    references: [
      {
        title: 'Attila',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Attila',
        read: '2026-12-21',
        note: 'Backs the context of Attila ravages Thrace, 441 AD–447 AD.',
      },
      {
        title: 'Treaty of Anatolius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Treaty_of_Anatolius',
        read: '2026-12-21',
        note: 'Backs the context of Attila ravages Thrace, 441 AD–447 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'anglo-saxons',
    name: 'Anglo-Saxons',
    kind: 'power',
    when: {
      from: {
        year: 450,
        era: 'AD',
      },
      to: {
        year: 1066,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 63.1',
          by: 'Uriah Smith',
          text: 'follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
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
          text: 'Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
        },
        prophecy: {
          verse: 'Daniel 7:7',
          symbol: 'The fourth beast with ten horns',
          links: ['beast-fourth', 'ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 72.1',
          by: 'S. N. Haskell',
          text: 'It was in England that the first Anglo-Saxon branches of Protestantism had birth, and it was because of lack of freedom in the mother',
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
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time, or a',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      'The Angles, Saxons and Jutes were Germanic peoples from northern Germany and Denmark who settled in Britain from the middle of the fifth century, after the Roman legions had left. They drove the Britons west and set up kingdoms such as Kent, Wessex, Mercia and Northumbria, which were converted to Christianity from 597. Unified into England in the tenth century, their rule ended with the Norman conquest of 1066.',
    references: [
      {
        title: 'Anglo-Saxons',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Anglo-Saxons',
        read: '2026-12-21',
        note: 'Backs the context of Anglo-Saxons, c. 450 AD–1066 AD.',
      },
      {
        title: 'Anglo Saxon',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Anglo-Saxon',
        read: '2026-12-21',
        note: 'Backs the context of Anglo-Saxons, c. 450 AD–1066 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'honoria',
    name: 'Honoria and Attila',
    kind: 'other',
    when: {
      from: {
        year: 450,
        era: 'AD',
      },
      to: {
        year: 452,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 156.1',
          by: 'S. N. Haskell',
          text: 'Rome was the next point of attack, but the city escaped the hand of Attila, its salvation being purchased by the gift of the princess Honoria, with an immense dowry.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 20.1',
          by: 'James White',
          text: 'The barbarian monarch listened with favorable, and even respectful attention; and the deliverance of Italy was purchased by the immense ransom, or dowry, of the princess Honoria.’',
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
          ref: 'PREX2 151.1',
          by: 'Josiah Litch',
          text: 'The barbarian monarch listened with favorable, and oven respectful attention; and the deliverance of Italy was purchased by the immense ransom, or dowry, of the princess Honoria.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 249.2',
          by: 'Alexander Keith',
          text: 'The barbarian monarch listened with favourable, and even respectful attention ; and the deliverance of Italy was purchased by the immense ransom, or dowry, of the princess Honoria.”*',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Justa Grata Honoria, sister of the western emperor Valentinian III, was disgraced for an affair and betrothed against her will to a senator. In 450 she sent her ring to Attila asking for his help, and he claimed her as his bride with half the western empire as dowry, a pretext for his invasions of Gaul and Italy. She was never handed over, and her fate after 450 is unknown.',
    references: [
      {
        title: 'Justa Grata Honoria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Justa_Grata_Honoria',
        read: '2026-12-21',
        note: 'Backs the context of Honoria and Attila, 450 AD–452 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Haskell writes that the city escaped Attila, its salvation purchased by the gift of the princess Honoria with an immense dowry (SSP 156.1).',
        reference:
          'Honoria was never given to Attila; his withdrawal from Italy in 452 is put down to famine and disease in his army and the embassy of Pope Leo.',
      },
    ],
  },
  {
    id: 'chalcedon',
    name: 'Council of Chalcedon',
    kind: 'council',
    when: {
      from: {
        year: 451,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 257.1',
          by: 'Uriah Smith',
          text: 'the satisfaction of the pope, and the establishment of the Council of Chalcedon, an orthodox treaty, reluctantly signed by the dying Anastasius, and more',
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
          work: 'keith-signs',
          ref: 'SOT1 275.2',
          by: 'Alexander Keith',
          text: 'army advanced from the Euphrates to the Thracian Bosphorus ; Chalcedon surrendered after a long siege, and a Persian camp was maintained for ten',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'The Council of Chalcedon, near Constantinople, met in 451 under the emperor Marcian and defined that Christ is one person in two natures, divine and human, following the Tome of Pope Leo I. It also gave the see of Constantinople rank next to Rome. The Monophysite churches of Egypt and Syria rejected it, a division that weakened the empire before the Arab conquests.',
    references: [
      {
        title: 'Council of Chalcedon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Council_of_Chalcedon',
        read: '2026-12-21',
        note: 'Backs the context of Council of Chalcedon, 451 AD.',
      },
      {
        title: 'Council of Chalcedon',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Council-of-Chalcedon',
        read: '2026-12-21',
        note: 'Backs the context of Council of Chalcedon, 451 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'chalons-451',
    name: 'Battle of the Catalaunian Plains',
    kind: 'battle',
    when: {
      from: {
        year: 451,
        era: 'AD',
        date: '06-20',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 15.2',
          by: 'James White',
          text: '451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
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
          ref: 'PREX2 146.3',
          by: 'Josiah Litch',
          text: '451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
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
          work: 'keith-signs',
          ref: 'SOT1 245.4',
          by: 'Alexander Keith',
          text: '451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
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
          ref: 'SOT1 248.2',
          by: 'Alexander Keith',
          text: 'The nations from the Volga to the Atlantic were assembled on the plain of Chalons.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In June 451, in Champagne in Gaul, the Roman general Aetius with the Visigoths under Theodoric I and other allies fought Attila's army in one of the bloodiest battles of the age. The Visigothic king was killed, but Attila was held and withdrew from Gaul. Aetius, the last great general of the West, was murdered by Valentinian III in 454.",
    references: [
      {
        title: 'Battle of the Catalaunian Plains',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_the_Catalaunian_Plains',
        read: '2026-12-21',
        note: 'Backs the context of Battle of the Catalaunian Plains, 451 AD.',
      },
      {
        title: 'Battle of Chalons',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Chalons',
        read: '2026-12-21',
        note: 'Backs the context of Battle of the Catalaunian Plains, 451 AD.',
      },
    ],
    differs: [],
    landmark: 'attila-gaul-451',
  },
  {
    id: 'italy-452',
    name: 'Attila invades Italy',
    kind: 'invasion',
    when: {
      from: {
        year: 452,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 518.2',
          by: 'Uriah Smith',
          text: 'Tetzel, the indulgence-peddler, swelled and bellowed with wrath, and Pope Leo roared with rage; but all in vain.',
        },
        prophecy: {
          verse: 'Revelation 12:13',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 156.1',
          by: 'S. N. Haskell',
          text: 'Aquileia, the richest and most populous city of the Adriatic, fell, and the succeeding generation could scarcely discover the ruins, so complete was the overthrow.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 19.2',
          by: 'James White',
          text: 'He passed the Alps, invaded Italy, and besieged Aquileia with an innumerable host of barbarians.',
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
          ref: 'PREX2 150.2',
          by: 'Josiah Litch',
          text: 'He passed the Alps, invaded Italy, and besieged Aquileia with an innumerable 151 host of barbarians.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 226.3',
          by: 'Alexander Keith',
          text: 'strongly guarded by troops and intrenchments ; the siege of Aquileia, and the conquest of the provinces of Austria and Venetia, appear to have',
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
          ref: 'SOT1 248.4',
          by: 'Alexander Keith',
          text: 'He passed the Alps, invaded Italy, and besieged Aquileia with an innumerable host of barbarians.—The succeeding generation could scarcely discover the ruins of Aquileia.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In 452 Attila crossed the Alps into Italy, besieged and destroyed Aquileia, whose people fled to the lagoons where Venice would rise, and took Milan and Pavia. An embassy including Pope Leo I met him by the Mincio, and he withdrew, his army weakened by famine and disease. Later tradition made Leo's persuasion the cause.",
    references: [
      {
        title: 'Attila',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Attila',
        read: '2026-12-21',
        note: 'Backs the context of Attila invades Italy, 452 AD.',
      },
      {
        title: 'Aquileia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Aquileia',
        read: '2026-12-21',
        note: 'Backs the context of Attila invades Italy, 452 AD.',
      },
    ],
    differs: [],
    landmark: 'attila-italy-452',
  },
  {
    id: 'sack-of-rome-455',
    name: 'The Vandals sack Rome',
    kind: 'fall',
    when: {
      from: {
        year: 455,
        era: 'AD',
        date: '06-02',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'The pillage lasted fourteen days and nights; and all that yet remained of public or private wealth, of sacred or profane treasure, was diligently',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 242.2',
          by: 'Alexander Keith',
          text: 'The pillage lasted fourteen days and nights; and all that yet remained of public and private wealth, of sacred or profane treasure, was diligently transported to the vessels of Genseric.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'After the murder of Valentinian III in 455, Genseric sailed to Rome, and on 2 June his Vandals entered the city unopposed. Pope Leo I persuaded him to spare the people from slaughter and burning, but for fourteen days the Vandals plundered it thoroughly, carrying off treasures, among them those Titus had taken from Jerusalem, and thousands of captives, including the empress Eudoxia and her daughters. From this sack the word vandalism was later coined.',
    references: [
      {
        title: 'Sack of Rome (455)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sack_of_Rome_(455)',
        read: '2026-12-21',
        note: 'Backs the context of The Vandals sack Rome, 455 AD.',
      },
      {
        title: 'Sack of Rome 455',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Sack-of-Rome-455',
        read: '2026-12-21',
        note: 'Backs the context of The Vandals sack Rome, 455 AD.',
      },
    ],
    differs: [],
    landmark: 'genseric-455',
  },
  {
    id: 'ricimer',
    name: 'Ricimer and the last western emperors',
    kind: 'other',
    when: {
      from: {
        year: 456,
        era: 'AD',
      },
      to: {
        year: 472,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 254.3',
          by: 'Alexander Keith',
          text: 'the abuses which he endeavoured to suppress; and the patrician Ricimer impelled the inconstant passions of the barbarians against a prince whom he esteemed',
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
          text: 'strongly reproached them with their treatment of the two emperors, Anthemius and Nepos, whom the East had successively',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Ricimer, a general of Suevic and Visigothic royal blood, was the real master of the western empire from 456 to his death in 472. Unable as a barbarian and an Arian to take the throne himself, he made and unmade emperors: he deposed Avitus, raised and then killed Majorian, set up Libius Severus, accepted Anthemius sent from Constantinople, and in 472 besieged Rome, killed Anthemius and made Olybrius emperor. He died a few weeks later, and the West had only four years more of emperors.',
    references: [
      {
        title: 'Ricimer',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ricimer',
        read: '2026-12-21',
        note: 'Backs the context of Ricimer and the last western emperors, 456 AD–472 AD.',
      },
      {
        title: 'Anthemius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Anthemius',
        read: '2026-12-21',
        note: 'Backs the context of Ricimer and the last western emperors, 456 AD–472 AD.',
      },
      {
        title: 'Olybrius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Olybrius',
        read: '2026-12-21',
        note: 'Backs the context of Ricimer and the last western emperors, 456 AD–472 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'majorian-leo',
    name: 'The fleets against Genseric (Majorian and Leo)',
    kind: 'battle',
    when: {
      from: {
        year: 460,
        era: 'AD',
      },
      to: {
        year: 468,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 254.1',
          by: 'Uriah Smith',
          text: 'have reference to the desperate efforts which were made to dispossess Genseric of the sovereignty of the seas, the first by Majorian, the second',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        cites: 'Clarke',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 458.1',
          by: 'Uriah Smith',
          text: 'To cope with this sea monarch, the Roman emperor, Majorian, made extensive naval preparations.',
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
          ref: 'DAR 463.4',
          by: 'Uriah Smith',
          text: 'decree, to the emperor, Zeno, the son-in-law and successor of Leo, who had lately been restored, after a short rebellion, to the Byzantine throne.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Litch',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 518.2',
          by: 'Uriah Smith',
          text: 'Tetzel, the indulgence-peddler, swelled and bellowed with wrath, and Pope Leo roared with rage; but all in vain.',
        },
        prophecy: {
          verse: 'Revelation 12:13',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 12.1',
          by: 'James White',
          text: 'vessels, was collected in the secure and capacious harbor of Carthagena in Spain.',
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
          ref: 'SSTR 25.2',
          by: 'James White',
          text: 'to the emperor Zeno, the son in-law and successor of Leo, who had lately been restored, after a short rebellion, to the Byzantine throne.',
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
          ref: 'PREX2 143.2',
          by: 'Josiah Litch',
          text: 'vessels, was collected in the secure and capacious harbor of Carthagena in Spain.',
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
          ref: 'PREX2 156.2',
          by: 'Josiah Litch',
          text: 'decree, to the emperor Zeno, the son-in-law and successor of Leo, who had lately been restored, after a short rebellion, to the Byzantine throne.',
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
          ref: 'SOT1 239.2',
          by: 'Alexander Keith',
          text: 'The vessels which the Vandals found in the harbour of Carthagena might easily transport them to the isles of Majorca or Minorca, where the',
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
          ref: 'SOT1 254.2',
          by: 'Alexander Keith',
          text: '“The emperor Majorian, like the weakest of his predecessors, was reduced to the disgraceful expedient of substituting barbarian auxiliaries in the place of his',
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
          text: 'decree, to the emperor Zeno, the son-in-law and successor of Leo, who had lately been restored, after a short rebellion, to the Byzantine throne.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Two great efforts were made to break the Vandal hold on the sea. The western emperor Majorian gathered a fleet in Spain in 460, but Genseric's agents burned or seized it in the harbor of Cartagena. In 468 the eastern emperor Leo I sent an immense fleet under Basiliscus, at a cost that emptied his treasury, but Genseric's fireships destroyed it off Cape Bon. The Vandals kept Africa and the islands until Justinian.",
    references: [
      {
        title: 'Majorian',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Majorian',
        read: '2026-12-21',
        note: 'Backs the context of The fleets against Genseric (Majorian and Leo), 460 AD–468 AD.',
      },
      {
        title: 'Battle of Cape Bon (468)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Cape_Bon_(468)',
        read: '2026-12-21',
        note: 'Backs the context of The fleets against Genseric (Majorian and Leo), 460 AD–468 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'zeno',
    name: 'Zeno, emperor of the East',
    kind: 'reign',
    when: {
      from: {
        year: 474,
        era: 'AD',
      },
      to: {
        year: 491,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 132.1',
          by: 'Uriah Smith',
          text: 'Meanwhile Zeno, the emperor of the East, and friend of the pope, was anxious to drive Odoacer out of Italy (Machiavelli, p. 6), a',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Machiavelli',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 463.4',
          by: 'Uriah Smith',
          text: 'epistle was addressed, by their unanimous decree, to the emperor, Zeno, the son-in-law and successor of Leo, who had lately been restored, after a',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Litch',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 158.2',
          by: 'S. N. Haskell',
          text: 'Zeno, ruler of the MarginI have set the point of the sword against all their gates, that their heart may faint, and their ruins',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 25.2',
          by: 'James White',
          text: 'epistle was addressed, by their unanimous decree, to the emperor Zeno, the son in-law and successor of Leo, who had lately been restored, after',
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
          ref: 'PREX2 156.2',
          by: 'Josiah Litch',
          text: 'epistle was addressed, by their unanimous decree, to the emperor Zeno, the son-in-law and successor of Leo, who had lately been restored, after a',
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
          ref: 'SOT1 262.3',
          by: 'Alexander Keith',
          text: 'epistle was addressed, by their unanimous decree, to the emperor Zeno, the son-in-law and successor of Leo, who had lately been restored, after a',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Zeno was an Isaurian general who became eastern Roman emperor in 474, was driven out by a revolt and returned in 476. In that year Odoacer, having deposed the last western emperor, sent him the imperial regalia. To rid the Balkans of the Ostrogoths, Zeno sent Theodoric to take Italy from Odoacer in 488. His edict of union, the Henotikon of 482, tried to reconcile the parties over Christ's natures and led to a schism with Rome.",
    references: [
      {
        title: 'Zeno (emperor)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Zeno_(emperor)',
        read: '2026-12-21',
        note: 'Backs the context of Zeno, emperor of the East, 474 AD–491 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'fall-of-the-west-476',
    name: 'The end of the western empire',
    kind: 'fall',
    when: {
      from: {
        year: 476,
        era: 'AD',
        date: '09-04',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 60.1',
          by: 'Uriah Smith',
          text: 'Roman empire into ten parts was not accomplished previous to A. D. 476; consequently the kingdom of God could not have been set up',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 129.3',
          by: 'Uriah Smith',
          text: 'He took the throne of Italy, according to Gibbon (Decline and Fall of the Roman 130 Empire, Vol. III, pp. 510, 515), in 476.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 252.4',
          by: 'Uriah Smith',
          text: 'The barbarians of the North now began their incursions, and extended their conquests till the imperial power of the West expired in A. D. 476.',
        },
        prophecy: {
          verse: 'Daniel 11:29',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 463.2',
          by: 'Uriah Smith',
          text: 'Bishop Newton remarks that the last emperor of Western Rome was Momyllus, who in derision was called Augustulus, or the “diminutive Augustus.”',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        cites: 'Newton',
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
          work: 'ssp',
          ref: 'SSP 155.1',
          by: 'S. N. Haskell',
          text: 'He lived to see the final extinction of the Roman Empire of the West in 476.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 192.1',
          by: 'S. N. Haskell',
          text: 'The barbarians in 476 left Rome in a divided state.',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 296.2',
          by: 'S. N. Haskell',
          text: 'it. The ten divisions were formed before  a. d. 476. Between a. d. 533, when Justinian published his decree, recognizing the',
        },
        prophecy: {
          verse: 'Revelation 17:10',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
        dated: {
          words: 'a. d. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 23.1',
          by: 'James White',
          text: 'Attila,] ‘nine emperors had successively disappeared; and the son of Orestes, a youth recommended only by his beauty, would be the least entitled to',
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
          text: '“‘Extinction of the western empire, A. D. 476 or A. D. 479.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 154.1',
          by: 'Josiah Litch',
          text: 'Attila,) ‘nine emperors had successively disappeared; and the son of Orestes, a youth recommended only by his beauty, would be the least entitled to',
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
          text: '“‘Extinction of the western empire, A. D. 476, or A. D. 479.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.18',
          by: 'James White',
          text: '4th Trumpet—The extinction of the Western Empire, under Odoacer, a. d.',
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
          ref: 'SOT1 257.2',
          by: 'Alexander Keith',
          text: '“ nine emperors had successively disappeared; and the son of Orestes, a youth recommended only by his beauty, would be the least entitled to',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'In 475 the general Orestes set his young son Romulus on the western throne, nicknamed Augustulus, the little Augustus. In 476 the barbarian troops in Italy, refused a third of the land, rose under Odoacer, killed Orestes, and on 4 September 476 deposed Romulus, sending him to live in Campania. Odoacer sent the imperial insignia to Constantinople; no emperor reigned in the West after him, and the date is taken as the end of the western Roman empire.',
    references: [
      {
        title: 'Fall of the Western Roman Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fall_of_the_Western_Roman_Empire',
        read: '2026-12-21',
        note: 'Backs the context of The end of the western empire, 476 AD.',
      },
      {
        title: 'Romulus Augustulus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Romulus_Augustulus',
        read: '2026-12-21',
        note: 'Backs the context of The end of the western empire, 476 AD.',
      },
      {
        title: 'fall of Rome',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/fall-of-Rome',
        read: '2026-12-21',
        note: 'Backs the context of The end of the western empire, 476 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'odoacer',
    name: 'Odoacer',
    kind: 'reign',
    when: {
      from: {
        year: 476,
        era: 'AD',
      },
      to: {
        year: 493,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 129.3',
          by: 'Uriah Smith',
          text: 'Odoacer, the leader of the Heruli, was the first of the barbarians who reigned over the Romans.',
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
          ref: 'DAR 254.4',
          by: 'Uriah Smith',
          text: 'of the West ceased through the conquest of Rome by Odoacer.',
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
          ref: 'DAR 463.2',
          by: 'Uriah Smith',
          text: 'We understand that this trumpet symbolizes the career of Odoacer, the barbarian monarch who was so intimately connected with the downfall of Western Rome.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 158.2',
          by: 'S. N. Haskell',
          text: 'was refused, they united their forces under the leadership of Odoacer, the son of a barbarian, who had himself followed the great leader of',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 25.2',
          by: 'James White',
          text: 'But Odoacer resolved to abolish that useless and expensive office; and 26 such is the weight of antique prejudice, that it required some boldness',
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
          ref: 'PREX2 156.2',
          by: 'Josiah Litch',
          text: 'But Odoacer resolved to abolish that useless and expensive office; and such is the weight of antique prejudice, that it required some boldness and',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.18',
          by: 'James White',
          text: '4th Trumpet—The extinction of the Western Empire, under Odoacer, a. d.',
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
          ref: 'SOT1 255.4',
          by: 'Alexander Keith',
          text: 'patient Romans were insensibly prepared to acknowledge the royalty of Odoacer and his barbaric successors.”*',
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
          ref: 'SOT1 261.2',
          by: 'Alexander Keith',
          text: 'demand; and his refusal was favourable to the ambition of Odoacer, a bold barbarian, who assured his fellow-soldiers that if they dared to associate',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Odoacer was a Germanic officer in the Roman army who led the barbarian troops in Italy in revolt in 476. He deposed the boy emperor Romulus Augustulus, sent the imperial regalia to Constantinople and ruled Italy as king, nominally under the eastern emperor; this is the usual date for the end of the western empire. An Arian, he let the Catholic church be but interfered in the papal election of 483. Theodoric the Ostrogoth defeated him and killed him with his own hand at Ravenna in 493.',
    references: [
      {
        title: 'Odoacer',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Odoacer',
        read: '2026-12-21',
        note: 'Backs the context of Odoacer, 476 AD–493 AD.',
      },
      {
        title: 'Odoacer',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Odoacer',
        read: '2026-12-21',
        note: 'Backs the context of Odoacer, 476 AD–493 AD.',
      },
    ],
    differs: [],
    landmark: 'odoacer-476',
  },
];
