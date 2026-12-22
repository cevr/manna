import { Option } from 'effect';

import { MILLER, cite } from '../../cite.ts';
import { axis } from '../axis.ts';
import { steps } from '../table.ts';
import { BLISS } from '../works.ts';
import type { Reign, RowApart } from './schema.ts';

const kjv = (ref: string, text: string) => ({ ref, text });
const asc = (ref: string, text: string) => cite('asc', ref, BLISS, text);
const SMITH = 'Uriah Smith';

const rowById = new Map(steps.map((step) => [step.id, step]));

/** What a record adds to the row of Miller's table it takes its years from. */
type OfRow = Omit<Reign, 'placed' | 'from' | 'to' | 'years'> & { readonly printed: string };

/**
 * A record that takes its years, its printed line, its verses and its readings from a row of Miller's table, and
 * adds its own; a verse it quotes itself is not repeated from the row.
 */
const ofRow = (row: string, own: OfRow): Reign => {
  const step = Option.getOrThrow(Option.fromUndefinedOr(rowById.get(row)));
  return {
    ...own,
    placed: { by: 'row', row },
    from: step.from,
    to: step.to,
    years: step.years,
    scriptures: [
      ...step.scriptures.filter((row) => !own.scriptures.some((each) => each.ref === row.ref)),
      ...own.scriptures,
    ],
    quotes: [step.row, ...own.quotes],
    readings: [...step.readings, ...own.readings],
  };
};

/**
 * Every row of Miller's table from Joshua to the seventh year of Artaxerxes that is a person or a reign, in his
 * order, then Jehoiachin and Zedekiah, whom his table leaves inside the seventy years of captivity and whom the
 * verses place after Jehoiakim.
 */
