import type { NamesakeVerse, OtherMan } from './schema.ts';

/**
 * Every verse of the KJV that names a king who shares his name with another king of the record, or names Azariah or
 * Jehoiachin by any name he has in the Old Testament; and every verse a tie to one of them quotes. The
 * names Matthew has for the kings (Ozias, Jechonias), and the kings with a name of their own, are in `kingVerses`. Set by hand from the narrative. The
 * reading is the table's alone: the laws look a verse up here and never work out from its words whose it is.
 */
export const namesakeVerses: ReadonlyArray<NamesakeVerse> = [
  {
    ref: 'Judges 10:7',
    kings: [
      {
        reign: 'reign-philistines-ammon',
        named: 'the hands of the Philistines, and into the hands of the children of Ammon',
        by: 'Judges 10:7',
      },
    ],
  },
  {
    ref: 'Judges 13:1',
    kings: [
      {
        reign: 'reign-philistines',
        named: 'the hand of the Philistines forty years',
        by: 'Judges 13:1',
      },
    ],
  },
  {
    ref: 'Judges 15:20',
    kings: [
      {
        reign: 'reign-philistines',
        named: 'the days of the Philistines twenty years',
        by: 'Judges 13:1',
      },
    ],
  },
  {
    ref: '1 Kings 11:26',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '1 Kings 11:26',
      },
    ],
  },
  {
    ref: '1 Kings 11:28',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam [was] a', by: '1 Kings 11:26' }],
  },
  {
    ref: '1 Kings 11:29',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam went out', by: '1 Kings 11:26' }],
  },
  {
    ref: '1 Kings 11:31',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, Take thee', by: '1 Kings 11:26' },
    ],
  },
  {
    ref: '1 Kings 11:40',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam arose, and fled into Egypt',
        by: '1 Kings 12:2',
      },
    ],
  },
  {
    ref: '1 Kings 12:2',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam the son of Nebat', by: '1 Kings 12:2' },
    ],
  },
  {
    ref: '1 Kings 12:3',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam and all', by: '1 Kings 12:2' }],
  },
  {
    ref: '1 Kings 12:12',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam and all', by: '1 Kings 12:15' }],
  },
  {
    ref: '1 Kings 12:15',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '1 Kings 12:15',
      },
    ],
  },
  {
    ref: '1 Kings 12:20',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam was come', by: '1 Kings 12:15' }],
  },
  {
    ref: '1 Kings 12:25',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam built Shechem', by: '1 Kings 12:15' },
    ],
  },
  {
    ref: '1 Kings 12:26',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam said in', by: '1 Kings 12:15' }],
  },
  {
    ref: '1 Kings 12:32',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam ordained a', by: '1 Kings 12:15' },
    ],
  },
  {
    ref: '1 Kings 13:1',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam stood by', by: '1 Kings 12:15' }],
  },
  {
    ref: '1 Kings 13:4',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam heard the', by: '1 Kings 12:15' },
    ],
  },
  {
    ref: '1 Kings 13:33',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam returned not', by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 13:34',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, even to', by: '1 Kings 14:20' }],
  },
  {
    ref: '1 Kings 14:1',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'the son of Jeroboam', by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:2',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam said to', by: '1 Kings 14:20' }],
  },
  {
    ref: '1 Kings 14:4',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: "Jeroboam's wife did", by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:5',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'the wife of Jeroboam', by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:6',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'thou wife of Jeroboam', by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:7',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, Thus saith', by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:10',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, and will', by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:11',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam in the', by: '1 Kings 14:20' }],
  },
  {
    ref: '1 Kings 14:13',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam shall come', by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:14',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam that day', by: '1 Kings 14:20' }],
  },
  {
    ref: '1 Kings 14:16',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, who did', by: '1 Kings 14:20' }],
  },
  {
    ref: '1 Kings 14:17',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: "Jeroboam's wife arose", by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:19',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'the acts of Jeroboam', by: '1 Kings 14:20' },
    ],
  },
  {
    ref: '1 Kings 14:20',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named:
          'Jeroboam reigned [were] two and twenty years: and he slept with his fathers, and Nadab his son',
        by: '1 Kings 14:20',
      },
    ],
  },
  {
    ref: '1 Kings 14:30',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'between Rehoboam and Jeroboam',
        by: '1 Kings 15:1',
      },
    ],
  },
  {
    ref: '1 Kings 15:1',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam the son of Nebat', by: '1 Kings 15:1' },
    ],
  },
  {
    ref: '1 Kings 15:6',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'between Rehoboam and Jeroboam',
        by: '1 Kings 15:1',
      },
    ],
  },
  {
    ref: '1 Kings 15:7',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'between Abijam and Jeroboam',
        by: '1 Kings 15:1',
      },
    ],
  },
  {
    ref: '1 Kings 15:9',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam king of Israel', by: '1 Kings 15:1' },
    ],
  },
  {
    ref: '1 Kings 15:25',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'the son of Jeroboam', by: '1 Kings 16:3' },
    ],
  },
  {
    ref: '1 Kings 15:29',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam; he left', by: '1 Kings 16:3' }],
  },
  {
    ref: '1 Kings 15:30',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam which he', by: '1 Kings 16:3' }],
  },
  {
    ref: '1 Kings 15:34',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, and in', by: '1 Kings 16:3' }],
  },
  {
    ref: '1 Kings 16:2',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, and hast', by: '1 Kings 16:3' }],
  },
  {
    ref: '1 Kings 16:3',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam the son of Nebat', by: '1 Kings 16:3' },
    ],
  },
  {
    ref: '1 Kings 16:7',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam; and because', by: '1 Kings 16:3' },
    ],
  },
  {
    ref: '1 Kings 16:19',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, and in', by: '1 Kings 16:26' }],
  },
  {
    ref: '1 Kings 16:26',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '1 Kings 16:26',
      },
    ],
  },
  {
    ref: '1 Kings 16:31',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '1 Kings 16:31',
      },
    ],
  },
  {
    ref: '1 Kings 21:22',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '1 Kings 21:22',
      },
    ],
  },
  {
    ref: '1 Kings 22:40',
    kings: [
      {
        reign: 'reign-ahaziah-of-israel',
        named: 'Ahab slept with his fathers; and Ahaziah his son',
        by: '1 Kings 22:40',
      },
    ],
  },
  {
    ref: '1 Kings 22:49',
    kings: [
      { reign: 'reign-ahaziah-of-israel', named: 'Ahaziah the son of Ahab', by: '1 Kings 22:49' },
    ],
  },
  {
    ref: '1 Kings 22:50',
    kings: [
      {
        reign: 'reign-jehoram',
        named:
          'Jehoshaphat slept with his fathers, and was buried with his fathers in the city of David his father: and Jehoram his son',
        by: '1 Kings 22:50',
      },
    ],
  },
  {
    ref: '1 Kings 22:51',
    kings: [
      { reign: 'reign-ahaziah-of-israel', named: 'Ahaziah the son of Ahab', by: '1 Kings 22:51' },
    ],
  },
  {
    ref: '1 Kings 22:52',
    kings: [
      {
        reign: 'reign-ahaziah-of-israel',
        named: 'he did evil in the sight of the LORD',
        by: '1 Kings 22:51',
      },
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '1 Kings 22:52',
      },
    ],
  },
  {
    ref: '2 Kings 1:2',
    kings: [
      {
        reign: 'reign-ahaziah-of-israel',
        named: 'Ahaziah fell down through a lattice',
        by: '2 Kings 1:18',
      },
    ],
  },
  {
    ref: '2 Kings 1:6',
    kings: [
      { reign: 'reign-ahaziah-of-israel', named: 'the king that sent you', by: '2 Kings 1:18' },
    ],
  },
  {
    ref: '2 Kings 1:8',
    kings: [
      { reign: 'reign-ahaziah-of-israel', named: 'he said, It [is] Elijah', by: '2 Kings 1:18' },
    ],
  },
  {
    ref: '2 Kings 1:17',
    kings: [
      { reign: 'reign-ahaziah-of-israel', named: 'So he died', by: '2 Kings 1:18' },
      {
        reign: 'reign-jehoram-of-israel',
        named: 'Jehoram reigned in his stead',
        by: '2 Kings 3:1',
      },
      {
        reign: 'reign-jehoram',
        named: 'Jehoram the son of Jehoshaphat king of Judah',
        by: '2 Kings 1:17',
      },
    ],
  },
  {
    ref: '2 Kings 1:18',
    kings: [
      {
        reign: 'reign-ahaziah-of-israel',
        named:
          'Ahaziah which he did, [are] they not written in the book of the chronicles of the kings of Israel',
        by: '2 Kings 1:18',
      },
    ],
  },
  {
    ref: '2 Kings 3:1',
    kings: [
      { reign: 'reign-jehoram-of-israel', named: 'Jehoram the son of Ahab', by: '2 Kings 3:1' },
    ],
  },
  {
    ref: '2 Kings 3:3',
    kings: [
      { reign: 'reign-jehoram-of-israel', named: 'he cleaved unto the sins', by: '2 Kings 3:1' },
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam the son of Nebat', by: '2 Kings 3:3' },
    ],
  },
  {
    ref: '2 Kings 3:6',
    kings: [{ reign: 'reign-jehoram-of-israel', named: 'Jehoram went out', by: '2 Kings 3:1' }],
  },
  {
    ref: '2 Kings 3:13',
    kings: [{ reign: 'reign-jehoram-of-israel', named: 'the king of Israel', by: '2 Kings 3:1' }],
  },
  {
    ref: '2 Kings 8:16',
    kings: [
      {
        reign: 'reign-jehoram-of-israel',
        named: 'Joram the son of Ahab king of Israel',
        by: '2 Kings 8:16',
      },
      {
        reign: 'reign-jehoram',
        named: 'Jehoram the son of Jehoshaphat king of Judah',
        by: '2 Kings 8:16',
      },
    ],
  },
  {
    ref: '2 Kings 8:21',
    kings: [{ reign: 'reign-jehoram', named: 'Joram went over', by: '2 Kings 8:23' }],
  },
  {
    ref: '2 Kings 8:23',
    kings: [
      {
        reign: 'reign-jehoram',
        named:
          'acts of Joram, and all that he did, [are] they not written in the book of the chronicles of the kings of Judah',
        by: '2 Kings 8:23',
      },
    ],
  },
  {
    ref: '2 Kings 8:24',
    kings: [
      {
        reign: 'reign-jehoram',
        named:
          'Joram slept with his fathers, and was buried with his fathers in the city of David: and Ahaziah his son',
        by: '2 Kings 8:24',
      },
      {
        reign: 'reign-ahaziah',
        named:
          'Joram slept with his fathers, and was buried with his fathers in the city of David: and Ahaziah his son',
        by: '2 Kings 8:24',
      },
    ],
  },
  {
    ref: '2 Kings 8:25',
    kings: [
      {
        reign: 'reign-jehoram-of-israel',
        named: 'Joram the son of Ahab king of Israel',
        by: '2 Kings 8:25',
      },
      {
        reign: 'reign-ahaziah',
        named: 'Ahaziah the son of Jehoram king of Judah',
        by: '2 Kings 8:25',
      },
      { reign: 'reign-jehoram', named: 'the son of Jehoram king of Judah', by: '2 Kings 8:25' },
    ],
  },
  {
    ref: '2 Kings 8:26',
    kings: [
      {
        reign: 'reign-ahaziah',
        named: 'Ahaziah when he began to reign; and he reigned one year in Jerusalem',
        by: '2 Kings 8:26',
      },
    ],
  },
  {
    ref: '2 Kings 8:28',
    kings: [
      { reign: 'reign-ahaziah', named: 'he went with Joram', by: '2 Kings 8:29' },
      { reign: 'reign-jehoram-of-israel', named: 'Joram the son of Ahab', by: '2 Kings 8:28' },
    ],
  },
  {
    ref: '2 Kings 8:29',
    kings: [
      { reign: 'reign-jehoram-of-israel', named: 'Joram the son of Ahab', by: '2 Kings 8:29' },
      {
        reign: 'reign-ahaziah',
        named: 'Ahaziah the son of Jehoram king of Judah',
        by: '2 Kings 8:29',
      },
      { reign: 'reign-jehoram', named: 'the son of Jehoram king of Judah', by: '2 Kings 8:29' },
    ],
  },
  {
    ref: '2 Kings 9:9',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam the son of Nebat', by: '2 Kings 9:9' },
    ],
  },
  {
    ref: '2 Kings 9:14',
    kings: [
      {
        reign: 'reign-jehoram-of-israel',
        named: 'Joram had kept Ramothgilead',
        by: '2 Kings 9:21',
      },
    ],
  },
  {
    ref: '2 Kings 9:15',
    kings: [{ reign: 'reign-jehoram-of-israel', named: 'Joram was returned', by: '2 Kings 9:21' }],
  },
  {
    ref: '2 Kings 9:16',
    kings: [
      { reign: 'reign-jehoram-of-israel', named: 'Joram lay there', by: '2 Kings 9:21' },
      { reign: 'reign-ahaziah', named: 'Ahaziah king of Judah', by: '2 Kings 9:16' },
    ],
  },
  {
    ref: '2 Kings 9:17',
    kings: [{ reign: 'reign-jehoram-of-israel', named: 'Joram said, Take', by: '2 Kings 9:21' }],
  },
  {
    ref: '2 Kings 9:21',
    kings: [
      { reign: 'reign-jehoram-of-israel', named: 'Joram king of Israel', by: '2 Kings 9:21' },
      { reign: 'reign-ahaziah', named: 'Ahaziah king of Judah', by: '2 Kings 9:21' },
    ],
  },
  {
    ref: '2 Kings 9:22',
    kings: [{ reign: 'reign-jehoram-of-israel', named: 'when Joram saw Jehu', by: '2 Kings 9:21' }],
  },
  {
    ref: '2 Kings 9:23',
    kings: [
      { reign: 'reign-jehoram-of-israel', named: 'Joram turned his', by: '2 Kings 9:21' },
      { reign: 'reign-ahaziah', named: 'O Ahaziah', by: '2 Kings 9:21' },
    ],
  },
  {
    ref: '2 Kings 9:24',
    kings: [{ reign: 'reign-jehoram-of-israel', named: 'smote Jehoram', by: '2 Kings 9:21' }],
  },
  {
    ref: '2 Kings 9:27',
    kings: [{ reign: 'reign-ahaziah', named: 'Ahaziah the king of Judah', by: '2 Kings 9:27' }],
  },
  {
    ref: '2 Kings 9:29',
    kings: [
      { reign: 'reign-jehoram-of-israel', named: 'Joram the son of Ahab', by: '2 Kings 9:29' },
      { reign: 'reign-ahaziah', named: 'Ahaziah to reign over Judah', by: '2 Kings 9:29' },
    ],
  },
  {
    ref: '2 Kings 10:13',
    kings: [{ reign: 'reign-ahaziah', named: 'Ahaziah king of Judah', by: '2 Kings 10:13' }],
  },
  {
    ref: '2 Kings 10:29',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Kings 10:29',
      },
    ],
  },
  {
    ref: '2 Kings 10:31',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, which made', by: '2 Kings 10:29' },
    ],
  },
  {
    ref: '2 Kings 10:35',
    kings: [
      {
        reign: 'reign-jehoahaz-of-israel',
        named: 'Jehu slept with his fathers: and they buried him in Samaria. And Jehoahaz his son',
        by: '2 Kings 10:35',
      },
    ],
  },
  {
    ref: '2 Kings 11:1',
    kings: [{ reign: 'reign-ahaziah', named: 'Ahaziah saw that', by: '2 Kings 10:13' }],
  },
  {
    ref: '2 Kings 11:2',
    kings: [
      { reign: 'reign-jehoram', named: 'the daughter of king Joram', by: '2 Kings 12:18' },
      { reign: 'reign-ahaziah', named: 'sister of Ahaziah', by: '2 Kings 10:13' },
      { reign: 'reign-joash', named: 'Joash the son of Ahaziah', by: '2 Kings 11:2' },
    ],
  },
  {
    ref: '2 Kings 11:21',
    kings: [{ reign: 'reign-joash', named: 'Jehoash when he began to reign', by: '2 Kings 12:1' }],
  },
  {
    ref: '2 Kings 12:1',
    kings: [
      {
        reign: 'reign-joash',
        named: 'Jehoash began to reign; and forty years reigned he in Jerusalem',
        by: '2 Kings 12:1',
      },
    ],
  },
  {
    ref: '2 Kings 12:2',
    kings: [{ reign: 'reign-joash', named: 'Jehoash did [that', by: '2 Kings 12:1' }],
  },
  {
    ref: '2 Kings 12:4',
    kings: [{ reign: 'reign-joash', named: 'Jehoash said to', by: '2 Kings 12:1' }],
  },
  {
    ref: '2 Kings 12:6',
    kings: [{ reign: 'reign-joash', named: 'Jehoash the priests', by: '2 Kings 12:1' }],
  },
  {
    ref: '2 Kings 12:7',
    kings: [{ reign: 'reign-joash', named: 'Jehoash called for', by: '2 Kings 12:1' }],
  },
  {
    ref: '2 Kings 12:18',
    kings: [
      { reign: 'reign-joash', named: 'Jehoash king of Judah', by: '2 Kings 12:18' },
      {
        reign: 'reign-jehoram',
        named: 'Jehoram, and Ahaziah, his fathers, kings of Judah',
        by: '2 Kings 12:18',
      },
      {
        reign: 'reign-ahaziah',
        named: 'Ahaziah, his fathers, kings of Judah',
        by: '2 Kings 12:18',
      },
    ],
  },
  {
    ref: '2 Kings 12:19',
    kings: [
      {
        reign: 'reign-joash',
        named:
          'acts of Joash, and all that he did, [are] they not written in the book of the chronicles of the kings of Judah',
        by: '2 Kings 12:19',
      },
    ],
  },
  {
    ref: '2 Kings 12:20',
    kings: [{ reign: 'reign-joash', named: 'slew Joash', by: '2 Kings 12:19' }],
  },
  {
    ref: '2 Kings 13:1',
    kings: [
      { reign: 'reign-joash', named: 'Joash the son of Ahaziah king of Judah', by: '2 Kings 13:1' },
      { reign: 'reign-ahaziah', named: 'the son of Ahaziah king of Judah', by: '2 Kings 13:1' },
      { reign: 'reign-jehoahaz-of-israel', named: 'Jehoahaz the son of Jehu', by: '2 Kings 13:1' },
    ],
  },
  {
    ref: '2 Kings 13:2',
    kings: [
      {
        reign: 'reign-jehoahaz-of-israel',
        named: 'he did [that which was] evil',
        by: '2 Kings 13:1',
      },
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam the son of Nebat', by: '2 Kings 13:2' },
    ],
  },
  {
    ref: '2 Kings 13:4',
    kings: [
      { reign: 'reign-jehoahaz-of-israel', named: 'Jehoahaz besought the', by: '2 Kings 13:1' },
    ],
  },
  {
    ref: '2 Kings 13:6',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, who made', by: '2 Kings 13:2' }],
  },
  {
    ref: '2 Kings 13:7',
    kings: [{ reign: 'reign-jehoahaz-of-israel', named: 'to Jehoahaz', by: '2 Kings 13:8' }],
  },
  {
    ref: '2 Kings 13:8',
    kings: [
      {
        reign: 'reign-jehoahaz-of-israel',
        named:
          'acts of Jehoahaz, and all that he did, and his might, [are] they not written in the book of the chronicles of the kings of Israel',
        by: '2 Kings 13:8',
      },
    ],
  },
  {
    ref: '2 Kings 13:9',
    kings: [
      {
        reign: 'reign-jehoahaz-of-israel',
        named: 'Jehoahaz slept with his fathers; and they buried him in Samaria: and Joash his son',
        by: '2 Kings 13:9',
      },
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Jehoahaz slept with his fathers; and they buried him in Samaria: and Joash his son',
        by: '2 Kings 13:9',
      },
    ],
  },
  {
    ref: '2 Kings 13:10',
    kings: [
      { reign: 'reign-joash', named: 'Joash king of Judah', by: '2 Kings 13:10' },
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Jehoash the son of Jehoahaz',
        by: '2 Kings 13:10',
      },
      { reign: 'reign-jehoahaz-of-israel', named: 'the son of Jehoahaz', by: '2 Kings 13:9' },
    ],
  },
  {
    ref: '2 Kings 13:11',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named: 'he did [that which was] evil',
        by: '2 Kings 13:10',
      },
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Kings 13:11',
      },
    ],
  },
  {
    ref: '2 Kings 13:12',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named:
          'acts of Joash, and all that he did, and his might wherewith he fought against Amaziah king of Judah, [are] they not written in the book of the chronicles of the kings of Israel',
        by: '2 Kings 13:12',
      },
    ],
  },
  {
    ref: '2 Kings 13:13',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Joash slept with his fathers',
        by: '2 Kings 13:12',
      },
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'Jeroboam sat upon his throne',
        by: '2 Kings 14:23',
      },
    ],
  },
  {
    ref: '2 Kings 13:14',
    kings: [
      { reign: 'reign-jehoash-of-israel', named: 'Joash the king of Israel', by: '2 Kings 13:14' },
    ],
  },
  {
    ref: '2 Kings 13:22',
    kings: [
      { reign: 'reign-jehoahaz-of-israel', named: 'all the days of Jehoahaz', by: '2 Kings 14:1' },
    ],
  },
  {
    ref: '2 Kings 13:25',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Jehoash the son of Jehoahaz',
        by: '2 Kings 13:25',
      },
      { reign: 'reign-jehoahaz-of-israel', named: 'Jehoahaz his father', by: '2 Kings 14:1' },
    ],
  },
  {
    ref: '2 Kings 14:1',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Joash son of Jehoahaz king of Israel',
        by: '2 Kings 14:1',
      },
      {
        reign: 'reign-jehoahaz-of-israel',
        named: 'son of Jehoahaz king of Israel',
        by: '2 Kings 14:1',
      },
      { reign: 'reign-joash', named: 'the son of Joash king of Judah', by: '2 Kings 14:1' },
    ],
  },
  {
    ref: '2 Kings 14:3',
    kings: [{ reign: 'reign-joash', named: 'Joash his father', by: '2 Kings 14:1' }],
  },
  {
    ref: '2 Kings 14:8',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Jehoash, the son of Jehoahaz son of Jehu, king of Israel',
        by: '2 Kings 14:8',
      },
      {
        reign: 'reign-jehoahaz-of-israel',
        named: 'the son of Jehoahaz son of Jehu, king of Israel',
        by: '2 Kings 14:8',
      },
    ],
  },
  {
    ref: '2 Kings 14:9',
    kings: [
      { reign: 'reign-jehoash-of-israel', named: 'Jehoash the king of Israel', by: '2 Kings 14:9' },
    ],
  },
  {
    ref: '2 Kings 14:11',
    kings: [
      { reign: 'reign-jehoash-of-israel', named: 'Jehoash king of Israel', by: '2 Kings 14:11' },
    ],
  },
  {
    ref: '2 Kings 14:13',
    kings: [
      { reign: 'reign-jehoash-of-israel', named: 'Jehoash king of Israel', by: '2 Kings 14:13' },
      { reign: 'reign-joash', named: 'the son of Jehoash the son of Ahaziah', by: '2 Kings 14:13' },
      { reign: 'reign-ahaziah', named: 'the son of Ahaziah', by: '2 Kings 13:1' },
    ],
  },
  {
    ref: '2 Kings 14:15',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named:
          'Jehoash which he did, and his might, and how he fought with Amaziah king of Judah, [are] they not written in the book of the chronicles of the kings of Israel',
        by: '2 Kings 14:15',
      },
    ],
  },
  {
    ref: '2 Kings 14:16',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named:
          'Jehoash slept with his fathers, and was buried in Samaria with the kings of Israel; and Jeroboam his son',
        by: '2 Kings 14:16',
      },
      { reign: 'reign-jeroboam-ii-of-israel', named: 'Jeroboam his son', by: '2 Kings 14:23' },
    ],
  },
  {
    ref: '2 Kings 14:17',
    kings: [
      { reign: 'reign-joash', named: 'the son of Joash king of Judah', by: '2 Kings 14:17' },
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Jehoash son of Jehoahaz king of Israel',
        by: '2 Kings 14:17',
      },
      {
        reign: 'reign-jehoahaz-of-israel',
        named: 'son of Jehoahaz king of Israel',
        by: '2 Kings 14:17',
      },
    ],
  },
  {
    ref: '2 Kings 14:21',
    kings: [{ reign: 'reign-azariah', named: 'took Azariah', by: '2 Kings 15:1' }],
  },
  {
    ref: '2 Kings 14:23',
    kings: [
      { reign: 'reign-joash', named: 'the son of Joash king of Judah', by: '2 Kings 14:23' },
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'Jeroboam the son of Joash king of Israel',
        by: '2 Kings 14:23',
      },
      {
        reign: 'reign-jehoash-of-israel',
        named: 'the son of Joash king of Israel',
        by: '2 Kings 14:23',
      },
    ],
  },
  {
    ref: '2 Kings 14:24',
    kings: [
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'he did [that which was] evil',
        by: '2 Kings 14:23',
      },
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Kings 14:24',
      },
    ],
  },
  {
    ref: '2 Kings 14:25',
    kings: [
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'He restored the coast of Israel',
        by: '2 Kings 14:23',
      },
    ],
  },
  {
    ref: '2 Kings 14:27',
    kings: [
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'Jeroboam the son of Joash',
        by: '2 Kings 14:27',
      },
      { reign: 'reign-jehoash-of-israel', named: 'the son of Joash', by: '2 Kings 14:23' },
    ],
  },
  {
    ref: '2 Kings 14:28',
    kings: [
      { reign: 'reign-jeroboam-ii-of-israel', named: 'the acts of Jeroboam', by: '2 Kings 14:27' },
    ],
  },
  {
    ref: '2 Kings 14:29',
    kings: [
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named:
          'Jeroboam slept with his fathers, [even] with the kings of Israel; and Zachariah his son',
        by: '2 Kings 14:29',
      },
    ],
  },
  {
    ref: '2 Kings 15:1',
    kings: [
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'Jeroboam king of Israel',
        by: '2 Kings 14:29',
      },
      { reign: 'reign-azariah', named: 'Azariah son of Amaziah king of Judah', by: '2 Kings 15:1' },
    ],
  },
  {
    ref: '2 Kings 15:6',
    kings: [
      {
        reign: 'reign-azariah',
        named:
          'acts of Azariah, and all that he did, [are] they not written in the book of the chronicles of the kings of Judah',
        by: '2 Kings 15:6',
      },
    ],
  },
  {
    ref: '2 Kings 15:7',
    kings: [
      {
        reign: 'reign-azariah',
        named:
          'Azariah slept with his fathers; and they buried him with his fathers in the city of David: and Jotham his son',
        by: '2 Kings 15:7',
      },
    ],
  },
  {
    ref: '2 Kings 15:8',
    kings: [
      { reign: 'reign-azariah', named: 'Azariah king of Judah', by: '2 Kings 15:8' },
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'Zachariah the son of Jeroboam',
        by: '2 Kings 15:8',
      },
    ],
  },
  {
    ref: '2 Kings 15:9',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam the son of Nebat', by: '2 Kings 15:9' },
    ],
  },
  {
    ref: '2 Kings 15:10',
    kings: [
      { reign: 'reign-shallum-of-israel', named: 'Shallum the son of Jabesh', by: '2 Kings 15:10' },
    ],
  },
  {
    ref: '2 Kings 15:13',
    kings: [
      { reign: 'reign-shallum-of-israel', named: 'Shallum the son of Jabesh', by: '2 Kings 15:13' },
      { reign: 'reign-azariah', named: 'Uzziah king of Judah', by: '2 Kings 15:13' },
    ],
  },
  {
    ref: '2 Kings 15:14',
    kings: [
      { reign: 'reign-shallum-of-israel', named: 'Shallum the son of Jabesh', by: '2 Kings 15:14' },
    ],
  },
  {
    ref: '2 Kings 15:15',
    kings: [
      {
        reign: 'reign-shallum-of-israel',
        named:
          'acts of Shallum, and his conspiracy which he made, behold, they [are] written in the book of the chronicles of the kings of Israel',
        by: '2 Kings 15:15',
      },
    ],
  },
  {
    ref: '2 Kings 15:17',
    kings: [{ reign: 'reign-azariah', named: 'Azariah king of Judah', by: '2 Kings 15:17' }],
  },
  {
    ref: '2 Kings 15:18',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Kings 15:18',
      },
    ],
  },
  {
    ref: '2 Kings 15:23',
    kings: [{ reign: 'reign-azariah', named: 'Azariah king of Judah', by: '2 Kings 15:23' }],
  },
  {
    ref: '2 Kings 15:24',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Kings 15:24',
      },
    ],
  },
  {
    ref: '2 Kings 15:27',
    kings: [{ reign: 'reign-azariah', named: 'Azariah king of Judah', by: '2 Kings 15:27' }],
  },
  {
    ref: '2 Kings 15:28',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Kings 15:28',
      },
    ],
  },
  {
    ref: '2 Kings 15:30',
    kings: [{ reign: 'reign-azariah', named: 'the son of Uzziah', by: '2 Kings 15:32' }],
  },
  {
    ref: '2 Kings 15:32',
    kings: [
      { reign: 'reign-azariah', named: 'the son of Uzziah king of Judah', by: '2 Kings 15:32' },
    ],
  },
  {
    ref: '2 Kings 15:34',
    kings: [{ reign: 'reign-azariah', named: 'his father Uzziah', by: '2 Kings 15:32' }],
  },
  {
    ref: '2 Kings 17:21',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Kings 17:21',
      },
    ],
  },
  {
    ref: '2 Kings 17:22',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'Jeroboam which he', by: '2 Kings 17:21' }],
  },
  {
    ref: '2 Kings 23:15',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Kings 23:15',
      },
    ],
  },
  {
    ref: '2 Kings 23:17',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'the altar of Bethel', by: '2 Kings 23:15' },
    ],
  },
  {
    ref: '2 Kings 23:30',
    kings: [{ reign: 'reign-jehoahaz', named: 'Jehoahaz the son of Josiah', by: '2 Kings 23:30' }],
  },
  {
    ref: '2 Kings 23:31',
    kings: [
      {
        reign: 'reign-jehoahaz',
        named:
          'Jehoahaz [was] twenty and three years old when he began to reign; and he reigned three months in Jerusalem',
        by: '2 Kings 23:31',
      },
    ],
  },
  {
    ref: '2 Kings 23:34',
    kings: [{ reign: 'reign-jehoahaz', named: 'took Jehoahaz away', by: '2 Kings 23:31' }],
  },
  {
    ref: '2 Kings 24:6',
    kings: [
      {
        reign: 'reign-jehoiachin',
        named: 'Jehoiakim slept with his fathers: and Jehoiachin his son',
        by: '2 Kings 24:6',
      },
    ],
  },
  {
    ref: '2 Kings 24:8',
    kings: [
      {
        reign: 'reign-jehoiachin',
        named:
          'Jehoiachin [was] eighteen years old when he began to reign, and he reigned in Jerusalem',
        by: '2 Kings 24:8',
      },
    ],
  },
  {
    ref: '2 Kings 24:12',
    kings: [
      { reign: 'reign-jehoiachin', named: 'Jehoiachin the king of Judah', by: '2 Kings 24:12' },
    ],
  },
  {
    ref: '2 Kings 24:15',
    kings: [
      { reign: 'reign-jehoiachin', named: 'he carried away Jehoiachin', by: '2 Kings 24:12' },
    ],
  },
  {
    ref: '2 Kings 25:27',
    kings: [{ reign: 'reign-jehoiachin', named: 'Jehoiachin king of Judah', by: '2 Kings 25:27' }],
  },
  {
    ref: '1 Chronicles 3:11',
    kings: [
      { reign: 'reign-jehoram', named: 'Joram his son, Ahaziah his son', by: '1 Chronicles 3:11' },
      { reign: 'reign-ahaziah', named: 'Joram his son, Ahaziah his son', by: '1 Chronicles 3:11' },
      { reign: 'reign-joash', named: 'Ahaziah his son, Joash his son', by: '1 Chronicles 3:11' },
    ],
  },
  {
    ref: '1 Chronicles 3:12',
    kings: [
      {
        reign: 'reign-azariah',
        named: 'Amaziah his son, Azariah his son',
        by: '1 Chronicles 3:12',
      },
    ],
  },
  {
    ref: '1 Chronicles 3:15',
    kings: [
      {
        reign: 'reign-jehoahaz',
        named:
          'sons of Josiah [were], the firstborn Johanan, the second Jehoiakim, the third Zedekiah, the fourth Shallum',
        by: '1 Chronicles 3:15',
      },
    ],
  },
  {
    ref: '1 Chronicles 3:16',
    kings: [
      { reign: 'reign-jehoiachin', named: 'sons of Jehoiakim: Jeconiah', by: '1 Chronicles 3:16' },
    ],
  },
  {
    ref: '1 Chronicles 3:17',
    kings: [{ reign: 'reign-jehoiachin', named: 'the sons of Jeconiah', by: '1 Chronicles 3:16' }],
  },
  {
    ref: '1 Chronicles 5:17',
    kings: [
      { reign: 'reign-jeroboam-ii-of-israel', named: 'Jeroboam king of Israel', by: 'Hosea 1:1' },
    ],
  },
  {
    ref: '2 Chronicles 9:29',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Chronicles 9:29',
      },
    ],
  },
  {
    ref: '2 Chronicles 10:2',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Chronicles 10:2',
      },
    ],
  },
  {
    ref: '2 Chronicles 10:3',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam and all', by: '2 Chronicles 10:2' },
    ],
  },
  {
    ref: '2 Chronicles 10:12',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam and all', by: '2 Chronicles 10:15' },
    ],
  },
  {
    ref: '2 Chronicles 10:15',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Chronicles 10:15',
      },
    ],
  },
  {
    ref: '2 Chronicles 11:4',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'going against Jeroboam',
        by: '2 Chronicles 10:15',
      },
    ],
  },
  {
    ref: '2 Chronicles 11:14',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam and his', by: '2 Chronicles 10:15' },
    ],
  },
  {
    ref: '2 Chronicles 12:15',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'between Rehoboam and Jeroboam',
        by: '2 Chronicles 13:6',
      },
    ],
  },
  {
    ref: '2 Chronicles 13:1',
    kings: [{ reign: 'reign-jeroboam-of-israel', named: 'king Jeroboam', by: '2 Chronicles 13:6' }],
  },
  {
    ref: '2 Chronicles 13:2',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'between Abijah and Jeroboam',
        by: '2 Chronicles 13:6',
      },
    ],
  },
  {
    ref: '2 Chronicles 13:3',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam also set', by: '2 Chronicles 13:6' },
    ],
  },
  {
    ref: '2 Chronicles 13:4',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, and all', by: '2 Chronicles 13:6' },
    ],
  },
  {
    ref: '2 Chronicles 13:6',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam the son of Nebat',
        by: '2 Chronicles 13:6',
      },
    ],
  },
  {
    ref: '2 Chronicles 13:8',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam made you', by: '2 Chronicles 13:6' },
    ],
  },
  {
    ref: '2 Chronicles 13:13',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam caused an', by: '2 Chronicles 13:6' },
    ],
  },
  {
    ref: '2 Chronicles 13:15',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'smote Jeroboam', by: '2 Chronicles 13:6' },
    ],
  },
  {
    ref: '2 Chronicles 13:19',
    kings: [
      { reign: 'reign-jeroboam-of-israel', named: 'Jeroboam, and took', by: '2 Chronicles 13:6' },
    ],
  },
  {
    ref: '2 Chronicles 13:20',
    kings: [
      {
        reign: 'reign-jeroboam-of-israel',
        named: 'Jeroboam recover strength',
        by: '2 Chronicles 13:6',
      },
    ],
  },
  {
    ref: '2 Chronicles 20:35',
    kings: [
      {
        reign: 'reign-ahaziah-of-israel',
        named: 'Ahaziah king of Israel',
        by: '2 Chronicles 20:35',
      },
    ],
  },
  {
    ref: '2 Chronicles 20:37',
    kings: [
      {
        reign: 'reign-ahaziah-of-israel',
        named: 'joined thyself with Ahaziah',
        by: '2 Chronicles 20:35',
      },
    ],
  },
  {
    ref: '2 Chronicles 21:1',
    kings: [
      {
        reign: 'reign-jehoram',
        named:
          'Jehoshaphat slept with his fathers, and was buried with his fathers in the city of David. And Jehoram his son',
        by: '2 Chronicles 21:1',
      },
    ],
  },
  {
    ref: '2 Chronicles 21:3',
    kings: [{ reign: 'reign-jehoram', named: 'Jehoram; because he', by: '2 Chronicles 21:1' }],
  },
  {
    ref: '2 Chronicles 21:4',
    kings: [{ reign: 'reign-jehoram', named: 'Jehoram was risen', by: '2 Chronicles 21:5' }],
  },
  {
    ref: '2 Chronicles 21:5',
    kings: [
      {
        reign: 'reign-jehoram',
        named:
          'Jehoram [was] thirty and two years old when he began to reign, and he reigned eight years in Jerusalem',
        by: '2 Chronicles 21:5',
      },
    ],
  },
  {
    ref: '2 Chronicles 21:9',
    kings: [{ reign: 'reign-jehoram', named: 'Jehoram went forth', by: '2 Chronicles 21:5' }],
  },
  {
    ref: '2 Chronicles 21:12',
    kings: [{ reign: 'reign-jehoram', named: 'a writing to him', by: '2 Chronicles 21:5' }],
  },
  {
    ref: '2 Chronicles 21:16',
    kings: [{ reign: 'reign-jehoram', named: 'against Jehoram', by: '2 Chronicles 22:1' }],
  },
  {
    ref: '2 Chronicles 21:17',
    kings: [
      { reign: 'reign-jehoram', named: 'his sons also, and his wives', by: '2 Chronicles 22:1' },
      {
        reign: 'reign-ahaziah',
        named: 'Jehoahaz, the youngest of his sons',
        by: '2 Chronicles 22:1',
      },
    ],
  },
  {
    ref: '2 Chronicles 22:1',
    kings: [
      {
        reign: 'reign-ahaziah',
        named: 'Ahaziah the son of Jehoram king of Judah',
        by: '2 Chronicles 22:1',
      },
      {
        reign: 'reign-jehoram',
        named: 'the son of Jehoram king of Judah',
        by: '2 Chronicles 22:1',
      },
    ],
  },
  {
    ref: '2 Chronicles 22:2',
    kings: [
      {
        reign: 'reign-ahaziah',
        named: 'Ahaziah when he began to reign, and he reigned one year in Jerusalem',
        by: '2 Chronicles 22:2',
      },
    ],
  },
  {
    ref: '2 Chronicles 22:5',
    kings: [
      {
        reign: 'reign-ahaziah',
        named: 'He walked also after their counsel',
        by: '2 Chronicles 22:6',
      },
      {
        reign: 'reign-jehoram-of-israel',
        named: 'Jehoram the son of Ahab king of Israel',
        by: '2 Chronicles 22:5',
      },
    ],
  },
  {
    ref: '2 Chronicles 22:6',
    kings: [
      {
        reign: 'reign-ahaziah',
        named: 'Azariah the son of Jehoram king of Judah',
        by: '2 Chronicles 22:6',
      },
      {
        reign: 'reign-jehoram',
        named: 'the son of Jehoram king of Judah',
        by: '2 Chronicles 22:6',
      },
      {
        reign: 'reign-jehoram-of-israel',
        named: 'Jehoram the son of Ahab',
        by: '2 Chronicles 22:6',
      },
    ],
  },
  {
    ref: '2 Chronicles 22:7',
    kings: [
      { reign: 'reign-ahaziah', named: 'the destruction of Ahaziah', by: '2 Chronicles 22:6' },
      { reign: 'reign-jehoram-of-israel', named: 'by coming to Joram', by: '2 Chronicles 22:6' },
    ],
  },
  {
    ref: '2 Chronicles 22:8',
    kings: [{ reign: 'reign-ahaziah', named: 'the brethren of Ahaziah', by: '2 Chronicles 22:6' }],
  },
  {
    ref: '2 Chronicles 22:9',
    kings: [{ reign: 'reign-ahaziah', named: 'he sought Ahaziah', by: '2 Chronicles 22:6' }],
  },
  {
    ref: '2 Chronicles 22:10',
    kings: [{ reign: 'reign-ahaziah', named: 'Ahaziah saw that', by: '2 Chronicles 22:6' }],
  },
  {
    ref: '2 Chronicles 22:11',
    kings: [
      { reign: 'reign-joash', named: 'Joash the son of Ahaziah', by: '2 Chronicles 22:11' },
      { reign: 'reign-ahaziah', named: 'the sister of Ahaziah', by: '2 Chronicles 22:6' },
      { reign: 'reign-jehoram', named: 'the daughter of king Jehoram', by: '2 Kings 8:29' },
    ],
  },
  {
    ref: '2 Chronicles 24:1',
    kings: [
      {
        reign: 'reign-joash',
        named:
          'Joash [was] seven years old when he began to reign, and he reigned forty years in Jerusalem',
        by: '2 Chronicles 24:1',
      },
    ],
  },
  {
    ref: '2 Chronicles 24:2',
    kings: [{ reign: 'reign-joash', named: 'Joash did [that', by: '2 Chronicles 24:1' }],
  },
  {
    ref: '2 Chronicles 24:4',
    kings: [{ reign: 'reign-joash', named: 'Joash was minded', by: '2 Chronicles 24:1' }],
  },
  {
    ref: '2 Chronicles 24:20',
    kings: [
      { reign: 'reign-joash', named: 'transgress ye the commandments', by: '2 Chronicles 24:1' },
    ],
  },
  {
    ref: '2 Chronicles 24:22',
    kings: [{ reign: 'reign-joash', named: 'Joash the king', by: '2 Chronicles 24:1' }],
  },
  {
    ref: '2 Chronicles 24:24',
    kings: [{ reign: 'reign-joash', named: 'judgment against Joash', by: '2 Chronicles 24:1' }],
  },
  {
    ref: '2 Chronicles 25:17',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Joash, the son of Jehoahaz, the son of Jehu, king of Israel',
        by: '2 Chronicles 25:17',
      },
      {
        reign: 'reign-jehoahaz-of-israel',
        named: 'the son of Jehoahaz, the son of Jehu, king of Israel',
        by: '2 Chronicles 25:17',
      },
    ],
  },
  {
    ref: '2 Chronicles 25:18',
    kings: [
      { reign: 'reign-jehoash-of-israel', named: 'Joash king of Israel', by: '2 Chronicles 25:18' },
    ],
  },
  {
    ref: '2 Chronicles 25:21',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Joash the king of Israel',
        by: '2 Chronicles 25:21',
      },
    ],
  },
  {
    ref: '2 Chronicles 25:23',
    kings: [
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Joash the king of Israel',
        by: '2 Chronicles 25:23',
      },
      {
        reign: 'reign-joash',
        named: 'Amaziah king of Judah, the son of Joash',
        by: '2 Chronicles 25:23',
      },
      { reign: 'reign-ahaziah', named: 'the son of Jehoahaz', by: '2 Chronicles 22:6' },
    ],
  },
  {
    ref: '2 Chronicles 25:25',
    kings: [
      { reign: 'reign-joash', named: 'the son of Joash king of Judah', by: '2 Chronicles 25:25' },
      {
        reign: 'reign-jehoash-of-israel',
        named: 'Joash son of Jehoahaz king of Israel',
        by: '2 Chronicles 25:25',
      },
      {
        reign: 'reign-jehoahaz-of-israel',
        named: 'son of Jehoahaz king of Israel',
        by: '2 Chronicles 25:25',
      },
    ],
  },
  {
    ref: '2 Chronicles 26:1',
    kings: [{ reign: 'reign-azariah', named: 'took Uzziah', by: '2 Chronicles 26:3' }],
  },
  {
    ref: '2 Chronicles 26:3',
    kings: [
      {
        reign: 'reign-azariah',
        named: 'Uzziah when he began to reign, and he reigned fifty and two years in Jerusalem',
        by: '2 Chronicles 26:3',
      },
    ],
  },
  {
    ref: '2 Chronicles 26:5',
    kings: [
      {
        reign: 'reign-azariah',
        named: 'he sought God in the days of Zechariah',
        by: '2 Chronicles 26:3',
      },
    ],
  },
  {
    ref: '2 Chronicles 26:8',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah: and his', by: '2 Chronicles 26:3' }],
  },
  {
    ref: '2 Chronicles 26:9',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah built towers', by: '2 Chronicles 26:3' }],
  },
  {
    ref: '2 Chronicles 26:11',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah had an', by: '2 Chronicles 26:3' }],
  },
  {
    ref: '2 Chronicles 26:14',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah prepared for', by: '2 Chronicles 26:23' }],
  },
  {
    ref: '2 Chronicles 26:18',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah the king', by: '2 Chronicles 26:23' }],
  },
  {
    ref: '2 Chronicles 26:19',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah was wroth', by: '2 Chronicles 26:23' }],
  },
  {
    ref: '2 Chronicles 26:21',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah the king', by: '2 Chronicles 26:23' }],
  },
  {
    ref: '2 Chronicles 26:22',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah, first and', by: '2 Chronicles 26:23' }],
  },
  {
    ref: '2 Chronicles 26:23',
    kings: [
      {
        reign: 'reign-azariah',
        named:
          'Uzziah slept with his fathers, and they buried him with his fathers in the field of the burial which [belonged] to the kings; for they said, He [is] a leper: and Jotham his son',
        by: '2 Chronicles 26:23',
      },
    ],
  },
  {
    ref: '2 Chronicles 27:2',
    kings: [{ reign: 'reign-azariah', named: 'his father Uzziah', by: '2 Chronicles 26:23' }],
  },
  {
    ref: '2 Chronicles 36:1',
    kings: [
      { reign: 'reign-jehoahaz', named: 'Jehoahaz the son of Josiah', by: '2 Chronicles 36:1' },
    ],
  },
  {
    ref: '2 Chronicles 36:2',
    kings: [
      {
        reign: 'reign-jehoahaz',
        named:
          'Jehoahaz [was] twenty and three years old when he began to reign, and he reigned three months in Jerusalem',
        by: '2 Chronicles 36:2',
      },
    ],
  },
  {
    ref: '2 Chronicles 36:4',
    kings: [{ reign: 'reign-jehoahaz', named: 'Jehoahaz his brother', by: '2 Chronicles 36:2' }],
  },
  {
    ref: '2 Chronicles 36:8',
    kings: [{ reign: 'reign-jehoiachin', named: 'Jehoiachin his son', by: '2 Chronicles 36:9' }],
  },
  {
    ref: '2 Chronicles 36:9',
    kings: [
      {
        reign: 'reign-jehoiachin',
        named:
          'Jehoiachin [was] eight years old when he began to reign, and he reigned three months and ten days in Jerusalem',
        by: '2 Chronicles 36:9',
      },
    ],
  },
  {
    ref: 'Esther 2:6',
    kings: [{ reign: 'reign-jehoiachin', named: 'Jeconiah king of Judah', by: 'Esther 2:6' }],
  },
  {
    ref: 'Isaiah 1:1',
    kings: [
      {
        reign: 'reign-azariah',
        named: 'Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah',
        by: 'Isaiah 1:1',
      },
    ],
  },
  {
    ref: 'Isaiah 6:1',
    kings: [{ reign: 'reign-azariah', named: 'king Uzziah', by: 'Isaiah 7:1' }],
  },
  {
    ref: 'Isaiah 7:1',
    kings: [
      { reign: 'reign-azariah', named: 'the son of Uzziah, king of Judah', by: 'Isaiah 7:1' },
    ],
  },
  {
    ref: 'Jeremiah 22:11',
    kings: [
      {
        reign: 'reign-jehoahaz',
        named: 'Shallum the son of Josiah king of Judah',
        by: 'Jeremiah 22:11',
      },
    ],
  },
  {
    ref: 'Jeremiah 22:24',
    kings: [
      {
        reign: 'reign-jehoiachin',
        named: 'Coniah the son of Jehoiakim king of Judah',
        by: 'Jeremiah 22:24',
      },
    ],
  },
  {
    ref: 'Jeremiah 22:28',
    kings: [{ reign: 'reign-jehoiachin', named: 'this man Coniah', by: 'Jeremiah 22:24' }],
  },
  {
    ref: 'Jeremiah 24:1',
    kings: [
      {
        reign: 'reign-jehoiachin',
        named: 'Jeconiah the son of Jehoiakim king of Judah',
        by: 'Jeremiah 24:1',
      },
    ],
  },
  {
    ref: 'Jeremiah 27:20',
    kings: [
      {
        reign: 'reign-jehoiachin',
        named: 'Jeconiah the son of Jehoiakim king of Judah',
        by: 'Jeremiah 27:20',
      },
    ],
  },
  {
    ref: 'Jeremiah 28:4',
    kings: [
      {
        reign: 'reign-jehoiachin',
        named: 'Jeconiah the son of Jehoiakim king of Judah',
        by: 'Jeremiah 28:4',
      },
    ],
  },
  {
    ref: 'Jeremiah 29:2',
    kings: [{ reign: 'reign-jehoiachin', named: 'Jeconiah the king', by: 'Jeremiah 28:4' }],
  },
  {
    ref: 'Jeremiah 37:1',
    kings: [
      { reign: 'reign-jehoiachin', named: 'Coniah the son of Jehoiakim', by: 'Jeremiah 37:1' },
    ],
  },
  {
    ref: 'Jeremiah 52:31',
    kings: [{ reign: 'reign-jehoiachin', named: 'Jehoiachin king of Judah', by: 'Jeremiah 52:31' }],
  },
  {
    ref: 'Ezekiel 1:2',
    kings: [{ reign: 'reign-jehoiachin', named: "Jehoiachin's captivity", by: '2 Kings 25:27' }],
  },
  {
    ref: 'Hosea 1:1',
    kings: [
      {
        reign: 'reign-azariah',
        named: 'Uzziah, Jotham, Ahaz, [and] Hezekiah, kings of Judah',
        by: 'Hosea 1:1',
      },
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'Jeroboam the son of Joash, king of Israel',
        by: 'Hosea 1:1',
      },
      {
        reign: 'reign-jehoash-of-israel',
        named: 'the son of Joash, king of Israel',
        by: 'Hosea 1:1',
      },
    ],
  },
  {
    ref: 'Amos 1:1',
    kings: [
      { reign: 'reign-azariah', named: 'Uzziah king of Judah', by: 'Amos 1:1' },
      {
        reign: 'reign-jeroboam-ii-of-israel',
        named: 'Jeroboam the son of Joash king of Israel',
        by: 'Amos 1:1',
      },
      {
        reign: 'reign-jehoash-of-israel',
        named: 'the son of Joash king of Israel',
        by: 'Amos 1:1',
      },
    ],
  },
  {
    ref: 'Amos 7:9',
    kings: [{ reign: 'reign-jeroboam-ii-of-israel', named: 'Jeroboam with the', by: 'Amos 1:1' }],
  },
  {
    ref: 'Amos 7:10',
    kings: [
      { reign: 'reign-jeroboam-ii-of-israel', named: 'Jeroboam king of Israel', by: 'Amos 1:1' },
    ],
  },
  {
    ref: 'Amos 7:11',
    kings: [{ reign: 'reign-jeroboam-ii-of-israel', named: 'Jeroboam shall die', by: 'Amos 1:1' }],
  },
  {
    ref: 'Zechariah 14:5',
    kings: [{ reign: 'reign-azariah', named: 'Uzziah king of Judah', by: 'Zechariah 14:5' }],
  },
  {
    ref: 'Matthew 1:8',
    kings: [{ reign: 'reign-jehoram', named: 'Josaphat begat Joram', by: 'Matthew 1:8' }],
  },
];

/** The verses in hand that print a name two kings share and mean another man. */
export const otherMen: ReadonlyArray<OtherMan> = [
  { ref: '2 Kings 22:14', named: 'Shallum the son of Tikvah' },
];
