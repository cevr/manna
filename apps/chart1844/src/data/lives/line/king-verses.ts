import type { KingVerse } from './schema.ts';

/**
 * Every other verse a record of the line quotes that names a king in its own words, with the king it tells of or dates
 * by, and the kings beside him whom the table of namesakes leaves out of a verse it has. A king's words are his name or,
 * where the verse has only "he" or "the king", the words for him and the verse near it that names him (`by`). `others` are
 * the names that are not his there: a man who is no king, or a king the verse only recalls. The four verses of Matthew
 * are those that call Azariah Ozias and Jehoiachin Jechonias. Each king was set by hand, by reading the verse.
 */
export const kingVerses: ReadonlyArray<KingVerse> = [
  {
    ref: '1 Samuel 10:21',
    kings: [{ reign: 'reign-saul', named: 'Saul the son of Kish', by: '1 Samuel 10:21' }],
  },
  { ref: '1 Samuel 11:15', kings: [{ reign: 'reign-saul', named: 'Saul', by: '1 Samuel 11:15' }] },
  {
    ref: '2 Samuel 2:10',
    kings: [{ reign: 'reign-david', named: 'David', by: '2 Samuel 2:10' }],
    others: ["Saul's son"],
  },
  { ref: '2 Samuel 5:4', kings: [{ reign: 'reign-david', named: 'David', by: '2 Samuel 5:4' }] },
  { ref: '2 Samuel 12:1', kings: [{ reign: 'reign-david', named: 'David', by: '2 Samuel 12:1' }] },
  {
    ref: '2 Samuel 24:11',
    kings: [{ reign: 'reign-david', named: 'David', by: '2 Samuel 24:11' }],
  },
  {
    ref: '1 Kings 1:39',
    kings: [{ reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 1:39' }],
  },
  {
    ref: '1 Kings 1:43',
    kings: [
      { reign: 'reign-david', named: 'king David', by: '1 Kings 1:43' },
      { reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 1:43' },
    ],
  },
  {
    ref: '1 Kings 2:12',
    kings: [{ reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 2:12' }],
    others: ['David his father'],
  },
  {
    ref: '1 Kings 6:14',
    kings: [{ reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 6:14' }],
  },
  {
    ref: '1 Kings 11:26',
    kings: [{ reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 11:26' }],
  },
  {
    ref: '1 Kings 11:27',
    kings: [
      { reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 11:27' },
      { reign: 'reign-jeroboam-of-israel', named: 'he lifted up', by: '1 Kings 11:26' },
    ],
  },
  {
    ref: '1 Kings 11:28',
    kings: [{ reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 11:28' }],
  },
  {
    ref: '1 Kings 11:31',
    kings: [{ reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 11:31' }],
  },
  {
    ref: '1 Kings 11:42',
    kings: [{ reign: 'reign-solomon', named: 'Solomon', by: '1 Kings 11:42' }],
  },
  {
    ref: '1 Kings 12:23',
    kings: [
      {
        reign: 'reign-rehoboam',
        named: 'Rehoboam, the son of Solomon, king of Judah',
        by: '1 Kings 12:23',
      },
    ],
  },
  {
    ref: '1 Kings 14:20',
    kings: [{ reign: 'reign-nadab-of-israel', named: 'Nadab', by: '1 Kings 14:20' }],
  },
  {
    ref: '1 Kings 14:21',
    kings: [{ reign: 'reign-rehoboam', named: 'Rehoboam the son of Solomon', by: '1 Kings 14:21' }],
  },
  {
    ref: '1 Kings 14:31',
    kings: [
      { reign: 'reign-rehoboam', named: 'Rehoboam', by: '1 Kings 14:31' },
      { reign: 'reign-abijam', named: 'Abijam', by: '1 Kings 14:31' },
    ],
  },
  { ref: '1 Kings 15:1', kings: [{ reign: 'reign-abijam', named: 'Abijam', by: '1 Kings 15:1' }] },
  {
    ref: '1 Kings 15:8',
    kings: [
      { reign: 'reign-abijam', named: 'Abijam', by: '1 Kings 15:8' },
      { reign: 'reign-asa', named: 'Asa', by: '1 Kings 15:8' },
    ],
  },
  {
    ref: '1 Kings 15:11',
    kings: [{ reign: 'reign-asa', named: 'Asa', by: '1 Kings 15:11' }],
    others: ['David his father'],
  },
  {
    ref: '1 Kings 15:25',
    kings: [
      { reign: 'reign-asa', named: 'Asa king of Judah', by: '1 Kings 15:25' },
      { reign: 'reign-nadab-of-israel', named: 'Nadab the son of Jeroboam', by: '1 Kings 15:25' },
    ],
  },
  {
    ref: '1 Kings 15:27',
    kings: [
      { reign: 'reign-nadab-of-israel', named: 'Nadab', by: '1 Kings 15:27' },
      { reign: 'reign-baasha-of-israel', named: 'Baasha the son of Ahijah', by: '1 Kings 15:27' },
    ],
  },
  {
    ref: '1 Kings 15:28',
    kings: [
      { reign: 'reign-asa', named: 'Asa king of Judah', by: '1 Kings 15:28' },
      { reign: 'reign-baasha-of-israel', named: 'Baasha', by: '1 Kings 15:28' },
    ],
  },
  {
    ref: '1 Kings 15:33',
    kings: [
      { reign: 'reign-asa', named: 'Asa king of Judah', by: '1 Kings 15:33' },
      { reign: 'reign-baasha-of-israel', named: 'Baasha the son of Ahijah', by: '1 Kings 15:33' },
    ],
  },
  {
    ref: '1 Kings 16:7',
    kings: [{ reign: 'reign-baasha-of-israel', named: 'Baasha', by: '1 Kings 16:7' }],
    others: ['Jehu the son of Hanani'],
  },
  {
    ref: '1 Kings 16:8',
    kings: [
      { reign: 'reign-asa', named: 'Asa king of Judah', by: '1 Kings 16:8' },
      { reign: 'reign-elah-of-israel', named: 'Elah the son of Baasha', by: '1 Kings 16:8' },
    ],
  },
  {
    ref: '1 Kings 16:9',
    kings: [
      { reign: 'reign-zimri-of-israel', named: 'Zimri', by: '1 Kings 16:9' },
      { reign: 'reign-elah-of-israel', named: 'conspired against him', by: '1 Kings 16:8' },
    ],
  },
  {
    ref: '1 Kings 16:10',
    kings: [
      { reign: 'reign-asa', named: 'Asa king of Judah', by: '1 Kings 16:10' },
      { reign: 'reign-zimri-of-israel', named: 'Zimri', by: '1 Kings 16:10' },
      { reign: 'reign-elah-of-israel', named: 'smote him', by: '1 Kings 16:8' },
    ],
  },
  {
    ref: '1 Kings 16:15',
    kings: [
      { reign: 'reign-asa', named: 'Asa king of Judah', by: '1 Kings 16:15' },
      { reign: 'reign-zimri-of-israel', named: 'Zimri', by: '1 Kings 16:15' },
    ],
  },
  {
    ref: '1 Kings 16:16',
    kings: [
      { reign: 'reign-zimri-of-israel', named: 'Zimri', by: '1 Kings 16:16' },
      { reign: 'reign-omri-of-israel', named: 'Omri', by: '1 Kings 16:16' },
    ],
  },
  {
    ref: '1 Kings 16:18',
    kings: [{ reign: 'reign-zimri-of-israel', named: 'Zimri', by: '1 Kings 16:18' }],
  },
  {
    ref: '1 Kings 16:21',
    kings: [{ reign: 'reign-omri-of-israel', named: 'Omri', by: '1 Kings 16:21' }],
  },
  {
    ref: '1 Kings 16:22',
    kings: [{ reign: 'reign-omri-of-israel', named: 'Omri', by: '1 Kings 16:22' }],
  },
  {
    ref: '1 Kings 16:23',
    kings: [
      { reign: 'reign-asa', named: 'Asa king of Judah', by: '1 Kings 16:23' },
      { reign: 'reign-omri-of-israel', named: 'Omri', by: '1 Kings 16:23' },
    ],
  },
  {
    ref: '1 Kings 16:29',
    kings: [
      { reign: 'reign-asa', named: 'Asa king of Judah', by: '1 Kings 16:29' },
      { reign: 'reign-ahab-of-israel', named: 'Ahab the son of Omri', by: '1 Kings 16:29' },
    ],
  },
  {
    ref: '1 Kings 16:31',
    kings: [
      { reign: 'reign-ahab-of-israel', named: 'he took to wife Jezebel', by: '1 Kings 16:29' },
    ],
  },
  {
    ref: '1 Kings 17:1',
    kings: [{ reign: 'reign-ahab-of-israel', named: 'Ahab', by: '1 Kings 17:1' }],
  },
  {
    ref: '1 Kings 20:13',
    kings: [{ reign: 'reign-ahab-of-israel', named: 'Ahab king of Israel', by: '1 Kings 20:13' }],
  },
  {
    ref: '1 Kings 22:8',
    kings: [
      { reign: 'reign-jehoshaphat', named: 'Jehoshaphat', by: '1 Kings 22:8' },
      { reign: 'reign-ahab-of-israel', named: 'the king of Israel', by: '1 Kings 20:13' },
    ],
  },
  {
    ref: '1 Kings 22:41',
    kings: [
      { reign: 'reign-jehoshaphat', named: 'Jehoshaphat the son of Asa', by: '1 Kings 22:41' },
      { reign: 'reign-ahab-of-israel', named: 'Ahab king of Israel', by: '1 Kings 22:41' },
    ],
  },
  {
    ref: '1 Kings 22:42',
    kings: [{ reign: 'reign-jehoshaphat', named: 'Jehoshaphat', by: '1 Kings 22:42' }],
  },
  {
    ref: '1 Kings 22:51',
    kings: [
      { reign: 'reign-jehoshaphat', named: 'Jehoshaphat king of Judah', by: '1 Kings 22:51' },
    ],
  },
  {
    ref: '2 Kings 3:1',
    kings: [{ reign: 'reign-jehoshaphat', named: 'Jehoshaphat king of Judah', by: '2 Kings 3:1' }],
  },
  {
    ref: '2 Kings 8:16',
    kings: [{ reign: 'reign-jehoshaphat', named: 'Jehoshaphat', by: '2 Kings 8:16' }],
  },
  {
    ref: '2 Kings 8:18',
    kings: [{ reign: 'reign-jehoram', named: 'he walked', by: '2 Kings 8:16' }],
  },
  {
    ref: '2 Kings 8:26',
    kings: [{ reign: 'reign-athaliah', named: 'Athaliah', by: '2 Kings 8:26' }],
  },
  {
    ref: '2 Kings 9:2',
    kings: [
      { reign: 'reign-jehu-of-israel', named: 'Jehu the son of Jehoshaphat', by: '2 Kings 9:2' },
    ],
  },
  {
    ref: '2 Kings 9:14',
    kings: [
      { reign: 'reign-jehu-of-israel', named: 'Jehu the son of Jehoshaphat', by: '2 Kings 9:14' },
    ],
  },
  {
    ref: '2 Kings 9:24',
    kings: [{ reign: 'reign-jehu-of-israel', named: 'Jehu', by: '2 Kings 9:24' }],
  },
  {
    ref: '2 Kings 9:27',
    kings: [{ reign: 'reign-jehu-of-israel', named: 'Jehu', by: '2 Kings 9:27' }],
  },
  {
    ref: '2 Kings 10:28',
    kings: [{ reign: 'reign-jehu-of-israel', named: 'Jehu', by: '2 Kings 10:28' }],
  },
  {
    ref: '2 Kings 10:36',
    kings: [{ reign: 'reign-jehu-of-israel', named: 'Jehu', by: '2 Kings 10:36' }],
  },
  {
    ref: '2 Kings 11:1',
    kings: [{ reign: 'reign-athaliah', named: 'Athaliah', by: '2 Kings 11:1' }],
  },
  {
    ref: '2 Kings 11:2',
    kings: [{ reign: 'reign-athaliah', named: 'Athaliah', by: '2 Kings 11:2' }],
  },
  {
    ref: '2 Kings 11:3',
    kings: [
      { reign: 'reign-athaliah', named: 'Athaliah', by: '2 Kings 11:3' },
      { reign: 'reign-joash', named: 'he was with her hid', by: '2 Kings 11:2' },
    ],
  },
  {
    ref: '2 Kings 12:1',
    kings: [{ reign: 'reign-jehu-of-israel', named: 'Jehu', by: '2 Kings 12:1' }],
  },
  {
    ref: '2 Kings 14:1',
    kings: [
      {
        reign: 'reign-amaziah',
        named: 'Amaziah the son of Joash king of Judah',
        by: '2 Kings 14:1',
      },
    ],
  },
  { ref: '2 Kings 14:21', kings: [], others: ['his father Amaziah'] },
  {
    ref: '2 Kings 14:23',
    kings: [
      {
        reign: 'reign-amaziah',
        named: 'Amaziah the son of Joash king of Judah',
        by: '2 Kings 14:23',
      },
    ],
  },
  {
    ref: '2 Kings 15:5',
    kings: [
      { reign: 'reign-jotham', named: 'Jotham', by: '2 Kings 15:5' },
      { reign: 'reign-azariah', named: 'the king, so that he was a leper', by: '2 Kings 15:1' },
    ],
  },
  {
    ref: '2 Kings 15:8',
    kings: [
      {
        reign: 'reign-zachariah-of-israel',
        named: 'Zachariah the son of Jeroboam',
        by: '2 Kings 15:8',
      },
    ],
  },
  {
    ref: '2 Kings 15:10',
    kings: [{ reign: 'reign-zachariah-of-israel', named: 'against him', by: '2 Kings 15:8' }],
  },
  {
    ref: '2 Kings 15:14',
    kings: [
      { reign: 'reign-menahem-of-israel', named: 'Menahem the son of Gadi', by: '2 Kings 15:14' },
    ],
  },
  {
    ref: '2 Kings 15:17',
    kings: [
      { reign: 'reign-menahem-of-israel', named: 'Menahem the son of Gadi', by: '2 Kings 15:17' },
    ],
  },
  {
    ref: '2 Kings 15:19',
    kings: [{ reign: 'reign-menahem-of-israel', named: 'Menahem', by: '2 Kings 15:19' }],
  },
  {
    ref: '2 Kings 15:23',
    kings: [
      {
        reign: 'reign-pekahiah-of-israel',
        named: 'Pekahiah the son of Menahem',
        by: '2 Kings 15:23',
      },
    ],
  },
  {
    ref: '2 Kings 15:25',
    kings: [
      { reign: 'reign-pekah-of-israel', named: 'Pekah the son of Remaliah', by: '2 Kings 15:25' },
      { reign: 'reign-pekahiah-of-israel', named: 'against him', by: '2 Kings 15:23' },
    ],
  },
  {
    ref: '2 Kings 15:27',
    kings: [
      { reign: 'reign-pekah-of-israel', named: 'Pekah the son of Remaliah', by: '2 Kings 15:27' },
    ],
  },
  {
    ref: '2 Kings 15:29',
    kings: [{ reign: 'reign-pekah-of-israel', named: 'Pekah king of Israel', by: '2 Kings 15:29' }],
  },
  {
    ref: '2 Kings 15:32',
    kings: [
      {
        reign: 'reign-jotham',
        named: 'Jotham the son of Uzziah king of Judah',
        by: '2 Kings 15:32',
      },
      {
        reign: 'reign-pekah-of-israel',
        named: 'Pekah the son of Remaliah king of Israel',
        by: '2 Kings 15:32',
      },
    ],
  },
  {
    ref: '2 Kings 16:1',
    kings: [
      { reign: 'reign-ahaz', named: 'Ahaz the son of Jotham king of Judah', by: '2 Kings 16:1' },
      { reign: 'reign-pekah-of-israel', named: 'Pekah the son of Remaliah', by: '2 Kings 16:1' },
    ],
  },
  {
    ref: '2 Kings 16:2',
    kings: [{ reign: 'reign-ahaz', named: 'Ahaz', by: '2 Kings 16:2' }],
    others: ['David his father'],
  },
  { ref: '2 Kings 16:7', kings: [{ reign: 'reign-ahaz', named: 'Ahaz', by: '2 Kings 16:7' }] },
  {
    ref: '2 Kings 17:1',
    kings: [
      { reign: 'reign-ahaz', named: 'Ahaz king of Judah', by: '2 Kings 17:1' },
      { reign: 'reign-hoshea-of-israel', named: 'Hoshea the son of Elah', by: '2 Kings 17:1' },
    ],
  },
  {
    ref: '2 Kings 17:4',
    kings: [{ reign: 'reign-hoshea-of-israel', named: 'Hoshea', by: '2 Kings 17:4' }],
  },
  {
    ref: '2 Kings 17:6',
    kings: [{ reign: 'reign-hoshea-of-israel', named: 'Hoshea', by: '2 Kings 17:6' }],
  },
  {
    ref: '2 Kings 18:1',
    kings: [
      {
        reign: 'reign-hezekiah',
        named: 'Hezekiah the son of Ahaz king of Judah',
        by: '2 Kings 18:1',
      },
      { reign: 'reign-hoshea-of-israel', named: 'Hoshea', by: '2 Kings 18:1' },
    ],
  },
  {
    ref: '2 Kings 18:2',
    kings: [{ reign: 'reign-hezekiah', named: 'he', by: '2 Kings 18:1' }],
    others: ['Zachariah'],
  },
  {
    ref: '2 Kings 18:10',
    kings: [
      { reign: 'reign-hezekiah', named: 'Hezekiah', by: '2 Kings 18:10' },
      { reign: 'reign-hoshea-of-israel', named: 'Hoshea king of Israel', by: '2 Kings 18:10' },
    ],
  },
  {
    ref: '2 Kings 20:1',
    kings: [{ reign: 'reign-hezekiah', named: 'Hezekiah', by: '2 Kings 20:1' }],
  },
  {
    ref: '2 Kings 20:21',
    kings: [
      { reign: 'reign-hezekiah', named: 'Hezekiah', by: '2 Kings 20:21' },
      { reign: 'reign-manasseh', named: 'Manasseh', by: '2 Kings 20:21' },
    ],
  },
  {
    ref: '2 Kings 21:1',
    kings: [{ reign: 'reign-manasseh', named: 'Manasseh', by: '2 Kings 21:1' }],
  },
  {
    ref: '2 Kings 21:18',
    kings: [
      { reign: 'reign-manasseh', named: 'Manasseh', by: '2 Kings 21:18' },
      { reign: 'reign-amon', named: 'Amon', by: '2 Kings 21:18' },
    ],
  },
  { ref: '2 Kings 21:19', kings: [{ reign: 'reign-amon', named: 'Amon', by: '2 Kings 21:19' }] },
  { ref: '2 Kings 21:23', kings: [{ reign: 'reign-amon', named: 'Amon', by: '2 Kings 21:23' }] },
  {
    ref: '2 Kings 21:24',
    kings: [
      { reign: 'reign-amon', named: 'king Amon', by: '2 Kings 21:24' },
      { reign: 'reign-josiah', named: 'Josiah', by: '2 Kings 21:24' },
    ],
  },
  { ref: '2 Kings 22:1', kings: [{ reign: 'reign-josiah', named: 'Josiah', by: '2 Kings 22:1' }] },
  {
    ref: '2 Kings 22:3',
    kings: [{ reign: 'reign-josiah', named: 'king Josiah', by: '2 Kings 22:3' }],
  },
  {
    ref: '2 Kings 23:29',
    kings: [{ reign: 'reign-josiah', named: 'king Josiah', by: '2 Kings 23:29' }],
  },
  {
    ref: '2 Kings 23:34',
    kings: [{ reign: 'reign-jehoiakim', named: 'Jehoiakim', by: '2 Kings 23:34' }],
    others: ['Josiah his father'],
  },
  {
    ref: '2 Kings 23:36',
    kings: [{ reign: 'reign-jehoiakim', named: 'Jehoiakim', by: '2 Kings 23:36' }],
  },
  {
    ref: '2 Kings 24:6',
    kings: [{ reign: 'reign-jehoiakim', named: 'Jehoiakim', by: '2 Kings 24:6' }],
  },
  {
    ref: '2 Kings 24:17',
    kings: [
      { reign: 'reign-zedekiah', named: 'Zedekiah', by: '2 Kings 24:17' },
      { reign: 'reign-jehoiachin', named: "his father's brother", by: '2 Kings 24:15' },
    ],
  },
  {
    ref: '2 Kings 24:18',
    kings: [{ reign: 'reign-zedekiah', named: 'Zedekiah', by: '2 Kings 24:18' }],
  },
  {
    ref: '2 Kings 25:2',
    kings: [{ reign: 'reign-zedekiah', named: 'king Zedekiah', by: '2 Kings 25:2' }],
  },
  {
    ref: '1 Chronicles 25:1',
    kings: [{ reign: 'reign-david', named: 'David', by: '1 Chronicles 25:1' }],
  },
  {
    ref: '1 Chronicles 29:26',
    kings: [{ reign: 'reign-david', named: 'David the son of Jesse', by: '1 Chronicles 29:26' }],
  },
  {
    ref: '2 Chronicles 9:29',
    kings: [{ reign: 'reign-solomon', named: 'Solomon', by: '2 Chronicles 9:29' }],
  },
  {
    ref: '2 Chronicles 12:13',
    kings: [{ reign: 'reign-rehoboam', named: 'king Rehoboam', by: '2 Chronicles 12:13' }],
  },
  {
    ref: '2 Chronicles 12:15',
    kings: [{ reign: 'reign-rehoboam', named: 'Rehoboam', by: '2 Chronicles 12:15' }],
  },
  {
    ref: '2 Chronicles 13:1',
    kings: [{ reign: 'reign-abijam', named: 'Abijah', by: '2 Chronicles 13:1' }],
  },
  {
    ref: '2 Chronicles 13:22',
    kings: [{ reign: 'reign-abijam', named: 'Abijah', by: '2 Chronicles 13:22' }],
  },
  { ref: '2 Chronicles 15:1', kings: [], others: ['Azariah the son of Oded'] },
  {
    ref: '2 Chronicles 15:2',
    kings: [{ reign: 'reign-asa', named: 'Asa', by: '2 Chronicles 15:2' }],
  },
  {
    ref: '2 Chronicles 16:7',
    kings: [{ reign: 'reign-asa', named: 'Asa king of Judah', by: '2 Chronicles 16:7' }],
  },
  {
    ref: '2 Chronicles 18:3',
    kings: [
      { reign: 'reign-jehoshaphat', named: 'Jehoshaphat king of Judah', by: '2 Chronicles 18:3' },
      { reign: 'reign-ahab-of-israel', named: 'Ahab king of Israel', by: '2 Chronicles 18:3' },
    ],
  },
  {
    ref: '2 Chronicles 18:4',
    kings: [
      { reign: 'reign-jehoshaphat', named: 'Jehoshaphat', by: '2 Chronicles 18:4' },
      { reign: 'reign-ahab-of-israel', named: 'the king of Israel', by: '2 Chronicles 18:3' },
    ],
  },
  {
    ref: '2 Chronicles 18:6',
    kings: [
      { reign: 'reign-jehoshaphat', named: 'Jehoshaphat', by: '2 Chronicles 18:6' },
      { reign: 'reign-ahab-of-israel', named: 'we', by: '2 Chronicles 18:3' },
    ],
  },
  {
    ref: '2 Chronicles 18:7',
    kings: [
      { reign: 'reign-jehoshaphat', named: 'Jehoshaphat', by: '2 Chronicles 18:7' },
      { reign: 'reign-ahab-of-israel', named: 'the king of Israel', by: '2 Chronicles 18:3' },
    ],
  },
  {
    ref: '2 Chronicles 19:2',
    kings: [{ reign: 'reign-jehoshaphat', named: 'king Jehoshaphat', by: '2 Chronicles 19:2' }],
    others: ['Jehu the son of Hanani'],
  },
  {
    ref: '2 Chronicles 20:15',
    kings: [{ reign: 'reign-jehoshaphat', named: 'king Jehoshaphat', by: '2 Chronicles 20:15' }],
  },
  {
    ref: '2 Chronicles 20:37',
    kings: [{ reign: 'reign-jehoshaphat', named: 'Jehoshaphat', by: '2 Chronicles 20:37' }],
  },
  { ref: '2 Chronicles 21:7', kings: [], others: ['made with David'] },
  {
    ref: '2 Chronicles 21:12',
    kings: [],
    others: ['David thy father', 'Jehoshaphat thy father', 'Asa king of Judah'],
  },
  {
    ref: '2 Chronicles 25:9',
    kings: [{ reign: 'reign-amaziah', named: 'Amaziah', by: '2 Chronicles 25:9' }],
  },
  {
    ref: '2 Chronicles 25:15',
    kings: [{ reign: 'reign-amaziah', named: 'Amaziah', by: '2 Chronicles 25:15' }],
  },
  { ref: '2 Chronicles 26:1', kings: [], others: ['his father Amaziah'] },
  {
    ref: '2 Chronicles 28:1',
    kings: [{ reign: 'reign-ahaz', named: 'Ahaz', by: '2 Chronicles 28:1' }],
    others: ['David his father'],
  },
  {
    ref: '2 Chronicles 28:6',
    kings: [
      {
        reign: 'reign-pekah-of-israel',
        named: 'Pekah the son of Remaliah',
        by: '2 Chronicles 28:6',
      },
    ],
  },
  {
    ref: '2 Chronicles 29:30',
    kings: [{ reign: 'reign-hezekiah', named: 'Hezekiah', by: '2 Chronicles 29:30' }],
    others: ['the words of David'],
  },
  {
    ref: '2 Chronicles 33:11',
    kings: [{ reign: 'reign-manasseh', named: 'Manasseh', by: '2 Chronicles 33:11' }],
  },
  {
    ref: '2 Chronicles 35:15',
    kings: [{ reign: 'reign-david', named: 'David', by: '2 Chronicles 35:15' }],
  },
  {
    ref: '2 Chronicles 36:22',
    kings: [{ reign: 'reign-cyrus', named: 'Cyrus king of Persia', by: '2 Chronicles 36:22' }],
  },
  {
    ref: 'Ezra 1:1',
    kings: [{ reign: 'reign-cyrus', named: 'Cyrus king of Persia', by: 'Ezra 1:1' }],
  },
  {
    ref: 'Ezra 4:24',
    kings: [{ reign: 'reign-darius', named: 'Darius king of Persia', by: 'Ezra 4:24' }],
  },
  { ref: 'Ezra 6:15', kings: [{ reign: 'reign-darius', named: 'Darius', by: 'Ezra 6:15' }] },
  { ref: 'Ezra 7:7', kings: [{ reign: 'reign-artaxerxes', named: 'Artaxerxes', by: 'Ezra 7:7' }] },
  {
    ref: 'Isaiah 1:1',
    kings: [
      { reign: 'reign-jotham', named: 'Jotham', by: 'Isaiah 1:1' },
      { reign: 'reign-ahaz', named: 'Ahaz', by: 'Isaiah 1:1' },
      { reign: 'reign-hezekiah', named: 'Hezekiah', by: 'Isaiah 1:1' },
    ],
  },
  { ref: 'Isaiah 7:3', kings: [{ reign: 'reign-ahaz', named: 'Ahaz', by: 'Isaiah 7:3' }] },
  {
    ref: 'Jeremiah 1:2',
    kings: [
      { reign: 'reign-josiah', named: 'Josiah the son of Amon king of Judah', by: 'Jeremiah 1:2' },
    ],
  },
  {
    ref: 'Jeremiah 1:3',
    kings: [
      {
        reign: 'reign-jehoiakim',
        named: 'Jehoiakim the son of Josiah king of Judah',
        by: 'Jeremiah 1:3',
      },
      {
        reign: 'reign-zedekiah',
        named: 'Zedekiah the son of Josiah king of Judah',
        by: 'Jeremiah 1:3',
      },
    ],
  },
  {
    ref: 'Jeremiah 26:21',
    kings: [{ reign: 'reign-jehoiakim', named: 'Jehoiakim', by: 'Jeremiah 26:21' }],
  },
  {
    ref: 'Daniel 1:1',
    kings: [{ reign: 'reign-jehoiakim', named: 'Jehoiakim king of Judah', by: 'Daniel 1:1' }],
  },
  { ref: 'Daniel 1:6', kings: [], others: ['Hananiah, Mishael, and Azariah'] },
  { ref: 'Daniel 1:21', kings: [{ reign: 'reign-cyrus', named: 'king Cyrus', by: 'Daniel 1:21' }] },
  {
    ref: 'Daniel 10:1',
    kings: [{ reign: 'reign-cyrus', named: 'Cyrus king of Persia', by: 'Daniel 10:1' }],
  },
  {
    ref: 'Hosea 1:1',
    kings: [
      { reign: 'reign-jotham', named: 'Jotham', by: 'Hosea 1:1' },
      { reign: 'reign-ahaz', named: 'Ahaz', by: 'Hosea 1:1' },
      { reign: 'reign-hezekiah', named: 'Hezekiah', by: 'Hosea 1:1' },
    ],
  },
  {
    ref: 'Micah 1:1',
    kings: [
      { reign: 'reign-jotham', named: 'Jotham', by: 'Micah 1:1' },
      { reign: 'reign-ahaz', named: 'Ahaz', by: 'Micah 1:1' },
      { reign: 'reign-hezekiah', named: 'Hezekiah', by: 'Micah 1:1' },
    ],
  },
  {
    ref: 'Zephaniah 1:1',
    kings: [
      {
        reign: 'reign-josiah',
        named: 'Josiah the son of Amon, king of Judah',
        by: 'Zephaniah 1:1',
      },
    ],
  },
  { ref: 'Haggai 1:1', kings: [{ reign: 'reign-darius', named: 'Darius', by: 'Haggai 1:1' }] },
  { ref: 'Haggai 1:15', kings: [{ reign: 'reign-darius', named: 'Darius', by: 'Haggai 1:15' }] },
  {
    ref: 'Zechariah 1:1',
    kings: [{ reign: 'reign-darius', named: 'Darius', by: 'Zechariah 1:1' }],
  },
  {
    ref: 'Matthew 1:8',
    kings: [
      { reign: 'reign-asa', named: 'Asa', by: 'Matthew 1:8' },
      { reign: 'reign-jehoshaphat', named: 'Josaphat', by: 'Matthew 1:8' },
      { reign: 'reign-azariah', named: 'Ozias', by: 'Matthew 1:8' },
    ],
  },
  {
    ref: 'Matthew 1:9',
    kings: [
      { reign: 'reign-azariah', named: 'Ozias', by: 'Matthew 1:9' },
      { reign: 'reign-jotham', named: 'Joatham', by: 'Matthew 1:9' },
      { reign: 'reign-ahaz', named: 'Achaz', by: 'Matthew 1:9' },
      { reign: 'reign-hezekiah', named: 'Ezekias', by: 'Matthew 1:9' },
    ],
  },
  {
    ref: 'Matthew 1:11',
    kings: [
      { reign: 'reign-josiah', named: 'Josias', by: 'Matthew 1:11' },
      { reign: 'reign-jehoiachin', named: 'Jechonias', by: 'Matthew 1:11' },
    ],
  },
  {
    ref: 'Matthew 1:12',
    kings: [{ reign: 'reign-jehoiachin', named: 'Jechonias', by: 'Matthew 1:12' }],
  },
  {
    ref: 'Acts 13:21',
    kings: [{ reign: 'reign-saul', named: 'Saul the son of Cis', by: 'Acts 13:21' }],
  },
];
