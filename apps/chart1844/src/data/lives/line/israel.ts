import { axis } from '../axis.ts';
import { BLISS } from '../works.ts';
import { cite } from '../../cite.ts';
import { nthYearSum } from './counting.ts';
import type { Counting, Reign, Synchronism } from './schema.ts';

const kjv = (ref: string, text: string) => ({ ref, text });
const asc = (ref: string, text: string) => cite('asc', ref, BLISS, text);

/**
 * The kings of Israel, whom Miller's table does not carry: each begins in the year of a king of Judah his verse
 * names, on Miller's years for Judah, and reigns as long as his verse says. Where the length and the next
 * king's beginning do not agree, both stand, the second as a reading.
 */
export const israel: ReadonlyArray<Reign> = [
  {
    id: 'reign-jeroboam-of-israel',
    name: 'Jeroboam the son of Nebat',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Jeroboam is made king over all Israel when Israel rebels against the house of David.',
    placed: { by: 'synchronism', synchronism: 'sync-jeroboam-abijam' },
    from: axis(3171),
    to: axis(3193),
    years: 22,
    scriptures: [
      kjv(
        '1 Kings 15:1',
        'Now in the eighteenth year of king Jeroboam the son of Nebat reigned Abijam over Judah.',
      ),
      kjv('1 Kings 12:19', 'So Israel rebelled against the house of David unto this day.'),
      kjv('1 Kings 12:20', 'and made him king over all Israel'),
      kjv('1 Kings 14:20', 'And the days which Jeroboam reigned [were] two and twenty years'),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 986,
        reads: 990,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 990 B.C.; Miller's rows place it in 986 B.C.",
        quotes: [
          asc(
            'ASC 88.1',
            'the house of David, but the tribe of Judah only.” 1 Kings 12:1-20. B. C. 990.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Jeroboam to the beginning of the next king of Israel',
        axis: 21,
        reads: 22,
        by: '1 Kings 14:20, read plainly',
        note: 'Twenty-two years by the verse; Nadab begins one year sooner by 1 Kings 15:25: the verses often count the first and the last year of a reign as whole years, as Bliss remarks (ASC 87.1).',
        quotes: [],
        scriptures: [
          kjv('1 Kings 14:20', 'And the days which Jeroboam reigned [were] two and twenty years'),
        ],
      },
    ],
  },
  {
    id: 'reign-nadab-of-israel',
    name: 'Nadab',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Nadab, the son of Jeroboam, is smitten by Baasha at Gibbethon.',
    placed: { by: 'synchronism', synchronism: 'sync-asa-nadab' },
    from: axis(3192),
    to: axis(3194),
    years: 2,
    scriptures: [
      kjv(
        '1 Kings 15:25',
        'And Nadab the son of Jeroboam began to reign over Israel in the second year of Asa king of Judah, and reigned over Israel two years.',
      ),
      kjv(
        '1 Kings 15:27',
        'And Baasha the son of Ahijah, of the house of Issachar, conspired against him; and Baasha smote him at Gibbethon, which [belonged] to the Philistines; for Nadab and all Israel laid siege to Gibbethon.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 965,
        reads: 968,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 968 B.C.; Miller's rows place it in 965 B.C.",
        quotes: [
          asc(
            'ASC 89.2',
            'slept with his fathers, and Nadab his son reigned in his stead.” 14:20. B. C. 968.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Nadab to the beginning of the next king of Israel',
        axis: 1,
        reads: 2,
        by: '1 Kings 15:25, read plainly',
        note: 'From the second to the third year of Asa is one year; the verses often count the first and the last year of a reign as whole years, as Bliss remarks (ASC 87.1).',
        quotes: [],
        scriptures: [kjv('1 Kings 15:25', 'and reigned over Israel two years.')],
      },
    ],
  },
  {
    id: 'reign-baasha-of-israel',
    name: 'Baasha',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Baasha the son of Ahijah, of the house of Issachar, smites Nadab and reigns over Israel in Tirzah.',
    placed: { by: 'synchronism', synchronism: 'sync-asa-baasha' },
    from: axis(3193),
    to: axis(3217),
    years: 24,
    scriptures: [
      kjv(
        '1 Kings 15:33',
        'In the third year of Asa king of Judah began Baasha the son of Ahijah to reign over all Israel in Tirzah, twenty and four years.',
      ),
      kjv(
        '1 Kings 15:27',
        'And Baasha the son of Ahijah, of the house of Issachar, conspired against him; and Baasha smote him at Gibbethon, which [belonged] to the Philistines; for Nadab and all Israel laid siege to Gibbethon.',
      ),
      kjv(
        '1 Kings 15:28',
        'Even in the third year of Asa king of Judah did Baasha slay him, and reigned in his stead.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 964,
        reads: 967,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 967 B.C.; Miller's rows place it in 964 B.C.",
        quotes: [
          asc(
            'ASC 89.5',
            'reign over all Israel twenty and four [current-twenty-three full,] years.” vs. 28, 33. B. C. 967.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Baasha to the beginning of the next king of Israel',
        axis: 23,
        reads: 24,
        by: '1 Kings 15:33, read plainly',
        note: 'From the third to the twenty-sixth year of Asa are twenty-three years; the verses often count the first and the last year of a reign as whole years, as Bliss remarks (ASC 87.1).',
        quotes: [],
        scriptures: [kjv('1 Kings 15:33', 'twenty and four years.')],
      },
      {
        figure: 'last year of Asa in which Baasha is alive',
        axis: 26,
        reads: 36,
        by: '2 Chronicles 16:1, read plainly',
        note: '1 Kings 16:8 begins Elah, the son of Baasha, in the twenty-sixth year of Asa; 2 Chronicles 16:1 has Baasha come up against Judah in the thirty-sixth. Bliss, with Usher, counts the thirty-sixth from the division of the kingdom.',
        quotes: [
          asc(
            'ASC 90.2',
            'but to the thirty-fifth and thirty-sixth from the division of the kingdom',
          ),
        ],
        scriptures: [
          kjv(
            '2 Chronicles 16:1',
            'In the six and thirtieth year of the reign of Asa Baasha king of Israel came up against Judah',
          ),
        ],
      },
    ],
  },
  {
    id: 'reign-elah-of-israel',
    name: 'Elah',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Elah, the son of Baasha, is killed in Tirzah by his servant Zimri.',
    placed: { by: 'synchronism', synchronism: 'sync-asa-elah' },
    from: axis(3216),
    to: axis(3218),
    years: 2,
    scriptures: [
      kjv(
        '1 Kings 16:8',
        'In the twenty and sixth year of Asa king of Judah began Elah the son of Baasha to reign over Israel in Tirzah, two years.',
      ),
      kjv(
        '1 Kings 16:9',
        'And his servant Zimri, captain of half [his] chariots, conspired against him, as he was in Tirzah, drinking himself drunk in the house of Arza steward of [his] house in Tirzah.',
      ),
      kjv(
        '1 Kings 16:10',
        'And Zimri went in and smote him, and killed him, in the twenty and seventh year of Asa king of Judah, and reigned in his stead.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 941,
        reads: 944,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 944 B.C.; Miller's rows place it in 941 B.C.",
        quotes: [
          asc(
            'ASC 90.3',
            'Baasha, to reign over Israel in Tirzah two [current-one full] years.” 16:6, 8. B. C. 944.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Elah to the beginning of the next king of Israel',
        axis: 1,
        reads: 2,
        by: '1 Kings 16:8, read plainly',
        note: 'From the twenty-sixth to the twenty-seventh year of Asa is one year; the verses often count the first and the last year of a reign as whole years, as Bliss remarks (ASC 87.1).',
        quotes: [],
        scriptures: [kjv('1 Kings 16:8', 'two years.')],
      },
    ],
  },
  {
    id: 'reign-zimri-of-israel',
    name: 'Zimri',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: "Zimri reigns seven days in Tirzah, and burns the king's house over him.",
    placed: { by: 'synchronism', synchronism: 'sync-asa-zimri' },
    from: axis(3217),
    to: axis(3217),
    years: 0,
    length: 'seven days',
    scriptures: [
      kjv(
        '1 Kings 16:15',
        'In the twenty and seventh year of Asa king of Judah did Zimri reign seven days in Tirzah.',
      ),
      kjv(
        '1 Kings 16:18',
        "And it came to pass, when Zimri saw that the city was taken, that he went into the palace of the king's house, and burnt the king's house over him with fire, and died,",
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 940,
        reads: 943,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 943 B.C.; Miller's rows place it in 940 B.C.",
        quotes: [
          asc(
            'ASC 91.1',
            'of Judah, did Zimri reign seven days in Tirzah.” 1 Kings 16:10, 15. B. C. 943.',
          ),
        ],
        scriptures: [],
      },
    ],
  },
  {
    id: 'reign-omri-of-israel',
    name: 'Omri',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Omri, the captain of the host, prevails over Tibni; he reigns in Tirzah, then builds Samaria.',
    placed: { by: 'synchronism', synchronism: 'sync-asa-omri' },
    from: axis(3221),
    to: axis(3233),
    years: 12,
    scriptures: [
      kjv(
        '1 Kings 16:23',
        'In the thirty and first year of Asa king of Judah began Omri to reign over Israel, twelve years: six years reigned he in Tirzah.',
      ),
      kjv(
        '1 Kings 16:16',
        'wherefore all Israel made Omri, the captain of the host, king over Israel that day in the camp.',
      ),
      kjv(
        '1 Kings 16:22',
        'But the people that followed Omri prevailed against the people that followed Tibni the son of Ginath: so Tibni died, and Omri reigned.',
      ),
      kjv(
        '1 Kings 16:24',
        'And he bought the hill Samaria of Shemer for two talents of silver, and built on the hill, and called the name of the city which he built, after the name of Shemer, owner of the hill, Samaria.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 936,
        reads: 943,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 943 B.C.; Miller's rows place it in 936 B.C.",
        quotes: [
          asc(
            'ASC 91.3',
            'twenty-seventh, when Zimri, after reigning “seven days,” was slain, and succeeded by Omri. B. C. 943.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Omri to the beginning of the next king of Israel',
        axis: 7,
        reads: 12,
        by: '1 Kings 16:23, read plainly',
        note: 'From the thirty-first year of Asa, where the verse begins the reign, to the thirty-eighth are seven years; Bliss counts the twelve from the death of Zimri in the twenty-seventh.',
        quotes: [
          asc(
            'ASC 91.3',
            'the twelve years being reckoned from the twenty-seventh, when Zimri, after reigning “seven days,” was slain',
          ),
        ],
        scriptures: [
          kjv(
            '1 Kings 16:23',
            'In the thirty and first year of Asa king of Judah began Omri to reign over Israel, twelve years',
          ),
        ],
      },
    ],
  },
  {
    id: 'reign-ahab-of-israel',
    name: 'Ahab',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Ahab, the son of Omri, takes to wife Jezebel and serves Baal.',
    placed: { by: 'synchronism', synchronism: 'sync-asa-ahab' },
    from: axis(3228),
    to: axis(3250),
    years: 22,
    scriptures: [
      kjv(
        '1 Kings 16:29',
        'And in the thirty and eighth year of Asa king of Judah began Ahab the son of Omri to reign over Israel: and Ahab the son of Omri reigned over Israel in Samaria twenty and two years.',
      ),
      kjv(
        '1 Kings 16:31',
        'he took to wife Jezebel the daughter of Ethbaal king of the Zidonians, and went and served Baal',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 929,
        reads: 932,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 932 B.C.; Miller's rows place it in 929 B.C.",
        quotes: [
          asc(
            'ASC 91.4',
            'began Ahab, the son of Omri, to reign over Israel.” vs. 28, 29. B. C. 932.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Ahab to the beginning of the next king of Israel',
        axis: 20,
        reads: 22,
        by: '1 Kings 16:29, read plainly',
        note: "From the thirty-eighth year of Asa to the seventeenth of Jehoshaphat are twenty years on Miller's rows, two fewer than the verse gives Ahab.",
        quotes: [],
        scriptures: [kjv('1 Kings 16:29', 'reigned over Israel in Samaria twenty and two years.')],
      },
    ],
  },
  {
    id: 'reign-ahaziah-of-israel',
    name: 'Ahaziah',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Ahaziah, the son of Ahab, falls through a lattice in Samaria and dies, having no son.',
    placed: { by: 'synchronism', synchronism: 'sync-jehoshaphat-ahaziah' },
    from: axis(3248),
    to: axis(3250),
    years: 2,
    scriptures: [
      kjv(
        '1 Kings 22:51',
        'Ahaziah the son of Ahab began to reign over Israel in Samaria the seventeenth year of Jehoshaphat king of Judah, and reigned two years over Israel.',
      ),
      kjv(
        '2 Kings 1:2',
        'And Ahaziah fell down through a lattice in his upper chamber that [was] in Samaria, and was sick',
      ),
      kjv('2 Kings 1:17', 'So he died according to the word of the LORD which Elijah had spoken.'),
      kjv('2 Kings 1:17', 'because he had no son.'),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 909,
        reads: 910,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 910 B.C.; Miller's rows place it in 909 B.C.",
        quotes: [
          asc(
            'ASC 93.4',
            'with Jehosaphat’s nineteenth and twentieth; and Ahaziah’s first with his twentieth and twenty-first. B. C. 910.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Ahaziah to the beginning of the next king of Israel',
        axis: 1,
        reads: 2,
        by: '1 Kings 22:51, read plainly',
        note: 'From the seventeenth to the eighteenth year of Jehoshaphat is one year; the verses often count the first and the last year of a reign as whole years, as Bliss remarks (ASC 87.1).',
        quotes: [],
        scriptures: [kjv('1 Kings 22:51', 'and reigned two years over Israel.')],
      },
    ],
  },
  {
    id: 'reign-jehoram-of-israel',
    name: 'Jehoram, or Joram',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Jehoram, or Joram, the son of Ahab, is slain by Jehu.',
    placed: { by: 'synchronism', synchronism: 'sync-jehoshaphat-jehoram' },
    from: axis(3249),
    to: axis(3261),
    years: 12,
    scriptures: [
      kjv(
        '2 Kings 3:1',
        'Now Jehoram the son of Ahab began to reign over Israel in Samaria the eighteenth year of Jehoshaphat king of Judah, and reigned twelve years.',
      ),
      kjv(
        '2 Kings 9:14',
        'So Jehu the son of Jehoshaphat the son of Nimshi conspired against Joram.',
      ),
      kjv(
        '2 Kings 9:24',
        'And Jehu drew a bow with his full strength, and smote Jehoram between his arms, and the arrow went out at his heart, and he sunk down in his chariot.',
      ),
      kjv('2 Kings 10:9', 'behold, I conspired against my master, and slew him'),
    ],
    quotes: [
      asc(
        'ASC 94.1',
        'year of Jehosaphat, king of Judah, and reigned twelve years.” 2 Kings 3:1. B. C. 908.',
      ),
    ],
    readings: [
      {
        figure: 'years from the beginning of Jehoram to the beginning of the next king of Israel',
        axis: 14,
        reads: 12,
        by: '2 Kings 3:1, read plainly',
        note: "From the eighteenth year of Jehoshaphat, 3249, to the beginning of Jehu, 3263, are fourteen years on Miller's rows, two more than the verse gives Jehoram.",
        quotes: [],
        scriptures: [kjv('2 Kings 3:1', 'and reigned twelve years.')],
      },
    ],
  },
  {
    id: 'reign-jehu-of-israel',
    name: 'Jehu',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Jehu, the son of Jehoshaphat the son of Nimshi, is anointed over Israel and destroys Baal out of Israel.',
    placed: { by: 'synchronism', synchronism: 'sync-jehu-joash' },
    from: axis(3263),
    to: axis(3291),
    years: 28,
    scriptures: [
      kjv(
        '2 Kings 12:1',
        "In the seventh year of Jehu Jehoash began to reign; and forty years reigned he in Jerusalem. And his mother's name [was] Zibiah of Beersheba.",
      ),
      kjv(
        '2 Kings 9:6',
        'I have anointed thee king over the people of the LORD, [even] over Israel.',
      ),
      kjv(
        '2 Kings 9:14',
        'So Jehu the son of Jehoshaphat the son of Nimshi conspired against Joram.',
      ),
      kjv('2 Kings 10:28', 'Thus Jehu destroyed Baal out of Israel.'),
      kjv(
        '2 Kings 10:36',
        'And the time that Jehu reigned over Israel in Samaria [was] twenty and eight years.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 894,
        reads: 895,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 895 B.C.; Miller's rows place it in 894 B.C.",
        quotes: [
          asc(
            'ASC 99.2',
            'children of the 4th generation shall sit on the throne of Israel.” 10:30. B. C. 895.',
          ),
        ],
        scriptures: [],
      },
    ],
  },
  {
    id: 'reign-jehoahaz-of-israel',
    name: 'Jehoahaz',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Jehoahaz, the son of Jehu, reigns over Israel in Samaria.',
    placed: { by: 'synchronism', synchronism: 'sync-joash-jehoahaz' },
    from: axis(3291),
    to: axis(3308),
    years: 17,
    scriptures: [
      kjv(
        '2 Kings 13:1',
        'In the three and twentieth year of Joash the son of Ahaziah king of Judah Jehoahaz the son of Jehu began to reign over Israel in Samaria, [and reigned] seventeen years.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 866,
        reads: 867,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 867 B.C.; Miller's rows place it in 866 B.C.",
        quotes: [
          asc(
            'ASC 102.1',
            'over Israel in Samaria, and reigned seventeen years.” 2 Kings 10:35, 36; 13:1. B. C. 867.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Jehoahaz to the beginning of the next king of Israel',
        axis: 14,
        reads: 17,
        by: '2 Kings 13:1, read plainly',
        note: 'From the twenty-third to the thirty-seventh year of Joash are fourteen years, three fewer than the verse gives. Bliss says the first year of Jehoash would then answer to the thirty-ninth of Joash.',
        quotes: [
          asc(
            'ASC 103.1',
            'the first year of Jehoash, of Israel, would synchronize with the thirty-ninth of Jehoash, of Judah.',
          ),
        ],
        scriptures: [kjv('2 Kings 13:1', '[and reigned] seventeen years.')],
      },
    ],
  },
  {
    id: 'reign-jehoash-of-israel',
    name: 'Jehoash, or Joash',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Jehoash, or Joash, the son of Jehoahaz, reigns over Israel in Samaria.',
    placed: { by: 'synchronism', synchronism: 'sync-joash-jehoash' },
    from: axis(3305),
    to: axis(3321),
    years: 16,
    scriptures: [
      kjv(
        '2 Kings 13:10',
        'In the thirty and seventh year of Joash king of Judah began Jehoash the son of Jehoahaz to reign over Israel in Samaria, [and reigned] sixteen years.',
      ),
      kjv(
        '2 Kings 13:9',
        'And Jehoahaz slept with his fathers; and they buried him in Samaria: and Joash his son reigned in his stead.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 852,
        reads: 850,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 850 B.C.; Miller's rows place it in 852 B.C.",
        quotes: [
          asc(
            'ASC 102.3',
            'reign over Israel in Samaria, and reigned sixteen years.” 2 Kings 13:9, 10. B. C. 850.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Jehoash to the beginning of the next king of Israel',
        axis: 18,
        reads: 16,
        by: '2 Kings 13:10, read plainly',
        note: "From the thirty-seventh year of Joash to the fifteenth of Amaziah are eighteen years on Miller's rows, two more than the verse gives.",
        quotes: [],
        scriptures: [kjv('2 Kings 13:10', '[and reigned] sixteen years.')],
      },
      {
        figure:
          'years Amaziah of Judah lived after the death of Jehoash, his sixteen years being full',
        axis: 17,
        reads: 15,
        by: '2 Kings 14:17, read plainly',
        note: "Sixteen years from 3305 end in 3321, seventeen before the end of Miller's Amaziah; the verse says fifteen, which is the count from the beginning of Jeroboam.",
        quotes: [],
        scriptures: [
          kjv(
            '2 Kings 14:17',
            'And Amaziah the son of Joash king of Judah lived after the death of Jehoash son of Jehoahaz king of Israel fifteen years.',
          ),
        ],
      },
    ],
  },
  {
    id: 'reign-jeroboam-ii-of-israel',
    name: 'Jeroboam the son of Joash',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Jeroboam, the son of Joash, restores the coast of Israel, according to the word spoken by Jonah.',
    placed: { by: 'synchronism', synchronism: 'sync-amaziah-jeroboam' },
    from: axis(3323),
    to: axis(3364),
    years: 41,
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
    quotes: [
      asc(
        'ASC 104.1',
        'of Israel; and Jeroboam, his son, reigned in his stead.” 2 Kings 14:16. B. C. 834.',
      ),
    ],
    readings: [
      {
        figure: 'years from the beginning of Jeroboam to the beginning of the next king of Israel',
        axis: 63,
        reads: 41,
        by: '2 Kings 14:23, read plainly',
        note: 'The forty-one years end in 3364, and Zachariah begins in the thirty-eighth year of Azariah, 3386. The text says nothing of the twenty-two years between; Bliss counts twenty-three without a king.',
        others: [
          {
            words: 'twenty-three without a king',
            counts: 'the years between the two kings by Bliss',
          },
        ],
        quotes: [
          asc(
            'ASC 107.4',
            'it follows that an interregnum of twenty-three years must have intervened, from the death of Jeroboam 2.',
          ),
        ],
        scriptures: [kjv('2 Kings 14:23', '[and reigned] forty and one years.')],
      },
    ],
  },
  {
    id: 'reign-zachariah-of-israel',
    name: 'Zachariah',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Zachariah, the son of Jeroboam, is slain before the people by Shallum.',
    placed: { by: 'synchronism', synchronism: 'sync-azariah-zachariah' },
    from: axis(3386),
    to: axis(3386),
    years: 0,
    length: 'six months',
    scriptures: [
      kjv(
        '2 Kings 15:8',
        'In the thirty and eighth year of Azariah king of Judah did Zachariah the son of Jeroboam reign over Israel in Samaria six months.',
      ),
      kjv(
        '2 Kings 15:10',
        'And Shallum the son of Jabesh conspired against him, and smote him before the people, and slew him, and reigned in his stead.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 771,
        reads: 770,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 770 B.C.; Miller's rows place it in 771 B.C.",
        quotes: [
          asc(
            'ASC 107.3',
            'Zachariah, the son of Jeroboam, reign over Israel, in Samaria, six months.” 15:8. B. C. 770.',
          ),
        ],
        scriptures: [],
      },
    ],
  },
  {
    id: 'reign-shallum-of-israel',
    name: 'Shallum',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Shallum the son of Jabesh is slain in Samaria by Menahem.',
    placed: { by: 'synchronism', synchronism: 'sync-azariah-shallum' },
    from: axis(3387),
    to: axis(3387),
    years: 0,
    length: 'a full month',
    scriptures: [
      kjv(
        '2 Kings 15:13',
        'Shallum the son of Jabesh began to reign in the nine and thirtieth year of Uzziah king of Judah; and he reigned a full month in Samaria.',
      ),
      kjv(
        '2 Kings 15:14',
        'For Menahem the son of Gadi went up from Tirzah, and came to Samaria, and smote Shallum the son of Jabesh in Samaria, and slew him, and reigned in his stead.',
      ),
    ],
    quotes: [
      asc(
        'ASC 108.1',
        'in Samaria, and slew him, and reigned in his stead.” vs. 13, 14. B. C. 770.',
      ),
    ],
    readings: [],
  },
  {
    id: 'reign-menahem-of-israel',
    name: 'Menahem',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Menahem the son of Gadi gives Pul the king of Assyria a thousand talents of silver.',
    placed: { by: 'synchronism', synchronism: 'sync-azariah-menahem' },
    from: axis(3387),
    to: axis(3397),
    years: 10,
    scriptures: [
      kjv(
        '2 Kings 15:17',
        'In the nine and thirtieth year of Azariah king of Judah began Menahem the son of Gadi to reign over Israel, [and reigned] ten years in Samaria.',
      ),
      kjv(
        '2 Kings 15:19',
        '[And] Pul the king of Assyria came against the land: and Menahem gave Pul a thousand talents of silver, that his hand might be with him to confirm the kingdom in his hand.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 770,
        reads: 769,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 769 B.C.; Miller's rows place it in 770 B.C.",
        quotes: [
          asc(
            'ASC 108.2',
            'land, v. 19-probably in the first year of his reign. 1 Chronicles 5:26. B. C. 769.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years from the beginning of Menahem to the beginning of the next king of Israel',
        axis: 11,
        reads: 10,
        by: '2 Kings 15:17, read plainly',
        note: 'From the thirty-ninth to the fiftieth year of Azariah are eleven years, one more than the verse gives.',
        quotes: [],
        scriptures: [kjv('2 Kings 15:17', 'ten years in Samaria.')],
      },
    ],
  },
  {
    id: 'reign-pekahiah-of-israel',
    name: 'Pekahiah',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Pekahiah, the son of Menahem, is killed in Samaria by Pekah, a captain of his.',
    placed: { by: 'synchronism', synchronism: 'sync-azariah-pekahiah' },
    from: axis(3398),
    to: axis(3400),
    years: 2,
    scriptures: [
      kjv(
        '2 Kings 15:23',
        'In the fiftieth year of Azariah king of Judah Pekahiah the son of Menahem began to reign over Israel in Samaria, [and reigned] two years.',
      ),
      kjv(
        '2 Kings 15:25',
        "But Pekah the son of Remaliah, a captain of his, conspired against him, and smote him in Samaria, in the palace of the king's house, with Argob and Arieh, and with him fifty men of the Gileadites: and he killed him, and reigned in his room.",
      ),
    ],
    quotes: [
      asc(
        'ASC 108.4',
        'to reign over Israel, in Samaria, and reigned two years.” vs. 22, 23. B. C. 759.',
      ),
    ],
    readings: [],
  },
  {
    id: 'reign-pekah-of-israel',
    name: 'Pekah',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'In the days of Pekah the son of Remaliah the king of Assyria carries Galilee and all the land of Naphtali captive.',
    placed: { by: 'synchronism', synchronism: 'sync-azariah-pekah' },
    from: axis(3400),
    to: axis(3420),
    years: 20,
    scriptures: [
      kjv(
        '2 Kings 15:27',
        'In the two and fiftieth year of Azariah king of Judah Pekah the son of Remaliah began to reign over Israel in Samaria, [and reigned] twenty years.',
      ),
      kjv(
        '2 Kings 15:29',
        'In the days of Pekah king of Israel came Tiglathpileser king of Assyria, and took Ijon, and Abelbethmaachah, and Janoah, and Kedesh, and Hazor, and Gilead, and Galilee, all the land of Naphtali, and carried them captive to Assyria.',
      ),
    ],
    quotes: [
      asc(
        'ASC 109.1',
        'began to reign over Israel in Samaria, and reigned twenty years.” vs. 25-27. B. C. 757.',
      ),
    ],
    readings: [
      {
        figure: 'years from the beginning of Pekah to the beginning of the next king of Israel',
        axis: 28,
        reads: 20,
        by: '2 Kings 15:27, read plainly',
        note: "Pekah's twenty years end in 3420, and Hoshea begins in the twelfth year of Ahaz, 3428. Bliss counts nine years without a king.",
        others: [
          {
            words: 'nine years without a king',
            counts: 'the years between the two kings by Bliss',
          },
        ],
        quotes: [
          asc(
            'ASC 111.2',
            'from the death of Pekah to the commencement of the reign of Hoshea, was an interregnum of nine years.',
          ),
        ],
        scriptures: [kjv('2 Kings 15:27', '[and reigned] twenty years.')],
      },
    ],
  },
  {
    id: 'reign-hoshea-of-israel',
    name: 'Hoshea',
    kind: 'king-of-israel',
    lengthBy: 'verse',
    who: 'Hoshea the son of Elah is bound in prison by the king of Assyria, who in his ninth year takes Samaria and carries Israel away.',
    placed: { by: 'synchronism', synchronism: 'sync-ahaz-hoshea' },
    from: axis(3428),
    to: axis(3437),
    years: 9,
    scriptures: [
      kjv(
        '2 Kings 17:1',
        'In the twelfth year of Ahaz king of Judah began Hoshea the son of Elah to reign in Samaria over Israel nine years.',
      ),
      kjv('2 Kings 17:4', 'therefore the king of Assyria shut him up, and bound him in prison.'),
      kjv(
        '2 Kings 17:6',
        'In the ninth year of Hoshea the king of Assyria took Samaria, and carried Israel away into Assyria',
      ),
    ],
    quotes: [
      asc(
        'ASC 111.2',
        'the second interregnum that occurred in the reigns of the kings of Israel. B. C. 729.',
      ),
    ],
    readings: [
      {
        figure: 'year of Hoshea in which the sixth year of Hezekiah falls, when Samaria was taken',
        axis: 11,
        reads: 9,
        by: '2 Kings 18:10, read plainly',
        note: "The verse makes the sixth year of Hezekiah the ninth of Hoshea. On Miller's rows the sixth of Hezekiah is 3438, and Hoshea begun in the twelfth year of Ahaz is then in his eleventh; his own ninth is 3436.",
        others: [
          { words: 'the twelfth year of Ahaz', counts: 'the year of Ahaz in which Hoshea begins' },
        ],
        quotes: [],
        scriptures: [
          kjv(
            '2 Kings 18:10',
            'And at the end of three years they took it: [even] in the sixth year of Hezekiah, that [is] the ninth year of Hoshea king of Israel, Samaria was taken.',
          ),
        ],
      },
      {
        figure: 'year of Hoshea in which the fourth year of Hezekiah falls, when the siege began',
        axis: 9,
        reads: 7,
        by: '2 Kings 18:9, read plainly',
        note: "The same two years: the fourth of Hezekiah is 3436 on Miller's rows, the ninth of Hoshea and not the seventh.",
        quotes: [],
        scriptures: [
          kjv(
            '2 Kings 18:9',
            'And it came to pass in the fourth year of king Hezekiah, which [was] the seventh year of Hoshea son of Elah king of Israel, [that] Shalmaneser king of Assyria came up against Samaria, and besieged it.',
          ),
        ],
      },
    ],
  },
];

/** How every verse that numbers the year of a reign is counted on the axis. */
export const counting: Counting = {
  rule: `The first year of a reign is the year it begins, so the Nth year is ${nthYearSum('the year it begins', 'N')}. Counted so, 2 Kings 14:23 and 15:1 give the same eleven years between Amaziah and Azariah that Miller sets there.`,
  shownOn: 'sync-jeroboam-abijam',
};

/**
 * Every verse of Kings that begins one king in a numbered year of the other kingdom's king, with the year it gives
 * on the axis by the rule of `counting`. `differs` says how a verse stands off the years
 * the records follow.
 */
export const synchronisms: ReadonlyArray<Synchronism> = [
  {
    id: 'sync-jeroboam-abijam',
    of: 'reign-jeroboam-of-israel',
    nth: 18,
    begins: 'reign-abijam',
    gives: axis(3188),
    scripture: kjv(
      '1 Kings 15:1',
      'Now in the eighteenth year of king Jeroboam the son of Nebat reigned Abijam over Judah.',
    ),
  },
  {
    id: 'sync-jeroboam-asa',
    of: 'reign-jeroboam-of-israel',
    nth: 20,
    begins: 'reign-asa',
    gives: axis(3190),
    scripture: kjv(
      '1 Kings 15:9',
      'And in the twentieth year of Jeroboam king of Israel reigned Asa over Judah.',
    ),
    differs: "Miller's Asa begins in 3191, one year after the twentieth year of Jeroboam.",
  },
  {
    id: 'sync-asa-nadab',
    of: 'reign-asa',
    nth: 2,
    begins: 'reign-nadab-of-israel',
    gives: axis(3192),
    scripture: kjv(
      '1 Kings 15:25',
      'And Nadab the son of Jeroboam began to reign over Israel in the second year of Asa king of Judah, and reigned over Israel two years.',
    ),
  },
  {
    id: 'sync-asa-baasha',
    of: 'reign-asa',
    nth: 3,
    begins: 'reign-baasha-of-israel',
    gives: axis(3193),
    scripture: kjv(
      '1 Kings 15:33',
      'In the third year of Asa king of Judah began Baasha the son of Ahijah to reign over all Israel in Tirzah, twenty and four years.',
    ),
  },
  {
    id: 'sync-asa-elah',
    of: 'reign-asa',
    nth: 26,
    begins: 'reign-elah-of-israel',
    gives: axis(3216),
    scripture: kjv(
      '1 Kings 16:8',
      'In the twenty and sixth year of Asa king of Judah began Elah the son of Baasha to reign over Israel in Tirzah, two years.',
    ),
  },
  {
    id: 'sync-asa-zimri',
    of: 'reign-asa',
    nth: 27,
    begins: 'reign-zimri-of-israel',
    gives: axis(3217),
    scripture: kjv(
      '1 Kings 16:15',
      'In the twenty and seventh year of Asa king of Judah did Zimri reign seven days in Tirzah.',
    ),
  },
  {
    id: 'sync-asa-omri',
    of: 'reign-asa',
    nth: 31,
    begins: 'reign-omri-of-israel',
    gives: axis(3221),
    scripture: kjv(
      '1 Kings 16:23',
      'In the thirty and first year of Asa king of Judah began Omri to reign over Israel, twelve years: six years reigned he in Tirzah.',
    ),
  },
  {
    id: 'sync-asa-ahab',
    of: 'reign-asa',
    nth: 38,
    begins: 'reign-ahab-of-israel',
    gives: axis(3228),
    scripture: kjv(
      '1 Kings 16:29',
      'And in the thirty and eighth year of Asa king of Judah began Ahab the son of Omri to reign over Israel: and Ahab the son of Omri reigned over Israel in Samaria twenty and two years.',
    ),
  },
  {
    id: 'sync-ahab-jehoshaphat',
    of: 'reign-ahab-of-israel',
    nth: 4,
    begins: 'reign-jehoshaphat',
    gives: axis(3231),
    scripture: kjv(
      '1 Kings 22:41',
      'And Jehoshaphat the son of Asa began to reign over Judah in the fourth year of Ahab king of Israel.',
    ),
    differs: "Miller's Jehoshaphat begins in 3232, one year after the fourth year of Ahab.",
  },
  {
    id: 'sync-jehoshaphat-ahaziah',
    of: 'reign-jehoshaphat',
    nth: 17,
    begins: 'reign-ahaziah-of-israel',
    gives: axis(3248),
    scripture: kjv(
      '1 Kings 22:51',
      'Ahaziah the son of Ahab began to reign over Israel in Samaria the seventeenth year of Jehoshaphat king of Judah, and reigned two years over Israel.',
    ),
  },
  {
    id: 'sync-jehoshaphat-jehoram',
    of: 'reign-jehoshaphat',
    nth: 18,
    begins: 'reign-jehoram-of-israel',
    gives: axis(3249),
    scripture: kjv(
      '2 Kings 3:1',
      'Now Jehoram the son of Ahab began to reign over Israel in Samaria the eighteenth year of Jehoshaphat king of Judah, and reigned twelve years.',
    ),
  },
  {
    id: 'sync-jehoram-jehoram',
    of: 'reign-jehoram',
    nth: 2,
    begins: 'reign-jehoram-of-israel',
    gives: axis(3258),
    scripture: kjv(
      '2 Kings 1:17',
      'And Jehoram reigned in his stead in the second year of Jehoram the son of Jehoshaphat king of Judah; because he had no son.',
    ),
    differs:
      "2 Kings 3:1 begins Jehoram of Israel in the eighteenth year of Jehoshaphat, 3249; this verse begins him in the second year of Jehoram of Judah, nine years later on Miller's rows. The record follows 2 Kings 3:1.",
  },
  {
    id: 'sync-joram-jehoram',
    of: 'reign-jehoram-of-israel',
    nth: 5,
    begins: 'reign-jehoram',
    gives: axis(3253),
    scripture: kjv(
      '2 Kings 8:16',
      'And in the fifth year of Joram the son of Ahab king of Israel, Jehoshaphat [being] then king of Judah, Jehoram the son of Jehoshaphat king of Judah began to reign.',
    ),
    differs:
      "The verse begins Jehoram of Judah while Jehoshaphat is still king; Miller's Jehoram begins at the end of Jehoshaphat's twenty-five years, 3257, four years later.",
  },
  {
    id: 'sync-joram-ahaziah',
    of: 'reign-jehoram-of-israel',
    nth: 12,
    begins: 'reign-ahaziah',
    gives: axis(3260),
    scripture: kjv(
      '2 Kings 8:25',
      'In the twelfth year of Joram the son of Ahab king of Israel did Ahaziah the son of Jehoram king of Judah begin to reign.',
    ),
    differs: "Miller's Ahaziah begins in 3262, two years later.",
  },
  {
    id: 'sync-joram-ahaziah-eleventh',
    of: 'reign-jehoram-of-israel',
    nth: 11,
    begins: 'reign-ahaziah',
    gives: axis(3259),
    scripture: kjv(
      '2 Kings 9:29',
      'And in the eleventh year of Joram the son of Ahab began Ahaziah to reign over Judah.',
    ),
    differs:
      "This verse says the eleventh year where 2 Kings 8:25 says the twelfth; Miller's Ahaziah begins in 3262.",
  },
  {
    id: 'sync-jehu-joash',
    of: 'reign-jehu-of-israel',
    nth: 7,
    begins: 'reign-joash',
    gives: axis(3269),
    scripture: kjv(
      '2 Kings 12:1',
      "In the seventh year of Jehu Jehoash began to reign; and forty years reigned he in Jerusalem. And his mother's name [was] Zibiah of Beersheba.",
    ),
  },
  {
    id: 'sync-joash-jehoahaz',
    of: 'reign-joash',
    nth: 23,
    begins: 'reign-jehoahaz-of-israel',
    gives: axis(3291),
    scripture: kjv(
      '2 Kings 13:1',
      'In the three and twentieth year of Joash the son of Ahaziah king of Judah Jehoahaz the son of Jehu began to reign over Israel in Samaria, [and reigned] seventeen years.',
    ),
  },
  {
    id: 'sync-joash-jehoash',
    of: 'reign-joash',
    nth: 37,
    begins: 'reign-jehoash-of-israel',
    gives: axis(3305),
    scripture: kjv(
      '2 Kings 13:10',
      'In the thirty and seventh year of Joash king of Judah began Jehoash the son of Jehoahaz to reign over Israel in Samaria, [and reigned] sixteen years.',
    ),
  },
  {
    id: 'sync-jehoash-amaziah',
    of: 'reign-jehoash-of-israel',
    nth: 2,
    begins: 'reign-amaziah',
    gives: axis(3306),
    scripture: kjv(
      '2 Kings 14:1',
      'In the second year of Joash son of Jehoahaz king of Israel reigned Amaziah the son of Joash king of Judah.',
    ),
    differs:
      "Miller's Amaziah begins in 3309, at the end of the forty years of Joash, three years later.",
  },
  {
    id: 'sync-amaziah-jeroboam',
    of: 'reign-amaziah',
    nth: 15,
    begins: 'reign-jeroboam-ii-of-israel',
    gives: axis(3323),
    scripture: kjv(
      '2 Kings 14:23',
      'In the fifteenth year of Amaziah the son of Joash king of Judah Jeroboam the son of Joash king of Israel began to reign in Samaria, [and reigned] forty and one years.',
    ),
  },
  {
    id: 'sync-jeroboam-azariah',
    of: 'reign-jeroboam-ii-of-israel',
    nth: 27,
    begins: 'reign-azariah',
    gives: axis(3349),
    scripture: kjv(
      '2 Kings 15:1',
      'In the twenty and seventh year of Jeroboam king of Israel began Azariah son of Amaziah king of Judah to reign.',
    ),
  },
  {
    id: 'sync-azariah-zachariah',
    of: 'reign-azariah',
    nth: 38,
    begins: 'reign-zachariah-of-israel',
    gives: axis(3386),
    scripture: kjv(
      '2 Kings 15:8',
      'In the thirty and eighth year of Azariah king of Judah did Zachariah the son of Jeroboam reign over Israel in Samaria six months.',
    ),
  },
  {
    id: 'sync-azariah-shallum',
    of: 'reign-azariah',
    nth: 39,
    begins: 'reign-shallum-of-israel',
    gives: axis(3387),
    scripture: kjv(
      '2 Kings 15:13',
      'Shallum the son of Jabesh began to reign in the nine and thirtieth year of Uzziah king of Judah; and he reigned a full month in Samaria.',
    ),
  },
  {
    id: 'sync-azariah-menahem',
    of: 'reign-azariah',
    nth: 39,
    begins: 'reign-menahem-of-israel',
    gives: axis(3387),
    scripture: kjv(
      '2 Kings 15:17',
      'In the nine and thirtieth year of Azariah king of Judah began Menahem the son of Gadi to reign over Israel, [and reigned] ten years in Samaria.',
    ),
  },
  {
    id: 'sync-azariah-pekahiah',
    of: 'reign-azariah',
    nth: 50,
    begins: 'reign-pekahiah-of-israel',
    gives: axis(3398),
    scripture: kjv(
      '2 Kings 15:23',
      'In the fiftieth year of Azariah king of Judah Pekahiah the son of Menahem began to reign over Israel in Samaria, [and reigned] two years.',
    ),
  },
  {
    id: 'sync-azariah-pekah',
    of: 'reign-azariah',
    nth: 52,
    begins: 'reign-pekah-of-israel',
    gives: axis(3400),
    scripture: kjv(
      '2 Kings 15:27',
      'In the two and fiftieth year of Azariah king of Judah Pekah the son of Remaliah began to reign over Israel in Samaria, [and reigned] twenty years.',
    ),
  },
  {
    id: 'sync-pekah-jotham',
    of: 'reign-pekah-of-israel',
    nth: 2,
    begins: 'reign-jotham',
    gives: axis(3401),
    scripture: kjv(
      '2 Kings 15:32',
      'In the second year of Pekah the son of Remaliah king of Israel began Jotham the son of Uzziah king of Judah to reign.',
    ),
  },
  {
    id: 'sync-pekah-ahaz',
    of: 'reign-pekah-of-israel',
    nth: 17,
    begins: 'reign-ahaz',
    gives: axis(3416),
    scripture: kjv(
      '2 Kings 16:1',
      'In the seventeenth year of Pekah the son of Remaliah Ahaz the son of Jotham king of Judah began to reign.',
    ),
    differs: "Miller's Ahaz begins in 3417, one year after the seventeenth year of Pekah.",
  },
  {
    id: 'sync-jotham-hoshea',
    of: 'reign-jotham',
    nth: 20,
    begins: 'reign-hoshea-of-israel',
    gives: axis(3420),
    scripture: kjv(
      '2 Kings 15:30',
      'And Hoshea the son of Elah made a conspiracy against Pekah the son of Remaliah, and smote him, and slew him, and reigned in his stead, in the twentieth year of Jotham the son of Uzziah.',
    ),
    differs:
      'This verse has Hoshea slay Pekah and reign in the twentieth year of Jotham; 2 Kings 17:1 begins him in the twelfth year of Ahaz, 3428. The record follows 2 Kings 17:1.',
  },
  {
    id: 'sync-ahaz-hoshea',
    of: 'reign-ahaz',
    nth: 12,
    begins: 'reign-hoshea-of-israel',
    gives: axis(3428),
    scripture: kjv(
      '2 Kings 17:1',
      'In the twelfth year of Ahaz king of Judah began Hoshea the son of Elah to reign in Samaria over Israel nine years.',
    ),
  },
  {
    id: 'sync-hoshea-hezekiah',
    of: 'reign-hoshea-of-israel',
    nth: 3,
    begins: 'reign-hezekiah',
    gives: axis(3430),
    scripture: kjv(
      '2 Kings 18:1',
      'Now it came to pass in the third year of Hoshea son of Elah king of Israel, [that] Hezekiah the son of Ahaz king of Judah began to reign.',
    ),
    differs: "Miller's Hezekiah begins in 3433, three years later.",
  },
];
