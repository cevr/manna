import type { Kin } from './schema.ts';

const kjv = (ref: string, text: string) => ({ ref, text });

/**
 * The persons of the two genealogies whom another book of the Bible names, or who stand in both: how each is called
 * there and in the genealogies, and whom that book gives him for a father. 1 Chronicles 3:17 can be read with Assir
 * or with Jeconiah as the father of Salathiel, and Chronicles and Ezra name two fathers for Zerubbabel: both stand.
 */
export const kin: ReadonlyArray<Kin> = [
  { id: 'adam', called: ['Adam'], fathers: [], scriptures: [] },
  {
    id: 'seth',
    called: ['Seth'],
    fathers: ['Adam'],
    scriptures: [
      kjv(
        'Genesis 5:3',
        'And Adam lived an hundred and thirty years, and begat [a son] in his own likeness, after his image; and called his name Seth:',
      ),
    ],
  },
  {
    id: 'enos',
    called: ['Enos'],
    fathers: ['Seth'],
    scriptures: [kjv('Genesis 5:6', 'And Seth lived an hundred and five years, and begat Enos:')],
  },
  {
    id: 'cainan',
    called: ['Cainan'],
    fathers: ['Enos'],
    scriptures: [kjv('Genesis 5:9', 'And Enos lived ninety years, and begat Cainan:')],
  },
  {
    id: 'mahalaleel',
    called: ['Mahalaleel', 'Maleleel'],
    fathers: ['Cainan'],
    scriptures: [kjv('Genesis 5:12', 'And Cainan lived seventy years, and begat Mahalaleel:')],
  },
  {
    id: 'jared',
    called: ['Jared'],
    fathers: ['Mahalaleel'],
    scriptures: [
      kjv('Genesis 5:15', 'And Mahalaleel lived sixty and five years, and begat Jared:'),
    ],
  },
  {
    id: 'enoch',
    called: ['Enoch'],
    fathers: ['Jared'],
    scriptures: [
      kjv('Genesis 5:18', 'And Jared lived an hundred sixty and two years, and he begat Enoch:'),
    ],
  },
  {
    id: 'methuselah',
    called: ['Methuselah', 'Mathusala'],
    fathers: ['Enoch'],
    scriptures: [
      kjv('Genesis 5:21', 'And Enoch lived sixty and five years, and begat Methuselah:'),
    ],
  },
  {
    id: 'lamech',
    called: ['Lamech'],
    fathers: ['Methuselah'],
    scriptures: [
      kjv(
        'Genesis 5:25',
        'And Methuselah lived an hundred eighty and seven years, and begat Lamech:',
      ),
    ],
  },
  {
    id: 'noah',
    called: ['Noah', 'Noe'],
    fathers: ['Lamech'],
    scriptures: [
      kjv('Genesis 5:28', 'And Lamech lived an hundred eighty and two years, and begat a son:'),
      kjv(
        'Genesis 5:29',
        'And he called his name Noah, saying, This [same] shall comfort us concerning our work and toil of our hands, because of the ground which the LORD hath cursed.',
      ),
    ],
  },
  {
    id: 'shem',
    called: ['Shem', 'Sem'],
    fathers: ['Noah'],
    scriptures: [
      kjv(
        'Genesis 5:32',
        'And Noah was five hundred years old: and Noah begat Shem, Ham, and Japheth.',
      ),
    ],
  },
  {
    id: 'arphaxad',
    called: ['Arphaxad'],
    fathers: ['Shem'],
    scriptures: [
      kjv(
        'Genesis 11:10',
        'These [are] the generations of Shem: Shem [was] an hundred years old, and begat Arphaxad two years after the flood:',
      ),
    ],
  },
  {
    id: 'salah',
    called: ['Salah', 'Sala'],
    fathers: ['Arphaxad'],
    scriptures: [
      kjv('Genesis 11:12', 'And Arphaxad lived five and thirty years, and begat Salah:'),
    ],
  },
  {
    id: 'eber',
    called: ['Eber', 'Heber'],
    fathers: ['Salah'],
    scriptures: [kjv('Genesis 11:14', 'And Salah lived thirty years, and begat Eber:')],
  },
  {
    id: 'peleg',
    called: ['Peleg', 'Phalec'],
    fathers: ['Eber'],
    scriptures: [kjv('Genesis 11:16', 'And Eber lived four and thirty years, and begat Peleg:')],
  },
  {
    id: 'reu',
    called: ['Reu', 'Ragau'],
    fathers: ['Peleg'],
    scriptures: [kjv('Genesis 11:18', 'And Peleg lived thirty years, and begat Reu:')],
  },
  {
    id: 'serug',
    called: ['Serug', 'Saruch'],
    fathers: ['Reu'],
    scriptures: [kjv('Genesis 11:20', 'And Reu lived two and thirty years, and begat Serug:')],
  },
  {
    id: 'nahor',
    called: ['Nahor', 'Nachor'],
    fathers: ['Serug'],
    scriptures: [kjv('Genesis 11:22', 'And Serug lived thirty years, and begat Nahor:')],
  },
  {
    id: 'terah',
    called: ['Terah', 'Thara'],
    fathers: ['Nahor'],
    scriptures: [kjv('Genesis 11:24', 'And Nahor lived nine and twenty years, and begat Terah:')],
  },
  {
    id: 'abraham',
    called: ['Abraham', 'Abram'],
    fathers: ['Terah'],
    scriptures: [
      kjv('Genesis 11:26', 'And Terah lived seventy years, and begat Abram, Nahor, and Haran.'),
      kjv('1 Chronicles 1:27', 'Abram; the same [is] Abraham.'),
    ],
  },
  {
    id: 'isaac',
    called: ['Isaac'],
    fathers: ['Abraham'],
    scriptures: [
      kjv(
        'Genesis 21:3',
        'And Abraham called the name of his son that was born unto him, whom Sarah bare to him, Isaac.',
      ),
    ],
  },
  {
    id: 'jacob',
    called: ['Jacob'],
    fathers: ['Isaac'],
    scriptures: [
      kjv(
        'Genesis 25:26',
        "And after that came his brother out, and his hand took hold on Esau's heel; and his name was called Jacob: and Isaac [was] threescore years old when she bare them.",
      ),
    ],
  },
  {
    id: 'judah',
    called: ['Judah', 'Judas', 'Juda'],
    fathers: ['Jacob'],
    scriptures: [
      kjv(
        'Genesis 35:22',
        "And it came to pass, when Israel dwelt in that land, that Reuben went and lay with Bilhah his father's concubine: and Israel heard [it]. Now the sons of Jacob were twelve:",
      ),
      kjv(
        'Genesis 35:23',
        "The sons of Leah; Reuben, Jacob's firstborn, and Simeon, and Levi, and Judah, and Issachar, and Zebulun:",
      ),
    ],
  },
  {
    id: 'pharez',
    called: ['Pharez', 'Phares'],
    fathers: ['Judah'],
    scriptures: [
      kjv(
        '1 Chronicles 2:4',
        'And Tamar his daughter in law bare him Pharez and Zerah. All the sons of Judah [were] five.',
      ),
    ],
  },
  {
    id: 'hezron',
    called: ['Hezron', 'Esrom'],
    fathers: ['Pharez'],
    scriptures: [
      kjv('Ruth 4:18', 'Now these [are] the generations of Pharez: Pharez begat Hezron,'),
    ],
  },
  {
    id: 'ram',
    called: ['Ram', 'Aram'],
    fathers: ['Hezron'],
    scriptures: [kjv('Ruth 4:19', 'And Hezron begat Ram, and Ram begat Amminadab,')],
  },
  {
    id: 'amminadab',
    called: ['Amminadab', 'Aminadab'],
    fathers: ['Ram'],
    scriptures: [kjv('Ruth 4:19', 'And Hezron begat Ram, and Ram begat Amminadab,')],
  },
  {
    id: 'nahshon',
    called: ['Nahshon', 'Naasson'],
    fathers: ['Amminadab'],
    scriptures: [kjv('Ruth 4:20', 'And Amminadab begat Nahshon, and Nahshon begat Salmon,')],
  },
  {
    id: 'salmon',
    called: ['Salmon'],
    fathers: ['Nahshon'],
    scriptures: [kjv('Ruth 4:20', 'And Amminadab begat Nahshon, and Nahshon begat Salmon,')],
  },
  {
    id: 'boaz',
    called: ['Boaz', 'Booz'],
    fathers: ['Salmon'],
    scriptures: [kjv('Ruth 4:21', 'And Salmon begat Boaz, and Boaz begat Obed,')],
  },
  {
    id: 'obed',
    called: ['Obed'],
    fathers: ['Boaz'],
    scriptures: [kjv('Ruth 4:21', 'And Salmon begat Boaz, and Boaz begat Obed,')],
  },
  {
    id: 'jesse',
    called: ['Jesse'],
    fathers: ['Obed'],
    scriptures: [kjv('Ruth 4:22', 'And Obed begat Jesse, and Jesse begat David.')],
  },
  {
    id: 'david',
    called: ['David'],
    fathers: ['Jesse'],
    scriptures: [kjv('Ruth 4:22', 'And Obed begat Jesse, and Jesse begat David.')],
  },
  {
    id: 'nathan',
    called: ['Nathan'],
    fathers: ['David'],
    scriptures: [
      kjv(
        '2 Samuel 5:13',
        'And David took [him] more concubines and wives out of Jerusalem, after he was come from Hebron: and there were yet sons and daughters born to David.',
      ),
      kjv(
        '2 Samuel 5:14',
        'And these [be] the names of those that were born unto him in Jerusalem; Shammua, and Shobab, and Nathan, and Solomon,',
      ),
    ],
  },
  {
    id: 'solomon',
    called: ['Solomon'],
    fathers: ['David'],
    scriptures: [
      kjv(
        '2 Chronicles 1:1',
        'And Solomon the son of David was strengthened in his kingdom, and the LORD his God [was] with him, and magnified him exceedingly.',
      ),
    ],
  },
  {
    id: 'rehoboam',
    called: ['Rehoboam', 'Roboam'],
    fathers: ['Solomon'],
    scriptures: [
      kjv(
        '1 Chronicles 3:10',
        "And Solomon's son [was] Rehoboam, Abia his son, Asa his son, Jehoshaphat his son,",
      ),
    ],
  },
  {
    id: 'abijam',
    called: ['Abia', 'Abijam'],
    fathers: ['Rehoboam'],
    scriptures: [
      kjv(
        '1 Chronicles 3:10',
        "And Solomon's son [was] Rehoboam, Abia his son, Asa his son, Jehoshaphat his son,",
      ),
      kjv(
        '1 Kings 14:31',
        "And Rehoboam slept with his fathers, and was buried with his fathers in the city of David. And his mother's name [was] Naamah an Ammonitess. And Abijam his son reigned in his stead.",
      ),
    ],
  },
  {
    id: 'asa',
    called: ['Asa'],
    fathers: ['Abia'],
    scriptures: [
      kjv(
        '1 Chronicles 3:10',
        "And Solomon's son [was] Rehoboam, Abia his son, Asa his son, Jehoshaphat his son,",
      ),
    ],
  },
  {
    id: 'jehoshaphat',
    called: ['Jehoshaphat', 'Josaphat'],
    fathers: ['Asa'],
    scriptures: [
      kjv(
        '1 Chronicles 3:10',
        "And Solomon's son [was] Rehoboam, Abia his son, Asa his son, Jehoshaphat his son,",
      ),
    ],
  },
  {
    id: 'joram',
    called: ['Joram', 'Jehoram'],
    fathers: ['Jehoshaphat'],
    scriptures: [
      kjv(
        '1 Chronicles 3:10',
        "And Solomon's son [was] Rehoboam, Abia his son, Asa his son, Jehoshaphat his son,",
      ),
      kjv('1 Chronicles 3:11', 'Joram his son, Ahaziah his son, Joash his son,'),
    ],
  },
  {
    id: 'azariah',
    called: ['Azariah', 'Uzziah', 'Ozias'],
    fathers: ['Amaziah'],
    scriptures: [
      kjv('1 Chronicles 3:12', 'Amaziah his son, Azariah his son, Jotham his son,'),
      kjv(
        '2 Chronicles 26:1',
        'Then all the people of Judah took Uzziah, who [was] sixteen years old, and made him king in the room of his father Amaziah.',
      ),
    ],
  },
  {
    id: 'jotham',
    called: ['Jotham', 'Joatham'],
    fathers: ['Azariah'],
    scriptures: [kjv('1 Chronicles 3:12', 'Amaziah his son, Azariah his son, Jotham his son,')],
  },
  {
    id: 'ahaz',
    called: ['Ahaz', 'Achaz'],
    fathers: ['Jotham'],
    scriptures: [
      kjv('1 Chronicles 3:12', 'Amaziah his son, Azariah his son, Jotham his son,'),
      kjv('1 Chronicles 3:13', 'Ahaz his son, Hezekiah his son, Manasseh his son,'),
    ],
  },
  {
    id: 'hezekiah',
    called: ['Hezekiah', 'Ezekias'],
    fathers: ['Ahaz'],
    scriptures: [kjv('1 Chronicles 3:13', 'Ahaz his son, Hezekiah his son, Manasseh his son,')],
  },
  {
    id: 'manasseh',
    called: ['Manasseh', 'Manasses'],
    fathers: ['Hezekiah'],
    scriptures: [kjv('1 Chronicles 3:13', 'Ahaz his son, Hezekiah his son, Manasseh his son,')],
  },
  {
    id: 'amon',
    called: ['Amon'],
    fathers: ['Manasseh'],
    scriptures: [
      kjv('1 Chronicles 3:13', 'Ahaz his son, Hezekiah his son, Manasseh his son,'),
      kjv('1 Chronicles 3:14', 'Amon his son, Josiah his son.'),
    ],
  },
  {
    id: 'josiah',
    called: ['Josiah', 'Josias'],
    fathers: ['Amon'],
    scriptures: [kjv('1 Chronicles 3:14', 'Amon his son, Josiah his son.')],
  },
  {
    id: 'jehoiachin',
    called: ['Jeconiah', 'Jehoiachin', 'Jechonias'],
    fathers: ['Jehoiakim'],
    scriptures: [
      kjv('1 Chronicles 3:16', 'And the sons of Jehoiakim: Jeconiah his son, Zedekiah his son.'),
      kjv(
        '2 Kings 24:6',
        'So Jehoiakim slept with his fathers: and Jehoiachin his son reigned in his stead.',
      ),
    ],
  },
  {
    id: 'salathiel',
    called: ['Salathiel', 'Shealtiel'],
    fathers: ['Assir', 'Jeconiah'],
    scriptures: [kjv('1 Chronicles 3:17', 'And the sons of Jeconiah; Assir, Salathiel his son,')],
  },
  {
    id: 'zerubbabel',
    called: ['Zerubbabel', 'Zorobabel'],
    fathers: ['Pedaiah', 'Shealtiel'],
    scriptures: [
      kjv('1 Chronicles 3:19', 'And the sons of Pedaiah [were], Zerubbabel, and Shimei'),
      kjv('Ezra 3:2', 'Zerubbabel the son of Shealtiel'),
    ],
  },
  { id: 'joseph', called: ['Joseph'], fathers: [], scriptures: [] },
  { id: 'jesus', called: ['Jesus'], fathers: [], scriptures: [] },
];
