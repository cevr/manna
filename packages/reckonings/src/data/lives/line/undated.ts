import type { Undated } from './schema.ts';

const kjv = (ref: string, text: string) => ({ ref, text });

/**
 * The prophets, and the judges and rival kings Miller's table has no row for: persons the text ties to a reign
 * but gives no year. They carry no year of the axis.
 */
export const undated: ReadonlyArray<Undated> = [
  {
    id: 'judge-shamgar',
    name: 'Shamgar',
    role: 'judge',
    who: 'Shamgar the son of Anath slays six hundred Philistines with an ox goad, and delivers Israel.',
    under: [
      {
        reign: 'reign-ehud',
        as: 'Ehud',
        scriptures: [
          kjv(
            'Judges 3:15',
            'But when the children of Israel cried unto the LORD, the LORD raised them up a deliverer, Ehud the son of Gera, a Benjamite, a man lefthanded',
          ),
          kjv(
            'Judges 3:31',
            'And after him was Shamgar the son of Anath, which slew of the Philistines six hundred men with an ox goad: and he also delivered Israel.',
          ),
          kjv(
            'Judges 4:1',
            'And the children of Israel again did evil in the sight of the LORD, when Ehud was dead.',
          ),
        ],
      },
    ],
    note: "The verse sets him after Ehud and gives no years; Miller's table has no row for him.",
    scriptures: [],
  },
  {
    id: 'judge-samson',
    name: 'Samson',
    role: 'judge',
    who: 'Samson judges Israel in the days of the Philistines.',
    under: [
      {
        reign: 'reign-philistines',
        as: 'Philistines',
        scriptures: [
          kjv(
            'Judges 13:1',
            'and the LORD delivered them into the hand of the Philistines forty years.',
          ),
          kjv('Judges 15:20', 'And he judged Israel in the days of the Philistines twenty years.'),
        ],
      },
    ],
    years: 20,
    note: "His twenty years lie somewhere inside Miller's row of forty under the Philistines; no verse says where.",
    scriptures: [kjv('Judges 13:24', 'And the woman bare a son, and called his name Samson')],
  },
  {
    id: 'rival-ish-bosheth',
    name: 'Ishbosheth',
    role: 'rival',
    who: 'Ishbosheth, the son of Saul, reigns over Israel while the house of Judah follows David.',
    under: [
      {
        reign: 'reign-david',
        as: 'David',
        scriptures: [
          kjv(
            '2 Samuel 2:10',
            "Ishbosheth Saul's son [was] forty years old when he began to reign over Israel, and reigned two years. But the house of Judah followed David.",
          ),
        ],
      },
    ],
    years: 2,
    note: 'His two years lie inside the seven years and six months of David in Hebron; no verse says where they begin.',
    scriptures: [],
  },
  {
    id: 'rival-tibni',
    name: 'Tibni',
    role: 'rival',
    who: 'Half of the people follow Tibni the son of Ginath, to make him king, and half follow Omri.',
    under: [
      {
        reign: 'reign-omri-of-israel',
        as: 'Omri',
        scriptures: [
          kjv(
            '1 Kings 16:21',
            'Then were the people of Israel divided into two parts: half of the people followed Tibni the son of Ginath, to make him king; and half followed Omri.',
          ),
          kjv(
            '1 Kings 16:22',
            'But the people that followed Omri prevailed against the people that followed Tibni the son of Ginath: so Tibni died, and Omri reigned.',
          ),
        ],
      },
    ],
    note: 'No verse says how long he was followed.',
    scriptures: [],
  },
  {
    id: 'prophet-nathan',
    name: 'Nathan',
    role: 'prophet',
    who: 'Nathan the prophet is sent to David, and with Zadok the priest anoints Solomon.',
    under: [
      {
        reign: 'reign-david',
        as: 'David',
        scriptures: [kjv('2 Samuel 12:1', 'And the LORD sent Nathan unto David.')],
      },
      {
        reign: 'reign-solomon',
        as: 'Solomon',
        scriptures: [
          kjv(
            '1 Kings 1:45',
            'And Zadok the priest and Nathan the prophet have anointed him king in Gihon',
          ),
          kjv(
            '1 Kings 1:39',
            'And Zadok the priest took an horn of oil out of the tabernacle, and anointed Solomon.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-gad',
    name: 'Gad',
    role: 'prophet',
    who: 'The prophet Gad is the seer of David.',
    under: [
      {
        reign: 'reign-david',
        as: 'David',
        scriptures: [
          kjv(
            '2 Samuel 24:11',
            "For when David was up in the morning, the word of the LORD came unto the prophet Gad, David's seer, saying,",
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-asaph',
    name: 'Asaph',
    role: 'prophet',
    who: 'Asaph the seer prophesies according to the order of the king, in the days of David.',
    under: [
      {
        reign: 'reign-david',
        as: 'David',
        scriptures: [
          kjv(
            '1 Chronicles 25:1',
            'Moreover David and the captains of the host separated to the service of the sons of Asaph, and of Heman, and of Jeduthun, who should prophesy with harps, with psalteries, and with cymbals:',
          ),
          kjv(
            '1 Chronicles 25:2',
            'the sons of Asaph under the hands of Asaph, which prophesied according to the order of the king.',
          ),
        ],
      },
    ],
    scriptures: [kjv('2 Chronicles 29:30', 'with the words of David, and of Asaph the seer.')],
  },
  {
    id: 'prophet-heman',
    name: 'Heman',
    role: 'prophet',
    who: "Heman is the king's seer in the words of God, in the days of David.",
    under: [
      {
        reign: 'reign-david',
        as: 'David',
        scriptures: [
          kjv(
            '1 Chronicles 25:1',
            'Moreover David and the captains of the host separated to the service of the sons of Asaph, and of Heman, and of Jeduthun, who should prophesy with harps, with psalteries, and with cymbals:',
          ),
          kjv(
            '1 Chronicles 25:5',
            "All these [were] the sons of Heman the king's seer in the words of God, to lift up the horn. And God gave to Heman fourteen sons and three daughters.",
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-jeduthun',
    name: 'Jeduthun',
    role: 'prophet',
    who: "Jeduthun, the king's seer, prophesies with a harp, in the days of David.",
    under: [
      {
        reign: 'reign-david',
        as: 'David',
        scriptures: [
          kjv(
            '1 Chronicles 25:1',
            'Moreover David and the captains of the host separated to the service of the sons of Asaph, and of Heman, and of Jeduthun, who should prophesy with harps, with psalteries, and with cymbals:',
          ),
          kjv(
            '1 Chronicles 25:3',
            'under the hands of their father Jeduthun, who prophesied with a harp, to give thanks and to praise the LORD.',
          ),
          kjv(
            '2 Chronicles 35:15',
            "according to the commandment of David, and Asaph, and Heman, and Jeduthun the king's seer;",
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-ahijah',
    name: 'Ahijah the Shilonite',
    role: 'prophet',
    who: 'Ahijah the Shilonite, the prophet, tells Jeroboam that he should be king.',
    under: [
      {
        reign: 'reign-solomon',
        as: 'Solomon',
        scriptures: [
          kjv(
            '2 Chronicles 9:29',
            'Now the rest of the acts of Solomon, first and last, [are] they not written in the book of Nathan the prophet, and in the prophecy of Ahijah the Shilonite, and in the visions of Iddo the seer against Jeroboam the son of Nebat?',
          ),
        ],
      },
      {
        reign: 'reign-jeroboam-of-israel',
        as: 'Jeroboam',
        scriptures: [
          kjv(
            '1 Kings 12:15',
            'Wherefore the king hearkened not unto the people; for the cause was from the LORD, that he might perform his saying, which the LORD spake by Ahijah the Shilonite unto Jeroboam the son of Nebat.',
          ),
          kjv(
            '1 Kings 14:2',
            'And Jeroboam said to his wife, Arise, I pray thee, and disguise thyself, that thou be not known to be the wife of Jeroboam; and get thee to Shiloh: behold, there [is] Ahijah the prophet, which told me that [I should be] king over this people.',
          ),
          kjv('1 Kings 11:29', 'the prophet Ahijah the Shilonite found him in the way'),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-shemaiah',
    name: 'Shemaiah',
    role: 'prophet',
    who: 'The word of God comes to Shemaiah the man of God, to speak to Rehoboam.',
    under: [
      {
        reign: 'reign-rehoboam',
        as: 'Rehoboam',
        scriptures: [
          kjv('1 Kings 12:22', 'But the word of God came unto Shemaiah the man of God, saying,'),
          kjv(
            '1 Kings 12:23',
            'Speak unto Rehoboam, the son of Solomon, king of Judah, and unto all the house of Judah and Benjamin, and to the remnant of the people, saying,',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-iddo',
    name: 'Iddo',
    role: 'prophet',
    who: 'Iddo the seer has visions against Jeroboam, and writes of the acts of Rehoboam and Abijah.',
    under: [
      {
        reign: 'reign-jeroboam-of-israel',
        as: 'Jeroboam',
        scriptures: [
          kjv(
            '2 Chronicles 9:29',
            'Now the rest of the acts of Solomon, first and last, [are] they not written in the book of Nathan the prophet, and in the prophecy of Ahijah the Shilonite, and in the visions of Iddo the seer against Jeroboam the son of Nebat?',
          ),
        ],
      },
      {
        reign: 'reign-solomon',
        as: 'Solomon',
        scriptures: [
          kjv(
            '2 Chronicles 9:29',
            'Now the rest of the acts of Solomon, first and last, [are] they not written in the book of Nathan the prophet, and in the prophecy of Ahijah the Shilonite, and in the visions of Iddo the seer against Jeroboam the son of Nebat?',
          ),
        ],
      },
      {
        reign: 'reign-rehoboam',
        as: 'Rehoboam',
        scriptures: [
          kjv(
            '2 Chronicles 12:15',
            'Now the acts of Rehoboam, first and last, [are] they not written in the book of Shemaiah the prophet, and of Iddo the seer concerning genealogies?',
          ),
        ],
      },
      {
        reign: 'reign-abijam',
        as: 'Abijah',
        scriptures: [
          kjv(
            '2 Chronicles 13:22',
            'And the rest of the acts of Abijah, and his ways, and his sayings, [are] written in the story of the prophet Iddo.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-out-of-judah',
    name: 'The man of God out of Judah',
    role: 'prophet',
    who: 'A man of God comes out of Judah to Bethel, where Jeroboam stands by the altar.',
    under: [
      {
        reign: 'reign-jeroboam-of-israel',
        as: 'Jeroboam',
        scriptures: [
          kjv(
            '1 Kings 13:1',
            'And, behold, there came a man of God out of Judah by the word of the LORD unto Bethel: and Jeroboam stood by the altar to burn incense.',
          ),
          kjv(
            '2 Kings 23:15',
            'the altar that [was] at Bethel, [and] the high place which Jeroboam the son of Nebat, who made Israel to sin, had made,',
          ),
          kjv(
            '2 Kings 23:17',
            '[It is] the sepulchre of the man of God, which came from Judah, and proclaimed these things that thou hast done against the altar of Bethel.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-azariah',
    name: 'Azariah the son of Oded',
    role: 'prophet',
    who: 'The Spirit of God comes upon Azariah the son of Oded, and he goes out to meet Asa.',
    under: [
      {
        reign: 'reign-asa',
        as: 'Asa',
        scriptures: [
          kjv('2 Chronicles 15:1', 'And the Spirit of God came upon Azariah the son of Oded:'),
          kjv('2 Chronicles 15:2', 'And he went out to meet Asa'),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-hanani',
    name: 'Hanani',
    role: 'prophet',
    who: 'Hanani the seer comes to Asa king of Judah, who has relied on the king of Syria.',
    under: [
      {
        reign: 'reign-asa',
        as: 'Asa',
        scriptures: [
          kjv(
            '2 Chronicles 16:7',
            'And at that time Hanani the seer came to Asa king of Judah, and said unto him, Because thou hast relied on the king of Syria, and not relied on the LORD thy God, therefore is the host of the king of Syria escaped out of thine hand.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-jehu',
    name: 'Jehu the son of Hanani',
    role: 'prophet',
    who: 'The word of the LORD comes by the prophet Jehu the son of Hanani against Baasha; afterwards he goes out to meet king Jehoshaphat.',
    under: [
      {
        reign: 'reign-baasha-of-israel',
        as: 'Baasha',
        scriptures: [
          kjv(
            '1 Kings 16:7',
            'And also by the hand of the prophet Jehu the son of Hanani came the word of the LORD against Baasha',
          ),
        ],
      },
      {
        reign: 'reign-jehoshaphat',
        as: 'Jehoshaphat',
        scriptures: [
          kjv(
            '2 Chronicles 19:2',
            'And Jehu the son of Hanani the seer went out to meet him, and said to king Jehoshaphat, Shouldest thou help the ungodly, and love them that hate the LORD? therefore [is] wrath upon thee from before the LORD.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-elijah',
    name: 'Elijah',
    role: 'prophet',
    who: 'Elijah the Tishbite tells Ahab that there shall not be dew nor rain; he speaks to the messengers of Ahaziah, and a writing from him comes to Jehoram.',
    under: [
      {
        reign: 'reign-ahab-of-israel',
        as: 'Ahab',
        scriptures: [
          kjv(
            '1 Kings 17:1',
            'And Elijah the Tishbite, [who was] of the inhabitants of Gilead, said unto Ahab, [As] the LORD God of Israel liveth, before whom I stand, there shall not be dew nor rain these years, but according to my word.',
          ),
        ],
      },
      {
        reign: 'reign-ahaziah-of-israel',
        as: 'Ahaziah',
        scriptures: [
          kjv(
            '2 Kings 1:2',
            'And Ahaziah fell down through a lattice in his upper chamber that [was] in Samaria, and was sick: and he sent messengers, and said unto them, Go, enquire of Baalzebub the god of Ekron whether I shall recover of this disease.',
          ),
          kjv(
            '2 Kings 1:6',
            'And they said unto him, There came a man up to meet us, and said unto us, Go, turn again unto the king that sent you, and say unto him, Thus saith the LORD, [Is it] not because [there is] not a God in Israel, [that] thou sendest to enquire of Baalzebub the god of Ekron? therefore thou shalt not come down from that bed on which thou art gone up, but shalt surely die.',
          ),
          kjv('2 Kings 1:8', 'And he said, It [is] Elijah the Tishbite.'),
        ],
      },
      {
        reign: 'reign-jehoram',
        as: 'Jehoram',
        scriptures: [
          kjv(
            '2 Chronicles 21:5',
            'Jehoram [was] thirty and two years old when he began to reign, and he reigned eight years in Jerusalem.',
          ),
          kjv('2 Chronicles 21:12', 'And there came a writing to him from Elijah the prophet'),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-sent-to-ahab',
    name: 'The prophet sent to Ahab',
    role: 'prophet',
    who: 'A prophet comes to Ahab king of Israel, and says that the LORD will deliver a great multitude into his hand.',
    under: [
      {
        reign: 'reign-ahab-of-israel',
        as: 'Ahab',
        scriptures: [
          kjv(
            '1 Kings 20:13',
            'And, behold, there came a prophet unto Ahab king of Israel, saying, Thus saith the LORD, Hast thou seen all this great multitude? behold, I will deliver it into thine hand this day; and thou shalt know that I [am] the LORD.',
          ),
        ],
      },
    ],
    note: 'The verse does not name him.',
    scriptures: [],
  },
  {
    id: 'prophet-micaiah',
    name: 'Micaiah',
    role: 'prophet',
    who: 'Micaiah the son of Imlah comes to the king of Israel, and says that he saw all Israel scattered upon the hills.',
    under: [
      {
        reign: 'reign-ahab-of-israel',
        as: 'Ahab',
        scriptures: [
          kjv(
            '2 Chronicles 18:3',
            'And Ahab king of Israel said unto Jehoshaphat king of Judah, Wilt thou go with me to Ramothgilead?',
          ),
          kjv(
            '2 Chronicles 18:7',
            'And the king of Israel said unto Jehoshaphat, [There is] yet one man, by whom we may enquire of the LORD: but I hate him; for he never prophesied good unto me, but always evil: the same [is] Micaiah the son of Imla. And Jehoshaphat said, Let not the king say so.',
          ),
        ],
      },
      {
        reign: 'reign-jehoshaphat',
        as: 'Jehoshaphat',
        scriptures: [
          kjv(
            '1 Kings 22:8',
            'And the king of Israel said unto Jehoshaphat, [There is] yet one man, Micaiah the son of Imlah, by whom we may enquire of the LORD: but I hate him; for he doth not prophesy good concerning me, but evil. And Jehoshaphat said, Let not the king say so.',
          ),
        ],
      },
    ],
    scriptures: [
      kjv('1 Kings 22:15', 'So he came to the king. And the king said unto him, Micaiah,'),
      kjv(
        '1 Kings 22:17',
        'And he said, I saw all Israel scattered upon the hills, as sheep that have not a shepherd:',
      ),
    ],
  },
  {
    id: 'prophet-jahaziel',
    name: 'Jahaziel',
    role: 'prophet',
    who: 'The Spirit of the LORD comes upon Jahaziel, a Levite, and he speaks to king Jehoshaphat.',
    under: [
      {
        reign: 'reign-jehoshaphat',
        as: 'Jehoshaphat',
        scriptures: [
          kjv(
            '2 Chronicles 20:14',
            'Then upon Jahaziel the son of Zechariah, the son of Benaiah, the son of Jeiel, the son of Mattaniah, a Levite of the sons of Asaph, came the Spirit of the LORD in the midst of the congregation;',
          ),
          kjv(
            '2 Chronicles 20:15',
            "And he said, Hearken ye, all Judah, and ye inhabitants of Jerusalem, and thou king Jehoshaphat, Thus saith the LORD unto you, Be not afraid nor dismayed by reason of this great multitude; for the battle [is] not yours, but God's.",
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-eliezer',
    name: 'Eliezer the son of Dodavah',
    role: 'prophet',
    who: 'Eliezer the son of Dodavah prophesies against Jehoshaphat, because he has joined himself with Ahaziah.',
    under: [
      {
        reign: 'reign-jehoshaphat',
        as: 'Jehoshaphat',
        scriptures: [
          kjv(
            '2 Chronicles 20:37',
            'Then Eliezer the son of Dodavah of Mareshah prophesied against Jehoshaphat, saying, Because thou hast joined thyself with Ahaziah, the LORD hath broken thy works. And the ships were broken, that they were not able to go to Tarshish.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-elisha',
    name: 'Elisha',
    role: 'prophet',
    who: 'Elisha is a prophet in Israel from the days of Jehoram, the son of Ahab, to those of Joash, who comes down to him in his sickness.',
    under: [
      {
        reign: 'reign-jehoram-of-israel',
        as: 'Jehoram',
        scriptures: [
          kjv(
            '2 Kings 3:1',
            'Now Jehoram the son of Ahab began to reign over Israel in Samaria the eighteenth year of Jehoshaphat king of Judah, and reigned twelve years.',
          ),
          kjv(
            '2 Kings 3:6',
            'And king Jehoram went out of Samaria the same time, and numbered all Israel.',
          ),
          kjv(
            '2 Kings 3:13',
            'And Elisha said unto the king of Israel, What have I to do with thee?',
          ),
        ],
      },
      {
        reign: 'reign-jehu-of-israel',
        as: 'Jehu',
        scriptures: [
          kjv(
            '2 Kings 9:1',
            'And Elisha the prophet called one of the children of the prophets, and said unto him, Gird up thy loins, and take this box of oil in thine hand, and go to Ramothgilead:',
          ),
          kjv(
            '2 Kings 9:2',
            'And when thou comest thither, look out there Jehu the son of Jehoshaphat the son of Nimshi, and go in, and make him arise up from among his brethren, and carry him to an inner chamber;',
          ),
        ],
      },
      {
        reign: 'reign-jehoash-of-israel',
        as: 'Joash',
        scriptures: [
          kjv(
            '2 Kings 13:14',
            'Now Elisha was fallen sick of his sickness whereof he died. And Joash the king of Israel came down unto him, and wept over his face, and said, O my father, my father, the chariot of Israel, and the horsemen thereof.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-zechariah-son-of-jehoiada',
    name: 'Zechariah the son of Jehoiada',
    role: 'prophet',
    who: 'The Spirit of God comes upon Zechariah the son of Jehoiada the priest, and Joash the king slays him.',
    under: [
      {
        reign: 'reign-joash',
        as: 'Joash',
        scriptures: [
          kjv(
            '2 Chronicles 24:20',
            'And the Spirit of God came upon Zechariah the son of Jehoiada the priest',
          ),
          kjv(
            '2 Chronicles 24:1',
            'Joash [was] seven years old when he began to reign, and he reigned forty years in Jerusalem.',
          ),
          kjv(
            '2 Chronicles 24:22',
            'Thus Joash the king remembered not the kindness which Jehoiada his father had done to him, but slew his son. And when he died, he said, The LORD look upon [it], and require [it].',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-man-of-god-to-amaziah',
    name: 'The man of God who came to Amaziah',
    role: 'prophet',
    who: 'A man of God comes to Amaziah, and says that the LORD is not with Israel.',
    under: [
      {
        reign: 'reign-amaziah',
        as: 'Amaziah',
        scriptures: [
          kjv(
            '2 Chronicles 25:7',
            'But there came a man of God to him, saying, O king, let not the army of Israel go with thee; for the LORD [is] not with Israel, [to wit, with] all the children of Ephraim.',
          ),
          kjv(
            '2 Chronicles 25:9',
            'And Amaziah said to the man of God, But what shall we do for the hundred talents which I have given to the army of Israel? And the man of God answered, The LORD is able to give thee much more than this.',
          ),
        ],
      },
    ],
    note: 'The verses do not name him.',
    scriptures: [],
  },
  {
    id: 'prophet-sent-to-amaziah',
    name: 'The prophet sent to Amaziah',
    role: 'prophet',
    who: 'The LORD sends a prophet to Amaziah, who has sought after the gods of the people.',
    under: [
      {
        reign: 'reign-amaziah',
        as: 'Amaziah',
        scriptures: [
          kjv(
            '2 Chronicles 25:15',
            'Wherefore the anger of the LORD was kindled against Amaziah, and he sent unto him a prophet, which said unto him, Why hast thou sought after the gods of the people, which could not deliver their own people out of thine hand?',
          ),
        ],
      },
    ],
    note: 'The verse does not name him, nor say whether he is the man of God who came before.',
    scriptures: [],
  },
  {
    id: 'prophet-jonah',
    name: 'Jonah',
    role: 'prophet',
    who: 'Jonah the son of Amittai, of Gathhepher, speaks the word by which Jeroboam restores the coast of Israel.',
    under: [
      {
        reign: 'reign-jeroboam-ii-of-israel',
        as: 'Jeroboam',
        scriptures: [
          kjv(
            '2 Kings 14:23',
            'In the fifteenth year of Amaziah the son of Joash king of Judah Jeroboam the son of Joash king of Israel began to reign in Samaria, [and reigned] forty and one years.',
          ),
          kjv(
            '2 Kings 14:25',
            'He restored the coast of Israel from the entering of Hamath unto the sea of the plain, according to the word of the LORD God of Israel, which he spake by the hand of his servant Jonah, the son of Amittai, the prophet, which [was] of Gathhepher.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-amos',
    name: 'Amos',
    role: 'prophet',
    who: 'Amos, among the herdmen of Tekoa, sees concerning Israel two years before the earthquake.',
    under: [
      {
        reign: 'reign-jeroboam-ii-of-israel',
        as: 'Jeroboam',
        scriptures: [
          kjv(
            'Amos 1:1',
            'The words of Amos, who was among the herdmen of Tekoa, which he saw concerning Israel in the days of Uzziah king of Judah, and in the days of Jeroboam the son of Joash king of Israel, two years before the earthquake.',
          ),
        ],
      },
      {
        reign: 'reign-azariah',
        as: 'Uzziah',
        scriptures: [
          kjv(
            'Amos 1:1',
            'The words of Amos, who was among the herdmen of Tekoa, which he saw concerning Israel in the days of Uzziah king of Judah, and in the days of Jeroboam the son of Joash king of Israel, two years before the earthquake.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-hosea',
    name: 'Hosea',
    role: 'prophet',
    who: 'The word of the LORD comes to Hosea, the son of Beeri.',
    under: [
      {
        reign: 'reign-jeroboam-ii-of-israel',
        as: 'Jeroboam',
        scriptures: [
          kjv(
            'Hosea 1:1',
            'The word of the LORD that came unto Hosea, the son of Beeri, in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah, and in the days of Jeroboam the son of Joash, king of Israel.',
          ),
        ],
      },
      {
        reign: 'reign-azariah',
        as: 'Uzziah',
        scriptures: [
          kjv(
            'Hosea 1:1',
            'The word of the LORD that came unto Hosea, the son of Beeri, in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah, and in the days of Jeroboam the son of Joash, king of Israel.',
          ),
        ],
      },
      {
        reign: 'reign-jotham',
        as: 'Jotham',
        scriptures: [
          kjv(
            'Hosea 1:1',
            'The word of the LORD that came unto Hosea, the son of Beeri, in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah, and in the days of Jeroboam the son of Joash, king of Israel.',
          ),
        ],
      },
      {
        reign: 'reign-ahaz',
        as: 'Ahaz',
        scriptures: [
          kjv(
            'Hosea 1:1',
            'The word of the LORD that came unto Hosea, the son of Beeri, in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah, and in the days of Jeroboam the son of Joash, king of Israel.',
          ),
        ],
      },
      {
        reign: 'reign-hezekiah',
        as: 'Hezekiah',
        scriptures: [
          kjv(
            'Hosea 1:1',
            'The word of the LORD that came unto Hosea, the son of Beeri, in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah, and in the days of Jeroboam the son of Joash, king of Israel.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-zechariah-under-uzziah',
    name: 'Zechariah in the days of Uzziah',
    role: 'prophet',
    who: 'Uzziah seeks God in the days of Zechariah, who has understanding in the visions of God.',
    under: [
      {
        reign: 'reign-azariah',
        as: 'Uzziah',
        scriptures: [
          kjv('2 Chronicles 26:3', 'Sixteen years old [was] Uzziah when he began to reign'),
          kjv(
            '2 Chronicles 26:5',
            'And he sought God in the days of Zechariah, who had understanding in the visions of God: and as long as he sought the LORD, God made him to prosper.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-isaiah',
    name: 'Isaiah',
    role: 'prophet',
    who: 'Isaiah the son of Amoz sees his vision concerning Judah and Jerusalem.',
    under: [
      {
        reign: 'reign-azariah',
        as: 'Uzziah',
        scriptures: [
          kjv(
            'Isaiah 1:1',
            'The vision of Isaiah the son of Amoz, which he saw concerning Judah and Jerusalem in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah.',
          ),
          kjv(
            'Isaiah 6:1',
            'In the year that king Uzziah died I saw also the Lord sitting upon a throne, high and lifted up, and his train filled the temple.',
          ),
        ],
      },
      {
        reign: 'reign-jotham',
        as: 'Jotham',
        scriptures: [
          kjv(
            'Isaiah 1:1',
            'The vision of Isaiah the son of Amoz, which he saw concerning Judah and Jerusalem in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah.',
          ),
        ],
      },
      {
        reign: 'reign-ahaz',
        as: 'Ahaz',
        scriptures: [
          kjv(
            'Isaiah 1:1',
            'The vision of Isaiah the son of Amoz, which he saw concerning Judah and Jerusalem in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah.',
          ),
          kjv(
            'Isaiah 7:3',
            "Then said the LORD unto Isaiah, Go forth now to meet Ahaz, thou, and Shearjashub thy son, at the end of the conduit of the upper pool in the highway of the fuller's field;",
          ),
        ],
      },
      {
        reign: 'reign-hezekiah',
        as: 'Hezekiah',
        scriptures: [
          kjv(
            'Isaiah 1:1',
            'The vision of Isaiah the son of Amoz, which he saw concerning Judah and Jerusalem in the days of Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah.',
          ),
          kjv(
            '2 Kings 20:1',
            'In those days was Hezekiah sick unto death. And the prophet Isaiah the son of Amoz came to him, and said unto him, Thus saith the LORD, Set thine house in order; for thou shalt die, and not live.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-micah',
    name: 'Micah',
    role: 'prophet',
    who: 'The word of the LORD comes to Micah the Morasthite, concerning Samaria and Jerusalem.',
    under: [
      {
        reign: 'reign-jotham',
        as: 'Jotham',
        scriptures: [
          kjv(
            'Micah 1:1',
            'The word of the LORD that came to Micah the Morasthite in the days of Jotham, Ahaz, [and] Hezekiah, kings of Judah, which he saw concerning Samaria and Jerusalem.',
          ),
        ],
      },
      {
        reign: 'reign-ahaz',
        as: 'Ahaz',
        scriptures: [
          kjv(
            'Micah 1:1',
            'The word of the LORD that came to Micah the Morasthite in the days of Jotham, Ahaz, [and] Hezekiah, kings of Judah, which he saw concerning Samaria and Jerusalem.',
          ),
        ],
      },
      {
        reign: 'reign-hezekiah',
        as: 'Hezekiah',
        scriptures: [
          kjv(
            'Micah 1:1',
            'The word of the LORD that came to Micah the Morasthite in the days of Jotham, Ahaz, [and] Hezekiah, kings of Judah, which he saw concerning Samaria and Jerusalem.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-oded',
    name: 'Oded',
    role: 'prophet',
    who: 'Oded, a prophet of the LORD, goes out before the host that comes to Samaria from the war with Judah.',
    under: [
      {
        reign: 'reign-pekah-of-israel',
        as: 'Pekah',
        scriptures: [
          kjv(
            '2 Chronicles 28:6',
            'For Pekah the son of Remaliah slew in Judah an hundred and twenty thousand in one day',
          ),
          kjv(
            '2 Chronicles 28:9',
            'But a prophet of the LORD was there, whose name [was] Oded: and he went out before the host that came to Samaria, and said unto them, Behold, because the LORD God of your fathers was wroth with Judah, he hath delivered them into your hand, and ye have slain them in a rage [that] reacheth up unto heaven.',
          ),
        ],
      },
      {
        reign: 'reign-ahaz',
        as: 'Ahaz',
        scriptures: [
          kjv(
            '2 Chronicles 28:1',
            'Ahaz [was] twenty years old when he began to reign, and he reigned sixteen years in Jerusalem: but he did not [that which was] right in the sight of the LORD, like David his father:',
          ),
          kjv('2 Chronicles 28:5', 'and they smote him'),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-huldah',
    name: 'Huldah',
    role: 'prophet',
    who: 'Huldah the prophetess dwells in Jerusalem, and the messengers of king Josiah commune with her.',
    under: [
      {
        reign: 'reign-josiah',
        as: 'Josiah',
        scriptures: [
          kjv(
            '2 Kings 22:3',
            'And it came to pass in the eighteenth year of king Josiah, [that] the king sent Shaphan the son of Azaliah, the son of Meshullam, the scribe, to the house of the LORD, saying,',
          ),
          kjv(
            '2 Kings 22:14',
            'So Hilkiah the priest, and Ahikam, and Achbor, and Shaphan, and Asahiah, went unto Huldah the prophetess, the wife of Shallum the son of Tikvah, the son of Harhas, keeper of the wardrobe; (now she dwelt in Jerusalem in the college;) and they communed with her.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-zephaniah',
    name: 'Zephaniah',
    role: 'prophet',
    who: 'The word of the LORD comes to Zephaniah the son of Cushi.',
    under: [
      {
        reign: 'reign-josiah',
        as: 'Josiah',
        scriptures: [
          kjv(
            'Zephaniah 1:1',
            'The word of the LORD which came unto Zephaniah the son of Cushi, the son of Gedaliah, the son of Amariah, the son of Hizkiah, in the days of Josiah the son of Amon, king of Judah.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-jeremiah',
    name: 'Jeremiah',
    role: 'prophet',
    who: 'The word of the LORD comes to Jeremiah from the thirteenth year of Josiah to the carrying away of Jerusalem in the eleventh year of Zedekiah.',
    under: [
      {
        reign: 'reign-josiah',
        as: 'Josiah',
        scriptures: [
          kjv(
            'Jeremiah 1:2',
            'To whom the word of the LORD came in the days of Josiah the son of Amon king of Judah, in the thirteenth year of his reign.',
          ),
          kjv(
            'Jeremiah 1:1',
            'The words of Jeremiah the son of Hilkiah, of the priests that [were] in Anathoth in the land of Benjamin:',
          ),
        ],
      },
      {
        reign: 'reign-jehoiakim',
        as: 'Jehoiakim',
        scriptures: [
          kjv(
            'Jeremiah 1:3',
            'It came also in the days of Jehoiakim the son of Josiah king of Judah, unto the end of the eleventh year of Zedekiah the son of Josiah king of Judah, unto the carrying away of Jerusalem captive in the fifth month.',
          ),
        ],
      },
      {
        reign: 'reign-zedekiah',
        as: 'Zedekiah',
        scriptures: [
          kjv(
            'Jeremiah 1:3',
            'It came also in the days of Jehoiakim the son of Josiah king of Judah, unto the end of the eleventh year of Zedekiah the son of Josiah king of Judah, unto the carrying away of Jerusalem captive in the fifth month.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-urijah',
    name: 'Urijah',
    role: 'prophet',
    who: 'Urijah the son of Shemaiah prophesies against the city and the land, and Jehoiakim the king seeks to put him to death.',
    under: [
      {
        reign: 'reign-jehoiakim',
        as: 'Jehoiakim',
        scriptures: [
          kjv(
            'Jeremiah 26:20',
            'And there was also a man that prophesied in the name of the LORD, Urijah the son of Shemaiah of Kirjathjearim, who prophesied against this city and against this land according to all the words of Jeremiah:',
          ),
          kjv(
            'Jeremiah 26:21',
            'And when Jehoiakim the king, with all his mighty men, and all the princes, heard his words, the king sought to put him to death: but when Urijah heard it, he was afraid, and fled, and went into Egypt;',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-daniel',
    name: 'Daniel',
    role: 'prophet',
    who: 'Daniel, of the children of Judah, is among those chosen after Nebuchadnezzar comes to Jerusalem in the third year of Jehoiakim, and continues to the first year of king Cyrus.',
    under: [
      {
        reign: 'reign-jehoiakim',
        as: 'Jehoiakim',
        scriptures: [
          kjv(
            'Daniel 1:1',
            'In the third year of the reign of Jehoiakim king of Judah came Nebuchadnezzar king of Babylon unto Jerusalem, and besieged it.',
          ),
          kjv(
            'Daniel 1:6',
            'Now among these were of the children of Judah, Daniel, Hananiah, Mishael, and Azariah:',
          ),
        ],
      },
      {
        reign: 'reign-captivity',
        as: 'Babylon',
        scriptures: [
          kjv(
            'Daniel 2:48',
            'Then the king made Daniel a great man, and gave him many great gifts, and made him ruler over the whole province of Babylon, and chief of the governors over all the wise [men] of Babylon.',
          ),
        ],
      },
      {
        reign: 'reign-cyrus',
        as: 'Cyrus',
        scriptures: [
          kjv('Daniel 1:21', 'And Daniel continued [even] unto the first year of king Cyrus.'),
          kjv(
            'Daniel 10:1',
            'In the third year of Cyrus king of Persia a thing was revealed unto Daniel',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-ezekiel',
    name: 'Ezekiel',
    role: 'prophet',
    who: 'The word of the LORD comes to Ezekiel the priest, the son of Buzi, by the river Chebar in the land of the Chaldeans, in the fifth year of the captivity of king Jehoiachin.',
    under: [
      {
        reign: 'reign-captivity',
        as: 'captivity',
        scriptures: [
          kjv(
            'Ezekiel 1:2',
            "In the fifth [day] of the month, which [was] the fifth year of king Jehoiachin's captivity,",
          ),
          kjv(
            'Ezekiel 1:3',
            'The word of the LORD came expressly unto Ezekiel the priest, the son of Buzi, in the land of the Chaldeans by the river Chebar; and the hand of the LORD was there upon him.',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-haggai',
    name: 'Haggai',
    role: 'prophet',
    who: 'In the second year of Darius the word of the LORD comes by Haggai the prophet to Zerubbabel, governor of Judah.',
    under: [
      {
        reign: 'reign-darius',
        as: 'Darius',
        scriptures: [
          kjv(
            'Haggai 1:1',
            'In the second year of Darius the king, in the sixth month, in the first day of the month, came the word of the LORD by Haggai the prophet unto Zerubbabel the son of Shealtiel, governor of Judah, and to Joshua the son of Josedech, the high priest, saying,',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-zechariah',
    name: 'Zechariah',
    role: 'prophet',
    who: 'In the second year of Darius the word of the LORD comes to Zechariah, the son of Berechiah, the son of Iddo.',
    under: [
      {
        reign: 'reign-darius',
        as: 'Darius',
        scriptures: [
          kjv(
            'Zechariah 1:1',
            'In the eighth month, in the second year of Darius, came the word of the LORD unto Zechariah, the son of Berechiah, the son of Iddo the prophet, saying,',
          ),
        ],
      },
    ],
    scriptures: [],
  },
  {
    id: 'prophet-joel',
    name: 'Joel',
    role: 'prophet',
    who: 'The word of the LORD comes to Joel the son of Pethuel.',
    under: [],
    untied: 'His book names no king.',
    scriptures: [kjv('Joel 1:1', 'The word of the LORD that came to Joel the son of Pethuel.')],
  },
  {
    id: 'prophet-obadiah',
    name: 'Obadiah',
    role: 'prophet',
    who: 'Obadiah sees his vision concerning Edom.',
    under: [],
    untied: 'His book names no king.',
    scriptures: [
      kjv('Obadiah 1:1', 'The vision of Obadiah. Thus saith the Lord GOD concerning Edom'),
    ],
  },
  {
    id: 'prophet-nahum',
    name: 'Nahum',
    role: 'prophet',
    who: 'Nahum the Elkoshite writes the burden of Nineveh.',
    under: [],
    untied: 'His book names no king of Judah or Israel.',
    scriptures: [
      kjv('Nahum 1:1', 'The burden of Nineveh. The book of the vision of Nahum the Elkoshite.'),
    ],
  },
  {
    id: 'prophet-habakkuk',
    name: 'Habakkuk',
    role: 'prophet',
    who: 'Habakkuk the prophet sees his burden.',
    under: [],
    untied: 'His book names no king.',
    scriptures: [kjv('Habakkuk 1:1', 'The burden which Habakkuk the prophet did see.')],
  },
  {
    id: 'prophet-malachi',
    name: 'Malachi',
    role: 'prophet',
    who: 'The burden of the word of the LORD comes to Israel by Malachi.',
    under: [],
    untied:
      "His book names no king; the event of the same name carries the pioneers' date for him.",
    scriptures: [kjv('Malachi 1:1', 'The burden of the word of the LORD to Israel by Malachi.')],
  },
];