export const reigns: ReadonlyArray<Reign> = [
  ofRow('row-joshua', {
    id: 'reign-joshua',
    name: 'Joshua',
    printed: 'Joshua',
    kind: 'leader',
    lengthBy: 'history',
    who: 'After the death of Moses all the people pass over Jordan, and Joshua the son of Nun takes the whole land.',
    life: 'joshua',
    scriptures: [
      kjv(
        'Joshua 1:1',
        'Now after the death of Moses the servant of the LORD it came to pass, that the LORD spake unto Joshua the son of Nun',
      ),
      kjv(
        'Joshua 3:17',
        'and all the Israelites passed over on dry ground, until all the people were passed clean over Jordan.',
      ),
      kjv(
        'Joshua 11:23',
        'So Joshua took the whole land, according to all that the LORD said unto Moses;',
      ),
    ],
    quotes: [
      asc(
        'ASC 65.3',
        'The time of the death of Joshua is not given in the Scriptures. Josephus states that it was twenty-five years after the passage of the river Jordan.',
      ),
    ],
    readings: [],
  }),
  ofRow('row-cushan', {
    id: 'reign-cushan',
    name: 'Cushan',
    printed: 'Under Cushan',
    kind: 'oppression',
    lengthBy: 'verse',
    who: 'The children of Israel serve Chushanrishathaim, king of Mesopotamia.',
    scriptures: [
      kjv(
        'Judges 3:8',
        'Therefore the anger of the LORD was hot against Israel, and he sold them into the hand of Chushanrishathaim king of Mesopotamia: and the children of Israel served Chushanrishathaim eight years.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-othniel', {
    id: 'reign-othniel',
    name: 'Othniel',
    printed: 'Othniel',
    kind: 'judge',
    lengthBy: 'verse',
    who: "Othniel the son of Kenaz, Caleb's younger brother, delivers Israel from Chushanrishathaim, and the land has rest.",
    scriptures: [
      kjv(
        'Judges 3:9',
        "And when the children of Israel cried unto the LORD, the LORD raised up a deliverer to the children of Israel, who delivered them, [even] Othniel the son of Kenaz, Caleb's younger brother.",
      ),
      kjv(
        'Judges 3:10',
        'And the Spirit of the LORD came upon him, and he judged Israel, and went out to war: and the LORD delivered Chushanrishathaim king of Mesopotamia into his hand; and his hand prevailed against Chushanrishathaim.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-eglon', {
    id: 'reign-eglon',
    name: 'Eglon',
    printed: 'Eglon',
    kind: 'oppression',
    lengthBy: 'verse',
    who: 'The children of Israel serve Eglon the king of Moab.',
    scriptures: [],
    quotes: [],
    readings: [],
  }),
  ofRow('row-ehud', {
    id: 'reign-ehud',
    name: 'Ehud',
    printed: 'Ehud',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Ehud the son of Gera, a Benjamite and lefthanded, delivers Israel from Moab, and the land has rest.',
    scriptures: [
      kjv(
        'Judges 3:15',
        'the LORD raised them up a deliverer, Ehud the son of Gera, a Benjamite, a man lefthanded',
      ),
      kjv(
        'Judges 3:30',
        'So Moab was subdued that day under the hand of Israel. And the land had rest fourscore years.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-jabin', {
    id: 'reign-jabin',
    name: 'Jabin',
    printed: 'Jabin',
    kind: 'oppression',
    lengthBy: 'verse',
    who: 'Jabin king of Canaan, whose captain is Sisera, oppresses the children of Israel.',
    scriptures: [
      kjv(
        'Judges 4:2',
        'And the LORD sold them into the hand of Jabin king of Canaan, that reigned in Hazor; the captain of whose host [was] Sisera, which dwelt in Harosheth of the Gentiles.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-barak', {
    id: 'reign-barak',
    name: 'Barak and Deborah',
    printed: 'Barak',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Deborah, a prophetess, judges Israel and calls Barak the son of Abinoam against Sisera; the land has rest.',
    scriptures: [
      kjv(
        'Judges 4:4',
        'And Deborah, a prophetess, the wife of Lapidoth, she judged Israel at that time.',
      ),
      kjv('Judges 4:6', 'And she sent and called Barak the son of Abinoam out of Kedeshnaphtali'),
      kjv(
        'Judges 4:7',
        "And I will draw unto thee to the river Kishon Sisera, the captain of Jabin's army, with his chariots and his multitude; and I will deliver him into thine hand.",
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-midian', {
    id: 'reign-midian',
    name: 'Midian',
    printed: 'Midianites',
    kind: 'oppression',
    lengthBy: 'verse',
    who: 'The LORD delivers the children of Israel into the hand of Midian.',
    scriptures: [
      kjv(
        'Judges 6:1',
        'And the children of Israel did evil in the sight of the LORD: and the LORD delivered them into the hand of Midian seven years.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-gideon', {
    id: 'reign-gideon',
    name: 'Gideon',
    printed: 'Gideon',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Gideon smites the host of Midian and takes its two kings; Midian is subdued, and the country is in quietness in his days.',
    scriptures: [
      kjv(
        'Judges 8:11',
        'And Gideon went up by the way of them that dwelt in tents on the east of Nobah and Jogbehah, and smote the host: for the host was secure.',
      ),
      kjv(
        'Judges 8:12',
        'And when Zebah and Zalmunna fled, he pursued after them, and took the two kings of Midian, Zebah and Zalmunna, and discomfited all the host.',
      ),
      kjv(
        'Judges 8:28',
        'Thus was Midian subdued before the children of Israel, so that they lifted up their heads no more. And the country was in quietness forty years in the days of Gideon.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-abimelech', {
    id: 'reign-abimelech',
    name: 'Abimelech',
    printed: 'Abimelech',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Abimelech, the son of Jerubbaal, is made king by the men of Shechem and reigns over Israel.',
    scriptures: [
      kjv('Judges 9:1', 'And Abimelech the son of Jerubbaal went to Shechem'),
      kjv(
        'Judges 9:6',
        'And all the men of Shechem gathered together, and all the house of Millo, and went, and made Abimelech king, by the plain of the pillar that [was] in Shechem.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-tola', {
    id: 'reign-tola',
    name: 'Tola',
    printed: 'Tola',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Tola the son of Puah, a man of Issachar, arises after Abimelech to defend Israel.',
    scriptures: [
      kjv(
        'Judges 10:1',
        'And after Abimelech there arose to defend Israel Tola the son of Puah, the son of Dodo, a man of Issachar',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-jair', {
    id: 'reign-jair',
    name: 'Jair',
    printed: 'Jair',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Jair, a Gileadite, judges Israel after Tola.',
    scriptures: [
      kjv('Judges 10:1', 'And after Abimelech there arose to defend Israel Tola'),
      kjv(
        'Judges 10:3',
        'And after him arose Jair, a Gileadite, and judged Israel twenty and two years.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-philistines-ammon', {
    id: 'reign-philistines-ammon',
    name: 'The Philistines and Ammon',
    printed: 'Philistines',
    kind: 'oppression',
    lengthBy: 'verse',
    who: 'The Philistines and the children of Ammon oppress all the children of Israel on the other side of Jordan.',
    scriptures: [
      kjv(
        'Judges 10:7',
        'And the anger of the LORD was hot against Israel, and he sold them into the hands of the Philistines, and into the hands of the children of Ammon.',
      ),
      kjv(
        'Judges 10:8',
        'And that year they vexed and oppressed the children of Israel: eighteen years, all the children of Israel that [were] on the other side Jordan',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-jephthah', {
    id: 'reign-jephthah',
    name: 'Jephthah',
    printed: 'Jephthah',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Jephthah the Gileadite smites the children of Ammon with a very great slaughter, so that they are subdued, and judges Israel.',
    scriptures: [
      kjv(
        'Judges 11:32',
        'So Jephthah passed over unto the children of Ammon to fight against them; and the LORD delivered them into his hands.',
      ),
      kjv(
        'Judges 11:33',
        'And he smote them from Aroer, even till thou come to Minnith, [even] twenty cities, and unto the plain of the vineyards, with a very great slaughter. Thus the children of Ammon were subdued before the children of Israel.',
      ),
      kjv(
        'Judges 12:7',
        'And Jephthah judged Israel six years. Then died Jephthah the Gileadite, and was buried in [one of] the cities of Gilead.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-ibzan', {
    id: 'reign-ibzan',
    name: 'Ibzan',
    printed: 'Ibzan',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Ibzan of Bethlehem judges Israel.',
    scriptures: [kjv('Judges 12:8', 'And after him Ibzan of Bethlehem judged Israel.')],
    quotes: [],
    readings: [],
  }),
  ofRow('row-elon', {
    id: 'reign-elon',
    name: 'Elon',
    printed: 'Elon',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Elon, a Zebulonite, judges Israel.',
    scriptures: [
      kjv(
        'Judges 12:11',
        'And after him Elon, a Zebulonite, judged Israel; and he judged Israel ten years.',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-abdon', {
    id: 'reign-abdon',
    name: 'Abdon',
    printed: 'Abdon',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Abdon the son of Hillel, a Pirathonite, judges Israel.',
    scriptures: [
      kjv('Judges 12:13', 'And after him Abdon the son of Hillel, a Pirathonite, judged Israel.'),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-philistines', {
    id: 'reign-philistines',
    name: 'The Philistines',
    printed: 'Philistines',
    kind: 'oppression',
    lengthBy: 'verse',
    who: 'The LORD delivers Israel into the hand of the Philistines; Samson judges Israel in their days.',
    scriptures: [
      kjv('Judges 15:20', 'And he judged Israel in the days of the Philistines twenty years.'),
      kjv('Judges 15:16', 'And Samson said'),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-eli', {
    id: 'reign-eli',
    name: 'Eli',
    printed: 'Eli',
    kind: 'judge',
    lengthBy: 'verse',
    who: 'Eli the priest judges Israel, and dies when the ark of God is taken.',
    scriptures: [
      kjv(
        '1 Samuel 1:9',
        'Now Eli the priest sat upon a seat by a post of the temple of the LORD.',
      ),
      kjv(
        '1 Samuel 4:17',
        'And the messenger answered and said, Israel is fled before the Philistines, and there hath been also a great slaughter among the people, and thy two sons also, Hophni and Phinehas, are dead, and the ark of God is taken.',
      ),
      kjv(
        '1 Samuel 4:18',
        'And it came to pass, when he made mention of the ark of God, that he fell from off the seat backward by the side of the gate, and his neck brake, and he died: for he was an old man, and heavy. And he had judged Israel forty years.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'years of the judges, from the death of Joshua to the death of Eli',
        axis: 448,
        reads: 450,
        by: 'Acts 13:20, read plainly',
        note: "Miller's rows from the elders to Eli add up to 448 years, and he prints the sum; Paul says about 450.",
        quotes: [],
        scriptures: [
          kjv(
            'Acts 13:20',
            'he gave [unto them] judges about the space of four hundred and fifty years, until Samuel the prophet.',
          ),
        ],
      },
      {
        figure: 'years of the judges, from the death of Joshua to the death of Eli',
        axis: 448,
        reads: 451,
        by: MILLER,
        note: 'In his lecture on the jubilee Miller sets beside his 448 years the 451 he finds in Josephus.',
        quotes: [
          cite(
            'ltsgj',
            'LTSGJ 25.1',
            MILLER,
            'Josephus, the Jewish historian, gives us for judges 451 years.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-samuel', {
    id: 'reign-samuel',
    name: 'Samuel',
    printed: 'Samuel, prophet',
    kind: 'judge',
    lengthBy: 'table',
    who: 'Samuel, established to be a prophet of the LORD, judges Israel all the days of his life; the people make Saul king before the LORD in Gilgal.',
    scriptures: [
      kjv(
        '1 Samuel 3:20',
        'And all Israel from Dan even to Beersheba knew that Samuel [was] established [to be] a prophet of the LORD.',
      ),
      kjv('1 Samuel 7:15', 'And Samuel judged Israel all the days of his life.'),
      kjv(
        '1 Samuel 11:15',
        'And all the people went to Gilgal; and there they made Saul king before the LORD in Gilgal',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: "years from Eli's death to the choosing of Saul",
        axis: 24,
        reads: 21,
        by: MILLER,
        note: 'The table gives Samuel twenty-four years; in the letter that sends the chronology out Miller calls twenty-one certain, and perhaps more.',
        quotes: [
          cite(
            'mwv1',
            'MWV1 240.1',
            MILLER,
            'Twenty-one years under Samuel certain, and perhaps more.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-saul', {
    id: 'reign-saul',
    name: 'Saul',
    printed: 'Kings-Saul',
    kind: 'king',
    lengthBy: 'verse',
    who: 'Saul the son of Kish, of the tribe of Benjamin, is made king in Gilgal.',
    scriptures: [
      kjv(
        '1 Samuel 11:15',
        'And all the people went to Gilgal; and there they made Saul king before the LORD in Gilgal',
      ),
      kjv('1 Samuel 10:21', 'the tribe of Benjamin'),
      kjv('1 Samuel 10:21', 'Saul the son of Kish was taken'),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-david', {
    id: 'reign-david',
    name: 'David',
    printed: 'David',
    kind: 'king',
    lengthBy: 'verse',
    who: 'David, the son of Jesse, reigns over Judah in Hebron and then over all Israel and Judah in Jerusalem.',
    scriptures: [
      kjv(
        '2 Samuel 5:5',
        'In Hebron he reigned over Judah seven years and six months: and in Jerusalem he reigned thirty and three years over all Israel and Judah.',
      ),
      kjv('1 Chronicles 29:26', 'Thus David the son of Jesse reigned over all Israel.'),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-solomon', {
    id: 'reign-solomon',
    name: 'Solomon',
    printed: 'Solomon',
    kind: 'king',
    lengthBy: 'verse',
    who: 'Solomon, the son of David, reigns in Jerusalem over all Israel and builds the house.',
    scriptures: [
      kjv('1 Kings 2:12', 'Then sat Solomon upon the throne of David his father'),
      kjv('1 Kings 6:14', 'So Solomon built the house, and finished it.'),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 1026,
        reads: 1030,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 1030 B.C.; Miller's rows place it in 1026 B.C.",
        quotes: [
          asc(
            'ASC 83.1',
            'Then sat Solomon upon the throne of David his father.” 2:10-12. B. C. 1030.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-rehoboam', {
    id: 'reign-rehoboam',
    name: 'Rehoboam',
    printed: 'Rehoboam',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Rehoboam the son of Solomon reigns in Judah after Israel rebels against the house of David.',
    scriptures: [
      kjv('1 Kings 14:21', 'And Rehoboam the son of Solomon reigned in Judah.'),
      kjv('1 Kings 12:19', 'So Israel rebelled against the house of David unto this day.'),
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
            'ASC 86.2',
            'and Rehoboam, his son, reigned in his stead.” 1 Kings 11:42, 43. B. C. 990.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-abijam', {
    id: 'reign-abijam',
    name: 'Abijam',
    printed: 'Abijam',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Abijam, also called Abijah, the son of Rehoboam, reigns after him.',
    scriptures: [
      kjv('1 Kings 14:31', 'And Rehoboam slept with his fathers'),
      kjv('1 Kings 14:31', 'And Abijam his son reigned in his stead.'),
      kjv(
        '2 Chronicles 13:1',
        'Now in the eighteenth year of king Jeroboam began Abijah to reign over Judah.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 969,
        reads: 973,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 973 B.C.; Miller's rows place it in 969 B.C.",
        quotes: [
          asc(
            'ASC 88.4',
            'year of king Jeroboam, Abijam, the son of Nebat, reigned over Judah.” 15:1. B. C. 973.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-asa', {
    id: 'reign-asa',
    name: 'Asa',
    printed: 'Asa',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Asa, the son of Abijam, does right in the eyes of the LORD.',
    scriptures: [
      kjv(
        '1 Kings 15:8',
        'And Abijam slept with his fathers; and they buried him in the city of David: and Asa his son reigned in his stead.',
      ),
      kjv(
        '1 Kings 15:11',
        'And Asa did [that which was] right in the eyes of the LORD, as [did] David his father.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 966,
        reads: 970,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 970 B.C.; Miller's rows place it in 966 B.C.",
        quotes: [
          asc(
            'ASC 89.1',
            'year of Jeroboam, king of Israel, reigned Asa over Judah.” 15:2, 8, 9. B. C. 970.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-jehoshaphat', {
    id: 'reign-jehoshaphat',
    name: 'Jehoshaphat',
    printed: 'Jehoshaphat',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Jehoshaphat, the son of Asa, reigns over Judah.',
    scriptures: [
      kjv(
        '1 Kings 22:41',
        'And Jehoshaphat the son of Asa began to reign over Judah in the fourth year of Ahab king of Israel.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 925,
        reads: 929,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 929 B.C.; Miller's rows place it in 925 B.C.",
        quotes: [
          asc(
            'ASC 92.1',
            'Judah in the fourth year of Ahab, king of Israel.” 1 Kings 22:41. B. C. 929.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-jehoram', {
    id: 'reign-jehoram',
    name: 'Jehoram',
    printed: 'Jehoram',
    kind: 'king-of-judah',
    lengthBy: 'table',
    who: 'Jehoram, the son of Jehoshaphat, walks in the way of the kings of Israel, for the daughter of Ahab is his wife.',
    scriptures: [
      kjv('2 Kings 8:16', 'Jehoram the son of Jehoshaphat king of Judah began to reign.'),
      kjv(
        '2 Kings 8:18',
        'And he walked in the way of the kings of Israel, as did the house of Ahab: for the daughter of Ahab was his wife: and he did evil in the sight of the LORD.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'years of the reign of Jehoram',
        axis: 5,
        reads: 8,
        by: BLISS,
        note: "Bliss counts the full eight years after the death of Jehoshaphat, and reports that Usher and others gave Jehoram three of them beside his father and but five alone. Five is Miller's figure; his table does not say whose it is.",
        quotes: [
          asc('ASC 95.2', 'he reigned eight years in Jerusalem.” 2 Chronicles 21:1, 5.'),
          asc(
            'ASC 95.3',
            'three of his eight years in connection with his father, and but five alone.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'year B.C. the reign begins',
        axis: 900,
        reads: 904,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 904 B.C.; Miller's rows place it in 900 B.C.",
        quotes: [
          asc(
            'ASC 96.1',
            'first of Jehoram, of Judah, dating his reign from the death of Jehosaphat. B. C. 904.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-ahaziah', {
    id: 'reign-ahaziah',
    name: 'Ahaziah',
    printed: 'Ahaziah',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Ahaziah, the son of Jehoram, is smitten at the word of Jehu and dies at Megiddo.',
    scriptures: [
      kjv('2 Kings 8:25', 'did Ahaziah the son of Jehoram king of Judah begin to reign.'),
      kjv(
        '2 Kings 9:27',
        'But when Ahaziah the king of Judah saw [this], he fled by the way of the garden house. And Jehu followed after him, and said, Smite him also in the chariot. [And they did so] at the going up to Gur, which [is] by Ibleam. And he fled to Megiddo, and died there.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'age of Ahaziah when he began to reign',
        axis: 22,
        reads: 42,
        by: '2 Chronicles 22:2, read plainly',
        note: '2 Kings 8:26 makes Ahaziah twenty-two when he began to reign, 2 Chronicles 22:2 forty-two; his father Jehoram died at forty by 2 Kings 8:17. Bliss takes the text in Chronicles for an error. No year on the axis rests on the age.',
        others: [
          { words: 'his father Jehoram died at forty', counts: 'the age of Jehoram at his death' },
        ],
        quotes: [asc('ASC 98.1', 'it would make Ahaziah two years older than his own father!')],
        scriptures: [
          kjv('2 Chronicles 22:2', 'Forty and two years old [was] Ahaziah when he began to reign'),
          kjv('2 Kings 8:26', 'Two and twenty years old [was] Ahaziah when he began to reign'),
        ],
      },
      {
        figure: 'year B.C. the reign begins',
        axis: 895,
        reads: 896,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 896 B.C.; Miller's rows place it in 895 B.C.",
        quotes: [
          asc(
            'ASC 97.2',
            'began to reign; and he reigned one year in Jerusalem.” 2 Chronicles 22:2. B. C. 896.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-athaliah', {
    id: 'reign-athaliah',
    name: 'Athaliah',
    printed: 'Athaliah, his mother',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Athaliah, the mother of Ahaziah, destroys the seed royal and reigns over the land, while Joash is hid in the house of the LORD.',
    scriptures: [
      kjv(
        '2 Kings 11:1',
        'And when Athaliah the mother of Ahaziah saw that her son was dead, she arose and destroyed all the seed royal.',
      ),
      kjv(
        '2 Kings 11:2',
        "But Jehosheba, the daughter of king Joram, sister of Ahaziah, took Joash the son of Ahaziah, and stole him from among the king's sons [which were] slain; and they hid him, [even] him and his nurse, in the bedchamber from Athaliah, so that he was not slain.",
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
          asc('ASC 100.1', 'And Athaliah did reign over the land.” 2 Kings 11:1-3. B. C. 895.'),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-joash', {
    id: 'reign-joash',
    name: 'Joash',
    printed: 'Joash',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Joash, or Jehoash, the son of Ahaziah, is seven years old when he begins to reign.',
    scriptures: [
      kjv('2 Kings 11:21', 'Seven years old [was] Jehoash when he began to reign.'),
      kjv(
        '2 Chronicles 24:1',
        "Joash [was] seven years old when he began to reign, and he reigned forty years in Jerusalem. His mother's name also [was] Zibiah of Beersheba.",
      ),
      kjv('2 Kings 11:2', 'took Joash the son of Ahaziah'),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 888,
        reads: 889,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 889 B.C.; Miller's rows place it in 888 B.C.",
        quotes: [
          asc(
            'ASC 101.1',
            'to reign; and forty years reigned he in Jerusalem.” 2 Kings 11:4-21; 12:1. B. C. 889.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-amaziah', {
    id: 'reign-amaziah',
    name: 'Amaziah',
    printed: 'Amaziah',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Amaziah, the son of Joash, reigns until a conspiracy in Jerusalem, and is slain at Lachish.',
    scriptures: [
      kjv(
        '2 Kings 14:1',
        'In the second year of Joash son of Jehoahaz king of Israel reigned Amaziah the son of Joash king of Judah.',
      ),
      kjv(
        '2 Kings 14:19',
        'Now they made a conspiracy against him in Jerusalem: and he fled to Lachish; but they sent after him to Lachish, and slew him there.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 848,
        reads: 849,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 849 B.C.; Miller's rows place it in 848 B.C.",
        quotes: [
          asc(
            'ASC 103.2',
            'Israel, reigned Amaziah, the son of Joash, king of Judah.” 2 Kings 14:1. B. C. 849.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-azariah', {
    id: 'reign-azariah',
    name: 'Azariah (Uzziah)',
    printed: 'Azariah',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Azariah, also called Uzziah, the son of Amaziah, is made king at sixteen and is a leper unto the day of his death.',
    scriptures: [
      kjv(
        '2 Kings 14:21',
        'And all the people of Judah took Azariah, which [was] sixteen years old, and made him king instead of his father Amaziah.',
      ),
      kjv(
        '2 Kings 15:5',
        'And the LORD smote the king, so that he was a leper unto the day of his death',
      ),
      kjv(
        '2 Chronicles 26:1',
        'Then all the people of Judah took Uzziah, who [was] sixteen years old, and made him king in the room of his father Amaziah.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 808,
        reads: 809,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 809 B.C.; Miller's rows place it in 808 B.C.",
        quotes: [
          asc(
            'ASC 105.1',
            'of Israel, began Azariah, son of Amaziah, king of Judah, to reign.” 15:1. B. C. 809.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-jotham', {
    id: 'reign-jotham',
    name: 'Jotham',
    printed: 'Jotham',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Jotham, the son of Uzziah, reigns over Judah.',
    scriptures: [
      kjv(
        '2 Kings 15:32',
        'In the second year of Pekah the son of Remaliah king of Israel began Jotham the son of Uzziah king of Judah to reign.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'years of the reign of Jotham',
        axis: 16,
        reads: 20,
        by: '2 Kings 15:30, read plainly',
        note: '2 Kings 15:33 gives Jotham sixteen years, and 2 Kings 15:30 sets the death of Pekah in his twentieth. Bliss counts that year from the beginning of the reign, past its end.',
        quotes: [
          asc(
            'ASC 110.4',
            'in the third year of Ahaz, which would be in the twentieth year from the commencement of Jotham’s reign.',
          ),
        ],
        scriptures: [kjv('2 Kings 15:30', 'in the twentieth year of Jotham the son of Uzziah.')],
      },
      {
        figure: 'year B.C. the reign begins',
        axis: 756,
        reads: 757,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 757 B.C.; Miller's rows place it in 756 B.C.",
        quotes: [
          asc(
            'ASC 109.3',
            'Jotham, the son of Uzziah, king of Judah, to reign.” 2 Kings 15:32. B. C. 757.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-ahaz', {
    id: 'reign-ahaz',
    name: 'Ahaz',
    printed: 'Ahaz',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Ahaz, the son of Jotham, does not that which is right, and sends to Tiglathpileser king of Assyria to save him.',
    scriptures: [
      kjv(
        '2 Kings 16:1',
        'In the seventeenth year of Pekah the son of Remaliah Ahaz the son of Jotham king of Judah began to reign.',
      ),
      kjv(
        '2 Kings 16:2',
        'Twenty years old [was] Ahaz when he began to reign, and reigned sixteen years in Jerusalem, and did not [that which was] right in the sight of the LORD his God, like David his father.',
      ),
      kjv(
        '2 Kings 16:7',
        'So Ahaz sent messengers to Tiglathpileser king of Assyria, saying, I [am] thy servant and thy son: come up, and save me out of the hand of the king of Syria, and out of the hand of the king of Israel, which rise up against me.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 740,
        reads: 741,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 741 B.C.; Miller's rows place it in 740 B.C.",
        quotes: [
          asc(
            'ASC 110.1',
            'Remaliah, Ahaz, the son of Jotham, king of Judah, began to reign.” 16:1. B. C. 741.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-hezekiah', {
    id: 'reign-hezekiah',
    name: 'Hezekiah',
    printed: 'Hezekiah',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Hezekiah, the son of Ahaz, removes the high places and trusts in the LORD God of Israel; Samaria is taken in his days.',
    scriptures: [
      kjv(
        '2 Kings 18:1',
        'Now it came to pass in the third year of Hoshea son of Elah king of Israel, [that] Hezekiah the son of Ahaz king of Judah began to reign.',
      ),
      kjv(
        '2 Kings 18:4',
        'He removed the high places, and brake the images, and cut down the groves, and brake in pieces the brasen serpent that Moses had made: for unto those days the children of Israel did burn incense to it: and he called it Nehushtan.',
      ),
      kjv(
        '2 Kings 18:5',
        'He trusted in the LORD God of Israel; so that after him was none like him among all the kings of Judah, nor [any] that were before him.',
      ),
      kjv(
        '2 Kings 18:10',
        'And at the end of three years they took it: [even] in the sixth year of Hezekiah, that [is] the ninth year of Hoshea king of Israel, Samaria was taken.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 724,
        reads: 725,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 725 B.C.; Miller's rows place it in 724 B.C.",
        quotes: [
          asc(
            'ASC 111.5',
            'the son of Ahaz, king of Judah, began to reign.” 2 Kings 18:1. B. C. 725.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-manasseh', {
    id: 'reign-manasseh',
    name: 'Manasseh',
    printed: 'Manasseh',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Manasseh, the son of Hezekiah, does evil, and the king of Assyria carries him bound to Babylon.',
    scriptures: [
      kjv(
        '2 Kings 20:21',
        'And Hezekiah slept with his fathers: and Manasseh his son reigned in his stead.',
      ),
      kjv('2 Kings 21:2', 'And he did [that which was] evil in the sight of the LORD'),
      kjv(
        '2 Chronicles 33:11',
        'Wherefore the LORD brought upon them the captains of the host of the king of Assyria, which took Manasseh among the thorns, and bound him with fetters, and carried him to Babylon.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 695,
        reads: 696,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 696 B.C.; Miller's rows place it in 695 B.C.",
        quotes: [
          asc('ASC 115.2', 'And Manasseh, his son, reigned in his stead.” 32:33. B. C. 696.'),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-amon', {
    id: 'reign-amon',
    name: 'Amon',
    printed: 'Amon',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Amon, the son of Manasseh, is slain by his servants in his own house.',
    scriptures: [
      kjv(
        '2 Kings 21:18',
        'And Manasseh slept with his fathers, and was buried in the garden of his own house, in the garden of Uzza: and Amon his son reigned in his stead.',
      ),
      kjv(
        '2 Kings 21:23',
        'And the servants of Amon conspired against him, and slew the king in his own house.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 640,
        reads: 641,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 641 B.C.; Miller's rows place it in 640 B.C.",
        quotes: [
          asc(
            'ASC 118.2',
            'his own house; and Amon, his son, reigned in his stead.” v. 20. B. C. 641.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-josiah', {
    id: 'reign-josiah',
    name: 'Josiah',
    printed: 'Josiah',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Josiah, the son of Amon, is eight years old when he begins to reign, and is slain at Megiddo by the king of Egypt.',
    scriptures: [
      kjv(
        '2 Kings 21:24',
        'And the people of the land slew all them that had conspired against king Amon; and the people of the land made Josiah his son king in his stead.',
      ),
      kjv(
        '2 Kings 22:1',
        'Josiah [was] eight years old when he began to reign, and he reigned thirty and one years in Jerusalem.',
      ),
      kjv(
        '2 Kings 23:29',
        'In his days Pharaohnechoh king of Egypt went up against the king of Assyria to the river Euphrates: and king Josiah went against him; and he slew him at Megiddo, when he had seen him.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 638,
        reads: 639,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 639 B.C.; Miller's rows place it in 638 B.C.",
        quotes: [
          asc(
            'ASC 119.3',
            'the land made Josiah, his son, king in his stead.” 2 Chronicles 33:25. B. C. 639.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-jehoahaz', {
    id: 'reign-jehoahaz',
    name: 'Jehoahaz',
    printed: 'Jehoahaz, 3 months',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Jehoahaz, the son of Josiah, is put in bands by Pharaohnechoh and dies in Egypt.',
    length: 'three months',
    scriptures: [
      kjv(
        '2 Kings 23:30',
        'And the people of the land took Jehoahaz the son of Josiah, and anointed him',
      ),
      kjv(
        '2 Kings 23:33',
        'And Pharaohnechoh put him in bands at Riblah in the land of Hamath, that he might not reign in Jerusalem; and put the land to a tribute of an hundred talents of silver, and a talent of gold.',
      ),
      kjv(
        '2 Kings 23:34',
        'And Pharaohnechoh made Eliakim the son of Josiah king in the room of Josiah his father, and turned his name to Jehoiakim, and took Jehoahaz away: and he came to Egypt, and died there.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 607,
        reads: 608,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 608 B.C.; Miller's rows place it in 607 B.C.",
        quotes: [
          asc(
            'ASC 121.5',
            'to reign; and he reigned three months in Jerusalem.” 2 Kings 23:30, 31. B. C. 608.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-jehoiakim', {
    id: 'reign-jehoiakim',
    name: 'Jehoiakim',
    printed: 'Jehoiakim',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Eliakim, the son of Josiah, is made king by Pharaohnechoh, and his name is turned to Jehoiakim.',
    scriptures: [
      kjv(
        '2 Kings 23:34',
        'And Pharaohnechoh made Eliakim the son of Josiah king in the room of Josiah his father, and turned his name to Jehoiakim, and took Jehoahaz away: and he came to Egypt, and died there.',
      ),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. the reign begins',
        axis: 607,
        reads: 608,
        by: BLISS,
        note: "Bliss counts the same reigns by his own table and begins this one in 608 B.C.; Miller's rows place it in 607 B.C.",
        quotes: [
          asc(
            'ASC 122.2',
            'began to reign; and he reigned eleven years in Jerusalem,” v. 36, from B. C. 608.',
          ),
        ],
        scriptures: [],
      },
    ],
  }),
  ofRow('row-captivity', {
    id: 'reign-captivity',
    name: 'The seventy years of captivity',
    printed: 'The 70 years of captivity',
    kind: 'captivity',
    lengthBy: 'verse',
    who: 'They that escape the sword are carried to Babylon and serve its kings until the kingdom of Persia.',
    scriptures: [
      kjv(
        '2 Chronicles 36:20',
        'And them that had escaped from the sword carried he away to Babylon; where they were servants to him and his sons until the reign of the kingdom of Persia:',
      ),
    ],
    quotes: [],
    readings: [],
  }),
  ofRow('row-cyrus', {
    id: 'reign-cyrus',
    source: "Rollin's Ancient History, vol. 1, page 354",
    name: 'Cyrus',
    printed: 'Cyrus',
    kind: 'king-of-persia-by-history',
    lengthBy: 'history',
    who: 'In his first year Cyrus king of Persia makes a proclamation, that the word of the LORD by Jeremiah may be accomplished.',
    scriptures: [
      kjv(
        '2 Chronicles 36:22',
        'Now in the first year of Cyrus king of Persia, that the word of the LORD [spoken] by the mouth of Jeremiah might be accomplished, the LORD stirred up the spirit of Cyrus king of Persia, that he made a proclamation throughout all his kingdom, and [put it] also in writing, saying,',
      ),
    ],
    quotes: [cite('mwv1', 'MWV1 39', MILLER, 'Rol.i.p.354')],
    readings: [
      {
        figure: 'year B.C. of the first year of Cyrus',
        axis: 526,
        reads: 536,
        by: BLISS,
        note: "Miller's seventy years end in 526 B.C. by the sum of his rows; Bliss sets the first year of Cyrus by the eclipse of the seventh year of Cambyses.",
        quotes: [
          asc(
            'ASC 142.3',
            'and the first of Cyrus, when terminate seventy years from the fourth of Jehoiakin, B. C. 536.',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'years of the reign of Cyrus over Babylon',
        axis: 6,
        reads: 7,
        by: BLISS,
        note: 'Bliss gives, from Jarvis, two years beside Darius the Mede and seven after his death; the Canon of Ptolemy counts the nine together.',
        others: [
          {
            words: 'two years beside Darius the Mede',
            counts: 'the years of Cyrus beside Darius, before the seven',
          },
          { words: 'the nine together', counts: 'the two years and the seven' },
        ],
        quotes: [
          asc(
            'ASC 138.2',
            'He then became associated with his uncle, for two years, at Babylon, and after his death continued seven years longer.',
          ),
        ],
        scriptures: [],
      },
    ],
    references: [
      {
        title: 'Cyrus the Great',
        source: 'https://en.wikipedia.org/wiki/Cyrus_the_Great',
        read: '2026-12-21',
        note: 'Cyrus took Babylon in 539 BC and reigned until 530 BC, 9 years over it.',
      },
    ],
    byReference: [
      {
        figure: 'year B.C. the reign over Babylon begins',
        axis: 526,
        reads: 539,
        reference: 'Cyrus the Great',
        note: "Miller's rows, added from creation, begin Cyrus in 526 B.C.; the reference history gives 539 B.C. for Babylon.",
      },
      {
        figure: 'years of the reign',
        axis: 6,
        reads: 9,
        reference: 'Cyrus the Great',
        note: 'Miller gives six years from Rollin; the reference history gives nine from the taking of Babylon.',
      },
    ],
  }),
  ofRow('row-cambyses', {
    id: 'reign-cambyses',
    source: "Rollin's Ancient History, vol. 1, page 366",
    name: 'Cambyses',
    printed: 'Cambyses',
    kind: 'king-of-persia-by-history',
    lengthBy: 'history',
    who: 'Cambyses reigns after Cyrus; Scripture does not name him.',
    scriptures: [],
    quotes: [
      cite('mwv1', 'MWV1 39', MILLER, 'Cyrus63637520Rol.i.p.354Cambyses73644513” ” ” 366'),
      cite(
        'mwv2',
        'MWV2 86.4',
        MILLER,
        'Why the Scripture did not name Cambyses, if there was such a king, I am not able to tell, unless his reign was so short',
      ),
    ],
    readings: [
      {
        figure: 'years of the reign of Cambyses',
        axis: 7,
        reads: 8,
        by: BLISS,
        note: "The Canon of Ptolemy allows eight years, which take in the seven months of Smerdis; Miller's table has no row for Smerdis.",
        quotes: [
          asc(
            'ASC 143.1',
            'In the Canon of Ptolemy, eight years are allowed for the reign of Cambyses',
          ),
        ],
        scriptures: [],
      },
    ],
    references: [
      {
        title: 'Cambyses II',
        source: 'https://en.wikipedia.org/wiki/Cambyses_II',
        read: '2026-12-21',
        note: 'Cambyses II, son and successor of Cyrus, reigned from 530 to 522 BC, 8 years.',
      },
    ],
    byReference: [
      {
        figure: 'year B.C. the reign begins',
        axis: 520,
        reads: 530,
        reference: 'Cambyses II',
        note: "Miller's rows begin Cambyses in 520 B.C.; the reference history gives 530 B.C.",
      },
      {
        figure: 'years of the reign',
        axis: 7,
        reads: 8,
        reference: 'Cambyses II',
        note: 'Miller gives seven years from Rollin; the reference history gives eight.',
      },
    ],
  }),
  ofRow('row-darius', {
    id: 'reign-darius',
    source: "Rollin's Ancient History, vol. 2, page 9",
    name: 'Darius Hystaspes',
    printed: 'Darius Hystaspes',
    kind: 'king-of-persia-by-history',
    lengthBy: 'history',
    who: 'In the second year of Darius the work of the house of God, which had ceased, is taken up; it is finished in his sixth year.',
    scriptures: [
      kjv(
        'Ezra 4:24',
        'Then ceased the work of the house of God which [is] at Jerusalem. So it ceased unto the second year of the reign of Darius king of Persia.',
      ),
      kjv(
        'Haggai 1:14',
        'and they came and did work in the house of the LORD of hosts, their God,',
      ),
      kjv(
        'Haggai 1:15',
        'In the four and twentieth day of the sixth month, in the second year of Darius the king.',
      ),
      kjv(
        'Ezra 6:15',
        'And this house was finished on the third day of the month Adar, which was in the sixth year of the reign of Darius the king.',
      ),
    ],
    quotes: [
      cite('mwv1', 'MWV1 39', MILLER, 'Darius Hystaspes363680477” ii.” 9'),
      asc('ASC 145.4', 'according to Ptolemy’s Canon, thirty-six years, and closed B. C. 486.'),
    ],
    readings: [],
    references: [
      {
        title: 'Darius the Great',
        source: 'https://en.wikipedia.org/wiki/Darius_the_Great',
        read: '2026-12-21',
        note: 'Darius I reigned from 522 BC until his death in 486 BC, 36 years.',
      },
    ],
    byReference: [
      {
        figure: 'year B.C. the reign begins',
        axis: 513,
        reads: 522,
        reference: 'Darius the Great',
        note: "The thirty-six years agree; Miller's rows begin them in 513 B.C., the reference history in 522 B.C.",
      },
    ],
  }),
  ofRow('row-xerxes', {
    id: 'reign-xerxes',
    source: "Rollin's Ancient History, vol. 2, page 9",
    name: 'Xerxes',
    printed: 'Xerxes',
    kind: 'king-of-persia-by-history',
    lengthBy: 'history',
    who: 'Xerxes reigns after Darius; Miller takes him for the Ahasuerus of Scripture.',
    scriptures: [],
    quotes: [
      cite('mwv1', 'MWV1 39', MILLER, 'Xerxes133693464” ” ” “'),
      cite(
        'mwv2',
        'MWV2 86.4',
        MILLER,
        '3, Darius, son of Hystaspes, same as above; 4, Xerxes, same as Scripture calls Ahasuerus.',
      ),
    ],
    readings: [
      {
        figure: 'years of the reign of Xerxes',
        axis: 13,
        reads: 21,
        by: BLISS,
        note: "Miller's table gives thirteen years; Bliss follows the Canon of Ptolemy, which gives twenty-one. The next row's beginning, 464 B.C., is the same in both.",
        quotes: [
          asc(
            'ASC 145.5',
            'according to Ptolemy’s Canon, reigned twenty-one years from B. C. 485.',
          ),
        ],
        scriptures: [],
      },
    ],
    references: [
      {
        title: 'Xerxes I',
        source: 'https://en.wikipedia.org/wiki/Xerxes_I',
        read: '2026-12-21',
        note: 'Xerxes I, son and successor of Darius, reigned from 486 to 465 BC, 21 years.',
      },
    ],
    byReference: [
      {
        figure: 'year B.C. the reign begins',
        axis: 477,
        reads: 486,
        reference: 'Xerxes I',
        note: "Miller's rows begin Xerxes in 477 B.C., the reference history in 486 B.C.",
      },
      {
        figure: 'years of the reign',
        axis: 13,
        reads: 21,
        reference: 'Xerxes I',
        note: 'Miller gives thirteen years; the reference history gives twenty-one.',
      },
    ],
  }),
  ofRow('row-artaxerxes', {
    id: 'reign-artaxerxes',
    name: 'Artaxerxes Longimanus, to his seventh year',
    printed: 'Artaxerxes Longimanus',
    kind: 'king-of-persia-by-history',
    lengthBy: 'verse',
    who: 'Ezra goes up from Babylon to Jerusalem in the seventh year of Artaxerxes the king.',
    scriptures: [
      kjv('Ezra 7:6', 'This Ezra went up from Babylon'),
      kjv(
        'Ezra 7:7',
        'And there went up [some] of the children of Israel, and of the priests, and the Levites, and the singers, and the porters, and the Nethinims, unto Jerusalem, in the seventh year of Artaxerxes the king.',
      ),
    ],
    quotes: [
      cite('mwv1', 'MWV1 39', MILLER, 'Artaxerxes Longimanus73700457Ezra 7:10-13'),
      asc('ASC 145.6', 'reigned forty-one years from B. C. 464.'),
    ],
    readings: [],
    references: [
      {
        title: 'Artaxerxes I',
        source: 'https://en.wikipedia.org/wiki/Artaxerxes_I',
        read: '2026-12-21',
        note: 'Artaxerxes I, called Longimanus, reigned from 465 to 424 BC.',
      },
    ],
    byReference: [
      {
        figure: 'year B.C. the reign begins',
        axis: 464,
        reads: 465,
        reference: 'Artaxerxes I',
        note: "Miller's rows and the Canon of Ptolemy begin the reign in 464 B.C., the reference history in 465 B.C. The table counts only the years to the seventh.",
      },
    ],
  }),
  {
    id: 'reign-jehoiachin',
    name: 'Jehoiachin',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Jehoiachin, the son of Jehoiakim, goes out to the king of Babylon and is carried to Babylon.',
    placed: { by: 'verse', after: 'reign-jehoiakim' },
    from: axis(3561),
    to: axis(3561),
    years: 0,
    length: 'three months',
    scriptures: [
      kjv(
        '2 Kings 24:6',
        'So Jehoiakim slept with his fathers: and Jehoiachin his son reigned in his stead.',
      ),
      kjv(
        '2 Kings 24:8',
        'Jehoiachin [was] eighteen years old when he began to reign, and he reigned in Jerusalem three months.',
      ),
      kjv(
        '2 Kings 24:12',
        'And Jehoiachin the king of Judah went out to the king of Babylon, he, and his mother, and his servants, and his princes, and his officers: and the king of Babylon took him in the eighth year of his reign.',
      ),
      kjv('2 Kings 24:15', 'And he carried away Jehoiachin to Babylon'),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. Jerusalem is taken under Jehoiachin',
        axis: 596,
        reads: 599,
        by: SMITH,
        note: "Miller's Jehoiakim ends in 596 B.C.; Smith sets the taking of the city under Jehoiachin in 599 B.C.",
        quotes: [
          cite(
            'dar',
            'DAR 25.2',
            SMITH,
            'the first was under Jehoiachin, son of Jehoiakim, B. C. 599',
          ),
        ],
        scriptures: [],
      },
      {
        figure: 'age of Jehoiachin when he began to reign',
        axis: 18,
        reads: 8,
        by: '2 Chronicles 36:9, read plainly',
        note: '2 Kings 24:8 makes Jehoiachin eighteen when he began to reign, 2 Chronicles 36:9 eight, and Chronicles adds ten days to the three months. No year on the axis rests on the age.',
        quotes: [],
        scriptures: [
          kjv(
            '2 Chronicles 36:9',
            'Jehoiachin [was] eight years old when he began to reign, and he reigned three months and ten days in Jerusalem',
          ),
        ],
      },
    ],
  },
  {
    id: 'reign-zedekiah',
    name: 'Zedekiah',
    kind: 'king-of-judah',
    lengthBy: 'verse',
    who: 'Mattaniah, brother of the father of Jehoiachin, is made king by the king of Babylon and named Zedekiah; in his eleventh year the city falls.',
    placed: { by: 'verse', after: 'reign-jehoiachin' },
    from: axis(3561),
    to: axis(3572),
    years: 11,
    scriptures: [
      kjv(
        '2 Kings 24:17',
        "And the king of Babylon made Mattaniah his father's brother king in his stead, and changed his name to Zedekiah.",
      ),
      kjv(
        '2 Kings 24:18',
        'Zedekiah [was] twenty and one years old when he began to reign, and he reigned eleven years in Jerusalem.',
      ),
      kjv('2 Kings 24:15', 'And he carried away Jehoiachin to Babylon'),
      kjv('2 Kings 25:2', 'And the city was besieged unto the eleventh year of king Zedekiah.'),
      kjv('2 Kings 25:4', 'And the city was broken up, and all the men of war [fled] by night'),
    ],
    quotes: [],
    readings: [
      {
        figure: 'year B.C. of the eleventh year of Zedekiah, when the city fell',
        axis: 586,
        reads: 588,
        by: SMITH,
        note: "Counted on from Miller's Jehoiakim, the eleventh year of Zedekiah is 586 B.C.; Smith gives 588 B.C.",
        quotes: [cite('dar', 'DAR 25.2', SMITH, 'were carried captive to Babylon, B. C. 588.')],
        scriptures: [],
      },
      {
        figure: 'year B.C. of the eleventh year of Zedekiah, when the city fell',
        axis: 586,
        reads: 587,
        by: BLISS,
        note: 'Bliss sets the breaking up of the city in 587 B.C. here; elsewhere (ASC 145.1), and on the page as the event of the fall of Jerusalem, he counts it from 586 B.C.',
        quotes: [asc('ASC 133.1', 'son of Shaphan, ruler.” 2 Kings 25:22. B. C. 587.')],
        scriptures: [],
      },
    ],
  },
];

/** The rows of Miller's table from Joshua on that are no person and no reign, each with why. */
export const rowsApart: ReadonlyArray<RowApart> = [
  {
    row: 'row-elders',
    printed: 'Elders and Anarchy',
    reason:
      'No verse gives the length of the time of the elders who outlived Joshua, and no one person ruled it; Miller takes eighteen years from Josephus.',
    scriptures: [
      kjv(
        'Judges 2:7',
        'And the people served the LORD all the days of Joshua, and all the days of the elders that outlived Joshua, who had seen all the great works of the LORD, that he did for Israel.',
      ),
    ],
    quotes: [cite('mwv1', 'MWV1 37', MILLER, '1.Elders and Anarchy1825971560See Josephus')],
    readings: [
      {
        figure: 'years of the elders and the anarchy',
        axis: 18,
        reads: 11,
        by: BLISS,
        note: "Miller follows the eighteen years of Josephus; Bliss makes them eleven, because Josephus leaves out Abdon's eight years and gives Shamgar one. From here to Samuel each year from creation in Bliss stands seven before Miller's.",
        others: [
          { words: "Abdon's eight years", counts: 'the years of Abdon, which Josephus leaves out' },
          { words: 'gives Shamgar one', counts: 'the years of Shamgar by Josephus' },
        ],
        quotes: [asc('ASC 66.1', 'Rectifying these, eleven years are left for this interregnum')],
        scriptures: [],
      },
      {
        figure: 'years from the death of Moses to the first oppression',
        axis: 43,
        reads: 30,
        by: MILLER,
        note: 'The table gives Joshua twenty-five years and the elders eighteen; in the letter that weighs the 480 years of 1 Kings 6:1 Miller counts thirty for Joshua and the elders together.',
        others: [
          {
            words: 'Joshua twenty-five years',
            counts: 'the row of Joshua, which with the next makes the 43',
          },
          {
            words: 'the elders eighteen',
            counts: 'the row of the elders, which with the one before makes the 43',
          },
          {
            words: 'the 480 years of 1 Kings 6:1',
            counts: 'the years from the exodus to the temple by the verse',
          },
        ],
        quotes: [
          cite(
            'mwv1',
            'MWV1 240.1',
            MILLER,
            'thirty years for Joshua and Elders before their bondage in Mesopotamia.',
          ),
        ],
        scriptures: [],
      },
    ],
  },
  {
    row: 'row-interregnum',
    printed: 'Interregnum',
    reason:
      "No king of Judah reigns: Amaziah ends in the fifteenth year of Jeroboam of Israel, and Azariah begins in Jeroboam's twenty-seventh.",
    scriptures: [
      kjv(
        '2 Kings 14:17',
        'And Amaziah the son of Joash king of Judah lived after the death of Jehoash son of Jehoahaz king of Israel fifteen years.',
      ),
      kjv(
        '2 Kings 14:23',
        'In the fifteenth year of Amaziah the son of Joash king of Judah Jeroboam the son of Joash king of Israel began to reign in Samaria',
      ),
      kjv(
        '2 Kings 15:1',
        'In the twenty and seventh year of Jeroboam king of Israel began Azariah son of Amaziah king of Judah to reign.',
      ),
    ],
    quotes: [
      asc(
        'ASC 105.2',
        'an interregnum of eleven years must have intervened in the line of the kings of Judah.',
      ),
    ],
    readings: [],
  },
  {
    row: 'row-to-christ',
    printed: 'Birth of Christ',
    reason:
      'Miller names no king or person for these years: he passes in one step from the seventh year of Artaxerxes to the birth of Christ, on the word of Ferguson and Prideaux.',
    scriptures: [],
    quotes: [
      cite(
        'mwv1',
        'MWV1 39',
        MILLER,
        'Birth of Christ 1See Extract from Ferguson’s Astronomy, APPENDIX, No. I. Also Prideaux’s Connection.',
      ),
    ],
    readings: [],
  },
  {
    row: 'row-to-1840',
    printed: 'Add present year, 1840',
    reason: 'The years of the Christian era to the year Miller printed the table.',
    scriptures: [],
    quotes: [],
    readings: [],
  },
  {
    row: 'row-to-1843',
    printed: 'To 1843',
    reason: 'The years from the printing of the table to the end of the 6000.',
    scriptures: [],
    quotes: [],
    readings: [],
  },
];
