import type { NamedRecord } from './schema.ts';

/** The records of history from Augustus to the fall of the western empire in 476. */
export const empire: ReadonlyArray<NamedRecord> = [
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
        ref: 'DAR 240.2',
        names: 'Janus',
        text: 'In his reign, the temple of Janus was for the third time shut since the foundation of Rome, signifying that all the world was',
      },
    ],
    context:
      'The doors of the shrine of Janus in the Roman Forum stood open in war and were shut when Rome was at peace everywhere. Tradition said they had been shut only twice before Augustus, who closed them three times, first in 29 BC. Christian writers like Orosius linked this peace with the birth of Christ.',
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
        ref: 'DAR 238.2',
        names: 'Augustus',
        text: 'Cleopatra afterward joined herself to Antony, the enemy of Augustus Caesar, and exerted her whole power against Rome.',
      },
      {
        ref: 'DAR 239.4',
        names: 'Augustus',
        text: 'Augustus Caesar succeeded his uncle, Julius, by whom he had been adopted as his successor.',
      },
      {
        ref: 'DAR 239.5',
        names: 'Caesar Augustus',
        text: 'in those days, that there went out a decree from Caesar Augustus, that all the world should be taxed.”',
      },
      {
        ref: 'DAR 240.1',
        names: 'Augustus',
        text: 'The St. Louis Globe Democrat, as quoted in Current Literature for July, 1895, says: “Augustus Caesar was not the public benefactor he is represented.',
      },
      {
        ref: 'DAR 240.2',
        names: 'Augustus',
        text: 'a “few days” to the distant gaze of the prophet, Augustus died, not in anger nor in battle, but peacefully in his bed, at',
      },
      {
        ref: 'DAR 240.4',
        names: 'Augustus',
        text: 'Tiberius Caesar next appeared after Augustus Caesar on the Roman throne.',
      },
      {
        ref: 'DAR 241.2',
        names: 'Augustus',
        text: '“During the remainder of the life of Augustus, he [Tiberius] behaved with great prudence and ability, concluding a war with the Germans in such',
      },
      {
        ref: 'DAR 243.2',
        names: 'Augustus',
        text: 'from his elevation to the throne to reign jointly with Augustus, his step-father, in August, A. D. 12.',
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
        ref: 'DAR 244.2',
        names: 'Augustus',
        text: 'noticed, who successively ruled over the Roman empire; namely, Julius, Augustus, and Tiberius Caesar.',
      },
      {
        ref: 'DAR 247.1',
        names: 'Augustus',
        text: 'Mark Antony, Augustus Caesar, and Lepidus constituted the Triumvirate which had sworn to avenge the death of Julius Caesar.',
      },
      {
        ref: 'DAR 248.1',
        names: 'Caesar Augustus',
        text: 'Caesar Augustus, on the other hand, displayed less pomp but more utility.',
      },
      {
        ref: 'DAR 248.3',
        names: 'Caesar',
        text: 'The world was the stake for which these stern warriors, Antony and 249 Caesar, now played.',
      },
      {
        ref: 'DAR 249.3',
        names: 'Caesar',
        text: 'Secondly, the land army, disgusted with the infatuation of Antony, went over to Caesar, who received them with open arms.',
      },
      {
        ref: 'DAR 250.1',
        names: 'Caesar',
        text: 'Antony and Caesar were formerly in alliance.',
      },
      {
        ref: 'DAR 250.3',
        names: 'Octavianus',
        text: 'on the reducing of that country, and the return of Octavianus [Caesar] and his army from thence, that the value of money fell one',
      },
      {
        ref: 'SDP 208.2',
        names: 'Augustus',
        text: 'The very name Augustus, which was applied to a long line of emperors, meant divine.',
      },
      {
        ref: 'SDP 213.2',
        names: 'Octavius',
        text: 'Egyptian darkness, cast himself upon his own sword and died; Octavius, an adopted son of Julius Cæsar, alone remained.',
      },
      {
        ref: 'SDP 214.1',
        names: 'Augustus',
        text: 'Thus was Cæsar Augustus, the raiser of taxes, brought to the head of the fourth kingdom.',
      },
      {
        ref: 'SDP 214.3',
        names: 'Augustus',
        text: 'be taxed in obedience to the command of this same Augustus, was born a Saviour, even Christ the Lord.',
      },
      {
        ref: 'SDP 215.3',
        names: 'Augustus',
        text: 'All that the sacred record gives concerning Augustus, the man who held universal sway, is that he was a raiser of taxes when the',
      },
      {
        ref: 'SDP 215.4',
        names: 'Augustus',
        text: 'might set free the captives of the Lord, so Cæsar Augustus is made the agent for the fulfillment of God’s',
      },
      {
        ref: 'SDP 216.1',
        names: 'Augustus',
        text: 'Most of the life of the Saviour was spent during the reign of Tiberius, the successor of Augustus, whom Gabriel described to Daniel as a “vile person.”',
      },
      {
        ref: 'SDP 227.2',
        names: 'Octavius',
        text: '228 three hundred and sixty years, “a time,” after the victory of Octavius over Antony at Actium, which placed him as sole ruler on the Roman throne.',
      },
      {
        ref: 'SSP 214.1',
        names: 'Augustus',
        text: '“There appeared another wonder in heaven;” it was the opposing power of Satan embodied in the ruling monarchy of earth-the empire of Rome, with Cæsar Augustus at its head.',
      },
      {
        ref: 'SSP 242.2',
        names: 'Augustus',
        text: 'eye of the government as truly as the enrollment of Augustus Cæsar, the taxgatherer of Rome, brought the parents of Jesus to the attention',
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
        title: 'Augustus',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Augustus-Roman-emperor',
        read: '2026-12-21',
        note: 'Backs the context of Augustus Caesar, 27 BC–14 AD, but for what it says of 31, which the part read does not give.',
      },
    ],
    differs: [],
  },
  {
    id: 'agrippa',
    name: 'Marcus Agrippa',
    kind: 'person',
    when: {
      from: {
        year: 63,
        era: 'BC',
      },
      to: {
        year: 12,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        ref: 'DAR 240.4',
        names: 'Agrippa',
        text: 'to wear the purple of Rome and the nomination was given to Agrippa, a very virtuous and much-respected Roman citizen.',
      },
    ],
    context:
      "Marcus Vipsanius Agrippa was the general and friend of Octavian, later Augustus, and commanded his fleet at Actium in 31 BC. He married Augustus's daughter Julia and shared his powers as his likely successor, but died in 12 BC. Tiberius, who had first been married to Agrippa's daughter, was then made to marry Julia.",
    references: [
      {
        title: 'Marcus Vipsanius Agrippa',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Marcus_Vipsanius_Agrippa',
        read: '2026-12-21',
        note: 'Backs the context of Marcus Agrippa, c. 63 BC–12 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'alans',
    name: 'The Alans',
    kind: 'power',
    when: {
      from: {
        year: 1,
        era: 'AD',
      },
      to: {
        year: 429,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        ref: 'SSTR 7.1',
        names: 'Alani',
        text: 'Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in their new seats, added their active',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Alani',
        text: 'Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in their new seats, added their active',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 228.3',
        names: 'Alani',
        text: 'recalled; and a numerous body of the cavalry of the Alani was persuaded to engage in the service of the emperor, who anxiously expected',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Alani',
        text: 'Burgundians, formed the strength of this mighty host; but the Alani, who had found an hospitable reception in their new seats, added their active',
      },
      {
        ref: 'SOT1 231.7',
        names: 'Alani',
        text: 'This memorable passage of the Suevi, the Vandals, the Alani, and the Burgundians, who never afterwards retreated, may be considered as the fall of',
      },
      {
        ref: 'SOT1 254.2',
        names: 'Alani',
        text: 'Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria, (PIEDMONT,) and their formidable strength was balanced by',
      },
      {
        ref: 'SOT1 260.5',
        names: 'Alani',
        text: 'promiscuous multitude the names of the Heruli, the Scyrri, the Alani, the Turcilingi, and the Rugians, appear to have predominated.',
      },
    ],
    context:
      'The Alans were an Iranian nomad people of the steppe north of the Black Sea, named by Roman writers in the first century. When the Huns broke the Goths around 375, many Alans moved west with the Germanic tribes. They crossed the Rhine in 406 with the Vandals and Suebi. Some settled in Gaul, and others went on with the Vandals to Spain and North Africa.',
    references: [
      {
        title: 'Alans',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Alans',
        read: '2026-12-21',
        note: 'Backs the context of The Alans, c. 1 AD–429 AD.',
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
        ref: 'DAR 241.2',
        names: 'Varus and his legions',
        text: 'After the defeat of Varus and his legions, he was sent to check the progress of the victorious Germans, and acted in that war with equal spirit and prudence.',
      },
      {
        ref: 'DAR 241.5',
        names: 'Germanicus',
        text: 'the events of this reign, including the suspicious death of Germanicus, the detestable administration of Sejanus, the poisoning of Drusus, with all the extraordinary',
        cites: 'Tacitus',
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
        ref: 'DAR 204.1',
        names: 'Sejanus',
        text: 'V and AElius Sejanus (u. c.',
      },
      {
        ref: 'DAR 241.5',
        names: 'Sejanus',
        text: 'including the suspicious death of Germanicus, the detestable administration of Sejanus, the poisoning of Drusus, with all the extraordinary mixture of tyranny with occasional',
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
        ref: 'DAR 204.1',
        names: 'Tiberius',
        text: 'Cassiodorius Senator, about A. D. 514: ‘In the consulate of Tiberius Caesar Aug.',
      },
      {
        ref: 'DAR 240.4',
        names: 'Tiberius',
        text: 'Tiberius Caesar next appeared after Augustus Caesar on the Roman throne.',
      },
      {
        ref: 'DAR 241.2',
        names: 'Tiberius',
        text: '“During the remainder of the life of Augustus, he [Tiberius] behaved with great prudence and ability, concluding a war with the Germans in such',
      },
      {
        ref: 'DAR 241.4',
        names: 'Tiberius',
        text: 'Was such the character sustained by Tiberius?',
      },
      {
        ref: 'DAR 241.5',
        names: 'Capreae',
        text: 'and dissolute retirement, A. D. 26, to the isle of Capreae, in the 242 bay of Naples, never to return to Rome.',
        dated: {
          words: 'A. D. 26',
          year: {
            year: 26,
            era: 'AD',
          },
        },
        cites: 'Tacitus',
      },
      {
        ref: 'DAR 242.1',
        names: 'Tiberius',
        text: '“Seneca remarks of Tiberius that he was never intoxicated but once in his life; for he continued in a state of perpetual intoxication from',
        cites: 'Tacitus',
      },
      {
        ref: 'DAR 242.2',
        names: 'Tiberius',
        text: 'Tyranny, hypocrisy, debauchery, and uninterrupted intoxication — if these traits and practices show a man to be vile, Tiberius exhibited that character in disgusting perfection.',
      },
      {
        ref: 'DAR 242.4',
        names: 'Tiberius',
        text: 'and in fulfillment we should look for the arms of Tiberius, the overflower, to be overflown, or, in other words, for him to suffer',
      },
      {
        ref: 'DAR 243.1',
        names: 'Tiberius',
        text: 'Thus expired the emperor Tiberius, in the seventy-eighth year of his age, and twenty-third of his reign, universally execrated.”',
        cites: 'Newton',
      },
      {
        ref: 'DAR 243.2',
        names: 'Tiberius',
        text: 'The death of Tiberius is placed but six years later, in A. D. 37.',
        dated: {
          words: 'A. D. 37',
          year: {
            year: 37,
            era: 'AD',
          },
        },
        cites: 'Newton',
      },
      {
        ref: 'DAR 244.2',
        names: 'Tiberius',
        text: 'successively ruled over the Roman empire; namely, Julius, Augustus, and Tiberius Caesar.',
      },
      {
        ref: 'SDP 216.1',
        names: 'Tiberius',
        text: 'Most of the life of the Saviour was spent during the reign of Tiberius, the successor of Augustus, whom Gabriel described to Daniel as a “vile person.”',
      },
      {
        ref: 'SDP 216.2',
        names: 'Tiberius',
        text: '217 Christ’s ministry was during the reign of Tiberius, and while that vile person worked, planned, mistrusted, and killed, the Man of God went',
      },
      {
        ref: 'SOT1 256.4',
        names: 'Tiberius',
        text: '“ Since the age of Tiberius, the decay of agriculture had been felt in Italy; and it was a just subject of complaint, that',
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
        note: 'Backs the context of Tiberius, 14 AD–37 AD, but for what it says of 26 and 31, which the part read does not give.',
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
        ref: 'DAR 243.1',
        names: 'Micenum',
        text: 'he stopped at a country house near the promontory of Micenum, where, on the 16th of March, 37, he sunk into a lethargy, in',
        cites: 'Newton',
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
      {
        title: 'Augustus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Augustus',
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
        ref: 'DAR 140.2',
        names: 'Pagan Rome persecuted',
        text: 'Pagan Rome persecuted relentlessly the Christian church, and it is estimated that three million Christians perished in the first three centuries, yet it is',
      },
      {
        ref: 'DAR 351.4',
        names: 'fiery ordeal of persecution',
        text: 'To the Smyrnian church, about to pass through the 352 fiery ordeal of persecution, he reveals himself as one who was dead, but is now alive.',
      },
      {
        ref: 'DAR 354.1',
        names: 'fiery furnace of persecution',
        text: 'Smyrna signifies myrrh, fit appellation for the church of God while passing through the fiery furnace of persecution, and proving herself a “sweet-smelling savor” unto him.',
      },
      {
        ref: 'SDP 94.1',
        names: 'early church suffered persecution',
        text: 'The early church suffered persecution at the hands of this same power.',
      },
      {
        ref: 'SDP 223.1',
        names: 'in open conflict for three centuries',
        text: 'Christianity and paganism were in open conflict for three centuries following the birth of Christ, and at times the serpent reared his head to smite the truth to the ground.',
      },
      {
        ref: 'SDP 226.1',
        names: 'Trajan',
        text: 'just superiority above the imperfect heroism and profane philosophy of Trajan and the Antonines, the mature age of Constantine forfeited the reputation which he',
      },
      {
        ref: 'SSP 45.1',
        names: 'Nero',
        text: 'No hand was raised against the throne; and yet Christianity crept within those palace walls, and Paul preached to some of Nero’s household.',
      },
      {
        ref: 'SSP 48.1',
        names: 'persecution came',
        text: 'Through false teachers, claiming to be the children of God, persecution came to those who wished to follow the teachings of Christ.',
      },
      {
        ref: 'SSP 51.1',
        names: 'persecution, by the pagan authorities',
        text: 'intimate friends, they became objects of suspicion, and often of persecution, by the pagan authorities.',
      },
      {
        ref: 'SSP 52.1',
        names: 'persecution',
        text: 'wonderful way; for although some doubtless suffered needlessly, and brought persecution upon themselves, yet God does not condemn them for mistaken zeal.',
      },
      {
        ref: 'SSP 112.2',
        names: 'triumph of paganism',
        text: 'This carries us through the period known as the triumph of paganism, corresponding to the Smyrna church.',
      },
      {
        ref: 'PSC 146.3',
        names: 'Nero',
        text: 'This trumpet sounded about A. D. 64, when Nero commenced his persecutions against Christians.',
        dated: {
          words: 'A. D. 64',
          year: {
            year: 64,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PSC 147.1',
        names: 'this persecution',
        text: 'It is believed, that in this persecution St. Paul and St. Peter both suffered martyrdom, and with them, many other eminent ministers-I know not',
      },
      {
        ref: 'PSC 147.2',
        names: 'persecution',
        text: 'This trumpet sounded when the persecution 148 of the Christians commenced under Domitian, A. D. 94, which continued to rage for most of the',
      },
      {
        ref: 'SOT1 221.2',
        names: 'persecution',
        text: 'then recently promulgated, went forth conquering in the midst of persecution ; and the power of the Roman empire, after the subversion of Jerusalem',
      },
      {
        ref: 'SOT1 223.2',
        names: 'Christians to be persecuted',
        text: 'Many years were Christians to be persecuted and tried, even before they would receive a little help by the conversion of the emperor.',
      },
      {
        ref: 'SOT1 269.3',
        names: 'persecuted',
        text: 'Under the authority of Rome, Jesus was crucified, and the earliest heralds of redemption were persecuted and slain for preaching his gospel to the nations of the earth.',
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
        ref: 'DAR 251.1',
        names: 'Vespasian',
        text: 'Under Vespasian the Romans invaded Judea, and took the cities of Galilee, Chorazin, Bethsaida, and Capernaum, where Christ had been rejected.',
      },
      {
        ref: 'DAR 251.2',
        names: 'Vespasian',
        text: 'The candlestick was afterward deposited in Vespasian’s Temple to Peace, and copied on the triumphal arch of Titus, where its mutilated image is yet to be seen.',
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
    id: 'terentius-rufus',
    name: 'Terentius Rufus ploughs the temple site',
    kind: 'person',
    when: {
      from: {
        year: 70,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        ref: 'DAR 252.1',
        names: 'Tarentius Rufus',
        text: 'and the foundations of the temple were plowed up by Tarentius Rufus.',
      },
    ],
    context:
      'Josephus says that Terentius Rufus was left to command the Roman army in Jerusalem after the city was sacked. When Simon bar Giora came out of hiding at the temple site, Rufus had him seized and sent to Titus. He is said to have had the Temple Mount ploughed up to find other hiding places. It is uncertain how he is related to the later governor Tineius Rufus, whom Jewish tradition calls Turnus Rufus the Evil.',
    references: [
      {
        title: 'Quintus Tineius Rufus (consul 127)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Quintus_Tineius_Rufus_(consul_127)',
        read: '2026-12-21',
        note: 'Backs the context of Terentius Rufus ploughs the temple site, c. 70 AD.',
      },
      {
        title: 'Siege of Jerusalem (70 CE)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(70_CE)',
        read: '2026-12-21',
        note: 'Backs the context of Terentius Rufus ploughs the temple site, c. 70 AD.',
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
        ref: 'DAR 25.2',
        names: 'Titus',
        text: 'The second was under Zedekiah, when the city endured the most formidable siege it ever sustained, except that by Titus, in A. D. 70.',
        dated: {
          words: 'A. D. 70',
          year: {
            year: 70,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 154.3',
        names: 'eventually destroyed the city and the temple',
        text: 'it a province of their empire, B. C. 63, and eventually destroyed the city and the temple, and scattered the Jews over the face',
      },
      {
        ref: 'DAR 167.3',
        names: 'A. D. 70',
        text: 'In this more permanent form it existed, saving only the time it lay in ruins in Daniel’s day, till its final destruction by the Romans in A. D. 70.',
        dated: {
          words: 'A. D. 70',
          year: {
            year: 70,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 182.2',
        names: 'In taking Jerusalem',
        text: 'In taking Jerusalem, they slew eleven hundred thousand Jews, and made ninety-seven thousand captives.',
      },
      {
        ref: 'DAR 202.1',
        names: 'destruction of Jerusalem',
        text: 'end, though the outward observance was kept up till the destruction of Jerusalem, A. D. 70.',
        dated: {
          words: 'A. D. 70',
          year: {
            year: 70,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 211.2',
        names: 'destruction of Jerusalem',
        text: 'the last part of verse 27 speaks of the soon-following destruction of Jerusalem by the Roman power; and finally of the destruction of that',
      },
      {
        ref: 'DAR 250.4',
        names: 'destruction of Jerusalem',
        text: 'The next great enterprise of the Romans after the overthrow of Egypt, was the expedition against Judea, and the capture and destruction of Jerusalem.',
      },
      {
        ref: 'DAR 251.1',
        names: 'Titus',
        text: 'Titus besieged Jerusalem.',
      },
      {
        ref: 'DAR 251.2',
        names: 'Titus',
        text: 'The frantic efforts of the Jews to extinguish the flames were seconded by Titus himself, but all in vain.',
      },
      {
        ref: 'DAR 252.1',
        names: 'siege of Jerusalem',
        text: 'The siege of Jerusalem lasted five months.',
      },
      {
        ref: 'DAR 255.1',
        names: 'destruction of Jerusalem',
        text: 'But it may be asked how this can be the papacy; since Christ spoke of it in connection with the destruction of Jerusalem.',
      },
      {
        ref: 'DAR 609.4',
        names: 'destruction of Jerusalem',
        text: 'That the coming of Christ is a spiritual, not a literal event, and was fulfilled at the destruction of Jerusalem, or is fulfilled in conversion, in death, in Spiritualism, etc.',
      },
      {
        ref: 'DAR 729.3',
        names: 'destruction of Jerusalem',
        text: 'doomed city; nor our Lord, when he foretold the utter destruction of Jerusalem, and gave his people directions how to escape it.',
      },
      {
        ref: 'SDP 130.2',
        names: 'Titus',
        text: 'forty years the city was captured by the army of Titus, the temple was burned, and the Jews were scattered to the ends of',
      },
      {
        ref: 'SDP 134.3',
        names: 'A. D. 70',
        text: 'The beautiful structure remained until A. D. 70, but it had ceased to be the temple of God.',
        dated: {
          words: 'A. D. 70',
          year: {
            year: 70,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 172.2',
        names: 'destruction of Jerusalem',
        text: 'severe temptation as a figure of the time before the destruction of Jerusalem; forty years sealed the fate of the Reformation in Germany; and',
      },
      {
        ref: 'SSP 22.1',
        names: 'Jerusalem was destroyed',
        text: 'The city of Jerusalem was destroyed by the army of Titus, and John was banished to the Isle of Patmos.',
      },
      {
        ref: 'MWV2 115.3',
        names: 'destruction of the Jews and their dispersion',
        text: 'The four first had their accomplishment in the destruction of the Jews and their dispersion, in the fall of imperial Rome, in the overthrow',
      },
      {
        ref: 'SOT1 221.2',
        names: 'subversion of Jerusalem',
        text: 'and the power of the Roman empire, after the subversion of Jerusalem, extended over the world, and was unchallenged by a single foe.',
      },
      {
        ref: 'SOT1 335.5',
        names: 'a Roman soldier, by a divine impulse',
        text: 'In the storming of Jerusalem, as Josephus relates, a Roman soldier, by a divine impulse, threw a blazing brand into the temple, which was devoted to destruction.',
        cites: 'Josephus',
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
        title: 'Siege of Jerusalem',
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
        ref: 'DAR 336.1',
        names: 'Domitian',
        text: 'A. D. 94, as is generally supposed, under the emperor Domitian; and from this fact the date assigned to the writing of the Revelation',
        dated: {
          words: 'A. D. 94',
          year: {
            year: 94,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 337.1',
        names: 'Domitian',
        text: 'The tyrant Domitian, who was then invested with the imperial purple of Rome, more eminent for his vices than even for his civil position',
      },
      {
        ref: 'PSC 147.2',
        names: 'Domitian',
        text: 'sounded when the persecution 148 of the Christians commenced under Domitian, A. D. 94, which continued to rage for most of the time with',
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
      {
        title: 'John_of_Patmos',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_of_Patmos',
        read: '2026-12-21',
        note: 'Backs the context of Domitian, 81 AD–96 AD.',
      },
    ],
    differs: [],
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
        ref: 'DAR 349.1',
        names: 'Nicolaitanes',
        text: 'The Nicolaitanes. — How ready is Christ to commend his people for whatever good qualities they may possess!',
      },
      {
        ref: 'DAR 356.1',
        names: 'Nicolaitanes',
        text: 'Hence they were censured for harboring among them those who held the doctrines of Balaam and the Nicolaitanes.',
      },
      {
        ref: 'DAR 377.1',
        names: 'Nicolaitanes',
        text: 'They are not accused of harboring any Jezebel in their midst, or of countenancing the doctrines of Balaam or the Nicolaitanes.',
      },
      {
        ref: 'SSP 46.2',
        names: 'Nicolaitanes',
        text: 'The Nicolaitanes, referred to in verse six, are said by Mosheim to have been a branch of the Gnostics, a sect living in Asia',
        cites: 'Mosheim',
      },
      {
        ref: 'SSP 57.2',
        names: 'Nicolaitanes',
        text: 'The doctrine of the Nicolaitanes, as described under the church of Ephesus, was a mingling of the pure teachings of Christ with the philosophy of the Greeks.',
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
        ref: 'DAR 6.1',
        names: 'Patmos',
        text: 'of Babylon twenty-five hundred years ago, and by John on Patmos eighteen hundred years ago; and these movements — hear it, ye children of',
      },
      {
        ref: 'DAR 327.3',
        names: 'Patmos',
        text: 'Miletus was nearer than any of the seven to Patmos, where John had his vision; and it was an important station for the church',
      },
      {
        ref: 'DAR 336.1',
        names: 'Patmos',
        text: 'The Place. — The isle that is called Patmos, — a small, barren island off the west coast of Asia Minor, between the island',
      },
      {
        ref: 'DAR 337.1',
        names: 'Patmos',
        text: 'He exiled him to lonely Patmos, where, if anywhere this side of death, he might be said to be out of the world.',
      },
      {
        ref: 'DAR 338.4',
        names: 'Patmos',
        text: 'is dated by the writer, John, in the Isle of Patmos, and upon the Lord’s day.',
      },
      {
        ref: 'DAR 339.1',
        names: 'Patmos',
        text: 'saying that he had a vision upon the Isle of Patmos, nearly eighteen hundred years ago, on the day of Judgment which is yet',
      },
      {
        ref: 'DAR 511.3',
        names: 'Patmos',
        text: 'response to the picture held up by the seer of Patmos, they would exclaim to the world, We are the nation which that picture',
      },
      {
        ref: 'SDP 134.2',
        names: 'Patmos',
        text: 'This temple was opened to the wondering gaze of the lonely seer on the Isle of Patmos, and also to Moses on Mount Sinai.',
      },
      {
        ref: 'SDP 156.1',
        names: 'Patmos',
        text: 'Then it was that he looked up and beheld the Son of God by his side, the same who appeared to John on the Isle of Patmos.',
      },
      {
        ref: 'SDP 265.1',
        names: 'Patmos',
        text: 'to him, together with the Revelation given to John on Patmos, and the warnings sent of God through the spirit of prophecy in the',
      },
      {
        ref: 'SSP 3.4',
        names: 'Patmos',
        text: 'The “Story of the Seer of Patmos” is a treatise on the book of Revelation, given in a narrative style, interesting alike to old and young.',
      },
      {
        ref: 'SSP 4.1',
        names: 'Patmos',
        text: 'The “Story of the Seer of Patmos” is sent forth on its mission of love with earnest prayer to God that it may point',
      },
      {
        ref: 'SSP 8.2',
        names: 'Patmos',
        text: 'This volume, “The Story of the Seer of Patmos,” is a companion volume to “The Story of Daniel the Prophet,” by the same author.',
      },
      {
        ref: 'SSP 9.2',
        names: 'Patmos',
        text: '“The Story of the Seer of Patmos” will enlighten all who will read and study it.',
      },
      {
        ref: 'SSP 9.5',
        names: 'Patmos',
        text: 'Through John on the Isle of Patmos, the Lord lifts the veil, and lets us see the history of the church in its relation to the world.',
      },
      {
        ref: 'SSP 9.6',
        names: 'Patmos',
        text: 'of the writer of the “Story of the Seer of Patmos” to arouse discussion and awaken controversy upon theoretical points, but to tell the',
      },
      {
        ref: 'SSP 12.2',
        names: 'Patmos',
        text: 'still upward, until at last on the rocky coast of Patmos, heaven was opened to his wondering gaze, and the future history of the',
      },
      {
        ref: 'SSP 14.1',
        names: 'Patmos',
        text: 'The Saviour saw him on Patmos receiving the Revelation.',
      },
      {
        ref: 'SSP 22.1',
        names: 'Patmos',
        text: 'The city of Jerusalem was destroyed by the army of Titus, and John was banished to the Isle of Patmos.',
      },
      {
        ref: 'SSP 23.2',
        names: 'Patmos',
        text: 'The road from the Jordan to the rocky height of Patmos was a steep and stony way; but when he sat alone upon the',
      },
      {
        ref: 'SSP 24.1',
        names: 'Patmos',
        text: 'John lived with that Redeemer, and as he stood on Patmos, he looked back into the past to the place where Moses stood on',
      },
      {
        ref: 'SSP 27.3',
        names: 'Patmos',
        text: 'See, there comes a light\n Like that which broke upon my soul at eve,\n When, in the dreary Isle of Patmos, Gabriel came\n And touched me on the shoulder.',
      },
      {
        ref: 'SSP 30.1',
        names: 'Patmos',
        text: 'century, Gabriel was bidden to open to the Prophet on Patmos the signs, or symbols, by which John might understand the history of the',
      },
      {
        ref: 'SSP 34.2',
        names: 'Patmos',
        text: 'To John on Patmos it was a day of holy joy.',
      },
      {
        ref: 'SSP 44.1',
        names: 'Patmos',
        text: 'the light as it spread from that center, and from Patmos his heart turned to the believers on the mainland.',
      },
      {
        ref: 'SSP 92.1',
        names: 'Patmos',
        text: 'sweet to the prophet John, as he lived alone on Patmos; and the actual meeting with Christ in that first vision, which opened before',
      },
      {
        ref: 'SSP 145.1',
        names: 'Patmos',
        text: 'The prophet on Patmos was given a threefold view of events which would take place between the time in which he lived, and the',
      },
      {
        ref: 'SSP 171.2',
        names: 'Patmos',
        text: 'To the prophet on Patmos, it had been revealed that “their power was to hurt men five months.”',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 181.1',
        names: 'Patmos',
        text: 'the apostles, and opened the eyes of the prophet on Patmos.',
      },
      {
        ref: 'SSP 224.2',
        names: 'Patmos',
        text: 'Patmos is described as a desolate, rocky',
      },
      {
        ref: 'SSP 270.1',
        names: 'Patmos',
        text: 'This company stand on a sea of glass, which, to the prophet on Patmos, looked like the smooth waters of the Mediterranean, reflecting the glories of a sunset.',
      },
      {
        ref: 'SSP 289.1',
        names: 'Patmos',
        text: 'On the other hand, the history presented to John on the isle of Patmos was primarily an ecclesiastical history.',
      },
      {
        ref: 'SSP 345.1',
        names: 'Patmos',
        text: 'The prophet on Patmos had been condemned, his name recorded on the books of Rome as a criminal and an exile; what joy, then',
      },
      {
        ref: 'SSTR 1.1',
        names: 'Patmos',
        text: 'Under that government John was in banishment on the isle of Patmos, “for the word of God, and the testimony of Jesus Christ.”',
      },
      {
        ref: 'PREX2 132.1',
        names: 'Patmos',
        text: 'Under that government John was in banishment in the isle of Patmos, “for the word of God, and the testimony of Jesus Christ.”',
      },
      {
        ref: 'SOT1 332.2',
        names: 'Patmos',
        text: 'modern historians ceases to bear admissible and incontrovertible testimony to the divine reality and irrefragable truth of the visions of the exile of Patmos, who bore the testimony of Jesus.',
      },
      {
        ref: 'SOT1 350.2',
        names: 'Patmos',
        text: 'And the exile in Patmos, for the word of God and for the testimony of Jesus Christ, could, with three words, set the scene',
      },
    ],
    context:
      'Patmos is a small, rocky island of the Dodecanese in the Aegean Sea, off the coast of Asia Minor. Early tradition says that the Roman authorities banished John there, and banishment was a common punishment under the emperors. A monastery of St John was founded there in 1088 over the cave where tradition says John received the Revelation, and travellers in the nineteenth century describe its single town on the heights above the harbor.',
    references: [
      {
        title: 'Patmos',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Patmos',
        read: '2026-12-21',
        note: 'Backs the context of Patmos, c. 95 AD.',
      },
      {
        title: 'John of Patmos',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_of_Patmos',
        read: '2026-12-21',
        note: 'Backs the context of Patmos, c. 95 AD.',
      },
    ],
    differs: [],
    landmark: 'patmos',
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
        ref: 'SDP 226.1',
        names: 'Antonines',
        text: 'the imperfect heroism and profane philosophy of Trajan and the Antonines, the mature age of Constantine forfeited the reputation which he had acquired in',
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
      {
        title: 'Marcus_Aurelius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Marcus_Aurelius',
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
        ref: 'SSP 46.2',
        names: 'Gnostics',
        text: 'said by Mosheim to have been a branch of the Gnostics, a sect living in Asia, who denied the divinity of Christ, and “boasted',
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
        ref: 'SDP 229.2',
        names: 'Clement',
        text: 'Here it was that such men as Origen and Clement, recognized Fathers of the church, adopted the philosophy of the Greeks, and applied to',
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
        ref: 'DAR 4.1',
        names: 'Origen',
        text: 'The first is the mystical or spiritualizing system invented by Origen, to the shame of sound criticism and the curse of Christendom; the second',
      },
      {
        ref: 'DAR 4.2',
        names: 'Origen',
        text: 'By the mystical method of Origen, it is vain to hope for any uniform understanding of either Daniel or the Revelation, or of any',
      },
      {
        ref: 'SDP 229.2',
        names: 'Origen',
        text: 'Here it was that such men as Origen and Clement, recognized Fathers of the church, adopted the philosophy of the Greeks, and applied to',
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
        ref: 'DAR 204.2',
        names: 'Council of Cesarea',
        text: '“In this year, and in this day, agree also the Council of Cesarea, A. D. 196 or 198, the Alexandrian Chronicle, Maximus Monachus, Nicephorus',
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
        ref: 'DAR 721.3',
        names: 'Cyprian',
        text: 'And Cyprian, whose writings antedate any extant Greek manuscript (Ante-Nicene Library, Vol. XIII, p. 122), quotes the text as reading, “Blessed are they that do his commandments.”',
      },
      {
        ref: 'SSP 51.1',
        names: 'Cyprian',
        text: 'In illustration of this spirit, history gives the details of the execution of Cyprian, bishop of Carthage.',
      },
    ],
    context:
      'Cyprian, a wealthy teacher of rhetoric, was baptized about 245 and became bishop of Carthage about 249. He hid during the persecution of Decius in 250 and afterward wrote on the unity of the church and on the readmission of those who had lapsed. In the persecution of Valerian he was tried and beheaded outside Carthage on 14 September 258, before a large crowd of his flock.',
    references: [
      {
        title: 'Cyprian',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cyprian',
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
        ref: 'DAR 135.4',
        names: 'Allemanni',
        text: 'remarks on chap. 2:42, only in that he put the Allemanni in place 136 of the Huns, and the Bavarians in place of the',
      },
      {
        ref: 'DAR 737.4',
        names: 'Alemanni',
        text: 'Some name the Huns as one of these divisions, others put the Alemanni in place of the Huns.',
      },
      {
        ref: 'DAR 737.6',
        names: 'Alemanni',
        text: 'followed by Dr. Clarke, have both the Huns and the Alemanni; only one, Mede, omits the Huns and takes the Alemanni.',
        cites: 'Clarke',
      },
      {
        ref: 'SSTR 8.1',
        names: 'Alemanni',
        text: 'the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed a state of',
      },
      {
        ref: 'PREX2 139.1',
        names: 'Alemanni',
        text: 'the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed a state of',
      },
      {
        ref: 'SOT1 232.2',
        names: 'Alemanni',
        text: 'ment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed the state of quiet',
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
    id: 'sasanian-empire',
    name: 'Sasanian empire',
    kind: 'power',
    when: {
      from: {
        year: 224,
        era: 'AD',
      },
      to: {
        year: 651,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 469.5',
        names: 'Persia',
        text: '“Constantinople was besieged, for the first time after the extinction of the Western empire, by Chosroes, the king of Persia.”',
      },
      {
        ref: 'DAR 470.1',
        names: 'Persian',
        text: '“While the Persian monarch contemplated the wonders of his art and power, he received an epistle from an obscure citizen of Mecca, inviting him',
      },
      {
        ref: 'DAR 470.3',
        names: 'Persian',
        text: 'The experience of six years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute of',
      },
      {
        ref: 'DAR 470.4',
        names: 'Persia',
        text: '“The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'DAR 471.1',
        names: 'Persia',
        text: 'and the mountains of Armenia, penetrated into the heart of Persia, and recalled the armies of the great king to the defense of their',
      },
      {
        ref: 'DAR 471.2',
        names: 'Persians',
        text: 'which might be broken or torn, were taken from the Persians; the greatest part of their army was cut in pieces, and the victors',
      },
      {
        ref: 'DAR 471.3',
        names: 'Persian',
        text: 'the dark and delusive Mohammedan creed, speedily overspread both the Persian and the Roman empire.',
      },
      {
        ref: 'DAR 471.4',
        names: 'Persians',
        text: 'Arabs the same provinces which he had rescued from the Persians.”',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 472.2',
        names: 'Persian',
        text: 'And the fall of Chosroes, the Persian king, may well be represented as the opening of the bottomless pit, inasmuch as it prepared the',
      },
      {
        ref: 'DAR 477.7',
        names: 'Persians',
        text: 'Nor was it less successful against the Romans than the Persians.”',
      },
      {
        ref: 'DAR 483.2',
        names: 'Persians',
        text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        cites: 'Elliott',
      },
      {
        ref: 'SSP 162.2',
        names: 'Persian',
        text: 'In Arabia were gathered, at this time, Christians, Jews, Persian fire-worshipers, and representatives of all sects and beliefs.',
      },
      {
        ref: 'SSP 164.1',
        names: 'Persian',
        text: 'The rapid progress which attended the Saracen arms was due, in great measure, to the strife between the Romans and Chosroes, the head of the modern Persian Empire.',
      },
      {
        ref: 'SSP 165.2',
        names: 'Persia',
        text: 'In the course of a few years, Persia, Syria, Egypt, Africa and Spain had been conquered by Saracen arms.',
      },
      {
        ref: 'SSTR 31.3',
        names: 'Persia',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.5',
        names: 'Persian',
        text: '“‘While the Persian monarch contemplated the wonders of his art and power, he received an epistle from an obscure citizen of Mecca, inviting him',
      },
      {
        ref: 'SSTR 32.3',
        names: 'Persian',
        text: 'The experience of six years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Persia',
        text: '“The king of Persia despised the obscure Saracen, 33 and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'SSTR 33.1',
        names: 'Persians',
        text: 'He permitted the Persians to oppress for a while the provinces, and to insult with impunity the capital of the east; while the Roman',
      },
      {
        ref: 'SSTR 34.1',
        names: 'house of Sassan',
        text: 'The glory of the house of Sassan ended with the life of Chosroes; his unnatural son enjoyed only eight months’ fruit of his crimes',
      },
      {
        ref: 'SSTR 34.2',
        names: 'Persian',
        text: 'the dark and delusive Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Persian',
        text: 'Of the Persian spoils the most valuable 35 portion had been expended in the war, distributed to the soldiers, or buried by an unlucky',
      },
      {
        ref: 'SSTR 36.2',
        names: 'Persia',
        text: '” ‘While Chosroes of Persia was pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire',
      },
      {
        ref: 'SSTR 36.3',
        names: 'Persian',
        text: 'were honored—and when the ‘mutual destruction’ of the Roman and Persian empires prepared the way of the fanatic robbers—or opened the bottomless pit, from',
      },
      {
        ref: 'SSTR 45.6',
        names: 'Persia',
        text: 'The morning of the succeeding day determined the fate of Persia.',
      },
      {
        ref: 'PREX2 162.3',
        names: 'Persia',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 163.2',
        names: 'Persian',
        text: '“‘While the Persian monarch con tern plated the wonders of his art and power, he received an epistle from an obscure citizen of Mecca',
      },
      {
        ref: 'PREX2 163.4',
        names: 'Persian',
        text: 'The experience of six years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Persia',
        text: '“The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'PREX2 164.2',
        names: 'Persians',
        text: 'He permitted the Persians to oppress for a while the provinces, and to insult with impunity the capital of the east; while the Roman',
      },
      {
        ref: 'PREX2 165.1',
        names: 'house of Sassan',
        text: 'The glory of the house of Sassan ended with the life of Chosroes; his unnatural son enjoyed only eight months’ fruit of his crimes',
      },
      {
        ref: 'PREX2 165.2',
        names: 'Persian',
        text: 'dark and delusive 166 Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'PREX2 166.2',
        names: 'Persian',
        text: 'Of the Persian spoils the most valuable portion had been expended in the war, distributed to the soldiers, or buried by an unlucky tempest in the waves of the Euxine.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 167.2',
        names: 'Persia',
        text: '“‘While Chosroes of Persia was pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of',
      },
      {
        ref: 'PREX2 168.1',
        names: 'Persian',
        text: 'were honored-and when the ‘mutual destruction’ of the Roman and Persian empires prepared the way of the fanatic robbers,-or opened the bottomless pit, from',
      },
      {
        ref: 'PREX2 177.2',
        names: 'Persia',
        text: 'The morning of the succeeding day determined the fate of Persia.’',
      },
      {
        ref: 'SOT1 274.3',
        names: 'Persia',
        text: 'Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.',
      },
      {
        ref: 'SOT1 274.4',
        names: 'Persian',
        text: 'and Edessa were successively besieged, reduced, and destroyed by the Persian monarch: he passed the Euphrates, occupied the Syrian cities, Hierapolis, Chalcis, and Berrhœa',
      },
      {
        ref: 'SOT1 275.2',
        names: 'Persian',
        text: 'Bosphorus ; Chalcedon surrendered after a long siege, and a Persian camp was maintained for ten years in the province of Constantinople.*',
      },
      {
        ref: 'SOT1 275.5',
        names: 'Persian',
        text: '“ While the Persian monarch contemplated the wonders of his art and power, he received an epistle from an obscure citizen of Mecca, inviting',
      },
      {
        ref: 'SOT1 276.2',
        names: 'Persian',
        text: 'The experience of six years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Persia',
        text: 'The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'SOT1 276.4',
        names: 'Persians',
        text: 'He permitted the Persians to oppress for a while the provinces, and to insult with impunity the capital of the east ; while the',
      },
      {
        ref: 'SOT1 277.2',
        names: 'Persians',
        text: 'which might be broken or torn, were taken from the Persians; the greatest part of their army was cut in pieces, and the victors',
      },
      {
        ref: 'SOT1 278.2',
        names: 'house of Sassan',
        text: 'The glory of the house of Sassan ended with the life of Chosroes; his unnatural son enjoyed only eight months’ fruit of his crimes',
      },
      {
        ref: 'SOT1 278.4',
        names: 'Persian',
        text: 'the dark and delusive Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'SOT1 278.6',
        names: 'Persian',
        text: 'Of the Persian spoils the most valuable portion had been expended in the war, distributed to the soldiers, or buried by',
      },
      {
        ref: 'SOT1 279.2',
        names: 'Persians',
        text: 'Arabs the same provinces which he had rescued from the Persians.',
      },
      {
        ref: 'SOT1 279.3',
        names: 'Persia',
        text: 'On the one hand they entered into the already vanquished and dismembered kingdom of Persia, and, on the other, into the exhausted provinces of the Roman empire.',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Persians',
        text: 'his mission; and the first expedition of Heraclius against the Persians, (A. D. 622,) is coeval with the commencement of the Hegira, or Mahometan',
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
        names: 'Persia',
        text: 'While Chosroes of Persia was pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of',
      },
      {
        ref: 'SOT1 282.3',
        names: 'Persian',
        text: 'were hon-oured-and when the mutual destruction of the Roman and Persian empires prepared the way of the fanatic robbers,—or opened the bottomless pit, from',
      },
      {
        ref: 'SOT1 296.2',
        names: 'Persia',
        text: 'The morning of the succeeding day determined the fate of Persia.”* With a touch of the hand the Arab horses dart away with the swiftness of the wind.',
      },
      {
        ref: 'SOT1 337.2',
        names: 'Persians',
        text: 'It had hitherto defied Goths, Persians, Avars, Saracens, and Turks.',
      },
    ],
    context:
      "The Sasanian empire ruled Persia from 224, when Ardashir I overthrew the last Parthian king, until the Arab conquest ended it in 651. Its kings held Ctesiphon on the Tigris, upheld the Zoroastrian faith, and were for four centuries the great rival of Rome and Constantinople. Under Chosroes II its armies took Syria, Jerusalem and Egypt, but the long war with Heraclius left it exhausted. The Arabs broke its army at al-Qadisiyyah within ten years of that war's end, and its last king, Yazdegerd III, was killed in 651.",
    references: [
      {
        title: 'Sasanian Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sasanian_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Sasanian empire, 224 AD–651 AD.',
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
        ref: 'DAR 23.1',
        names: 'Porphyry',
        text: 'and literal predictions been fulfilled down to the time of Porphyry, A. D. 250, that he declared (the only loophole he could devise for',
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
      'Porphyry was a Neoplatonist philosopher from Tyre who studied under Plotinus in Rome. He wrote a long work Against the Christians, of which only fragments survive, quoted by Jerome and others. In it he argued that the book of Daniel was written in the time of Antiochus Epiphanes, after the events it describes. His work was later ordered burned by Christian emperors, but his reading of Daniel became the starting point of later critical scholarship.',
    references: [
      {
        title: 'Porphyry (philosopher)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Porphyry_(philosopher)',
        read: '2026-12-21',
        note: 'Backs the context of Porphyry of Tyre, c. 234 AD–305 AD.',
      },
      {
        title: 'Porphyry',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Porphyry-Syrian-philosopher',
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
        ref: 'DAR 130.2',
        names: 'Gothic',
        text: 'Eastern Church, p. 151) says: “The whole of the vast Gothic population which descended on the Roman empire, so far as it was Christian',
      },
      {
        ref: 'DAR 131.3',
        names: 'Gothic',
        text: 'The Gothic princes set bounds to the power of those arrogant prelates in Italy, permitted none to be raised to the pontificate without their',
        cites: 'Mosheim',
      },
      {
        ref: 'DAR 132.1',
        names: 'Goths',
        text: 'stating that it was impossible for him to restrain his Goths within the impoverished province of Pannonia, and asking his permission to lead them',
      },
      {
        ref: 'DAR 133.1',
        names: 'Gothic',
        text: 'the court of Constantinople, and machinating the ruin of the Gothic empire in Italy.” — Id., p. 326.',
        dated: {
          words: '326',
          year: {
            year: 326,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 134.2',
        names: 'Gothic war',
        text: 'Such was the position of affairs, when, in 533, Justinian entered upon his Vandal and Gothic wars.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 135.1',
        names: 'Goths',
        text: 'The Vandals fell before the victorious arms of Belisarius in 534; and the Goths, retiring, left him in undisputed possession of Rome in 538.',
        dated: {
          words: '534',
          year: {
            year: 534,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 135.3',
        names: 'Goths',
        text: 'when the Vandals were driven out of Africa, and the Goths out of Italy, by the arms of Justinian.” — Mosheim’s Church History, cent.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 254.2',
        names: 'Goths',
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
        ref: 'DAR 254.4',
        names: 'Goths',
        text: 'it was literally fulfilled; for Rome was sacked by the Goths, and Vandals, and the imperial power of the West ceased through the conquest',
        shares: ['sack-of-rome-410', 'sack-of-rome-455'],
      },
      {
        ref: 'DAR 261.2',
        names: 'Gothic',
        text: 'On his approach toward Rome, several cities forsook Vitijes, their Gothic and heretical sovereign, and joined the armies of the Catholic emperor.',
      },
      {
        ref: 'DAR 262.1',
        names: 'Goths',
        text: 'But this was not an end of the struggle; for the Goths, rallying their forces, resolved to dispute his possession of the city by a regular siege.',
      },
      {
        ref: 'DAR 262.3',
        names: 'Gothic',
        text: 'Thus the Gothic horn, the last of the three, was plucked up before the little horn of Daniel 7.',
      },
      {
        ref: 'DAR 455.5',
        names: 'Goths',
        text: 'The first sore and heavy judgment which fell on Western Rome in its downward course, was the war with the Goths under Alaric, who opened the way for later inroads.',
      },
      {
        ref: 'DAR 455.6',
        names: 'Gothic',
        text: 'The terrible effects of this Gothic invasion are represented as “hail,” from the fact of the northern origin of the invaders; “fire,” from the',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 455.7',
        names: 'Goths',
        text: 'to these desolating invasions of the Roman empire by the Goths.',
      },
      {
        ref: 'DAR 456.1',
        names: 'Gothic',
        text: 'comment, we read thus the sum of the matter: The Gothic nation was in arms at the first sound of the trumpet, and in',
        cites: 'Gibbon’s',
      },
      {
        ref: 'DAR 457.1',
        names: 'Goths',
        text: 'During four years the Goths ravaged and reigned over it without control.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 458.1',
        names: 'Goths',
        text: 'and the first trumpet refers to the ravages of the Goths under Alaric, in this we naturally look for the next succeeding act of',
      },
      {
        ref: 'DAR 464.2',
        names: 'Goths',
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
        names: 'Gothic',
        text: 'longer in the Western empire, even in the midst of Gothic darkness.',
      },
      {
        ref: 'DAR 465.1',
        names: 'Goths',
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
        ref: 'DAR 483.2',
        names: 'Goths',
        text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        cites: 'Elliott',
      },
      {
        ref: 'SSP 150.1',
        names: 'Goths',
        text: 'In the year 395, the Goths, with their renowned leader, Alaric, invaded the Eastern Roman Empire.',
      },
      {
        ref: 'SSP 151.1',
        names: 'Goths',
        text: 'The power here brought to view is distinguished from the Goths by the fact that its force was felt upon the sea instead of on the land.',
        cites: 'Appian',
      },
      {
        ref: 'SSP 157.2',
        names: 'Goth',
        text: 'A Roman, Attalus, was seated on the throne by Alaric, the Goth, and recognized as sovereign by the rightful heir to the throne.',
      },
      {
        ref: 'SSTR 3.1',
        names: 'Goths',
        text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself, “the scourge of God.”',
      },
      {
        ref: 'SSTR 3.2',
        names: 'Gothic',
        text: 'The terrible effects of this Gothic invasion, are thus described by Gibbon, Vol. 5, p. 176',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 3.3',
        names: 'Gothic',
        text: 'and the various troops of barbarians, who gloried in the Gothic name, were irregularly spread from the woody shores of Dalmatia, to the walls',
        cites: 'Gibbon, Vol. 5, p',
      },
      {
        ref: 'SSTR 4.1',
        names: 'Goths',
        text: 'The travelers who visited Greece several years afterwards could easily discover the deep and bloody traces of the march of the Goths.',
        cites: 'Gibbon, Vol. 5, p',
      },
      {
        ref: 'SSTR 5.1',
        names: 'Goths',
        text: 'This vivid description will be still more forcibly illustrated by Gibbon’s account of the invasion of the western empire by the Goths',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 5.2',
        names: 'Gothic',
        text: 'had twice visited; and he secretly aspired to plant the Gothic standard on the walls of Rome, and to enrich his army with the',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 6.1',
        names: 'Goths',
        text: 'But the season happened to be remarkably dry; and the Goths could traverse, without impediment, the wide and stony beds, whose centre was faintly',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 7.1',
        names: 'Gothic',
        text: 'cavalry to the heavy infantry of the Germans; and the Gothic adventurers crowded so eagerly to the standard of Radagaisus, that, by some historians',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 9.1',
        names: 'Goths',
        text: 'In 412 the Goths voluntarily retired from Italy.',
        dated: {
          words: '412',
          year: {
            year: 412,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 9.3',
        names: 'Gothic',
        text: 'The Gothic nation was in arms at the first sound of the trumpet, and in the uncommon severity of the winter, they rolled their',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 10.2',
        names: 'Goths',
        text: 'During four years, the Goths ravaged and reigned over it without control.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 24.1',
        names: 'Goths',
        text: 'passed for realizing the project, which the terror of the Goths had first suggested, of transferring the court of Rome to the shores of',
      },
      {
        ref: 'SSTR 24.3',
        names: 'Goths',
        text: 'It had survived the assaults of Goths and Vandals, and Huns.',
      },
      {
        ref: 'SSTR 27.1',
        names: 'Goths',
        text: '‘The royalty of Theodoric was proclaimed by the Goths, (March 5th, A. D. 493,) with the tardy, reluctant, ambiguous consent of the emperor of the east.’',
        dated: {
          words: 'A. D. 493',
          year: {
            year: 493,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 27.2',
        names: 'Gothic',
        text: 'longer in the western hemisphere, even in the midst of Gothic darkness.',
      },
      {
        ref: 'SSTR 28.1',
        names: 'Goths',
        text: 'He defeated the Goths; (A. D. 552) achieved ‘the conquest of Rome,’ and the fate of the senate was sealed.',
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
        ref: 'SSTR 28.2',
        names: 'Goths',
        text: 'And neither Goths nor Vandals lorded over that still imperial city, the emperor of which, after the first transference of the seat of empire',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 134.2',
        names: 'Goths',
        text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself “the scourge of God.”',
      },
      {
        ref: 'PREX2 134.3',
        names: 'Gothic',
        text: 'The terrible effects of this Gothic invasion, are thus described by Gibbon, vol. V., p. 176',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 134.4',
        names: 'Gothic',
        text: 'and the various troops of barbarians, who gloried in the Gothic name, were irregularly spread from the woody shores of Dalmatia, to the walls',
        cites: 'Gibbon, vol. V',
      },
      {
        ref: 'PREX2 135.1',
        names: 'Goths',
        text: 'The travellers who visited Greece several years afterwards could easily discover the deep and bloody traces of the march of the Goths.',
        cites: 'Gibbon, vol. V',
      },
      {
        ref: 'PREX2 136.1',
        names: 'Goths',
        text: 'This vivid description will be still more forcibly illustrated by Gibbon’s account of the invasion of the western empire by the Goths',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 136.2',
        names: 'Gothic',
        text: 'had twice visited; and he secretly aspired to plant the Gothic standard on the walls of Rome, and to enrich his army with the',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 137.1',
        names: 'Goths',
        text: 'But the season happened to be remarkably dry; and the Goths could traverse, without impediment, the wide and stony beds, whose centre was faintly',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Gothic',
        text: 'cavalry to the heavy infantry of the Germans; and the Gothic adventurers crowded so eagerly to the standard of Radagaisus, that, by some historians',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 140.1',
        names: 'Goths',
        text: 'In 412 the Goths voluntarily retired from Italy.',
        dated: {
          words: '412',
          year: {
            year: 412,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 140.3',
        names: 'Gothic',
        text: 'The Gothic nation was in arms at the first sound of the trumpet, and in the uncommon severity of the winter they rolled their',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 141.2',
        names: 'Goths',
        text: 'During four years, the Goths ravaged and reigned over it without control.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 155.1',
        names: 'Goths',
        text: 'passed for realizing the project, which the terror of the Goths had first suggested, of transferring the court of Rome to the shores of',
      },
      {
        ref: 'PREX2 155.3',
        names: 'Goths',
        text: 'It had survived the assaults of Goths and Vandals, and Huns.',
      },
      {
        ref: 'PREX2 158.1',
        names: 'Goths',
        text: '‘The royalty of Theodoric was proclaimed by the Goths, (March 5th, A. D. 493,) with the tardy, reluctant, ambiguous consent of the emperor of the east.’',
        dated: {
          words: 'A. D. 493',
          year: {
            year: 493,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 158.2',
        names: 'Gothic',
        text: 'longer in the western hemisphere, even in the midst of Gothic darkness.',
      },
      {
        ref: 'PREX2 159.1',
        names: 'Goths',
        text: 'He defeated the Goths, (A. D. 552,) achieved ‘the conquest of Rome,’ and the fate of the senate was sealed.',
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
        ref: 'PREX2 160.1',
        names: 'Goths',
        text: 'And neither Goths nor Vandals lorded over that still imperial city, the emperor of which, after the first transference of the seat of empire',
        cites: 'Justin',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.15',
        names: 'Goths',
        text: '1st Trumpet—(Revelation 8:7.)—The invasion of the Roman empire by the Northern Goths, under Alaric, a. d.',
      },
      {
        ref: 'PSC 161.1',
        names: 'Goths',
        text: 'and by his arms reduced Rome, rescued it from the Goths, and left the way open for the bishop to exercise his authority in',
      },
      {
        ref: 'SOT1 224.4',
        names: 'Goths',
        text: 'At the beginning of the 30th chapter of his history, Gibbon thus describes the first irruption of the Goths on the Roman empire :—',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 224.5',
        names: 'Gothic',
        text: 'He died in the month of January, and before the end of the winter of the same year, (395,) the Gothic nation was in arms.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 225.2',
        names: 'Gothic',
        text: 'and the various troops of barbarians, who gloried in the Gothic name, were irregularly spread from the woody shores of Dalmatia, to the walls',
      },
      {
        ref: 'SOT1 225.3',
        names: 'Goths',
        text: 'the deep and bloody traces of the march of the Goths: The whole territory of Attica was blasted by his baneful presence; and, if',
      },
      {
        ref: 'SOT1 226.2',
        names: 'Gothic',
        text: 'twice visited ; and he secretly aspired to plant the Gothic standard on the walls of Rome, and to enrich his army with the',
      },
      {
        ref: 'SOT1 226.3',
        names: 'Gothic',
        text: 'of the interval would suggest a probable suspicion, that the Gothic king retreated towards the banks of the Danube, and reinforced his army with',
      },
      {
        ref: 'SOT1 227.2',
        names: 'Gothic',
        text: 'in the conflagration of the whole country; a detachment of Gothic cavalry might sweep away his cottage and his family; and the power of',
      },
      {
        ref: 'SOT1 228.2',
        names: 'Gothic',
        text: 'return with an army equal to the encounter of the Gothic king.',
      },
      {
        ref: 'SOT1 228.3',
        names: 'Gothic',
        text: 'gradual decay of discipline and courage, were exterminated by the Gothic and civil wars ; and it was found impossible, without exhausting and exposing',
      },
      {
        ref: 'SOT1 228.4',
        names: 'Goths',
        text: 'But the season happened to be remarkably dry; and the Goths could traverse, without impediment, the wide and stony beds, whose centre was faintly',
      },
      {
        ref: 'SOT1 229.2',
        names: 'Gothic',
        text: 'Po, before he was overtaken by the speed of the Gothic cavalry ; since the urgency of the danger compelled him to seek a',
      },
      {
        ref: 'SOT1 229.4',
        names: 'Goths',
        text: 'The Goths were defeated : the storm was stayed,—but only to be renewed with double violence, and combined with other elements of destruction.',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Goths',
        text: '“ While Italy rejoiced in her deliverance from the Goths, a FURIOUS TEMPEST was excited among the nations of Germany, who yielded to the',
      },
      {
        ref: 'SOT1 232.3',
        names: 'Goths',
        text: 'the power of Rome was broken, in regions which neither Goths, nor Vandals, nor Germans reached.',
      },
      {
        ref: 'SOT1 233.4',
        names: 'Goths',
        text: 'the hopeless siege of Ravenna, the prudent leader of the Goths proceeded to Rimini, stretched his ravages along the sea-coast of the Adriatic, meditated',
      },
      {
        ref: 'SOT1 233.5',
        names: 'Goths',
        text: 'writers, the best disposed to exaggerate the clemency of the Goths, have freely confessed that (in the sack of Rome) a cruel slaughter was',
      },
      {
        ref: 'SOT1 234.2',
        names: 'Gothic',
        text: 'The sideboards of massy plate, and the variegated wardrobes of silk and purple, were irregularly piled in the waggons that always followed the march of a Gothic army.',
      },
      {
        ref: 'SOT1 234.3',
        names: 'Gothic',
        text: 'The Gothic nation was in arms at the FIRST SOUND OF THE TRUMPET, and in the UNCOMMON SEVERITY OF THE WINTER they rolled their',
      },
      {
        ref: 'SOT1 235.2',
        names: 'Goths',
        text: 'The deep and BLOODY traces of the march of the Goths could easily be discovered after several years.',
      },
      {
        ref: 'SOT1 236.3',
        names: 'Goths',
        text: 'During four years, the Goths ravaged and reigned over it without control.',
      },
      {
        ref: 'SOT1 237.4',
        names: 'Goths',
        text: 'Rome itself was in the possession of savage and merciless Goths.',
      },
      {
        ref: 'SOT1 237.5',
        names: 'Gothic',
        text: 'In less than seven years, the vestiges of the Gothic invasion were almost obliterated; and the city appeared to resume its former splendour and tranquillity.',
      },
      {
        ref: 'SOT1 238.5',
        names: 'Goths',
        text: 'About ten months before the sack of Rome by the Goths',
      },
      {
        ref: 'SOT1 242.2',
        names: 'Gothic',
        text: 'In the forty-five years that had elapsed since the Gothic invasion, the pomp and luxury of Rome were in some measure restored, and it',
      },
      {
        ref: 'SOT1 251.2',
        names: 'Gothic',
        text: 'cording to the observation of a Gothic historian, bore the stamp of his national origin.',
      },
      {
        ref: 'SOT1 253.3',
        names: 'Gothic',
        text: 'were made bitter; and, from the first sound of the Gothic trumpet to the extinction of the western empire, the connexion is closely established',
      },
      {
        ref: 'SOT1 255.4',
        names: 'Gothic',
        text: 'cause of Anthemius; and the more effectual support of a Gothic army enabled him to prolong his reign, and the public distress, by a',
      },
      {
        ref: 'SOT1 258.3',
        names: 'Goths',
        text: 'passed for realizing the project, which the terror of the Goths had first suggested, of transferring the court of Rome to the shores of',
      },
      {
        ref: 'SOT1 259.3',
        names: 'Goths',
        text: 'It had survived the assaults of Goths, and Vandals, and Huns.',
      },
      {
        ref: 'SOT1 264.4',
        names: 'Goths',
        text: 'conquest. “ The royalty of Theodoric was proclaimed by the Goths (March 5th, A. D. 493) with the tardy, reluctant, ambiguous consent of the',
        dated: {
          words: 'A. D. 493',
          year: {
            year: 493,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 265.2',
        names: 'Gothic',
        text: 'The power of the Cæsars was unknown in Italy; and a Gothic king reigned over Rome.',
      },
      {
        ref: 'SOT1 265.3',
        names: 'Gothic',
        text: 'longer in the west-tern hemisphere, even in the midst of Gothic darkness.',
      },
      {
        ref: 'SOT1 265.4',
        names: 'Goths',
        text: 'But, in their prophetic order, the consulship and the senate of Rome met their fate, though they fell not by the hands of Vandals or of Goths.',
      },
      {
        ref: 'SOT1 266.2',
        names: 'Goths',
        text: 'He defeated the Goths, (A. D. 552) achieved the conquest of Rome, and the fate of the senate was sealed.',
        dated: {
          words: 'A. D. 552',
          year: {
            year: 552,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 266.3',
        names: 'Goths',
        text: 'privileges of peace and war: the despair of the flying Goths found some consolation in sanguinary revenge; and three hundred youths of the noblest',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 268.3',
        names: 'Goths',
        text: 'And neither Goths nor Vandals lorded it over that still imperial city, the emperor of which, after the first transference of the seat of',
      },
      {
        ref: 'SOT1 271.2',
        names: 'Goths',
        text: 'the elements is subject to his control,—that the irruptions of Goths, Vandals, and Huns, whether on the earth, or on the sea, or on',
      },
      {
        ref: 'SOT1 325.2',
        names: 'Goths',
        text: 'at an end ; and other powers than that of Goths, Huns, Vandals, and Lombards, had to rise in later ages for its destruction',
      },
      {
        ref: 'SOT1 337.2',
        names: 'Goths',
        text: 'It had hitherto defied Goths, Persians, Avars, Saracens, and Turks.',
      },
      {
        ref: 'SOT1 347.4',
        names: 'Goths',
        text: 'of the Roman empire, from the first irruption of the Goths on Rome to the last assault of the Turks on Constantinople,-the tragic scene,—the',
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
        note: 'Backs the context of Goths, c. 238 AD–711 AD, but for what it says of 376 and 410, which the part read does not give.',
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
        ref: 'DAR 63.1',
        names: 'Heruli',
        text: 'as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Heruli',
        text: 'Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
      },
      {
        ref: 'DAR 118.4',
        names: 'Heruli',
        text: 'The three horns plucked up before it were the Heruli, the Ostrogoths, and the Vandals.',
      },
      {
        ref: 'DAR 129.2',
        names: 'Heruli',
        text: 'powers, or horns, plucked up before the papacy, were the Heruli, the Vandals, and the Ostrogoths; and this position rests upon the following statements',
      },
      {
        ref: 'DAR 129.3',
        names: 'Heruli',
        text: 'Odoacer, the leader of the Heruli, was the first of the barbarians who reigned over the Romans.',
      },
      {
        ref: 'DAR 132.1',
        names: 'Herulian',
        text: 'Accordingly, after a three years’ war, the Herulian kingdom in Italy was overthrown, Odoacer was treacherously slain, and Theodoric established his Ostrogoths in the Italian peninsula.',
      },
      {
        ref: 'DAR 135.4',
        names: 'Heruli',
        text: 'the pope out of the list first given; namely, the Heruli under Odoacer, the Vandals, and the Ostrogoths.” — Vol. III, p. 152, note',
      },
      {
        ref: 'DAR 136.1',
        names: 'Heruli',
        text: 'list, in which he puts the Lombards instead of the Heruli, the foregoing is good testimony that if we make the enumeration of the',
      },
      {
        ref: 'DAR 136.2',
        names: 'Heruli',
        text: 'three horns plucked up were the powers named; viz., the Heruli in A. D. 493, the Vandals in 534, and the Ostrogoths in 538.',
        dated: {
          words: 'A. D. 493',
          year: {
            year: 493,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 254.2',
        names: 'Heruli',
        text: 'The Heruli, Goths, and Vandals, who conquered Rome, embraced the Arian faith, and became enemies of the Catholic Church.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 465.3',
        names: 'Heruli',
        text: 'consummation), about this time, I say, Odoacer, chief of the Heruli, — a barbarian remnant of the host of Attila, left on the Alpine',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 466.1',
        names: 'Heruli',
        text: 'Theodoric, the Ostrogoth, on destroying the Heruli 467 and their kingdom at Rome and Ravenna, ruled in Italy from A. D. 493 to 526',
        cites: 'Elliott',
      },
      {
        ref: 'SDP 94.2',
        names: 'Heruli',
        text: '95 three divisions which were plucked up were the Heruli in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian',
        cites: 'Justin',
      },
      {
        ref: 'SDP 230.1',
        names: 'Heruli',
        text: 'The Vandals, who settled in Africa, were among the followers of Arius, and so also were the Heruli and Ostrogoths who settled in Italy.',
      },
      {
        ref: 'SDP 233.1',
        names: 'Heruli',
        text: 'of the extermination of the other two kingdoms-that of the Heruli and the Ostrogoths.',
      },
      {
        ref: 'SSP 159.2',
        names: 'Heruli',
        text: 'by faith an Arian, and his kingdom, that of the Heruli, was the first of the horns, according to Daniel 7:8, to be plucked',
      },
      {
        ref: 'SSP 192.1',
        names: 'Heruli',
        text: 'The ten tribes, namely, the Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the',
      },
      {
        ref: 'SSP 229.1',
        names: 'Heruli',
        text: 'The Heruli, the Vandals, and the Ostrogoths were of the Arian faith and opposed to the bishop of Rome.',
      },
      {
        ref: 'SOT1 254.2',
        names: 'Rugians',
        text: 'of the bravest subjects of Attila—the Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria, (PIEDMONT,) and',
      },
      {
        ref: 'SOT1 260.4',
        names: 'Scyrri',
        text: 'province, and Edecon, a valiant chieftain of the tribe of Scyrri, returned at the same time from Constantinople to the royal camp.',
      },
      {
        ref: 'SOT1 260.5',
        names: 'Heruli',
        text: 'Italy; and in this promiscuous multitude the names of the Heruli, the Scyrri, the Alani, the Turcilingi, and the Rugians, appear to have predominated.',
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
        ref: 'DAR 63.1',
        names: 'Franks',
        text: 'time of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Franks',
        text: 'enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
      },
      {
        ref: 'DAR 128.3',
        names: 'Franks',
        text: 'up to have been the Greeks, the Lombards, and the Franks; and Sir Isaac Newton supposes they were the Exarchate of Ravenna, the Lombards',
        cites: 'Newton',
      },
      {
        ref: 'DAR 201.2',
        names: 'Franks',
        text: 'German Synod, in the time of Carolomannus, Duke of the Franks, which, in the preface, was said to be assembled ‘Anno ab incarnatione Dom.',
      },
      {
        ref: 'DAR 462.3',
        names: 'Franks',
        text: 'They traversed, both in their march and in their return, the territories of the Franks; and they massacred their hostages as well as their captives.',
      },
      {
        ref: 'SSP 192.1',
        names: 'Franks',
        text: 'the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time, or a few years later, settled within the borders',
      },
      {
        ref: 'SSTR 8.1',
        names: 'Franks',
        text: 'peace of Germany was secured by the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the',
      },
      {
        ref: 'SSTR 22.3',
        names: 'Franks',
        text: 'their march and in their return, the territories of the Franks; and they massacred their hostages as well as their captives.',
      },
      {
        ref: 'SSTR 37.4',
        names: 'French',
        text: 'And even in the farthest extremity of continental Europe, the decline of the French monarchy invited the attacks of these insatiate fanatics.',
      },
      {
        ref: 'PREX2 139.1',
        names: 'Franks',
        text: 'peace of Germany was secured by the attachment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the',
      },
      {
        ref: 'PREX2 153.4',
        names: 'Franks',
        text: 'their march and in their return, the territories of the Franks; and they massacred their hostages as well as their captives.',
      },
      {
        ref: 'PREX2 169.1',
        names: 'French',
        text: 'And even in the farthest extremity of continental Europe, the decline of the French monarchy invited the attacks of these insatiate fanatics.',
      },
      {
        ref: 'SOT1 231.7',
        names: 'Franks',
        text: 'The victorious confederates, after having vanquished the Franks, pursued their march, and, on the last day of the year, in a season when the',
      },
      {
        ref: 'SOT1 232.2',
        names: 'Franks',
        text: 'ment of the Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed the state of quiet',
      },
      {
        ref: 'SOT1 252.3',
        names: 'Franks',
        text: 'their march and in their return, the territories of the Franks; and they massacred their hostages as well as their captives.',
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
        title: 'Treaty_of_Verdun',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Treaty_of_Verdun',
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
        ref: 'SDP 224.1',
        names: 'Maximian',
        text: 'Consequently he associated with himself a man by the name of Maximian, giving him the title of Augustus.',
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
        ref: 'DAR 352.3',
        names: 'Diocletian',
        text: 'And it is a noticeable fact that the last and most bloody of the ten persecutions continued just ten years, under Diocletian, from A. D. 302 to A. D. 312.',
        dated: {
          words: 'A. D. 302',
          year: {
            year: 302,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 224.1',
        names: 'Diocletian',
        text: 'Some radical change was necessary to prevent complete disruption, and Diocletian, the reigning emperor, conceived the idea of partitioning the territory.',
      },
      {
        ref: 'SSP 51.2',
        names: 'Diocletian',
        text: '52 the edict of persecution, by the emperor Diocletian, and his assistant, Galerius.',
      },
      {
        ref: 'SSP 53.2',
        names: 'Diocletian',
        text: 'The ten years’ persecution, which took place during the reign of Diocletian, failed to accomplish the design of its instigator, and a wonderful reaction followed.',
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
        ref: 'DAR 127.3',
        names: 'Constantine',
        text: 'a general council was called at Nicaea, by the emperor Constantine, A. D. 325, to consider and adjust it.',
        dated: {
          words: 'A. D. 325',
          year: {
            year: 325,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 136.3',
        names: 'Constantine',
        text: 'Said Pope Nicholas to Emperor Michael, “The pope, who is called God by Constantine, can never be bound or released by man; for God cannot be judged by man.”',
      },
      {
        ref: 'DAR 139.2',
        names: 'Constantine',
        text: 'But afterward, in Constantine’s time',
      },
      {
        ref: 'DAR 154.6',
        names: 'Constantine',
        text: 'The seat of government was removed by Constantine in A. D. 330 to Constantinople.',
        shares: ['seat-of-empire-330'],
        dated: {
          words: 'A. D. 330',
          year: {
            year: 330,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 249.1',
        names: 'Constantine',
        text: 'And it hence becomes a noteworthy fact that the seat of empire was removed from Rome to Constantinople by Constantine the Great in that very year.',
      },
      {
        ref: 'DAR 252.4',
        names: 'Constantine',
        text: 'On the death of Constantine, the Roman empire was divided into three parts, between his three sons, Constantius, Constantine II, and Constans.',
      },
      {
        ref: 'DAR 255.2',
        names: 'Constantine',
        text: 'Such a revolution as this, plainly defined, was accomplished; but not for nearly two hundred years after the death of Constantine.',
      },
      {
        ref: 'DAR 354.1',
        names: 'Constantine',
        text: 'But we soon reach the days of Constantine, when the church presents a new phase, rendering a far different name and another message applicable to her history.',
      },
      {
        ref: 'DAR 354.5',
        names: 'Constantine',
        text: 'by this church may be located from the days of Constantine, 355 or perhaps, rather, from his professed conversion to Christianity, A. D. 323',
      },
      {
        ref: 'DAR 402.2',
        names: 'Constantine',
        text: 'series of events reaching down perhaps to the time of Constantine, and the seven trumpets another series from that time farther on, cannot be',
      },
      {
        ref: 'DAR 404.2',
        names: 'Constantine',
        text: 'its climax as we come down to the days of Constantine, the first so-called Christian emperor, whose conversion to Christianity is dated by Mosheim',
        cites: 'Mosheim',
      },
      {
        ref: 'DAR 404.3',
        names: 'Constantine',
        text: 'Constantine aided the clergy, and put them under obligations to him.',
      },
      {
        ref: 'DAR 405.2',
        names: 'Constantine',
        text: 'The time that intervened between the reign of Constantine and the establishment of the papacy in A. D. 538 may be justly noted as',
      },
      {
        ref: 'DAR 405.3',
        names: 'Constantine',
        text: 'of the Christian doctors to adopt before the time of Constantine, were now confirmed, enlarged, and embellished in various ways.',
        cites: 'Mosheim',
      },
      {
        ref: 'DAR 406.1',
        names: 'Constantine',
        text: 'the church received from the peace and prosperity procured by Constantine, and from the imprudent methods employed to allure the different nations to embrace',
        cites: 'Mosheim',
      },
      {
        ref: 'DAR 407.3',
        names: 'Constantine',
        text: 'was true among the Roman emperors from the days of Constantine until the reign of Justinian, when he gave the same judicial power to',
        cites: 'Justin',
      },
      {
        ref: 'DAR 457.5',
        names: 'Constantine',
        text: 'first occurred A. D. 311, when it was divided between Constantine, Licinius, and Maximin; the other, A. D. 337, on the death of Constantine',
        dated: {
          words: 'A. D. 337',
          year: {
            year: 337,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 483.2',
        names: 'Constantine',
        text: 'Eleven hundred years and more had now elapsed since her foundation by Constantine.',
        cites: 'Elliott',
      },
      {
        ref: 'SDP 224.2',
        names: 'Constantine',
        text: 'Constantine was a Cæsar in the western division of the empire, and marching toward the East, he subdued, one by one, all rivals in the government.',
      },
      {
        ref: 'SDP 224.3',
        names: 'Constantine',
        text: 'With these Constantine made a league.',
      },
      {
        ref: 'SDP 225.1',
        names: 'Constantine',
        text: '“This same symbol sanctified the arms of the soldiers of Constantine; the cross glittered in their helmets, was engraved on their shields, was interwoven',
      },
      {
        ref: 'SDP 225.3',
        names: 'Constantine',
        text: 'The clothing of paganism in Christian garments was never more complete than in the days of Constantine.',
      },
      {
        ref: 'SDP 226.1',
        names: 'Constantine',
        text: 'The character of Constantine, that first Christian emperor, is aptly described by Gibbon.',
        cites: 'Gibbon',
      },
      {
        ref: 'SDP 227.1',
        names: 'Constantine',
        text: 'The first religious laws ever passed by Christians were edicts of Constantine.',
      },
      {
        ref: 'SDP 227.2',
        names: 'Constantine',
        text: 'Constantine selected the site of Constantinople with more than human wisdom.',
      },
      {
        ref: 'SDP 228.1',
        names: 'Constantine',
        text: 'This was seen in its strongest light in pagan Rome, but with Constantine the policy changed.',
      },
      {
        ref: 'SDP 228.2',
        names: 'Constantine',
        text: 'The acts of Constantine started a series of movements which developed rapidly into the antichrist of the Dark Ages.',
      },
      {
        ref: 'SDP 229.2',
        names: 'Constantine',
        text: 'Paganism and Christianity met on the battlefield when Constantine contended for the throne of Rome; paganism and Christianity met in more deadly conflict in',
      },
      {
        ref: 'SDP 229.3',
        names: 'Constantine',
        text: 'The emperor Constantine called the council, and was present in person.',
      },
      {
        ref: 'SDP 230.2',
        names: 'Constantine',
        text: 'most brilliant period of Byzantine history after the death of Constantine, and historians agree that among his greatest military achievements must be classed his',
      },
      {
        ref: 'SDP 233.2',
        names: 'Constantine',
        text: 'The new capital established by Constantine left Rome that it might be occupied by the head of the church.',
      },
      {
        ref: 'SDP 234.1',
        names: 'Constantine',
        text: 'Constantine and Justinian were the two men instrumental above all others in forming the papacy, and giving it civil power.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 235.2',
        names: 'Constantine',
        text: 'The work of Constantine and Justinian in gaining power for this new organization was parallel to the conquests of Cyrus, Alexander, and Cæsar in their conquests for their respective nations.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 245.3',
        names: 'Constantine',
        text: 'From the founding of Constantinople by Constantine in 330, the power which held that city had maintained control of the Mediterranean, for Constantinople is',
        shares: ['seat-of-empire-330'],
      },
      {
        ref: 'SSP 50.1',
        names: 'Constantine',
        text: 'The foundation was laid during the two centuries preceding the reign of Constantine for those evils which were fully developed during the two centuries following.',
      },
      {
        ref: 'SSP 53.2',
        names: 'Constantine',
        text: 'Christianity for two or more centuries following the accession of Constantine the Great, to the Roman throne may be learned from the message delivered',
      },
      {
        ref: 'SSP 55.2',
        names: 'Constantine',
        text: 'the fourth and fifth centuries, and for “Balac” is read “Constantine,” or “the Roman Emperor,” the exact history of the church is portrayed.',
      },
      {
        ref: 'SSP 61.2',
        names: 'Constantine',
        text: 'between civil and ecclesiastical power, begun in the days of Constantine, was consummated.',
      },
      {
        ref: 'SSP 149.1',
        names: 'Constantine',
        text: 'In the days of Constantine the empire was divided, Rome being the western capital, and Constantinople the eastern.',
      },
      {
        ref: 'SSP 149.2',
        names: 'Constantine',
        text: 'As early as the days of Constantine, hordes of barbarians pressed upon the frontiers of the Roman territory.',
      },
      {
        ref: 'SSP 229.1',
        names: 'Constantine',
        text: 'Constantine removed his capital from Rome to Constantinople.',
      },
      {
        ref: 'SSP 292.3',
        names: 'Constantine',
        text: 'Through the days of Constantine she made greater advances until she took her seat on the beast.',
      },
      {
        ref: 'SSTR 2.1',
        names: 'Constantine',
        text: 'The empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,” etc., in allusion to the',
      },
      {
        ref: 'SSTR 25.1',
        names: 'Constantine',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine; and it was afterwards divided between the east and the west.',
      },
      {
        ref: 'SSTR 28.2',
        names: 'Constantine',
        text: 'after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee and vicegerent.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 133.1',
        names: 'Constantine',
        text: 'The empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,“ etc, in allusion to the',
      },
      {
        ref: 'PREX2 156.1',
        names: 'Constantine',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine; and it was afterwards divided between the east and the west.',
      },
      {
        ref: 'PREX2 160.1',
        names: 'Constantine',
        text: 'after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee and vicegerent.',
        cites: 'Justin',
      },
      {
        ref: 'MWV2 121.2',
        names: 'Constantine',
        text: 'had stood more than ten centuries from its foundation by Constantine.',
      },
      {
        ref: 'PSC 147.2',
        names: 'Constantine',
        text: 'time with greater or less rigor, until the days of Constantine, A. D. 312, During that period, it is probable that one third of',
        dated: {
          words: 'A. D. 312',
          year: {
            year: 312,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PSC 148.1',
        names: 'Constantine',
        text: 'This angel sounded as the Arian heresy made its appearance, in the reign of Constantine.',
      },
      {
        ref: 'SOT1 259.4',
        names: 'Constantine',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine ; and it was afterwards divided between the east and the west.',
      },
      {
        ref: 'SOT1 268.3',
        names: 'Constantine',
        text: 'after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee and vicegerent.',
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
        ref: 'DAR 252.4',
        names: 'divided into three',
        text: 'On the death of Constantine, the Roman empire was divided into three parts, between his three sons, Constantius, Constantine II, and Constans.',
      },
      {
        ref: 'DAR 457.5',
        names: 'death of Constantine',
        text: 'This division of the Roman kingdom 458 was made at the death of Constantine, between his three sons, Constantius, Constantine II, and Constans.',
      },
      {
        ref: 'DAR 653.4',
        names: 'divided into three',
        text: 'The great city is divided into three parts; that is, the three grand divisions of the false and apostate religion of the world (the',
      },
      {
        ref: 'SDP 94.2',
        names: 'three divisions',
        text: '95 three divisions which were plucked up were the Heruli in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian',
        cites: 'Justin',
      },
      {
        ref: 'SSP 149.1',
        names: 'three divisions',
        text: 'At the death of Constantine, three divisions were made in order to seat each one of his three sons on a throne; this triple',
      },
      {
        ref: 'SSTR 2.1',
        names: 'divided into three',
        text: 'The empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,” etc., in allusion to the',
      },
      {
        ref: 'PREX2 133.1',
        names: 'divided into three',
        text: 'The empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,“ etc, in allusion to the',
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
        ref: 'DAR 130.2',
        names: 'Ulfilas',
        text: 'Our first Teutonic version of the Scriptures was by an Arian missionary, Ulfilas.',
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
        ref: 'DAR 255.2',
        names: 'conversion, so-called, of Constantine',
        text: 'of the empire from paganism to Christianity, as on the conversion, so-called, of Constantine, but such an eradication of paganism from all the elements',
      },
      {
        ref: 'DAR 354.5',
        names: 'conversion',
        text: 'days of Constantine, 355 or perhaps, rather, from his professed conversion to Christianity, A. D. 323, to the establishment of the papacy, A. D.',
        dated: {
          words: 'A. D. 323',
          year: {
            year: 323,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 404.2',
        names: 'conversion',
        text: 'the days of Constantine, the first so-called Christian emperor, whose conversion to Christianity is dated by Mosheim in A. D. 323. — Ecclesiastical Commentaries.',
        dated: {
          words: 'A. D. 323',
          year: {
            year: 323,
            era: 'AD',
          },
        },
        cites: 'Mosheim',
      },
      {
        ref: 'SDP 224.2',
        names: '312',
        text: 'It was about the year 312, when, confronted by bitter foes, whose strength he recognized, this rising light assumed a policy never before followed.',
      },
      {
        ref: 'SDP 224.3',
        names: 'story of his conversion',
        text: 'The story of his conversion is variously told, and perhaps the details are unimportant.',
      },
      {
        ref: 'SSP 57.1',
        names: '312',
        text: 'The church between 312 and 538 a. d. joined hands with the civil power.',
      },
      {
        ref: 'PSC 147.2',
        names: '312',
        text: 'or less rigor, until the days of Constantine, A. D. 312, During that period, it is probable that one third of the Christians who',
        dated: {
          words: 'A. D. 312',
          year: {
            year: 312,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 269.3',
        names: 'conversion of Constantine',
        text: 'And the hypocritical profession of the faith by many, was one of the first results of the conversion of Constantine.',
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
    differs: [
      {
        pioneer:
          "Smith gives Constantine's professed conversion as A. D. 323, after Mosheim (DAR 354.5, 404.2).",
        reference:
          'His turn to Christianity is usually dated to the campaign against Maxentius and the battle of the Milvian Bridge in October 312.',
      },
    ],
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
        ref: 'SDP 227.1',
        names: 'edict of Milan',
        text: 'In 312 the edict of Milan granted universal toleration; in 321 the first law for the worship of Sunday was published; in 325 was',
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
        title: 'Battle_of_the_Milvian_Bridge',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_the_Milvian_Bridge',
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
        ref: 'DAR 127.3',
        names: 'Arius',
        text: 'Arius, parish priest of the ancient and influential church of Alexandria, sprung his doctrine upon the world, occasioning so fierce a controversy in the',
      },
      {
        ref: 'DAR 128.1',
        names: 'Arians',
        text: 'but continued for ages to agitate the Christian world, the Arians everywhere becoming the bitter enemies of the pope and of the Roman Catholic',
      },
      {
        ref: 'DAR 129.3',
        names: 'Arian',
        text: 'rest of the barbarians, he had been instructed in the Arian heresy; but he revered the monastic and episcopal characters, and the silence of',
      },
      {
        ref: 'DAR 130.1',
        names: 'Arianism',
        text: 'preferred the more intelligible lessons of their domestic teachers; and Arianism was adopted as the national faith of the warlike converts who were seated',
      },
      {
        ref: 'DAR 130.2',
        names: 'Arian',
        text: 'Our first Teutonic version of the Scriptures was by an Arian missionary, Ulfilas.',
      },
      {
        ref: 'DAR 130.3',
        names: 'Arian',
        text: 'A pagan people took possession of Britain; Arian kings seized the greater part of the remaining 131 West; while the Lombards, long attached to',
      },
      {
        ref: 'DAR 131.2',
        names: 'Arian',
        text: 'The relation which these Arian kings sustained to the pope, from which we can see the necessity of their being overthrown to make way',
      },
      {
        ref: 'DAR 131.4',
        names: 'Arian',
        text: 'this statement occurs in the history of Odoacer, the first Arian king above mentioned, as related by Bower in his History of the Popes',
        cites: 'Bower',
      },
      {
        ref: 'DAR 132.1',
        names: 'Arian',
        text: 'As already stated he was an Arian, and the law of Odoacer subjecting the election of the pope to the approval of the king, was still retained.',
      },
      {
        ref: 'DAR 132.2',
        names: 'Arians',
        text: 'Catholics in the East, having commenced a persecution against the Arians in 523, Theodoric summoned Pope John into his presence, and thus addressed him',
      },
      {
        ref: 'DAR 133.1',
        names: 'Arian',
        text: 'who were either subject to King Theodoric, or to other Arian princes in alliance with him.”',
      },
      {
        ref: 'DAR 133.2',
        names: 'Arian',
        text: 'tomb in Ravenna the porphyry vase in which 134 his Arian subjects had enshrined his ashes.',
      },
      {
        ref: 'DAR 134.1',
        names: 'Arian',
        text: 'While the Catholics were thus feeling the restraining power of an Arian king in Italy, they were suffering a violent persecution from the Arian Vandals in Africa.',
      },
      {
        ref: 'DAR 135.1',
        names: 'Arian',
        text: 'But no decree of this nature could be carried into effect until the Arian horns which stood in its way, were plucked up.',
      },
      {
        ref: 'DAR 135.3',
        names: 'Arians',
        text: 'of Nicaea [that is, the Catholics], persecuted and oppressed the Arians wherever their influence and authority could reach; but the Nicenians, in their turn',
      },
      {
        ref: 'DAR 141.1',
        names: 'Arian',
        text: 'But this edict could not go into effect until the Arian Ostrogoths, the last of the three horns that were plucked up to make',
      },
      {
        ref: 'DAR 254.2',
        names: 'Arian',
        text: 'The Heruli, Goths, and Vandals, who conquered Rome, embraced the Arian faith, and became enemies of the Catholic Church.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 258.4',
        names: 'Arian',
        text: 'The bloody contest which placed him in the chair was decided by the interposition of an Arian king.',
        shares: ['theodoric'],
      },
      {
        ref: 'DAR 261.2',
        names: 'Arians',
        text: 'Rome and Italy were held by the Ostrogoths, who were Arians in faith, and strongly opposed to the religion of Justinian and the pope.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 94.2',
        names: 'Arianism',
        text: 'and the reason for their overthrow was their adherence to Arianism in opposition to the orthodox Catholic faith.',
      },
      {
        ref: 'SDP 229.1',
        names: 'Athanasius',
        text: 'Athanasius, the leader of one faction, was archdeacon, and afterward bishop of Alexandria, and his opponent, Arius, was presbyter in the same city.',
      },
      {
        ref: 'SDP 229.3',
        names: 'Athanasius',
        text: 'So from this false teaching of the Word in Alexandria came two leaders-Athanasius and Arius.',
      },
      {
        ref: 'SDP 230.1',
        names: 'Arianism',
        text: 'But in spite of the fact that Arianism was heresy, the doctrine spread.',
      },
      {
        ref: 'SDP 231.1',
        names: 'Arians',
        text: 'The Vandals were Arians, but Hilderis, the grandson of their chief warrior, the noted Genseric, favored the Catholic faith.',
      },
      {
        ref: 'SDP 231.2',
        names: 'Arians',
        text: '“The Arians, conscious that their reign had expired, resigned the temple to the Catholics, who rescued their saint from profane hands, performed the holy',
      },
      {
        ref: 'SDP 232.2',
        names: 'Arians',
        text: '“The Arians deplored the ruin of their church triumphant above a century in Africa; and they were justly provoked by the laws of the',
        cites: 'Justin',
      },
      {
        ref: 'SDP 234.1',
        names: 'Arianism',
        text: 'The contest between Arianism and the orthodox Catholicism was the means of enthroning the papacy.',
      },
      {
        ref: 'SSP 159.2',
        names: 'Arian',
        text: 'Odoacer was by faith an Arian, and his kingdom, that of the Heruli, was the first of the horns, according to Daniel 7:8, to',
      },
      {
        ref: 'SSP 229.1',
        names: 'Arian',
        text: 'The Heruli, the Vandals, and the Ostrogoths were of the Arian faith and opposed to the bishop of Rome.',
      },
      {
        ref: 'PSC 148.1',
        names: 'Arian',
        text: 'This angel sounded as the Arian heresy made its appearance, in the reign of Constantine.',
      },
      {
        ref: 'PSC 161.1',
        names: 'Arian',
        text: 'The great object of Justinian, in clothing the bishop of Rome with supreme authority in the church, was, if possible, to put an end to the Arian heresy.',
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
        ref: 'SDP 227.1',
        names: 'in 321',
        text: 'In 312 the edict of Milan granted universal toleration; in 321 the first law for the worship of Sunday was published; in 325 was',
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
        ref: 'DAR 127.3',
        names: 'Nicaea',
        text: 'the Christian church that a general council was called at Nicaea, by the emperor Constantine, A. D. 325, to consider and adjust it.',
        dated: {
          words: 'A. D. 325',
          year: {
            year: 325,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 132.2',
        names: 'Nicaea',
        text: 'Those who do not profess the faith of Nicaea are heretics to him, and those who do are heretics to me.',
      },
      {
        ref: 'DAR 135.3',
        names: 'Council of Nicaea',
        text: 'that the Greeks who had received the decrees of the Council of Nicaea [that is, the Catholics], persecuted and oppressed the Arians wherever their',
      },
      {
        ref: 'DAR 404.3',
        names: 'Council of Nicaea',
        text: 'He legislated for the church, called the Council of Nicaea, and was most prominent in that Council.',
      },
      {
        ref: 'SDP 226.1',
        names: 'Council of Nice',
        text: 'same year of his reign in which he convened the Council of Nice, was polluted by the execution, or rather murder, of his eldest',
      },
      {
        ref: 'SDP 227.1',
        names: 'convened at Nice',
        text: 'for the worship of Sunday was published; in 325 was convened at Nice the first ecumenical council which formulated a creed for the world.',
        dated: {
          words: '325',
          year: {
            year: 325,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 228.2',
        names: 'council held at Nice',
        text: '229 The council held at Nice was an important gathering alike to the church and the nation, for since the two have joined hands, whatever affects one affects the other.',
      },
      {
        ref: 'SDP 229.3',
        names: 'Council of Nice',
        text: 'So great was the controversy that the Council of Nice was called to settle the dispute, and deliver to the church an orthodox creed.',
      },
      {
        ref: 'SDP 230.1',
        names: 'at Nice',
        text: 'its seat at Constantinople, was the Catholic faith, as proclaimed at Nice.',
      },
      {
        ref: 'SOT1 324.2',
        names: 'council of Nice',
        text: 'year, occasioned an error, which was first rectified by the council of Nice, A D. 325; and afterwards in the sixteenth century, as is',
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
        title: 'First Council of Nicaea',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/event/First-Council-of-Nicaea-325',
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
        year: 1923,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 132.2',
        names: 'Constantinople',
        text: 'I will therefore have you to repair forthwith to Constantinople, and there to remonstrate, both in my name and your own, against the violent',
      },
      {
        ref: 'DAR 133.1',
        names: 'Constantinople',
        text: 'of carrying on a treasonable correspondence with the court of Constantinople, and machinating the ruin of the Gothic empire in Italy.” — Id., p.',
      },
      {
        ref: 'DAR 154.6',
        names: 'Constantinople',
        text: 'The seat of government was removed by Constantine in A. D. 330 to Constantinople.',
        dated: {
          words: 'A. D. 330',
          year: {
            year: 330,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 249.1',
        names: 'Constantinople',
        text: 'And it hence becomes a noteworthy fact that the seat of empire was removed from Rome to Constantinople by Constantine the Great in that very year.',
      },
      {
        ref: 'DAR 252.4',
        names: 'Constantinople',
        text: 'The removal of the seat of empire to Constantinople was the signal for the downfall of the empire.',
      },
      {
        ref: 'DAR 252.5',
        names: 'Constantinople',
        text: '253 of removing the seat of empire from Rome to Constantinople directly led.',
      },
      {
        ref: 'DAR 253.3',
        names: 'Constantinople',
        text: 'In verse 29, the transfer of empire to Constantinople we understand to be mentioned.',
        shares: ['seat-of-empire-330'],
      },
      {
        ref: 'DAR 254.4',
        names: 'Constantinople',
        text: 'removal of the seat of empire from 255 Rome to Constantinople, which contributed its measure of influence to the downfall of Rome.',
      },
      {
        ref: 'DAR 256.4',
        names: 'Constantinople',
        text: 'The adherents of this cause in Constantinople, encouraged 257 by the success of their brethren in the West, deemed it safe to commence open',
      },
      {
        ref: 'DAR 257.1',
        names: 'Constantinople',
        text: 'In this pious rebellion he depopulated Thrace, besieged Constantinople, exterminated sixty-five thousand of his fellow Christians, till he obtained the recall of the bishops',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 259.3',
        names: 'Constantinople',
        text: 'which had long existed between the sees of Rome and Constantinople as to which should have the precedency, by giving the preference to Rome',
      },
      {
        ref: 'DAR 260.6',
        names: 'Constantinople',
        text: 'the priesthood, 261 and that the most blessed archbishop of Constantinople, the new Rome, shall hold the second rank after the holy apostolic chair',
      },
      {
        ref: 'DAR 261.1',
        names: 'Constantinople',
        text: 'Toward the close of the sixth century, John of Constantinople denied the Roman supremacy, and assumed for himself the title of universal bishop; whereupon',
      },
      {
        ref: 'DAR 275.2',
        names: 'Constantinople',
        text: 'jealousy against France, artfully fostered by the English embassadors at Constantinople, and exasperated that Egypt, so long a semi-dependency of the Ottoman empire, should',
      },
      {
        ref: 'DAR 285.2',
        names: 'Constantinople',
        text: '“To take every possible means of gaining Constantinople and the Indies (for he who rules there will be the true sovereign of the world)',
      },
      {
        ref: 'DAR 285.3',
        names: 'conquest of Constantinople',
        text: 'Turks from Europe, and quiet their dissensions at the moment of the conquest of Constantinople (having excited war among the old states of Europe), by giving to Austria',
      },
      {
        ref: 'DAR 286.2',
        names: 'Constantinople',
        text: '“In the course of a few years, Russia will have Constantinople, part of Turkey, and all of Greece.',
      },
      {
        ref: 'DAR 287.1',
        names: 'Constantinople',
        text: 'Constantinople is regarded, by general consent, as the grand strategic point of Europe; and the powers have each sagacity or jealousy enough to see',
      },
      {
        ref: 'DAR 288.1',
        names: 'Constantinople',
        text: 'Russia pushed her approaches till the very outposts of Constantinople were occupied by her forces.',
      },
      {
        ref: 'DAR 288.3',
        names: 'Constantinople',
        text: 'invested in Turkish securities, the indemnity to Russian subjects in Constantinople for war losses, and the maintenance of about 100,000 prisoners of war —',
      },
      {
        ref: 'DAR 291.1',
        names: 'Constantinople',
        text: 'A correspondent of the Christian Union, writing from Constantinople under date of Oct.',
      },
      {
        ref: 'DAR 292.3',
        names: 'Constantinople',
        text: 'Serious disturbance has just taken place (September, 1896) in Constantinople, resulting in the slaughter of some two thousand Armenians.',
      },
      {
        ref: 'DAR 355.3',
        names: 'Constantinople',
        text: 'and at that time many of them suffered martyrdom in Constantinople and Rome, where the bishops and popes began to exercise the power which',
      },
      {
        ref: 'DAR 457.5',
        names: 'Constantinople',
        text: 'Constantius possessed the East, and fixed his residence at Constantinople, the metropolis of the empire.',
      },
      {
        ref: 'DAR 459.5',
        names: 'Constantinople',
        text: 'The fleet that sailed from Constantinople to Carthage consisted 460 of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 463.4',
        names: 'Constantinople',
        text: 'seat of universal empire shall be transferred from Rome to Constantinople; and they basely renounce the right of choosing their master, the only vestige',
        cites: 'Litch',
      },
      {
        ref: 'DAR 464.2',
        names: 'Constantinople',
        text: 'The imperial Roman power, of which either Rome or Constantinople had been jointly or singly the seat, whether in the West or the East',
      },
      {
        ref: 'DAR 465.3',
        names: 'Constantinople',
        text: 'abdicated; and the senate sent away the imperial insignia to Constantinople, professing to the emperor of the East that one emperor was sufficient for',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 469.5',
        names: 'Constantinople',
        text: '“Constantinople was besieged, for the first time after the extinction of the Western empire, by Chosroes, the king of Persia.”',
      },
      {
        ref: 'DAR 470.3',
        names: 'Constantinople',
        text: 'empire,’ at that period, ‘was reduced to the walls of Constantinople, with the remnant of Greece, Italy, and Africa, and some maritime cities, from',
      },
      {
        ref: 'DAR 471.4',
        names: 'Constantinople',
        text: 'While the emperor triumphed at Constantinople or Jerusalem, an obscure town on the confines of Syria was pillaged by the Saracens, and they cut',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 476.2',
        names: 'Constantinople',
        text: 'constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire; and yet they were not',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 479.5',
        names: 'Constantinople',
        text: 'They seized upon and held several of the Greek provinces, but still Greek independence was maintained in Constantinople.',
        cites: 'Litch',
      },
      {
        ref: 'DAR 481.1',
        names: 'Constantinople',
        text: 'This period amounts to three hundred ninety-one years and fifteen days, during which Ottoman supremacy was to exist in Constantinople.',
      },
      {
        ref: 'DAR 481.2',
        names: 'Constantinople',
        text: 'XIII was made, and by whose permission he reigned in Constantinople, soon after died, and was succeeded in the empire, in 1451, by Mohammed',
      },
      {
        ref: 'DAR 481.4',
        names: 'Constantinople',
        text: 'of warfare which were used in the siege in which Constantinople was to be overthrown and held in subjection, were, as we shall see',
      },
      {
        ref: 'DAR 481.6',
        names: 'Constantinople',
        text: 'Some suppose 200,000 twice told is meant, and, following some historians, they find that number of Turkish warriors in the siege of Constantinople.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'DAR 483.1',
        names: 'Constantinople',
        text: 'Respecting the use of firearms by the Turks in their campaign against Constantinople, Elliott (Horae Apocalypticae, Vol. I, pp. 482-484) thus speaks: —',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.2',
        names: 'Constantinople',
        text: 'the third part of men, i. e., the capture of Constantinople, and by consequence the destruction of the Greek empire, was owing.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.3',
        names: 'Constantinople',
        text: 'and how the Turks at length ‘rushing through the breaches,’ ‘Constantinople was subdued, her empire subverted, and her religion trampled in the dust by',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 484.2',
        names: 'Constantinople',
        text: 'It was by means of these agents, — gunpowder, firearms, and cannon, — that Constantinople was finally overcome, and given into the hands of the Turks.',
      },
      {
        ref: 'DAR 485.3',
        names: 'Constantinople',
        text: 'When Did Mohammedan Independence in Constantinople Depart? — For several years previous to 1840, the sultan had been embroiled in war with Mehemet Ali, pasha of Egypt.',
      },
      {
        ref: 'DAR 595.2',
        names: 'Constantinople',
        text: 'English and American publications on this doctrine have been sent to Holland, Germany, India, Ireland, Constantinople, Rome, and to nearly every missionary station on the globe.',
      },
      {
        ref: 'DAR 595.3',
        names: 'Constantinople',
        text: '596 Afghanistan, Cashmere, Hindostan, Thibet, Holland, Scotland, and Ireland, at Constantinople, Jerusalem, St. Helena, also on shipboard in the Mediterranean, and at New York',
        cites: 'Scott',
      },
      {
        ref: 'SDP 94.2',
        names: 'Constantinople',
        text: '538 A. D. Justinian, the emperor, whose seat was at Constantinople, working through the general Belisarius, was the power which overthrew the three kingdoms',
        cites: 'Justin',
      },
      {
        ref: 'SDP 95.3',
        names: 'Constantinople',
        text: 'A church was organized, and for years this church of Rome ranked with the churches of Jerusalem, Constantinople, and others.',
      },
      {
        ref: 'SDP 225.3',
        names: 'Constantinople',
        text: 'neglect of their master who resided in the new capital, Constantinople.',
      },
      {
        ref: 'SDP 227.2',
        names: 'Constantinople',
        text: 'Constantine selected the site of Constantinople with more than human wisdom.',
        shares: ['seat-of-empire-330'],
      },
      {
        ref: 'SDP 230.1',
        names: 'Constantinople',
        text: 'itself, the northern kingdom, which now had its seat at Constantinople, was the Catholic faith, as proclaimed at Nice.',
      },
      {
        ref: 'SDP 235.2',
        names: 'Constantinople',
        text: 'The seat of the pagan Roman government was removed to Constantinople, MarginEzra 7:11-26.',
        shares: ['seat-of-empire-330'],
      },
      {
        ref: 'SDP 245.3',
        names: 'Constantinople',
        text: 'held that city had maintained control of the Mediterranean, for Constantinople is recognized by all nations as the key to both Asia and Europe.',
      },
      {
        ref: 'SDP 246.1',
        names: 'Constantinople',
        text: 'One of the greatest checks received by the papacy was due to the influx into Italy of Greek scholars, driven from Constantinople by the incoming Mohammedans.',
      },
      {
        ref: 'SDP 247.2',
        names: 'Constantinople',
        text: 'Napoleon recognized the strength of Constantinople, so also did Russia, and there has been constant jealousy among the nations of Europe lest one should',
      },
      {
        ref: 'SDP 247.3',
        names: 'Constantinople',
        text: 'The time will come when he will remove from Constantinople, and take up his abode in Palestine; that is, plant his tabernacle between the Mediterranean and Red Seas.',
      },
      {
        ref: 'SDP 251.1',
        names: 'Constantinople',
        text: 'struggle between the north and the south, and pointed to Constantinople as the seat of contention in the last days.',
      },
      {
        ref: 'SSP 53.2',
        names: 'Constantinople',
        text: 'Constantinople, Jerusalem, Ephesus and Alexandria,-all contended for supremacy, but Rome, the seat of the dragon, was finally the acknowledged head of the Christian church.',
      },
      {
        ref: 'SSP 149.1',
        names: 'Constantinople',
        text: 'In the days of Constantine the empire was divided, Rome being the western capital, and Constantinople the eastern.',
      },
      {
        ref: 'SSP 161.2',
        names: 'Constantinople',
        text: 'eastern third of the world, and which finally centered about Constantinople, the capital of the Eastern Empire, show, with equal clearness, the wonderful foresight',
      },
      {
        ref: 'SSP 168.1',
        names: 'Constantinople',
        text: '668), the Saracen army appeared under the walls of Constantinople.',
      },
      {
        ref: 'SSP 169.1',
        names: 'Constantinople',
        text: 'The citizens of Constantinople loaded ships with combustibles, sent these into the midst of the fleet of the enemy, and the Arabs with their',
      },
      {
        ref: 'SSP 169.2',
        names: 'Constantinople',
        text: 'The failure of the Arabs to capture Constantinople during these years was due to the absence of a centralized government; for the Saracens were',
      },
      {
        ref: 'SSP 171.2',
        names: 'Constantinople',
        text: 'Constantinople had numerous emperors, but the Greek government grew weaker, and the time of its destruction was stealthily approaching.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 172.2',
        names: 'Constantinople',
        text: 'the Greek emperor, and the princess left her home in Constantinople to live in the harem of the Turk.',
      },
      {
        ref: 'SSP 176.2',
        names: 'Constantinople',
        text: 'There are four great waymarks in the world’s history connected with Constantinople.',
      },
      {
        ref: 'SSP 177.1',
        names: 'Constantinople',
        text: 'This prophecy was published to the world, but there were events transpiring which also called the attention of nations to Constantinople.',
      },
      {
        ref: 'SSP 178.1',
        names: 'Constantinople',
        text: 'peaceably, or in battle, which one of them shall occupy Constantinople, the “Sick Man” will speedily take his departure from Europe.',
      },
      {
        ref: 'SSP 229.1',
        names: 'Constantinople',
        text: 'Constantine removed his capital from Rome to Constantinople.',
        shares: ['seat-of-empire-330'],
      },
      {
        ref: 'SSP 304.3',
        names: 'Constantinople',
        text: 'Constantinople was for some time a rival of the rising queen; she, too, was seated upon seven hills; but finally, the rise of Mohammedanism',
      },
      {
        ref: 'SSTR 3.3',
        names: 'Constantinople',
        text: 'from the woody shores of Dalmatia, to the walls of Constantinople.',
        cites: 'Gibbon, Vol. 5, p',
      },
      {
        ref: 'SSTR 5.2',
        names: 'Constantinople',
        text: 'deceitful promises to the courts of Arcadius and Honorius, (of Constantinople and Rome,) till he declared and executed his resolution of invading the dominions',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 13.2',
        names: 'Constantinople',
        text: 'The fleet that sailed from Constantinople to Carthage, consisted of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded one hundred thousand men.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 16.1',
        names: 'Constantinople',
        text: 'enterprise had been concerted between the courts of Ravenna and Constantinople, for the recovery of the valuable province, and the ports of Sicily were',
      },
      {
        ref: 'SSTR 17.3',
        names: 'Constantinople',
        text: 'From the Hellespont to Thermophlae, and the suburbs of Constantinople, he ravaged, without resistance and without mercy, the provinces of Thrace and Macedonia.',
        shares: ['attila-balkans-447'],
      },
      {
        ref: 'SSTR 24.1',
        names: 'Constantinople',
        text: 'to the shores of Africa, and transforming Carthage into another Constantinople.',
      },
      {
        ref: 'SSTR 25.1',
        names: 'Constantinople',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine; and it was afterwards divided between the east and the west.',
        shares: ['seat-of-empire-330'],
      },
      {
        ref: 'SSTR 25.2',
        names: 'Constantinople',
        text: 'seat of universal empire shall be transferred from Rome to Constantinople; and they basely renounce the right of choosing their master, the only vestige',
      },
      {
        ref: 'SSTR 26.1',
        names: 'Constantinople',
        text: 'sacred ornaments of the throne and palace, were transferred to Constantinople, where Zeno reigned, under the title of sole emperor.',
      },
      {
        ref: 'SSTR 27.1',
        names: 'Constantinople',
        text: 'The imperial Roman power, of which either Rome or Constantinople had been jointly or singly the seat, whether in the west or the east',
      },
      {
        ref: 'SSTR 28.2',
        names: 'Constantinople',
        text: 'Constantinople divided with it the empire of the world.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.3',
        names: 'Constantinople',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 32.2',
        names: 'Constantinople',
        text: 'And ‘the Roman empire,’ at that period, ‘was reduced to the walls of Constantinople, with the remnant of Greece, Italy, and',
      },
      {
        ref: 'SSTR 32.3',
        names: 'Constantinople',
        text: 'years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or the ransom of the Roman empire: a thousand',
      },
      {
        ref: 'SSTR 33.1',
        names: 'Constantinople',
        text: 'The whole city of Constantinople was invested—and the inhabitants descried with terror the flaming signals of the European and Asiatic shores.',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Constantinople',
        text: 'While the emperor triumphed at Constantinople or Jerusalem, an obscure town on the confines of Syria was pillaged by the Saracens, and they cut',
      },
      {
        ref: 'SSTR 42.3',
        names: 'Constantinople',
        text: 'constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were not',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 48.2',
        names: 'Constantinople',
        text: 'nothing; they “must go to the heads of religion at Constantinople,” that is, the Sultan.',
      },
      {
        ref: 'SSTR 49.5',
        names: 'Constantinople',
        text: 'They seized upon and held several of the Greek provinces, but still Greek independence was maintained in Constantinople.',
      },
      {
        ref: 'SSTR 51.3',
        names: 'Constantinople',
        text: 'This period amounts to three hundred and ninety-one years and fifteen days; during which Ottoman supremacy was to exist in Constantinople.',
      },
      {
        ref: 'SSTR 51.4',
        names: 'Constantinople',
        text: 'Deacozes was made, and by whose permission he reigned in Constantinople, soon after died, and was succeeded in the empire, in 1451, by Mahomet',
      },
      {
        ref: 'SSTR 52.1',
        names: 'Constantinople',
        text: 'The arms and mode of warfare by which the siege of Constantinople was to be overthrown, and held in subjection were distinctly noticed by the revelator.—1.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SSTR 52.3',
        names: 'Constantinople',
        text: 'Some suppose 200.000 twice told is meant, and then following some historians, find that number of Turkish warriors in the siege of Constantinople.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SSTR 53.1',
        names: 'Constantinople',
        text: 'the arrow and the spear that the Turkish warriors encompassed Constantinople; and the breastplates of the horsemen, in reference to the more destructive implements',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 54.2',
        names: 'Constantinople',
        text: 'or stone of sufficient size to batter the walls of Constantinople?”',
      },
      {
        ref: 'SSTR 58.1',
        names: 'Constantinople',
        text: 'from Rev. Mr. Goodell, missionary of the American Board at Constantinople, addressed to he Board, and by them published in the Missionary Herald, for',
      },
      {
        ref: 'SSTR 62.1',
        names: 'Constantinople',
        text: 'all the world, the ambassadors of the great powers at Constantinople, in a collective official note declared that their governments were unanimously agreed upon',
      },
      {
        ref: 'SSTR 63.7',
        names: 'Constantinople',
        text: 'The Sultan did despatch Rifat Bey in a government 64 steamer (which left Constantinople Aug.',
      },
      {
        ref: 'SSTR 64.3',
        names: 'Constantinople',
        text: '18, 1840, dated, Constantinople, Aug.',
      },
      {
        ref: 'SSTR 65.3',
        names: 'Constantinople',
        text: 'Read the following, from the same writer quoted above, dated, “Constantinople, August 12th, 1840:”',
      },
      {
        ref: 'SSTR 66.3',
        names: 'Constantinople',
        text: 'The letter is dated “Constantinople, August 12.”',
      },
      {
        ref: 'PREX2 134.4',
        names: 'Constantinople',
        text: 'from the woody shores of Dalmatia, to the walls of Constantinople.',
        cites: 'Gibbon, vol. V',
      },
      {
        ref: 'PREX2 136.2',
        names: 'Constantinople',
        text: 'deceitful promises to the courts of Arcadius and Honorius, (of Constantinople and Rome,) till he declared and executed his resolution of invading the dominions',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 144.2',
        names: 'Constantinople',
        text: 'The fleet that sailed from Constantinople to Carthage, consisted of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded one hundred thousand men.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 147.2',
        names: 'Constantinople',
        text: 'enterprise had been concerted between the courts of Ravenna and Constantinople, for the recovery of that valuable province, and the ports of Sicily were',
      },
      {
        ref: 'PREX2 148.4',
        names: 'Constantinople',
        text: 'From the Hellespont to Thermopylæ, and the suburbs of Constantinople, he ravaged, without resistance and without mercy, the provinces of Thrace and Macedonia.',
        shares: ['attila-balkans-447'],
      },
      {
        ref: 'PREX2 155.1',
        names: 'Constantinople',
        text: 'to the shores of Africa, and transforming Carthage into another Constantinople.',
      },
      {
        ref: 'PREX2 156.1',
        names: 'Constantinople',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine; and it was afterwards divided between the east and the west.',
        shares: ['seat-of-empire-330'],
      },
      {
        ref: 'PREX2 156.2',
        names: 'Constantinople',
        text: 'seat of universal empire shall be transferred from Rome to Constantinople; and they basely renounce the right of choosing their master, the only vestige',
      },
      {
        ref: 'PREX2 157.1',
        names: 'Constantinople',
        text: 'sacred ornaments of the throne and palace, were transferred to Constantinople, where Zeno reigned, under the title of sole emperor.',
      },
      {
        ref: 'PREX2 158.1',
        names: 'Constantinople',
        text: 'The imperial Roman power, of which either Rome or Constantinople had been jointly or singly the seat, whether in the west or the east',
      },
      {
        ref: 'PREX2 160.1',
        names: 'Constantinople',
        text: 'Constantinople divided with it the empire of the world.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 162.3',
        names: 'Constantinople',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 163.4',
        names: 'Constantinople',
        text: 'empire,’ at that period, ‘was reduced to the walls of Constantinople, with the remnant of Greece, Italy, and Africa, and some maritime cities, from',
      },
      {
        ref: 'PREX2 164.2',
        names: 'Constantinople',
        text: 'The whole city of Constantinople was invested,-and 165 the inhabitants descried with terror the flaming signals of the European and Asiatic shores.',
      },
      {
        ref: 'PREX2 166.2',
        names: 'Constantinople',
        text: 'While the emperor triumphed at Constantinople or Jerusalem, an obscure town on the confines of Syria was pillaged by the Saracens, and they cut',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 173.3',
        names: 'Constantinople',
        text: 'constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were not',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 179.4',
        names: 'Constantinople',
        text: 'they “must 180 go to the heads of religion at Constantinople,” that is the Sultan.',
      },
      {
        ref: 'PREX2 181.1',
        names: 'Constantinople',
        text: 'They seized upon and held several of the Greek provinces, but still Greek independence was maintained in Constantinople.',
      },
      {
        ref: 'PREX2 183.1',
        names: 'Constantinople',
        text: 'This period amounts to three hundred and ninety-one years and fifteen days; during which Ottoman supremacy was to exist in Constantinople.',
      },
      {
        ref: 'PREX2 183.2',
        names: 'Constantinople',
        text: 'Deacozes was made, and by whose permission he reigned in Constantinople, soon after died, and was succeeded in the empire, in 1451, by Mahomet',
      },
      {
        ref: 'PREX2 183.3',
        names: 'Constantinople',
        text: 'The arms and mode of warfare by which the siege of Constantinople was to be overthrown, and held in subjection were distinctly noticed by the revelator.—l.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'PREX2 183.5',
        names: 'Constantinople',
        text: 'Some suppose 200,000 twice told is meant, and then following some historians, find that number of Turkish warriors in the siege of Constantinople.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'PREX2 184.3',
        names: 'Constantinople',
        text: 'the arrow and the spear that the Turkish warriors encompassed Constantinople; and the breastplates of the horsemen, in reference to the more destructive implements',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 185.2',
        names: 'Constantinople',
        text: 'or stone of sufficient size to batter the walls of Constantinople?”',
        cites: 'Daubuz',
      },
      {
        ref: 'PREX2 189.4',
        names: 'Constantinople',
        text: 'from Rev. Mr. Goodell, missionary of the American Board at Constantinople, addressed to the Board, and by them published in the Missionary Herald, for',
      },
      {
        ref: 'PREX2 193.4',
        names: 'Constantinople',
        text: 'all the world, the ambassadors of the great powers at Constantinople, in a collective official note declared that their governments were unanimously agreed upon',
      },
      {
        ref: 'PREX2 195.6',
        names: 'Constantinople',
        text: '5 The Sultan did despatch Rifat Bey, in a government steamer, (which left Constantinople Aug.',
      },
      {
        ref: 'PREX2 196.1',
        names: 'Constantinople',
        text: '18, 1840, dated “Constantinople, Aug.',
      },
      {
        ref: 'PREX2 197.3',
        names: 'Constantinople',
        text: 'Read the following, from the same writer quoted above, dated “Constantinople, August 12, 1840:”—',
      },
      {
        ref: 'PREX2 198.3',
        names: 'Constantinople',
        text: 'The letter is dated “Constantinople, Aug.12.”',
      },
      {
        ref: 'APEC 117.2',
        names: 'fall of Constantinople',
        text: 'After the fall of Constantinople, or the Turkish power located there, we may not look for any very signal event to take place as an index of the',
      },
      {
        ref: 'MWV2 115.4',
        names: 'Constantinople',
        text: 'the east, by the aid of the eastern emperor at Constantinople.',
      },
      {
        ref: 'MWV2 118.2',
        names: 'Constantinople',
        text: 'About this time the Greek church, in Constantinople, was so harassed by the Papal authority, that it gave rise to a saying among them',
      },
      {
        ref: 'MWV2 119.2',
        names: 'Constantinople',
        text: 'of the Greek or Eastern Empire, when the Turks took Constantinople, was five prophetic months, or one hundred and fifty years.',
      },
      {
        ref: 'MWV2 120.2',
        names: 'Constantinople',
        text: 'in vain 121 attempted to subdue the Eastern Empire at Constantinople, and made but little progress in conquering Europe, now to take Constantinople, and',
      },
      {
        ref: 'MWV2 121.2',
        names: 'Constantinople',
        text: 'that the history informs us that Mahomet II, came against Constantinople about the year A. D. 1450, with 122 an army of 400,000 1Some',
        dated: {
          words: 'A. D. 1450',
          year: {
            year: 1450,
            era: 'AD',
          },
        },
      },
      {
        ref: 'MWV2 122.1',
        names: 'Constantinople',
        text: 'were first used by the Turks at the taking of Constantinople, they having one single cannon that took 70 yoke of oxen to draw',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'PSC 154.2',
        names: 'Constantinople',
        text: '“John Paleologus emperor of Constantinople, was dead, and his brother, Constantine Dracozes,*The original publication had the spelling “Deacozes.” would not venture to ascend the',
      },
      {
        ref: 'PSC 155.1',
        names: 'Constantinople',
        text: 'The Turks very soon after this addressed themselves to the work of reducing Constantinople.',
      },
      {
        ref: 'PSC 161.1',
        names: 'Constantinople',
        text: 'At the time when Justinian, emperor of Constantinople, decreed the bishop of Rome head of all bishops and churches, and by his arms reduced',
        cites: 'Justin',
      },
      {
        ref: 'APEC 116.4',
        names: 'Constantinople',
        text: 'Hence, we may expect that when the second period closes, with it will close the reign of the Ottomans 117 in Constantinople.',
      },
      {
        ref: 'APEC 118.1',
        names: 'Constantinople',
        text: 'Has, then, the Ottoman supremacy in Constantinople been broken, or has it been lost?',
      },
      {
        ref: 'APEC 118.5',
        names: 'Constantinople',
        text: 'from Rev. Mr. Goodell, missionary of the American Board at Constantinople, addressed to the Board, and by them published in the Missionary Herald, for',
      },
      {
        ref: 'APEC 120.1',
        names: 'Constantinople',
        text: 'The article concludes thus: “The day they (the nations of Europe) counted their numbers, was to be the last of Constantinople; and that day has everywhere come.”',
      },
      {
        ref: 'APEC 120.2',
        names: 'Constantinople',
        text: 'So, according to all our leading periodicals, the last of Constantinople has come.',
      },
      {
        ref: 'APEC 121.2',
        names: 'Constantinople',
        text: 'all the world, the ambassadors of the great powers at Constantinople, in a collective official note, declared, that their governments were unanimously agreed upon',
      },
      {
        ref: 'APEC 123.3',
        names: 'Constantinople',
        text: 'Rifat Bey left Constantinople for Egypt, with the ultimatum, August 5th, 1840.',
      },
      {
        ref: 'APEC 124.6',
        names: 'Constantinople',
        text: 'That time ended and their power was broken, and Christian power restored to Constantinople.',
      },
      {
        ref: 'HST August 1,  1840, page 70.2',
        names: 'Constantinople',
        text: 'time to be directed especially towards the affairs of the east—Constantinople, and the surrounding nations.',
      },
      {
        ref: 'HST August 1,  1840, page 70.10',
        names: 'Constantinople',
        text: 'the empire, before that brother dared ascend the throne of Constantinople and reign, he sent his embassadors to Anereth, the Turkish sultan, and requested',
      },
      {
        ref: 'HST August 1,  1840, page 70.12',
        names: 'Constantinople',
        text: 'the 11th of August, 1840, when the Ottoman power in Constantinople may be expected to be broken.',
      },
      {
        ref: 'SOT1 225.2',
        names: 'Constantinople',
        text: 'from the woody shores of Dalmatia, to the walls of Constantinople.—The Goths were directed by the bold and artful genius of Alaric.—In the midst',
      },
      {
        ref: 'SOT1 226.2',
        names: 'Constantinople',
        text: '“an edict was published at Constantinople, which declared the promotion of Alaric to the rank of master-general of the eastern Illyricum; and the unhappy',
      },
      {
        ref: 'SOT1 242.3',
        names: 'Constantinople',
        text: 'After Genseric had secured the empire of the Mediterranean, the emperors of Rome and of Constantinople strove in vain to dispossess him of his power.',
      },
      {
        ref: 'SOT1 243.5',
        names: 'Constantinople',
        text: 'The fleet that sailed from Constantinople to Carthage consisted of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded one hundred thousand men.',
      },
      {
        ref: 'SOT1 246.2',
        names: 'Constantinople',
        text: 'enterprise had been concerted between the courts of Ravenna and Constantinople, for the recovery of that valuable province, and the ports of Sicily were',
      },
      {
        ref: 'SOT1 253.3',
        names: 'Constantinople',
        text: 'After the death of Attila, the emperors both of Rome and Constantinople vainly attempted to recover from Genseric the province of Africa and the empire of the sea.',
      },
      {
        ref: 'SOT1 258.3',
        names: 'Constantinople',
        text: 'to the shores of Africa, and transforming Carthage into another Constantinople.',
      },
      {
        ref: 'SOT1 259.4',
        names: 'Constantinople',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine ; and it was afterwards divided between the east and the west.',
        shares: ['seat-of-empire-330'],
      },
      {
        ref: 'SOT1 260.4',
        names: 'Constantinople',
        text: 'the tribe of Scyrri, returned at the same time from Constantinople to the royal camp.',
      },
      {
        ref: 'SOT1 260.5',
        names: 'Constantinople',
        text: 'the office of his secretary, and was repeatedly sent to Constantinople, to represent the person, and signify the',
      },
      {
        ref: 'SOT1 262.3',
        names: 'Constantinople',
        text: 'seat of universal empire shall be transferred from Rome to Constantinople ; and they basely renounce the right of choosing their master, the only',
      },
      {
        ref: 'SOT1 264.2',
        names: 'Constantinople',
        text: 'sacred ornaments of the throne and palace, were transferred to Constantinople, where Zeno reigned, under the title of sole emperor.',
      },
      {
        ref: 'SOT1 264.4',
        names: 'Constantinople',
        text: 'east.”‡ The imperial Roman power, of which either Rome or Constantinople had been jointly or singly the seat, whether in the west or the',
      },
      {
        ref: 'SOT1 268.3',
        names: 'Constantinople',
        text: 'Constantinople divided with it the empire of the world.',
      },
      {
        ref: 'SOT1 274.3',
        names: 'Constantinople',
        text: 'Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.',
      },
      {
        ref: 'SOT1 275.2',
        names: 'Constantinople',
        text: 'camp was maintained for ten years in the province of Constantinople.*',
      },
      {
        ref: 'SOT1 276.2',
        names: 'Constantinople',
        text: 'at that period, “ was reduced to the walls of Constantinople, with the remnant of Greece, Italy, and Africa, and some maritime cities, from',
      },
      {
        ref: 'SOT1 276.4',
        names: 'Constantinople',
        text: 'The whole city of Constantinople was invested,—and the inhabitants descried',
      },
      {
        ref: 'SOT1 279.2',
        names: 'Constantinople',
        text: 'While the emperor triumphed at Constantinople or Jerusalem, an obscure town on the confines of Syria was pillaged by the Saracens, and they cut',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Constantinople',
        text: 'Constantinople was besieged by Chosroes; and a Persian army was defeated by the emperor Heraclius on Mount Taurus, and a Roman camp was established',
      },
      {
        ref: 'SOT1 291.3',
        names: 'Constantinople',
        text: 'constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were not',
      },
      {
        ref: 'SOT1 292.2',
        names: 'Constantinople',
        text: 'protected the majesty of Rome, and delayed the servitude of Constantinople ; that invigorated the defence of the Christians, and scattered among their enemies',
      },
      {
        ref: 'SOT1 302.4',
        names: 'Constantinople',
        text: '“ The rise and progress of the Ottomans (says Gibbon), the present sovereigns of Constantinople, are connected with the most important scenes of modern history.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 309.3',
        names: 'Constantinople',
        text: 'provinces of Rome were irretrievably sacrificed; and the emperor of Constantinople was a prisoner in the hands of the Turkish monarch.',
      },
      {
        ref: 'SOT1 310.2',
        names: 'Constantinople',
        text: 'as far as the mountains of Georgia, the neighbourhood of Constantinople, the holy city of Jerusalem, and the spicy groves of Arabia Felix.',
      },
      {
        ref: 'SOT1 312.2',
        names: 'Constantinople',
        text: 'the provinces of the Roman empire, and from Arzeroum to Constantinople, and the unknown regions of the West.',
      },
      {
        ref: 'SOT1 314.3',
        names: 'Constantinople',
        text: 'rise and progress of the Ottomans, the present sovereigns of Constantinople, are connected with the most important scenes in modern history ; but they',
      },
      {
        ref: 'SOT1 315.2',
        names: 'Constantinople',
        text: 'shepherds of Scythia; and, had the Tartars undertaken the siege, Constantinople must have yielded to the fate of Pekin, Samarcand, and Bagdad.”*',
      },
      {
        ref: 'SOT1 318.6',
        names: 'Constantinople',
        text: 'Constantinople, whose decline is almost coeval with her foundation, had often, in the',
      },
      {
        ref: 'SOT1 320.2',
        names: 'Constantinople',
        text: 'slain or driven into the Danube, and Sigismond, escaping to Constantinople by the river and the Black Sea, returned, after a long circuit, to',
      },
      {
        ref: 'SOT1 325.2',
        names: 'Constantinople',
        text: 'The rays of royalty still shone on the towers of Constantinople; and the eastern empire shared not the fate of the western.',
      },
      {
        ref: 'SOT1 326.2',
        names: 'Constantinople',
        text: 'hands, notwithstanding that they pushed at both, neither Rome nor Constantinople ever fell.',
      },
      {
        ref: 'SOT1 327.2',
        names: 'Constantinople',
        text: 'paid, from the confines of China to the neighbourhood of Constantinople, as he long maintained an undisputed dominion; but the conquest of Turkestan finally',
      },
      {
        ref: 'SOT1 328.3',
        names: 'Constantinople',
        text: 'lesser principalities of Germany or Italy, if the remains of Constantinople had not still represented the wealth and populousness of a kingdom.',
      },
      {
        ref: 'SOT1 329.2',
        names: 'Constantinople',
        text: 'his own; and, on the refusal of the emperor John, Constantinople was more closely pressed by the calamities of war and famine.',
      },
      {
        ref: 'SOT1 329.7',
        names: 'Constantinople',
        text: 'In 1421 the Ottoman empire was reunited under Amurath II, who, in the following year, laid siege in vain to Constantinople, with “an army of two hundred thousand Turks.”',
      },
      {
        ref: 'SOT1 330.4',
        names: 'Constantinople',
        text: 'Whenever victory attended his arms, he looked to Constantinople as finally the seat of his empire ; and whether he was a descendant of',
      },
      {
        ref: 'SOT1 330.5',
        names: 'Constantinople',
        text: 'For by the same authority, with all concurrent history, we learn, that on the 9th of February 1451, Mahomet II., the conqueror of Constantinople',
      },
      {
        ref: 'SOT1 331.3',
        names: 'Constantinople',
        text: 'The siege of Constantinople by the Turks attracts our attention to the person and character of the great destroyer.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 334.4',
        names: 'Constantinople',
        text: 'elucidation of the subsequent predictions descriptive of the siege of Constantinople and the subversion of the eastern empire, may, as well as all their',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SOT1 334.6',
        names: 'Constantinople',
        text: 'in his heart; he incessantly sighed for the possession of Constantinople ; and the Greeks, by their own indiscretion, afforded the first pretence of',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 335.4',
        names: 'Constantinople',
        text: 'But the siege of Constantinople was deferred till the ensuing spring.',
      },
      {
        ref: 'SOT1 336.2',
        names: 'Constantinople',
        text: 'prayers of the prophet, we shall speedily become masters of Constantinople.’',
      },
      {
        ref: 'SOT1 336.3',
        names: 'Constantinople',
        text: 'the towns and villages as far as the gates of Constantinople; submission was spared and protected; whatever presumed to resist was exterminated with fire',
      },
      {
        ref: 'SOT1 337.2',
        names: 'Constantinople',
        text: 'Constantinople had often before stood secure, when seemingly on the verge of ruin.',
      },
      {
        ref: 'SOT1 338.4',
        names: 'Constantinople',
        text: 'After a siege of forty days, the fate of Constantinople',
      },
      {
        ref: 'SOT1 339.4',
        names: 'Constantinople',
        text: 'the ensuing day, the first on which the fate of Constantinople could no longer be averted, terminated the time for which the Turks were',
      },
      {
        ref: 'SOT1 340.2',
        names: 'Constantinople',
        text: 'set his eyes and his heart on the towers of Constantinople.',
      },
      {
        ref: 'SOT1 340.5',
        names: 'Constantinople',
        text: 'During the siege of Constantinople, the words of peace and capitulation had been sometimes pronounced; and several embassies had passed between the camp and',
      },
      {
        ref: 'SOT1 341.3',
        names: 'Constantinople',
        text: 'After a siege of fifty-three days, Constantinople, which had defied the power of Chosroes, the Chagan and the Caliphs, was irretrievably subdued by the',
        cites: 'Rycaut',
      },
      {
        ref: 'SOT1 341.4',
        names: 'Constantinople',
        text: 'Constantinople was irretrievably subdued. “ Her empire,” says Gibbon, “ was only subverted by the Latins; her religion was trampled in the dust by the Moslem conquerors.',
        shares: ['mehmed-ii'],
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 342.2',
        names: 'Constantinople',
        text: 'whole mass of the Turkish powers at the siege of Constantinople, is magnified by Ducas, Chalcondyles, and Leonard of Chios, to the amount of',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SOT1 343.2',
        names: 'Constantinople',
        text: 'the arrow and the spear that the Turkish warriors encompassed Constantinople ; and the breastplates of the horsemen, in reference to the more destructive',
      },
      {
        ref: 'SOT1 344.5',
        names: 'Constantinople',
        text: 'or stone of sufficient size to batter the walls of Constantinople?’',
      },
      {
        ref: 'SOT1 346.3',
        names: 'Constantinople',
        text: 'The deliverance of Constantinople from their power was chiefly ascribed to a noble and terrible invention at that period; and a deserter from the',
      },
      {
        ref: 'SOT1 347.2',
        names: 'Constantinople',
        text: 'was for the first time made in the walls of Constantinople, by which the Turkish avengers of idolatry and transgressions entered.',
      },
      {
        ref: 'SOT1 347.3',
        names: 'Constantinople',
        text: 'A circumstance that distinguishes the siege of Constantinople is the reunion of the ancient and modern artillery.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SOT1 347.4',
        names: 'Constantinople',
        text: 'on Rome to the last assault of the Turks on Constantinople,-the tragic scene,—the issue of a mad ambition and of a corrupted faith,—cannot be',
      },
      {
        ref: 'SOT1 350.2',
        names: 'Constantinople',
        text: 'but when all was in action, and the walls of Constantinople were the field of combat, where the Turks were to crown their victories',
      },
      {
        ref: 'SOT1 351.2',
        names: 'Constantinople',
        text: 'The gates and ramparts of Constantinople were pierced in a thousand places.',
      },
      {
        ref: 'SOT1 352.3',
        names: 'Constantinople',
        text: 'the memorable twenty-ninth of May, disorder and rapine prevailed in Constantinople, till the eighth hour of the same day, when the sultan himself passed',
      },
      {
        ref: 'SOT1 354.2',
        names: 'Constantinople',
        text: 'The Turks long continued to maintain the power by which they overflowed the countries, and won Constantinople.',
      },
      {
        ref: 'SOT1 355.2',
        names: 'Constantinople',
        text: 'Half a century expired from the taking of Constantinople to the beginning of the Reformation ; and how lamentable is it still, notwithstanding the',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SOT1 357.5',
        names: 'Constantinople',
        text: 'the popedom, during the very time of the siege of Constantinople, instead of repenting of the works of the hands of his predecessors, “',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SOT1 361.3',
        names: 'Constantinople',
        text: '“ Constantinople, says Gibbon, after having described its fall, no longer appertains to the Roman historian; and it is before the sepulchre of the',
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
        note: 'Backs the context of Constantinople, 330 AD–1453 AD, but for what it says of 1204 and 1923, which the part read does not give.',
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
        ref: 'SSTR 7.1',
        names: 'Toulan',
        text: '“About four years after the victorious Toulan had assumed the title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Toulan',
        text: '“About four years after the victorious Toulan had assumed the title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Toulan',
        text: 'About four years after the victorious Toulan had assumed the title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched',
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
        ref: 'DAR 154.6',
        names: 'seat of government was removed by Constantine',
        text: 'The seat of government was removed by Constantine in A. D. 330 to Constantinople.',
        shares: ['constantine'],
        dated: {
          words: 'A. D. 330',
          year: {
            year: 330,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 249.1',
        names: 'seat of empire',
        text: 'And it hence becomes a noteworthy fact that the seat of empire was removed from Rome to Constantinople by Constantine the Great in that very year.',
      },
      {
        ref: 'DAR 252.4',
        names: 'removal of the seat',
        text: 'The removal of the seat of empire to Constantinople was the signal for the downfall of the empire.',
      },
      {
        ref: 'DAR 252.5',
        names: 'seat of empire',
        text: 'and to this the fatal step 253 of removing the seat of empire from Rome to Constantinople directly led.',
      },
      {
        ref: 'DAR 253.3',
        names: 'transfer of empire to Constantinople',
        text: 'In verse 29, the transfer of empire to Constantinople we understand to be mentioned.',
        shares: ['constantinople'],
      },
      {
        ref: 'DAR 254.4',
        names: 'removal of the seat',
        text: 'pagan and all other opposing religions, it would signify the removal of the seat of empire from 255 Rome to Constantinople, which contributed its',
      },
      {
        ref: 'DAR 481.2',
        names: 'seat of empire',
        text: 'But although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'SDP 227.2',
        names: 'the site of Constantinople',
        text: 'Constantine selected the site of Constantinople with more than human wisdom.',
        shares: ['constantinople'],
      },
      {
        ref: 'SDP 235.2',
        names: 'removed to Constantinople',
        text: 'The seat of the pagan Roman government was removed to Constantinople',
        shares: ['constantinople'],
      },
      {
        ref: 'SDP 245.3',
        names: 'founding of Constantinople by Constantine',
        text: 'From the founding of Constantinople by Constantine in 330, the power which held that city had maintained control of the Mediterranean, for Constantinople is',
        shares: ['constantine'],
      },
      {
        ref: 'SDP 246.1',
        names: 'founding of Constantinople',
        text: 'As the founding of Constantinople is a guidepost in history, so the capture of that city in 1453 is another landmark.',
      },
      {
        ref: 'SSP 176.2',
        names: 'it was founded',
        text: 'First, when it was founded in 330 a. d. second, its capture by the Turks July 27, 1449; third, when the sultan of Turkey',
        dated: {
          words: '330 a. d.',
          year: {
            year: 330,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 229.1',
        names: 'removed his capital from Rome to Constantinople',
        text: 'Constantine removed his capital from Rome to Constantinople.',
        shares: ['constantinople'],
      },
      {
        ref: 'SSTR 1.2',
        names: 'seat of empire',
        text: 'The first decisive step in the downfall of Rome, was the removal of the seat of empire from the west to the east.',
      },
      {
        ref: 'SSTR 25.1',
        names: 'transferred to Constantinople',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine; and it was afterwards divided between the east and the west.',
        shares: ['constantinople'],
      },
      {
        ref: 'SSTR 28.2',
        names: 'seat of empire',
        text: 'the emperor of which, after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 51.4',
        names: 'seat of empire',
        text: 'But, although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'PREX2 132.2',
        names: 'seat of empire',
        text: 'The first decisive step, as has been already remarked, in the downfall of Rome, was the removal of the seat of empire from the west to the east.',
      },
      {
        ref: 'PREX2 156.1',
        names: 'transferred to Constantinople',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine; and it was afterwards divided between the east and the west.',
        shares: ['constantinople'],
      },
      {
        ref: 'PREX2 160.1',
        names: 'seat of empire',
        text: 'the emperor of which, after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 183.2',
        names: 'seat of empire',
        text: 'But, although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'SOT1 233.3',
        names: 'seat of empire',
        text: 'For after the seat of empire was transferred to Ravenna, and the existence of the imperial throne was no longer compromised, even by the',
      },
      {
        ref: 'SOT1 233.4',
        names: 'seat of empire',
        text: 'During a period of six hundred and nineteen years, the seat of empire had never been violated by the presence of a foreign enemy.',
      },
      {
        ref: 'SOT1 259.4',
        names: 'transferred to Constantinople',
        text: 'But the imperial power had first been transferred to Constantinople, by Constantine ; and it was afterwards divided between the east and the west.',
        shares: ['constantinople'],
      },
      {
        ref: 'SOT1 268.3',
        names: 'seat of empire',
        text: 'the emperor of which, after the first transference of the seat of empire by Constantine, often held the emperor of Rome as his nominee',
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
        ref: 'SDP 55.1',
        names: 'Christmas',
        text: 'Nations and peoples to-day, unconscious of their origin, are perpetuating Babylonian religious customs when they celebrate Christmas with feasting, lighted candles, holly, and mistletoe.',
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
        ref: 'DAR 252.4',
        names: 'Constantius',
        text: 'On the death of Constantine, the Roman empire was divided into three parts, between his three sons, Constantius, Constantine II, and Constans.',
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
        ref: 'DAR 57.5',
        names: 'ten kingdoms',
        text: 'Rome, before its division into ten kingdoms, lost that iron tenacity which it possessed to a superlative degree during the first centuries of its career.',
      },
      {
        ref: 'DAR 57.6',
        names: 'divided into ten parts',
        text: 'the image to which the toes belonged, 58 was finally divided into ten parts.',
      },
      {
        ref: 'DAR 62.2',
        names: 'ten divisions',
        text: 'From this digression we return to the inquiry, Do the toes represent the ten divisions of the Roman empire?',
      },
      {
        ref: 'DAR 62.3',
        names: 'ten kingdoms',
        text: 'The ten horns, beyond controversy, represent the ten kingdoms into which Rome was divided.',
      },
      {
        ref: 'DAR 63.1',
        names: 'ten kingdoms',
        text: 'that is, the precise time from which each of the ten kingdoms that arose on the ruins of the Roman empire is to be',
      },
      {
        ref: 'DAR 63.2',
        names: 'ten kingdoms',
        text: 'view that the ten toes of the image denote the ten kingdoms, we are sometimes reminded that Rome, before its division into ten kingdoms',
      },
      {
        ref: 'DAR 64.2',
        names: 'ten kingdoms',
        text: 'only a few years prior to its final disruption into ten kingdoms.',
      },
      {
        ref: 'DAR 65.1',
        names: 'ten kingdoms',
        text: 'There, then, we look for the ten kingdoms; and there we find them.',
      },
      {
        ref: 'DAR 66.2',
        names: 'ten kingdoms',
        text: 'But the ten kingdoms did not become one.',
      },
      {
        ref: 'DAR 67.2',
        names: 'ten kingdoms',
        text: 'The ten kingdoms continue still.',
      },
      {
        ref: 'DAR 69.2',
        names: 'ten kingdoms',
        text: 'this side of the division of the Roman empire into ten kingdoms; which division was accomplished, as already noticed, between 351 and 483.',
      },
      {
        ref: 'DAR 72.3',
        names: 'ten kingdoms',
        text: 'further be asked, by way of objection, Have not the ten kingdoms, in the days of which the kingdom of 73 God was to',
      },
      {
        ref: 'DAR 73.2',
        names: 'ten kingdoms',
        text: '“So it is, and has been, respecting the ten kingdoms of Europe once under the Roman scepter.',
      },
      {
        ref: 'DAR 74.2',
        names: 'ten kingdoms',
        text: '“It is certain that the Roman empire was divided into ten kingdoms; and though they might be sometimes more and sometimes fewer, yet they',
        cites: 'Scott',
      },
      {
        ref: 'DAR 118.2',
        names: 'ten kingdoms',
        text: 'As already noticed in chapter 2, Rome was divided into ten kingdoms, enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the',
      },
      {
        ref: 'DAR 125.2',
        names: 'ten kingdoms',
        text: 'The rise of the ten horns, or the division of Rome into ten kingdoms, between the years A. D. 351 and 483, has already been noticed.',
        dated: {
          words: 'A. D. 351',
          year: {
            year: 351,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 126.3',
        names: 'ten kingdoms',
        text: 'Perhaps enough has already been said respecting the fourth beast (Rome) and the ten horns, or ten kingdoms, which arose therefrom.',
      },
      {
        ref: 'DAR 128.3',
        names: 'ten kingdoms',
        text: 'one; for they, as such, never constituted one of the ten kingdoms, three of which were to be plucked up before the little horn.',
      },
      {
        ref: 'DAR 131.1',
        names: 'northern barbarians',
        text: 'Florence, p. 14, says: “Nearly all the wars which the northern barbarians carried on in Italy, it may be here remarked, were occasioned by',
      },
      {
        ref: 'DAR 135.4',
        names: 'ten kingdoms',
        text: 'Elliott, in his Horae Apocalypticae, makes two enumerations of the ten kingdoms which rose out of the Roman empire, varying the second list from',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 136.1',
        names: 'ten kingdoms',
        text: 'good testimony that if we make the enumeration of the ten kingdoms while the Heruli were a ruling power, they were one of the',
      },
      {
        ref: 'DAR 155.1',
        names: 'barbarians that subverted the Roman empire',
        text: 'The barbarians that subverted the Roman empire in the changes, attritions, and transformations of those times, became converts to the Catholic faith, and the',
      },
      {
        ref: 'DAR 258.2',
        names: 'northern barbarians',
        text: 'years into the past, and the rude paganism of the northern barbarians is pouring down upon the nominally Christian empire of Western Rome, triumphing',
      },
      {
        ref: 'DAR 454.3',
        names: 'ten divisions',
        text: 'the breaking up of the old Roman empire into its ten divisions, of which, in the first four trumpets, we have a description.',
      },
      {
        ref: 'DAR 457.2',
        names: 'armies of unknown barbarians',
        text: 'was dissolved; its genius was humbled in the dust; and armies of unknown barbarians, issuing from the frozen regions of the North, had established',
        cites: 'Gibbon’s',
      },
      {
        ref: 'DAR 467.2',
        names: 'barbarian hordes',
        text: 'The fearful ravages of these barbarian hordes, who, under their bold but cruel and desperate leaders, devastated and finally subdued Rome, are vividly portrayed in the following spirited lines: —',
      },
      {
        ref: 'DAR 467.4',
        names: 'these barbarians',
        text: 'Fearful as were the calamities brought upon the empire by the first incursions of these barbarians, they were comparatively light as contrasted with the calamities which were to follow.',
      },
      {
        ref: 'DAR 504.2',
        names: 'ten kingdoms',
        text: 'strength unto the [papal] beast;” or is one of the ten kingdoms that arose out of the Western empire of Rome, as indicated by',
      },
      {
        ref: 'DAR 533.2',
        names: 'ten kingdoms',
        text: 'Rome, with the ten kingdoms into which it was divided, as represented by the ten toes of the image, the ten horns of the',
      },
      {
        ref: 'DAR 660.2',
        names: 'ten kingdoms',
        text: 'The Ten Horns. — On this subject, see remarks on Daniel 7:8, where they are shown to represent the ten kingdoms 661 that arose out of the Roman empire.',
      },
      {
        ref: 'DAR 661.1',
        names: 'ten kingdoms',
        text: 'the epoch of the papacy by the formation of the ten kingdoms of the Western empire.',
      },
      {
        ref: 'DAR 737.4',
        names: 'ten kingdoms',
        text: 'The ten kingdoms which arose out of the old Roman empire, are symbolized by the ten horns on the fourth beast of Daniel 7.',
      },
      {
        ref: 'DAR 737.6',
        names: 'ten kingdoms',
        text: 'take the position that the Huns were one of the ten kingdoms; of these eight, two, Bossuet and Bishop Newton, followed by Dr. Clarke',
        cites: 'Newton',
      },
      {
        ref: 'SDP 93.2',
        names: 'between the years 351 and 483 A. D',
        text: 'Barbarian hordes from the north of Europe and Asia swept over the Roman empire between the years 351 and 483 A. D., crushing the government into ten parts.',
        dated: {
          words: '483 A. D.',
          year: {
            year: 483,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 94.1',
        names: 'divided into ten parts',
        text: 'Judgment came to Rome when these barbarians overran the empire with fire and sword, and the kingdom was divided into ten parts.',
      },
      {
        ref: 'SDP 224.1',
        names: 'Barbarian hordes',
        text: 'Barbarian hordes pressed the empire on all sides, and the downfall of Rome was imminent.',
      },
      {
        ref: 'SDP 230.2',
        names: 'divided into ten parts',
        text: 'the vision of Daniel 7, the Roman kingdom would be divided into ten parts, represented by the ten horns of the fourth beast, and',
      },
      {
        ref: 'SDP 235.1',
        names: 'ten divisions',
        text: 'It is the period during which the little horn, that plucked up three of the ten divisions of the Roman empire, should bear sway.',
      },
      {
        ref: 'SSP 149.2',
        names: 'hordes of barbarians',
        text: 'As early as the days of Constantine, hordes of barbarians pressed upon the frontiers of the Roman territory.',
      },
      {
        ref: 'SSP 159.2',
        names: 'ten divisions',
        text: 'Rome was now broken into fragments, and the ten divisions presented to the prophet Daniel were each given power.',
      },
      {
        ref: 'SSP 159.3',
        names: 'invasions of the barbarians',
        text: 'In the distress caused by the numerous invasions of the barbarians, the bishop of the Roman diocese had acted well his part.',
      },
      {
        ref: 'SSP 160.3',
        names: 'Barbarian warfare',
        text: 'Barbarian warfare is terrible; the crushing of a nation calls out the armory of heaven, and angels veil their faces from the scenes of cruelty and bloodshed.',
      },
      {
        ref: 'SSP 162.1',
        names: 'barbarian hordes',
        text: 'The barbarian hordes had spent their strength in the overthrow of the Western Empire, and had, in the course of a few years, laid aside their savage ways,',
      },
      {
        ref: 'SSP 195.1',
        names: 'three barbarian tribes',
        text: 'chapter of that prophecy, the power which plucked up the three barbarian tribes before referred to, “shall speak great words against the Most High',
        shares: ['papacy'],
      },
      {
        ref: 'SSP 228.1',
        names: 'ten divisions',
        text: 'The pagan Roman Empire was broken into ten divisions as described in the',
      },
      {
        ref: 'SSP 296.2',
        names: 'ten divisions',
        text: 'These are the ten divisions of the Roman Empire, prophesied of in the eighth chapter of Revelation, and symbolized by the mixture of iron',
      },
      {
        ref: 'SSP 304.3',
        names: 'invasion of the West by the barbarians',
        text: 'The invasion of the West by the barbarians of the North, extended the power, and increased the wealth and influence of Rome.',
      },
      {
        ref: 'SSP 305.1',
        names: 'barbarians',
        text: 'There, barbarians, “after being satiated with blood and plunder, lowered their reeking swords before the intellectual power that met them face to face; recently',
      },
      {
        ref: 'SSTR 10.4',
        names: 'armies of unknown barbarians',
        text: 'was dissolved; its genius was humbled in the dust; and armies of unknown barbarians, issuing from the frozen regions of the north, had established',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 142.1',
        names: 'armies of unknown barbarians',
        text: 'was dissolved; its genius was humbled in the dust; and armies of unknown barbarians, issuing from the frozen regions of the north, had established',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PSC 168.2',
        names: 'ten kingdoms',
        text: 'A tenth part of the city, (one of the ten kingdoms into which the empire was originally divided France,) fell, in the same hour in which the witnesses were slain.',
      },
      {
        ref: 'SOT1 236.5',
        names: 'armies of unknown barbarians',
        text: 'was dissolved; its genius was humbled in the dust; and armies of unknown barbarians, issuing from the frozen regions of the north, had established',
      },
      {
        ref: 'SOT1 258.2',
        names: 'crowd of barbarians',
        text: 'in pieces, and disappeared from off the earth, before a crowd of barbarians, congregated within its ancient territories, whom, in other days, it would',
      },
    ],
    context:
      'Between the late fourth and the late fifth century the western Roman empire was overrun by Germanic and other peoples who set up their own kingdoms on its soil. Writers on prophecy have listed ten such kingdoms to match the ten horns and toes, the lists varying; Smith follows a list of Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons and Lombards, placing the division between 351 and 483. Historians date the main settlements from the Gothic crossing of the Danube in 376 to the end of the western emperors in 476. From these kingdoms grew the nations of western Europe.',
    references: [
      {
        title: 'Migration Period',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Migration_Period',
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
        ref: 'SSTR 6.1',
        names: 'Stilicho',
        text: '“When Stilicho seemed to abandon his sovereign in the unguarded palace of Milan, he had probably calculated the term of his absence, the distance',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 137.1',
        names: 'Stilicho',
        text: '“When Stilicho seemed to abandon his sovereign in the unguarded palace of Milan, he had probably calculated the term of his absence, the distance',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 225.4',
        names: 'Stilicho',
        text: 'When resisted and attacked by Stilicho, the general of the Romans, Alaric concluded a treaty with the eastern emperor, and',
      },
      {
        ref: 'SOT1 227.3',
        names: 'Stilicho',
        text: 'Stilicho alone had courage and authority to resist this disgraceful measure, which would have abandoned Rome and Italy to',
      },
      {
        ref: 'SOT1 228.3',
        names: 'Stilicho',
        text: 'The prudence and vigour of Stilicho were conspicuous on this occasion, which revealed at the same time the weakness of the falling empire.',
      },
      {
        ref: 'SOT1 228.4',
        names: 'Stilicho',
        text: 'When Stilicho seemed to abandon his sovereign in the unguarded palace of Milan, he had probably calculated the term of his absence, the distance',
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
        ref: 'DAR 127.1',
        names: 'Julian',
        text: '“All the inhabitants of the earth belong to her,” said Julian; and Claudian declared her to be “the fountain of laws.”',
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
        ref: 'DAR 130.2',
        names: 'Alaric',
        text: 'The first conqueror of Rome, Alaric, and the first conqueror of Africa, Genseric, were Arians.',
      },
      {
        ref: 'DAR 455.5',
        names: 'Alaric',
        text: 'The first sore and heavy judgment which fell on Western Rome in its downward course, was the war with the Goths under Alaric, who opened the way for later inroads.',
      },
      {
        ref: 'DAR 456.1',
        names: 'Alaric',
        text: 'The whole territory of Attica was blasted by the baneful presence of Alaric.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'DAR 457.1',
        names: 'Alaric',
        text: '“Alaric again stretched his ravages over Italy.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 458.1',
        names: 'Alaric',
        text: 'first trumpet refers to the ravages of the Goths under Alaric, in this we naturally look for the next succeeding act of invasion which',
      },
      {
        ref: 'DAR 460.1',
        names: 'Alaric',
        text: 'empire, has deserved an equal rank with the names of Alaric and Attila.”',
      },
      {
        ref: 'DAR 466.1',
        names: 'Alaric',
        text: 'but prematurely pronounced on the first taking of Rome by Alaric, — might be considered as at length accomplished: ‘Clarissimum terrarum lumen extinctum est,’',
        cites: 'Elliott',
      },
      {
        ref: 'SSP 150.1',
        names: 'Alaric',
        text: 'In the year 408 Alaric descended upon Italy.',
        dated: {
          words: '408',
          year: {
            year: 408,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 157.2',
        names: 'Alaric',
        text: 'A Roman, Attalus, was seated on the throne by Alaric, the Goth, and recognized as sovereign by the rightful heir to the throne.',
      },
      {
        ref: 'SSTR 3.1',
        names: 'Alaric',
        text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself, “the scourge of God.”',
      },
      {
        ref: 'SSTR 3.3',
        names: 'Alaric',
        text: 'The Goths were directed by the bold and artful genius of Alaric.',
        cites: 'Gibbon, Vol. 5, p',
      },
      {
        ref: 'SSTR 4.1',
        names: 'Alaric',
        text: '“Alaric traversed, without resistance, the plains of Macedonia and Thessaly.',
        cites: 'Gibbon, Vol. 5, p',
      },
      {
        ref: 'SSTR 5.2',
        names: 'Alaric',
        text: '“The birth of Alaric, the glory of his past exploits, and the confidence in his future designs, insensibly united the body of the nation',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 6.1',
        names: 'Alaric',
        text: 'by a strong detachment of the Gothic army; and as Alaric approached the walls, or rather the suburbs of Milan, he enjoyed the proud',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 6.2',
        names: 'Alaric',
        text: 'Alaric was first conquered in 403.',
        dated: {
          words: '403',
          year: {
            year: 403,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 9.1',
        names: 'Alaric',
        text: 'After this invasion of the empire by Radagaisus, Alaric again returned, invaded Italy in 408, and in 410 he besieged, took, and sacked Rome, and died the same year.',
      },
      {
        ref: 'SSTR 9.3',
        names: 'Alaric',
        text: 'The whole territory of Attica was blasted by the baneful presence of Alaric.',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 10.2',
        names: 'Alaric',
        text: '“Alaric again stretched his ravages over Italy.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 15.1',
        names: 'Alaric',
        text: 'by Gibbon, and associated in equal rank with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 134.2',
        names: 'Alaric',
        text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself “the scourge of God.”',
      },
      {
        ref: 'PREX2 134.4',
        names: 'Alaric',
        text: 'The Goths were directed by the bold and artful genius of Alaric.',
        cites: 'Gibbon, vol. V',
      },
      {
        ref: 'PREX2 135.1',
        names: 'Alaric',
        text: '“Alaric traversed, without resistance, the plains of Macedonia and Thessaly.',
        cites: 'Gibbon, vol. V',
      },
      {
        ref: 'PREX2 136.2',
        names: 'Alaric',
        text: '“The birth of Alaric, the glory of his past exploits, and the confidence in his future designs, insensibly united the body of the nation',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 137.1',
        names: 'Alaric',
        text: 'by a strong detachment of the Gothic army; and as Alaric approached the walls, or rather the suburbs, of Milan, he enjoyed the proud',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 138.1',
        names: 'Alaric',
        text: 'Alaric was first conquered in 403.',
        dated: {
          words: '403',
          year: {
            year: 403,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 140.1',
        names: 'Alaric',
        text: 'After this invasion of the empire by Radagaisus, Alaric again returned, invaded Italy in 408, and in 410 he besieged, took, and sacked Rome, and died the same year.',
      },
      {
        ref: 'PREX2 140.3',
        names: 'Alaric',
        text: 'The whole territory of Attica was blasted by the baneful presence of Alaric.',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 141.2',
        names: 'Alaric',
        text: '“Alaric again stretched his ravages over Italy.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 146.2',
        names: 'Alaric',
        text: 'by Gibbon, and associated in equal rank with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.15',
        names: 'Alaric',
        text: '1st Trumpet—(Revelation 8:7.)—The invasion of the Roman empire by the Northern Goths, under Alaric, a. d.',
      },
      {
        ref: 'SOT1 225.2',
        names: 'Alaric',
        text: 'Goths were directed by the bold and artful genius of Alaric.—In the midst of a divided court, and a discontented people, the emperor Arcadius',
      },
      {
        ref: 'SOT1 225.3',
        names: 'Alaric',
        text: 'Alaric traversed, without resistance, the plains of Mace-donia and Thessaly.',
      },
      {
        ref: 'SOT1 225.4',
        names: 'Alaric',
        text: 'When resisted and attacked by Stilicho, the general of the Romans, Alaric concluded a treaty with the eastern emperor, and',
      },
      {
        ref: 'SOT1 226.2',
        names: 'Alaric',
        text: 'edict was published at Constantinople, which declared the promotion of Alaric to the rank of master-general of the eastern Illyricum; and the unhappy provincials',
      },
      {
        ref: 'SOT1 226.3',
        names: 'Alaric',
        text: '“ The scarcity of facts, and the uncertainty of dates, oppose our attempts to describe the circumstances of the first invasion of Italy by the arms of Alaric.',
      },
      {
        ref: 'SOT1 227.2',
        names: 'Alaric',
        text: 'away his cottage and his family; and the power of Alaric could destroy this happiness which he was not able either to taste or',
      },
      {
        ref: 'SOT1 227.3',
        names: 'Alaric',
        text: 'The arts of flattery concealed the danger, till Alaric approached the palace of Milan.',
      },
      {
        ref: 'SOT1 228.4',
        names: 'Alaric',
        text: 'by a strong detachment of the Gothic army; and as Alaric approached the walls, or rather the suburbs, of Milan, he enjoyed the proud',
      },
      {
        ref: 'SOT1 229.3',
        names: 'the barbarians',
        text: 'And in the last, and almost hopeless extremity, after the barbarians had already proposed the indignity of a capitulation, the imperial captive was suddenly',
      },
      {
        ref: 'SOT1 230.4',
        names: 'Alaric',
        text: 'Alaric was first defeated in the year 403; and in',
        dated: {
          words: '403',
          year: {
            year: 403,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 231.7',
        names: 'Alaric',
        text: '“ The invasion of Gaul, which Alaric had designed, was executed by the remains of the great army of Radagaisus.',
      },
      {
        ref: 'SOT1 233.3',
        names: 'Alaric',
        text: 'of the Cæsars was thrice besieged and finally sacked by Alaric; and when Rome was evacuated, Italy was ravaged.',
      },
      {
        ref: 'SOT1 233.4',
        names: 'Alaric',
        text: 'silence, that the barbarians should evacuate the confines of Italy, Alaric, (in the year 408), with bold and rapid marches, passed the Alps and',
        dated: {
          words: '408',
          year: {
            year: 408,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 235.2',
        names: 'Alaric',
        text: 'The whole territory of Attica was BLASTED by the baneful presence of Alaric.',
      },
      {
        ref: 'SOT1 236.3',
        names: 'Alaric',
        text: 'Alaric again stretched his ravages over Italy.',
      },
      {
        ref: 'SOT1 237.4',
        names: 'Alaric',
        text: 'Alaric died, A. D. 410,—the very year of the sack of Rome.',
        dated: {
          words: 'A. D. 410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 239.3',
        names: 'Alaric',
        text: 'whose name deserves an equal rank with the names of Alaric and Attila, in the destruction of the Roman empire; or, in other words',
      },
      {
        ref: 'SOT1 245.3',
        names: 'Alaric',
        text: 'by Gibbon, and associated in equal rank with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 335.5',
        names: 'Alaric',
        text: 'Alaric, as recorded by Gibbon, solemnly assevered, that he felt a secret and preternatural impulse, which directed, and even compelled, his march to the gates of Rome.',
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
        ref: 'DAR 63.1',
        names: 'Huns',
        text: 'respect to the time of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Huns',
        text: 'Rome was divided into ten kingdoms, enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the',
      },
      {
        ref: 'DAR 135.4',
        names: 'Huns',
        text: 'that he put the Allemanni in place 136 of the Huns, and the Bavarians in place of the Lombards, a variation which can be',
      },
      {
        ref: 'DAR 257.1',
        names: 'Huns',
        text: 'by the success of Vitalian, who, with an army of Huns and Bulgarians, for the most part idolaters, declared himself the champion of the',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 461.3',
        names: 'Huns',
        text: 'he carried on at the head of his hordes of Huns.',
      },
      {
        ref: 'DAR 461.4',
        names: 'Huns',
        text: 'He came from the East gathering his Huns, and poured them down, as we shall see, with the rapidity of a flashing meteor, suddenly on the empire.',
      },
      {
        ref: 'DAR 483.2',
        names: 'Huns',
        text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 737.4',
        names: 'Huns',
        text: 'Some name the Huns as one of these divisions, others put the Alemanni in place of the Huns.',
      },
      {
        ref: 'DAR 737.5',
        names: 'Huns',
        text: 'Machiavelli, the historian of Florence, writing simply as a historian, names the Huns as one of the nations principally concerned in the breaking up of the Roman empire.',
        cites: 'Machiavelli',
      },
      {
        ref: 'DAR 737.6',
        names: 'Huns',
        text: 'Of these nine authorities, eight take the position that the Huns were one of the ten kingdoms; of these eight, two, Bossuet and Bishop',
      },
      {
        ref: 'SSP 155.2',
        names: 'Huns',
        text: 'hundred years previous to the final downfall of Rome, the Huns, one of the wildest of the Scythian tribes, had pressed upon the empire',
      },
      {
        ref: 'SSP 156.1',
        names: 'Huns',
        text: '157 by the Visigoths, and the Huns retreated to northern Italy.',
      },
      {
        ref: 'SSP 157.1',
        names: 'Huns',
        text: 'Attila, king of the Huns, died in 453.',
        dated: {
          words: '453',
          year: {
            year: 453,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 158.2',
        names: 'Hun',
        text: 'Orestes was a Pannonian by birth, and for years a faithful follower of Attila, the Hun.',
      },
      {
        ref: 'SSP 192.1',
        names: 'Huns',
        text: 'Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time, or a few years',
      },
      {
        ref: 'SSTR 16.1',
        names: 'Huns',
        text: 'world, prevented their designs, by exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the',
      },
      {
        ref: 'SSTR 17.3',
        names: 'Huns',
        text: 'and Hadrianople might perhaps escape this dreadful irruption of the Huns; but the words, the most expressive of total extirpation and erasure, 18 are',
      },
      {
        ref: 'SSTR 18.1',
        names: 'Huns',
        text: 'In the memorable invasions of Gaul and Italy, the Huns were naturally attracted by the wealth and fertility of these provinces.',
      },
      {
        ref: 'SSTR 18.2',
        names: 'Huns',
        text: 'At the head of his brave and faithful Huns, Attila occupied in person the center of the line.',
      },
      {
        ref: 'SSTR 19.2',
        names: 'Huns',
        text: 'The inland towns, Vicenza, Verona, and Bergamo, were exposed to the rapacious cruelty of the Huns.',
      },
      {
        ref: 'SSTR 22.3',
        names: 'Thuringians',
        text: 'The Thuringians served in the army of Attila; they traversed, both in their march and in their return, the territories of the Franks; and',
      },
      {
        ref: 'SSTR 24.1',
        names: 'Huns',
        text: 'after the waters were made bitter, and when hordes of Huns mingled with other savages in the northern regions of Italy.',
      },
      {
        ref: 'SSTR 24.3',
        names: 'Huns',
        text: 'It had survived the assaults of Goths and Vandals, and Huns.',
      },
      {
        ref: 'PREX2 147.2',
        names: 'Huns',
        text: 'world, prevented their designs, by exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the',
      },
      {
        ref: 'PREX2 148.4',
        names: 'Huns',
        text: 'and Hadrianople might perhaps escape this dreadful irruption of the Huns; but the words, the most expressive of total extirpation, and erasure, are applied',
      },
      {
        ref: 'PREX2 149.1',
        names: 'Huns',
        text: 'In the memorable invasions of Gaul and Italy, the Huns were naturally attracted by the wealth and fertility of these provinces.',
      },
      {
        ref: 'PREX2 149.2',
        names: 'Huns',
        text: 'At the head of his brave and faithful Huns, Attila occupied in person the centre of the line.',
      },
      {
        ref: 'PREX2 150.2',
        names: 'Huns',
        text: 'and Bergamo, were exposed to the rapacious cruelty of the Huns, Milan and Pavia submitted, without resistance, to the loss of their wealth; and',
      },
      {
        ref: 'PREX2 153.4',
        names: 'Thuringians',
        text: 'The Thuringians served in the army of Attila; they traversed, both in their march and in their return, the territories of the Franks; and',
      },
      {
        ref: 'PREX2 155.1',
        names: 'Huns',
        text: 'after the waters were made bitter, and when hordes of Huns mingled with other savages in the northern regions of Italy.',
      },
      {
        ref: 'PREX2 155.3',
        names: 'Huns',
        text: 'It had survived the assaults of Goths and Vandals, and Huns.',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.16',
        names: 'Huns',
        text: '2d Trumpet—The invasion of the mighty and numerous hordes of the Huns, under Attila, a. d.',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Huns',
        text: 'the great wall was possessed, after the flight of the Huns, by the victorious Sinepi, &c.*—The North must have been alarmed and agitated by',
      },
      {
        ref: 'SOT1 246.2',
        names: 'Huns',
        text: 'world, prevented their designs, by exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the',
      },
      {
        ref: 'SOT1 247.3',
        names: 'Huns',
        text: 'and Hadrianople might perhaps escape this dreadful irruption of the Huns; but the words, the most expressive of total extirpation and erasure, are applied',
      },
      {
        ref: 'SOT1 247.4',
        names: 'Huns',
        text: 'In the memorable invasions of Gaul and Italy, the Huns were naturally attracted by the wealth and fertility of these provinces.',
      },
      {
        ref: 'SOT1 248.2',
        names: 'Huns',
        text: 'At the head of his brave and faithful Huns, Attila occupied in person the centre of the line.',
      },
      {
        ref: 'SOT1 248.4',
        names: 'Huns',
        text: 'The inland towns, Vicenza, Verona, and Bergamo, were exposed to the rapacious cruelty of the Huns.',
      },
      {
        ref: 'SOT1 250.5',
        names: 'Huns',
        text: 'Attila, the son of Mundzuk, deduced his noble, perhaps his regal, descent, from the ancient Huns, who had formerly contended with the monarchs of China.',
      },
      {
        ref: 'SOT1 251.2',
        names: 'Huns',
        text: 'The haughty step and demeanour of the king of the Huns, expressed the consciousness of his superiority over the rest of mankind; and he',
      },
      {
        ref: 'SOT1 251.3',
        names: 'Huns',
        text: 'One of the shepherds of the Huns who perceived that a heifer who was grazing had wounded herself in the foot, curiously followed the',
      },
      {
        ref: 'SOT1 252.3',
        names: 'Thuringians',
        text: 'The Thuringians served in the army of Attila; they traversed, both in their march and in their return, the territories of the Franks; and',
      },
      {
        ref: 'SOT1 258.3',
        names: 'Huns',
        text: 'after the waters were made bitter, and when hordes of Huns mingled with other savages in the northern regions of Italy.',
      },
      {
        ref: 'SOT1 259.3',
        names: 'Huns',
        text: 'It had survived the assaults of Goths, and Vandals, and Huns.',
      },
      {
        ref: 'SOT1 260.3',
        names: 'Huns',
        text: 'fourth, or shows us again how the incursion of the Huns and the death of Attila, is linked to the downfall and subversion of',
      },
      {
        ref: 'SOT1 260.4',
        names: 'Huns',
        text: '“ The two last ambassadors of the Huns, Orestes, a noble subject of the Pannonian province, and Edecon, a valiant chieftain of the tribe',
      },
      {
        ref: 'SOT1 260.5',
        names: 'Huns',
        text: 'When that province was ceded to the Huns, he entered into the service of Attila, his lawful sovereign, obtained the office of his secretary',
      },
      {
        ref: 'SOT1 271.2',
        names: 'Huns',
        text: 'subject to his control,—that the irruptions of Goths, Vandals, and Huns, whether on the earth, or on the sea, or on a fixed determinate',
      },
      {
        ref: 'SOT1 325.2',
        names: 'Huns',
        text: 'an end ; and other powers than that of Goths, Huns, Vandals, and Lombards, had to rise in later ages for its destruction, till',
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
        title: 'Hun',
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
        ref: 'DAR 63.1',
        names: 'Ostrogoths',
        text: 'to the time of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Ostrogoths',
        text: 'divided into ten kingdoms, enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the',
      },
      {
        ref: 'DAR 118.4',
        names: 'Ostrogoths',
        text: 'The three horns plucked up before it were the Heruli, the Ostrogoths, and the Vandals.',
      },
      {
        ref: 'DAR 129.2',
        names: 'Ostrogoths',
        text: 'before the papacy, were the Heruli, the Vandals, and the Ostrogoths; and this position rests upon the following statements of historians.',
      },
      {
        ref: 'DAR 130.1',
        names: 'Ostrogoths',
        text: 'Again he says (p. 547): “The Ostrogoths, the Burgundians, the Suevi, and the Vandals, who had listened to the eloquence of the Latin clergy',
        dated: {
          words: '547',
          year: {
            year: 547,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 132.1',
        names: 'Ostrogothic',
        text: 'Theodoric had come to the throne of the Ostrogothic kingdom in Moesia and Pannonia.',
      },
      {
        ref: 'DAR 135.4',
        names: 'Ostrogoths',
        text: 'given; namely, the Heruli under Odoacer, the Vandals, and the Ostrogoths.” — Vol. III, p. 152, note 1.',
      },
      {
        ref: 'DAR 136.2',
        names: 'Ostrogoths',
        text: 'in A. D. 493, the Vandals in 534, and the Ostrogoths in 538.',
      },
      {
        ref: 'DAR 141.1',
        names: 'Ostrogoths',
        text: 'this edict could not go into effect until the Arian Ostrogoths, the last of the three horns that were plucked up to make room',
      },
      {
        ref: 'DAR 261.2',
        names: 'Ostrogoths',
        text: 'into effect; for Rome and Italy were held by the Ostrogoths, who were Arians in faith, and strongly opposed to the religion of Justinian',
        cites: 'Justin',
      },
      {
        ref: 'DAR 262.2',
        names: 'Ostrogoths',
        text: 'The whole nation of the Ostrogoths had been assembled for the siege of Rome; but success did not attend their efforts.',
      },
      {
        ref: 'DAR 464.2',
        names: 'Ostrogoth',
        text: '“A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by right of conquest.',
      },
      {
        ref: 'DAR 466.1',
        names: 'Ostrogoth',
        text: 'Theodoric, the Ostrogoth, on destroying the Heruli 467 and their kingdom at Rome and Ravenna, ruled in Italy from A. D. 493 to 526',
        cites: 'Elliott',
      },
      {
        ref: 'SDP 94.2',
        names: 'Ostrogoths',
        text: 'the Heruli in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian, the emperor, whose seat was at Constantinople, working',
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
        ref: 'SDP 230.1',
        names: 'Ostrogoths',
        text: 'The Vandals, who settled in Africa, were among the followers of Arius, and so also were the Heruli and Ostrogoths who settled in Italy.',
      },
      {
        ref: 'SDP 233.1',
        names: 'Ostrogoths',
        text: 'of the other two kingdoms-that of the Heruli and the Ostrogoths.',
      },
      {
        ref: 'SSP 192.1',
        names: 'Ostrogoths',
        text: 'The ten tribes, namely, the Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the',
      },
      {
        ref: 'SSP 229.1',
        names: 'Ostrogoths',
        text: 'The Heruli, the Vandals, and the Ostrogoths were of the Arian faith and opposed to the bishop of Rome.',
      },
      {
        ref: 'SSTR 27.1',
        names: 'Ostrogoth',
        text: '“A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest.',
      },
      {
        ref: 'PREX2 158.1',
        names: 'Ostrogoth',
        text: '“A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest.',
      },
      {
        ref: 'SOT1 254.2',
        names: 'Ostrogoths',
        text: 'Many thousands of the bravest subjects of Attila—the Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria',
      },
      {
        ref: 'SOT1 261.2',
        names: 'Ostrogoths',
        text: 'of Attila into the Scythian desert, or to obey the Ostrogoths, who had usurped the dominion of Pannonia.',
      },
      {
        ref: 'SOT1 264.4',
        names: 'Ostrogoth',
        text: 'A new conqueror of Italy, Theodoric, the Ostrogoth, speedily arose, who unscrupulously assumed the purple, and reigned by the right of conquest. “ The',
      },
    ],
    context:
      "The Ostrogoths, the eastern Goths, lived north of the Black Sea until the Huns subdued them in the 370s. After Attila's empire fell they settled in the Balkans, and in 488 their king Theodoric, sent by the eastern emperor Zeno, invaded Italy and overthrew Odoacer. Theodoric's Arian kingdom of Italy flourished, but under Justinian the general Belisarius took Rome in 536, beat off their siege of it in 538, and by 553 the Ostrogothic kingdom was destroyed.",
    references: [
      {
        title: 'Ostrogoths',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ostrogoths',
        read: '2026-12-21',
        note: 'Backs the context of Ostrogoths, c. 370 AD–553 AD.',
      },
      {
        title: 'Siege_of_Rome_(537–538)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Rome_(537%E2%80%93538)',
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
        ref: 'SOT1 285.3',
        names: 'Collyridian',
        text: 'saints, and angels, the objects of popular veneration; and the Collyridian heretics, who flourished in the fruitful soil of Arabia, invested the virgin Mary',
      },
    ],
    context:
      'Epiphanius of Salamis, writing about 375, describes the Collyridians, a group of women who offered cakes to the Virgin Mary as a goddess, which he condemned. He is almost the only source for them, and many scholars doubt that such a sect ever existed. The Council of Ephesus in 431 named Mary Theotokos, bearer of God.',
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
        ref: 'DAR 63.1',
        names: 'Visigoths',
        text: 'the time of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Visigoths',
        text: 'ten kingdoms, enumerated as follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and',
      },
      {
        ref: 'DAR 255.3',
        names: 'Visigoths',
        text: 'Between that time and A. D. 508, by alliances, capitulations, and conquests, the Arborici, the Roman garrisons in the West, Brittany, the Burgundians, and the Visigoths, were brought into subjection.',
      },
      {
        ref: 'SSP 156.1',
        names: 'Visigoths',
        text: '157 by the Visigoths, and the Huns retreated to northern Italy.',
      },
      {
        ref: 'SSP 192.1',
        names: 'Visigoths',
        text: 'namely, the Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by',
      },
      {
        ref: 'SSTR 5.2',
        names: 'Visigoths',
        text: 'custom, on a shield, and solemnly proclaimed king of the Visigoths.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 18.2',
        names: 'Visigoths',
        text: 'An alliance was formed between the Romans and Visigoths.',
      },
      {
        ref: 'PREX2 149.2',
        names: 'Visigoths',
        text: 'An alliance was formed between the Romans and Visigoths.',
      },
      {
        ref: 'SOT1 226.2',
        names: 'Visigoths',
        text: 'custom, on a shield, and solemnly proclaimed king of the Visigoths.',
      },
      {
        ref: 'SOT1 248.2',
        names: 'Visigoths',
        text: 'after a long and laborious march, fixed his camp under the walls of Orleans.—An alliance was formed between the Romans and Visigoths.',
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
        ref: 'DAR 63.2',
        names: 'Western and Eastern',
        text: 'division into ten kingdoms, was divided into two parts, the Western and Eastern empires, corresponding to the two legs of the image; and as',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'DAR 455.5',
        names: 'death of Theodosius',
        text: 'After the death of Theodosius, the Roman emperor, in January, 395, before the end of the winter, the Goths under Alaric were in arms against the empire.',
      },
      {
        ref: 'SSP 150.1',
        names: 'Honorius',
        text: 'injury, the haughty barbarian sent the ensigns of royalty to Honorius, the real emperor, who was trembling',
      },
      {
        ref: 'SSP 151.1',
        names: 'Honorius',
        text: 'While Honorius, who had experienced the invasion of the Goths, was still nominally the emperor of Rome, the Vandals were making their presence felt in Spain.',
        cites: 'Appian',
      },
      {
        ref: 'SSTR 3.1',
        names: 'death of Theodosius',
        text: 'After the death of Theodosius, the Roman emperor, in January, 395, before the end of the winter, the Goths, under Alaric, were in arms against the empire.',
      },
      {
        ref: 'SSTR 3.3',
        names: 'Arcadius',
        text: 'In the midst of a divided court, and a discontented people, the emperor, Arcadius, was terrified by the aspect of the Gothic arms.',
        cites: 'Gibbon, Vol. 5, p',
      },
      {
        ref: 'SSTR 5.2',
        names: 'Arcadius',
        text: 'he alternately sold his deceitful promises to the courts of Arcadius and Honorius, (of Constantinople and Rome,) till he declared and executed his resolution',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 6.1',
        names: 'Honorius',
        text: 'Honorius, accompanied by a feeble train of statesmen and eunuchs, hastily retreated towards the Alps, with the design of securing his person in the',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 134.2',
        names: 'death of Theodosius',
        text: 'After the death of Theodosius, the Roman emperor, in January, 395, before the end of the winter, the Goths, under Alaric, were in arms against the empire.',
      },
      {
        ref: 'PREX2 134.4',
        names: 'Arcadius',
        text: 'In the midst of a divided court, and a discontented people, the emperor, Arcadius, was terrified by the aspect of the Gothic arms.',
        cites: 'Gibbon, vol. V',
      },
      {
        ref: 'PREX2 136.2',
        names: 'Arcadius',
        text: 'he alternately sold his deceitful promises to the courts of Arcadius and Honorius, (of Constantinople and Rome,) till he declared and executed his resolution',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 137.1',
        names: 'Honorius',
        text: 'Honorius, accompanied by a feeble train of statesmen and eunuchs, hastily retreated towards the Alps, with a design of securing his person in the',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 224.5',
        names: 'Theodosius',
        text: 'Rome could be ignorant of their obligations to the great Theodosius, they were too soon convinced, how painfully the spirit and abilities of their',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 225.2',
        names: 'Arcadius',
        text: 'of a divided court, and a discontented people, the emperor Arcadius was terrified by the aspect of the Gothic arms.—Alaric disdained to trample any',
      },
      {
        ref: 'SOT1 226.2',
        names: 'Arcadius',
        text: 'he alternately sold his deceitful promises to the courts of Arcadius and Honorius (of Constantinople and Rome,) till he declared and executed his resolution',
      },
      {
        ref: 'SOT1 227.3',
        names: 'Honorius',
        text: '“ The emperor Honorius was distinguished above his subjects by the pre-eminence of fear as well as of rank.',
      },
      {
        ref: 'SOT1 228.3',
        names: 'Honorius',
        text: 'west to advance by rapid marches to the defence of Honorius and of Italy.',
      },
      {
        ref: 'SOT1 229.2',
        names: 'Honorius',
        text: 'But Honorius had scarcely passed the Po, before he was overtaken by the speed of the Gothic cavalry ; since the urgency of the',
      },
      {
        ref: 'SOT1 229.5',
        names: 'Honorius',
        text: 'Fearful of renewed invasions, Honorius fixed the seat of government at Ravenna, a strongly fortified city, situated on the banks of the Po, and',
      },
      {
        ref: 'SOT1 238.3',
        names: 'Honorius',
        text: 'distressful circumstances, had supported, with active difficulty, the cause of Honorius, was tempted, in the year of his consulship, to assume the character of',
        cites: 'Gibbon',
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
        note: 'Backs the context of Theodosius I and the division of the empire, 379 AD–395 AD, but for what it says of 391, which the part read does not give.',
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
        ref: 'DAR 119.4',
        names: 'Vulgate',
        text: 'Dr. Clarke says that the word “might be translated erected; so the Vulgate, positi sunt [were placed], and so all the versions.”',
        cites: 'Clarke',
      },
      {
        ref: 'DAR 192.2',
        names: 'Vulgate',
        text: 'The idea of cutting off is preserved in the Vulgate, where the phrase is “abbreviatae sunt,” are shortened.',
      },
      {
        ref: 'DAR 192.3',
        names: 'Vulgate',
        text: '“Thus Chaldaic and Rabbinical authority, and that of the earliest versions, the Septuagint and Vulgate, give the single signification of cutting off, to this verb.”',
      },
      {
        ref: 'DAR 215.1',
        names: 'Vulgate',
        text: 'By the River Hiddekel the Syriac understands the Euphrates; the Vulgate, Greek, and Arabic, the Tigris; hence Wintle concludes that the prophet had this',
      },
      {
        ref: 'DAR 341.3',
        names: 'Vulgate',
        text: 'thirty-one others; some editions; the Syriac, Coptic, AEthiopic, Armenian, Slavonic, Vulgate, Arethas, Andreas, and Primasius.',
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
        ref: 'SSP 151.1',
        names: 'Count Boniface',
        text: 'They were at first invited into Africa by Count Boniface, one of the Roman generals.',
        cites: 'Appian',
      },
      {
        ref: 'SOT1 239.2',
        names: 'Count Boniface',
        text: 'the Vandals to accept the invitation which they received from Count Boniface; and the death of Gonderic served only to forward and animate the',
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
        title: 'Flavius_Aetius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Flavius_Aetius',
        read: '2026-12-21',
        note: 'Backs the context of Count Boniface, c. 390 AD–432 AD.',
      },
      {
        title: 'Procopius',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Procopius',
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
        ref: 'DAR 63.2',
        names: 'Eastern empire',
        text: 'ten kingdoms, was divided into two parts, the Western and Eastern empires, corresponding to the two legs of the image; and as the ten',
        shares: ['theodosius-i'],
      },
      {
        ref: 'DAR 128.3',
        names: 'Greeks',
        text: 'supposes the three kingdoms plucked up to have been the Greeks, the Lombards, and the Franks; and Sir Isaac Newton supposes they were the',
        cites: 'Newton',
      },
      {
        ref: 'DAR 132.1',
        names: 'emperor of the East',
        text: 'Meanwhile Zeno, the emperor of the East, and friend of the pope, was anxious to drive Odoacer out of Italy (Machiavelli, p. 6), a',
        cites: 'Machiavelli',
      },
      {
        ref: 'DAR 135.3',
        names: 'Greeks',
        text: 'Listen again to Mosheim: “It is true that the Greeks who had received the decrees of the Council of Nicaea [that is, the Catholics]',
        cites: 'Mosheim',
      },
      {
        ref: 'DAR 257.2',
        names: 'civil authority of the empire',
        text: 'Church for the first time waged a successful war against both the civil authority of the empire and the church of the East, which had for the most',
      },
      {
        ref: 'DAR 258.4',
        names: 'Eastern empire',
        text: 'In 508 the mine is sprung beneath the throne of the Eastern empire.',
      },
      {
        ref: 'DAR 459.4',
        names: 'emperor of the East',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the seas, was made in the year 468 by Leo, the emperor of the East.',
        dated: {
          words: '468',
          year: {
            year: 468,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 463.4',
        names: 'Byzantine',
        text: 'had lately been restored, after a short rebellion, to the Byzantine throne.',
        cites: 'Litch',
      },
      {
        ref: 'DAR 464.2',
        names: 'emperor of the East',
        text: '‘The royalty of Theodoric was proclaimed by the Goths (March 5, A. D. 493), with the tardy, reluctant, ambiguous consent of the emperor of the East.’',
      },
      {
        ref: 'DAR 465.1',
        names: 'emperor of the East',
        text: 'The next revolution in Italy was in subjection to Belisarius, the general of Justinian, emperor of the East.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 465.3',
        names: 'emperor of the East',
        text: 'sent away the imperial insignia to Constantinople, professing to the emperor of the East that one emperor was sufficient for the whole of the',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 466.1',
        names: 'Eastern emperor',
        text: 'The consuls were appointed yearly, one by the Eastern emperor, one by Italy and Rome.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 470.1',
        names: 'Romans',
        text: 'elapse, victory would again return to the banners of the Romans.',
      },
      {
        ref: 'DAR 470.3',
        names: 'Roman possessions',
        text: '“Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'DAR 470.4',
        names: 'Roman empire',
        text: 'Even the overthrow of the Roman empire would not have opened a door for Mohammedanism, or for the progress of the Saracenic armed propagators',
      },
      {
        ref: 'DAR 471.1',
        names: 'deliverance of the empire',
        text: '“‘Since the days of Scipio and Hannibal, no bolder enterprise has been attempted than that which Heraclius achieved for the deliverance of the empire.',
      },
      {
        ref: 'DAR 471.2',
        names: 'Romans',
        text: 'The cities and palaces of Assyria were opened for the first time to the Romans.”',
      },
      {
        ref: 'DAR 471.3',
        names: 'Roman emperor',
        text: '“The Roman emperor was not strengthened by the conquests which he achieved; and a way was prepared at the same time, and by the',
      },
      {
        ref: 'DAR 472.1',
        names: 'Roman empire',
        text: 'Arabia,’ and ‘the first war of the Mohammedans against the Roman empire.’',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 472.2',
        names: 'Eastern empire',
        text: 'sword, till they had spread their darkness over all the Eastern empire.',
      },
      {
        ref: 'DAR 473.4',
        names: 'Roman empire',
        text: 'overspread the earth, and speedily extended their ravages over the Roman empire, from east to west.',
      },
      {
        ref: 'DAR 476.2',
        names: 'Roman territory',
        text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire; and yet they were',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 478.3',
        names: 'the Greek division',
        text: '— Undoubtedly the same they were afterward to slay (see verse 15); “the third part of men,” or third of the Roman empire, — the Greek division of it.',
      },
      {
        ref: 'DAR 479.2',
        names: 'Greek empire',
        text: 'But when did Othman make his first assault on the Greek empire? — According to Gibbon, Decline and Fall, etc., “Othman first entered the',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 479.5',
        names: 'Greek empire',
        text: 'During that whole period the Turks were engaged in an almost perpetual warfare with the Greek empire, but yet without conquering it.',
        cites: 'Litch',
      },
      {
        ref: 'DAR 480.4',
        names: 'Greek emperor',
        text: 'In the year 1449, John Palaeologus, the Greek emperor, died, but left no children to inherit his throne, and Constantine, his brother, succeeded to',
      },
      {
        ref: 'DAR 480.5',
        names: 'Greeks',
        text: 'This was not a violent assault made on the Greeks, by which their empire was overthrown and their independence taken away, but simply a',
      },
      {
        ref: 'DAR 481.2',
        names: 'Greeks',
        text: 'But although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'DAR 481.3',
        names: 'Caesars',
        text: 'And the eastern city of the Caesars became the seat of the Ottoman empire.',
      },
      {
        ref: 'DAR 481.6',
        names: 'Greeks',
        text: 'Some think 200,000,000 to mean all the Turkish warriors during the three hundred and ninety-one years and fifteen days of their triumph over the Greeks.',
      },
      {
        ref: 'DAR 482.2',
        names: 'Eastern empire',
        text: 'of gunpowder by the Turks in their warfare against the Eastern empire.',
      },
      {
        ref: 'DAR 483.2',
        names: 'Greek empire',
        text: 'capture of Constantinople, and by consequence the destruction of the Greek empire, was owing.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 483.3',
        names: 'Greek empire',
        text: 'eloquent and striking narrative of the final catastrophe of the Greek empire.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 485.1',
        names: 'Greeks',
        text: 'This supremacy of the Mohammedans over the Greeks was to continue, as already noticed, three hundred and ninety-one years and fifteen days.',
      },
      {
        ref: 'SDP 226.1',
        names: 'Greeks',
        text: 'Christianity on the throne of the Roman world; and the Greeks, who celebrate the festival of the imperial saint, seldom mention the name of',
      },
      {
        ref: 'SDP 230.2',
        names: 'Byzantine',
        text: '231 Justinian’s reign was the most brilliant period of Byzantine history after the death of Constantine, and historians agree that among his greatest military',
        cites: 'Justin',
      },
      {
        ref: 'SDP 231.1',
        names: 'Roman',
        text: 'of making the attack because of the weakness of the Roman army, and the cost of the undertaking, his purpose was confirmed by the',
      },
      {
        ref: 'SDP 231.2',
        names: 'Romans',
        text: 'A force of Romans, the largest Belisarius could command from the weakened empire, aided by recruits from the east, landed in Africa.',
      },
      {
        ref: 'SDP 246.1',
        names: 'Greek scholars',
        text: 'One of the greatest checks received by the papacy was due to the influx into Italy of Greek scholars, driven from Constantinople by the incoming Mohammedans.',
      },
      {
        ref: 'SSP 150.1',
        names: 'Eastern Roman Empire',
        text: 'In the year 395, the Goths, with their renowned leader, Alaric, invaded the Eastern Roman Empire.',
      },
      {
        ref: 'SSP 155.2',
        names: 'emperor of the East',
        text: 'Theodosius, the emperor of the East, bought peace by paying an annual tribute of three hundred and fifty pounds of gold, and bestowing the',
        shares: ['theodosius-ii'],
      },
      {
        ref: 'SSP 156.1',
        names: 'emperor of the East',
        text: 'After concluding such a treaty with the emperor of the East, Attila gathered his hordes and marched into Gaul.',
      },
      {
        ref: 'SSP 161.2',
        names: 'Eastern Empire',
        text: 'and which finally centered about Constantinople, the capital of the Eastern Empire, show, with equal clearness, the wonderful foresight and wisdom of the Saviour.',
      },
      {
        ref: 'SSP 162.1',
        names: 'Eastern Empire',
        text: 'But the Eastern Empire was as full of weakness and pollution as the Western, and its downfall was just as certain, although it came in an entirely different way.',
      },
      {
        ref: 'SSP 163.2',
        names: 'Greek Catholics',
        text: 'all outward appearances, a reform over the apostasy of the Greek Catholics; but in the rejection of Christ, the Mohammedan had nothing in which',
      },
      {
        ref: 'SSP 164.1',
        names: 'Romans',
        text: 'The rapid progress which attended the Saracen arms was due, in great measure, to the strife between the Romans and Chosroes, the head of the modern Persian Empire.',
      },
      {
        ref: 'SSP 167.2',
        names: 'Eastern Empire',
        text: 'The attacks on the Eastern Empire were of a different character.',
      },
      {
        ref: 'SSP 168.1',
        names: 'Greeks',
        text: '169 Finally in 677 a thirty years’ truce was signed by the Greeks and Saracens at Damascus.',
      },
      {
        ref: 'SSP 169.1',
        names: 'Greeks',
        text: 'unusually severe, and this, together with the aid rendered the Greeks by an army of Bulgarians, and the report of still stronger forces who',
      },
      {
        ref: 'SSP 171.2',
        names: 'Greek government',
        text: 'Constantinople had numerous emperors, but the Greek government grew weaker, and the time of its destruction was stealthily approaching.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 172.2',
        names: 'Greek Empire',
        text: 'Othman of Nicomedia, which was the eastern frontier of the Greek Empire, Gibbon continues: “The annals of the twenty-seven years of his reign would',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 191.1',
        names: 'Greek Empire',
        text: 'events which occurred in connection with the downfall of the Greek Empire and the setting up of the Ottoman power, clearly portraying the four',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SSP 192.1',
        names: 'Eastern Empire',
        text: 'The smoke from the “bottomless pit” beclouded the eastern sky, and the consideration of the Eastern Empire necessitates a study of Mohammedanism instead of Christianity.',
      },
      {
        ref: 'SSP 227.1',
        names: 'Greek Empire',
        text: 'The Medo-Persian government likewise fell when the life-giving Spirit of God was withdrawn; and the Greek Empire followed.',
      },
      {
        ref: 'SSTR 2.1',
        names: 'eastern empire',
        text: 'western divisions fell, and under the fifth and sixth the eastern empire was crushed; but under the seventh trumpet great Babylon entire will sink',
      },
      {
        ref: 'SSTR 5.2',
        names: 'eastern emperor',
        text: 'The provinces of Europe which belonged to the eastern emperor were already exhausted; those of Asia were inaccessible; and the strength of Constantinople had resisted his attack.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 13.1',
        names: 'emperor of the east',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the sea, was made in the year 468, by the emperor of the east.',
      },
      {
        ref: 'SSTR 15.2',
        names: 'eastern empire',
        text: 'Attila invaded the eastern empire in the year 441.',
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
        ref: 'SSTR 16.1',
        names: 'eastern empire',
        text: 'exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the motive, or pretence, of a',
      },
      {
        ref: 'SSTR 17.3',
        names: 'eastern empire',
        text: 'The armies of the eastern empire were vanquished in three successive engagements; and the progress of Attila may be traced by the fields of battle.',
      },
      {
        ref: 'SSTR 25.1',
        names: 'Eastern empire',
        text: 'And the Eastern empire was not yet doomed to destruction.',
      },
      {
        ref: 'SSTR 25.2',
        names: 'Byzantine',
        text: 'had lately been restored, after a short rebellion, to the Byzantine throne.',
      },
      {
        ref: 'SSTR 27.1',
        names: 'emperor of the east',
        text: '‘The royalty of Theodoric was proclaimed by the Goths, (March 5th, A. D. 493,) with the tardy, reluctant, ambiguous consent of the emperor of the east.’',
      },
      {
        ref: 'SSTR 28.1',
        names: 'emperor of the east',
        text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the east.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 29.1',
        names: 'eastern empire',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the eastern empire.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.1',
        names: 'eastern empire',
        text: 'apostate Christendom, and finally led to the subversion of the eastern empire.”',
        shares: ['mehmed-ii'],
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.5',
        names: 'Romans',
        text: 'elapse, victory should again return to the banners of the Romans.’',
      },
      {
        ref: 'SSTR 32.2',
        names: 'Roman possessions',
        text: '“Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'SSTR 32.3',
        names: 'Roman empire',
        text: 'to specify the annual tribute or the ransom of the Roman empire: a thousand talents of gold, a thousand talents of silver, a thousand',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Roman empire',
        text: 'Even the overthrow of the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators',
      },
      {
        ref: 'SSTR 33.1',
        names: 'Roman emperor',
        text: 'insult with impunity the capital of the east; while the Roman emperor explored his perilous way through the Black Sea and the mountains of',
      },
      {
        ref: 'SSTR 34.1',
        names: 'Greeks',
        text: '“‘The Greeks and modern Persians minutely described how Chosroes was insulted, and famished, and tortured by the command of an inhuman son, who so',
      },
      {
        ref: 'SSTR 34.2',
        names: 'Roman emperor',
        text: '“The Roman emperor was not strengthened by the conquests which he achieved; and a way was prepared at the same time, and by the',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Roman empire',
        text: '‘and the first war of the Mahometans 36 against the Roman empire.’',
      },
      {
        ref: 'SSTR 36.2',
        names: 'Caesars',
        text: 'Cyrus, and Heraclius was gallantly defending the empire of the Caesars against him; while idolatry and metaphysics were diffusing their baneful influence through the',
      },
      {
        ref: 'SSTR 36.3',
        names: 'Roman',
        text: 'tutelar saints were honored—and when the ‘mutual destruction’ of the Roman and Persian empires prepared the way of the fanatic robbers—or opened the bottomless',
      },
      {
        ref: 'SSTR 37.3',
        names: 'eastern empire',
        text: 'involve the causes of the decline and fall of the eastern empire; and our eyes are curiously intent on one of the most memorable',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SSTR 38.2',
        names: 'Roman empire',
        text: 'overspread the earth, and speedily extended their ravages over the Roman empire, from east to west.',
      },
      {
        ref: 'SSTR 42.3',
        names: 'Roman territory',
        text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 47.3',
        names: 'the Greek division',
        text: 'Undoubtedly, the same they were afterwards to slay; [see verse 15.] “The third part of men,” or third of the Roman empire—the Greek division of it.',
      },
      {
        ref: 'SSTR 49.2',
        names: 'Greek empire',
        text: 'But when did Othman make his first assault on the Greek empire?',
      },
      {
        ref: 'SSTR 49.5',
        names: 'Greek empire',
        text: 'During that whole period the Turks were engaged in an almost perpetual war with the Greek empire, but yet without conquering it.',
      },
      {
        ref: 'SSTR 50.6',
        names: 'Greek emperor',
        text: 'In the year 1449, John Paleologus, the Greek emperor, died, but left no children to inherit his throne, and Constantine Deacozes succeeded to it.',
      },
      {
        ref: 'SSTR 51.1',
        names: 'Greek emperor',
        text: 'Ducas, the historian, counts John Paleologus for the last Greek emperor, without doubt, because he did not consider as such a prince who had',
      },
      {
        ref: 'SSTR 51.2',
        names: 'Greeks',
        text: 'This was not a violent assault made on the Greeks, by which their empire was overthrown and their independence taken away, but simply a',
      },
      {
        ref: 'SSTR 51.4',
        names: 'Greeks',
        text: 'But, although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'SSTR 52.3',
        names: 'Greeks',
        text: 'Some think 200,000,000 to mean all the Turkish warriors during the 391 years, fifteen days of their triumph over the Greeks.',
      },
      {
        ref: 'SSTR 53.1',
        names: 'Roman empire',
        text: 'unknown before, 54 were the death-knell and doom of the Roman empire.',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 57.1',
        names: 'Greeks',
        text: 'The specified time for the continuance of Turkish or Mahometan supremacy over the Greeks, was an hour, day, month, and year.',
      },
      {
        ref: 'SSTR 57.2',
        names: 'Greek emperor',
        text: 'was by a voluntary acknowledgement on the part of the Greek emperor that he only reigned by permission of the Turkish sultan we should',
      },
      {
        ref: 'PREX2 133.1',
        names: 'eastern empire',
        text: 'western divisions fell, and under the fifth and sixth the eastern empire was crushed; but under the seventh trumpet great Babylon entire will sink',
      },
      {
        ref: 'PREX2 136.2',
        names: 'eastern emperor',
        text: 'The provinces of Europe which belonged to the eastern emperor were already exhausted; those of Asia were inaccessible; and the strength of Constantinople had resisted his attack.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 144.1',
        names: 'emperor of the east',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the sea, was made in the year 468, by the emperor of the east.',
      },
      {
        ref: 'PREX2 146.3',
        names: 'eastern empire',
        text: 'Attila invaded the eastern empire in the year 441.',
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
        ref: 'PREX2 147.2',
        names: 'eastern empire',
        text: 'exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the motive, or pretence, of a',
      },
      {
        ref: 'PREX2 148.4',
        names: 'eastern empire',
        text: '“Burning as it were a lamp.—The armies of the eastern empire were vanquished in three successive engagements; and the progress of Attila 149 may',
      },
      {
        ref: 'PREX2 156.1',
        names: 'Eastern empire',
        text: 'And the Eastern empire was not yet doomed to destruction.',
      },
      {
        ref: 'PREX2 156.2',
        names: 'Byzantine',
        text: 'had lately been restored, after a short rebellion, to the Byzantine throne.',
      },
      {
        ref: 'PREX2 158.1',
        names: 'emperor of the east',
        text: '‘The royalty of Theodoric was proclaimed by the Goths, (March 5th, A. D. 493,) with the tardy, reluctant, ambiguous consent of the emperor of the east.’',
      },
      {
        ref: 'PREX2 159.1',
        names: 'emperor of the East',
        text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the East.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.2',
        names: 'Eastern empire',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the Eastern empire.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 162.1',
        names: 'eastern empire',
        text: 'apostate Christendom, and finally led to the subversion of the eastern empire.”',
        shares: ['mehmed-ii'],
        cites: 'Justin',
      },
      {
        ref: 'PREX2 163.2',
        names: 'Romans',
        text: 'elapse, victory should again return to the banners of the Romans.’',
      },
      {
        ref: 'PREX2 163.4',
        names: 'Roman possessions',
        text: '“Chosroes subjugated the Roman possessions in Asia, and Africa.',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Roman empire',
        text: 'Even the overthrow of the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators',
      },
      {
        ref: 'PREX2 164.2',
        names: 'Roman emperor',
        text: 'insult with impunity the capital of the east; while the Roman emperor explored his perilous way through the Black Sea and the mountains of',
      },
      {
        ref: 'PREX2 165.1',
        names: 'Greeks',
        text: '“‘The Greeks and modern Persians minutely described how Chosroes was insulted, and famished, and tortured by the command of an inhuman son, who so',
      },
      {
        ref: 'PREX2 165.2',
        names: 'Roman emperor',
        text: '“The Roman emperor was not strengthened by the conquests which he achieved; and a way was prepared at the same time, and by the',
      },
      {
        ref: 'PREX2 166.3',
        names: 'Roman empire',
        text: 'Arabia,’ ‘and the first war of the Mahometans against the Roman empire.’-And the fifth angel sounded, and I saw a star fall from heaven',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 167.2',
        names: 'Cæsars',
        text: 'Cyrus, and Heraclius was gallantly defending the empire of the Cæsars against him; while idolatry and metaphysics were diffusing their baleful influence through the',
      },
      {
        ref: 'PREX2 168.1',
        names: 'Roman',
        text: 'tutelary saints were honored-and when the ‘mutual destruction’ of the Roman and Persian empires prepared the way of the fanatic robbers,-or opened the bottomless',
      },
      {
        ref: 'PREX2 168.4',
        names: 'eastern empire',
        text: 'involve the causes of the decline and fall of the eastern empire; and our eyes are curiously intent on one of the most memorable',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'PREX2 169.3',
        names: 'Roman empire',
        text: 'the earth, 170 and speedily extended their ravages over the Roman empire, from east to west.',
      },
      {
        ref: 'PREX2 173.3',
        names: 'Roman territory',
        text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 178.5',
        names: 'the Greek division',
        text: 'Undoubtedly, the same they were afterwards to slay; [see verse 15.] “The third part of men,” or third of the Roman empire-the Greek division of it.',
      },
      {
        ref: 'PREX2 180.4',
        names: 'Greek empire',
        text: 'But when did Othman make his first assault on the Greek empire?',
      },
      {
        ref: 'PREX2 181.1',
        names: 'Greek empire',
        text: 'During that whole period the Turks were engaged in an almost perpetual war with the Greek empire, but yet without conquering it.',
      },
      {
        ref: 'PREX2 182.2',
        names: 'Greek emperor',
        text: 'In the year 1449, John Paleologus, the Greek emperor, died, but left no children to inherit his throne, and Constantine Deacozes succeeded to it.',
      },
      {
        ref: 'PREX2 182.3',
        names: 'Greek emperor',
        text: 'Ducas, the historian, counts John Paleologus for the last Greek emperor, without doubt, because, he did not consider as such a prince who had',
      },
      {
        ref: 'PREX2 182.4',
        names: 'Greeks',
        text: 'This was not a violent assault made on the Greeks, by which their empire was overthrown and their independence taken away, but simply a',
      },
      {
        ref: 'PREX2 183.2',
        names: 'Greeks',
        text: 'But, although the four angels were thus loosed by the voluntary submission of the Greeks, yet another doom awaited the seat of empire.',
      },
      {
        ref: 'PREX2 183.5',
        names: 'Greeks',
        text: 'Some think 200,000,000 to mean all the Turkish warriors during the 391 years, fifteen days of their triumph over the Greeks.',
      },
      {
        ref: 'PREX2 184.3',
        names: 'Roman empire',
        text: 'and unknown before, were the death-knell and doom of the Roman empire.',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 188.2',
        names: 'Greeks',
        text: 'The specified time for the continuance of Turkish or Mahometan supremacy over the Greeks, was an hour, day, month, and year.',
      },
      {
        ref: 'PREX2 189.1',
        names: 'Greek emperor',
        text: 'was by a voluntary acknowledgment on the part of the Greek emperor that he only reigned by permission of the Turkish sultan, we should',
      },
      {
        ref: '1687.151',
        names: 'Greeks',
        text: 'July 27th, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
      },
      {
        ref: 'PSC 153.1',
        names: 'Roman empire',
        text: 'It was given them after the rise of the Ottoman empire, to torment or harass and weaken men (the Roman empire in the east) five months.',
      },
      {
        ref: 'SOT1 275.5',
        names: 'Romans',
        text: 'elapse, victory should again return to the banners of the Romans.”‡ “ At the time when this prediction is said to have been delivered',
      },
      {
        ref: 'SOT1 276.2',
        names: 'Roman possessions',
        text: 'Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Roman empire',
        text: 'Even the overthrow of the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators',
      },
      {
        ref: 'SOT1 276.4',
        names: 'Roman emperor',
        text: 'with impunity the capital of the east ; while the Roman emperor explored his perilous way through the Black Sea and the mountains of',
      },
      {
        ref: 'SOT1 277.2',
        names: 'Romans',
        text: 'The cities and palaces of Assyria were open for the first time to the Romans.',
      },
      {
        ref: 'SOT1 278.4',
        names: 'Roman emperor',
        text: 'The Roman emperor was not strengthened by the conquests which he achieved; and a way was prepared at the same time, and by the',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Roman empire',
        text: 'glory and magnificence, like a star, Chosroes was invading the Roman empire, Mahomet, an obscure citizen, was preaching at Mecca, and observed with secret',
      },
      {
        ref: 'SOT1 281.2',
        names: 'Roman empire',
        text: 'Arabia, and the first war of the Mahometans against the Roman empire.—And the fifth angel sounded, and I saw a star fall from heaven',
      },
      {
        ref: 'SOT1 282.3',
        names: 'Roman',
        text: 'tutelary saints were hon-oured-and when the mutual destruction of the Roman and Persian empires prepared the way of the fanatic robbers,—or opened the bottomless',
      },
      {
        ref: 'SOT1 284.6',
        names: 'Roman empire',
        text: 'overspread the earth, and speedily extended their ravages over the Roman empire, from east to west.',
      },
      {
        ref: 'SOT1 286.2',
        names: 'successors of Augustus',
        text: 'With the same rigour and success they invaded the successors of Augustus and those of Artaxerxes ; and the rival monarchies at the same',
      },
      {
        ref: 'SOT1 287.8',
        names: 'Rome',
        text: 'to despise the splendid weakness both of Rome and',
      },
      {
        ref: 'SOT1 291.3',
        names: 'Roman territory',
        text: 'Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were',
      },
      {
        ref: 'SOT1 299.3',
        names: 'Roman army',
        text: 'After the battle of Yermuck, the Roman army no longer appeared in the field; and the Saracens might securely choose among the fortified towns',
      },
      {
        ref: 'SOT1 302.4',
        names: 'Roman empire',
        text: 'the immediate or remote authors of the fall of the Roman empire; nor can I refuse myself to those events which, from their uncommon',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 306.4',
        names: 'Rome',
        text: 'afterwards came like a whirlwind on the Asiatic provinces of Rome; and we have now again to take up a page of their early',
      },
      {
        ref: 'SOT1 309.3',
        names: 'Roman empire',
        text: 'Armenia and Georgia, (A. D. 1065,) the frontier of the Roman empire, was the news of a day.',
      },
      {
        ref: 'SOT1 311.2',
        names: 'Roman provinces',
        text: 'and Damascus; and the third, our peculiar care, invaded the Roman provinces of Asia Minor.',
      },
      {
        ref: 'SOT1 314.2',
        names: 'Roman empire',
        text: 'the task for which they were already prepared, threatened the Roman empire with destruction.',
      },
      {
        ref: 'SOT1 328.3',
        names: 'Roman world',
        text: 'The Roman world was now contracted to a corner of Thrace, between the Propontis and the Black Sea, about fifty miles in length and',
      },
      {
        ref: 'SOT1 329.2',
        names: 'Roman',
        text: 'But the Turks were checked again in a manner neither thought nor dreamt of by either Greek or Roman.',
      },
      {
        ref: 'SOT1 336.2',
        names: 'Romans',
        text: 'Beware of the gold and silver of the Romans; in arms we are superior; and, with the aid of God, and the prayers of',
      },
      {
        ref: 'SOT1 338.3',
        names: 'Roman empire',
        text: 'crusade for the preservation of the last capital of the Roman empire, though it had sent forth seven for the recovery of a tomb.',
      },
      {
        ref: 'SOT1 339.4',
        names: 'Roman emperor',
        text: 'days, (the twenty-fourth part of a single year,) the last Roman emperor was slain, and a barbarian Turk was seated on the throne of',
      },
      {
        ref: 'SOT1 341.5',
        names: 'Roman territories',
        text: 'thus announces the first irruption of the Turks into the Roman territories, in words which we here cannot but repeat—The MYRIADS of TURKISH HORSE',
      },
      {
        ref: 'SOT1 343.2',
        names: 'Roman empire',
        text: 'unknown before, were the death-knell and the doom of the Roman empire.',
      },
      {
        ref: 'SOT1 346.3',
        names: 'Roman empire',
        text: 'The Roman empire survived all their attacks.',
      },
      {
        ref: 'SOT1 353.4',
        names: 'Roman empire',
        text: 'The woe, as if with a mouth, vollied forth fire, and smoke, and brimstone; but it vanished not with the thick smoke in which the Roman empire was extinguished.',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.19',
        names: 'Greeks',
        text: '5th Trumpet—Commenced to sound July 27, 1299, when Othman, the founder of the Turkish empire, made his first attack on the Greeks.',
      },
      {
        ref: 'MWV2 115.4',
        names: 'eastern emperor',
        text: 'Greek church in the east, by the aid of the eastern emperor at Constantinople.',
      },
      {
        ref: 'MWV2 118.2',
        names: 'Eastern Empire',
        text: 'rather see the Turkish turban on the throne of the Eastern Empire, than the Pope’s tiara.”',
      },
      {
        ref: 'MWV2 119.2',
        names: 'Eastern Empire',
        text: 'established in Bithynia, until the downfall of the Greek or Eastern Empire, when the Turks took Constantinople, was five prophetic months, or one hundred',
      },
      {
        ref: 'MWV2 120.2',
        names: 'Eastern Empire',
        text: 'composed, which had in vain 121 attempted to subdue the Eastern Empire at Constantinople, and made but little progress in conquering Europe, now to',
      },
      {
        ref: 'MWV2 121.2',
        names: 'Eastern Empire',
        text: 'took the city in the year 1453, and destroyed the Eastern Empire, which had stood more than ten centuries from its foundation by Constantine.',
      },
      {
        ref: 'PSC 154.1',
        names: 'eastern empire',
        text: 'During that length of time, the eastern empire of Rome was harassed beyond measure by the Ottoman power, but was not subjected entirely to it.',
      },
      {
        ref: 'PSC 154.2',
        names: 'Greek emperor',
        text: 'Ducas, the historian, counts John Paleologus for the last Greek emperor, without doubt, because he did not consider as such, a prince who had',
      },
      {
        ref: 'PSC 155.1',
        names: 'Greek emperor',
        text: 'When the sixth trumpet sounded, God seems to have overawed the Greek emperor, and all power of independence seems, as in a moment, to have fled.',
      },
      {
        ref: 'APEC 114.4',
        names: 'Greek empire',
        text: '“And on the 27th day of July, 1299, Othman first invaded the territory of Nicomedia,” to commence his attack on the Greek empire.',
      },
      {
        ref: 'APEC 115.1',
        names: 'Greek emperor',
        text: 'In that year, John Palaeologus, the Greek emperor, died, and left no children to succeed him in the throne; and his brother Constantine Dracozes*The',
      },
      {
        ref: 'APEC 116.2',
        names: 'Greeks',
        text: 'They had hitherto been confined to the work of tormenting the Greeks, without politically putting them to death.',
      },
      {
        ref: 'APEC 116.3',
        names: 'Greeks',
        text: 'ended, the Turks were loosed, and the independence of the Greeks ceased, by their voluntarily acknowledging that they only existed politically by the permission',
      },
      {
        ref: 'APEC 116.4',
        names: 'Greek empire',
        text: 'But the duration of their dominion over the Greek empire is limited to “an hour,” 15 days; “and a day,” one year; “and a',
      },
      {
        ref: 'HST August 1,  1840, page 70.5',
        names: 'Greek empire',
        text: 'I think it is very generally agreed that the Greek empire was the people whom they were to torment, and ultimately politically to put to death.',
      },
      {
        ref: 'HST August 1,  1840, page 70.6',
        names: 'Greeks',
        text: 'And, according to Gibbon, Ottoman first entered the territory of Nicomedia, and commenced his attack on the Greeks on July 27th, 1299.',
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
        ref: 'HST August 1,  1840, page 70.8',
        names: 'Greek empire',
        text: 'of the old Roman empire; that part included in the Greek empire.',
      },
      {
        ref: 'HST August 1,  1840, page 70.9',
        names: 'Greeks',
        text: 'Accordingly, from 1299 to 1449, the Turks were continually tormenting the Greeks by petty incursions and wars, yet without conqeoring them.',
      },
      {
        ref: 'HST August 1,  1840, page 70.10',
        names: 'Greek emperor',
        text: 'The Greek emperor died in that year and left his throne to his brother.',
      },
      {
        ref: 'SOT1 225.4',
        names: 'eastern emperor',
        text: 'When resisted and attacked by Stilicho, the general of the Romans, Alaric concluded a treaty with the eastern emperor, and',
      },
      {
        ref: 'SOT1 226.2',
        names: 'eastern emperor',
        text: 'The provinces of Europe which belonged to the eastern emperor were already exhausted; those of Asia were inaccessible ; and the strength of Constantinople had resisted his attack.',
      },
      {
        ref: 'SOT1 229.4',
        names: 'eastern empire',
        text: 'The eastern empire had been devastated ; and, facilitated and extended by the extreme heat of the season, the FIRE had consumed the villages',
      },
      {
        ref: 'SOT1 243.4',
        names: 'emperor of the east',
        text: '468, by the emperor of the east.',
      },
      {
        ref: 'SOT1 245.4',
        names: 'eastern empire',
        text: 'Attila invaded the eastern empire in the year 441.',
        dated: {
          words: '441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 246.2',
        names: 'eastern empire',
        text: 'exciting the king of the Huns (Attila) to invade the eastern empire: and a trifling incident soon became the motive, or pretence, of a',
      },
      {
        ref: 'SOT1 247.3',
        names: 'eastern empire',
        text: 'Burning as it were a lamp.—“ The armies of the eastern empire were vanquished in three successive engagements ; and the progress of Attila',
      },
      {
        ref: 'SOT1 259.4',
        names: 'Eastern empire',
        text: 'And the Eastern empire was not yet doomed to destruction.',
      },
      {
        ref: 'SOT1 262.3',
        names: 'Byzantine',
        text: 'had lately been restored, after a short rebellion, to the Byzantine throne.',
      },
      {
        ref: 'SOT1 264.3',
        names: 'emperors of the East',
        text: 'proudly, declined an honour which was still accepted by the emperors of the East; but the curule chair was successively filled by eleven of',
      },
      {
        ref: 'SOT1 264.4',
        names: 'emperor of the east',
        text: 'D. 493) with the tardy, reluctant, ambiguous consent of the emperor of the east.”‡ The imperial Roman power, of which either Rome or Constantinople',
      },
      {
        ref: 'SOT1 265.4',
        names: 'emperor of the East',
        text: 'The next revolution in Italy was its subjection to Belisarius, the general of Justinian, emperor of the East.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 268.4',
        names: 'Eastern empire',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the Eastern empire.',
      },
      {
        ref: 'SOT1 270.3',
        names: 'eastern empire',
        text: 'Speaking of the great assault on the eastern empire by Chosroes, and his consequent discomfiture by Heraclius, (the next point to which we come,)',
      },
      {
        ref: 'SOT1 273.2',
        names: 'eastern empire',
        text: 'apostate Christendom, and finally led to the subversion of the eastern empire.',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SOT1 278.2',
        names: 'Greeks',
        text: 'The Greeks and Modern Persians minutely describe how Chosroes was insulted and famished, and tortured by the command of an inhuman son, who so.',
      },
      {
        ref: 'SOT1 283.4',
        names: 'eastern empire',
        text: 'involve the causes of the decline and fall of the eastern empire; and our eyes are curiously intent on one of the most memorable',
        shares: ['mehmed-ii'],
      },
      {
        ref: 'SOT1 283.5',
        names: 'Greeks',
        text: 'The Greeks of Egypt, whose numbers could scarcely equal a tenth of the nation, were overwhelmed by the universal defection.',
      },
      {
        ref: 'SOT1 287.11',
        names: 'Greeks',
        text: 'bian tribes were confounded by the Greeks and Latins, under the general name of SARACENS, a name',
      },
      {
        ref: 'SOT1 301.3',
        names: 'Greeks',
        text: 'and with his sword in his hand, held Jews and Greeks alike as his natural enemies; and unbelievers, of whatever nation, could know him',
      },
      {
        ref: 'SOT1 312.2',
        names: 'Greeks',
        text: 'faith, unite your forces in an holy war against the Greeks, the enemies of God and his apostle.’',
      },
      {
        ref: 'SOT1 314.3',
        names: 'Greeks',
        text: 'the Mogul arms, till Azzadin sought a refuge among the Greeks at Constantinople, and his feeble successors, the last of the Seljukian dynasty, were',
      },
      {
        ref: 'SOT1 315.2',
        names: 'Greeks',
        text: 'the time of the Mogul invasion, were dismembered by the Greeks and Latins.',
      },
      {
        ref: 'SOT1 316.4',
        names: 'Greeks',
        text: 'successors,) to the Moslems, inclined them to unite with the Greeks and Franks ; and their generosity or contempt had offered the kingdom of',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 318.5',
        names: 'Greek empire',
        text: 'though of inferior note, who formed new principalities on the Greek empire, are more conspicuous in the light of history.”‡ “ The captivity or',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 318.6',
        names: 'Byzantine',
        text: 'By the pale and fainting light of the Byzantine annals, we can discern that he subdued, without resistance, the whole province of Romania or',
      },
      {
        ref: 'SOT1 319.2',
        names: 'Greeks',
        text: 'and West, but never till this fatal hour had the Greeks been surrounded, both in Asia and Europe, by the arms of the same',
      },
      {
        ref: 'SOT1 319.4',
        names: 'Greek Empire',
        text: 'Whatever yet adhered to the Greek Empire in Thrace, Macedonia, and Thessaly, acknowledged a Turkish master; an obsequious bishop led him through the Straits of Thermopylæ into Greeee.',
      },
      {
        ref: 'SOT1 325.2',
        names: 'eastern empire',
        text: 'The rays of royalty still shone on the towers of Constantinople; and the eastern empire shared not the fate of the western.',
      },
      {
        ref: 'SOT1 326.2',
        names: 'eastern empire',
        text: 'The eastern empire, long after the extinction of the western, survived the irruptions of the Saracens; but, after a long period of preparation, it',
      },
      {
        ref: 'SOT1 327.2',
        names: 'Greeks',
        text: 'But we see, again, how the Greeks of the Lower Empire disowned the treaty and dishonoured their prince.',
      },
      {
        ref: 'SOT1 329.8',
        names: 'Greeks',
        text: 'Their assaults were repelled by the sallies of the Greeks and their foreign mercenaries; the old resources of defence were opposed to the new',
      },
      {
        ref: 'SOT1 330.2',
        names: 'Byzantine empire',
        text: 'While he led his janizaries to new conquests in Europe and Asia, the Byzantine empire was indulged in a servile and precarious respite of thirty years.”*',
      },
      {
        ref: 'SOT1 330.3',
        names: 'Greek empire',
        text: 'The exploits of Hunniades and Scanderbeg delayed, to the last, the ruin of the Greek empire.',
      },
      {
        ref: 'SOT1 334.4',
        names: 'eastern empire',
        text: 'of the siege of Constantinople and the subversion of the eastern empire, may, as well as all their previous history, be left exclusively to',
      },
      {
        ref: 'SOT1 334.6',
        names: 'Greeks',
        text: 'incessantly sighed for the possession of Constantinople ; and the Greeks, by their own indiscretion, afforded the first pretence of the fatal rupture.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 335.4',
        names: 'Greek emperor',
        text: 'The Greek emperor beheld with terror the irresistible progress of the work.',
      },
      {
        ref: 'SOT1 335.6',
        names: 'Greeks',
        text: 'The Greeks and the Turks,’ continues Gibbon, passed',
        cites: 'Josephus',
      },
      {
        ref: 'SOT1 336.3',
        names: 'Greek emperor',
        text: 'While Mahomet threatened the capital of the East, the Greek emperor implored with fervent prayers the assistance of earth and heaven.',
      },
      {
        ref: 'SOT1 337.4',
        names: 'Byzantine court',
        text: 'Calil Bashaw, who still maintained a secret correspondence with the Byzantine court.',
      },
      {
        ref: 'SOT1 338.2',
        names: 'Greeks',
        text: 'far above the molestation of the deeper vessels of the Greeks.',
      },
      {
        ref: 'SOT1 339.3',
        names: 'Greeks',
        text: 'So soon as the last day of the period of PREPARATION was come, the Turks had no fears, and the Greeks had no hopes.',
      },
      {
        ref: 'SOT1 340.5',
        names: 'Greek emperor',
        text: 'embassies had passed between the camp and the city, The Greek emperor was humbled by adversity; and would have yielded to any terms compatible',
      },
      {
        ref: 'SOT1 341.4',
        names: 'eastern empire',
        text: 'The eastern empire of the Romans ceased; and an apostate church was punished.',
      },
      {
        ref: 'SOT1 346.2',
        names: 'Byzantine',
        text: 'composition, should suspect his own ignorance, and that of his Byzantine guides, so prone to the marvellous, so careless, and in this instance so',
      },
      {
        ref: 'SOT1 347.3',
        names: 'Greeks',
        text: 'By these various acts of annoyance, some as new as they were pernicious to the Greeks, the tower of St. Romanus was at length overturned, &c.',
      },
      {
        ref: 'SOT1 348.2',
        names: 'Greeks',
        text: 'and doubtful; but after a conflict of two hours, the Greeks still maintained and improved their advantage; and the voice of the emperor was',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 349.2',
        names: 'Greeks',
        text: 'all sides ; and the camp, and the city, the Greeks and the Turks were involved in a cloud of SMOKE, which could only',
      },
      {
        ref: 'SOT1 350.2',
        names: 'Greeks',
        text: 'where the Turks were to crown their victories, or the Greeks to save the empire,—when from the lines, the gallies, and the bridge, the',
      },
      {
        ref: 'SOT1 352.2',
        names: 'Greeks',
        text: 'of Turks; and the Greeks, now driven from the vantage ground, were overwhelmed by increasing multitudes.',
      },
      {
        ref: 'SOT1 354.2',
        names: 'eastern Roman empire',
        text: 'The eastern Roman empire was subdivided among Turkish despots, armed with supreme authority: their tails were like unto serpents, and had HEADS, and with them they do hurt.',
      },
      {
        ref: 'SOT1 361.3',
        names: 'Greek kingdom',
        text: 'The remaining fragments of the Greek kingdom in Europe and Asia I shall abandon to the Turkish arms; but the final extinction of the',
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
        ref: 'DAR 63.1',
        names: 'Vandals',
        text: 'of their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Vandals',
        text: 'follows: The Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
      },
      {
        ref: 'DAR 118.4',
        names: 'Vandals',
        text: 'The three horns plucked up before it were the Heruli, the Ostrogoths, and the Vandals.',
      },
      {
        ref: 'DAR 129.2',
        names: 'Vandals',
        text: 'horns, plucked up before the papacy, were the Heruli, the Vandals, and the Ostrogoths; and this position rests upon the following statements of historians.',
      },
      {
        ref: 'DAR 130.1',
        names: 'Vandals',
        text: '(p. 547): “The Ostrogoths, the Burgundians, the Suevi, and the Vandals, who had listened to the eloquence of the Latin clergy, preferred the more',
      },
      {
        ref: 'DAR 134.1',
        names: 'Vandals',
        text: 'While the Catholics were thus feeling the restraining power of an Arian king in Italy, they were suffering a violent persecution from the Arian Vandals in Africa.',
      },
      {
        ref: 'DAR 134.2',
        names: 'Vandal',
        text: 'Such was the position of affairs, when, in 533, Justinian entered upon his Vandal and Gothic wars.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 135.1',
        names: 'Vandals',
        text: 'The Vandals fell before the victorious arms of Belisarius in 534; and the Goths, retiring, left him in undisputed possession of Rome in 538.',
        shares: ['vandal-war-533'],
      },
      {
        ref: 'DAR 135.2',
        names: 'Vandals',
        text: 'assisting the Christians he would overthrow the power of the Vandals.” — Evagrius’s Ecclesiastical History, Book chap. 16.',
      },
      {
        ref: 'DAR 135.3',
        names: 'Vandals',
        text: 'transitory, and its prosperous days were entirely eclipsed when the Vandals were driven out of Africa, and the Goths out of Italy, by the',
        shares: ['vandal-war-533'],
      },
      {
        ref: 'DAR 135.4',
        names: 'Vandals',
        text: 'the list first given; namely, the Heruli under Odoacer, the Vandals, and the Ostrogoths.” — Vol. III, p. 152, note 1.',
      },
      {
        ref: 'DAR 136.2',
        names: 'Vandals',
        text: 'powers named; viz., the Heruli in A. D. 493, the Vandals in 534, and the Ostrogoths in 538.',
        dated: {
          words: 'A. D. 493',
          year: {
            year: 493,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 253.3',
        names: 'Vandals',
        text: 'We have but to think of the terrible onslaught of the Vandals upon Rome under the fierce Genseric, to answer readily in the affirmative.',
        shares: ['sack-of-rome-455'],
      },
      {
        ref: 'DAR 254.2',
        names: 'Vandals',
        text: 'The Heruli, Goths, and Vandals, who conquered Rome, embraced the Arian faith, and became enemies of the Catholic Church.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 254.4',
        names: 'Vandals',
        text: 'literally fulfilled; for Rome was sacked by the Goths, and Vandals, and the imperial power of the West ceased through the conquest of Rome',
        shares: ['sack-of-rome-455'],
      },
      {
        ref: 'DAR 458.1',
        names: 'Vandals',
        text: 'The next great invasion was that of “the terrible Genseric,” at the head of the Vandals.',
      },
      {
        ref: 'DAR 459.1',
        names: 'Vandal',
        text: 'Italy continued to be long afflicted by the incessant depredations of the Vandal pirates.',
      },
      {
        ref: 'DAR 459.2',
        names: 'Vandals',
        text: 'The Vandals repeatedly visited the coasts of Spain, Liguria, Tuscany, Campania, Lucania, Bruttium, Apulia, Calabria, Venetia, Dalmatia, Epirus, Greece, and Sicily.',
      },
      {
        ref: 'DAR 459.5',
        names: 'Vandals',
        text: 'He manned his largest ships of war with the bravest of the Moors and Vandals, and they towed after them many large barks filled with combustible materials.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 465.1',
        names: 'Vandals',
        text: '“But, in their prophetic order, the consulship and the senate of Rome met their fate, though they fell not by the hands of Vandals or of Goths.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 94.2',
        names: 'Vandals',
        text: 'which were plucked up were the Heruli in 493, the Vandals in 534, and the Ostrogoths in 538 A. D. Justinian, the emperor, whose',
        cites: 'Justin',
      },
      {
        ref: 'SDP 230.1',
        names: 'Vandals',
        text: 'The Vandals, who settled in Africa, were among the followers of Arius, and so also were the Heruli and Ostrogoths who settled in Italy.',
      },
      {
        ref: 'SDP 231.1',
        names: 'Vandals',
        text: 'The Vandals were Arians, but Hilderis, the grandson of their chief warrior, the noted Genseric, favored the Catholic faith.',
      },
      {
        ref: 'SDP 231.2',
        names: 'Vandal',
        text: 'The Vandal army numbered 160,000 fighting men.',
      },
      {
        ref: 'SDP 232.1',
        names: 'Vandal',
        text: 'the chariots of state which had been used by the Vandal queen; the massive furniture of the royal banquet, the splendor of precious stones',
      },
      {
        ref: 'SDP 233.1',
        names: 'Vandals',
        text: 'of brevity, the wars between the Catholic empire and the Vandals may be taken as an illustration of the extermination of the other two',
      },
      {
        ref: 'SSP 151.1',
        names: 'Vandals',
        text: 'It was in 431 that the Vandals crossed the Straits of Gibraltar.',
        dated: {
          words: '431',
          year: {
            year: 431,
            era: 'AD',
          },
        },
        cites: 'Appian',
      },
      {
        ref: 'SSP 154.1',
        names: 'Vandals',
        text: 'His vessels were manned with the bravest of the Vandals and Moors, who in the darkness of the night, towed a large number of',
      },
      {
        ref: 'SSP 157.1',
        names: 'Vandal',
        text: 'The Vandal king, Genseric, was in the height of his power, and continued to ravage the southern coasts until the final overthrow, about twelve years later.',
      },
      {
        ref: 'SSP 157.2',
        names: 'Vandals',
        text: 'The Vandals tormented the government until life was a burden.',
      },
      {
        ref: 'SSP 192.1',
        names: 'Vandals',
        text: 'ten tribes, namely, the Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks',
      },
      {
        ref: 'SSP 229.1',
        names: 'Vandals',
        text: 'The Heruli, the Vandals, and the Ostrogoths were of the Arian faith and opposed to the bishop of Rome.',
      },
      {
        ref: 'SSTR 7.1',
        names: 'Vandals',
        text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 12.2',
        names: 'Vandal',
        text: '“Italy continued to be long afflicted by the incessant depredations of the Vandal pirates.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 13.2',
        names: 'Vandals',
        text: 'He manned his largest ship of war with the bravest of the Moors and Vandals, and they towed after them many large barks filled with combustible materials.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 15.3',
        names: 'Vandals',
        text: 'and second trumpets, is marked by the passing of the Vandals from Europe to Asia, and the consequent combination with Moors and Mauritanians in',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 16.1',
        names: 'Vandals',
        text: '“‘The alliance of Attila,(A. D. 441,) maintained the Vandals in the possession of Africa.',
        dated: {
          words: 'A. D. 441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 24.3',
        names: 'Vandals',
        text: 'It had survived the assaults of Goths and Vandals, and Huns.',
      },
      {
        ref: 'SSTR 28.1',
        names: 'Vandals',
        text: '“But in their prophetic order, the consulship and the senate of Rome met their fate, though they fell not by the hands of Vandals or of Goths.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 28.2',
        names: 'Vandals',
        text: 'And neither Goths nor Vandals lorded over that still imperial city, the emperor of which, after the first transference of the seat of empire',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Vandals',
        text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 143.3',
        names: 'Vandal',
        text: '“Italy continued to be long afflicted by the incessant depredations of the Vandal pirates.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 144.2',
        names: 'Vandals',
        text: 'He manned his largest ship of war with the bravest of the 145 Moors and Vandals, and they towed after them many large barks filled with combustible materials.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 147.1',
        names: 'Vandals',
        text: 'and second trumpets, is marked by the passing of the Vandals from Europe to Asia, and the consequent combination with Moors and Mauritanians in',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 147.2',
        names: 'Vandals',
        text: '“‘The alliance of Attila, (A. D. 441,) maintained the Vandals in the possession of Africa.',
        dated: {
          words: 'A. D. 441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 155.3',
        names: 'Vandals',
        text: 'It had survived the assaults of Goths and Vandals, and Huns.',
      },
      {
        ref: 'PREX2 159.1',
        names: 'Vandals',
        text: '“But, in their prophetic order, the consulship and the senate of Rome met their fate, though they fell not by the hands of Vandals or of Goths.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.1',
        names: 'Vandals',
        text: 'And neither Goths nor Vandals lorded over that still imperial city, the emperor of which, after the first transference of the seat of empire',
        cites: 'Justin',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.17',
        names: 'Vandals',
        text: '3d Trumpet—The devastation made by the Vandals, under Genseric, and their persecutions, a. d.',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Vandals',
        text: 'regions, which the ancients have assigned to the Suevi, the Vandals, and the Burgundians, might embrace the resolution of abandoning, to the fugitives of',
      },
      {
        ref: 'SOT1 231.7',
        names: 'Vandals',
        text: 'This memorable passage of the Suevi, the Vandals, the Alani, and the Burgundians, who never afterwards retreated, may be considered as the fall of',
      },
      {
        ref: 'SOT1 232.3',
        names: 'Vandals',
        text: 'of Rome was broken, in regions which neither Goths, nor Vandals, nor Germans reached.',
      },
      {
        ref: 'SOT1 238.6',
        names: 'Vandals',
        text: 'their station; to invite the arms of the Suevi, the Vandals, and the Alarici; and to swell the torrent which was poured with irresistible',
      },
      {
        ref: 'SOT1 239.2',
        names: 'Vandals',
        text: 'the court, or rather camp, of Gonderic, king of the Vandals, with a proposal of a strict alliance, and the offer of an advantageous',
      },
      {
        ref: 'SOT1 239.5',
        names: 'Vandals',
        text: 'The Vandals, who, in twenty years, had penetrated from the Elbe to Mount Atlas, were united under the command of their warlike king, and',
      },
      {
        ref: 'SOT1 240.3',
        names: 'Vandal',
        text: 'His own dexterity, and the discontents of Africa, soon fortified the Vandal powers by the accession of numerous and active allies.',
      },
      {
        ref: 'SOT1 240.4',
        names: 'Vandals',
        text: 'And Carthage was at length (in the year 439) surprised by the Vandals, five hundred and eighty years after the destruction of the city and republic by the younger Scipio.†',
        dated: {
          words: '439',
          year: {
            year: 439,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 240.5',
        names: 'Vandals',
        text: '“ The Vandals and Alarici, who followed the successful standard of Genseric, had acquired a rich and fertile territory, which stretched along the coast',
      },
      {
        ref: 'SOT1 241.2',
        names: 'Vandals',
        text: 'art of navigation and ship-building ; he animated his daring Vandals to embrace a mode of warfare which would render every maritime country accessible',
      },
      {
        ref: 'SOT1 241.4',
        names: 'Vandals',
        text: 'The naval power of Rome was unequal to the task of saving even the imperial city from the ravages of the Vandals.',
      },
      {
        ref: 'SOT1 242.2',
        names: 'Vandals',
        text: 'licentiousness of Vandals and Moors, whose blind passions revenged the injuries of Carthage.',
      },
      {
        ref: 'SOT1 242.5',
        names: 'Vandal',
        text: 'Italy continued to be long inflicted by the incessant depredations of the Vandal pirates.',
      },
      {
        ref: 'SOT1 243.5',
        names: 'Vandals',
        text: 'He manned his largest ships of war with the bravest of the Moors and Vandals, and they towed after them many large barks filled with combustible materials.',
      },
      {
        ref: 'SOT1 245.5',
        names: 'Vandals',
        text: 'and second trumpets, is marked by the passing of the Vandals from Europe to Asia, and the consequent combination with Moors and Mauritanians in',
      },
      {
        ref: 'SOT1 246.2',
        names: 'Vandals',
        text: '“ The alliance of Attila, (A. D. 441,) maintained the Vandals in the possession of Africa.',
        dated: {
          words: 'A. D. 441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 253.3',
        names: 'Vandals',
        text: 'like a star;—yet, after the last naval wars of the Vandals had ceased, the embittered waters were as wormwood to the empire of Rome',
      },
      {
        ref: 'SOT1 259.3',
        names: 'Vandals',
        text: 'It had survived the assaults of Goths, and Vandals, and Huns.',
      },
      {
        ref: 'SOT1 265.4',
        names: 'Vandals',
        text: 'But, in their prophetic order, the consulship and the senate of Rome met their fate, though they fell not by the hands of Vandals or of Goths.',
      },
      {
        ref: 'SOT1 268.3',
        names: 'Vandals',
        text: 'And neither Goths nor Vandals lorded it over that still imperial city, the emperor of which, after the first transference of the seat of',
      },
      {
        ref: 'SOT1 271.2',
        names: 'Vandals',
        text: 'elements is subject to his control,—that the irruptions of Goths, Vandals, and Huns, whether on the earth, or on the sea, or on a',
      },
      {
        ref: 'SOT1 325.2',
        names: 'Vandals',
        text: 'end ; and other powers than that of Goths, Huns, Vandals, and Lombards, had to rise in later ages for its destruction, till Constantinople',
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
        ref: 'DAR 130.2',
        names: 'Ravenna',
        text: 'The vacant place in his massive tomb at Ravenna is a witness of the vengeance which the Orthodox took on his memory, when, in',
      },
      {
        ref: 'DAR 133.2',
        names: 'Ravenna',
        text: 'his memory, when they tore from his massive tomb in Ravenna the porphyry vase in which 134 his Arian subjects had enshrined his ashes.',
      },
      {
        ref: 'DAR 463.2',
        names: 'Ravenna',
        text: 'world to a poor dukedom tributary to the Exarch of Ravenna.',
      },
      {
        ref: 'DAR 466.1',
        names: 'Ravenna',
        text: 'destroying the Heruli 467 and their kingdom at Rome and Ravenna, ruled in Italy from A. D. 493 to 526 as an independent sovereign',
        dated: {
          words: 'A. D. 493',
          year: {
            year: 493,
            era: 'AD',
          },
        },
        cites: 'Elliott',
      },
      {
        ref: 'DAR 659.3',
        names: 'Ravenna',
        text: 'years governed Rome under the title of the “Exarch of Ravenna.”',
      },
      {
        ref: 'SSP 150.1',
        names: 'Ravenna',
        text: 'and advanced a constantly increasing army to the city of Ravenna, where the pusillanimous emperor had his capital.',
      },
      {
        ref: 'SSTR 7.2',
        names: 'Ravenna',
        text: 'the north might escape the knowledge of the court of Ravenna, till the dark cloud, which was collected along the coast of the Baltic',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 12.1',
        names: 'Ravenna',
        text: 'of the Apennines were felled; the arsenals and manufactories of Ravenna and Misenum were restored, Italy and Gaul vied with each other in liberal',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 16.1',
        names: 'Ravenna',
        text: 'An enterprise had been concerted between the courts of Ravenna and Constantinople, for the recovery of the valuable province, and the ports of Sicily',
      },
      {
        ref: 'SSTR 24.1',
        names: 'Ravenna',
        text: 'And the marshes of Ravenna ceased to be a security, after the waters were made bitter, and when hordes of Huns mingled with other',
      },
      {
        ref: 'SSTR 28.2',
        names: 'Ravenna',
        text: '‘Under the exarchs of Ravenna, Rome was degraded to the second rank.’',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 29.1',
        names: 'Ravenna',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the eastern empire.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 138.3',
        names: 'Ravenna',
        text: 'the North might escape the knowledge of the court of Ravenna, till the dark cloud, 139 which was collected along the coast of the',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 143.2',
        names: 'Ravenna',
        text: 'of the Appenines were felled; the arsenals and manufactures of Ravenna and Misenum were restored; Italy and Gaul vied with each other in liberal',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 147.2',
        names: 'Ravenna',
        text: 'An enterprise had been concerted between the courts of Ravenna and Constantinople, for the recovery of that valuable province, and the ports of Sicily',
      },
      {
        ref: 'PREX2 155.1',
        names: 'Ravenna',
        text: 'And the marshes of Ravenna ceased to be a security, after the waters were made bitter, and when hordes of Huns mingled with other',
      },
      {
        ref: 'PREX2 160.1',
        names: 'Ravenna',
        text: '‘Under the exarchs of Ravenna, Rome was degraded to the second rank.’',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.2',
        names: 'Ravenna',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the Eastern empire.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 229.5',
        names: 'Ravenna',
        text: 'of renewed invasions, Honorius fixed the seat of government at Ravenna, a strongly fortified city, situated on the banks of the Po, and surrounded',
      },
      {
        ref: 'SOT1 231.4',
        names: 'Ravenna',
        text: 'the North might escape the knowledge of the court of Ravenna; till the DARK CLOUD, which was collected along the coast of the Baltic',
      },
      {
        ref: 'SOT1 233.3',
        names: 'Ravenna',
        text: 'For after the seat of empire was transferred to Ravenna, and the existence of the imperial throne was no longer compromised, even by the',
      },
      {
        ref: 'SOT1 233.4',
        names: 'Ravenna',
        text: 'While the ministers of Ravenna expected, in sullen silence, that the barbarians should evacuate the confines of Italy, Alaric, (in the year 408), with',
      },
      {
        ref: 'SOT1 242.4',
        names: 'Ravenna',
        text: 'of the Appenines were felled; the arsenals and manufactures of Ravenna and Misenum were restored ; Italy and Gaul vied with each other in',
      },
      {
        ref: 'SOT1 246.2',
        names: 'Ravenna',
        text: 'An enterprise had been concerted between the courts of Ravenna and Constantinople, for the recovery of that valuable province, and the ports of Sicily',
      },
      {
        ref: 'SOT1 258.3',
        names: 'Ravenna',
        text: 'And the marshes of Ravenna ceased to be a security, after the waters were made bitter, and when hordes of Huns mingled with other',
      },
      {
        ref: 'SOT1 262.2',
        names: 'Ravenna',
        text: 'His brother Paul was slain in an action near Ravenna, and the helpless Augustulus, who could no longer command the respect, was reduced to implore the clemency, of Odoacer.',
      },
      {
        ref: 'SOT1 268.3',
        names: 'Ravenna',
        text: 'a consul, or a senate. “ Under the exarchs of Ravenna, Rome was degraded to the second rank.”* The third part of the sun',
      },
      {
        ref: 'SOT1 268.4',
        names: 'Ravenna',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the Eastern empire.',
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
        ref: 'SSTR 7.1',
        names: 'Rhodogast',
        text: 'title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched from the northern extremity of Germany almost to the gates',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 7.2',
        names: 'Florence',
        text: 'of Italy were pillaged or destroyed; and the siege of Florence, by Radagaisus, is one of the earliest events in the history of that',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 9.1',
        names: 'Radagaisus',
        text: 'After this invasion of the empire by Radagaisus, Alaric again returned, invaded Italy in 408, and in 410 he besieged, took, and sacked Rome, and died the same year.',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Rhodogast',
        text: 'title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched from the northern extremities of Germany almost to the gates',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 138.3',
        names: 'Florence',
        text: 'of Italy were pillaged or destroyed; and the siege of Florence, by Radagaisus, is one of the earliest events in the history of that',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 140.1',
        names: 'Radagaisus',
        text: 'After this invasion of the empire by Radagaisus, Alaric again returned, invaded Italy in 408, and in 410 he besieged, took, and sacked Rome, and died the same year.',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Rhodogast',
        text: 'title of Khan of the Geougen, another barbarian, the haughty Rhodogast, or Radagaisus, marched from the northern extremities of Germany almost to the gates',
      },
      {
        ref: 'SOT1 231.2',
        names: 'Radagaisus',
        text: '406 Radagaisus invaded Italy.',
        dated: {
          words: '406',
          year: {
            year: 406,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 231.4',
        names: 'Florence',
        text: 'Italy were pillaged or destroyed ; and the siege of Florence, by Radagaisus, is one of the earliest events in the history of that',
      },
      {
        ref: 'SOT1 231.7',
        names: 'Radagaisus',
        text: '“ The invasion of Gaul, which Alaric had designed, was executed by the remains of the great army of Radagaisus.',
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
        title: 'Battle_of_Faesulae_(406)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Faesulae_(406)',
        read: '2026-12-21',
        note: 'Backs the context of Radagaisus, 405 AD–406 AD.',
      },
      {
        title: 'Crossing_of_the_Rhine',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Crossing_of_the_Rhine',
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
        ref: 'DAR 63.1',
        names: 'Burgundians',
        text: 'establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Burgundians',
        text: 'Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
      },
      {
        ref: 'DAR 130.1',
        names: 'Burgundians',
        text: 'Again he says (p. 547): “The Ostrogoths, the Burgundians, the Suevi, and the Vandals, who had listened to the eloquence of the Latin clergy',
      },
      {
        ref: 'DAR 255.3',
        names: 'Burgundians',
        text: 'Between that time and A. D. 508, by alliances, capitulations, and conquests, the Arborici, the Roman garrisons in the West, Brittany, the Burgundians, and the Visigoths, were brought into subjection.',
      },
      {
        ref: 'DAR 462.3',
        names: 'Burgundians',
        text: '“One of his lieutenants chastised and almost exterminated the Burgundians of the Rhine.',
      },
      {
        ref: 'SSP 192.1',
        names: 'Burgundians',
        text: 'Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time, or a few years later, settled',
      },
      {
        ref: 'SSTR 7.1',
        names: 'Burgundians',
        text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 22.3',
        names: 'Burgundians',
        text: '“‘One of his lieutenants chastised and almost exterminated the Burgundians of the Rhine.',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Burgundians',
        text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 153.4',
        names: 'Burgundians',
        text: '“‘One of his lieutenants chastised and almost exterminated the Burgundians of the Rhine.',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Burgundians',
        text: 'ancients have assigned to the Suevi, the Vandals, and the Burgundians, might embrace the resolution of abandoning, to the fugitives of Sarmatia, their woods',
      },
      {
        ref: 'SOT1 231.7',
        names: 'Burgundians',
        text: 'passage of the Suevi, the Vandals, the Alani, and the Burgundians, who never afterwards retreated, may be considered as the fall of the Roman',
      },
      {
        ref: 'SOT1 252.3',
        names: 'Burgundians',
        text: '“ One of his lieutenants chastised and almost exterminated the Burgundians of the Rhine.',
      },
      {
        ref: 'SOT1 254.2',
        names: 'Burgundians',
        text: 'bravest subjects of Attila—the Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria, (PIEDMONT,) and their formidable',
      },
      {
        ref: 'SOT1 254.4',
        names: 'Burgundians',
        text: 'The army of Ricimer was fortified by a numerous reinforcement of Burgundians and oriental Suevi; he disclaimed all allegiance to a Greek',
      },
    ],
    context:
      'The Burgundians were an east Germanic people who settled on the middle Rhine around Worms about 411; the Huns, in Roman service, crushed them there in 437, an event remembered in the Nibelungen legend. The survivors were resettled in Sapaudia (Savoy) and built a kingdom along the Rhone around Lyon and Geneva, which issued a notable law code. The Franks conquered it in 534, and its name lives on in Burgundy.',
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
        ref: 'DAR 63.1',
        names: 'Suevi',
        text: 'their establishment) as follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Suevi',
        text: 'Huns, the Ostrogoths, the Visigoths, the Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
      },
      {
        ref: 'DAR 130.1',
        names: 'Suevi',
        text: 'Again he says (p. 547): “The Ostrogoths, the Burgundians, the Suevi, and the Vandals, who had listened to the eloquence of the Latin clergy',
      },
      {
        ref: 'SSP 192.1',
        names: 'Suevi',
        text: 'Ostrogoths, the Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time',
      },
      {
        ref: 'SSTR 7.1',
        names: 'Suevi',
        text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Suevi',
        text: 'The Vandals, the Suevi, and the Burgundians, formed the strength of this mighty host; but the Alani, who had found a hospitable reception in',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Suevi',
        text: 'of those regions, which the ancients have assigned to the Suevi, the Vandals, and the Burgundians, might embrace the resolution of abandoning, to the',
      },
      {
        ref: 'SOT1 238.6',
        names: 'Suevi',
        text: 'to desert their station; to invite the arms of the Suevi, the Vandals, and the Alarici; and to swell the torrent which was poured',
      },
      {
        ref: 'SOT1 254.2',
        names: 'Suevi',
        text: 'of Attila—the Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria, (PIEDMONT,) and their formidable strength was',
      },
      {
        ref: 'SOT1 254.4',
        names: 'Suevi',
        text: 'The army of Ricimer was fortified by a numerous reinforcement of Burgundians and oriental Suevi; he disclaimed all allegiance to a Greek',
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
        ref: 'DAR 456.2',
        names: 'northern extremity of which the barbarians marched',
        text: '“A furious tempest was excited among the nations of Germany, from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 8.1',
        names: 'Mentz',
        text: 'The flourishing city of Mentz was surprised and destroyed; and many thousand Christians were inhumanly massacred in the church.',
      },
      {
        ref: 'SSTR 10.1',
        names: 'northern extremity of which the barbarians marched',
        text: '“A furious tempest was excited among the nations of Germany; from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 139.1',
        names: 'Mentz',
        text: 'The flourishing city of Mentz was surprised and destroyed; and many thousand Christians were inhumanly massacred in the church.',
      },
      {
        ref: 'PREX2 141.1',
        names: 'northern extremity of which the barbarians marched',
        text: '“A furious tempest was excited among the nations of Germany; from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 231.7',
        names: 'passage of the Suevi',
        text: 'This memorable passage of the Suevi, the Vandals, the Alani, and the Burgundians, who never afterwards retreated, may be considered as the fall of',
      },
      {
        ref: 'SOT1 232.2',
        names: 'Mentz',
        text: 'The flourishing city of Mentz was surprised and destroyed ; and many thousand Christians were inhumanly massacred in the church.',
      },
      {
        ref: 'SOT1 288.3',
        names: 'seventeen provinces of Gaul',
        text: 'The consuming flames of war spread over the greatest part of the seventeen provinces of Gaul.',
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
    id: 'constantine-iii',
    name: 'Constantine III, the soldier emperor of Britain',
    kind: 'reign',
    when: {
      from: {
        year: 407,
        era: 'AD',
      },
      to: {
        year: 411,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'SOT1 232.3',
        names: 'Constantine, a private soldier',
        text: 'In the year 407, the British army revolted ;—a name became the passport to empire, and Constantine, a private soldier, was seated on the throne.',
      },
    ],
    context:
      'Constantine III was a common soldier whom the army in Britain declared emperor in 407. He crossed at once to Gaul with the field army of Britain to meet the Germanic invaders who had passed the Rhine, and set up his capital at Arles. He gained control over Gaul and Spain, and was recognised as co-emperor from 409 until 411.',
    references: [
      {
        title: 'Constantine III (Western Roman emperor)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Constantine_III_(Western_Roman_emperor)',
        read: '2026-12-21',
        note: 'Backs the context of Constantine III, the soldier emperor of Britain, 407 AD–411 AD.',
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
        ref: 'DAR 134.3',
        names: 'Theodosius II',
        text: 'An edict of Theodosius II and of Valentinian III proclaimed the Roman bishop ‘rector of the whole church.’',
      },
      {
        ref: 'SSP 155.2',
        names: 'Theodosius, the emperor of the East',
        text: 'Theodosius, the emperor of the East, bought peace by paying an annual tribute of three hundred and fifty pounds of gold, and bestowing the',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'SSTR 16.1',
        names: 'Theodosius',
        text: 'were already filled with the military and naval forces of Theodosius.',
      },
      {
        ref: 'SSTR 18.1',
        names: 'Theodosius',
        text: '“‘Attila threatened to chastise the rash successor of Theodosius; but he hesitated whether he should first direct his invincible arms against the eastern or',
      },
      {
        ref: 'PREX2 147.2',
        names: 'Theodosius',
        text: 'were already filled with the military and naval forces of Theodosius.',
      },
      {
        ref: 'PREX2 149.1',
        names: 'Theodosius',
        text: '“‘Attila threatened to chastise the rash successor of Theodosius; but he hesitated whether he should first direct his invincible arms against the eastern or',
      },
      {
        ref: 'SOT1 246.2',
        names: 'Theodosius',
        text: 'were already filled with the military and naval forces of Theodosius.',
      },
      {
        ref: 'SOT1 247.4',
        names: 'Theodosius',
        text: 'Attila threatened to chastise the rash successor of Theodosius; but he hesitated whether he should first direct his invincible arms against the eastern or western empire.',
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
    id: 'priscus-attalus',
    name: "Priscus Attalus, emperor of the Goths' making",
    kind: 'person',
    when: {
      from: {
        year: 409,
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
        ref: 'SSP 150.1',
        names: 'Attalus',
        text: 'The senate yielded without reluctance, and Alaric placed the purple robe of the emperor on Attalus, the prefect of the city.',
      },
      {
        ref: 'SSP 157.2',
        names: 'Attalus',
        text: 'A Roman, Attalus, was seated on the throne by Alaric, the Goth, and recognized as sovereign by the rightful heir to the throne.',
      },
    ],
    context:
      "Priscus Attalus was a Roman senator and prefect of Rome who was twice proclaimed emperor of the West against Honorius, in 409 and again in 414. Both times the Visigoths raised him, first under Alaric and then under Athaulf. Alaric put him down again when he sought terms with the court at Ravenna, and Athaulf's people left him behind when they withdrew into Spain. He was then captured and shown at Rome.",
    references: [
      {
        title: 'Priscus Attalus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Priscus_Attalus',
        read: '2026-12-21',
        note: "Backs the context of Priscus Attalus, emperor of the Goths' making, 409 AD–415 AD.",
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
        ref: 'SSP 150.1',
        names: 'Adolphus',
        text: 'of Alaric, in 410, he was succeeded by his brother-in-law, Adolphus, who allied himself with the Romans; he assumed the character of a Roman',
      },
      {
        ref: 'SOT1 237.4',
        names: 'Adolphus',
        text: 'And, in the year 412, the Goths voluntarily retreated from Italy under the conduct of his successor Adolphus.',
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
        ref: 'DAR 254.4',
        names: 'sacked by the Goths',
        text: 'to the barbarians, it was literally fulfilled; for Rome was sacked by the Goths, and Vandals, and the imperial power of the West ceased',
        shares: ['goths', 'sack-of-rome-455'],
      },
      {
        ref: 'DAR 457.1',
        names: 'pillage and fire of Rome',
        text: 'And, in the pillage and fire of Rome, the streets of the city were filled with dead bodies; the flames consumed many public and',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 466.1',
        names: 'first taking of Rome',
        text: 'Apocalyptic figure of the text, but prematurely pronounced on the first taking of Rome by Alaric, — might be considered as at length accomplished',
        cites: 'Elliott',
      },
      {
        ref: 'SSP 150.1',
        names: 'in 410',
        text: 'On the death of Alaric, in 410, he was succeeded by his brother-in-law, Adolphus, who allied himself with the Romans; he assumed the character',
      },
      {
        ref: 'SSP 151.1',
        names: 'sack of Rome',
        text: 'The sack of Rome by the Goths had been a terrible calamity; but that by the Vandals, forty-five years later, was still worse.',
        cites: 'Appian',
      },
      {
        ref: 'SSTR 9.1',
        names: 'in 410',
        text: 'After this invasion of the empire by Radagaisus, Alaric again returned, invaded Italy in 408, and in 410 he besieged, took, and sacked Rome, and died the same year.',
        dated: {
          words: '410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 10.2',
        names: 'pillage and fire of Rome',
        text: 'And, in the pillage and fire of Rome, the streets of the city were filled with dead bodies; the flames consumed many public and',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 140.1',
        names: 'in 410',
        text: 'After this invasion of the empire by Radagaisus, Alaric again returned, invaded Italy in 408, and in 410 he besieged, took, and sacked Rome, and died the same year.',
        dated: {
          words: '410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 141.2',
        names: 'pillage and fire of Rome',
        text: 'And, in the pillage and fire of Rome, the streets of the city were filled with dead bodies; the flames consumed many public and',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 233.5',
        names: 'sack of Rome',
        text: 'clemency of the Goths, have freely confessed that (in the sack of Rome) a cruel slaughter was made of the Romans; and that the',
      },
      {
        ref: 'SOT1 237.4',
        names: 'A. D. 410',
        text: 'Alaric died, A. D. 410,—the very year of the sack of Rome.',
        dated: {
          words: 'A. D. 410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 238.5',
        names: 'sack of Rome',
        text: 'About ten months before the sack of Rome by the Goths',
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
        title: 'Sack of Rome (410 CE)',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Sack-of-Rome-410',
        read: '2026-12-21',
        note: 'Backs the context of The sack of Rome by the Goths, 410 AD.',
      },
    ],
    differs: [],
    landmark: 'alaric-410',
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
        ref: 'DAR 134.3',
        names: 'Valentinian III',
        text: 'An edict of Theodosius II and of Valentinian III proclaimed the Roman bishop ‘rector of the whole church.’',
      },
      {
        ref: 'SSTR 23.1',
        names: 'Valentinian',
        text: '“‘In the space of twenty years since the death of Valentinian,’ [two years subsequent to the death of Attila,] ‘nine emperors had successively disappeared',
      },
      {
        ref: 'PREX2 154.1',
        names: 'Valentinian',
        text: '‘In the space of twenty years since the death of Valentinian,’ (two years subsequent to the death of Attila,) ‘nine emperors had successively disappeared',
      },
      {
        ref: 'SOT1 241.2',
        names: 'Valentinian',
        text: 'the coast of Lucania, awakened and alarmed the mother of Valentinian, and the sister of Theodosius,” &c.*',
      },
      {
        ref: 'SOT1 257.2',
        names: 'Valentinian',
        text: 'Valentinian,” (two years subsequent to the death of Attila,) “ nine emperors had successively disappeared; and the son of Orestes, a youth recommended only',
      },
      {
        ref: 'SOT1 261.2',
        names: 'Valentinian',
        text: 'preferred the service of the Italian princes, the successors of Valentinian ; and as he possessed the qualifications of courage, industry, and experience, he',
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
        ref: 'DAR 130.2',
        names: 'Genseric',
        text: 'The first conqueror of Rome, Alaric, and the first conqueror of Africa, Genseric, were Arians.',
      },
      {
        ref: 'DAR 253.3',
        names: 'Genseric',
        text: 'The years A. D. 428-468 mark the career of Genseric.',
        dated: {
          words: 'A. D. 428',
          year: {
            year: 428,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 254.1',
        names: 'Genseric',
        text: 'reference to the desperate efforts which were made to dispossess Genseric of the sovereignty of the seas, the first by Majorian, the second by',
        cites: 'Clarke',
      },
      {
        ref: 'DAR 458.1',
        names: 'Genseric',
        text: 'The history illustrative of the sounding of the second trumpet evidently relates to the invasion and conquest of Africa, and afterward of Italy, by the terrible Genseric.',
      },
      {
        ref: 'DAR 459.1',
        names: 'Genseric',
        text: 'equipped a formidable navy in the port of Carthage, and Genseric himself, though at a very advanced age, still commanded in person the most',
      },
      {
        ref: 'DAR 459.4',
        names: 'Genseric',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the seas, was made in the year 468 by Leo, the emperor of the East.',
      },
      {
        ref: 'DAR 459.5',
        names: 'Genseric',
        text: 'The wind became favorable to the designs of Genseric.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 460.1',
        names: 'Genseric',
        text: 'the downfall of Rome, Mr. Gibbon uses this significant language: “Genseric, a name which, in the destruction of the Roman empire, has deserved an',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 465.3',
        names: 'Genseric',
        text: 'death of Attila, and much less 466 from that of Genseric (who, ere his death, had indeed visited and ravaged the eternal city in',
        cites: 'Elliott',
      },
      {
        ref: 'SDP 231.1',
        names: 'Genseric',
        text: 'The Vandals were Arians, but Hilderis, the grandson of their chief warrior, the noted Genseric, favored the Catholic faith.',
      },
      {
        ref: 'SSP 151.1',
        names: 'Genseric',
        text: 'In 428 the terrible Genseric became',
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
        ref: 'SSP 154.1',
        names: 'Genseric',
        text: 'Genseric asked and obtained a five days’ truce.',
      },
      {
        ref: 'SSP 155.1',
        names: 'Genseric',
        text: 'Genseric was again recognized as the tyrant of the sea.',
      },
      {
        ref: 'SSP 157.1',
        names: 'Genseric',
        text: 'The Vandal king, Genseric, was in the height of his power, and continued to ravage the southern coasts until the final overthrow, about twelve years later.',
      },
      {
        ref: 'SSTR 11.3',
        names: 'Genseric',
        text: 'It relates to the invasion and conquest of Africa, and afterward of Italy, by 12 the terrible Genseric.',
      },
      {
        ref: 'SSTR 12.1',
        names: 'Genseric',
        text: 'But Genseric was saved from impending and inevitable ruin by the treachery of some powerful subjects, envious or apprehensive of their master’s success.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 12.2',
        names: 'Genseric',
        text: 'equipped a formidable navy in the port of Carthage; and Genseric himself, though in a very advanced age, still commanded in person the most',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 13.1',
        names: 'Genseric',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the sea, was made in the year 468, by the emperor of the east.',
        shares: ['majorian-leo'],
      },
      {
        ref: 'SSTR 13.2',
        names: 'Genseric',
        text: 'The wind became favorable to the designs of Genseric.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 15.1',
        names: 'Genseric',
        text: 'and associated in equal rank with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 15.2',
        names: 'invasion of Africa',
        text: 'and twenty-two years intervened, from 429 to 451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
        dated: {
          words: '429',
          year: {
            year: 429,
            era: 'AD',
          },
        },
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 16.1',
        names: 'Genseric',
        text: 'But the subtle Genseric, who spread his negotiations round the world, prevented their designs, by exciting the king of the Huns (Attila) to invade',
      },
      {
        ref: 'SSTR 16.2',
        names: 'Genseric',
        text: 'be described, as well as the order marked, in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'SSTR 23.4',
        names: 'provinces of Africa',
        text: 'Under the second trumpet, the provinces of Africa, another, or the maritime, part, was in like manner reft from Rome, and the Roman ships',
      },
      {
        ref: 'PREX2 143.1',
        names: 'Genseric',
        text: 'It relates to the invasion and conquest of Africa, and afterward of Italy, by the terrible Genseric.',
      },
      {
        ref: 'PREX2 143.2',
        names: 'Genseric',
        text: 'But Genseric was saved from impending and inevitable ruin by the treachery of some powerful subjects, envious or apprehensive of their master’s success.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 143.3',
        names: 'Genseric',
        text: 'equipped a formidable navy in the port of Carthage; and Genseric himself, though in a very advanced age, still commanded in person the most',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 144.1',
        names: 'Genseric',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the sea, was made in the year 468, by the emperor of the east.',
        shares: ['majorian-leo'],
      },
      {
        ref: 'PREX2 144.2',
        names: 'Genseric',
        text: 'The wind became favorable to the designs of Genseric.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 146.2',
        names: 'Genseric',
        text: 'and associated in equal rank with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 146.3',
        names: 'invasion of Africa',
        text: 'and twenty-two years intervened, from 429 to 451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
        dated: {
          words: '429',
          year: {
            year: 429,
            era: 'AD',
          },
        },
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 147.2',
        names: 'Genseric',
        text: 'But the subtle Genseric, who spread his negotiations round the world, prevented their designs, by exciting the king of the Huns (Attila) to invade',
      },
      {
        ref: 'PREX2 147.3',
        names: 'Genseric',
        text: 'as well as the order be marked, 148 in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'PREX2 154.4',
        names: 'provinces of Africa',
        text: 'Under the second trumpet, the provinces of Africa, another, or the maritime, part, was in like manner reft from Rome, and the Roman ships',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.17',
        names: 'a. d. 439',
        text: 'the Vandals, under Genseric, and their persecutions,  a. d. 439.',
        dated: {
          words: 'a. d. 439',
          year: {
            year: 439,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 239.3',
        names: 'Genseric',
        text: 'mountain was soon seen to arise ; and the terrible Genseric appeared, whose name deserves an equal rank with the names of Alaric and',
      },
      {
        ref: 'SOT1 239.4',
        names: 'Genseric',
        text: 'In the year 429, Genseric, with fifty thousand effective men, landed on the shores of Africa',
      },
      {
        ref: 'SOT1 240.3',
        names: 'His own dexterity',
        text: 'His own dexterity, and the discontents of Africa, soon fortified the Vandal powers by the accession of numerous and active allies.',
      },
      {
        ref: 'SOT1 240.5',
        names: 'Genseric',
        text: 'The Vandals and Alarici, who followed the successful standard of Genseric, had acquired a rich and fertile territory, which stretched along the coast from',
      },
      {
        ref: 'SOT1 241.2',
        names: 'his bold enterprise',
        text: 'solved to create a new naval power, and his bold enterprise was executed with steady and active perseverance.',
      },
      {
        ref: 'SOT1 241.3',
        names: 'Genseric',
        text: 'against Rome, were all finally reduced to the sway of Genseric, A. D. 439; a great part of the commerce and naval power of',
        dated: {
          words: 'A. D. 439',
          year: {
            year: 439,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 242.2',
        names: 'Genseric',
        text: 'The pillage lasted fourteen days and nights; and all that yet remained of public and private wealth, of sacred or profane treasure, was diligently transported to the vessels of Genseric.',
      },
      {
        ref: 'SOT1 242.3',
        names: 'Genseric',
        text: 'After Genseric had secured the empire of the Mediterranean, the emperors of Rome and of Constantinople strove in vain to dispossess him of his power.',
      },
      {
        ref: 'SOT1 242.4',
        names: 'Genseric',
        text: 'But Genseric was saved from impending and inevitable ruin by the treachery of some powerful subjects, envious or apprehensive of their master’s success.',
      },
      {
        ref: 'SOT1 242.5',
        names: 'Genseric',
        text: 'equipped a formidable navy in the port of Carthage; and Genseric himself, though in a very advanced age, still commanded in person the most',
      },
      {
        ref: 'SOT1 243.2',
        names: 'Zante',
        text: 'sometimes his cruelty; he massacred five hundred noble citizens of Zante, or Zaynthus, whose mangled bodies he cast into the Ionian sea.',
      },
      {
        ref: 'SOT1 243.3',
        names: 'Genseric',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the sea, was made in the year',
        shares: ['majorian-leo'],
      },
      {
        ref: 'SOT1 243.5',
        names: 'Genseric',
        text: 'The wind became favourable to the designs of Genseric.',
      },
      {
        ref: 'SOT1 244.2',
        names: 'Genseric',
        text: 'failure of this great expedition, Genseric again became the tyrant of the sea,’ the coasts of Italy, Greece, and Asia were again exposed to his revenge and avarice.',
      },
      {
        ref: 'SOT1 245.3',
        names: 'Genseric',
        text: 'and associated in equal rank with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
      },
      {
        ref: 'SOT1 245.4',
        names: 'invasion of Africa',
        text: 'and twenty-two years intervened, from 429 to 451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
        dated: {
          words: '429',
          year: {
            year: 429,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 246.2',
        names: 'Genseric',
        text: 'But the subtle Genseric, who spread his negotiations round the world, prevented their designs, by exciting the king of the Huns (Attila) to invade',
      },
      {
        ref: 'SOT1 246.3',
        names: 'Genseric',
        text: 'described, as well as the order be marked, in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'SOT1 253.3',
        names: 'Genseric',
        text: 'After the death of Attila, the emperors both of Rome and Constantinople vainly attempted to recover from Genseric the province of Africa and the empire of the sea.',
      },
      {
        ref: 'SOT1 254.3',
        names: 'Genseric',
        text: '“ Majorian, after the destruction of his fleet by Genseric, returned to Italy, to prosecute his labours for the public happiness ; and, as',
      },
      {
        ref: 'SOT1 257.5',
        names: 'provinces of Africa',
        text: 'Under the second trumpet the provinces of Africa, another, or the maritime part, was in like manner reft from Rome, and the Roman ships',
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
        title: 'Vandalic_War',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vandalic_War',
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
        ref: 'DAR 257.2',
        names: 'Monophysite',
        text: 'the East, which had for the most part embraced the Monophysite doctrine.',
      },
      {
        ref: 'SSTR 37.3',
        names: 'Nestorian',
        text: 'the Persian war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword in one hand and the Koran',
      },
      {
        ref: 'PREX2 168.4',
        names: 'Nestorian',
        text: 'the Persian war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the sword in one hand, and the koran',
      },
      {
        ref: 'PSC 150.1',
        names: 'Nestorian',
        text: 'Jew, whom he met in his Syrian journeys, and a Nestorian monk who had been expelled from his cloister, than the work of Mahommed',
      },
      {
        ref: 'SOT1 283.4',
        names: 'Nestorian',
        text: 'the Persian war, and the church was distracted by the Nestorian and Monophysite sects, Mahomet, with the SWORD in one hand, and the KORAN',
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
        ref: 'DAR 460.1',
        names: 'Attila',
        text: 'deserved an equal rank with the names of Alaric and Attila.”',
      },
      {
        ref: 'DAR 461.3',
        names: 'Attila',
        text: 'has allusion to the desolating wars and furious invasions of Attila against the Roman power, which he carried on at the head of his',
      },
      {
        ref: 'DAR 461.6',
        names: 'Attila',
        text: 'As a matter of fact, the principal operations of Attila were on the regions of the Alps, and on the portions of the empire',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 462.1',
        names: 'Attila',
        text: '— recall us for a moment to the character of Attila, to the misery of which he was the author or the instrument, and',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 462.4',
        names: 'Attila',
        text: '“It was the boast of Attila that the grass never grew on the spot which his horse had trod.',
        cites: 'Keith',
      },
      {
        ref: 'DAR 465.3',
        names: 'Attila',
        text: 'Some twenty years or more from the death of Attila, and much less 466 from that of Genseric (who, ere his death, had indeed',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 470.2',
        names: 'Attila',
        text: '“It was not, like that designative of Attila, on a single spot that the star fell, but upon the earth.',
      },
      {
        ref: 'DAR 470.4',
        names: 'Attila',
        text: 'the Persians and chagan of the Avars (the successor of Attila) had 471 divided between them the remains of the kingdom of the Caesars.',
      },
      {
        ref: 'SSP 155.2',
        names: 'Attila',
        text: 'In 433 Attila and his brother became joint rulers of the barbarians, and in a treaty',
        dated: {
          words: '433',
          year: {
            year: 433,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 156.1',
        names: 'Attila',
        text: 'After concluding such a treaty with the emperor of the East, Attila gathered his hordes and marched into Gaul.',
      },
      {
        ref: 'SSP 157.1',
        names: 'Attila',
        text: 'Attila, king of the Huns, died in 453.',
        dated: {
          words: '453',
          year: {
            year: 453,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 158.2',
        names: 'Attila',
        text: 'Orestes was a Pannonian by birth, and for years a faithful follower of Attila, the Hun.',
      },
      {
        ref: 'SSTR 15.1',
        names: 'Attila',
        text: 'given in the third trumpet, and to the achievements of Attila, the third name mentioned by Gibbon, and associated in equal rank with those',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 15.2',
        names: 'Attila',
        text: 'Attila invaded the eastern empire in the year 441.',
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
        ref: 'SSTR 16.1',
        names: 'Attila',
        text: '“‘The alliance of Attila,(A. D. 441,) maintained the Vandals in the possession of Africa.',
        dated: {
          words: 'A. D. 441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 16.2',
        names: 'Attila',
        text: 'as well as the order marked, in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'SSTR 17.1',
        names: 'Attila',
        text: 'The name of Attila is to this day a memorial of his greatness, of which a brief description may suffice.',
      },
      {
        ref: 'SSTR 17.2',
        names: 'Attila',
        text: 'so many martial tribes, who served under the standard of Attila, were ranged in the submissive order of guards and domestics, round the person',
      },
      {
        ref: 'SSTR 17.3',
        names: 'Attila',
        text: 'The armies of the eastern empire were vanquished in three successive engagements; and the progress of Attila may be traced by the fields of battle.',
      },
      {
        ref: 'SSTR 18.1',
        names: 'Attila',
        text: '“‘Attila threatened to chastise the rash successor of Theodosius; but he hesitated whether he should first direct his invincible arms against the eastern or',
      },
      {
        ref: 'SSTR 18.2',
        names: 'Attila',
        text: 'The kings and nations of Germany and Scythia, from the Volga perhaps to the Danube, obeyed the warlike summons of Attila.',
      },
      {
        ref: 'SSTR 19.2',
        names: 'Attila',
        text: '“‘Neither the spirit, nor the forces, nor the reputation of Attila, were impaired by the failure of the Gallic expedition.',
      },
      {
        ref: 'SSTR 20.1',
        names: 'Attila',
        text: '“‘The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating, by a solemn and suppliant embassy, the wrath of Attila.',
      },
      {
        ref: 'SSTR 20.2',
        names: 'Attila',
        text: 'One paragraph in the History of the Decline and Fall of the Roman Empire, describes ‘the invasion of Italy by Attila, A. D. 452.’',
        dated: {
          words: 'A. D. 452',
          year: {
            year: 452,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 22.1',
        names: 'Attila',
        text: 'version denotes—recall us for a moment to the character of Attila, to the misery of which he was the author, or the instrument, and',
      },
      {
        ref: 'SSTR 22.3',
        names: 'Attila',
        text: 'The Thuringians served in the army of Attila; they traversed, both in their march and in their return, the territories of the Franks; and',
      },
      {
        ref: 'SSTR 22.4',
        names: 'Attila',
        text: '“It was the boast of Attila, that the grass never grew on the spot which his horse had trod.',
      },
      {
        ref: 'SSTR 23.1',
        names: 'Attila',
        text: 'death of Valentinian,’ [two years subsequent to the death of Attila,] ‘nine emperors had successively disappeared; and the son of Orestes, a youth recommended',
      },
      {
        ref: 'SSTR 32.1',
        names: 'Attila',
        text: '“It was not, like that designative of Attila, on a single spot that the star fell, but upon the earth.',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Attila',
        text: 'the Persians and chagan of the Avars (the successor of Attila) had divided between them the remains of the kingdom of the Caesars.',
      },
      {
        ref: 'PREX2 146.2',
        names: 'Attila',
        text: 'given in the third trumpet, and to the achievements of Attila, the third name mentioned by Gibbon, and associated in equal rank with those',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 146.3',
        names: 'Attila',
        text: 'Attila invaded the eastern empire in the year 441.',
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
        ref: 'PREX2 147.2',
        names: 'Attila',
        text: '“‘The alliance of Attila, (A. D. 441,) maintained the Vandals in the possession of Africa.',
        dated: {
          words: 'A. D. 441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 147.3',
        names: 'Attila',
        text: 'as the order be marked, 148 in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'PREX2 148.2',
        names: 'Attila',
        text: 'The name of Attila is to this day a memorial of his greatness, of which a brief description may suffice.',
      },
      {
        ref: 'PREX2 148.3',
        names: 'Attila',
        text: 'so many martial tribes, who served under the standard of Attila, were ranged in the submissive order of guards and domestics, round the person',
      },
      {
        ref: 'PREX2 148.4',
        names: 'Attila',
        text: 'were vanquished in three successive engagements; and the progress of Attila 149 may be traced by the fields of battle.',
      },
      {
        ref: 'PREX2 149.1',
        names: 'Attila',
        text: '“‘Attila threatened to chastise the rash successor of Theodosius; but he hesitated whether he should first direct his invincible arms against the eastern or',
      },
      {
        ref: 'PREX2 149.2',
        names: 'Attila',
        text: 'The kings and nations of Germany and Scythia, from the Volga perhaps to the Danube, obeyed the warlike summons of Attila.',
      },
      {
        ref: 'PREX2 150.2',
        names: 'Attila',
        text: '“‘Neither the spirit, nor the forces, nor the reputation of Attila, were impaired by the failure of the Gallic expedition.',
      },
      {
        ref: 'PREX2 151.1',
        names: 'Attila',
        text: '“‘The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating, by a solemn and suppliant embassy, the wrath of Attila.',
      },
      {
        ref: 'PREX2 151.2',
        names: 'Attila',
        text: 'One paragraph in the History of the Decline and Fall of the Roman Empire, describes ‘the invasion of Italy by Attila, A. D. 452.’',
        dated: {
          words: 'A. D. 452',
          year: {
            year: 452,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 153.2',
        names: 'Attila',
        text: 'version denotes,-recall us for a moment to the character of Attila, to the misery of which he was the author or the instrument, and',
      },
      {
        ref: 'PREX2 153.4',
        names: 'Attila',
        text: 'The Thuringians served in the army of Attila; they traversed, both in their march and in their return, the territories of the Franks; and',
      },
      {
        ref: 'PREX2 153.5',
        names: 'Attila',
        text: '“It was the boast of Attila, that the grass never grew on the spot which his horse had trod.',
      },
      {
        ref: 'PREX2 154.1',
        names: 'Attila',
        text: 'death of Valentinian,’ (two years subsequent to the death of Attila,) ‘nine emperors had successively disappeared; and the son of Orestes, a youth recommended',
      },
      {
        ref: 'PREX2 163.3',
        names: 'Attila',
        text: '“It was not, like that designative of Attila, on a single spot that the star fell, but upon the earth.',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Attila',
        text: 'the Persians and chagan of the Avars (the successor of Attila) had divided between them the remains of the kingdom of the Cæsars.',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.16',
        names: 'Attila',
        text: '2d Trumpet—The invasion of the mighty and numerous hordes of the Huns, under Attila, a. d.',
      },
      {
        ref: 'SOT1 239.3',
        names: 'Attila',
        text: 'deserves an equal rank with the names of Alaric and Attila, in the destruction of the Roman empire; or, in other words, who, as',
      },
      {
        ref: 'SOT1 245.3',
        names: 'Attila',
        text: 'given in the third trumpet, and to the achievements of Attila, the third name mentioned by Gibbon, and associated in equal rank with those',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 245.4',
        names: 'Attila',
        text: 'Attila invaded the eastern empire in the year 441.',
        dated: {
          words: '441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 246.2',
        names: 'Attila',
        text: '“ The alliance of Attila, (A. D. 441,) maintained the Vandals in the possession of Africa.',
        dated: {
          words: 'A. D. 441',
          year: {
            year: 441,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 246.3',
        names: 'Attila',
        text: 'well as the order be marked, in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'SOT1 246.5',
        names: 'Attila',
        text: 'The name of Attila is to this day a memorial of his greatness, of which a brief description may suffice.',
      },
      {
        ref: 'SOT1 246.6',
        names: 'Attila',
        text: 'so many martial tribes, who served under the standard of Attila, were ranged in the submissive order of guards and domestics, round the person',
      },
      {
        ref: 'SOT1 247.2',
        names: 'Attila',
        text: 'troops, attended the royal camp in regular succession; but when Attila collected his military forces, he was able to bring into the field an',
      },
      {
        ref: 'SOT1 247.3',
        names: 'Attila',
        text: 'vanquished in three successive engagements ; and the progress of Attila may be traced by the fields of battle.',
      },
      {
        ref: 'SOT1 247.4',
        names: 'Attila',
        text: 'Attila threatened to chastise the rash successor of Theodosius; but he hesitated whether he should first direct his invincible arms against the eastern or western empire.',
      },
      {
        ref: 'SOT1 247.5',
        names: 'Attila',
        text: 'The kings and nations of Ger-many and Scythia, from the Volga perhaps to the Danube, obeyed the warlike summons of Attila.',
      },
      {
        ref: 'SOT1 248.2',
        names: 'Attila',
        text: 'The hostile armies approached.—‘ I myself,’ said Attila, ‘ will throw the first javelin, and the wretch who refuses to imitate the example of',
      },
      {
        ref: 'SOT1 248.4',
        names: 'Attila',
        text: '“ Neither the spirit, nor the forces, nor the reputation of Attila, were impaired by the failure of the Gallic expedition.',
      },
      {
        ref: 'SOT1 249.2',
        names: 'Attila',
        text: 'deprecating by a solemn and suppliant embassy, the wrath of Attila.— The Roman ambassadors were introduced to the tent of Attila, as he lay',
      },
      {
        ref: 'SOT1 249.3',
        names: 'Attila',
        text: 'One paragraph in the history of the decline and fall of the Roman empire, describes the invasion of Italy by Attila, A. D. 452.',
        dated: {
          words: 'A. D. 452',
          year: {
            year: 452,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 250.4',
        names: 'Attila',
        text: 'version denotes,—recall us for a moment to the character of Attila, to the misery of which he was the author or the instrument, and',
      },
      {
        ref: 'SOT1 250.5',
        names: 'Attila',
        text: 'Attila, the son of Mundzuk, deduced his noble, perhaps his regal, descent, from the ancient Huns, who had formerly contended with the monarchs of China.',
      },
      {
        ref: 'SOT1 251.2',
        names: 'Attila',
        text: 'Attila exhibits the general deformity of a modern Calmuck ; a large head, a swarthy complexion, small deep-seated eyes, a flat nose, few hairs',
      },
      {
        ref: 'SOT1 251.3',
        names: 'Attila',
        text: 'The religious arts of Attila were not less skilfully adapted to the character of his age and country.',
      },
      {
        ref: 'SOT1 252.3',
        names: 'Attila',
        text: 'The Thuringians served in the army of Attila; they traversed, both in their march and in their return, the territories of the Franks; and',
      },
      {
        ref: 'SOT1 252.4',
        names: 'Attila',
        text: 'It was the boast of Attila, that the grass never grew on the spot which his horse had trod.',
      },
      {
        ref: 'SOT1 252.5',
        names: 'Attila',
        text: 'elapsed from the time of the invasion of Italy by Attila, till Rome was no longer the seat of an emperor or the head',
      },
      {
        ref: 'SOT1 253.3',
        names: 'Attila',
        text: 'After the death of Attila, the emperors both of Rome and Constantinople vainly attempted to recover from Genseric the province of Africa and the empire of the sea.',
      },
      {
        ref: 'SOT1 254.2',
        names: 'Attila',
        text: 'Many thousands of the bravest subjects of Attila—the Gepidae, the Ostrogoths, the Rugians, the Burgundians, the Suevi, the Alani—assembled in the plains of Liguria',
      },
      {
        ref: 'SOT1 254.4',
        names: 'Attila',
        text: 'Ricimer, apprehensive or impatient of a superior, retired from Rome, and fixed his residence at Milan, (the palace of which had before been possessed by Attila.)',
      },
      {
        ref: 'SOT1 255.5',
        names: 'Attila',
        text: 'Thousands of the soldiers of Attila combined with the other confederates of Italy, at the foot of the Alps and on the banks of',
      },
      {
        ref: 'SOT1 257.2',
        names: 'Attila',
        text: 'Valentinian,” (two years subsequent to the death of Attila,) “ nine emperors had successively disappeared; and the son of Orestes, a youth recommended only',
      },
      {
        ref: 'SOT1 260.3',
        names: 'Attila',
        text: 'how the incursion of the Huns and the death of Attila, is linked to the downfall and subversion of the western empire.',
      },
      {
        ref: 'SOT1 260.5',
        names: 'Attila',
        text: 'nations who had asserted their independence after the death of Attila, were established, by the right of possession or conquest, in the boundless countries',
      },
      {
        ref: 'SOT1 261.2',
        names: 'Attila',
        text: 'Orestes might honourably refuse either to follow the sons of Attila into the Scythian desert, or to obey the Ostrogoths, who had usurped the',
      },
      {
        ref: 'SOT1 275.6',
        names: 'Attila',
        text: 'It was not, like that designative of Attila, on a single spot that the star fell, but upon the earth.',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Attila',
        text: 'Persians and the chagan of the Avars (the successor of Attila) had divided between them the remains of the kingdom of the Cæsars.',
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
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Attila-king-of-the-Huns',
        read: '2026-12-21',
        note: 'Backs the context of Attila, 434 AD–453 AD, but for what it says of 451 and 452, which the part read does not give.',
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
        ref: 'DAR 57.6',
        names: 'Romanists',
        text: 'Yet such an effort is made by some — by Romanists universally, and by such Protestants as still cling to Romish errors.',
      },
      {
        ref: 'DAR 62.3',
        names: 'little horn',
        text: 'They do not denote a line of successive kings, but kings or kingdoms which exist contemporaneously; for three of them were plucked up by the little horn.',
      },
      {
        ref: 'DAR 73.2',
        names: 'twelve hundred and sixty years',
        text: 'They have been there for twelve hundred and sixty years.',
      },
      {
        ref: 'DAR 118.4',
        names: 'papacy',
        text: 'This little horn, as we shall have occasion to notice more fully hereafter, was the papacy.',
      },
      {
        ref: 'DAR 119.1',
        names: 'papal',
        text: 'emblem of the shrewdness, penetration, cunning, and foresight of the papal hierarchy; and the mouth speaking great things, a fit symbol of the arrogant',
      },
      {
        ref: 'DAR 121.4',
        names: 'little horn',
        text: 'fourth terrible beast continues without change of character, and the little horn continues to utter its blasphemies, and hold its millions of votaries in',
      },
      {
        ref: 'DAR 122.1',
        names: 'papal',
        text: 'the purpose of deliberately decreeing that the occupant of the papal throne, the man of sin, possesses this prerogative of God, and cannot err.',
      },
      {
        ref: 'DAR 124.3',
        names: 'little horn',
        text: 'A little horn came up, and, true to the nature of the beast from which it sprang, thrust aside three of its fellows; and',
      },
      {
        ref: 'DAR 125.2',
        names: 'papacy',
        text: 'The answer is, Yes; the spiritual kingdom of the papacy.',
      },
      {
        ref: 'DAR 125.3',
        names: 'papacy',
        text: 'Has such a war been waged by the papacy?',
      },
      {
        ref: 'DAR 125.4',
        names: 'little horn',
        text: 'Daniel, looking onward from the time when the little horn was in the hight of its power, to the full end of the long',
      },
      {
        ref: 'DAR 126.2',
        names: 'little horn',
        text: 'We have here further particulars respecting the fourth beast and the little horn.',
      },
      {
        ref: 'DAR 126.3',
        names: 'papacy',
        text: 'As stated on verse 8, we find the fulfillment of the prophecy concerning this horn in the rise and work of the papacy.',
      },
      {
        ref: 'DAR 127.1',
        names: 'bishops of Rome',
        text: 'The first pastors or bishops of Rome enjoyed a respect proportionate to the rank of the city in which they resided; and for the',
      },
      {
        ref: 'DAR 127.2',
        names: 'bishop of Rome',
        text: 'the Roman empire felt a pleasure in yielding to the bishop of Rome some portion of that honor which Rome, as the queen city',
      },
      {
        ref: 'DAR 127.3',
        names: 'bishop of Rome',
        text: 'Such were the influences clustering around the bishop of Rome, and thus was everything tending toward his speedy elevation to the supreme spiritual throne of Christendom.',
      },
      {
        ref: 'DAR 128.1',
        names: 'pope',
        text: 'world, the Arians everywhere becoming the bitter enemies of the pope and of the Roman Catholic Church.',
      },
      {
        ref: 'DAR 128.2',
        names: 'papacy',
        text: 'particular powers which were overthrown in the interest of the papacy, in reference to which the following remark by Albert Barnes seems very pertinent',
      },
      {
        ref: 'DAR 128.3',
        names: 'papacy',
        text: 'The Franks could not have been one of these kingdoms; for they were never plucked up before the papacy.',
      },
      {
        ref: 'DAR 129.1',
        names: 'papacy',
        text: 'they supposed that the prophecy respecting the exaltation of the papacy had not been fulfilled, and could not have been, till the pope became',
      },
      {
        ref: 'DAR 129.2',
        names: 'papacy',
        text: 'that the three powers, or horns, plucked up before the papacy, were the Heruli, the Vandals, and the Ostrogoths; and this position rests upon',
      },
      {
        ref: 'DAR 129.3',
        names: 'Catholics',
        text: 'the monastic and episcopal characters, and the silence of the Catholics attests the toleration which they enjoyed.”',
      },
      {
        ref: 'DAR 130.3',
        names: 'Roman bishops',
        text: 'The Roman bishops, meanwhile, beset on all sides, exerted themselves with all the prudence and pertinacity which have remained their peculiar attributes, to regain',
      },
      {
        ref: 'DAR 131.1',
        names: 'pontiffs',
        text: 'Italy, it may be here remarked, were occasioned by the pontiffs; and the hordes with which the country was inundated, were generally called in',
      },
      {
        ref: 'DAR 131.2',
        names: 'pontiffs',
        text: 'and show us that though the hands of the Roman pontiffs might not be visibly manifest in the movements upon the political board, they',
      },
      {
        ref: 'DAR 131.3',
        names: 'popes',
        text: 'to bear with patience the yoke of servitude which the popes were imposing upon the Christian church.',
        cites: 'Mosheim',
      },
      {
        ref: 'DAR 131.4',
        names: 'pope',
        text: 'and people had assembled for the election of a new pope, suddenly Basilius, praefectus praetorio, and lieutenant of King Odoacer, appeared 132 in the',
      },
      {
        ref: 'DAR 132.1',
        names: 'pope',
        text: 'Zeno, the emperor of the East, and friend of the pope, was anxious to drive Odoacer out of Italy (Machiavelli, p. 6), a movement',
        cites: 'Machiavelli',
      },
      {
        ref: 'DAR 132.2',
        names: 'papacy',
        text: 'The following incident will show how completely the papacy was in subjection to his power.',
      },
      {
        ref: 'DAR 133.1',
        names: 'pope',
        text: 'The pope who was thus peremptorily ordered not to set his foot again upon Italian soil until he had carried out the will of',
      },
      {
        ref: 'DAR 133.2',
        names: 'papal',
        text: 'The feelings of the papal party toward Theodoric may be accurately estimated, according to a quotation already given, by the vengeance which they took',
      },
      {
        ref: 'DAR 134.1',
        names: 'Catholics',
        text: 'While the Catholics were thus feeling the restraining power of an Arian king in Italy, they were suffering a violent persecution from the Arian Vandals in Africa.',
      },
      {
        ref: 'DAR 134.2',
        names: 'Catholics',
        text: '533-4, and the Italian campaign, 534-8, will notice that the Catholics everywhere hailed as deliverers the army of Belisarius, the general of Justinian.',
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
        ref: 'DAR 134.3',
        names: 'the Roman bishop',
        text: 'An edict of Theodosius II and of Valentinian III proclaimed the Roman bishop ‘rector of the whole church.’',
      },
      {
        ref: 'DAR 135.2',
        names: 'Catholics',
        text: 'was undertaken by Justinian for the relief of the Christians (Catholics) in that quarter; and that when he expressed his intention in this respect',
        cites: 'Justin',
      },
      {
        ref: 'DAR 135.3',
        names: 'Catholics',
        text: 'the decrees of the Council of Nicaea [that is, the Catholics], persecuted and oppressed the Arians wherever their influence and authority could reach; but',
      },
      {
        ref: 'DAR 135.4',
        names: 'papacy',
        text: 'he names the three that were plucked up before the papacy, in these words: “I might cite three that were eradicated from before the',
      },
      {
        ref: 'DAR 136.3',
        names: 'papacy',
        text: 'Has the papacy done this?',
      },
      {
        ref: 'DAR 137.1',
        names: 'papacy',
        text: 'Has the papacy done this?',
      },
      {
        ref: 'DAR 137.2',
        names: 'Church of Rome',
        text: 'the gospel, and opposing the corruptions of the Church of Rome.',
      },
      {
        ref: 'DAR 137.3',
        names: 'papacy',
        text: 'any one doubt that this is true of 138 the papacy?',
      },
      {
        ref: 'DAR 138.1',
        names: 'popish hate',
        text: 'And then, as intended, the unfortunate victims of popish hate were immediately executed.',
      },
      {
        ref: 'DAR 139.1',
        names: 'popery',
        text: 'saints on account of his great services in behalf of popery.',
      },
      {
        ref: 'DAR 139.2',
        names: 'Romanists',
        text: 'of the secular power to the church, as held by Romanists, we quote the answer of the same writer to the argument that the',
      },
      {
        ref: 'DAR 140.1',
        names: 'fifty million martyrs',
        text: 'In corroboration of these facts, fifty million martyrs — this is the lowest computation made by any historian — will rise up in the judgment as witnesses against her bloody work.',
      },
      {
        ref: 'DAR 140.2',
        names: 'papal',
        text: 'Pagan Rome could slay the infants, but spare the mothers; but papal Rome slew both mothers and infants together.',
      },
      {
        ref: 'DAR 140.3',
        names: 'papacy',
        text: 'And has the papacy attempted this? — Yes, even this.',
      },
      {
        ref: 'DAR 141.1',
        names: 'bishop of Rome',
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
        ref: 'DAR 142.1',
        names: 'pope',
        text: 'Four years after this, in 1848, the great revolution which shook so many thrones in Europe, drove the pope also from his dominions.',
      },
      {
        ref: 'DAR 143.2',
        names: 'papal',
        text: 'After beholding the dark and desolate picture of papal oppression upon the church, the prophet is permitted once more to turn his eyes upon',
      },
      {
        ref: 'DAR 144.1',
        names: 'pope',
        text: 'July 21, 1870, in the great Ecumenical Council assembled at Rome, it was deliberately decreed, by a vote of 538 against 2, that the pope was infallible.',
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 153.1',
        names: 'Romanists',
        text: 'We answer, Romanists take that view to avoid the application of the prophecy to themselves; and many Protestants follow them, in order to oppose',
      },
      {
        ref: 'DAR 154.6',
        names: 'papal',
        text: 'This little horn must be understood to symbolize Rome in its entire history, including its two phases, pagan and papal.',
      },
      {
        ref: 'DAR 155.1',
        names: 'papacy',
        text: 'The papacy is the most cunningly contrived, false ecclesiastical system ever devised; and it may be called a system of iniquity because it has',
      },
      {
        ref: 'DAR 155.2',
        names: 'papacy',
        text: 'This describes, in few words, the work and career of the papacy.',
      },
      {
        ref: 'DAR 155.3',
        names: 'anti-Christian power',
        text: 'And this anti-Christian power has “practiced,” — practiced its deceptions upon the people, practiced its schemes of cunning to carry out its own ends and aggrandize its own power.',
      },
      {
        ref: 'DAR 157.2',
        names: 'papacy',
        text: 'meant; and by “the transgression of desolation” is meant the papacy.',
      },
      {
        ref: 'DAR 158.1',
        names: 'papal',
        text: 'Then comes the papal form, — the “transgression of desolation” — a marvel of craft and cunning, an incarnation of fiendish blood-thirstiness and cruelty.',
      },
      {
        ref: 'DAR 201.2',
        names: 'Pope',
        text: 'But it was not established till the time of Pope Eugenius IV, A. D. 1431, who ordered this era to be used in the',
        dated: {
          words: 'A. D. 1431',
          year: {
            year: 1431,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 207.2',
        names: 'Vatican',
        text: 'Rossi’s collations, and in all the ancient versions, except the Vatican copy of the Septuagint, which reads 2400, followed by Symmachus; and some copies',
        cites: 'Hales',
      },
      {
        ref: 'DAR 254.2',
        names: 'Catholic',
        text: 'The Heruli, Goths, and Vandals, who conquered Rome, embraced the Arian faith, and became enemies of the Catholic Church.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 254.4',
        names: 'papacy',
        text: 'of the empire who were working in behalf of the papacy against the pagan and all other opposing religions, it would signify the removal',
      },
      {
        ref: 'DAR 255.1',
        names: 'papacy',
        text: 'The “daily” desolation was paganism, the “abomination of desolation” is the papacy.',
      },
      {
        ref: 'DAR 255.2',
        names: 'papacy',
        text: 'or setting up of the abomination of desolation, or the papacy, it must denote, not merely the nominal change of the religion of the',
      },
      {
        ref: 'DAR 255.3',
        names: 'Romanism',
        text: 'subsequently to that event, the efforts to convert idolaters to Romanism were crowned with great success.',
      },
      {
        ref: 'DAR 256.1',
        names: 'papacy',
        text: 'time when these successes were fully accomplished, namely, 508, the papacy was triumphant so far as paganism was concerned; for though the latter doubtless',
      },
      {
        ref: 'DAR 256.3',
        names: 'papal',
        text: 'He found his way to the papal chair, says Hu Pin, by striving with his competitor even unto blood.',
      },
      {
        ref: 'DAR 256.4',
        names: 'papal',
        text: 'A strong papal party now existed in all parts of the empire.',
      },
      {
        ref: 'DAR 257.1',
        names: 'Catholics',
        text: 'The Catholics, before his face, rehearsed the genuine Trisagion; they exulted in the offer which he proclaimed by the voice of a herald of',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 257.2',
        names: 'Catholic',
        text: 'Catholicism had so far relatively increased in strength, that the Catholic Church for the first time waged a successful war against both the civil',
      },
      {
        ref: 'DAR 258.4',
        names: 'pontiff',
        text: '“The pontiff for the period on which we stand, is a recently converted pagan.',
      },
      {
        ref: 'DAR 259.1',
        names: 'papacy',
        text: 'This was preparatory to the setting up, or establishment, of the papacy, which was a separate and subsequent event.',
      },
      {
        ref: 'DAR 259.2',
        names: 'papacy',
        text: 'inquire, When was the abomination that maketh desolate, or the papacy, placed, or set up?',
      },
      {
        ref: 'DAR 259.3',
        names: 'bishop of Rome',
        text: 'and difficulty, he wished to secure the influence of the bishop of Rome, who had then attained a position in which his opinion had',
      },
      {
        ref: 'DAR 260.1',
        names: 'archbishop of our city of Rome',
        text: '“Justinian, pious, fortunate, renowned, triumphant, emperor, consul, etc., to John, the most holy archbishop of our city of Rome, and patriarch.',
        shares: ['rome'],
        cites: 'Justin',
      },
      {
        ref: 'DAR 260.4',
        names: 'pope',
        text: 'all affairs touching the church shall be referred to the pope, ‘head of all bishops, and the true and effective corrector of heretics.’”',
        cites: 'Croly',
      },
      {
        ref: 'DAR 260.5',
        names: 'pope',
        text: 'The pope, in his answer, returned the same month of the following year, 534, observes that among the virtues of Justinian, “one shines as',
        cites: 'Justin',
      },
      {
        ref: 'DAR 260.6',
        names: 'pope',
        text: 'chapter 2, states: “We therefore decree that the most holy pope of the elder Rome is the first of all the priesthood, 261 and',
      },
      {
        ref: 'DAR 261.1',
        names: 'bishop of Rome',
        text: 'Phocas, in 606, suppressed the claim of the bishop of Constantinople, and vindicated that of the bishop of Rome.',
      },
      {
        ref: 'DAR 261.2',
        names: 'pope',
        text: 'and strongly opposed to the religion of Justinian and the pope.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 262.1',
        names: 'Pope',
        text: 'Several senators, and Pope Sylverius, on proof or suspicion of treason, were sent into exile.',
      },
      {
        ref: 'DAR 262.3',
        names: 'pope',
        text: 'Nothing now stood in the way of the pope to prevent his exercising the power conferred upon him by Justinian five years before.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 262.5',
        names: 'popes',
        text: 'the holy Scriptures, and think more of the decrees of popes and the decisions of councils than they do of the word of God',
      },
      {
        ref: 'DAR 263.1',
        names: 'papal',
        text: 'religion alive in the earth during the dark ages of papal tyranny, and performed marvelous acts of self-sacrifice and religious heroism in behalf of',
      },
      {
        ref: 'DAR 263.3',
        names: 'papal',
        text: 'The long period of papal persecution against those who were struggling to maintain the truth and instruct their fellow men in ways of righteousness, is here brought to view.',
      },
      {
        ref: 'DAR 263.5',
        names: 'papal',
        text: 'In Revelation 12, where this same papal persecution is brought to view, we read that the earth helped the woman by opening her mouth',
      },
      {
        ref: 'DAR 264.2',
        names: 'papal',
        text: 'The religious state of that kingdom was fluctuating, it being sometimes under Protestant, and sometimes papal jurisdiction, according to the religion of the ruling house.',
      },
      {
        ref: 'DAR 264.4',
        names: 'papal',
        text: 'The king here introduced cannot denote the same power which was last noticed, namely, the papal power; for the specifications will not hold good if applied to that power.',
      },
      {
        ref: 'DAR 264.5',
        names: 'papacy',
        text: 'This has never been true of the papacy.',
      },
      {
        ref: 'DAR 275.1',
        names: 'papacy',
        text: 'The downfall of the papacy, which marked the termination of the 1260 years, and, according to verse 35, showed the commencement of the time',
      },
      {
        ref: 'DAR 276.3',
        names: 'papacy',
        text: 'as the attempt which some make to bring in the papacy here is so evidently wide of the mark that its consideration need not',
      },
      {
        ref: 'DAR 284.1',
        names: 'pope',
        text: 'and Italy was busy with the matter of stripping the pope of his temporal power, and making Rome the capital of the nation.',
        shares: ['rome-1870'],
      },
      {
        ref: 'DAR 296.3',
        names: 'papal',
        text: 'in the oppression and slaughter of the church by the papal power, is already past; while the time of trouble of Daniel 12:1, is',
      },
      {
        ref: 'DAR 308.8',
        names: 'Dark Ages',
        text: 'Not to the Dark Ages, which furnished only a travesty of Christianity; not to pagans, who in their ignorance know not God, nor to',
      },
      {
        ref: 'DAR 310.2',
        names: '1260 years',
        text: 'the period of a time, times, and a half, or 1260 years, and then an indefinite period for the continuance of the scattering of',
      },
      {
        ref: 'DAR 310.3',
        names: 'papal',
        text: 'The 1260 years mark the period of papal supremacy.',
      },
      {
        ref: 'DAR 313.2',
        names: 'papal',
        text: 'the setting up of the abomination of desolation, or the papal power, in 538, and consequently extends to 1828 But while we find nothing',
      },
      {
        ref: 'DAR 354.5',
        names: 'papacy',
        text: 'to Christianity, A. D. 323, to the establishment of the papacy, A. D. 538.',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 355.1',
        names: 'papacy',
        text: 'very foundation of that most stupendous system of wickedness, the papacy.',
      },
      {
        ref: 'DAR 355.3',
        names: 'popes',
        text: 'of men who opposed the power of the bishops, or popes, in that day, being a combination of two words, anti, opposed, and papas',
      },
      {
        ref: 'DAR 356.2',
        names: 'papacy',
        text: 'Out of this spirit was finally produced the union of the civil and ecclesiastical powers, which culminated in the formation of the papacy.',
      },
      {
        ref: 'DAR 358.5',
        names: 'papacy',
        text: 'been correctly located, terminating with the setting up of the papacy, 359 A. D. 538, the most natural division to be assigned to the',
      },
      {
        ref: 'DAR 359.1',
        names: 'papal',
        text: 'This would well describe the state of the church of Jesus Christ during the long period of papal triumph and persecution.',
      },
      {
        ref: 'DAR 359.3',
        names: 'papal',
        text: 'A more striking figure could not have been used to denote the papal abominations.',
      },
      {
        ref: 'DAR 360.1',
        names: 'Romish Church',
        text: 'the threatenings in other parts of this book against the Romish Church under the symbol of a corrupt woman, the mother of harlots and',
      },
      {
        ref: 'DAR 360.3',
        names: 'papal',
        text: 'I Will Lay upon You None Other Burden. — A respite promised the church, if we rightly apprehend, from the burden so long her portion, — the weight of papal oppression.',
      },
      {
        ref: 'DAR 405.2',
        names: 'papacy',
        text: 'between the reign of Constantine and the establishment of the papacy in A. D. 538 may be justly noted as the time when the',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 407.2',
        names: 'papacy',
        text: 'the false system which resulted in the establishment of the papacy, rapidly rounded out to its full outlines, and ripened into all its deplorable',
      },
      {
        ref: 'DAR 407.3',
        names: 'bishop of Rome',
        text: 'Justinian, when he gave the same judicial power to the bishop of Rome.” — Miller’s Lectures, p. 181.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 407.5',
        names: 'anti-Christian abominations',
        text: 'finally terminated in the falling away, and the setting up of the anti-Christian abominations.',
      },
      {
        ref: 'DAR 408.2',
        names: 'papacy',
        text: 'It must refer to the time in which the papacy bore its unrebuked, unrestrained, and persecuting rule, commencing about A. D. 538, and extending',
      },
      {
        ref: 'DAR 408.3',
        names: 'papacy',
        text: '“And power was given unto them” — him, says the margin; that is, the power personified by Death on the pale horse; namely, the papacy.',
      },
      {
        ref: 'DAR 409.3',
        names: 'papal',
        text: 'Following the period of the papal persecution, the time covered by this seal would commence when the Reformation began to undermine the antichristian papal',
      },
      {
        ref: 'DAR 412.1',
        names: 'papal',
        text: 'They were represented to John as having been slain upon the altar of papal sacrifice, on this earth, and lying dead beneath it.',
      },
      {
        ref: 'DAR 412.2',
        names: 'Church of Rome',
        text: 'Thus the Church of Rome, which then molded the sentiment of the principal nations 413 of the earth, spared no pains to make her victims an abhorring unto all flesh.',
      },
      {
        ref: 'DAR 413.1',
        names: 'papal',
        text: 'of the martyrs coming up, until the corruptions of the papal abominations were fully exposed, and that huge system of iniquity stood forth before',
      },
      {
        ref: 'DAR 413.2',
        names: 'Romanism',
        text: 'The Little Season. — The cruel work of Romanism did not altogether cease, even after the work of the Reformation had become wide-spread and well established.',
      },
      {
        ref: 'DAR 425.2',
        names: 'papal',
        text: 'this side of the long and bloody persecution of the papal power.',
      },
      {
        ref: 'DAR 428.3',
        names: 'papal',
        text: 'The days are the days of papal supremacy, the 1260 years, from 538 to 1798; the tribulation is the oppression of Christians by the',
        dated: {
          words: '538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 429.1',
        names: 'papal',
        text: 'Between this point and the end of the papal period in 1798, the sun was to be darkened as a sign of the end.',
      },
      {
        ref: 'DAR 431.1',
        names: 'papal',
        text: 'designated as “those days,” that is, the 1260 years of papal oppression upon the church; but the end of the series lies far outside',
      },
      {
        ref: 'DAR 442.2',
        names: 'papacy',
        text: 'all Christendom, through the combined influences of paganism and the papacy, have been beguiled into the keeping of the first day.',
      },
      {
        ref: 'DAR 457.2',
        names: 'Catholic',
        text: 'was impatient to exalt the saints and martyrs of the Catholic Church on the altars of Diana and Hercules.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'DAR 475.1',
        names: 'Roman Catholic Church',
        text: 'These were doubtless a class of monks, or some other division of the Roman Catholic Church.',
      },
      {
        ref: 'DAR 476.2',
        names: 'pope',
        text: 'attacks, grievously to afflict an idolatrous church, of which the pope was the head.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 487.3',
        names: 'Roman Catholic Church',
        text: 'fulfillment in the saint worship and image worship of the Roman Catholic Church; while of murders, sorceries (pretended miracles through the agency of departed',
      },
      {
        ref: 'DAR 489.1',
        names: 'papal',
        text: 'In Daniel 11, from verse 30, the papal power is brought to view.',
      },
      {
        ref: 'DAR 490.1',
        names: 'papacy',
        text: 'our view the man of sin, the little horn, the papacy, and covers with a caution the whole period of his supremacy, which, as',
      },
      {
        ref: 'DAR 498.2',
        names: 'papal',
        text: 'holy city forty and two months during the period of papal supremacy.',
      },
      {
        ref: 'DAR 499.2',
        names: 'papal',
        text: 'These days are the same as the forty-two months of the preceding verse, and refer to the period of papal triumph.',
      },
      {
        ref: 'DAR 500.6',
        names: 'papal',
        text: 'D. 538 as the time of the commencement of the papal supremacy, the forty-two months, being 1260 prophetic days, or years, would bring us',
        dated: {
          words: '1260',
          year: {
            year: 1260,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 504.2',
        names: 'papal',
        text: '(See chapter 17:18: “And the woman which thou sawest is that great city which reigneth over the kings [kingdoms] of the earth.”) That city is the papal Roman power.',
      },
      {
        ref: 'DAR 512.2',
        names: 'papacy',
        text: 'the church fled into the wilderness at the time the papacy was established, in 538, where it was nourished by the 513 word of',
      },
      {
        ref: 'DAR 513.2',
        names: 'papal',
        text: 'of the 1260 years, which marked the end of the papal supremacy in 1798.',
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 517.1',
        names: 'dark ages',
        text: 'That church which during all the dark ages trumpeted her lordly commands into the ears of listening Christendom, and flaunted her ostentatious banners before',
      },
      {
        ref: 'DAR 517.2',
        names: 'man of sin',
        text: 'was obliged to provide for her own safety when the man of sin was installed in power, together with the assistance God provided her',
      },
      {
        ref: 'DAR 517.3',
        names: 'woman is nourished in the wilderness',
        text: 'The mention of the period during which the woman is nourished in the wilderness as “a time and times and half a time,” 518',
      },
      {
        ref: 'DAR 518.1',
        names: 'papacy',
        text: 'By its false doctrines the papacy had so corrupted all nations as to have control absolutely, for long centuries, of the civil power.',
      },
      {
        ref: 'DAR 518.2',
        names: 'papacy',
        text: 'and his colaborers to expose the true character of the papacy, and break the power with which superstition had enslaved the minds of the',
      },
      {
        ref: 'DAR 519.3',
        names: 'papal',
        text: 'These are, (1) pagan Rome; (2) papal Rome; (3) the two-horned beast, our own government under the control of apostate Protestantism, which is the',
      },
      {
        ref: 'DAR 521.1',
        names: 'papal',
        text: 'whole brought to view in its two phases, pagan and papal; hence these two symbols have each the seven heads and ten horns.',
      },
      {
        ref: 'DAR 521.2',
        names: 'leopard beast',
        text: 'The seven-headed and ten-horned beast, or, more briefly, the leopard beast, here introduced, symbolizes a power which exercises ecclesiastical as well as civil authority.',
      },
      {
        ref: 'DAR 521.3',
        names: 'leopard beast',
        text: 'The symbols of earthly governments embraced in the prophecy are, the dragon of chapter 12, and the leopard beast and two-horned beast of chapter 13.',
      },
      {
        ref: 'DAR 521.4',
        names: 'long period of 1260 years',
        text: 'From this power, for the long period of 1260 years, the church suffers war and persecution.',
      },
      {
        ref: 'DAR 522.1',
        names: 'leopard beast',
        text: 'But the powers introduced in this prophecy, — the dragon, the leopard beast, and the two-horned beast, — are all persecuting powers.',
      },
      {
        ref: 'DAR 523.1',
        names: 'leopard beast',
        text: 'We now come to the leopard beast of chapter 13.',
      },
      {
        ref: 'DAR 523.2',
        names: 'papal',
        text: 'We all know that it was by papal Rome.',
      },
      {
        ref: 'DAR 523.3',
        names: 'papacy',
        text: 'the leopard beast and two-horned beast together to constitute the papacy, and hence it is to these that the dragon gives his power, seat',
      },
      {
        ref: 'DAR 524.1',
        names: 'papacy',
        text: 'acknowledged on all hands to be a symbol of the papacy.',
      },
      {
        ref: 'DAR 524.2',
        names: 'little horn',
        text: 'The little horn was a blasphemous power.',
      },
      {
        ref: 'DAR 524.3',
        names: 'little horn',
        text: 'The little horn made war with the saints, and prevailed against them.',
      },
      {
        ref: 'DAR 524.4',
        names: 'little horn',
        text: 'The little horn had a mouth speaking great things.',
      },
      {
        ref: 'DAR 524.6',
        names: 'little horn',
        text: 'The little horn arose on the cessation of the pagan form of the Roman empire.',
      },
      {
        ref: 'DAR 524.7',
        names: 'little horn',
        text: 'Power was given to the little horn to continue for a time, times, and the dividing of time, or 1260 years.',
      },
      {
        ref: 'DAR 524.8',
        names: 'papacy',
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
        ref: 'DAR 525.2',
        names: 'papacy',
        text: 'admitted on all hands that the little horn represents the papacy; and he who claims that this leopard beast does not represent the same',
      },
      {
        ref: 'DAR 525.3',
        names: 'pope',
        text: 'But the deadly wound was healed when the papacy was re-established, though with a diminution of its former power, by the election of a new pope, March 14, 1800.',
        dated: {
          words: '1800',
          year: {
            year: 1800,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 526.1',
        names: 'popes',
        text: '(See mention under Daniel 7:25 of the presumptuous titles assumed by the popes.)',
      },
      {
        ref: 'DAR 527.1',
        names: '1260 years',
        text: 'the events of 1798, when that power that had for 1260 years led the saints of God into captivity, was led into captivity itself',
      },
      {
        ref: 'DAR 527.3',
        names: 'papal',
        text: 'The dragon, pagan Rome, and the leopard beast, papal Rome, present before us great organizations standing as the representatives of two great systems of false religion.',
      },
      {
        ref: 'DAR 527.4',
        names: 'Catholicism',
        text: 'Catholicism, which may perhaps be considered as embracing the religion of the Greek Church, so nearly identical with it, belongs to nations which compose a great portion of Christendom.',
      },
      {
        ref: 'DAR 529.8',
        names: 'papacy',
        text: 'the leopard beast, as we have conclusively proved, signifies the papacy, and the going 530 into captivity met its fulfillment in the temporary overthrow',
      },
      {
        ref: 'DAR 531.2',
        names: 'first beast',
        text: '“He has not yet come, though he cannot be far off; for he is to appear at the end of the forty-two months of the first beast.”',
      },
      {
        ref: 'DAR 531.5',
        names: 'papal',
        text: 'is a symbol in addition to, and different from, the papal beast which the prophet had just had under consideration; that is, it 532',
      },
      {
        ref: 'DAR 532.1',
        names: 'blasphemous leopard',
        text: 'In Revelation 13, we have a blasphemous leopard beast, and a beast with two horns like a lamb.',
      },
      {
        ref: 'DAR 532.2',
        names: 'papacy',
        text: 'appears in the second phase of this beast, represents the papacy, and covers its history down to the time when it was temporarily overthrown',
      },
      {
        ref: 'DAR 533.1',
        names: 'papacy',
        text: 'The leopard beast of chapter 13 can be shown to be identical with the eleventh horn of the fourth beast of Daniel 7, and hence to symbolize the papacy.',
      },
      {
        ref: 'DAR 534.2',
        names: 'leopard beast',
        text: 'If the sea, from which the leopard beast arose (Revelation 13:1), denotes peoples, nations, and multitudes (Revelation 17:15), the earth would suggest, by contrast',
      },
      {
        ref: 'DAR 534.4',
        names: 'leopard beast',
        text: 'The four beasts of Daniel 7 and the leopard beast of Revelation 13 all arose out of the sea.',
      },
      {
        ref: 'DAR 537.2',
        names: 'pope',
        text: 'had not seen for ages; viz., a church without a pope, and a state without a king.”',
      },
      {
        ref: 'DAR 539.2',
        names: 'Catholic',
        text: 'A Protestant Nation. — The two-horned beast also symbolizes a government which is Protestant in religion, or which, at least, is a non-Catholic power.',
      },
      {
        ref: 'DAR 540.11',
        names: 'The leopard beast',
        text: 'The leopard beast, which follows, was likewise a persecuting power, grinding out for 1260 years the lives of millions of the followers of Christ.',
      },
      {
        ref: 'DAR 541.2',
        names: 'Romanism',
        text: 'Votes rule here, and Romanism controls an immense suffrage, which it carefully manipulates to its own ends.',
      },
      {
        ref: 'DAR 542.1',
        names: 'Rome',
        text: 'There is nothing imaginary in the statement that the creed-power is now beginning to prohibit the Bible as really as Rome did, though in a subtler way.”',
      },
      {
        ref: 'DAR 546.3',
        names: 'pope',
        text: 'which was made effective in A. D. 538, constituting the pope the head of the church and the corrector of heretics.',
        dated: {
          words: 'A. D. 538',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 546.4',
        names: 'papal',
        text: 'It may be objected that whereas the papal church was comparatively a unit, and hence could act in harmony in all its departments in',
      },
      {
        ref: 'DAR 547.1',
        names: 'papal',
        text: 'Just what the prophecy represents, — an image to the papal beast, endowed with life by the two-horned beast, to speak and act with',
      },
      {
        ref: 'DAR 547.4',
        names: 'Rome',
        text: 'Was not this the way things went with Rome?',
      },
      {
        ref: 'DAR 547.7',
        names: 'Catholic',
        text: 'The Church Advocate, in March, 1870, speaking of the formation of an “Independent American Catholic Church,” a movement now agitated in this country, said: —',
      },
      {
        ref: 'DAR 548.3',
        names: 'Catholic',
        text: 'up in this country, who shall found a great American Catholic Church, instead of a great Roman Catholic Church; and who shall teach men',
      },
      {
        ref: 'DAR 548.6',
        names: 'papal',
        text: 'The papal beast.',
      },
      {
        ref: 'DAR 549.3',
        names: 'papal',
        text: 'The mark is the mark of the papal beast.',
      },
      {
        ref: 'DAR 550.5',
        names: 'papacy',
        text: 'So the mark of the beast, or of the papacy, must be some act or profession by which the authority of that power is acknowledged.',
      },
      {
        ref: 'DAR 551.1',
        names: 'papal',
        text: 'It would naturally be looked for in some of the special characteristics of the papal power.',
      },
      {
        ref: 'DAR 552.1',
        names: 'pope',
        text: '2; and he describes it, in the person of the pope, as “the man of sin,” and as “sitting as God in the temple',
      },
      {
        ref: 'DAR 553.1',
        names: 'papacy',
        text: 'Such a work as this, then, the papacy must accomplish according to the prophecy; and the prophecy cannot fail.',
      },
      {
        ref: 'DAR 554.1',
        names: 'Roman Catholic',
        text: 'the reader will compare the ten commandments as found in Roman Catholic catechisms with those commandments as found in the Bible, he will see',
      },
      {
        ref: 'DAR 554.2',
        names: 'Catholic',
        text: '555 A few quotations from standard Catholic works will make this matter plain.',
      },
      {
        ref: 'DAR 556.3',
        names: 'Catholic',
        text: 'We have for it the authority of the Catholic Church, and apostolic tradition.',
      },
      {
        ref: 'DAR 556.14',
        names: 'Catholic',
        text: 'W. Lockhart, late B. A. of Oxford, in the Toronto (Catholic) Mirror, offered the following “challenge” 557 to all the Protestants of Ireland, —',
      },
      {
        ref: 'DAR 557.2',
        names: 'papal',
        text: 'This is what the papal power claims to have done respecting the fourth commandment.',
      },
      {
        ref: 'DAR 557.3',
        names: 'man of sin',
        text: 'be made by the little horn of Daniel 7, the man of sin of 2 Thessalonians 2; and the only change that has been',
      },
      {
        ref: 'DAR 558.1',
        names: 'pope',
        text: 'The pope will not thank him; for if it is proved that Christ wrought this change, then the pope is robbed of his badge of authority and power.',
      },
      {
        ref: 'DAR 558.2',
        names: 'popery',
        text: '“All of them retain in their bosom, — in their ecclesiastical organizations, worship, doctrines, and observances, — various relics of popery.',
      },
      {
        ref: 'DAR 558.3',
        names: 'papacy',
        text: 'This the papacy has torn from its place, and erected in its stead, on its own authority, another institution, designed to serve another purpose.',
      },
      {
        ref: 'DAR 560.1',
        names: 'papacy',
        text: 'have seen intention was essential to the change which the papacy has made in the law of God, to constitute it the mark of',
      },
      {
        ref: 'DAR 561.1',
        names: 'papacy',
        text: 'Do they keep it as an institution of the papacy? — No. Have they decided between this and the Sabbath of our Lord, understanding',
      },
      {
        ref: 'DAR 561.2',
        names: 'papal',
        text: 'The church which is to be prepared for the second coming of Christ must be entirely free from papal errors and corruptions.',
      },
      {
        ref: 'DAR 562.1',
        names: 'Catholicism',
        text: 'some degree of coalition also between these bodies and Roman Catholicism, together with the promulgation and enforcement of a general Sunday-Sabbath law, would fulfill',
      },
      {
        ref: 'DAR 562.2',
        names: 'papal',
        text: 'movement respecting church and state, and the enforcement of the papal Sabbath as a mark of the beast.',
      },
      {
        ref: 'DAR 564.5',
        names: 'Roman Catholic Church',
        text: '“Through the immense largesses it receives from corrupt politicians, the Roman Catholic Church is, practically, the established church of the city of New York.',
      },
      {
        ref: 'DAR 564.6',
        names: 'Roman Catholic',
        text: 'that the Protestant Church shall become really established, as the Roman Catholic now is practically.',
      },
      {
        ref: 'DAR 565.6',
        names: 'Catholic',
        text: '“Church and state has several times crept into American politics, as in the contentions over the Bible in the public schools, the anti-Catholic party of 1844, etc.',
      },
      {
        ref: 'DAR 571.4',
        names: 'papacy',
        text: 'And what would this be but the papacy over again, well called in the prophecy “an image” of that beast?',
      },
      {
        ref: 'DAR 572.1',
        names: 'papacy',
        text: 'It may well be questioned whether any more arrogant and pompous words were uttered previous to the setting up of the papacy itself.',
      },
      {
        ref: 'DAR 580.1',
        names: 'pope',
        text: 'the number of the beast, is the title which the pope applies to himself, and allows others to apply to him.',
      },
      {
        ref: 'DAR 580.3',
        names: 'Romish Church',
        text: 'A person, lately, was witnessing a ceremony of the Romish Church As the pope passed him in the procession, splendidly dressed in his pontifical',
      },
      {
        ref: 'DAR 580.4',
        names: 'pope',
        text: 'The foregoing extract doubtless refers to a particular pope on a particular 581 occasion.',
      },
      {
        ref: 'DAR 590.2',
        names: 'papal',
        text: 'This message warns against the worship of the beast, which refers, beyond question, to the papal beast.',
      },
      {
        ref: 'DAR 601.2',
        names: 'papal',
        text: 'are (1) the apostate religious world in general, (2) the papal church in particular, and (3) the city of Rome.',
      },
      {
        ref: 'DAR 601.3',
        names: 'Romish Church',
        text: 'Babylon is not confined to the Romish Church.',
      },
      {
        ref: 'DAR 604.1',
        names: 'Romish Church',
        text: 'and the maintenance of very many errors of the old Romish Church, identify, with sad and faithful accuracy, 605 the great body of the',
      },
      {
        ref: 'DAR 605.1',
        names: 'Rome',
        text: 'Rome, having the power, destroyed vast multitudes of those whom she adjudged heretics.',
      },
      {
        ref: 'DAR 605.2',
        names: 'Romish',
        text: 'how many in the Protestant church, in imitation of the Romish, adopt the title of “Reverend,” which in our version of the Scriptures is',
      },
      {
        ref: 'DAR 607.3',
        names: 'papacy',
        text: 'Those who make Babylon apply exclusively to the papacy, claim that the fall of Babylon is the loss of civil power by the 608 papal church.',
      },
      {
        ref: 'DAR 608.1',
        names: 'pope',
        text: 'But this by no means caused the loss of the pope’s temporal power; on the contrary, it was the very means by which he so long maintained his supremacy.',
        shares: ['rome-1870'],
      },
      {
        ref: 'DAR 608.2',
        names: 'Rome',
        text: 'birds; but such is not at all the result to Rome of the loss of civil power.',
      },
      {
        ref: 'DAR 608.3',
        names: 'papacy',
        text: 'fall; but the loss of the temporal power of the papacy constitutes no additional reason why the people of God should leave that church.',
      },
      {
        ref: 'DAR 609.1',
        names: 'pope',
        text: 'Fathered by heathenism as “the wild solar holiday of all pagan times,” Sunday was led to the font by the pope, and christened as an institution of the gospel church.',
      },
      {
        ref: 'DAR 610.3',
        names: 'papal',
        text: 'These churches, which commenced the great work of reformation from papal corruption, had done some noble work.',
      },
      {
        ref: 'DAR 611.1',
        names: 'papal',
        text: 'The question may then be asked why this announcement was not made sooner, if so large a portion of Babylon, the pagan and papal divisions, had been so long fallen.',
      },
      {
        ref: 'DAR 620.1',
        names: 'papal',
        text: 'They were still clinging to many papal errors and superstitions.',
      },
      {
        ref: 'DAR 622.2',
        names: 'papal',
        text: 'the Sabbath of Jehovah, must be the work of the papal beast, that power which was to oppose God, and try to exalt himself',
      },
      {
        ref: 'DAR 624.2',
        names: 'Roman Catholic',
        text: 'The “beast” is the Roman Catholic power.',
      },
      {
        ref: 'DAR 626.5',
        names: 'anti-Christian power',
        text: 'It is the more solicitous to do this, because this anti-Christian power has worked so cunningly that the majority are deceived into making unconscious concessions to its authority.',
      },
      {
        ref: 'DAR 646.1',
        names: 'papacy',
        text: 'It is poured upon the seat of the beast, the papacy.',
      },
      {
        ref: 'DAR 650.2',
        names: 'Catholicism',
        text: 'the dragon, the beast, and the false prophet, or Paganism, Catholicism, and Protestantism.',
      },
      {
        ref: 'DAR 653.4',
        names: 'Catholicism',
        text: 'and apostate religion of the world (the great city), Paganism, Catholicism, and relapsed Protestantism, seem to be set apart each to receive its appropriate',
      },
      {
        ref: 'DAR 657.2',
        names: 'Roman Catholic Church',
        text: 'That this apostate woman, as presented in this chapter, is a symbol of the Roman Catholic Church, is generally believed by Protestants.',
      },
      {
        ref: 'DAR 658.1',
        names: 'popes',
        text: 'and scarlet are the chief colors in the robes of popes and cardinals; and among the myriads of precious stones which adorn her service',
      },
      {
        ref: 'DAR 659.2',
        names: 'popery',
        text: 'Time passed on, and it degenerated into popery, and again assumed its bloodthirsty and oppressive character, and then it constituted the beast that “yet',
      },
      {
        ref: 'DAR 659.3',
        names: 'papal',
        text: '(3) decemvirate; (4) dictatorial; (5) triumvirate; (6) imperial; and (7) papal.',
      },
      {
        ref: 'DAR 661.1',
        names: 'papacy',
        text: 'on verse 12: “The prediction defines the epoch of the papacy by the formation of the ten kingdoms of the Western empire.',
      },
      {
        ref: 'DAR 661.2',
        names: 'papacy',
        text: 'This language must refer to the past, when the kingdoms of Europe were unanimous in giving their support to the papacy, and upholding it in all its pretensions.',
      },
      {
        ref: 'DAR 662.1',
        names: 'Catholic',
        text: 'This chapter has, naturally, more especial reference to the old mother, or Catholic Babylon.',
      },
      {
        ref: 'DAR 663.2',
        names: 'Roman Catholic Church',
        text: 'Babylon is a term which embraces not only the Roman Catholic Church, but religious bodies which have sprung from her, bringing many of her errors and traditions along with them.',
      },
      {
        ref: 'DAR 664.1',
        names: 'papal',
        text: 'branch of Babylon besides, or outside of, the pagan or papal divisions; for from the beginning of their history, paganism has been a false',
      },
      {
        ref: 'DAR 664.2',
        names: 'popery',
        text: 'The Tennessee Baptist says: “This woman [popery] is called the mother of harlots and abominations.',
      },
      {
        ref: 'DAR 664.3',
        names: 'Church of Rome',
        text: 'legitimate daughters of that mother of harlots, the Church of Rome.”',
      },
      {
        ref: 'DAR 665.1',
        names: 'popery',
        text: 'Again he says: “A reformation of popery was attempted in Europe full three centuries ago.',
      },
      {
        ref: 'DAR 665.6',
        names: 'popes',
        text: 'Says the Golden Rule: “The Protestants are out-doing the popes in splendid, extravagant folly in church-building.',
      },
      {
        ref: 'DAR 686.1',
        names: 'papacy',
        text: 'The papacy has long been in the field, and has come to the closing scenes in its career.',
      },
      {
        ref: 'DAR 697.1',
        names: 'man of sin',
        text: 'his mouth and brightness of his coming by which the man of sin is to be consumed; it is the fire in which great',
      },
      {
        ref: 'DAR 730.5',
        names: 'Rome',
        text: 'The despotic and arrogant pretensions of Rome have reached in our days their highest pitch, and we are consequently more than ever called upon',
      },
      {
        ref: 'DAR 738.4',
        names: 'pope',
        text: 'Having openly preached against the corruptions of the Roman Church, he was displaced, the pope issuing several bulls against him for heresy.',
      },
      {
        ref: 'DAR 738.5',
        names: 'Romish Church',
        text: 'Obtaining some of the writings of Wycliffe, he saw the errors and corruption of the Romish Church, which he freely exposed, though persecuted by several popes.',
      },
      {
        ref: 'DAR 739.1',
        names: 'Romanists',
        text: 'Embracing the doctrines of the Reformation, he excited so much enmity among Romanists by his zeal and ability in expounding them, that he was compelled to seek refuge in Germany.',
      },
      {
        ref: 'DAR 739.2',
        names: 'papal',
        text: 'accession of Mary; and being accused of heresy by the papal party, was burned at Oxford, 1556.',
        dated: {
          words: '1556',
          year: {
            year: 1556,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 739.3',
        names: 'Catholic faith',
        text: 'At the beginning of the Reformation, he was a zealous papist; but after conversing with the martyr Bilney, he renounced the Catholic faith, and labored earnestly in preaching the gospel.',
      },
      {
        ref: 'DAR 740.1',
        names: 'Catholic',
        text: 'But after the accession of that rigid Catholic, Mary, he was arrested on the charge of heresy, and confined in the Tower a year',
      },
      {
        ref: 'DAR 740.4',
        names: 'Catholic',
        text: 'doctrines taught in King Edward’s days, and to resist all Catholic forms and dogmas.',
      },
      {
        ref: 'DAR 741.3',
        names: 'Romish Church',
        text: 'Here he came in possession of a Bible, and was struck with the difference between the teachings of the gospel and the practices of the Romish Church.',
      },
      {
        ref: 'DAR 742.1',
        names: 'Romish Church',
        text: 'theological researches led him to see the corruptions of the Romish Church, and he commenced declaiming against them, especially against papal indulgences, until he',
      },
      {
        ref: 'DAR 742.2',
        names: 'Romish Church',
        text: 'He was educated at Paris for the ministry; but becoming dissatisfied with the tenets of the Romish Church, he turned his attention to the law.',
      },
      {
        ref: 'DAR 742.3',
        names: 'popery',
        text: 'He received a priest’s orders, but renounced popery after reading the writings of St. Augustine and Jerome.',
        cites: 'Jerome',
      },
      {
        ref: 'SDP 26.2',
        names: 'papal',
        text: 'The papal authorities could not, by the most careful inquiries, find out who had introduced the so-called heresy; and yet the work had been',
      },
      {
        ref: 'SDP 35.5',
        names: 'apostate Christianity',
        text: 'When apostate Christianity united with the state, each remained in a',
      },
      {
        ref: 'SDP 41.1',
        names: 'papal',
        text: 'We sometimes call it papal; it is likewise Babylonian.',
      },
      {
        ref: 'SDP 94.2',
        names: 'Catholic faith',
        text: 'was their adherence to Arianism in opposition to the orthodox Catholic faith.',
      },
      {
        ref: 'SDP 95.1',
        names: 'little horn',
        text: 'The little horn which was in power on the plucking up of the three, was diverse from all the others.',
      },
      {
        ref: 'SDP 95.2',
        names: 'papacy',
        text: 'This power was the little horn known as the papacy.',
      },
      {
        ref: 'SDP 95.3',
        names: 'little horn',
        text: 'Then arose the little horn, and it “made war with the saints and prevailed against them.”',
      },
      {
        ref: 'SDP 96.1',
        names: 'little horn',
        text: 'vessels in the temple, and upon God’s people, but the little horn laid hands upon the very law of God, attempting to change the',
      },
      {
        ref: 'SDP 97.1',
        names: 'little horn',
        text: 'make way for the establishment of this one power, the little horn.',
      },
      {
        ref: 'SDP 97.2',
        names: 'little horn',
        text: 'and powers, but after listening to the voice of the little horn, which spake great words against the Most High, his attention was called',
      },
      {
        ref: 'SDP 102.1',
        names: 'little horn',
        text: 'The life of the fourth beast, especially of the little horn, is prolonged beyond the time of the investigative judgment.',
      },
      {
        ref: 'SDP 112.2',
        names: 'papacy',
        text: 'To John this transfer from paganism to the papacy is represented as a transfer of power from the dragon to the beast.',
      },
      {
        ref: 'SDP 113.2',
        names: 'papacy',
        text: 'daily sacrifice [pagan Rome] and the transgression of desolation [the papacy] to give both the sanctuary and the host to be trodden underfoot?”',
      },
      {
        ref: 'SDP 208.2',
        names: 'papal',
        text: 'Although religion was subservient to the state, yet the form of religion in Rome played an important part in its history, especially in the second or papal phase.',
      },
      {
        ref: 'SDP 208.3',
        names: 'pope',
        text: 'The highest religious officer during the life of paganism was the Pontifex Maximus, the pope of paganism, and he was a civil officer.',
      },
      {
        ref: 'SDP 209.2',
        names: 'papacy',
        text: 'It was, however, the education which prevailed in Greece, and which was copied by Rome, that trained a class of citizens for warfare, from tyranny, and for the papacy.',
      },
      {
        ref: 'SDP 209.5',
        names: 'papacy',
        text: 'when principles are referred to, such as republicanism, Protestantism, monarchy, papacy, liberty, or oppression, each has an application in man dealing with man, in',
      },
      {
        ref: 'SDP 221.2',
        names: 'man of sin',
        text: 'come, except there come a falling away first, and that man of sin be revealed, the son of perdition; who opposeth and exalteth himself',
      },
      {
        ref: 'SDP 221.3',
        names: 'mystery of iniquity',
        text: 'none can fathom, it was met by another mystery, a mystery of iniquity whose machinations are too strong for the human mind to understand.',
      },
      {
        ref: 'SDP 222.1',
        names: 'mystery of iniquity',
        text: 'earthly kingdoms, but from this time on history handles this “mystery of iniquity” which worked through the various governments.',
      },
      {
        ref: 'SDP 225.3',
        names: 'mystery of iniquity',
        text: 'The mystery of iniquity was hard at work.',
      },
      {
        ref: 'SDP 227.1',
        names: 'antichrist',
        text: 'In the wake of this reign follow the years of darkness for all Europe, when the antichrist reigned supreme.',
      },
      {
        ref: 'SDP 228.1',
        names: 'mystery of iniquity',
        text: 'Paganism as paganism was laid low, and the “mystery of iniquity” was enthroned.',
      },
      {
        ref: 'SDP 228.2',
        names: 'Dark Ages',
        text: 'The acts of Constantine started a series of movements which developed rapidly into the antichrist of the Dark Ages.',
      },
      {
        ref: 'SDP 229.2',
        names: 'mystery of iniquity',
        text: 'controversies which shook the Roman world, and finally established the mystery of iniquity.',
      },
      {
        ref: 'SDP 230.1',
        names: 'Catholic',
        text: 'As Constantinople was the representative of this northern division in his day, so later, between 527 and 565, Justinian became champion of the Catholic cause.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 231.1',
        names: 'Catholic',
        text: 'undertaking, his purpose was confirmed by the words of a Catholic bishop.',
      },
      {
        ref: 'SDP 231.2',
        names: 'Catholic',
        text: 'Belisarius was hastened in his march toward Carthage by enemies of Gelimer and friends of the Catholic creed.',
      },
      {
        ref: 'SDP 232.2',
        names: 'papal',
        text: 'The loss of life was terrible in those wars for the supremacy of one creed above another, and the path to the papal crown was bloodstained.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 233.1',
        names: 'Catholic',
        text: 'For the sake of brevity, the wars between the Catholic empire and the Vandals may be taken as an illustration of the extermination of',
      },
      {
        ref: 'SDP 233.2',
        names: 'papacy',
        text: 'By 538 the way was clear for the papacy to sit enthroned in Rome.',
      },
      {
        ref: 'SDP 233.3',
        names: 'papacy',
        text: '234 time when the papacy was formed, and who was the one who supported it by arms, should contain some principles of the papacy?',
      },
      {
        ref: 'SDP 234.1',
        names: 'papacy',
        text: 'Constantine and Justinian were the two men instrumental above all others in forming the papacy, and giving it civil power.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 235.1',
        names: 'papacy',
        text: 'The latter, which witnessed the setting up of the papacy, is the date from which to reckon that other prophetic period, “a time and',
      },
      {
        ref: 'SDP 235.2',
        names: 'papacy',
        text: 'The fully developed papacy was not the work of one nor of two years any more than the universal power of Babylon, Medo-Persia, or Greece was an immediate acquisition.',
      },
      {
        ref: 'SDP 236.1',
        names: 'papacy',
        text: 'This, however, was not the whole policy of the papacy, but only one of the stones in the foundation of the structure that was being reared.',
      },
      {
        ref: 'SDP 236.2',
        names: 'power of Rome',
        text: 'Kings upon their thrones were compelled to recognize the superior authority of the power of Rome, and failure to do so meant the removal of their crowns.',
      },
      {
        ref: 'SDP 237.1',
        names: 'papacy',
        text: '“The noontide of the papacy was the world’s moral midnight.”',
      },
      {
        ref: 'SDP 237.2',
        names: 'survive the persecution',
        text: 'that power that the time was shortened, lest none should survive the persecution.',
      },
      {
        ref: 'SDP 238.2',
        names: 'period of persecution',
        text: 'There is no more wonderful record of deliverance from bondage than that which God wrought for his church at the close of the period of persecution.',
      },
      {
        ref: 'SDP 239.1',
        names: 'papal',
        text: 'He wrote tracts showing the fallacy of the papal system.',
      },
      {
        ref: 'SDP 239.2',
        names: 'papal',
        text: 'Huss and Jerome in Bohemia lifted their voices against papal dogmas, and later Luther, the German monk, proclaimed liberty of conscience and salvation alone by faith in Jesus Christ.',
        cites: 'Jerome',
      },
      {
        ref: 'SDP 239.3',
        names: 'Rome',
        text: 'Rome retreated into narrower and still narrower bounds, not before the sword, but before the onward march of truth.',
      },
      {
        ref: 'SDP 240.1',
        names: 'papacy',
        text: 'The papacy quivered before the blow; and had each nation accepted the Reformation as it came to it, it would have been but a',
      },
      {
        ref: 'SDP 240.2',
        names: 'papacy',
        text: 'Truth had been proclaimed within her borders, but again the papacy rose up to do according to his will.',
      },
      {
        ref: 'SDP 242.1',
        names: 'papal',
        text: 'their children, apparently unconscious of the fact that this is papal and only papal, and that its ultimate result may be read in the',
      },
      {
        ref: 'SDP 242.3',
        names: 'papacy',
        text: 'The papacy in France was fast paving the road to self-annihilation.',
      },
      {
        ref: 'SDP 243.1',
        names: 'papal',
        text: 'France was the battle ground where papal tyranny wrestled with Protestantism and republicanism.',
      },
      {
        ref: 'SDP 244.1',
        names: 'pope',
        text: 'He defeated the Austrians and captured Milan; he forced the pope, and various cities of Italy, to purchase peace by giving up their art collections.',
      },
      {
        ref: 'SDP 244.2',
        names: 'pope',
        text: 'It was Berthier, who in 1798 made the pope a prisoner, thus fulfilling the prophecy concerning the 1260 years of papal supremacy.',
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 245.1',
        names: 'Pope',
        text: 'He was proclaimed emperor in 1804, and, in imitation of Charlemagne, he received a crown from Pope Pius VII in Notre Dame.',
      },
      {
        ref: 'SDP 245.2',
        names: 'papacy',
        text: 'to follow in that light which led away from the papacy.',
      },
      {
        ref: 'SDP 245.3',
        names: 'papacy',
        text: 'About the time that the papacy was growing into a full-fledged monarchy, recognized among nations of the earth, another power had birth.',
      },
      {
        ref: 'SDP 246.1',
        names: 'papacy',
        text: 'One of the greatest checks received by the papacy was due to the influx into Italy of Greek scholars, driven from Constantinople by the incoming Mohammedans.',
      },
      {
        ref: 'SDP 250.2',
        names: 'papacy',
        text: '251 finally blending with the truth in such a manner as to form the papacy.',
      },
      {
        ref: 'SDP 260.1',
        names: 'persecution of the saints had ended',
        text: 'At the same time the persecution of the saints had ended.',
      },
      {
        ref: 'SDP 260.3',
        names: 'twelve hundred and sixty years',
        text: 'the closing of the Bible in the beginning of the twelve hundred and sixty years brought darkness, intellectual and moral, so the opening of',
      },
      {
        ref: 'SDP 263.1',
        names: 'great persecution',
        text: 'and a half,” at the end of which period the great persecution should cease.',
      },
      {
        ref: 'SDP 263.2',
        names: 'The persecution',
        text: 'The persecution tended only to scatter the power of the holy people; and at the time of the end both the law of God and the people were restored.',
      },
      {
        ref: 'SSP 5',
        names: 'Papacy',
        text: 'the Sea,”227\nThe Law of God as Changed by the Papacy,231\nThe Three Messages,260\n“I Saw a Woman Sit upon a Scarlet Colored Beast,”291',
      },
      {
        ref: 'SSP 53.2',
        names: 'papal',
        text: 'The doctrine of Him who said, “He that is greatest among you shall be your servant,” was reversed, and the papal hierarchy grew apace.',
      },
      {
        ref: 'SSP 62.1',
        names: 'papacy',
        text: 'Those who established a state religion, replacing paganism by the papacy, were most diligent workers.',
      },
      {
        ref: 'SSP 63.1',
        names: 'Dark Ages',
        text: 'The history of Jezebel is an unerring guide to the interpretation of the prophetic history of the church during the Dark Ages.',
      },
      {
        ref: 'SSP 64.1',
        names: 'papal',
        text: 'half a time-the three and one half years of the papal supremacy, the period covered by the message to Thyatira.',
      },
      {
        ref: 'SSP 65.1',
        names: 'papacy',
        text: 'But as there was a day of recompense with Jezebel, so there will be with the oppressive power of the papacy.',
      },
      {
        ref: 'SSP 67.1',
        names: 'papacy',
        text: 'Justification by faith was the doctrine which broke the power of the papacy.',
      },
      {
        ref: 'SSP 70.1',
        names: 'papal',
        text: 'The period covered by Thyatira was the era of papal persecution.',
      },
      {
        ref: 'SSP 71.1',
        names: 'papal',
        text: 'would be transformed; but gradually, there was a return to papal principles in Germany, and nearly all of the other countries, which had espoused',
      },
      {
        ref: 'SSP 72.1',
        names: 'papacy',
        text: 'The history of England was, for a time, a struggle between the papacy, and Protestantism under the name of Puritanism.',
      },
      {
        ref: 'SSP 73.1',
        names: 'Dark Ages',
        text: 'the true people of God, and finally emerges from the Dark Ages and separating from the world prepares to meet its Lord and Master',
      },
      {
        ref: 'SSP 73.3',
        names: 'papal',
        text: 'A few years later the papal power was completely broken, and then the countries of southern Europe, France, Spain, Italy, and others, were free',
      },
      {
        ref: 'SSP 74.1',
        names: 'papacy',
        text: '75 and with the light that entered his mind, attacked the papacy, so William Miller, in 1818, saw light in the books of Daniel and Revelation.',
      },
      {
        ref: 'SSP 75.1',
        names: 'papacy',
        text: 'Protestantism, this church had allowed the very principles of the papacy to twine about it until its life was choked.',
      },
      {
        ref: 'SSP 75.2',
        names: 'papacy',
        text: 'itself aloft like a mighty oak, the rootlets of the papacy were planted with the oak, and soon the vine encircled the tree, and',
      },
      {
        ref: 'SSP 82.2',
        names: 'Dark Ages',
        text: 'Many precious rays of light that had been hidden by tradition during the Dark Ages, now opened up to their understanding.',
      },
      {
        ref: 'SSP 86.2',
        names: 'Dark Ages',
        text: 'This had long been trampled in the dust; but its observance was a cross too heavy for many to lift, and they turned back toward the Dark Ages.',
      },
      {
        ref: 'SSP 114.1',
        names: 'mystery of iniquity',
        text: 'This is the “mystery of iniquity,” which “opposeth and exalteth himself above all that is called God, or that is worshiped; so that he',
      },
      {
        ref: 'SSP 115.2',
        names: 'papacy',
        text: 'This was the period when Christianity was replaced by the papacy, and man was exalted as vicegerent of God on earth.',
      },
      {
        ref: 'SSP 116.2',
        names: 'martyrdom of the Middle Ages',
        text: 'So in the martyrdom of the Middle Ages, and in any form of persecution, Christ identifies Himself with the sufferer, and all heaven stands ready to succor him.',
      },
      {
        ref: 'SSP 120.1',
        names: 'papacy',
        text: 'Daniel the prophet” It began with the establishment of the papacy in 538 a. d., and continued twelve hundred and sixty years, or until',
        dated: {
          words: '538 a. d.',
          year: {
            year: 538,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 126.1',
        names: 'twelve hundred and sixty years',
        text: '1833, are as clearly marked as the close of the twelve hundred and sixty years, and the twenty-three hundred years of the book of',
      },
      {
        ref: 'SSP 128.2',
        names: 'Dark Ages',
        text: 'seal, when the church as a church came from the Dark Ages, two great principles born of the Reformation, and cutting short the persecuting',
      },
      {
        ref: 'SSP 155.1',
        names: 'mystery of iniquity',
        text: 'apostasy replaced the true worship of God, and where the mystery of iniquity was fast coming into power.',
      },
      {
        ref: 'SSP 159.2',
        names: 'papacy',
        text: 'Within the next few years every obstacle was cleared away, and the papacy had a clear road to the throne.',
      },
      {
        ref: 'SSP 159.3',
        names: 'papacy',
        text: 'Daily the power of the bishop increased, and from the decaying ruins of ancient Rome, the papacy arose.',
      },
      {
        ref: 'SSP 160.1',
        names: 'persecuting power',
        text: 'Empire is brought to view, it is presented as the persecuting power which bore sway a thousand two hundred and three score years.',
      },
      {
        ref: 'SSP 161.2',
        names: 'papacy',
        text: 'still controlled affairs; and preceding the setting up of the papacy, the eye of the Infinite One saw those who would give the last',
      },
      {
        ref: 'SSP 163.2',
        names: 'papacy',
        text: 'So while the papacy was exalting man in the West, and perfecting its system of self-righteousness, the new religion of the East was propagating',
      },
      {
        ref: 'SSP 167.1',
        names: 'papacy',
        text: 'They had hoped to encircle the Mediterranean, and, having driven out the papacy, to seat Mohammedanism in place of Christianity in the City of Seven Hills.',
      },
      {
        ref: 'SSP 195.1',
        names: 'the power which plucked up the three',
        text: 'In the seventh chapter of that prophecy, the power which plucked up the three barbarian tribes before referred to, “shall speak great words against',
        shares: ['barbarian-kingdoms'],
      },
      {
        ref: 'SSP 195.2',
        names: 'papacy',
        text: 'The power which trod the people of God under foot for twelve hundred and sixty years was the papacy.',
      },
      {
        ref: 'SSP 197.2',
        names: 'papacy',
        text: 'The organization of the order of Jesuits, in reality a papacy of the papacy, sent into the world a body of active workers, shrewd, well educated, and armed with',
      },
      {
        ref: 'SSP 200.1',
        names: 'Dark Ages',
        text: 'the two witnesses were escaping from the bondage of the Dark Ages, where they had finished their testimony in sackcloth, that the beast, which',
      },
      {
        ref: 'SSP 201.2',
        names: 'Roman tyranny',
        text: 'most closely to the truths developed in the withdrawal from Roman tyranny, have taken the lead in the work of education, in invention, in',
      },
      {
        ref: 'SSP 203.1',
        names: 'papal',
        text: 'Not only was the reign of papal tyranny at an end, but the power of the monarchy was shaken; and the vast army of',
      },
      {
        ref: 'SSP 214.1',
        names: 'papacy',
        text: 'the Saviour; and in its modified form, known as the papacy, held the church of God in bondage for twelve hundred and sixty years.',
      },
      {
        ref: 'SSP 217.1',
        names: 'papal',
        text: 'The days of papal tyranny and persecution are shown when the “woman” was in the wilderness for twelve hundred and sixty years; and the',
      },
      {
        ref: 'SSP 220.2',
        names: 'papacy',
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
        ref: 'SSP 222.1',
        names: 'papacy',
        text: 'He raised up rulers who opposed the power of the papacy, and who espoused the cause of the reformers, and sheltered them from the anathemas hurled after them.',
      },
      {
        ref: 'SSP 228.1',
        names: 'papacy',
        text: 'This plucking up of three horns to give place to the papacy, the seventh head, is. made clear in the seventh chapter of Daniel.',
      },
      {
        ref: 'SSP 229.1',
        names: 'papal',
        text: 'The ancient city was left to the papal power and the pope occupied in Rome a throne higher than any occupied by the Cæsars.',
      },
      {
        ref: 'SSP 232.1',
        names: 'Pope',
        text: '1798, the closing year of the forty and two months, Pope Pius VI, the representative of that power which had crowned and uncrowned kings',
      },
      {
        ref: 'SSP 232.2',
        names: 'papacy',
        text: 'the nations of Europe would accept Protestantism instead of the papacy; notwithstanding bloody battles were fought for the cause of Protestantism, yet life came',
      },
      {
        ref: 'SSP 233.3',
        names: 'papacy',
        text: '“The noontide of the papacy was the world’s moral midnight.”',
      },
      {
        ref: 'SSP 234.1',
        names: 'papacy',
        text: 'As the papacy must be considered, and had to be met, both as a civil and as an ecclesiastical power, so the Reformation gave',
      },
      {
        ref: 'SSP 234.2',
        names: 'papal',
        text: 'It was at the time the papal power was being led into captivity, that the prophet saw this new power “coming up.”',
      },
      {
        ref: 'SSP 235.1',
        names: 'papal',
        text: 'When Germany refused full liberty, and clung to some forms of papal tyranny, Protestantism passed on to England.',
      },
      {
        ref: 'SSP 236.1',
        names: 'papacy',
        text: 'to dictate in religious matters-the two foundation stones of the papacy-that only by dint of perseverance and strong determination on the part of a',
      },
      {
        ref: 'SSP 237.1',
        names: 'papal',
        text: 'This was a deathblow to the papal hierarchy; it was the outgrowth of the principles advocated in the sixteenth century,-the result of restoring to',
      },
      {
        ref: 'SSP 239.2',
        names: 'Dark Ages',
        text: 'As the cry of the oppressed during the Dark Ages reached heaven, so in this day of apparent light and progress, and of boasted',
      },
      {
        ref: 'SSP 240.1',
        names: 'papal',
        text: 'The professed Protestant nation is imitating the papal power of Rome, thus forming the image to the beast.',
      },
      {
        ref: 'SSP 241.1',
        names: 'Rome',
        text: 'the Babylon, which swayed the world from her seat at Rome.',
      },
      {
        ref: 'SSP 243.2',
        names: 'papal',
        text: 'is worn on the insignia of the head of the papal hierarchy, is given, that men may be left without excuse.',
      },
      {
        ref: 'SSP 257.2',
        names: 'papacy',
        text: 'This is the papacy renewed, the making of an image to the beast.',
      },
      {
        ref: 'SSP 259.1',
        names: 'papacy',
        text: 'commandment is the only one of the decalogue that the papacy has really thought to change, and those who in the face of light',
      },
      {
        ref: 'SSP 283.2',
        names: 'papacy',
        text: 'Paganism (the dragon), the papacy (the beast), and fallen Protestantism (the false prophet), join hands.',
      },
      {
        ref: 'SSP 288.3',
        names: 'papacy',
        text: 'in remembrance before God in her threefold nature, as paganism, papacy, and apostate Protestantism, and is made to drink of the wine of the',
      },
      {
        ref: 'SSP 292.1',
        names: 'mystery of iniquity',
        text: 'This is the mystery of iniquity, which Paul said was at work in the days when he wrote to the Thessalonians.',
      },
      {
        ref: 'SSP 292.3',
        names: 'Babylon the Great',
        text: '“This was Mystery, Babylon the Great, the mother of harlots, and abominations of the earth.”',
      },
      {
        ref: 'SSP 293.1',
        names: 'twelve hundred and sixty years',
        text: 'For twelve hundred and sixty years the',
      },
      {
        ref: 'SSP 296.2',
        names: 'mystery of iniquity',
        text: 'Then the mystery of iniquity changed the church from a pure woman to a harlot, and seated her on the beast.',
      },
      {
        ref: 'SSP 297.1',
        names: 'twelve hundred and sixty years of tyranny',
        text: 'During the twelve hundred and sixty years of tyranny, the church claimed that it never took the life of a single individual.',
      },
      {
        ref: 'SSP 298.1',
        names: 'papacy',
        text: 'the empire, it was still the ruling principle; during the papacy, the seventh, it disappeared to all outward appearances, but was nevertheless the controlling',
      },
      {
        ref: 'SSP 298.2',
        names: 'papacy',
        text: 'Reformation, when the whore was hated by the horns, the papacy was crushed; but in the last days the principles of paganism as shown',
      },
      {
        ref: 'SSP 300.1',
        names: 'papacy',
        text: 'with the government of Rome, and was known as the papacy, God called her Babylon the Great, the Mother of Harlots, He showed by',
      },
      {
        ref: 'SSP 304.3',
        names: 'Roman See',
        text: 'The Roman See gained power gradually.',
      },
      {
        ref: 'SSP 305.1',
        names: 'priest of Rome',
        text: 'they were, at the feet of the high priest of Rome.”',
      },
      {
        ref: 'SSP 305.2',
        names: 'Rome',
        text: 'For years England, as a government, paid to Rome a tribute of a thousand marks.',
      },
      {
        ref: 'SSP 306.1',
        names: 'papacy',
        text: 'Italy, once a wealthy kingdom, was drained of its wealth by the papacy.',
      },
      {
        ref: 'SSP 306.2',
        names: 'fall of Rome',
        text: 'God used as a mouthpiece to proclaim the impending fall of Rome.',
      },
      {
        ref: 'SSP 307.1',
        names: 'dethroned the woman',
        text: 'in 1798, the beginning of the time of the end, dethroned the woman for a time, but she was the mother of harlots, and',
      },
      {
        ref: 'SSP 307.2',
        names: 'Rome',
        text: 'The hatred which Europe once manifested toward the central ecclesiastical power is fast disappearing; and before the outpouring of the plagues, there will be general agreement to exalt Rome.',
      },
      {
        ref: 'SSP 309.2',
        names: 'Rome',
        text: 'What Rome of the Middle Ages accomplished under the cover of darkness, modern Babylon will repeat in the full blaze of intellectual life.',
      },
      {
        ref: 'SSP 313.2',
        names: 'mother of harlots',
        text: 'still continues; it ends in the overthrow of Babylon, the mother of harlots, and the confusion of Babel is replaced by the divine harmony',
      },
      {
        ref: 'SSTR 1.1',
        names: 'papal',
        text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
      },
      {
        ref: 'SSTR 10.4',
        names: 'Catholic',
        text: '‘The public devotion of the age was impatient to exalt the saints and martyrs of the Catholic church on the altars of Diana and Hercules.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 29.1',
        names: 'pope',
        text: 'images first brought the spiritual and temporal powers of the pope and of the emperor into violent collision; and, by conferring on the pope',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.1',
        names: 'papacy',
        text: '“We have passed the period, in the political history of the world, when the western empire was extinguished; and the way was thereby opened for the exaltation of the papacy.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 42.3',
        names: 'pope',
        text: 'attacks, grievously to afflict an idolatrous church, of which the pope was the head.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 132.1',
        names: 'papal',
        text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
      },
      {
        ref: 'PREX2 142.1',
        names: 'Catholic',
        text: '‘The public devotion of the age was impatient to exalt the saints and martyrs of the Catholic church on the altars of Diana and Hercules.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 160.2',
        names: 'pope',
        text: 'images first brought the spiritual and temporal powers of the pope and of the emperor into violent collision; and, by conferring on the pope',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 162.1',
        names: 'papacy',
        text: '“We have passed the period, in the political history of the world, when the western empire was extinguished; and the way was thereby opened for the exaltation of the papacy.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 173.3',
        names: 'pope',
        text: 'attacks, grievously to afflict an idolatrous church, of which the pope was the head.',
        cites: 'Gibbon',
      },
      {
        ref: 'PSC 163.3',
        names: 'little horn',
        text: 'and at the end of that same period the power of the little horn is to be broken.',
      },
      {
        ref: 'MWV2 115.4',
        names: 'Papal',
        text: 'The last three trumpets will claim our attention in 116 this discourse; the first four having their accomplishment under Rome Pagan; to the last three under Rome Papal.',
      },
      {
        ref: 'MWV2 116.2',
        names: 'anti-Christians abomination',
        text: 'After the downfall of Pagan Rome, and the rise of the anti-Christians abomination, Mahomet promulgated a religion which evidently came from the bottomless pit; for it fostered all',
      },
      {
        ref: 'MWV2 117.3',
        names: 'anti-Christian beast',
        text: 'should have great power to execute the judgments of God on this anti-Christian beast, which had filled the earth with her abominations.',
      },
      {
        ref: 'MWV2 117.4',
        names: 'Papal',
        text: 'By those men having not the seal of God, etc., I understand the anti-Christian church, or Papal Rome.',
      },
      {
        ref: 'MWV2 118.1',
        names: 'Papal',
        text: 'the Turkish armies would not have power to destroy the Papal powers for 150 years, but would make sudden and quick incursions into their',
      },
      {
        ref: 'MWV2 118.2',
        names: 'Papal',
        text: 'the Greek church, in Constantinople, was so harassed by the Papal authority, that it gave rise to a saying among them, that they “had',
      },
      {
        ref: 'MWV2 119.4',
        names: 'anti-Christian beast',
        text: 'men who have not the seal of God on their foreheads; the anti-Christian beast, who profess to be Christians, but are not; when we compare the history of',
      },
      {
        ref: 'MWV2 121.1',
        names: 'Papal',
        text: 'third part of the governments or kingdoms of which the Papal beast had the control, which was true in the end.',
      },
      {
        ref: 'MWV2 123.1',
        names: 'Papacy',
        text: 'were let loose upon those kingdoms under the control of Papacy, conquered all Asia and about one third part of Europe, and were in',
      },
      {
        ref: 'PSC 149.1',
        names: 'bishop of Rome',
        text: 'This trumpet sounded about 538, when the bishop of Rome obtained the supremacy in the church, and began to prohibit the laity from reading',
      },
      {
        ref: 'PSC 160.1',
        names: 'popery',
        text: 'hundred and sixty years; that is, during the reign of popery.',
      },
      {
        ref: 'PSC 160.2',
        names: 'dark ages',
        text: 'These are the only two witnesses which have lived and prophesied through the dark ages of the church.',
      },
      {
        ref: 'PSC 161.1',
        names: 'papal',
        text: 'Sackcloth signifies darkness, and is a fit emblem, 162 to represent the state of the Bible during the dark night of papal rule.',
      },
      {
        ref: 'PSC 163.2',
        names: 'popery',
        text: 'The judgments sent on the Roman earth during the reign of popery, are represented as being by the authority of the two witnesses.',
      },
      {
        ref: 'PSC 164.1',
        names: 'papal',
        text: 'The ministers of religion, both papal and protestant, were now no more in France; and no traces of Christianity could be found in the atheistical metropolis of the republic.',
      },
      {
        ref: 'PSC 167.1',
        names: 'pope',
        text: 'In 1798, Rome was taken by the French, the pope deposed, and carried away captive to France, where he died in exile the next year.',
      },
      {
        ref: 'PSC 168.2',
        names: 'papal',
        text: 'The great city seems to be 169 the papal church.',
      },
      {
        ref: 'PSC 169.1',
        names: 'papal',
        text: 'A tenth part of the city, the papal city, fell in the great earthquake.',
      },
      {
        ref: 'APEC 114.4',
        names: 'Pope',
        text: 'Like the Pope of Rome, the Turkish Sultan has exercised supreme power, both civil and ecclesiastical, throughout his dominions.',
      },
      {
        ref: 'MWV2 123.2',
        names: 'anti-Christian beast',
        text: 'last woe begin, under which the kingdoms of the earth and the anti-Christian beast will be destroyed, the power of darkness chained, the world cleansed, and the church',
      },
      {
        ref: 'SOT1 255.3',
        names: 'Vatican',
        text: 'the Milvian bridge, already possessed two quarters of Rome, the Vatican and the Janiculum, which are separated by the Tiber from the rest of',
      },
      {
        ref: 'SOT1 255.4',
        names: 'pope',
        text: 'Rome (if we may use the language of a contemporary pope), was subverted by the civil fury of Anthemius and Ricimer.',
      },
      {
        ref: 'SOT1 256.4',
        names: 'Pope',
        text: 'its banks, or yielded their waters to the Po.) “ Pope Gelasius was a subject of Odoacer, and he affirms, with strong exaggeration, that',
      },
      {
        ref: 'SOT1 264.3',
        names: 'Catholics',
        text: 'He revered the monastic and episcopal characters ; and the silence of the Catholics attests the toleration which they enjoyed.”†',
      },
      {
        ref: 'SOT1 268.4',
        names: 'pope',
        text: 'images first brought the spiritual and temporal powers of the pope and of the emperor into violent collision; and, by conferring on the pope',
      },
      {
        ref: 'SOT1 269.2',
        names: 'pope',
        text: 'In the year of our Lord 800, the pope conferred on Charlemagne the title of emperor of the Romans.—That title was again transferred from',
      },
      {
        ref: 'SOT1 269.3',
        names: 'pope',
        text: 'in Rome to hinder or restrain the ascendancy of the pope.—He that previously letted (or hindered) was taken out of the way ; and',
      },
      {
        ref: 'SOT1 272.7',
        names: 'papacy',
        text: 'the way was thereby opened for the exaltation of the papacy.',
      },
      {
        ref: 'SOT1 273.2',
        names: 'pope',
        text: 'The spiritual supremacy of the pope, it may be remembered, was acknowledged and maintained, after the fall of Rome, by the emperor Justinian.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 291.3',
        names: 'pope',
        text: 'attacks, grievously to afflict an idolatrous church, of which the pope was the head.',
      },
      {
        ref: 'SOT1 305.2',
        names: 'pope',
        text: 'And at the time of the end, the Saracens, and afterwards the Turks, came against an apostate and idolatrous church, headed by the pope, who magnified himself above all.',
      },
      {
        ref: 'SOT1 305.3',
        names: 'pope',
        text: 'It was no longer therefore an earthly empire that had to be broken down; but an idolatrous church, headed by the pope, that had to be punished.',
      },
      {
        ref: 'SOT1 315.3',
        names: 'Catholics',
        text: 'followed in their train, no less disastrous eventually to the Catholics than to the Turks.',
      },
      {
        ref: 'SOT1 338.3',
        names: 'pope',
        text: 'The pope sent a legate to the emperor ; but no army of Romans, in the hour of need, embarked anew from Brundusium to Byzantium.',
      },
      {
        ref: 'SOT1 355.2',
        names: 'Catholic',
        text: 'nineteenth century, to witness how tardy is the repentance, in Catholic countries, for breaking the first and second commandments of the law—and with what',
      },
      {
        ref: 'SOT1 356.2',
        names: 'church of Rome',
        text: 'that reigned, throughout the fifteenth century, in the church of Rome, or among all the nations of western and northern Europe, yet he could',
      },
      {
        ref: 'SOT1 357.4',
        names: 'Catholic',
        text: 'Catholic writer, as if he had been watching so as to note the continued corruption of the Romish church from that very time, that',
      },
      {
        ref: 'SOT1 357.5',
        names: 'papal',
        text: 'His successor, Pius II., immediately, on ascending the papal throne, issued a bull, retracting all that he had formerly written in favour of a',
      },
      {
        ref: 'SOT1 357.6',
        names: 'pope',
        text: 'Alexander VI., the last pope of the fifteenth century, having become the head of the church by bribery and largesses to the cardinals of',
      },
      {
        ref: 'SOT1 358.2',
        names: 'popes',
        text: 'Indulgences were granted in vast numbers, and with great facility, by the popes, who, in the same century, began to convert them into a species of traffic.',
      },
      {
        ref: 'SOT1 359.3',
        names: 'Rome',
        text: 'others the famous Savanavola, had the courage to declare, that Rome was become the image of Babylon; and this notion was adopted by multitudes',
      },
      {
        ref: 'SOT1 359.4',
        names: 'Roman ritual',
        text: 'The additions that were made to the Roman ritual, re-lating to the worship of the Virgin Mary, public and private prayers, the traffic of',
      },
      {
        ref: 'SOT1 360.2',
        names: 'Catholic',
        text: 'The power of miracles was as needful as ever in the Catholic church, to vindicate its assumptions, sustain its power, and supply the lack of virtue.',
      },
      {
        ref: 'SOT1 361.2',
        names: 'church of Rome',
        text: 'from which neither the first nor yet the second woe deterred the church of Rome.',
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
        ref: 'SSTR 17.3',
        names: 'suburbs of Constantinople',
        text: 'From the Hellespont to Thermophlae, and the suburbs of Constantinople, he ravaged, without resistance and without mercy, the provinces of Thrace and Macedonia.',
        shares: ['constantinople'],
      },
      {
        ref: 'PREX2 148.4',
        names: 'suburbs of Constantinople',
        text: 'From the Hellespont to Thermopylæ, and the suburbs of Constantinople, he ravaged, without resistance and without mercy, the provinces of Thrace and Macedonia.',
        shares: ['constantinople'],
      },
      {
        ref: 'SOT1 247.3',
        names: 'suburbs of Constantinople',
        text: 'From the Hellespont to Thermopylæ, and the suburbs of Constantinople, he ravaged, without resistance and without mercy, the provinces of Thrace and Macedonia.',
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
        title: 'Anatolius (consul)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Anatolius_(consul)',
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
        ref: 'DAR 63.1',
        names: 'Anglo-Saxons',
        text: 'follows: The Huns, Ostrogoths, Visigoths, Franks, Vandals, Suevi, Burgundians, Heruli, Anglo-Saxons, and Lombards.',
      },
      {
        ref: 'DAR 118.2',
        names: 'Anglo-Saxons',
        text: 'Franks, the Vandals, the Suevi, the Burgundians, the Heruli, the Anglo-Saxons, and the Lombards.',
      },
      {
        ref: 'DAR 130.3',
        names: 'A pagan people took possession of Britain',
        text: 'A pagan people took possession of Britain; Arian kings seized the greater part of the remaining 131 West; while the Lombards, long attached to',
      },
      {
        ref: 'SSP 72.1',
        names: 'Anglo-Saxon',
        text: 'It was in England that the first Anglo-Saxon branches of Protestantism had birth, and it was because of lack of freedom in the mother',
      },
      {
        ref: 'SSP 192.1',
        names: 'Saxons',
        text: 'Lombards, the Heruli, the Vandals, the Visigoths, the Suevi, the Saxons, the Huns, the Burgundians, and the Franks, were by that time, or a',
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
        ref: 'SSP 156.1',
        names: 'Honoria',
        text: 'Rome was the next point of attack, but the city escaped the hand of Attila, its salvation being purchased by the gift of the princess Honoria, with an immense dowry.',
      },
      {
        ref: 'SSTR 20.1',
        names: 'Honoria',
        text: 'The barbarian monarch listened with favorable, and even respectful attention; and the deliverance of Italy was purchased by the immense ransom, or dowry, of the princess Honoria.’',
      },
      {
        ref: 'PREX2 151.1',
        names: 'Honoria',
        text: 'The barbarian monarch listened with favorable, and oven respectful attention; and the deliverance of Italy was purchased by the immense ransom, or dowry, of the princess Honoria.',
      },
      {
        ref: 'SOT1 249.2',
        names: 'Honoria',
        text: 'The barbarian monarch listened with favourable, and even respectful attention ; and the deliverance of Italy was purchased by the immense ransom, or dowry, of the princess Honoria.”*',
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
      {
        title: 'Attila',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Attila',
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
        ref: 'SSTR 15.2',
        names: 'Gaul by Attila',
        text: '451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 18.2',
        names: 'Chalons',
        text: 'The nations from the Volga to the Atlantic were assembled on the plain of Chalons.',
      },
      {
        ref: 'SSTR 19.2',
        names: 'Gallic expedition',
        text: '“‘Neither the spirit, nor the forces, nor the reputation of Attila, were impaired by the failure of the Gallic expedition.',
      },
      {
        ref: 'PREX2 146.3',
        names: 'Gaul by Attila',
        text: '451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 149.2',
        names: 'Chalons',
        text: 'The nations from the Volga to the Atlantic were assembled on the plain of Chalons.',
      },
      {
        ref: 'PREX2 150.2',
        names: 'Gallic expedition',
        text: '“‘Neither the spirit, nor the forces, nor the reputation of Attila, were impaired by the failure of the Gallic expedition.',
      },
      {
        ref: 'SOT1 245.4',
        names: 'Gaul by Attila',
        text: '451, between the invasion of Africa by Genseric, and of Gaul by Attila.',
      },
      {
        ref: 'SOT1 248.2',
        names: 'Chalons',
        text: 'The nations from the Volga to the Atlantic were assembled on the plain of Chalons.',
      },
      {
        ref: 'SOT1 248.4',
        names: 'Gallic expedition',
        text: '“ Neither the spirit, nor the forces, nor the reputation of Attila, were impaired by the failure of the Gallic expedition.',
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
        title: 'Battle of the Catalaunian Plains',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-the-Catalaunian-Plains',
        read: '2026-12-21',
        note: 'Backs the context of Battle of the Catalaunian Plains, 451 AD.',
      },
    ],
    differs: [],
    landmark: 'attila-gaul-451',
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
        ref: 'DAR 257.1',
        names: 'Council of Chalcedon',
        text: 'the satisfaction of the pope, and the establishment of the Council of Chalcedon, an orthodox treaty, reluctantly signed by the dying Anastasius, and more',
        cites: 'Gibbon',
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
        ref: 'SSP 156.1',
        names: 'Aquileia',
        text: 'Aquileia, the richest and most populous city of the Adriatic, fell, and the succeeding generation could scarcely discover the ruins, so complete was the overthrow.',
      },
      {
        ref: 'SSTR 19.2',
        names: 'Aquileia',
        text: 'He passed the Alps, invaded Italy, and besieged Aquileia with an innumerable host of barbarians.',
      },
      {
        ref: 'SSTR 20.1',
        names: 'Mincius',
        text: 'as he lay encamped at the place where the slow-winding Mincius (Mincio) is lost in the foaming waves of the lake Benacus, and trampled',
      },
      {
        ref: 'SSTR 20.2',
        names: 'Mincius',
        text: 'conflux of the lake and river,’ on the spot where Mincius issues from lake Benacus (L. di Garda.)',
      },
      {
        ref: 'SSTR 23.4',
        names: 'plains of Lombardy',
        text: 'The plains of Lombardy were ravaged by a foreign foe: and from thence new enemies arose to bring to an end the strife of the world with the imperial city.',
      },
      {
        ref: 'PREX2 150.2',
        names: 'Aquileia',
        text: 'He passed the Alps, invaded Italy, and besieged Aquileia with an innumerable 151 host of barbarians.',
      },
      {
        ref: 'PREX2 151.1',
        names: 'Mincius',
        text: 'as he lay encamped at the place where the slow-winding Mincius (Mincio) is lost in the foaming waves of the lake Benacus, and trampled',
      },
      {
        ref: 'PREX2 151.2',
        names: 'Mincius',
        text: 'conflux of the lake and river,’ on the spot where Mincius issues from lake Benacus (L. di Garda.)',
      },
      {
        ref: 'PREX2 154.4',
        names: 'plains of Lombardy',
        text: 'The plains of Lombardy were ravaged by a foreign foe: and from thence new enemies arose to bring to an end the strife of the world with the imperial city.',
      },
      {
        ref: 'SOT1 228.4',
        names: 'Mincio',
        text: 'principally depended on the rivers of Italy, the Adige, the Mincio, the Oglio, and the Addua; which, in the winter or spring, by the',
      },
      {
        ref: 'SOT1 248.4',
        names: 'Aquileia',
        text: 'He passed the Alps, invaded Italy, and besieged Aquileia with an innumerable host of barbarians.—The succeeding generation could scarcely discover the ruins of Aquileia.',
      },
      {
        ref: 'SOT1 249.2',
        names: 'Mincius',
        text: 'as he lay encamped at the place where the slow-winding Mincius (Mincio) is lost in the foaming waves of the lake Benacus, and trampled',
      },
      {
        ref: 'SOT1 249.3',
        names: 'Mincius',
        text: 'of the lake and river, on the spot where the Mincius issues from the lake Benacus (L. di Garda.)',
      },
      {
        ref: 'SOT1 252.5',
        names: 'plains of Lombardy',
        text: 'Like a falling star, scorching wherever it fell, and then itself extinguished, Attila ravaged the rich plains of Lombardy, which are divided by the Po.',
      },
      {
        ref: 'SOT1 257.5',
        names: 'plains of Lombardy',
        text: 'The plains of Lombardy were',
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
        ref: 'DAR 253.3',
        names: 'onslaught of the Vandals upon Rome',
        text: 'We have but to think of the terrible onslaught of the Vandals upon Rome under the fierce Genseric, to answer readily in the affirmative.',
        shares: ['vandals'],
      },
      {
        ref: 'DAR 254.4',
        names: 'sacked by the Goths, and Vandals',
        text: 'to the barbarians, it was literally fulfilled; for Rome was sacked by the Goths, and Vandals, and the imperial power of the West ceased',
        shares: ['goths', 'vandals', 'sack-of-rome-410'],
      },
      {
        ref: 'SSP 151.1',
        names: 'fourteen days',
        text: 'The pillage lasted fourteen days and nights; and all that yet remained of public or private wealth, of sacred or profane treasure, was diligently',
        cites: 'Appian',
      },
      {
        ref: 'SOT1 242.2',
        names: 'fourteen days',
        text: 'The pillage lasted fourteen days and nights; and all that yet remained of public and private wealth, of sacred or profane treasure, was diligently transported to the vessels of Genseric.',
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
        title: 'Vandalic_War',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Vandalic_War',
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
        ref: 'SOT1 254.3',
        names: 'Ricimer',
        text: 'the abuses which he endeavoured to suppress; and the patrician Ricimer impelled the inconstant passions of the barbarians against a prince whom he esteemed',
      },
      {
        ref: 'SOT1 254.4',
        names: 'Anthemius',
        text: 'The peaceful and prosperous reign which Anthemius had promised to the west (4.',
      },
      {
        ref: 'SOT1 255.2',
        names: 'Olybrius',
        text: 'emperor, marched from Milan to the gates of Rome, and, fixing his camp on the banks of the Anio, impatiently expected the arrival of Olybrius, his imperial candidate.',
      },
      {
        ref: 'SOT1 255.4',
        names: 'Olybrius',
        text: 'their choice of Olybrius, the forms of a legal election.',
      },
      {
        ref: 'SOT1 262.3',
        names: 'Anthemius',
        text: 'strongly reproached them with their treatment of the two emperors, Anthemius and Nepos, whom the East had successively',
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
        ref: 'DAR 254.1',
        names: 'Majorian',
        text: 'Genseric of the sovereignty of the seas, the first by Majorian, the second by Leo, both of which proved to be utter failures; and',
        cites: 'Clarke',
      },
      {
        ref: 'DAR 458.1',
        names: 'Majorian',
        text: 'To cope with this sea monarch, the Roman emperor, Majorian, made extensive naval preparations.',
      },
      {
        ref: 'DAR 459.4',
        names: 'Leo',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the seas, was made in the year 468 by Leo, the emperor of the East.',
        dated: {
          words: '468',
          year: {
            year: 468,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 459.5',
        names: 'The army of Heraclius',
        text: 'The army of Heraclius and the fleet of Marcellinus either joined or seconded the imperial lieutenant',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 463.4',
        names: 'Leo',
        text: 'decree, to the emperor, Zeno, the son-in-law and successor of Leo, who had lately been restored, after a short rebellion, to the Byzantine throne.',
        cites: 'Litch',
      },
      {
        ref: 'SSTR 12.1',
        names: 'Carthagena',
        text: 'vessels, was collected in the secure and capacious harbor of Carthagena in Spain.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 13.1',
        names: 'dispossess Genseric',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the sea, was made in the year 468, by the emperor of the east.',
        shares: ['genseric'],
      },
      {
        ref: 'SSTR 13.2',
        names: 'army of Heraclius',
        text: 'The army of Heraclius, and the fleet of Marcellinus, either joined or seconded the imperial lieutenant.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 25.2',
        names: 'Leo',
        text: 'to the emperor Zeno, the son in-law and successor of Leo, who had lately been restored, after a short rebellion, to the Byzantine throne.',
      },
      {
        ref: 'PREX2 143.2',
        names: 'Carthagena',
        text: 'vessels, was collected in the secure and capacious harbor of Carthagena in Spain.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 144.1',
        names: 'dispossess Genseric',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the sea, was made in the year 468, by the emperor of the east.',
        shares: ['genseric'],
      },
      {
        ref: 'PREX2 144.2',
        names: 'army of Heraclius',
        text: 'The army of Heraclius, and the fleet of Marcellinus, either joined or seconded the imperial lieutenant.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 156.2',
        names: 'Leo',
        text: 'decree, to the emperor Zeno, the son-in-law and successor of Leo, who had lately been restored, after a short rebellion, to the Byzantine throne.',
      },
      {
        ref: 'SOT1 239.2',
        names: 'Carthagena',
        text: 'The vessels which the Vandals found in the harbour of Carthagena might easily transport them to the isles of Majorca or Minorca, where the',
      },
      {
        ref: 'SOT1 242.3',
        names: 'Majorian',
        text: 'Majorian, unable to defend “the long extended coast of Italy from the depredations of a naval war,” made great and strenuous preparation for the',
      },
      {
        ref: 'SOT1 242.4',
        names: 'Carthagena',
        text: 'vessels, was collected in the secure and capacious harbour of Carthagena in Spain.',
      },
      {
        ref: 'SOT1 243.3',
        names: 'dispossess Genseric',
        text: 'A last and desperate attempt to dispossess Genseric of the sovereignty of the sea, was made in the year',
        shares: ['genseric'],
      },
      {
        ref: 'SOT1 243.5',
        names: 'army of Heraclius',
        text: 'The army of Heraclius, and the fleet of Marcellinus, either joined or seconded the imperial lieutenant.',
      },
      {
        ref: 'SOT1 254.2',
        names: 'Majorian',
        text: '“The emperor Majorian, like the weakest of his predecessors, was reduced to the disgraceful expedient of substituting barbarian auxiliaries in the place of his',
      },
      {
        ref: 'SOT1 254.3',
        names: 'Majorian',
        text: '“ Majorian, after the destruction of his fleet by Genseric, returned to Italy, to prosecute his labours for the public happiness ; and, as',
      },
      {
        ref: 'SOT1 262.3',
        names: 'Leo',
        text: 'decree, to the emperor Zeno, the son-in-law and successor of Leo, who had lately been restored, after a short rebellion, to the Byzantine throne.',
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
        ref: 'DAR 132.1',
        names: 'Zeno',
        text: 'Meanwhile Zeno, the emperor of the East, and friend of the pope, was anxious to drive Odoacer out of Italy (Machiavelli, p. 6), a',
        cites: 'Machiavelli',
      },
      {
        ref: 'DAR 463.4',
        names: 'Zeno',
        text: 'epistle was addressed, by their unanimous decree, to the emperor, Zeno, the son-in-law and successor of Leo, who had lately been restored, after a',
        cites: 'Litch',
      },
      {
        ref: 'SSP 158.2',
        names: 'Zeno',
        text: 'Zeno, ruler of the',
      },
      {
        ref: 'SSTR 25.2',
        names: 'Zeno',
        text: 'epistle was addressed, by their unanimous decree, to the emperor Zeno, the son in-law and successor of Leo, who had lately been restored, after',
      },
      {
        ref: 'SSTR 26.1',
        names: 'Zeno',
        text: 'of the throne and palace, were transferred to Constantinople, where Zeno reigned, under the title of sole emperor.',
      },
      {
        ref: 'PREX2 156.2',
        names: 'Zeno',
        text: 'epistle was addressed, by their unanimous decree, to the emperor Zeno, the son-in-law and successor of Leo, who had lately been restored, after a',
      },
      {
        ref: 'PREX2 157.1',
        names: 'Zeno',
        text: 'of the throne and palace, were transferred to Constantinople, where Zeno reigned, under the title of sole emperor.',
      },
      {
        ref: 'SOT1 262.3',
        names: 'Zeno',
        text: 'epistle was addressed, by their unanimous decree, to the emperor Zeno, the son-in-law and successor of Leo, who had lately been restored, after a',
      },
      {
        ref: 'SOT1 263.2',
        names: 'Zeno',
        text: 'But the prudent Zeno soon deserted the hopeless cause of his abdicated colleague.',
      },
      {
        ref: 'SOT1 264.2',
        names: 'Zeno',
        text: 'of the throne and palace, were transferred to Constantinople, where Zeno reigned, under the title of sole emperor.',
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
        ref: 'DAR 129.3',
        names: 'Odoacer',
        text: 'Odoacer, the leader of the Heruli, was the first of the barbarians who reigned over the Romans.',
      },
      {
        ref: 'DAR 131.4',
        names: 'Odoacer',
        text: 'in proof of this statement occurs in the history of Odoacer, the first Arian king above mentioned, as related by Bower in his History',
        cites: 'Bower',
      },
      {
        ref: 'DAR 132.1',
        names: 'Odoacer',
        text: 'East, and friend of the pope, was anxious to drive Odoacer out of Italy (Machiavelli, p. 6), a movement which he soon had the',
        cites: 'Machiavelli',
      },
      {
        ref: 'DAR 135.4',
        names: 'Odoacer',
        text: 'out of the list first given; namely, the Heruli under Odoacer, the Vandals, and the Ostrogoths.” — Vol. III, p. 152, note 1.',
      },
      {
        ref: 'DAR 136.2',
        names: 'A. D. 493',
        text: 'three horns plucked up were the powers named; viz., the Heruli in A. D. 493, the Vandals in 534, and the Ostrogoths in 538.',
      },
      {
        ref: 'DAR 254.4',
        names: 'Odoacer',
        text: 'of the West ceased through the conquest of Rome by Odoacer.',
        shares: ['fall-of-the-west-476'],
      },
      {
        ref: 'DAR 463.2',
        names: 'Odoacer',
        text: 'We understand that this trumpet symbolizes the career of Odoacer, the barbarian monarch who was so intimately connected with the downfall of Western Rome.',
      },
      {
        ref: 'DAR 465.3',
        names: 'Odoacer',
        text: 'more prepared the coming consummation), about this time, I say, Odoacer, chief of the Heruli, — a barbarian remnant of the host of Attila',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 466.1',
        names: 'Odoacer',
        text: 'Odoacer himself governed Italy under a title (that of patrician) conferred on him by the Eastern emperor.',
        cites: 'Elliott',
      },
      {
        ref: 'SSP 158.2',
        names: 'Odoacer',
        text: 'was refused, they united their forces under the leadership of Odoacer, the son of a barbarian, who had himself followed the great leader of',
      },
      {
        ref: 'SSP 159.1',
        names: 'Odoacer',
        text: '“Odoacer was the first barbarian who reigned in Italy over a people who had once asserted their just superiority above the rest of mankind.”',
      },
      {
        ref: 'SSP 159.2',
        names: 'Odoacer',
        text: 'Odoacer was by faith an Arian, and his kingdom, that of the Heruli, was the first of the horns, according to Daniel 7:8, to',
      },
      {
        ref: 'SSTR 25.2',
        names: 'Odoacer',
        text: 'But Odoacer resolved to abolish that useless and expensive office; and 26 such is the weight of antique prejudice, that it required some boldness',
      },
      {
        ref: 'SSTR 26.1',
        names: 'Odoacer',
        text: 'The military acclamations of the confederates of Italy saluted Odoacer with the title of king.',
      },
      {
        ref: 'PREX2 156.2',
        names: 'Odoacer',
        text: 'But Odoacer resolved to abolish that useless and expensive office; and such is the weight of antique prejudice, that it required some boldness and',
      },
      {
        ref: 'PREX2 157.1',
        names: 'Odoacer',
        text: 'The military acclamations of the confederates of Italy saluted Odoacer with the title of king.',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.18',
        names: 'Odoacer',
        text: '4th Trumpet—The extinction of the Western Empire, under Odoacer, a. d.',
      },
      {
        ref: 'SOT1 255.4',
        names: 'Odoacer',
        text: 'patient Romans were insensibly prepared to acknowledge the royalty of Odoacer and his barbaric successors.”*',
      },
      {
        ref: 'SOT1 256.4',
        names: 'Odoacer',
        text: 'to the Po.) “ Pope Gelasius was a subject of Odoacer, and he affirms, with strong exaggeration, that in Æmilia, Tuscany, and the adjacent',
      },
      {
        ref: 'SOT1 261.2',
        names: 'Odoacer',
        text: 'demand; and his refusal was favourable to the ambition of Odoacer, a bold barbarian, who assured his fellow-soldiers that if they dared to associate',
      },
      {
        ref: 'SOT1 262.2',
        names: 'Odoacer',
        text: 'His brother Paul was slain in an action near Ravenna, and the helpless Augustulus, who could no longer command the respect, was reduced to implore the clemency, of Odoacer.',
      },
      {
        ref: 'SOT1 262.3',
        names: 'Odoacer',
        text: 'But Odoacer resolved to ABOLISH that useless and expensive office; and such is the weight of antique prejudice, that it required some boldness and',
      },
      {
        ref: 'SOT1 263.2',
        names: 'Odoacer',
        text: 'he entertained a friendly but ambiguous correspondence with the patrician Odoacer; and he gratefully accepted the imperial ensign, the sacred ornaments of the throne',
      },
      {
        ref: 'SOT1 263.3',
        names: 'Odoacer',
        text: 'Odoacer was the first barbarian who reigned in Italy, over a people who had once asserted their just superiority above the rest of mankind.',
      },
      {
        ref: 'SOT1 264.2',
        names: 'Odoacer',
        text: 'The military acclamations of the confederates of Italy saluted Odoacer with the title of king.',
      },
      {
        ref: 'SOT1 264.3',
        names: 'Odoacer',
        text: '“ But he abstained, during his whole reign, from the use of the purple and diadem.* After an interval of seven years, Odoacer restored the consulship of the West.',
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
        title: 'Pope_Felix_III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pope_Felix_III',
        read: '2026-12-21',
        note: 'Backs the context of Odoacer, 476 AD–493 AD.',
      },
    ],
    differs: [],
    landmark: 'odoacer-476',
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
        ref: 'DAR 60.1',
        names: 'A. D. 476',
        text: 'Roman empire into ten parts was not accomplished previous to A. D. 476; consequently the kingdom of God could not have been set up',
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 66.1',
        names: 'Rome fell',
        text: 'With Rome fell the last of the universal empires belonging to this world in its present state.',
      },
      {
        ref: 'DAR 129.3',
        names: 'in 476',
        text: 'He took the throne of Italy, according to Gibbon (Decline and Fall of the Roman 130 Empire, Vol. III, pp. 510, 515), in 476.',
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
        ref: 'DAR 130.1',
        names: 'ruins of the Western empire',
        text: 'faith of the warlike converts who were seated on the ruins of the Western empire.',
      },
      {
        ref: 'DAR 252.4',
        names: 'A. D. 476',
        text: 'The barbarians of the North now began their incursions, and extended their conquests till the imperial power of the West expired in A. D. 476.',
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 254.4',
        names: 'conquest of Rome by Odoacer',
        text: 'and the imperial power of the West ceased through the conquest of Rome by Odoacer.',
        shares: ['odoacer'],
      },
      {
        ref: 'DAR 456.2',
        names: 'destruction of the West',
        text: 'They achieved the destruction of the West.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 458.1',
        names: 'downfall of the Roman',
        text: 'trumpets relates to four remarkable events which contributed to the downfall of the Roman empire, and the first trumpet refers to the ravages of',
      },
      {
        ref: 'DAR 459.5',
        names: 'extinction of the',
        text: 'fulness of years and of glory, he beheld the final extinction of the empire of the West.” — Gibbon, Vol. III, pp. 495-498.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 460.1',
        names: 'downfall of Rome',
        text: 'the important part which this bold corsair acted in the downfall of Rome, Mr. Gibbon uses this significant language: “Genseric, a name which, in',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 461.1',
        names: 'subversion of the Roman',
        text: 'In the interpretation and application of this passage, we are brought to the third important event which resulted in the subversion of the Roman empire.',
        shares: ['rome'],
      },
      {
        ref: 'DAR 463.2',
        names: 'the last emperor of Western Rome',
        text: 'Bishop Newton remarks that the last emperor of Western Rome was Momyllus, who in derision was called Augustulus, or the “diminutive Augustus.”',
        cites: 'Newton',
      },
      {
        ref: 'DAR 463.3',
        names: 'A. D. 476',
        text: 'Under the heading, “Extinction of the Western Empire, A. D. 476 or A. D. 479,” Elder J. Litch (Prophetic Exposition, Vol. II, pp. 156-160)',
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
        cites: 'Litch',
      },
      {
        ref: 'DAR 463.4',
        names: 'Augustulus',
        text: '“The unfortunate Augustulus was made the instrument of his own disgrace; and he signified his resignation to the senate; and that assembly, in their',
        cites: 'Litch',
      },
      {
        ref: 'DAR 464.1',
        names: 'last emperor of the West',
        text: 'assembly performed, was the acceptance of the resignation of the last emperor of the West, and the abolition of the imperial succession in Italy.',
        cites: 'Litch',
      },
      {
        ref: 'DAR 465.2',
        names: 'extinction of the Western',
        text: 'Elliott (Horae Apocalypticae, Vol. I, pp. 357-360) speaks of the fulfillment of this portion of the prophecy in the extinction of the Western empire, as follows: —',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 465.3',
        names: 'Roman emperor of the West, should',
        text: 'with his command that the name and the office of Roman emperor of the West, should be abolished.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 469.5',
        names: 'extinction of the Western',
        text: '“Constantinople was besieged, for the first time after the extinction of the Western empire, by Chosroes, the king of Persia.”',
      },
      {
        ref: 'SDP 95.3',
        names: 'Rome fell',
        text: 'Pagan Rome fell because she presumed to hold authority over the person of Christ and his followers.',
      },
      {
        ref: 'SSP 155.1',
        names: 'in 476',
        text: 'He lived to see the final extinction of the Roman Empire of the West in 476.',
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 155.2',
        names: 'downfall of Rome',
        text: 'For nearly one hundred years previous to the final downfall of Rome, the Huns, one of the wildest of the Scythian tribes, had pressed',
      },
      {
        ref: 'SSP 158.1',
        names: 'extinction of the light of Western Rome',
        text: 'Its fulfillment was the extinction of the light of Western Rome.',
        shares: ['rome'],
      },
      {
        ref: 'SSP 158.2',
        names: 'Nepos',
        text: 'The third from the last was murdered, and his successor, Nepos, was expelled.',
      },
      {
        ref: 'SSP 159.1',
        names: 'Roman Empire of the West was a thing of the past',
        text: 'He reigned fourteen years, from 476 to 490, a. d., but the Roman Empire of the West was a thing of the past.',
        shares: ['rome'],
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 159.2',
        names: '476',
        text: 'With the year 476, which marks the fall of Rome, begins the history of the Middle Ages.',
      },
      {
        ref: 'SSP 160.1',
        names: 'fall of Rome',
        text: 'The fall of Rome was a mighty shaking up of nations, divinely symbolized by the trumpets blown by angels who stand in the presence of God.',
      },
      {
        ref: 'SSP 162.1',
        names: 'overthrow of the Western Empire',
        text: 'The barbarian hordes had spent their strength in the overthrow of the Western Empire, and had, in the course of a few years, laid',
      },
      {
        ref: 'SSP 191.1',
        names: 'fall of the Western Roman Empire',
        text: 'The eighth chapter portrays the fall of the Western Roman Empire.',
        shares: ['rome'],
      },
      {
        ref: 'SSP 192.1',
        names: 'in 476',
        text: 'The barbarians in 476 left Rome in a divided state.',
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 195.2',
        names: 'ruins of the Western Empire',
        text: 'This power was established in Rome in 538 a. d. on the ruins of the Western Empire, and continued until 1798 a. d.',
      },
      {
        ref: 'SSP 296.2',
        names: 'a. d. 476',
        text: 'it. The ten divisions were formed before  a. d. 476. Between a. d. 533, when Justinian published his decree, recognizing the',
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
        ref: 'SSTR 1.2',
        names: 'downfall of Rome',
        text: 'The first decisive step in the downfall of Rome, was the removal of the seat of empire from the west to the east.',
        shares: ['rome'],
      },
      {
        ref: 'SSTR 7.1',
        names: 'destruction of the West',
        text: 'and left the remains of his army to achieve the destruction of the West.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 10.1',
        names: 'destruction of the west',
        text: 'They achieved the destruction of the west.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 13.2',
        names: 'extinction of the',
        text: 'fullness of years and of glory, he beheld the final extinction of the empire of the west.”—Ibid., pp. 203,205.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 14.3',
        names: 'downfall of the Roman',
        text: '“A third angel sounded;—and a third name is associated with the downfall of the Roman empire.',
        shares: ['rome'],
        cites: 'Keith',
      },
      {
        ref: 'SSTR 15.1',
        names: 'fall of the Roman',
        text: 'with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
        shares: ['rome'],
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 23.1',
        names: 'Orestes',
        text: 'Attila,] ‘nine emperors had successively disappeared; and the son of Orestes, a youth recommended only by his beauty, would be the least entitled to',
      },
      {
        ref: 'SSTR 24.2',
        names: 'abolish the office',
        text: 'lasts remaining parts of Roman greatness in Italy, and to abolish the office and the name of the emperor of Rome.',
      },
      {
        ref: 'SSTR 25.2',
        names: 'A. D. 476',
        text: '“‘Extinction of the western empire, A. D. 476 or A. D. 479.',
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSTR 26.1',
        names: 'last emperor',
        text: 'assembly performed, was the acceptance of the resignation of the last emperor of the west, and the abolition of the imperial succession in Italy.',
      },
      {
        ref: 'SSTR 28.2',
        names: 'without an emperor',
        text: '“The calamities of imperial Rome, in its downfall, were told to the very last of them, till Rome 29 was without an emperor, a consul, or a senate.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 29.1',
        names: 'restoration of the western empire',
        text: '“The concluding words of the fourth trumpet imply the future restoration of the western empire.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.1',
        names: 'western empire was extinguished',
        text: '“We have passed the period, in the political history of the world, when the western empire was extinguished; and the way was thereby opened for the exaltation of the papacy.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.3',
        names: 'extinction of the western empire',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 132.2',
        names: 'downfall of Rome',
        text: 'The first decisive step, as has been already remarked, in the downfall of Rome, was the removal of the seat of empire from the west to the east.',
        shares: ['rome'],
      },
      {
        ref: 'PREX2 138.2',
        names: 'destruction of the West',
        text: 'and left the remains of his army to achieve the destruction of the West.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 141.1',
        names: 'destruction of the west',
        text: 'They achieved the destruction of the west.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 144.2',
        names: 'extinction of the',
        text: 'fulness of years and of glory, he beheld the final extinction of the empire of the west.”—[Ibid., pp. 203, 205.]',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 146.1',
        names: 'downfall of the Roman',
        text: 'third angel sounded:—and a third name is associated with the downfall of the Roman empire-The sounding of the trumpets manifestly denotes the order of',
        shares: ['rome'],
        cites: 'Keith',
      },
      {
        ref: 'PREX2 146.2',
        names: 'fall of the Roman',
        text: 'with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
        shares: ['rome'],
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 154.1',
        names: 'Orestes',
        text: 'Attila,) ‘nine emperors had successively disappeared; and the son of Orestes, a youth recommended only by his beauty, would be the least entitled to',
      },
      {
        ref: 'PREX2 155.2',
        names: 'abolish the office',
        text: 'last remaining parts of Roman greatness in Italy, and to abolish the office and the name of emperor of Rome.',
      },
      {
        ref: 'PREX2 156.2',
        names: 'A. D. 476',
        text: '“‘Extinction of the western empire, A. D. 476, or A. D. 479.',
        dated: {
          words: 'A. D. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'PREX2 157.1',
        names: 'last emperor of the West',
        text: 'assembly performed, was the acceptance of the resignation of the last emperor of the West, and the abolition of the imperial succession in Italy.',
      },
      {
        ref: 'PREX2 160.1',
        names: 'without an emperor',
        text: '“The calamities of imperial Rome, in its downfall, were told to the very last of them, till Rome was without an emperor, a consul, or a senate.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.2',
        names: 'restoration of the Western empire',
        text: '“The concluding words of the fourth trumpet imply the future restoration of the Western empire.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 162.1',
        names: 'western empire was extinguished',
        text: '“We have passed the period, in the political history of the world, when the western empire was extinguished; and the way was thereby opened for the exaltation of the papacy.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 162.3',
        names: 'extinction of the western empire',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.18',
        names: 'a. d. 476',
        text: 'extinction of the Western Empire, under Odoacer,  a. d. 476.',
        dated: {
          words: 'a. d. 476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'MWV2 115.3',
        names: 'fall of imperial Rome',
        text: 'the destruction of the Jews and their dispersion, in the fall of imperial Rome, in the overthrow of the Asiatic kingdom, and in the',
        shares: ['rome'],
      },
      {
        ref: 'SOT1 221.3',
        names: 'downfall of Rome',
        text: 'first four trumpets denote the successive events which caused the downfall of Rome, and that the fifth and sixth trumpets, or the first and',
        shares: ['rome'],
      },
      {
        ref: 'SOT1 223.3',
        names: 'finally subverted',
        text: 'The western empire, that of Rome itself, was repeatedly attacked, and finally subverted by the',
      },
      {
        ref: 'SOT1 230.3',
        names: 'destruction of the West',
        text: 'and left the remains of his army to achieve the destruction of the West.',
      },
      {
        ref: 'SOT1 235.3',
        names: 'destruction of the west',
        text: 'They achieved the destruction of the west.',
      },
      {
        ref: 'SOT1 239.3',
        names: 'extinction of the western empire',
        text: 'destruction, preparatory to the sounding of the fourth trumpet, or extinction of the western empire.',
      },
      {
        ref: 'SOT1 244.2',
        names: 'extinction of the',
        text: 'fulness of years and of glory, he beheld the final extinction of the empire of the west.',
      },
      {
        ref: 'SOT1 244.6',
        names: 'downfall of the Roman',
        text: 'A third angel sounded;—and a third name is associated with the downfall of the Roman empire.',
        shares: ['rome'],
      },
      {
        ref: 'SOT1 245.3',
        names: 'fall of the Roman',
        text: 'with those of Alaric and Genseric, in the decline and fall of the Roman empire.',
        shares: ['rome'],
      },
      {
        ref: 'SOT1 253.3',
        names: 'extinction of the western empire',
        text: 'from the first sound of the Gothic trumpet to the extinction of the western empire, the connexion is closely established to the last between',
      },
      {
        ref: 'SOT1 256.6',
        names: 'fall of the imperial power',
        text: 'How, in reference to the fall of the imperial power in Rome, and as affecting kings no less than their subjects, the fact that',
      },
      {
        ref: 'SOT1 257.2',
        names: 'Orestes',
        text: '“ nine emperors had successively disappeared; and the son of Orestes, a youth recommended only by his beauty, would be the least entitled to',
      },
      {
        ref: 'SOT1 258.4',
        names: 'extinction of the western empire',
        text: 'trumpets sounded, and when the time was come for the extinction of the western empire and the fall of Rome, the storm of fire',
      },
      {
        ref: 'SOT1 259.2',
        names: 'abolish the office',
        text: 'last remaining parts of Roman greatness in Italy, and to abolish the office and the name of emperor of Rome.',
      },
      {
        ref: 'SOT1 260.3',
        names: 'downfall and subversion of the western empire',
        text: 'Huns and the death of Attila, is linked to the downfall and subversion of the western empire.',
      },
      {
        ref: 'SOT1 260.4',
        names: 'Orestes',
        text: '“ The two last ambassadors of the Huns, Orestes, a noble subject of the Pannonian province, and Edecon, a valiant chieftain of the tribe',
      },
      {
        ref: 'SOT1 260.5',
        names: 'Orestes',
        text: 'The example of these warriors was imitated by Orestes, the son of Tatullus, and the father of the last Roman emperor of the West.',
      },
      {
        ref: 'SOT1 261.2',
        names: 'Orestes',
        text: 'death of that conqueror restored him to his freedom, and Orestes might honourably refuse either to follow the sons of Attila into the Scythian',
      },
      {
        ref: 'SOT1 262.2',
        names: 'Orestes',
        text: 'Pavia was immediately besieged, the fortifications were stormed, the town was pillaged ; and the tumult could only be appeased by the execution of Orestes.',
      },
      {
        ref: 'SOT1 262.3',
        names: 'The unfortunate Augustus',
        text: 'The unfortunate Augustus was made the instrument of his own disgrace; and he signified his resignation to the SENATE; and that assembly, in their',
      },
      {
        ref: 'SOT1 264.2',
        names: 'last emperor of the West',
        text: 'assembly performed, was the acceptance of the resignation of the last emperor of the West, and the abolition of the imperial succession in Italy.',
      },
      {
        ref: 'SOT1 268.3',
        names: 'without an emperor',
        text: 'told to the very last of them, till Rome was without an emperor, a consul, or a senate. “ Under the exarchs of Ravenna',
      },
      {
        ref: 'SOT1 268.4',
        names: 'restoration of the Western empire',
        text: 'The concluding words of the fourth trumpet imply the future restoration of the Western empire.',
      },
      {
        ref: 'SOT1 269.3',
        names: 'downfall of imperial Rome',
        text: 'The downfall of imperial Rome, closing with the EXTINCTION of the empire, the consulate, and the senate, is, we apprehend, the sole and exclusive theme of the first four trumpets.',
      },
      {
        ref: 'SOT1 271.2',
        names: 'extinction of the imperial power',
        text: 'determinate spot, the fall of the greatest empires, and the extinction of the imperial power of the city of Rome,—are illustrations of the revelation',
      },
      {
        ref: 'SOT1 272.7',
        names: 'western empire was extinguished',
        text: 'period, in the political history of the world, when the western empire was extinguished; and when the way was thereby opened for the exaltation',
      },
      {
        ref: 'SOT1 273.2',
        names: 'fall of Rome',
        text: 'The spiritual supremacy of the pope, it may be remembered, was acknowledged and maintained, after the fall of Rome, by the emperor Justinian.',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 274.3',
        names: 'extinction of the western empire',
        text: 'Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.',
      },
      {
        ref: 'SOT1 305.3',
        names: 'subversion of the western empire',
        text: 'And the first woe on Christendom began, after the subversion of the western empire of Rome, and when all the trumpets that had been',
      },
      {
        ref: 'SOT1 325.2',
        names: 'western empire was extinguished',
        text: 'In each of these instances, as we have previously seen, the Roman empire was partially destroyed ; and under the fourth trumpet the western empire was extinguished.',
      },
      {
        ref: 'SOT1 326.2',
        names: 'extinction of the',
        text: 'The eastern empire, long after the extinction of the western, survived the irruptions of the Saracens; but, after a long period of preparation, it',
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
    ],
    differs: [],
  },
];
