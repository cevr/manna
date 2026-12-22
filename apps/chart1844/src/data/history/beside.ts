/** Words of the paragraphs in which a record's name stands directly beside another capitalised word, or hangs on one by "of", and why they still name that record. */
export interface Beside {
  readonly record: string;
  readonly words: ReadonlyArray<string>;
  readonly why: string;
}

/**
 * Every such pair of the data, each read in its paragraph. A name directly beside another capitalised word is most
 * often part of a longer name (New England, the Tennessee Baptist, Charles Beecher), so one that is not listed here
 * names no one until it has been read. So is a name that hangs on a capitalised word by "of" (the Church of England, a
 * book's Sketches of Persia) or on "one", "another" or "a certain" (one Wesley, a grocer).
 */
export const reviewedBesides: ReadonlyArray<Beside> = [
  {
    record: 'adventist-work',
    words: ['Review and Herald Office', 'Review and Herald Publishing'],
    why: 'the publishing house under its full name',
  },
  {
    record: 'albigenses',
    words: ['Pope Innocent III'],
    why: 'the pope who sent the crusade against them',
  },
  {
    record: 'american-expansion',
    words: ['States added nearly two million square'],
    why: 'the lands the States added',
  },
  {
    record: 'american-revolution',
    words: ['Governor Pownal'],
    why: 'the governor whose forecast of the new empire the writer gives',
  },
  {
    record: 'anti-slavery-1840',
    words: ['World’s Anti-Slavery Convention', 'World’s AntiSlavery Convention'],
    why: 'the convention under its full name',
  },
  {
    record: 'arianism',
    words: ['Arian Ostrogoths'],
    why: 'the creed of that people',
  },
  {
    record: 'augustus',
    words: ['Augustus Caesar', 'Augustus Cæsar', 'Cæsar Augustus'],
    why: 'his own title beside his name',
  },
  {
    record: 'babylon',
    words: ['Babylon God'],
    why: 'a new clause opens after the city',
  },
  {
    record: 'babylon',
    words: ['Babylon-Babylon'],
    why: "the city's own name twice over",
  },
  {
    record: 'babylon-falls-539',
    words: ['Persian forces met in open battle', 'Persians started toward Babylon'],
    why: 'the army that took the city, on its way there',
  },
  {
    record: 'babylon-falls-539',
    words: ['River Euphrates'],
    why: 'the river Cyrus turned aside to take the city',
  },
  {
    record: 'basilius-483',
    words: ['Pope Simplicius'],
    why: 'the pope at whose death Basilius acted',
  },
  {
    record: 'belshazzar',
    words: ['King Belshazzar'],
    why: 'his title',
  },
  {
    record: 'bible-societies',
    words: ['American Bible Society', 'British Bible Society'],
    why: 'the two societies by their country',
  },
  {
    record: 'bunyan',
    words: ['John Bunyan'],
    why: 'his first name',
  },
  {
    record: 'cagliostro',
    words: ['Count Cagliostro'],
    why: 'his title',
  },
  {
    record: 'constantinople',
    words: ['Constantinople Aug', 'Constantinople Depart'],
    why: 'the place a letter is dated from',
  },
  {
    record: 'cyrus',
    words: ['King Cyrus'],
    why: 'his title',
  },
  {
    record: 'dark-day-1780',
    words: ['Mr. Tenney'],
    why: 'the witness of the dark day, after his title',
  },
  {
    record: 'deacozes-1449',
    words: ['Commenced July 27, 1449', 'Sultan Amurath'],
    why: 'the consent the last emperor asked, and its year',
  },
  {
    record: 'decree-artaxerxes-457',
    words: ['Artaxerxes B. C. 457'],
    why: 'the king and the year of the decree',
  },
  {
    record: 'discovery-of-america',
    words: ['Western Hemisphere was discovered'],
    why: 'the discovery itself',
  },
  {
    record: 'england',
    words: ['Divers English Puritans'],
    why: 'the Puritans of England, after the word for several',
  },
  {
    record: 'english-martyrs',
    words: ['John Hooper', 'Thomas Cranmer'],
    why: 'his first name',
  },
  {
    record: 'euphrates-sultanies',
    words: ['FOUR sultanies', 'Turkish sultanies'],
    why: 'the four sultanies by their people or their number',
  },
  {
    record: 'evolution-agnosticism',
    words: ['Christian evolutionist'],
    why: "Beecher's word for himself as a believer in evolution",
  },
  {
    record: 'fall-of-the-west-476',
    words: ['Pagan Rome fell'],
    why: 'the fall itself',
  },
  {
    record: 'fall-of-the-west-476',
    words: ['West in 476'],
    why: 'the western empire and the year it fell',
  },
  {
    record: 'finney-revivals',
    words: ['President Finney', 'Professor Finney'],
    why: 'his office at Oberlin',
  },
  {
    record: 'french-leave-egypt',
    words: ['General Kleber'],
    why: 'his rank',
  },
  {
    record: 'goths',
    words: ['Arian Goths', 'Northern Goths'],
    why: 'the people and their creed or their home',
  },
  {
    record: 'granicus',
    words: ['River Granicus'],
    why: 'the river the battle has its name from',
  },
  {
    record: 'grecia',
    words: ['Greece Persia'],
    why: 'a comma is lost: two powers in a list',
  },
  {
    record: 'gunpowder',
    words: ['Ottoman artillery'],
    why: 'the guns of the siege of 1453',
  },
  {
    record: 'huss',
    words: ['John Huss'],
    why: 'his first name',
  },
  {
    record: 'islam',
    words: ['Fanatical Moslems', 'Mahometan Religion'],
    why: 'the religion or its people under its name',
  },
  {
    record: 'islam',
    words: ['Mohammedan Independence'],
    why: 'the power of the religion the sentence speaks of',
  },
  {
    record: 'jesuits',
    words: ['Spanish Jesuit'],
    why: "Lacunza's order, after his country",
  },
  {
    record: 'joseph-wolff',
    words: ['Dr. Joseph Wolff'],
    why: 'his title',
  },
  {
    record: 'julius-caesar',
    words: ['Julius Cæsar'],
    why: 'his first name',
  },
  {
    record: 'justinian-decree-533',
    words: ['Justinian decreed the pope to be the head', 'THE HEAD OF ALL THE HOLT'],
    why: 'the words of the decree',
  },
  {
    record: 'luther',
    words: ['Martin Luther'],
    why: 'his first name',
  },
  {
    record: 'mehmed-ii',
    words: ['April 1453'],
    why: 'the month his siege began',
  },
  {
    record: 'mehmed-ii',
    words: ['downfall of the Greek Empire'],
    why: 'the fall of Constantinople to him',
  },
  {
    record: 'mehmed-ii',
    words: ['Mahomet II'],
    why: 'his number',
  },
  {
    record: 'melanchthon',
    words: ['Philip Melanchthon'],
    why: 'his first name',
  },
  {
    record: 'millerite-movement',
    words: ['Brother Miller’s'],
    why: 'the title the brethren gave him',
  },
  {
    record: 'mongols',
    words: ['Mogul Tartars'],
    why: 'one people under two of its names',
  },
  {
    record: 'moody',
    words: ['L. Moody'],
    why: 'the initial of his name',
  },
  {
    record: 'murad-ii',
    words: ['Sultan Amurath'],
    why: 'Murad II under his title',
  },
  {
    record: 'napoleon',
    words: ['Napoleon Bonaparte'],
    why: 'his family name',
  },
  {
    record: 'national-reform',
    words: ['National Reform Association'],
    why: 'the association under its full name',
  },
  {
    record: 'nebuchadnezzar-ii',
    words: ['King Nebuchadnezzar'],
    why: 'his title',
  },
  {
    record: 'oglethorpe',
    words: ['General Oglethorpe'],
    why: 'his rank',
  },
  {
    record: 'osman-1299',
    words: ['Commencing July 27, 1299', 'Gibbon 1299'],
    why: 'the date of his invasion; the word before opens the sentence or gives the source',
  },
  {
    record: 'ostrogoths',
    words: ['Arian Ostrogoths'],
    why: 'the people and their creed',
  },
  {
    record: 'ottoman-debt',
    words: ['bankrupt Porte'],
    why: 'the Ottoman government and its debt',
  },
  {
    record: 'ottoman-empire',
    words: ['European Turkey'],
    why: 'the part of the empire in Europe',
  },
  {
    record: 'ottoman-empire',
    words: [
      'Ottoman Empire',
      'Ottoman Independence',
      'Ottoman Plenipotentiary',
      'Ottoman Supremacy',
      'Ottoman Turks',
    ],
    why: 'the power under its own name',
  },
  {
    record: 'ottoman-empire',
    words: ['River Euphrates'],
    why: 'the river the writer reads as the Turkish power',
  },
  {
    record: 'ottoman-empire',
    words: ['Sultan Amurath'],
    why: 'its ruler under his title',
  },
  {
    record: 'ottoman-empire',
    words: ['Turkish Sultan'],
    why: 'its ruler',
  },
  {
    record: 'pagan-persecutions',
    words: ['this persecution St'],
    why: 'a new clause opens with St. Paul',
  },
  {
    record: 'papacy',
    words: [
      'American Catholic Church',
      'Catholic Church',
      'Roman Catholic Church',
      'Roman Catholicism',
    ],
    why: 'the church of the popes under its name',
  },
  {
    record: 'papacy',
    words: ['Catholic Babylon'],
    why: "the writer's figure for the papal church",
  },
  {
    record: 'papacy',
    words: ['Papal Rome', 'Rome Papal', 'papal Roman', 'papal Rome'],
    why: "the writers' name for Rome under the popes",
  },
  {
    record: 'papacy',
    words: ['papal Sabbath'],
    why: 'the day the writer lays to the papacy',
  },
  {
    record: 'papacy',
    words: ['Pope Eugenius', 'Pope Gelasius', 'Pope Pius', 'Pope Sylverius'],
    why: 'a pope under his title and name',
  },
  {
    record: 'papacy',
    words: ['Roman pontiffs'],
    why: 'the popes under another title',
  },
  {
    record: 'papacy-restored-1800',
    words: ['Pope Pius VII'],
    why: 'the pope chosen in 1800, under his title',
  },
  {
    record: 'protestant-churches',
    words: ['Methodist Episcopal Church'],
    why: 'a church body under its full name',
  },
  {
    record: 'protestant-churches',
    words: ['Second Presbyterian'],
    why: 'a church of that body, by its number',
  },
  {
    record: 'protestantism',
    words: ['Protestant Church'],
    why: 'the churches of the Reformation as one',
  },
  {
    record: 'quakers-puritans',
    words: ['English Puritans'],
    why: 'the Puritans, after their country',
  },
  {
    record: 'reformation',
    words: ['Counter-Reformation'],
    why: 'the movement against it, named from it',
  },
  {
    record: 'reformation',
    words: ['Eminent Reformers', 'Protestant reformers'],
    why: 'the men of the Reformation',
  },
  {
    record: 'roman-jewish-league',
    words: ['Jewish league'],
    why: 'the league of the Jews with Rome',
  },
  {
    record: 'roman-jewish-league',
    words: ['League B. C. 161'],
    why: 'the league and its year',
  },
  {
    record: 'roman-senate-ends',
    words: ['Roman consulship', 'Roman consulship EXTINGUISHED'],
    why: 'the office whose end the record tells',
  },
  {
    record: 'rome',
    words: ['fourth beast Daniel'],
    why: 'the writer Daniel follows the phrase; his fourth beast is Rome',
  },
  {
    record: 'rome',
    words: ['Pagan Rome'],
    why: "the writers' name for the empire before the papacy",
  },
  {
    record: 'rome',
    words: ['Roman Consul', 'Roman Consulship'],
    why: 'a consul is an office of the Roman state',
  },
  {
    record: 'rome',
    words: ['Roman Emperor'],
    why: 'the ruler of the Roman state',
  },
  {
    record: 'rome',
    words: ['Roman Empire', 'Western Roman Empire'],
    why: 'the state under its full name',
  },
  {
    record: 'rome',
    words: ['Roman Senate'],
    why: 'the senate is the body of the Roman state',
  },
  {
    record: 'rome',
    words: ['Rome Dec'],
    why: 'a date follows the city: Belisarius entered it in December',
  },
  {
    record: 'rome',
    words: ['Rome Pagan'],
    why: "the book's name for the empire before the papacy",
  },
  {
    record: 'rome',
    words: ['Rome Papal'],
    why: 'the paragraph sets the empire beside its papal successor',
  },
  {
    record: 'rome',
    words: ['Western Rome'],
    why: 'the western half of the Roman empire',
  },
  {
    record: 'russia',
    words: ['Russian Greek'],
    why: 'the state church of Russia',
  },
  {
    record: 'saracens',
    words: ['Arabian Caliphs', 'Arabian Emirs', 'Arabian Prophet'],
    why: "the Arabs' power, its prophet, its caliphs or its emirs",
  },
  {
    record: 'saracens',
    words: ['caliph Abubeker'],
    why: 'the first of the Saracen caliphs',
  },
  {
    record: 'sasanian-empire',
    words: ['Persian Empire'],
    why: 'Chosroes was the head of this later Persian empire',
  },
  {
    record: 'seat-of-empire-330',
    words: ['Constantine removed his capital from Rome to Constantinople'],
    why: 'the removal itself',
  },
  {
    record: 'sejanus',
    words: ['AElius Sejanus'],
    why: 'his first name',
  },
  {
    record: 'seleucids',
    words: ['Greco-Syriac division', 'Greco-Syriac kings'],
    why: "the writer's word for the Greek kingdom of Syria",
  },
  {
    record: 'seleucus-ii',
    words: ['Antiochus Callinicus'],
    why: "the writer's name for Seleucus II Callinicus",
  },
  {
    record: 'seljuk-sultans',
    words: ['February 1057'],
    why: 'the date the Seljuk came to Bagdad by that count',
  },
  {
    record: 'seljuk-sultans',
    words: ['Turkish Sultan'],
    why: 'the first investiture of the Seljuk Tughril by the caliph',
  },
  {
    record: 'servetus',
    words: ['Michael Servetus'],
    why: 'his first name',
  },
  {
    record: 'smerdis',
    words: ['Pseudo-Smerdis'],
    why: 'the usurper under the name historians give him',
  },
  {
    record: 'sunday-europe',
    words: ['M. Barthélemy Saint', 'Working-man’s Lord’s-day Rest'],
    why: 'a Sunday society in England and a senator on the Sunday laws of France',
  },
  {
    record: 'syria-province',
    words: ['Rome conquered Syria'],
    why: 'the conquest that made it a province',
  },
  {
    record: 'theodoric',
    words: ['King Theodoric'],
    why: 'his title',
  },
  {
    record: 'tiberius',
    words: ['Tiberius Caesar'],
    why: 'his own title',
  },
  {
    record: 'tyndale',
    words: ['William Tyndale'],
    why: 'his first name',
  },
  {
    record: 'united-states',
    words: ['United States Congress', 'United States Senate'],
    why: 'a body of that state',
  },
  {
    record: 'vandal-war-533',
    words: ['Justinian granted a triumph to Belisarius'],
    why: 'the triumph that closed the war',
  },
  {
    record: 'vandals',
    words: ['Arian Vandals'],
    why: 'the people and their creed',
  },
  {
    record: 'vespasian',
    words: ['Vespasian’s Temple'],
    why: 'the temple he built',
  },
  {
    record: 'wesley',
    words: ['Charles Wesley', 'John Wesley'],
    why: 'the brothers who began Methodism, by first name',
  },
  {
    record: 'wesley',
    words: ['Wesleyan Methodist'],
    why: 'the body named from him',
  },
  {
    record: 'whitefield',
    words: ['George Whitefield'],
    why: 'his first name',
  },
  {
    record: 'xerxes-invades-greece',
    words: ['Xerxes crossed the Hellespont'],
    why: 'the crossing that opened the invasion',
  },
  {
    record: 'zwingli',
    words: ['Ulric Zwingli'],
    why: 'his first name',
  },
  { record: 'susa', words: ['Hebrews of Shushan'], why: 'the Jews of the city itself' },
  { record: 'rome', words: ['Dukedom of Rome'], why: 'the city as the seat of the dukedom' },
  { record: 'rome', words: ['Divisions of Rome'], why: 'the empire that was divided' },
  {
    record: 'nebuchadnezzar-ii',
    words: ['Babylon of Nebuchadnezzar'],
    why: 'the city as he ruled it',
  },
  { record: 'grecia', words: ['V of Macedon'], why: 'the kingdom Philip ruled' },
  { record: 'patmos', words: ['Isle of Patmos'], why: 'the island under its full name' },
  { record: 'sasanian-empire', words: ['Chosroes of Persia'], why: 'the empire its king ruled' },
  { record: 'franks', words: ['Duke of the Franks'], why: 'the people their duke ruled' },
  {
    record: 'constantinople',
    words: ['John of Constantinople'],
    why: 'the city as the see of its patriarch',
  },
  {
    record: 'constantinople',
    words: ['another Constantinople'],
    why: 'the city itself, to which the writer likens Carthage',
  },
  {
    record: 'byzantine-empire',
    words: ['Italy of Greek scholars'],
    why: 'the scholars of the empire; Italy is where they went',
  },
  { record: 'ravenna', words: ['Exarch of Ravenna'], why: 'the city as the seat of the exarch' },
  { record: 'france', words: ['Convention of France'], why: 'the body that ruled the country' },
  {
    record: 'first-crusade',
    words: ['one crusade'],
    why: 'the word counts the crusades and is no person’s name',
  },
  {
    record: 'ottoman-empire',
    words: ['Waning of the Ottoman'],
    why: 'an article whose subject is the empire itself',
  },
  {
    record: 'orhan',
    words: ['another Tamerlane'],
    why: 'Tamerlane himself, whose victory had put off the fall of the city',
  },
  { record: 'calvin', words: ['Protestants of Geneva'], why: 'the Protestants whom he led there' },
  {
    record: 'reformation',
    words: ['Star of the Reformation'],
    why: 'a title of Wycliffe that names the Reformation itself',
  },
  {
    record: 'st-bartholomew-1572',
    words: ['Massacre of St. Bartholomew'],
    why: 'the event under its full name',
  },
  {
    record: 'united-states',
    words: ['Constitution of the United States'],
    why: 'the law of that state',
  },
  {
    record: 'united-states',
    words: ['States of the American Union'],
    why: 'the state by its member states',
  },
  { record: 'united-states', words: ['Territory of the Union'], why: 'the state by its lands' },
  {
    record: 'united-states',
    words: ['Congress of the United States'],
    why: 'a body of that state',
  },
  {
    record: 'dark-day-1780',
    words: ['one dark day'],
    why: 'the word counts the dark days of the past, of which that of 1780 is the one the writers date',
  },
  {
    record: 'rome-1870',
    words: ['Rome of the loss of civil power'],
    why: 'what was lost is said to be lost to Rome; the phrase is the event itself',
  },
];
