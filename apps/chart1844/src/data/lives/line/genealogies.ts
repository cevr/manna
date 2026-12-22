import type { Genealogy } from './schema.ts';

const kjv = (ref: string, text: string) => ({ ref, text });

/**
 * The two genealogies of Christ, every name in the order of its verse, linked to the life or the reign of the same
 * person. A name with no link has no year in Scripture or in Miller, and carries none.
 */
export const genealogies: ReadonlyArray<Genealogy> = [
  {
    id: 'matthew',
    name: 'The genealogy of Christ by Matthew',
    by: 'Matthew',
    verses: [
      {
        scripture: kjv(
          'Matthew 1:2',
          'Abraham begat Isaac; and Isaac begat Jacob; and Jacob begat Judas and his brethren;',
        ),
        names: [
          { name: 'Abraham', is: 'abraham', person: { to: 'life', id: 'abraham' } },
          { name: 'Isaac', is: 'isaac', person: { to: 'life', id: 'isaac' } },
          { name: 'Jacob', is: 'jacob', person: { to: 'life', id: 'jacob' } },
          { name: 'Judas', is: 'judah' },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:3',
          'And Judas begat Phares and Zara of Thamar; and Phares begat Esrom; and Esrom begat Aram;',
        ),
        names: [
          { name: 'Phares', is: 'pharez' },
          { name: 'Esrom', is: 'hezron' },
          { name: 'Aram', is: 'ram' },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:4',
          'And Aram begat Aminadab; and Aminadab begat Naasson; and Naasson begat Salmon;',
        ),
        names: [
          { name: 'Aminadab', is: 'amminadab' },
          { name: 'Naasson', is: 'nahshon' },
          { name: 'Salmon', is: 'salmon' },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:5',
          'And Salmon begat Booz of Rachab; and Booz begat Obed of Ruth; and Obed begat Jesse;',
        ),
        names: [
          { name: 'Booz', is: 'boaz' },
          { name: 'Obed', is: 'obed' },
          { name: 'Jesse', is: 'jesse' },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:6',
          'And Jesse begat David the king; and David the king begat Solomon of her [that had been the wife] of Urias;',
        ),
        names: [
          { name: 'David', is: 'david', person: { to: 'reign', id: 'reign-david' } },
          { name: 'Solomon', is: 'solomon', person: { to: 'reign', id: 'reign-solomon' } },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:7',
          'And Solomon begat Roboam; and Roboam begat Abia; and Abia begat Asa;',
        ),
        names: [
          { name: 'Roboam', is: 'rehoboam', person: { to: 'reign', id: 'reign-rehoboam' } },
          { name: 'Abia', is: 'abijam', person: { to: 'reign', id: 'reign-abijam' } },
          { name: 'Asa', is: 'asa', person: { to: 'reign', id: 'reign-asa' } },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:8',
          'And Asa begat Josaphat; and Josaphat begat Joram; and Joram begat Ozias;',
        ),
        names: [
          { name: 'Josaphat', is: 'jehoshaphat', person: { to: 'reign', id: 'reign-jehoshaphat' } },
          { name: 'Joram', is: 'joram', person: { to: 'reign', id: 'reign-jehoram' } },
          { name: 'Ozias', is: 'azariah', person: { to: 'reign', id: 'reign-azariah' } },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:9',
          'And Ozias begat Joatham; and Joatham begat Achaz; and Achaz begat Ezekias;',
        ),
        names: [
          { name: 'Joatham', is: 'jotham', person: { to: 'reign', id: 'reign-jotham' } },
          { name: 'Achaz', is: 'ahaz', person: { to: 'reign', id: 'reign-ahaz' } },
          { name: 'Ezekias', is: 'hezekiah', person: { to: 'reign', id: 'reign-hezekiah' } },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:10',
          'And Ezekias begat Manasses; and Manasses begat Amon; and Amon begat Josias;',
        ),
        names: [
          { name: 'Manasses', is: 'manasseh', person: { to: 'reign', id: 'reign-manasseh' } },
          { name: 'Amon', is: 'amon', person: { to: 'reign', id: 'reign-amon' } },
          { name: 'Josias', is: 'josiah', person: { to: 'reign', id: 'reign-josiah' } },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:11',
          'And Josias begat Jechonias and his brethren, about the time they were carried away to Babylon:',
        ),
        names: [
          { name: 'Jechonias', is: 'jehoiachin', person: { to: 'reign', id: 'reign-jehoiachin' } },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:12',
          'And after they were brought to Babylon, Jechonias begat Salathiel; and Salathiel begat Zorobabel;',
        ),
        names: [
          { name: 'Salathiel', is: 'salathiel' },
          { name: 'Zorobabel', is: 'zerubbabel' },
        ],
      },
      {
        scripture: kjv(
          'Matthew 1:13',
          'And Zorobabel begat Abiud; and Abiud begat Eliakim; and Eliakim begat Azor;',
        ),
        names: [{ name: 'Abiud' }, { name: 'Eliakim' }, { name: 'Azor' }],
      },
      {
        scripture: kjv(
          'Matthew 1:14',
          'And Azor begat Sadoc; and Sadoc begat Achim; and Achim begat Eliud;',
        ),
        names: [{ name: 'Sadoc' }, { name: 'Achim' }, { name: 'Eliud' }],
      },
      {
        scripture: kjv(
          'Matthew 1:15',
          'And Eliud begat Eleazar; and Eleazar begat Matthan; and Matthan begat Jacob;',
        ),
        names: [{ name: 'Eleazar' }, { name: 'Matthan' }, { name: 'Jacob' }],
      },
      {
        scripture: kjv(
          'Matthew 1:16',
          'And Jacob begat Joseph the husband of Mary, of whom was born Jesus, who is called Christ.',
        ),
        names: [
          { name: 'Joseph', is: 'joseph' },
          { name: 'Jesus', is: 'jesus', person: { to: 'birth', id: 'christ' } },
        ],
      },
    ],
    divisions: {
      scripture: kjv(
        'Matthew 1:17',
        'So all the generations from Abraham to David [are] fourteen generations; and from David until the carrying away into Babylon [are] fourteen generations; and from the carrying away into Babylon unto Christ [are] fourteen generations.',
      ),
      generations: 14,
      note: 'The verse names David at the end of the first fourteen and the head of the second; the second then ends with Josias, and the third begins with Jechonias, begotten about the time they were carried away.',
      parts: [
        {
          from: { name: 'Abraham', ref: 'Matthew 1:2' },
          to: { name: 'David', ref: 'Matthew 1:6' },
        },
        {
          from: { name: 'David', ref: 'Matthew 1:6' },
          to: { name: 'Josias', ref: 'Matthew 1:10' },
        },
        {
          from: { name: 'Jechonias', ref: 'Matthew 1:11' },
          to: { name: 'Jesus', ref: 'Matthew 1:16' },
        },
      ],
    },
    differs: [
      {
        at: { name: 'Solomon', ref: 'Matthew 1:6' },
        father: 'David',
        son: 'Solomon',
        omits: [],
        note: 'Matthew comes down from David by Solomon, Luke by Nathan, both sons of David by Bathshua.',
        scriptures: [
          kjv('Luke 3:31', 'which was [the son] of Nathan, which was [the son] of David,'),
          kjv(
            '1 Chronicles 3:5',
            'And these were born unto him in Jerusalem; Shimea, and Shobab, and Nathan, and Solomon, four, of Bathshua the daughter of Ammiel:',
          ),
        ],
      },
      {
        at: { name: 'Ozias', ref: 'Matthew 1:8' },
        father: 'Joram',
        son: 'Ozias',
        omits: ['reign-ahaziah', 'reign-joash', 'reign-amaziah'],
        note: "Matthew passes from Joram to Ozias; Chronicles sets Ahaziah, Joash and Amaziah between them, three kings of Miller's table.",
        scriptures: [
          kjv('1 Chronicles 3:11', 'Joram his son, Ahaziah his son, Joash his son,'),
          kjv('1 Chronicles 3:12', 'Amaziah his son, Azariah his son, Jotham his son,'),
        ],
      },
      {
        at: { name: 'Jechonias', ref: 'Matthew 1:11' },
        father: 'Josias',
        son: 'Jechonias',
        omits: ['reign-jehoiakim'],
        note: 'Matthew passes from Josias to Jechonias; Chronicles sets Jehoiakim between them.',
        scriptures: [
          kjv(
            '1 Chronicles 3:15',
            'And the sons of Josiah [were], the firstborn Johanan, the second Jehoiakim, the third Zedekiah, the fourth Shallum.',
          ),
          kjv(
            '1 Chronicles 3:16',
            'And the sons of Jehoiakim: Jeconiah his son, Zedekiah his son.',
          ),
        ],
      },
      {
        at: { name: 'Salathiel', ref: 'Matthew 1:12' },
        father: 'Jechonias',
        son: 'Salathiel',
        omits: [],
        note: 'Matthew has Jechonias beget Salathiel; Chronicles names Assir between them, in words that can be read with Assir or with Jeconiah as the father; Luke makes Salathiel the son of Neri.',
        scriptures: [
          kjv('1 Chronicles 3:17', 'And the sons of Jeconiah; Assir, Salathiel his son,'),
          kjv('Luke 3:27', 'which was [the son] of Salathiel, which was [the son] of Neri,'),
        ],
      },
      {
        at: { name: 'Zorobabel', ref: 'Matthew 1:12' },
        father: 'Salathiel',
        son: 'Zorobabel',
        omits: [],
        note: 'Matthew makes Zorobabel the son of Salathiel, as Luke, Ezra and Haggai do; Chronicles names him a son of Pedaiah.',
        scriptures: [
          kjv(
            'Luke 3:27',
            'which was [the son] of Zorobabel, which was [the son] of Salathiel, which was [the son] of Neri,',
          ),
          kjv('1 Chronicles 3:19', 'And the sons of Pedaiah [were], Zerubbabel, and Shimei'),
          kjv('Ezra 3:2', 'Zerubbabel the son of Shealtiel'),
          kjv('Haggai 1:1', 'Zerubbabel the son of Shealtiel, governor of Judah'),
        ],
      },
      {
        at: { name: 'Abiud', ref: 'Matthew 1:13' },
        father: 'Zorobabel',
        son: 'Abiud',
        omits: [],
        note: 'Matthew goes on from Zorobabel by Abiud, Luke by Rhesa; Chronicles names the children of Zerubbabel, and neither is among them.',
        scriptures: [
          kjv('Luke 3:27', 'which was [the son] of Rhesa, which was [the son] of Zorobabel'),
          kjv(
            '1 Chronicles 3:19',
            'and the sons of Zerubbabel; Meshullam, and Hananiah, and Shelomith their sister:',
          ),
          kjv(
            '1 Chronicles 3:20',
            'And Hashubah, and Ohel, and Berechiah, and Hasadiah, Jushabhesed, five.',
          ),
        ],
      },
      {
        at: { name: 'Joseph', ref: 'Matthew 1:16' },
        father: 'Jacob',
        son: 'Joseph',
        omits: [],
        note: 'Matthew has Jacob beget Joseph; Luke makes Joseph the son of Heli.',
        scriptures: [kjv('Luke 3:23', 'the son of Joseph, which was [the son] of Heli,')],
      },
    ],
  },
  {
    id: 'luke',
    name: 'The genealogy of Christ by Luke',
    by: 'Luke',
    verses: [
      {
        scripture: kjv(
          'Luke 3:23',
          'And Jesus himself began to be about thirty years of age, being (as was supposed) the son of Joseph, which was [the son] of Heli,',
        ),
        names: [
          { name: 'Jesus', is: 'jesus', person: { to: 'birth', id: 'christ' } },
          { name: 'Joseph', is: 'joseph' },
          { name: 'Heli' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:24',
          'Which was [the son] of Matthat, which was [the son] of Levi, which was [the son] of Melchi, which was [the son] of Janna, which was [the son] of Joseph,',
        ),
        names: [
          { name: 'Matthat' },
          { name: 'Levi' },
          { name: 'Melchi' },
          { name: 'Janna' },
          { name: 'Joseph' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:25',
          'Which was [the son] of Mattathias, which was [the son] of Amos, which was [the son] of Naum, which was [the son] of Esli, which was [the son] of Nagge,',
        ),
        names: [
          { name: 'Mattathias' },
          { name: 'Amos' },
          { name: 'Naum' },
          { name: 'Esli' },
          { name: 'Nagge' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:26',
          'Which was [the son] of Maath, which was [the son] of Mattathias, which was [the son] of Semei, which was [the son] of Joseph, which was [the son] of Juda,',
        ),
        names: [
          { name: 'Maath' },
          { name: 'Mattathias' },
          { name: 'Semei' },
          { name: 'Joseph' },
          { name: 'Juda' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:27',
          'Which was [the son] of Joanna, which was [the son] of Rhesa, which was [the son] of Zorobabel, which was [the son] of Salathiel, which was [the son] of Neri,',
        ),
        names: [
          { name: 'Joanna' },
          { name: 'Rhesa' },
          { name: 'Zorobabel', is: 'zerubbabel' },
          { name: 'Salathiel', is: 'salathiel' },
          { name: 'Neri' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:28',
          'Which was [the son] of Melchi, which was [the son] of Addi, which was [the son] of Cosam, which was [the son] of Elmodam, which was [the son] of Er,',
        ),
        names: [
          { name: 'Melchi' },
          { name: 'Addi' },
          { name: 'Cosam' },
          { name: 'Elmodam' },
          { name: 'Er' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:29',
          'Which was [the son] of Jose, which was [the son] of Eliezer, which was [the son] of Jorim, which was [the son] of Matthat, which was [the son] of Levi,',
        ),
        names: [
          { name: 'Jose' },
          { name: 'Eliezer' },
          { name: 'Jorim' },
          { name: 'Matthat' },
          { name: 'Levi' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:30',
          'Which was [the son] of Simeon, which was [the son] of Juda, which was [the son] of Joseph, which was [the son] of Jonan, which was [the son] of Eliakim,',
        ),
        names: [
          { name: 'Simeon' },
          { name: 'Juda' },
          { name: 'Joseph' },
          { name: 'Jonan' },
          { name: 'Eliakim' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:31',
          'Which was [the son] of Melea, which was [the son] of Menan, which was [the son] of Mattatha, which was [the son] of Nathan, which was [the son] of David,',
        ),
        names: [
          { name: 'Melea' },
          { name: 'Menan' },
          { name: 'Mattatha' },
          { name: 'Nathan', is: 'nathan' },
          { name: 'David', is: 'david', person: { to: 'reign', id: 'reign-david' } },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:32',
          'Which was [the son] of Jesse, which was [the son] of Obed, which was [the son] of Booz, which was [the son] of Salmon, which was [the son] of Naasson,',
        ),
        names: [
          { name: 'Jesse', is: 'jesse' },
          { name: 'Obed', is: 'obed' },
          { name: 'Booz', is: 'boaz' },
          { name: 'Salmon', is: 'salmon' },
          { name: 'Naasson', is: 'nahshon' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:33',
          'Which was [the son] of Aminadab, which was [the son] of Aram, which was [the son] of Esrom, which was [the son] of Phares, which was [the son] of Juda,',
        ),
        names: [
          { name: 'Aminadab', is: 'amminadab' },
          { name: 'Aram', is: 'ram' },
          { name: 'Esrom', is: 'hezron' },
          { name: 'Phares', is: 'pharez' },
          { name: 'Juda', is: 'judah' },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:34',
          'Which was [the son] of Jacob, which was [the son] of Isaac, which was [the son] of Abraham, which was [the son] of Thara, which was [the son] of Nachor,',
        ),
        names: [
          { name: 'Jacob', is: 'jacob', person: { to: 'life', id: 'jacob' } },
          { name: 'Isaac', is: 'isaac', person: { to: 'life', id: 'isaac' } },
          { name: 'Abraham', is: 'abraham', person: { to: 'life', id: 'abraham' } },
          { name: 'Thara', is: 'terah', person: { to: 'life', id: 'terah' } },
          { name: 'Nachor', is: 'nahor', person: { to: 'life', id: 'nahor' } },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:35',
          'Which was [the son] of Saruch, which was [the son] of Ragau, which was [the son] of Phalec, which was [the son] of Heber, which was [the son] of Sala,',
        ),
        names: [
          { name: 'Saruch', is: 'serug', person: { to: 'life', id: 'serug' } },
          { name: 'Ragau', is: 'reu', person: { to: 'life', id: 'reu' } },
          { name: 'Phalec', is: 'peleg', person: { to: 'life', id: 'peleg' } },
          { name: 'Heber', is: 'eber', person: { to: 'life', id: 'eber' } },
          { name: 'Sala', is: 'salah', person: { to: 'life', id: 'salah' } },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:36',
          'Which was [the son] of Cainan, which was [the son] of Arphaxad, which was [the son] of Sem, which was [the son] of Noe, which was [the son] of Lamech,',
        ),
        names: [
          { name: 'Cainan' },
          { name: 'Arphaxad', is: 'arphaxad', person: { to: 'life', id: 'arphaxad' } },
          { name: 'Sem', is: 'shem', person: { to: 'life', id: 'shem' } },
          { name: 'Noe', is: 'noah', person: { to: 'life', id: 'noah' } },
          { name: 'Lamech', is: 'lamech', person: { to: 'life', id: 'lamech' } },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:37',
          'Which was [the son] of Mathusala, which was [the son] of Enoch, which was [the son] of Jared, which was [the son] of Maleleel, which was [the son] of Cainan,',
        ),
        names: [
          { name: 'Mathusala', is: 'methuselah', person: { to: 'life', id: 'methuselah' } },
          { name: 'Enoch', is: 'enoch', person: { to: 'life', id: 'enoch' } },
          { name: 'Jared', is: 'jared', person: { to: 'life', id: 'jared' } },
          { name: 'Maleleel', is: 'mahalaleel', person: { to: 'life', id: 'mahalaleel' } },
          { name: 'Cainan', is: 'cainan', person: { to: 'life', id: 'cainan' } },
        ],
      },
      {
        scripture: kjv(
          'Luke 3:38',
          'Which was [the son] of Enos, which was [the son] of Seth, which was [the son] of Adam, which was [the son] of God.',
        ),
        names: [
          { name: 'Enos', is: 'enos', person: { to: 'life', id: 'enos' } },
          { name: 'Seth', is: 'seth', person: { to: 'life', id: 'seth' } },
          { name: 'Adam', is: 'adam', person: { to: 'life', id: 'adam' } },
        ],
      },
    ],
    differs: [
      {
        at: { name: 'Heli', ref: 'Luke 3:23' },
        father: 'Heli',
        son: 'Joseph',
        omits: [],
        note: 'Luke makes Joseph the son of Heli; Matthew has Jacob beget him.',
        scriptures: [kjv('Matthew 1:16', 'And Jacob begat Joseph the husband of Mary')],
      },
      {
        at: { name: 'Rhesa', ref: 'Luke 3:27' },
        father: 'Zorobabel',
        son: 'Rhesa',
        omits: [],
        note: 'Luke has Rhesa for the son of Zorobabel, Matthew Abiud; Chronicles names the children of Zerubbabel, and neither is among them.',
        scriptures: [
          kjv('Matthew 1:13', 'And Zorobabel begat Abiud'),
          kjv(
            '1 Chronicles 3:19',
            'and the sons of Zerubbabel; Meshullam, and Hananiah, and Shelomith their sister:',
          ),
          kjv(
            '1 Chronicles 3:20',
            'And Hashubah, and Ohel, and Berechiah, and Hasadiah, Jushabhesed, five.',
          ),
        ],
      },
      {
        at: { name: 'Zorobabel', ref: 'Luke 3:27' },
        father: 'Salathiel',
        son: 'Zorobabel',
        omits: [],
        note: 'Luke makes Zorobabel the son of Salathiel, as Matthew, Ezra and Haggai do; Chronicles names him a son of Pedaiah.',
        scriptures: [
          kjv('Matthew 1:12', 'and Salathiel begat Zorobabel;'),
          kjv('1 Chronicles 3:19', 'And the sons of Pedaiah [were], Zerubbabel, and Shimei'),
          kjv('Ezra 3:2', 'Zerubbabel the son of Shealtiel'),
          kjv('Haggai 1:1', 'Zerubbabel the son of Shealtiel, governor of Judah'),
        ],
      },
      {
        at: { name: 'Neri', ref: 'Luke 3:27' },
        father: 'Neri',
        son: 'Salathiel',
        omits: [],
        note: 'Luke makes Salathiel the son of Neri; Matthew has Jechonias beget him, and Chronicles sets him among the sons of Jeconiah, after Assir.',
        scriptures: [
          kjv('Matthew 1:12', 'Jechonias begat Salathiel'),
          kjv('1 Chronicles 3:17', 'And the sons of Jeconiah; Assir, Salathiel his son,'),
        ],
      },
      {
        at: { name: 'Nathan', ref: 'Luke 3:31' },
        father: 'David',
        son: 'Nathan',
        omits: [],
        note: 'Luke comes down from David by Nathan, Matthew by Solomon, both sons of David by Bathshua.',
        scriptures: [
          kjv('Matthew 1:6', 'David the king begat Solomon'),
          kjv(
            '1 Chronicles 3:5',
            'And these were born unto him in Jerusalem; Shimea, and Shobab, and Nathan, and Solomon, four, of Bathshua the daughter of Ammiel:',
          ),
        ],
      },
      {
        at: { name: 'Cainan', ref: 'Luke 3:36' },
        father: 'Cainan',
        son: 'Sala',
        omits: [],
        note: 'Luke sets a Cainan between Sala and Arphaxad; Genesis has Arphaxad beget Salah, and the line of lives follows Genesis.',
        scriptures: [
          kjv('Genesis 11:12', 'And Arphaxad lived five and thirty years, and begat Salah:'),
        ],
      },
    ],
  },
];
