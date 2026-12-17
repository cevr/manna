/**
 * What a person settled by looking at the page images: the page numbers no
 * rule places, the citations no reading or vote settles, and the breaks in
 * a reading's question numbers the sequence does not explain. Each entry
 * says what the image shows.
 */

import type { LocalParagraph } from '@manna/core/local-book';
import type { StructureKey, TurnKey } from './check.ts';

import type { IndentKey } from './indent.ts';
import type { Look } from './settle.ts';

/** Scanned pages whose printed number no running head gives: copy A's
 *  first contents page and copy B's plate of the game won. */
export const PAGE_FIXES = {
  A: new Map<number, number>([[5, 1]]),
  B: new Map<number, number>([[722, 592]]),
} as const;

/** Citations settled by looking: on `page`, tesseract's `read` ('' for
 *  none) is `chosen` ('' for none). */
export const CITATION_LOOKS: readonly Look[] = [
  {
    page: 27,
    read: 'Dan. 7:5',
    chosen: 'Dan. 7:5',
    saw: '"— A. Clarke, on Dan. 7:5."',
  },
  {
    page: 28,
    read: 'Dan. 7',
    chosen: 'Dan. 7:7',
    near: 'Scott, on',
    saw: '"— Scott, on Dan. 7:7." (tesseract read "7-7")',
  },
  {
    page: 58,
    read: '22:21',
    chosen: '22:21',
    saw: '"Acts 9:15; 22:21; Rom. 1:5."',
  },
  {
    page: 58,
    read: 'Rom. 1:5',
    chosen: 'Rom. 1:5',
    saw: '"Acts 9:15; 22:21; Rom. 1:5."',
  },
  {
    page: 76,
    read: 'Matt. 12:36, 37',
    chosen: 'Matt. 12:36, 37',
    saw: '"Eccl. 12:14; Matt. 12:36, 37."',
  },
  {
    page: 95,
    read: 'Matt. 21:38-43; 23:32-38; 27:25',
    chosen: 'Matt. 21:38-43; 23:32-38; 27:25',
    saw: '"Read Matt. 21:38–43; 23:32–38; 27:25." (crops/p95-readmatt2138.png)',
  },
  {
    page: 112,
    read: 'Ex. 20:8-11',
    chosen: 'Ex. 20:8-11',
    saw: '"9. Creative power (Ex. 20 : 8-11) ; etc." (crops8/n112b.png); the A readings lose it once the list joins its note',
  },
  {
    page: 123,
    read: '2:1',
    chosen: '2:1',
    saw: '"Gen. 1:31; 2:1." (crops/p123-gen131.png)',
  },
  {
    page: 125,
    read: '16:13; 18:1-4, 11',
    chosen: '16:13; 18:1-4, 11',
    saw: '"Acts 13:14, 42, 44; 16:13; 18:1–4, 11." (crops/p125-acts1314.png)',
  },
  {
    page: 157,
    read: 'Col. 3',
    chosen: 'Col. 3',
    saw: '"Col. / 3:3, 4." broken over the line; the line before\'s reading, which the text fix completes',
  },
  {
    page: 191,
    read: 'Matt. 5',
    chosen: 'Matt. 5:18',
    saw: '"be fulfilled.” Matt. 5:18."',
  },
  {
    page: 273,
    read: '13:13',
    chosen: '13:13',
    saw: '"Gen. 20:9; 4:7; 13:13." (crops/p273-gen209.png)',
  },
  {
    page: 289,
    read: 'Deut. 13',
    chosen: 'Deut. 13:3',
    near: 'Clarke, on',
    saw: '"— Dr. Clarke, on Deut. 13:3." (tesseract read "13° 3")',
  },
  {
    page: 420,
    read: 'Rev. 8:7, 8, 9, 12',
    chosen: 'Rev. 8:7, 8, 9, 12',
    saw: '"in Rev. 8 : 7, / 8, 9, 12?" broken over the line',
  },
  {
    page: 313,
    read: 'Ex. 24:8',
    chosen: 'Ex. 24:8',
    saw: '"See Ex. 24:8."',
  },
  {
    page: 361,
    read: 'Jer. 31:31-34',
    chosen: 'Jer. 31:31-34',
    saw: '"Compare also verses 8–11 with Jer. / 31:31–34."',
  },
  {
    page: 382,
    read: '2 Thgss. 2:13',
    chosen: '2 Thess. 2:13',
    saw: '"belief of the truth.” 2 Thess. 2:13." (a speck over the e)',
  },
  {
    page: 404,
    read: '1 Thess. 5:16',
    chosen: '1 Thess. 5:16',
    saw: '"Phil. 4:4; 1 Thess. / 5:16."',
  },
  {
    page: 419,
    read: 'Rev. 9:16, 17',
    chosen: 'Rev. 9:16, 17',
    saw: '"Under the sixth trumpet (Rev. 9:16, 17)"',
  },
  {
    page: 429,
    read: 'Rev. 13:10-17',
    chosen: 'Rev. 13:10-17',
    saw: '"going into captivity. Rev. 13: / 10–17."',
  },
  {
    page: 430,
    read: 'Heb. 4:13',
    chosen: 'Heb. 4:13',
    saw: '"Ps. 139:4; Heb. 4:13."',
  },
  {
    page: 454,
    read: '1:6, 7',
    chosen: '1:6, 7',
    saw: '"1 John 5:1; 1:6, 7." (crops/p454-1john51.png)',
  },
  {
    page: 477,
    read: 'Mark 13',
    chosen: 'Mark 13:33-37',
    saw: '"Mark / 13:33–37." broken over the line',
  },
  {
    page: 497,
    read: 'John 17:11',
    chosen: 'John 17:11',
    saw: '"that they may be one, as we are.” John 17:11."',
  },
  {
    page: 521,
    read: '9:19-23',
    chosen: '9:19-23',
    saw: '"1 Cor. 10:33; 9:19–23." (crops/p521-cor1033.png)',
  },
  {
    page: 404,
    read: '',
    chosen: '',
    about: 'I Thess. 5:16',
    saw: 'the page prints "1 Thess. 5:16" once, held by the slot before; copy A\'s readings that put it here ("I Thess. 5:16") read "Phil. 4:4" as "4:4" in that slot',
  },
  {
    page: 418,
    read: '',
    chosen: '',
    about: '20:4',
    saw: 'the page prints "Rev. 20:4" once ("the period of 1,000 years of Rev. 20:4"); copy B\'s Vision reading puts its "20:4" in a slot of its own',
  },
  {
    page: 31,
    read: 'Dan. 7:25',
    chosen: 'Dan. 7:25',
    saw: '"— A. Clarke, on Dan. 7:25."',
  },
  {
    page: 32,
    read: 'Verse 6',
    chosen: 'Verse 6',
    saw: '"days." Verse 6.',
  },
  {
    page: 33,
    read: 'John 10:35',
    chosen: 'John 10:35',
    saw: '"the Scripture cannot be broken." John 10:35.',
  },
  {
    page: 44,
    read: '2 Thess. 2:3',
    chosen: '2 Thess. 2:3',
    saw: '"the man of sin" (2 Thess. 2:3)',
  },
  {
    page: 95,
    read: 'Dan. 9:27',
    chosen: 'Dan. 9:27',
    saw: '"See Dan. 9:27 (cause the sacrifice …)"',
  },
  {
    page: 95,
    read: '',
    chosen: 'Heb. 9:10',
    saw: '"read also Heb. 9:10."; tesseract lost it',
  },
  {
    page: 125,
    read: '',
    chosen: 'Deut. 5:22',
    saw: '"and he added no more." Deut. 5:22.; tesseract lost it',
  },
  {
    page: 125,
    read: 'Acts 13:14, 42, 443',
    chosen: 'Acts 13:14, 42, 44; 16:13; 18:1-4, 11',
    saw: '"see Acts 13:14, 42, 44; 16:13; 18:1–4, 11."',
  },
  {
    page: 130,
    read: 'Peter 1:5',
    chosen: '1 Peter 1:5',
    saw: '"1 Peter 1:5; Isa. 25:9; 35:4." (the 1 is a broken figure)',
  },
  {
    page: 130,
    read: 'Isa. 25:9; 35:4',
    chosen: 'Isa. 25:9; 35:4',
    saw: '"1 Peter 1:5; Isa. 25:9; 35:4."',
  },
  {
    page: 135,
    read: 'Cor. 15:56',
    chosen: '1 Cor. 15:56',
    saw: '"the strength of sin is the law." 1 Cor. 15:56.',
  },
  {
    page: 136,
    read: '1 John 5:12',
    chosen: '1 John 5:12',
    saw: '"hath not life." 1 John 5:12.',
  },
  {
    page: 156,
    read: '',
    chosen: 'Gen. 3:22, 23',
    saw: '"from the garden of Eden." Gen. 3:22, 23.; tesseract lost it',
  },
  {
    page: 161,
    read: 'Thess. 4:16, 17',
    chosen: '1 Thess. 4:16, 17',
    saw: '"ever be with the Lord." 1 Thess. 4:16, 17.',
  },
  {
    page: 163,
    read: 'Verse 4',
    chosen: 'Verse 4',
    saw: '"this tabernacle" (verse 4)',
  },
  {
    page: 164,
    read: '1 Thess. 4:16',
    chosen: '1 Thess. 4:16',
    saw: '"shall rise first." 1 Thess. 4:16.',
  },
  {
    page: 168,
    read: 'Rev. 20:13',
    chosen: 'Rev. 20:13',
    saw: '"See Rev. 20:13; 1 Cor. 15:55, margin"',
  },
  {
    page: 168,
    read: '1 Cor. 15:55',
    chosen: '1 Cor. 15:55',
    saw: '"See Rev. 20:13; 1 Cor. 15:55, margin"',
  },
  {
    page: 196,
    read: 'Rom. 7:73; 3:20',
    chosen: 'Rom. 7:7; 3:20',
    saw: '"Rom. 7:7; 3:20, last clause."',
  },
  {
    page: 258,
    read: 'John 3:1',
    chosen: '1 John 3:1',
    saw: '"should be called the sons of God." 1 John 3:1.',
  },
  {
    page: 259,
    read: 'John 1:11',
    chosen: 'John 1:11',
    saw: '"received him not." John 1:11.',
  },
  {
    page: 261,
    read: 'Mark 15:1',
    chosen: 'Mark 15:1',
    saw: '"before Pilate (Mark 15:1)"',
  },
  {
    page: 267,
    read: 'Acts 1:15',
    chosen: 'Acts 1:15',
    saw: '"about a hundred and twenty)." Acts 1:15.',
  },
  {
    page: 283,
    read: 'Num. 4:1',
    chosen: 'Num. 4:15',
    saw: '"lest they die." Num. 4:15 (the 5 half printed)',
  },
  {
    page: 286,
    read: 'Acts 2:33; 1:4, 5',
    chosen: 'Acts 2:33; 1:4, 5',
    saw: '"see and hear." Acts 2:33; 1:4, 5.',
  },
  {
    page: 290,
    read: 'Verse 7',
    chosen: 'Verse 7',
    saw: '"to profit withal." Verse 7.',
  },
  {
    page: 295,
    read: '1 Cor. 9:25',
    chosen: '1 Cor. 9:25',
    saw: '"temperate in all things." 1 Cor. 9:25.',
  },
  {
    page: 317,
    read: 'Hebrews 9:1',
    chosen: 'Hebrews 9:1',
    saw: '"Hebrews 9:1 is a text that hinders many"',
  },
  {
    page: 323,
    read: 'Prov. 11:2',
    chosen: 'Prov. 11:2',
    saw: '"(Prov. 11:2)"',
  },
  {
    page: 335,
    read: '1 Cor. 5:33; 4:21',
    chosen: '1 Cor. 5:3; 4:21',
    saw: '"(e. g., 1 Cor. 5:3; 4:21; Rom. 12:11; Matt. 5:3)"',
  },
  {
    page: 342,
    read: '1 Peter 1:18, 19',
    chosen: '1 Peter 1:18, 19',
    saw: '"to redeem us. 1 Peter 1:18, 19."',
  },
  {
    page: 369,
    read: 'Gen. 39:7-12',
    chosen: 'Gen. 39:7-12',
    saw: '(p. 370, the note run on from p. 369) "sorely tempted (Gen. 39:7–12)"',
  },
  {
    page: 377,
    read: 'verse 8',
    chosen: 'verse 8',
    saw: '"no part with me." Verse 8.',
  },
  {
    page: 382,
    read: 'Tim. 2:4',
    chosen: '1 Tim. 2:4',
    saw: '"the knowledge of the truth." 1 Tim. 2:4.',
  },
  {
    page: 392,
    read: 'verses 36',
    chosen: 'verses 36, 37',
    saw: '"profession of atheism. Verses 36, 37."',
  },
  {
    page: 392,
    read: 'verse 35',
    chosen: 'verse 35',
    saw: '"verse 35" of Daniel 11, the chapter the reading expounds',
  },
  {
    page: 392,
    read: 'verse 40',
    chosen: 'verse 40',
    saw: '"verse 40" of Daniel 11, the chapter the reading expounds',
  },
  {
    page: 392,
    read: 'verse 38',
    chosen: 'verse 38',
    saw: '"verse 38" of Daniel 11, the chapter the reading expounds',
  },
  {
    page: 392,
    read: 'verse 39',
    chosen: 'verse 39',
    saw: '"verse 39" of Daniel 11, the chapter the reading expounds',
  },
  {
    page: 393,
    read: 'verses 36-39',
    chosen: 'verses 36-39',
    saw: '"the atheistical king of verses 36–39"',
  },
  {
    page: 393,
    read: 'verse 40',
    chosen: 'verse 40',
    saw: '"does verse 40 call for"; "the closing declaration of verse 40"',
  },
  {
    page: 394,
    read: 'verses 41-43',
    chosen: 'verses 41-43',
    saw: '"To what do verses 41–43 relate?"',
  },
  {
    page: 394,
    read: 'verse 44',
    chosen: 'verse 44',
    saw: '"the testimony of verse 44"',
  },
  {
    page: 418,
    read: 'Rev. 20:4',
    chosen: 'Rev. 20:4',
    saw: '"the period of 1,000 years of Rev. 20:4 will follow"',
  },
  {
    page: 422,
    read: '',
    chosen: 'Gen. 1:2',
    saw: '"its original state of chaos. Gen. 1:2."; tesseract lost it',
  },
  {
    page: 439,
    read: '2 Cor. 6:16-18',
    chosen: '2 Cor. 6:16-18',
    saw: '"saith the Lord Almighty." 2 Cor. 6:16–18.',
  },
  {
    page: 440,
    read: '',
    chosen: 'Luke 10:27',
    saw: '"and thy neighbor as thyself." Luke 10:27.; tesseract lost it',
  },
  {
    page: 452,
    read: '1 Thess. 4:16',
    chosen: '1 Thess. 4:16',
    saw: '"the dead in Christ shall rise first." 1 Thess. 4:16.',
  },
  {
    page: 454,
    read: 'John 3:73; 1:12, 13',
    chosen: 'John 3:7; 1:12, 13',
    saw: '"Ye must be born again." John 3:7; 1:12, 13.',
  },
  {
    page: 454,
    read: 'Mark 16:15',
    chosen: 'Mark 16:15',
    saw: '"to every creature." Mark 16:15.',
  },
  {
    page: 465,
    read: 'Verses 12, 14',
    chosen: 'Verses 13, 14',
    saw: '"Verses 13, 14." (the 3 is broken in the plate; the quote is Ps. 103:13, 14)',
  },
  {
    page: 467,
    read: 'Rom. 8:32',
    chosen: 'Rom. 8:32',
    saw: '"freely give us all things?" Rom. 8:32.',
  },
  {
    page: 473,
    read: 'Mal. 1:11',
    chosen: 'Mal. 1:11',
    saw: '"saith the Lord of hosts." Mal. 1:11.',
  },
  {
    page: 483,
    read: 'John 17:11',
    chosen: 'John 17:11',
    saw: '"Matt. 6:13; John 17:11; Prov. 3:26; Ps. 91"',
  },
  {
    page: 483,
    read: '',
    chosen: 'Prov. 3:26',
    saw: '"John 17:11; Prov. 3:26; Ps. 91"; tesseract lost it',
  },
  {
    page: 498,
    read: 'Cor. 12:25',
    chosen: '1 Cor. 12:25',
    saw: '"care one for another." 1 Cor. 12:25.',
  },
  {
    page: 512,
    read: 'Eccl. 2:11',
    chosen: 'Eccl. 2:11',
    saw: '"no profit under the sun." Eccl. 2:11.',
  },
  {
    page: 513,
    read: '2 Peter 4:7',
    chosen: '2 Peter 4:7',
    saw: 'the plate prints "2 Peter 4:7"; the words are 1 Peter 4:7 (2 Peter has three chapters): a misprint kept as printed',
  },
  {
    page: 521,
    read: 'verse 12',
    chosen: 'verse 12',
    saw: '"Read the connection from verse 12." (1 Cor. 12:12)',
  },
  {
    page: 521,
    read: 'I Cor. 10:24',
    chosen: '1 Cor. 10:24',
    saw: '"Let no man seek his own." 1 Cor. 10:24.',
  },
  {
    page: 526,
    read: 'James 1:15',
    chosen: 'James 1:15',
    saw: '"bringeth forth sin." James / 1:15.',
  },
  {
    page: 527,
    read: 'Isa. 53:5',
    chosen: 'Isa. 53:5',
    saw: '"with his stripes we are healed." Isa. 53:5.',
  },
  {
    page: 536,
    read: '1 Cor. 3:13',
    chosen: '1 Cor. 3:13',
    saw: '"of what sort it is." 1 Cor. 3:13.',
  },
  {
    page: 544,
    read: 'Verses 5, 6',
    chosen: 'Verses 5, 6',
    saw: '"exalt. Verses 5, 6." (1 Peter 5:5, 6)',
  },
  {
    page: 545,
    read: '',
    chosen: 'Col. 3:18',
    saw: '"as it is fit in the Lord." Col. 3:18.',
  },
  {
    page: 545,
    read: 'Col. 3:18',
    chosen: 'Col. 3:18',
    saw: '"as it is fit in the Lord." Col. 3:18.',
  },
  {
    page: 550,
    read: '1 Peter 4:9',
    chosen: '1 Peter 4:9',
    saw: '"Use hospitality one to another." 1 Peter 4:9.; B\'s readings place it a line on, across "an-other"',
  },
  {
    page: 550,
    read: '',
    chosen: '',
    about: '1 Peter 4:9',
    saw: '"Use hospitality one to another." 1 Peter 4:9. is printed once, where tesseract reads it',
  },
  {
    page: 553,
    read: '1 Kings 17:8-16',
    chosen: '1 Kings 17:8-16',
    saw: '"See also 1 Kings 17: / 8–16; Job 31:32."',
  },
  {
    page: 565,
    read: 'Lev. 18:18',
    chosen: 'Lev. 18:18',
    saw: '"besides the other in her lifetime." Lev. 18:18.',
  },
  {
    page: 572,
    read: '1 Cor. 15:22',
    chosen: '1 Cor. 15:22',
    saw: '"shall all be made alive." 1 Cor. 15:22. (the other readings joined the 15:51-53 above)',
  },
  {
    page: 136,
    read: 'Heb. 9:11',
    chosen: 'Heb. 9:11',
    saw: '"not made with hands." Heb. 9:11.',
  },
  {
    page: 392,
    read: 'Verses 36, 37',
    chosen: 'Verses 36, 37',
    saw: '"profession of atheism. Verses 36, 37."',
  },
  {
    page: 544,
    read: '1 Peter 2:14',
    chosen: '1 Peter 2:14',
    saw: '"Commentary, under 1 Peter 2:14."',
  },
  {
    page: 544,
    read: 'Acts 4:13-22; 5:29-31',
    chosen: 'Acts 4:13-22; 5:29-31',
    saw: '"(Notes, Matt. 5:10–12; Acts 4:13–22; 5:29–31; 1 Peter 3:13–16; 4:12–16)"',
  },
  {
    page: 544,
    read: '1 Peter 3:13-16; 4:12-16',
    chosen: '1 Peter 3:13-16; 4:12-16',
    saw: '"(Notes, Matt. 5:10–12; Acts 4:13–22; 5:29–31; 1 Peter 3:13–16; 4:12–16)"',
  },
  {
    page: 544,
    read: 'Rom. 13:3-5',
    chosen: 'Rom. 13:3-5',
    saw: '"— Scott, on Rom. 13:3–5."',
  },
  {
    page: 78,
    read: 'Rev. 11:15',
    chosen: 'Rev. 11:15',
    saw: '"Dan. 7:14; Luke 19:12, 15; Rev. 11:15."',
  },
  {
    page: 118,
    read: '1 Cor. 15:34',
    chosen: '1 Cor. 15:34',
    saw: '"Dan. 4:27; 1 Cor. 15:34."',
  },
  {
    page: 135,
    read: 'Heb. 10:38; 11:6',
    chosen: 'Heb. 10:38; 11:6',
    saw: '"Rom. 5:1; Heb. 10:38; 11:6."',
  },
  {
    page: 148,
    read: '1 Cor. 15:23',
    chosen: '1 Cor. 15:23',
    saw: '"1 Thess. 4:16; 1 Cor. 15:23."',
  },
  {
    page: 162,
    read: 'Cor. 15:51-54',
    chosen: '1 Cor. 15:51-54',
    saw: '"See also 1 Cor. 15:51–54; 2 Tim. 4:7, 8."',
  },
  {
    page: 162,
    read: '2 Tim. 4:7, 8',
    chosen: '2 Tim. 4:7, 8',
    saw: '"See also 1 Cor. 15:51–54; 2 Tim. 4:7, 8."',
  },
  {
    page: 259,
    read: 'John 17:5',
    chosen: 'John 17:5',
    saw: '"Heb. 1:2; John 17:5."',
  },
  {
    page: 282,
    read: 'Jer. 31:3',
    chosen: 'Jer. 31:3',
    saw: '"Rom. 5:7, 8; Jer. 31:3."',
  },
  {
    page: 331,
    read: '1 Peter 1:3-9',
    chosen: '1 Peter 1:3-9',
    saw: '"James 1:2, 3; 1 Peter 1:3–9."',
  },
  {
    page: 453,
    read: '1 John 3:8',
    chosen: '1 John 3:8',
    saw: '"John 8:44; 1 John 3:8; Eph. 2:2, 3."',
  },
  {
    page: 474,
    read: 'Ex. 3:5',
    chosen: 'Ex. 3:5',
    saw: '"Joshua 5:15; Ex. 3:5."',
  },
  {
    page: 553,
    read: 'Job 31:32',
    chosen: 'Job 31:32',
    saw: '"See also 1 Kings 17:8–16; Job 31:32."',
  },
  {
    page: 572,
    read: 'Heb. 11:35',
    chosen: 'Heb. 11:35',
    saw: '"Rev. 20:5, 9; Dan. 12:2; Heb. 11:35."',
  },
  {
    page: 127,
    read: 'Col. 2:16',
    chosen: 'Col. 2:16',
    saw: '(p. 128) "— Notes on Col. 2:16."',
  },
];

/** A break in a reading's question numbers, explained by looking. */
export interface BreakLook {
  readonly page: number;
  readonly printed: string;
  readonly saw: string;
}

/** The breaks the page images explain. */
export const BREAK_LOOKS: readonly BreakLook[] = [
  {
    page: 287,
    printed: 'lo',
    saw: '"and, lo, I am with you alway" (Matt. 28:20): the word lo opens the line, no question number',
  },
];

/** A quotation whose words do not match the verse it cites, explained by
 *  looking at the page. */
export interface MismatchLook {
  readonly page: number;
  readonly cited: string;
  readonly saw: string;
}

/** The quotations the page images explain. */
export const MISMATCH_LOOKS: readonly MismatchLook[] = [];

/** A correction of the transcription's text that a look at the page made:
 *  on `page`, the paragraph holding `wrong` prints `right` instead, and
 *  reads its relative citations from `place` when it names one; a paragraph
 *  whose whole text is `wrong` and whose `right` is empty goes (a caption or
 *  a line OCR set out of its place). */
export interface TextFix {
  readonly page: number;
  readonly wrong: string;
  readonly right: string;
  readonly place?: string;
  /** A relative citation inside the paragraph, by its printed text, and the
   *  chapter it reads from (`placed` in the book format). */
  readonly placed?: { readonly printed: string; readonly place: string };
  /** The whole paragraph is `right`, as this kind (a chart's garbled text
   *  read again from the image). */
  readonly whole?: LocalParagraph['kind'];
  /** A paragraph OCR lost, put before this one (a question whose line the
   *  drawn initial took). */
  readonly before?: { readonly kind: LocalParagraph['kind']; readonly text: string };
  readonly saw: string;
}

/** A page whose relative citations no rule places, and the chapter the
 *  page's text shows they read from; `printed` names one citation, else
 *  every relative verse on the page left unplaced. */
export interface PlaceLook {
  readonly page: number;
  readonly printed?: string;
  readonly place: string;
  readonly saw: string;
}

/** The places read from the pages' text. */
export const PLACE_LOOKS: readonly PlaceLook[] = [
  {
    page: 95,
    printed: 'verse 21',
    place: 'Daniel 9',
    saw: 'a note on Daniel 9:23 ("Consider the vision"): "the same vision referred to in verse 21, the one in which he says Gabriel appeared to him", the words of Dan. 9:21 (crops/p95-verse21.png)',
  },
  {
    page: 422,
    place: 'Revelation 9',
    saw: 'the trumpets reading on Revelation 9: question 16 asks of "Rev. 9:1, 2", then "the locusts of verse 3" and "the command of verse 4 — that they should not hurt grass of the earth", the words of Rev. 9:4 (crops/p422-top.jpg)',
  },
  {
    page: 423,
    place: 'Revelation 9',
    saw: 'the trumpets reading on Revelation 9 goes on: "verses 6-9", "verse 9 says, The sound of their wings was as the sound of chariots", "verse 8" (hair as women), "Verse 11 states that they had a king over them", all words of Rev. 9 (crops/p423-verses69.png)',
  },
  {
    page: 27,
    printed: 'chapter 2',
    place: 'Daniel 2',
    saw: 'a note on Daniel 7: "As in the great image of chapter 2"',
  },
  {
    page: 95,
    printed: 'chapter 8',
    place: 'Daniel 8',
    saw: 'a note on Daniel 9: "that vision was given in chapter 8"',
  },
  {
    page: 99,
    printed: 'chapter 10',
    place: 'Revelation 10',
    saw: 'the angel "seen by John, as recorded in chapter 10"',
  },
  {
    page: 271,
    printed: '19:30',
    place: 'Leviticus 19',
    saw: 'a note listing the laws of Leviticus: "adultery (Lev. 20:10) … breaking the Sabbath (19:30)"',
  },
  {
    page: 337,
    place: 'Revelation 12',
    saw: '"And the dragon [Satan. Verse 9] was wroth with the woman": Rev. 12:17 quoted, its bracket naming 12:9',
  },
  {
    page: 391,
    place: 'Daniel 11',
    saw: 'the reading on the Eastern Question goes through Daniel 11 verse by verse ("verses 30-33 … verse 35")',
  },
  { page: 392, place: 'Daniel 11', saw: 'the reading goes through Daniel 11, verses 35 to 40' },
  {
    page: 393,
    place: 'Daniel 11',
    saw: 'the reading goes through Daniel 11 ("king of the North", verses 5-15, 36-40)',
  },
  { page: 394, place: 'Daniel 11', saw: 'the reading goes through Daniel 11, verses 41-45' },
  {
    page: 419,
    place: 'Revelation 8',
    saw: '"The first was on land (Rev. 8:7); the second was on the sea (verses 8, 9)"',
  },
  {
    page: 424,
    place: 'Revelation 9',
    saw: 'the trumpets reading on Revelation 9: "verses 12 and 13", "the four angels of verse 14"',
  },
];

/** The corrections the page images show. A fix applies where its wrong
 *  text stands before settling, else in the settled text. */
export const TEXT_FIXES: readonly TextFix[] = [
  {
    page: 549,
    wrong: 'bidden paszently to watt?',
    right: 'bidden patiently to wait?',
    saw: '"6. For what glorious event are the children of God bidden patiently to wait?", the last words in italic (crops/p549-patiently.png); copy B alone has the page, and its two readings split',
  },
  {
    page: 198,
    wrong: 'HE Son of God appeared',
    right: 'THE Son of God appeared',
    saw: 'the hymn after the ornament opens on a drawn initial "T": "THE Son of God appeared" (crops/p198-hymn.png)',
  },
  {
    page: 137,
    wrong: 'ee, ie me HOU art the Way',
    right: 'THOU art the Way',
    saw: 'the hymn opens on a drawn initial "T": "THOU art the Way; to thee alone," (crops/p137.png)',
  },
  {
    page: 257,
    wrong: 'on EFORE the heavens',
    right: 'BEFORE the heavens',
    saw: 'the hymn opens on a drawn initial "B": "BEFORE the heavens were spread abroad," (crops/p257.png)',
  },
  {
    page: 304,
    wrong: 'e ie in the parlor,',
    right: 'CHEWING in the parlor,',
    saw: 'the verse opens on a drawn initial "C": "CHEWING in the parlor," (crops/p304.png)',
  },
  {
    page: 342,
    wrong: 'an IS a point I long',
    right: 'TIS a point I long',
    saw: 'the hymn opens on a drawn initial "T" before "IS": "TIS a point I long to know," (crops/p342.png)',
  },
  {
    page: 381,
    wrong: 'sock of Ages, cleft',
    right: 'ROCK of Ages, cleft',
    saw: 'the hymn opens on a drawn initial "R": "ROCK of Ages, cleft for me!" (crops/p381.png)',
  },
  {
    page: 381,
    wrong: '11:27; 10:21,',
    right: '11:27; 10:21.',
    saw: 'the answer ends "1 Cor. 11:27; 10:21." with a full stop (crops/p381-citation.png)',
  },
  {
    page: 417,
    wrong: 'pete Church has waited',
    right: 'THE Church has waited',
    saw: 'the hymn opens on a drawn initial "T": "THE Church has waited long" (crops/p417.png)',
  },
  {
    page: 438,
    wrong: 'e) ¥ gracious Lord,',
    right: 'MY gracious Lord,',
    saw: 'the hymn opens on a drawn initial "M": "MY gracious Lord, I own thy right" (crops/p438.png)',
  },
  {
    page: 545,
    wrong: 'ye. through unruffled',
    right: 'IF, through unruffled',
    saw: 'the hymn opens on a drawn initial "I": "IF, through unruffled seas," (crops/p545.png)',
  },
  {
    page: 13,
    wrong: 'TUDY it carefully',
    right: 'STUDY it carefully',
    saw: 'the hymn opens "STUDY it carefully" as the page prints it, its drawn initial read apart (crops/p13-open.png)',
  },
  {
    page: 16,
    wrong: 'THOU whom we adore',
    right: 'O THOU whom we adore',
    saw: 'the hymn opens "O THOU whom we adore" as the page prints it, its drawn initial read apart (crops/p16-open.png)',
  },
  {
    page: 24,
    wrong: 'CQ OOK for the way-marks',
    right: 'LOOK for the way-marks',
    saw: 'the hymn opens "LOOK for the way-marks" as the page prints it, its drawn initial read apart (crops/p24-open.png)',
  },
  {
    page: 42,
    wrong: '€{N the sun, and moon',
    right: 'IN the sun, and moon',
    saw: 'the hymn opens "IN the sun, and moon" as the page prints it, its drawn initial read apart (crops/p42-open.png)',
  },
  {
    page: 47,
    wrong: 'HE coming King',
    right: 'THE coming King',
    saw: 'the hymn opens "THE coming King" as the page prints it, its drawn initial read apart (crops/p47-open.png)',
  },
  {
    page: 51,
    wrong: 'Han peaceful day!',
    right: 'HAIL, peaceful day!',
    saw: 'the hymn opens "HAIL, peaceful day!" as the page prints it, its drawn initial read apart (crops/p51-open.png)',
  },
  {
    page: 64,
    wrong: 'HO is on the Lord’s side',
    right: 'WHO is on the Lord’s side',
    saw: 'the hymn opens "WHO is on the Lord’s side" as the page prints it, its drawn initial read apart (crops/p64-open.png)',
  },
  {
    page: 70,
    wrong: 'E know not the hour of the Master',
    right: 'WE know not the hour of the Master',
    saw: 'the hymn opens "WE know not the hour of the Master" as the page prints it, its drawn initial read apart (crops/p70-open.png)',
  },
  {
    page: 79,
    wrong: 'TOU Judge of quick',
    right: 'THOU Judge of quick',
    saw: 'the hymn opens "THOU Judge of quick" as the page prints it, its drawn initial read apart (crops/p79-open.png)',
  },
  {
    page: 87,
    wrong: 'CORD, we are vile',
    right: 'LORD, we are vile',
    saw: 'the hymn opens "LORD, we are vile" as the page prints it, its drawn initial read apart (crops/p87-open.png)',
  },
  {
    page: 91,
    wrong: 'Wi joy we meditate',
    right: 'WITH joy we meditate',
    saw: 'the hymn opens "WITH joy we meditate" as the page prints it, its drawn initial read apart (crops/p91-open.png)',
  },
  {
    page: 115,
    wrong: '“THOU that hearest',
    right: 'O THOU that hearest',
    saw: 'the hymn opens "O THOU that hearest" as the page prints it, its drawn initial read apart (crops/p115-open.png)',
  },
  {
    page: 128,
    wrong: 'ENOD’S perfect law',
    right: 'GOD’S perfect law',
    saw: 'the hymn opens "GOD’S perfect law" as the page prints it, its drawn initial read apart (crops/p128-open.png)',
  },
  {
    page: 146,
    wrong: 'EST for the toiling',
    right: 'REST for the toiling',
    saw: 'the hymn opens "REST for the toiling" as the page prints it, its drawn initial read apart (crops/p146-open.png)',
  },
  {
    page: 153,
    wrong: '1S midnight; and on Olives’',
    right: '’TIS midnight; and on Olives’',
    saw: 'the hymn opens "’TIS midnight; and on Olives’" as the page prints it, its drawn initial read apart (crops/p153-open.png)',
  },
  {
    page: 167,
    wrong: 'OW sad our state',
    right: 'HOW sad our state',
    saw: 'the hymn opens "HOW sad our state" as the page prints it, its drawn initial read apart (crops/p167-open.png)',
  },
  {
    page: 171,
    wrong: '“J IKE shadows',
    right: 'LIKE shadows',
    saw: 'the hymn opens "LIKE shadows" as the page prints it, its drawn initial read apart (crops/p171-open.png)',
  },
  {
    page: 175,
    wrong: 'SWEETLY through the gloomy',
    right: 'O SWEETLY through the gloomy',
    saw: 'the hymn opens "O SWEETLY through the gloomy" as the page prints it, its drawn initial read apart (crops/p175-open.png)',
  },
  {
    page: 180,
    wrong: 'HY kingdom come.',
    right: 'THY kingdom come.',
    saw: 'the hymn opens "THY kingdom come." as the page prints it, its drawn initial read apart (crops/p180-open.png)',
  },
  {
    page: 183,
    wrong: 'HY walls are all',
    right: 'THY walls are all',
    saw: 'the hymn opens "THY walls are all" as the page prints it, its drawn initial read apart (crops/p183-open.png)',
  },
  {
    page: 209,
    wrong: 'LAMB of God! still',
    right: 'O LAMB of God! still',
    saw: 'the hymn opens "O LAMB of God! still" as the page prints it, its drawn initial read apart (crops/p209-open.png)',
  },
  {
    page: 222,
    wrong: '“HE dead in Christ',
    right: 'THE dead in Christ',
    saw: 'the hymn opens "THE dead in Christ" as the page prints it, its drawn initial read apart (crops/p222-open.png)',
  },
  {
    page: 234,
    wrong: 'WILL never, never leave thee',
    right: 'I WILL never, never leave thee',
    saw: 'the hymn opens "I WILL never, never leave thee" as the page prints it, its drawn initial read apart (crops/p234-open.png)',
  },
  {
    page: 243,
    wrong: 'Gra we stand at His coming',
    right: 'SHALL we stand at His coming',
    saw: 'the hymn opens "SHALL we stand at His coming" as the page prints it, its drawn initial read apart (crops/p243-open.png)',
  },
  {
    page: 271,
    wrong: 'eg a OW blest the children',
    right: 'HOW blest the children',
    saw: 'the hymn opens "HOW blest the children" as the page prints it, its drawn initial read apart (crops/p271-open.png)',
  },
  {
    page: 275,
    wrong: 'OD’S holy law',
    right: 'GOD’S holy law',
    saw: 'the hymn opens "GOD’S holy law" as the page prints it, its drawn initial read apart (crops/p275-open.png)',
  },
  {
    page: 281,
    wrong: 'le EAR the words',
    right: 'HEAR the words',
    saw: 'the hymn opens "HEAR the words" as the page prints it, its drawn initial read apart (crops/p281-open.png)',
  },
  {
    page: 287,
    wrong: 'FOR that flame of living',
    right: 'O FOR that flame of living',
    saw: 'the hymn opens "O FOR that flame of living" as the page prints it, its drawn initial read apart (crops/p287-open.png)',
  },
  {
    page: 297,
    wrong: 'OOK not upon the wine',
    right: 'LOOK not upon the wine',
    saw: 'the hymn opens "LOOK not upon the wine" as the page prints it, its drawn initial read apart (crops/p297-open.png)',
  },
  {
    page: 309,
    wrong: 'WAS made to be eaten',
    right: 'I WAS made to be eaten',
    saw: 'the hymn opens "I WAS made to be eaten" as the page prints it, its drawn initial read apart (crops/p309-open.png)',
  },
  {
    page: 333,
    wrong: 'RWAY, my unbelieving',
    right: 'AWAY, my unbelieving',
    saw: 'the hymn opens "AWAY, my unbelieving" as the page prints it, its drawn initial read apart (crops/p333-open.png)',
  },
  {
    page: 345,
    wrong: 'ORD, I believe',
    right: 'LORD, I believe',
    saw: 'the hymn opens "LORD, I believe" as the page prints it, its drawn initial read apart (crops/p345-open.png)',
  },
  {
    page: 371,
    wrong: 'LEST are the pure in heart',
    right: 'BLEST are the pure in heart',
    saw: 'the hymn opens "BLEST are the pure in heart" as the page prints it, its drawn initial read apart (crops/p371-open.png)',
  },
  {
    page: 374,
    wrong: 'ALK in the light!',
    right: 'WALK in the light!',
    saw: 'the hymn opens "WALK in the light!" as the page prints it, its drawn initial read apart (crops/p374-open.png)',
  },
  {
    page: 387,
    wrong: 'E servants of the Lord',
    right: 'YE servants of the Lord',
    saw: 'the hymn opens "YE servants of the Lord" as the page prints it, its drawn initial read apart (crops/p387-open.png)',
  },
  {
    page: 390,
    wrong: 'sch ROAD is the road',
    right: 'BROAD is the road',
    saw: 'the hymn opens "BROAD is the road" as the page prints it, its drawn initial read apart (crops/p390-open.png)',
  },
  {
    page: 396,
    wrong: 'ATCHMEN on the walls',
    right: 'WATCHMEN on the walls',
    saw: 'the hymn opens "WATCHMEN on the walls" as the page prints it, its drawn initial read apart (crops/p396-open.png)',
  },
  {
    page: 405,
    wrong: 'GLORY gilds the sacred',
    right: 'A GLORY gilds the sacred',
    saw: 'the hymn opens "A GLORY gilds the sacred" as the page prints it, its drawn initial read apart (crops/p405-open.png)',
  },
  {
    page: 411,
    wrong: 'T may be at morn',
    right: 'IT may be at morn',
    saw: 'the hymn opens "IT may be at morn" as the page prints it, its drawn initial read apart (crops/p411-open.png)',
  },
  {
    page: 427,
    wrong: 'ATCH, ye saints',
    right: 'WATCH, ye saints',
    saw: 'the hymn opens "WATCH, ye saints" as the page prints it, its drawn initial read apart (crops/p427-open.png)',
  },
  {
    page: 431,
    wrong: 'eg, SEEK the mercy-seat',
    right: 'I SEEK the mercy-seat',
    saw: 'the hymn opens "I SEEK the mercy-seat" as the page prints it, its drawn initial read apart (crops/p431-open.png)',
  },
  {
    page: 435,
    wrong: 'HAPPY day! that fixed',
    right: 'O HAPPY day! that fixed',
    saw: 'the hymn opens "O HAPPY day! that fixed" as the page prints it, its drawn initial read apart (crops/p435-open.png)',
  },
  {
    page: 441,
    wrong: '“Xf KNOW that my Redeemer',
    right: 'I KNOW that my Redeemer',
    saw: 'the hymn opens "I KNOW that my Redeemer" as the page prints it, its drawn initial read apart (crops/p441-open.png)',
  },
  {
    page: 444,
    wrong: 'WORSHIP the Lord in the beauty',
    right: 'O WORSHIP the Lord in the beauty',
    saw: 'the hymn opens "O WORSHIP the Lord in the beauty" as the page prints it, its drawn initial read apart (crops/p444-open.png)',
  },
  {
    page: 447,
    wrong: 'DEEM not they are blest',
    right: 'O DEEM not they are blest',
    saw: 'the hymn opens "O DEEM not they are blest" as the page prints it, its drawn initial read apart (crops/p447-open.png)',
  },
  {
    page: 455,
    wrong: 'All hail the power',
    right: 'ALL hail the power',
    saw: 'the hymn opens "ALL hail the power" as the page prints it, its drawn initial read apart (crops/p455-open.png)',
  },
  {
    page: 460,
    wrong: 'FOR a closer walk',
    right: 'O FOR a closer walk',
    saw: 'the hymn opens "O FOR a closer walk" as the page prints it, its drawn initial read apart (crops/p460-open.png)',
  },
  {
    page: 464,
    wrong: 'WAY, my unbelieving',
    right: 'AWAY, my unbelieving',
    saw: 'the hymn opens "AWAY, my unbelieving" as the page prints it, its drawn initial read apart (crops/p464-open.png)',
  },
  {
    page: 486,
    wrong: 'ESUS, I my cross',
    right: 'JESUS, I my cross',
    saw: 'the hymn opens "JESUS, I my cross" as the page prints it, its drawn initial read apart (crops/p486-open.png)',
  },
  {
    page: 499,
    wrong: 'eg OW blest the sacred',
    right: 'HOW blest the sacred',
    saw: 'the hymn opens "HOW blest the sacred" as the page prints it, its drawn initial read apart (crops/p499-open.png)',
  },
  {
    page: 502,
    wrong: 'ABORERS of Christ',
    right: 'LABORERS of Christ',
    saw: 'the hymn opens "LABORERS of Christ" as the page prints it, its drawn initial read apart (crops/p502-open.png)',
  },
  {
    page: 509,
    wrong: 'ND must I be',
    right: 'AND must I be',
    saw: 'the hymn opens "AND must I be" as the page prints it, its drawn initial read apart (crops/p509-open.png)',
  },
  {
    page: 513,
    wrong: 'OW vain are all',
    right: 'HOW vain are all',
    saw: 'the hymn opens "HOW vain are all" as the page prints it, its drawn initial read apart (crops/p513-open.png)',
  },
  {
    page: 522,
    wrong: 'a aie: my Saviour',
    right: 'WHEN, my Saviour',
    saw: 'the hymn opens "WHEN, my Saviour" as the page prints it, its drawn initial read apart (crops/p522-open.png)',
  },
  {
    page: 531,
    wrong: 'e MAZING grace',
    right: 'AMAZING grace',
    saw: 'the hymn opens "AMAZING grace" as the page prints it, its drawn initial read apart (crops/p531-open.png)',
  },
  {
    page: 540,
    wrong: 'ADE, fade, each',
    right: 'FADE, fade, each',
    saw: 'the hymn opens "FADE, fade, each" as the page prints it, its drawn initial read apart (crops/p540-open.png)',
  },
  {
    page: 549,
    wrong: 'HE home where changes',
    right: 'THE home where changes',
    saw: 'the hymn opens "THE home where changes" as the page prints it, its drawn initial read apart (crops/p549-open.png)',
  },
  {
    page: 555,
    wrong: 'ORK, for the night',
    right: 'WORK, for the night',
    saw: 'the hymn opens "WORK, for the night" as the page prints it, its drawn initial read apart (crops/p555-open.png)',
  },
  {
    page: 568,
    wrong: 'APPY the home when',
    right: 'HAPPY the home when',
    saw: 'the hymn opens "HAPPY the home when" as the page prints it, its drawn initial read apart (crops/p568-open.png)',
  },
  {
    page: 573,
    wrong: 'WHAT a mighty change',
    right: 'O WHAT a mighty change',
    saw: 'the hymn opens "O WHAT a mighty change" as the page prints it, its drawn initial read apart (crops/p573-open.png)',
  },
  {
    page: 579,
    wrong: 'Ask for the Guide Book, the Bible',
    right: 'ASK for the Guide Book, the Bible',
    saw: 'the hymn opens "ASK for the Guide Book, the Bible" as the page prints it, its drawn initial read apart (crops/p579-open.png)',
  },
  {
    page: 583,
    wrong: 'OIL on a little',
    right: 'TOIL on a little',
    saw: 'the hymn opens "TOIL on a little" as the page prints it, its drawn initial read apart (crops/p583-open.png)',
  },
  {
    page: 16,
    wrong: 'CHARLES WESLEX,',
    right: 'CHARLES WESLEY.',
    saw: 'the hymn\'s author signed under it: "CHARLES WESLEY." (crops/p16-author.png)',
  },
  {
    page: 51,
    wrong: 'Annie R. SMITA.',
    right: 'ANNIE R. SMITH.',
    saw: 'the hymn\'s author signed under it: "ANNIE R. SMITH." (crops/p51-author.png)',
  },
  {
    page: 91,
    wrong: '\\SAKG WATTS.',
    right: 'ISAAC WATTS.',
    saw: 'the hymn\'s author signed under it: "ISAAC WATTS." (crops/p91-author.png)',
  },
  {
    page: 115,
    wrong: 'Augustus MW. TOPLADY.',
    right: 'AUGUSTUS M. TOPLADY.',
    saw: 'the hymn\'s author signed under it: "AUGUSTUS M. TOPLADY." (crops/p115-author.png)',
  },
  {
    page: 146,
    wrong: 'WORATIUS BONAR.',
    right: 'HORATIUS BONAR.',
    saw: 'the hymn\'s author signed under it: "HORATIUS BONAR." (crops/p146-author.png)',
  },
  {
    page: 175,
    wrong: 'WoL. MASTANGS.',
    right: 'H. L. HASTINGS.',
    saw: 'the hymn\'s author signed under it: "H. L. HASTINGS." (crops/p175-author.png)',
  },
  {
    page: 198,
    wrong: 'A. F. COTTRELL.',
    right: 'R. F. COTTRELL.',
    saw: 'the hymn\'s author signed under it: "R. F. COTTRELL." (crops/p198-author.png)',
  },
  {
    page: 257,
    wrong: '\\SAAG WATTS.',
    right: 'ISAAC WATTS.',
    saw: 'the hymn\'s author signed under it: "ISAAC WATTS." (crops/p257-author.png)',
  },
  {
    page: 275,
    wrong: 'BENJAMIN BEDDONE.',
    right: 'BENJAMIN BEDDOME.',
    saw: 'the hymn\'s author signed under it: "BENJAMIN BEDDOME." (crops/p275-author.png)',
  },
  {
    page: 287,
    wrong: 'Wh. WW. BATHURST.',
    right: 'WM. H. BATHURST.',
    saw: 'the hymn\'s author signed under it: "WM. H. BATHURST." (crops/p287-author.png)',
  },
  {
    page: 417,
    wrong: 'WORATIUS BONAR.',
    right: 'HORATIUS BONAR.',
    saw: 'the hymn\'s author signed under it: "HORATIUS BONAR." (crops/p417-author.png)',
  },
  {
    page: 438,
    wrong: 'PHILIP DODDRINGE,',
    right: 'PHILIP DODDRIDGE,',
    saw: 'the hymn\'s author signed under it: "PHILIP DODDRIDGE," (crops/p438-author.png)',
  },
  {
    page: 450,
    wrong: 'PHILIP DODDRIDGE,.',
    right: 'PHILIP DODDRIDGE.',
    saw: 'the hymn\'s author signed under it: "PHILIP DODDRIDGE." (crops/p450-author.png)',
  },
  {
    page: 464,
    wrong: 'CRARLES WESLEY.',
    right: 'CHARLES WESLEY.',
    saw: 'the hymn\'s author signed under it: "CHARLES WESLEY." (crops/p464-author.png)',
  },
  {
    page: 531,
    wrong: 'JOBN NEWTON.',
    right: 'JOHN NEWTON.',
    saw: 'the hymn\'s author signed under it: "JOHN NEWTON." (crops/p531-author.png)',
  },
  {
    page: 545,
    wrong: 'AUGUSTUS NM. TOPLADY.',
    right: 'AUGUSTUS M. TOPLADY.',
    saw: 'the hymn\'s author signed under it: "AUGUSTUS M. TOPLADY." (crops/p545-author.png)',
  },
  {
    page: 28,
    wrong: "Rollin's Ancient History, 6. 15, sec. 2.",
    right: "Rollin's Ancient History, b. 15, sec. 2.",
    saw: '"— Rollin\'s Ancient History, b. 15, sec. 2.", book 15 in italic (crops/p28-b15.png)',
  },
  {
    page: 292,
    wrong: '~ alatene a ontda and ellyas of eavth',
    right: '',
    saw: 'question 3, "Who claims the gold and silver of earth?", read a second time as specks; the page prints it once (crops/p292-tail.png)',
  },
  {
    page: 239,
    wrong: 'ATHER, whate’er',
    right: 'FATHER, whate’er',
    saw: 'the hymn opens with a drawn initial "F": "FATHER, whate\'er of earthly bliss" (crops/p239-father.png)',
  },
  {
    page: 328,
    wrong: 'Ne, —_ te RAYER is',
    right: 'PRAYER is',
    saw: 'the hymn opens with a drawn initial "P": "PRAYER is the soul\'s sincere desire" (crops/p328-prayer.png)',
  },
  {
    page: 450,
    wrong: 'EE Israel’s gentle',
    right: 'SEE Israel’s gentle',
    saw: 'the hymn opens with a drawn initial "S": "SEE Israel\'s gentle Shepherd stand" (crops/p450-see.png)',
  },
  {
    page: 263,
    wrong: 'transgressions; 50 iniquity',
    right: 'transgressions; so iniquity',
    saw: '"so iniquity shall not be your ruin" (Eze. 18:30), the "so" read as "50" (crops/p263-so.png)',
  },
  {
    page: 53,
    wrong: 'Peter, and Fames, and Fohn,',
    right: 'Peter, and James, and John,',
    saw: '"Peter, and James, and John" (Acts 1:13), the italic "J" read as "F" twice side by side, so neither word has the same neighbours in the readings to settle it (crops/p53-james.png)',
  },
  {
    page: 272,
    wrong: 'Christ the ford.',
    right: 'Christ the Lord.',
    saw: '"which is Christ the Lord" (Luke 2:11), its "L" read as "f" (crops/p272-lord.png)',
  },
  {
    page: 117,
    wrong: 'unjust, “hat he might',
    right: 'unjust, that he might',
    saw: '"the just for the unjust, that he might bring us to God" (1 Peter 3:18) in italics, its "t" read as a quotation mark (crops/p117-that.png)',
  },
  {
    page: 342,
    wrong: 'JONN NEWTON.',
    right: 'JOHN NEWTON.',
    saw: 'the hymn signed "JOHN NEWTON." (crops/p342-hymn.png)',
  },
  {
    page: 96,
    wrong: '457. t A.D. 26.',
    whole: 'table',
    right: 'B. C. 457. to A. D. 26.\t457 Years.\t26 Years.\tA. D. 27.\n483 Years.',
    saw: 'the diagram after "illustrated by the following diagram": "B. C. 457." to "A. D. 26.", 457 Years and 26 Years, "A. D. 27.", 483 Years under them (crops/p96-diagram.png)',
  },
  {
    page: 96,
    wrong: '| 483 Years.',
    right: '',
    saw: 'the diagram\'s lower line, "483 Years.", read in its table (crops/p96-diagram.png)',
  },
  {
    page: 476,
    wrong: '1 John 2',
    right: '',
    saw: '"in him.” 1 John 2:15." ends the answer; this paragraph is a piece of it read twice',
  },
  {
    page: 476,
    wrong: 'If any man love 2 15.',
    right: '',
    saw: '"If any man love the world" is in the answer above; this paragraph is a piece of it read twice',
  },
  {
    page: 145,
    wrong: 'John 11:11 Ifso,',
    right: 'John 11:11. If so,',
    saw: '"sleepeth”? John 11:11. If so, calling him to life"',
  },
  {
    page: 188,
    wrong: 'corner-stone.”, Eph. 2:20; 1 Cor. 3:11',
    right: 'corner-stone.” Eph. 2:20; 1 Cor. 3:11.',
    saw: '"the chief corner-stone.” Eph. 2:20; 1 Cor. 3:11."',
  },
  {
    page: 243,
    wrong: 'Matt. 13:39 i 39-',
    right: 'Matt. 13:39.',
    saw: '"the reapers are the angels.” Matt. 13:39." (the colon broke the line; the rest is its repeat)',
  },
  {
    page: 255,
    wrong: 'seen > of angels',
    right: 'seen of angels',
    saw: '"seen of angels, preached unto the Gentiles" (the ">" and "J)" are the border ornament)',
  },
  {
    page: 255,
    wrong: 'on in the J) world',
    right: 'on in the world',
    saw: '"believed on in the world, received up into glory.”"',
  },
  {
    page: 255,
    wrong: 'glory.”* 1 Tim. 3:16',
    right: 'glory.” 1 Tim. 3:16.',
    saw: '"received up into glory.” 1 Tim. 3:16."',
  },
  {
    page: 285,
    wrong: '1 Peter 3:18 UeRever 3y:113.',
    right: '1 Peter 3:18.',
    saw: '"quickened by the Spirit.” 1 Peter 3:18." (crops of p.285 in the unit dir)',
  },
  {
    page: 298,
    wrong: '3 John 2.:',
    right: '3 John 2.',
    saw: '"as thy soul prospereth.” 3 John 2."',
  },
  {
    page: 404,
    wrong: 'Matt. 21:40-44° 1 Peter',
    right: 'Matt. 21:40-44; 1 Peter',
    saw: '"See Matt. 21:40-44; 1 Peter 2:4-7."',
  },
  {
    page: 433,
    wrong: 'Verse 17. 28',
    right: 'Verse 17.',
    saw: '"thy life.” Verse 17." (28 is the signature mark at the foot)',
  },
  {
    page: 477,
    wrong: 'Mark 13:33-37? 33-37.',
    right: 'Mark 13:33-37.',
    saw: '"Watch.” Mark 13:33-37."',
  },
  {
    page: 483,
    wrong: '(§.) for the healing',
    right: '(5.) for the healing',
    saw: '"(5.) for the healing of the sick"',
  },
  {
    page: 325,
    wrong: 'James 5:13 -',
    right: 'James 5:13.',
    saw: '"“Is any among you afflicted? let him pray.” James 5:13." ends the page; the "-" is a speck under the next page\'s running head',
  },
  {
    page: 402,
    wrong: 'Exemplified, chap. 26, set. 2.',
    right: 'Exemplified, chap. 26, sec. 2.',
    saw: '"— Coleman\'s Ancient Christianity Exemplified, chap. 26, sec. 2."',
  },
  {
    page: 422,
    wrong: 'Mfi/man’s Gibbon’s Rome',
    right: 'Milman’s Gibbon’s Rome',
    saw: '"— Milman\'s Gibbon\'s Rome, chap. 46."',
  },
  {
    page: 231,
    wrong: 'AMaclaine’s Moshetm',
    right: 'Maclaine’s Mosheim',
    saw: '"— Maclaine\'s Mosheim, cent. 2, part 2, chap. 4, paragraphs 2, 5."',
  },
  {
    page: 250,
    wrong: 'THE NATIONAL REFORM MOVEMENT.',
    right: '',
    saw: '"250 THE NATIONAL REFORM MOVEMENT." is the page\'s running head, its number read apart',
  },
  {
    page: 440,
    wrong: 'SECOND EVIDENCE,',
    right: 'SECOND EVIDENCE.',
    saw: 'the subhead "SECOND EVIDENCE." over question 6',
  },
  {
    page: 270,
    wrong: 'Gen. 4:10, 11, IL.',
    right: 'Gen. 4:10, 11.',
    saw: '"Gen. / 4 : 10, 11." (crops/p270-gen410.png): OCR read the 11 twice',
  },
  {
    page: 236,
    wrong: 'Excyclical of Pope Leo XIII, 18835.',
    right: 'Encyclical of Pope Leo XIII., 1885.',
    saw: '"— Encyclical of Pope Leo XIII., 1885." (crops/p236-leoxiii.png)',
  },
  {
    page: 455,
    wrong: 'LL hail the power of Jesus’ name! %',
    right: 'All hail the power of Jesus’ name!',
    saw: 'the hymn\'s drop cap "A" opens "ALL hail the power of Jesus\' name!", the % a flourish of its scroll (crops/p455-hailthepower.png)',
  },
  {
    page: 123,
    wrong: 'Johnti: 3, 10,',
    right: 'John 1:3, 10,',
    saw: '"Gen. 2:3. John 1: / 3, 10, says" broken over the line (verify-r7-crops/i123.png)',
  },
  {
    page: 399,
    wrong: 'Matt. 24:20, This',
    right: 'Matt. 24:20. This',
    saw: '"day." / Matt. 24 : 20. This shows" (verify-r7-crops/e399c.png)',
  },
  {
    page: 505,
    wrong: 'Eph. 1:12, They',
    right: 'Eph. 1:12. They',
    saw: '"Christ." Eph. / 1 : 12. They became" (verify-r7-crops/e505.png)',
  },
  {
    page: 90,
    wrong: 'Heb. 99:28.',
    right: 'Heb. 9:28.',
    saw: '"Heb. 9: / 28." broken over the line, OCR\'s "9g:" read as 99 once the indent joins its lines',
  },
  {
    page: 157,
    wrong: 'Col. 3:3) 4-',
    right: 'Col. 3:3, 4.',
    saw: '"Col. / 3:3, 4." broken over the line',
  },
  {
    page: 50,
    wrong: 'Motes on Gen. 2-3, by',
    right: 'Notes on Gen. 2:3, by',
    saw: '"— Notes on Gen. 2:3, by Geo. Bush"',
  },
  {
    page: 539,
    wrong: 'the sword of the spirit. Eph. 6.',
    right: 'the sword of the spirit. Eph. 6:13-17.',
    saw: '"the sword of the spirit. Eph. 6: / 13–17." (the other readings lose the verses on the next line)',
  },
  {
    page: 392,
    wrong: 'verses 36, 37 and 37',
    right: 'verses 36 and 37',
    saw: '"compel us to apply verses 36 and 37 to the French nation" (tesseract and Vision read it so; settling set the list of question 3\'s "Verses 36, 37" into it)',
  },
  {
    page: 95,
    wrong: '23 :32-38; 27325.',
    right: '23:32-38; 27:25.',
    saw: '"Read Matt. 21:38-43; 23:32-38; 27:25." (OCR read 27:25 as 27325)',
  },
  {
    page: 483,
    wrong: 'John Prov. 3:26; 17:11; Prov..3:26; Ps. 91;',
    right: 'John 17:11; Prov. 3:26; Ps. 91;',
    saw: '"Matt. 6:13; John 17:11; Prov. 3:26; Ps. 91;"',
  },
  {
    page: 255,
    wrong: 'John‘17:11, 12.',
    right: 'John 17:11, 12.',
    saw: '"John 17:11, 12." (a speck before the chapter)',
  },
  {
    page: 315,
    wrong: 'Ileb. 13:20, 21',
    right: 'Heb. 13:20, 21',
    saw: '"Heb. 13:20, 21" with a broken H the type prints like "IIeb."',
  },
  {
    page: 73,
    wrong: 'Dan. 12:1.° 74,',
    right: 'Dan. 12:1.',
    saw: '"Dan. 12:1." ends the answer; "74 MANNER OF CHRIST\'S COMING" is the next page\'s running head',
  },
  {
    page: 130,
    wrong: 'any evil.” Isa. 56:1, 2',
    right: 'any evil.” Isa. 56:1, 2.',
    saw: '"Isa. 56:1, 2." ends the answer; "BY SABBATH REFORM. 131" is the next page\'s running head',
  },
  {
    page: 110,
    wrong: 'Ps. 111:7, 8D: 7, 8.',
    right: 'Ps. 111:7, 8.',
    saw: '"Ps. 111:7, 8."',
  },
  {
    page: 311,
    wrong: '1 Peter 1:10, 11 I: fo, If.',
    right: '1 Peter 1:10, 11.',
    saw: '"1 Peter 1:10, 11." broken over two lines',
  },
  {
    page: 350,
    wrong: 'Matt. 25:35, 36 2 35, 36.',
    right: 'Matt. 25:35, 36.',
    saw: '"Matt. 25:35, 36." broken over two lines',
  },
  {
    page: 361,
    wrong: 'Jer. 31 231-34',
    right: 'Jer. 31:31-34',
    saw: '"Compare also verses 8-11 with Jer. 31:31-34."',
  },
  {
    page: 407,
    wrong: 'part 2, chap. 3, par. I.',
    right: 'part 2, chap. 3, par. 1.',
    saw: '"Ecclesiastical History, cent. 4, part 2, chap. 3, par. 1."',
  },
  {
    page: 457,
    wrong: 'Ps. 139:4 34.',
    right: 'Ps. 139:4.',
    saw: '"Ps. 139:4."',
  },
  {
    page: 477,
    wrong: 'Ps.‘ Ps. 104:34104.: 34.',
    right: 'Ps. 104:34.',
    saw: '"Ps. 104:34." with a speck after "Ps."',
  },
  {
    page: 339,
    wrong: 'Col. 325.',
    right: 'Col. 3:5.',
    saw: '"Col. 3:5."',
  },
  {
    page: 295,
    wrong: 'Prov. 314, 5.',
    right: 'Prov. 31:4, 5.',
    saw: '"Prov. 31:4, 5." broken over two lines',
  },
  {
    page: 436,
    wrong: 'Vs. 10:3.',
    right: 'Ps. 10:3.',
    saw: '"Ps. 10:3." (a drawn initial beside the line)',
  },
  {
    page: 288,
    wrong: 'Gen. 3-8, 9.',
    right: 'Gen. 3:8, 9.',
    saw: '"Dr. A. Clarke, on Gen. 3:8, 9."',
  },
  {
    page: 551,
    wrong: 'ered also himself.” Prov.',
    whole: 'answer',
    right:
      '“It is more blessed to give than to receive.” Acts 20:35. The liberal soul shall be made fat; and he that watereth shall be watered also himself.” Prov. 11:25. “He that hath a bountiful eye shall be blessed; for he giveth of his bread to the poor.” Prov. 22:9.',
    saw: 'one answer: "… Acts 20:35. The liberal soul … watered also himself." Prov. 11:25. "He that hath a bountiful eye … to the poor." Prov. 22:9."; OCR broke it at "Prov." over the line',
  },
  {
    page: 476,
    wrong: '‘“1 am the vine, ye are the branches. 15:5.',
    whole: 'answer',
    right:
      '“I am the vine, ye are the branches. He that abideth in me, and I in him, the same bringeth forth much fruit; for without me ye can do nothing.” John 15:5.',
    saw: 'question 4\'s answer: "I am the vine, ye are the branches. He that abideth in me … do nothing." John 15:5.',
  },
  {
    page: 476,
    wrong:
      'He that abideth in me, and I in him, the same bringeth forth much fruit; for wéthout me ye can do nothing.” John 15:5',
    right: '',
    saw: "the rest of question 4's answer, which OCR set after question 5",
  },
  {
    page: 476,
    wrong: 'John * Watch and pray',
    whole: 'answer',
    right:
      '“Watch and pray, that ye enter not into temptation; the spirit indeed is willing, but the flesh is weak.” Matt. 26:41.',
    saw: 'question 5\'s answer: "Watch and pray … the flesh is weak." Matt. 26:41.',
  },
  {
    page: 476,
    wrong: 'Matt. 26:41.',
    right: '',
    saw: "the citation of question 5's answer, read a second time as a paragraph of its own",
  },
  {
    page: 283,
    wrong: 'Isa. 48:183',
    right: 'Isa. 48:18;',
    saw: '"Isa. 48:18; 1:19, 20; John 15:10." (tesseract read the semicolon as 3)',
  },
  {
    page: 310,
    wrong: 'Verse 38',
    right: 'Verse 38',
    place: 'Acts 10',
    saw: 'the bracket "[Jesus of Nazareth. Verse 38]" names a verse of Acts 10, the chapter the quotation (Acts 10:43) is from',
  },
  {
    page: 11,
    wrong: 'John 5:39.',
    right: '',
    saw: 'the citation printed once, after the answer; OCR read it a second time as a paragraph of its own',
  },
  {
    page: 11,
    wrong: 'Search the Scriptures',
    whole: 'answer',
    right:
      '“Search the Scriptures; for in them ye think ye have eternal life; and they are they which testify of me.” John 5:39.',
    before: {
      kind: 'question',
      text: '1. What did Christ say to the people of his day concerning the Scriptures?',
    },
    saw: 'the book\'s first question under the headpiece and its drawn initial: "WHAT did Christ say to the people of his day concerning the Scriptures?" and its answer "Search the Scriptures; ... testify of me." John 5:39.; OCR took the question for the headpiece and the answer for question 1',
  },
  {
    page: 391,
    wrong: 'The eleventh chapter of Daniel',
    right: 'The eleventh chapter of Daniel',
    place: 'Daniel 11',
    saw: 'the reading opens on Daniel 11; its "verse 3", "verses 5-15" and the rest are of that chapter',
  },
  {
    page: 418,
    wrong: 'Earthly kingdoms given Wicked raised',
    whole: 'table',
    right:
      'Diagram of the Seven Trumpets.\nFirst Trumpet\tA. D. 395.\tGoths.\tAlaric.\t33 years.\nSecond Trumpet\t428.\tVandals.\tGenseric.\t40 years.\nThird Trumpet\t468.\tHuns.\tAttila.\t11 years.\nFourth Trumpet\t479.\tHeruli.\tOdoacer.\t141 years.\nFifth Trumpet, or First Woe\t620.\tSaracens.\tMohammed.\t679 years.\tJuly 27, 1299.\tOthman.\t150 years.\nSixth Trumpet, or Second Woe\tJuly 27, 1449.\tTurks.\tFour Sultanies.\t391 years and 15 days.\nMessage of Rev. 10.\tAug. 11, 1840.\t“Time no longer.”\t‘Quickly.’\t4 years.\nSeventh Trumpet, or Third Woe\t1844.\tAnger of Nations.\tWrath of God.\tInvestigative Judgment.\tPlagues.\tIndefinite.\nThe End\tEarthly kingdoms given to Christ. Rev. 11:15.\tRighteous raised. 1 Thess. 4.\tEarth Desolate.\tSaints Judge the Wicked Dead.\t1,000 years of Rev. 20.\nWicked raised and destroyed. Rev. 20:9.\t2 Peter 3:13.\tNew Earth.\tSaints’ Home.\tEternity.',
    saw: 'the diagram of the seven trumpets (p. 418), read column by column from the image; OCR ran its columns together',
  },
  {
    page: 396,
    wrong: 'Jude g; 1 Thess.',
    right: 'Jude 9; 1 Thess.',
    saw: '"Christ. Jude 9; 1 Thess. 4:16; John 5:25, 28."',
  },
  {
    page: 526,
    wrong: 'for sin is the trans-',
    right: 'for sin is the transgression of the law.” 1 John 3:4.',
    saw: '"for sin is the trans- / gression of the law." 1 John 3:4.',
  },
  {
    page: 544,
    wrong:
      'Notes, Matt. 5210-12; Acts 4:13-22; 5:29-31; I Peter 3:13-163 4:12-16).?? — Scott, on Rom. 13° 3-5.',
    right:
      'Notes, Matt. 5:10-12; Acts 4:13-22; 5:29-31; 1 Peter 3:13-16; 4:12-16).” — Scott, on Rom. 13:3-5.',
    saw: '"(Notes, Matt. 5:10–12; Acts 4:13–22; 5:29–31; 1 Peter 3:13–16; 4:12–16)." — Scott, on Rom. 13:3–5.',
  },
  {
    page: 544,
    wrong: 'under 1 Peter 214.',
    right: 'under 1 Peter 2:14.',
    saw: '"Commentary, under 1 Peter 2:14."',
  },
  {
    page: 547,
    wrong: 'xePeter 1iei3".',
    right: '1 Peter 1:13.',
    saw: '"at the revelation of Jesus Christ." 1 Peter 1:13.',
  },
  {
    page: 339,
    wrong: '“For which things’ sake the wzath of God',
    right: '“For which things’ sake the wrath of God',
    place: 'Colossians 3',
    saw: '"Verse 6." after the words of Col. 3:6, the chapter the reading cited just before',
  },
  {
    page: 550,
    wrong: 'every good work.” 1 Tim. 5:9, To.',
    right: 'every good work.” 1 Tim. 5:9, 10.',
    saw: '"good work." 1 Tim. 5:9, 10.',
  },
  {
    page: 576,
    wrong: '“Thy word have I Aid in mine heart’ Ps. 19:11.',
    right: '“Thy word have I hid in mine heart.” Ps. 119:11.',
    saw: '"Thy word have I hid in mine heart." Ps. 119:11.',
  },
  {
    page: 581,
    wrong: '“Whereby [z. “., “through',
    right: '“Whereby [i. e., “through',
    place: '2 Peter 1',
    saw: '"Whereby [i. e., "through the knowledge of God, and of Jesus our Lord." Verse 2]": verse 2 of 2 Peter 1, the chapter the quotation (2 Peter 1:4) is from',
  },
  {
    page: 51,
    wrong: 'He shall “ think to change times and laws” Chap 7:25.',
    right: 'He shall “think to change times and laws.” Chap. 7:25.',
    place: 'Daniel 7',
    saw: '"To this work of the papacy Daniel had reference when he said, He shall "think to change times and laws." Chap. 7:25.": Daniel 7:25',
  },
  {
    page: 71,
    wrong: 'Acts 1:9-113; Rev. 14:34.',
    right: 'Acts 1:9-11; Rev. 14:14.',
    saw: '(p. 73) "go into heaven." Acts 1:9–11; Rev. 14:14.',
  },
  {
    page: 408,
    wrong: '“And white robes were given unto every one of them, and it was said unto them,',
    right: '',
    saw: 'the first line of the answer to question 7, which runs on unbroken into "That they should rest yet for a little season" (the next fix joins them)',
  },
  {
    page: 408,
    wrong: 'That they should rest yet for a little season, unti] their',
    right:
      '“And white robes were given unto every one of them, and it was said unto them, that they should rest yet for a little season, until their',
    saw: '"And white robes were given unto every one of them; and it was said unto them, that they should rest yet for a little season, until their fellow-servants also and their brethren, that should be killed as they were, should be fulfilled." Verse 11.',
  },
  {
    page: 408,
    wrong: 'should be fulfilled.” Verse IL.',
    right: 'should be fulfilled.” Verse 11.',
    saw: '"should be fulfilled." Verse 11."',
  },
  {
    page: 392,
    wrong: 'Thus we find ourselves located by verse 35',
    right: 'Thus we find ourselves located by verse 35',
    placed: {
      printed: 'verse 35',
      place: 'Daniel 11',
    },
    saw: '"Thus we find ourselves located by verse 35, in the year 1798": the reading (Daniel 11) after the note cited Rev. 13:5',
  },
  {
    page: 441,
    wrong: 'Did not our heart burn within us',
    right: 'Did not our heart burn within us',
    place: 'Luke 24',
    saw: '"Did not our heart burn within us ... ?" Verse 32: Luke 24:32, the Emmaus question',
  },
  {
    page: 174,
    wrong: 'Isa. 13:93 24:1-63',
    right: 'Isa. 13:9; 24:1-6;',
    saw: '"2 Peter 3:10; Isa. 13:9; 24:1–6; Jer. 4:23–27." (OCR read each ; as 3)',
  },
  {
    page: 305,
    wrong: 'T is a wasting consumption',
    right: 'It is a wasting consumption',
    saw: '"It is a wasting consumption, fastening upon the vitals of society" under a drawn capital I',
  },
  {
    page: 226,
    wrong: 'Eze. 23:2-43',
    right: 'Eze. 23:2-4;',
    saw: '"Eze. 23:2–4; Rev. 17:3–6." (OCR read the dash as ~ and ; as 3)',
  },
  {
    page: 79,
    wrong: 'CHARLES WESLEN',
    right: 'CHARLES WESLEY.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "CHARLES WESLEY."',
  },
  {
    page: 87,
    wrong: '\\SARG WATTS',
    right: 'ISAAC WATTS.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "ISAAC WATTS."',
  },
  {
    page: 153,
    wrong: 'ANALLIA B. TAPPAN',
    right: 'WILLIAM B. TAPPAN.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "WILLIAM B. TAPPAN."',
  },
  {
    page: 167,
    wrong: '\\SARG WATTS',
    right: 'ISAAC WATTS.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "ISAAC WATTS."',
  },
  {
    page: 171,
    wrong: 'SANE TAYLOR',
    right: 'JANE TAYLOR.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "JANE TAYLOR."',
  },
  {
    page: 222,
    wrong: '“AWALLIAM B. COLLYER',
    right: 'WILLIAM B. COLLYER.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "WILLIAM B. COLLYER."',
  },
  {
    page: 271,
    wrong: 'WARRIET AUBER',
    right: 'HARRIET AUBER',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "HARRIET AUBER", no stop (crops/p271-author.png)',
  },
  {
    page: 281,
    wrong: 'Pp. P. BUSS',
    right: 'P. P. BLISS',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "P. P. BLISS", no stop (crops/p281-author.png)',
  },
  {
    page: 333,
    wrong: 'CHARLES WESLEN',
    right: 'CHARLES WESLEY.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "CHARLES WESLEY."',
  },
  {
    page: 345,
    wrong: 'JOUN WREFORD',
    right: 'JOHN WREFORD.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "JOHN WREFORD."',
  },
  {
    page: 381,
    wrong: 'Auaustus MW. TOPLADY',
    right: 'AUGUSTUS M. TOPLADY.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "AUGUSTUS M. TOPLADY."',
  },
  {
    page: 387,
    wrong: 'PULIP DODDRIDGE',
    right: 'PHILIP DODDRIDGE.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "PHILIP DODDRIDGE."',
  },
  {
    page: 390,
    wrong: '\\SAAG WATTS',
    right: 'ISAAC WATTS.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "ISAAC WATTS."',
  },
  {
    page: 405,
    wrong: 'Wh. COWPER',
    right: 'WM. COWPER.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "WM. COWPER."',
  },
  {
    page: 427,
    wrong: 'MRS. PHOEBE PALNER',
    right: 'MRS. PHŒBE PALMER.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "MRS. PHŒBE PALMER."',
  },
  {
    page: 441,
    wrong: 'SAMUEL MEDLEY',
    right: 'SAMUEL MEDLEY',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "SAMUEL MEDLEY", no stop (crops/p441-author.png)',
  },
  {
    page: 460,
    wrong: 'Wu. COWPER',
    right: 'WM. COWPER.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "WM. COWPER."',
  },
  {
    page: 502,
    wrong: 'ANDIA FW SIGOURNEY',
    right: 'LYDIA H SIGOURNEY.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "LYDIA H SIGOURNEY.", no stop after the initial (crops/p502-author.png)',
  },
  {
    page: 509,
    wrong: 'GWARLES WESLEN',
    right: 'CHARLES WESLEY.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "CHARLES WESLEY."',
  },
  {
    page: 513,
    wrong: '\\SAKG WATTS',
    right: 'ISAAC WATTS.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "ISAAC WATTS."',
  },
  {
    page: 522,
    wrong: 'CMARLES WESLEY',
    right: 'CHARLES WESLEY',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "CHARLES WESLEY", no stop (crops/p522-author.png)',
  },
  {
    page: 540,
    wrong: 'MRS. HORATIUS BONAR',
    right: 'MRS. HORATIUS BONAR',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "MRS. HORATIUS BONAR", no stop (crops/p540-author.png)',
  },
  {
    page: 549,
    wrong: 'W. WW. BELLAMY',
    right: 'W. H. BELLAMY.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "W. H. BELLAMY."',
  },
  {
    page: 583,
    wrong: 'ANME R. SHITH',
    right: 'ANNIE R. SMITH.',
    whole: 'paragraph',
    saw: 'the hymn\'s author signed under it: "ANNIE R. SMITH."',
  },
  {
    page: 77,
    wrong: 'THE JUDGMENT. vid',
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 97,
    wrong: 'REDOEGRS',
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 128,
    wrong: 'SEEM',
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 140,
    wrong: 'CUED',
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 277,
    wrong: "GOD'S MEMORIAL. QI7",
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 318,
    wrong: 'STRANGE THINGS TO OUR LARS.”',
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 382,
    wrong: 'ND SO DOING.”',
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 37,
    wrong: "OUR LORD'S GREAT PROPHECY.. 37",
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 204,
    wrong: '904. TWE GENTILE SABBATH.',
    right: '',
    saw: "lettering from the page's art, its running head or specks, not the book's text",
  },
  {
    page: 81,
    wrong: '1. May ae prominent figure was connected with the first covenant?',
    right: '1. What prominent figure was connected with the first covenant?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "W|HAT prominent figure was connected with the first covenant?"',
  },
  {
    page: 98,
    wrong: '1. Is God appointed the day of judgment?',
    right: '1. Has God appointed the day of judgment?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "H|AS God appointed the day of judgment?"',
  },
  {
    page: 103,
    wrong: '1. At announcement is made by the second angel of Rev. 14?',
    right: '1. What announcement is made by the second angel of Rev. 14?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "W|HAT announcement is made by the second angel of Rev. 14?"',
  },
  {
    page: 107,
    wrong: '1. See the third angel?',
    right: '1. Against whose worship are the dwellers of earth warned by the third angel?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "A|GAINST whose worship are the dwellers of earth warned by the third angel?"',
  },
  {
    page: 147,
    wrong: '1. Isa the principal result of man’s fall.',
    right: '1. Name the principal result of man’s fall.',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "N|AME the principal result of man\'s fall."',
  },
  {
    page: 158,
    wrong: '1. become?',
    right: '1. When man had been created from the dust, what did he become?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "W|HEN man had been created from the dust, what did he become?"',
  },
  {
    page: 163,
    wrong: '1. Can what subject does Paul treat in 2 Cor. 5:1-8?',
    right: '1. Upon what subject does Paul treat in 2 Cor. 5:1-8?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "U|PON what subject does Paul treat in 2 Cor. 5 : 1-8?"',
  },
  {
    page: 181,
    wrong: '1. Is God prepared a dwelling-place for his people?',
    right: '1. Has God prepared a dwelling-place for his people?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "H|AS God prepared a dwelling-place for his people?"',
  },
  {
    page: 190,
    wrong: '1. Isa must all men appear?',
    right: '1. Where must all men appear?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "W|HERE must all men appear?"',
  },
  {
    page: 193,
    wrong: '1. By. Gbrist?',
    right: '1. Did our Saviour abolish anything on the cross?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "D|ID our Saviour abolish any- thing on the cross?"',
  },
  {
    page: 226,
    wrong: '1. Isa SNS',
    right: '1. What symbol is introduced in Rev. 12:3?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "W|HAT symbol is introduced in Rev. 12 : 3?"',
  },
  {
    page: 334,
    wrong: '1. Is God made known his will concerning the condition of his people?',
    right: '1. Has God made known his will concerning the condition of his people?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "H|AS God made known his will concerning the condition of his people?"',
  },
  {
    page: 445,
    wrong: '1. Is anything been left as a legacy to the righteous?',
    right: '1. Has anything been left as a legacy to the righteous?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "H|AS anything been left as a legacy to the righteous?"',
  },
  {
    page: 468,
    wrong: '1. Ddressing the Father, what attribute did Christ ascribe to him?',
    right: '1. Addressing the Father, what attribute did Christ ascribe to him?',
    whole: 'question',
    saw: 'the reading\'s first question under a drawn initial: "A|DDRESSING the Father, what attribute did Christ ascribe to him?"',
  },
  {
    page: 193,
    wrong: '\\ID our Saviour abolish anything on the cross? ',
    right: '',
    saw: 'the first question, "Did our Saviour abolish anything on the cross?", which OCR read into the answer under it',
  },
  {
    page: 226,
    wrong:
      '“WE DOETH GREAT WON has plundered our seas, ravaged our cnasts, burnotour towas, and destrayed the livesofaur people. He, is at this time transporting large armies of foreign mercenaries to complete the work of death, desolation, and tyranny already begun with ci scarcely has excite] from time as we hol be,totally tbe prote|',
    right: '',
    saw: 'the headpiece: "HE DOETH GREAT WONDERS." over a panel quoting the Declaration of Independence, not the reading\'s text',
  },
  {
    page: 226,
    wrong: 'HAT symbol is introduced in Rev. 12:3?',
    right: '',
    saw: 'the first question read a second time; it stands as question 1',
  },
  {
    page: 580,
    wrong: '1. The that overcometh shall inherit all things',
    right:
      '“He that overcometh shall inherit all things; and I will be his God, and he shall be my son.” Rev. 21:7.',
    whole: 'answer',
    before: {
      kind: 'question',
      text: '1. What general promise is given to the overcomer?',
    },
    saw: '"WHAT general promise is given to the overcomer?" under a drawn initial, then the answer "He that overcometh ... my son." Rev. 21:7.',
  },
];

/** A line of a page's OCR a look corrected before the transcription reads
 *  it: on `page`, the line starting with `wrong` becomes the lines of
 *  `right` (none when `right` is empty). For question numbers OCR lost. */
export interface LineFix {
  readonly page: number;
  readonly wrong: string;
  readonly right: string;
  readonly saw: string;
}

/** The lines the page images correct. */
export const LINE_FIXES: readonly LineFix[] = [
  {
    page: 550,
    wrong: '‘ = ward, or with kind',
    right: 'ward, or with kind and generous liberality.” — Webster.',
    saw: '"without re- / ward, or with kind and generous liberality.” — Webster." beside the drawn initial (crops/p550-answer1.png)',
  },
  {
    page: 126,
    wrong: '“Blotting out the handwriting',
    right: '',
    saw: "the answer's first line, set beside the drop capital, which tesseract put last on the page, after the folio",
  },
  {
    page: 126,
    wrong: 'es was contrary to us',
    right:
      '“Blotting out the handwriting of ordinances that was against us, which\nwas contrary to us, and took it out of the way, nailing it to his cross. . . . Let no man therefore judge you in meat, or in drink, or in respect of a holy-',
    saw: '"“Blotting out the handwriting of ordinances that was against us, which / was contrary to us, and took it out of the way, nailing it to his cross. . . . / Let no man therefore judge you in meat, or in drink, or in respect of a holy-", one quotation',
  },
  {
    page: 126,
    wrong: 'Let no man therefore judge',
    right: '',
    saw: "the quotation's third line, set on the line before",
  },
  {
    page: 242,
    wrong: 'IS:t.',
    right: '15:1.',
    saw: '"Rev. / 15 : 1." broken over the line',
  },
  {
    page: 257,
    wrong: 'su: How does Paul speak',
    right: '11. How does Paul speak of Christ’s relation to the Father ?',
    saw: '"11. How does Paul speak of Christ\'s relation to the Father?"',
  },
  {
    page: 284,
    wrong: '<6. What does he say',
    right: '16. What does he say in another place of those who persist in willful',
    saw: '"16. What does he say in another place of those who persist in willful"',
  },
  {
    page: 292,
    wrong: '3: Who clainis',
    right: '3. Who claims the gold and silver of earth ?',
    saw: '"3. Who claims the gold and silver of earth?"',
  },
  {
    page: 420,
    wrong: '4 What is represented by a',
    right: '7. What is represented by a third part of the earth in Rev. 8:7,',
    saw: '"7. What is represented by a third part of the earth in Rev. 8:7, 8, 9, 12?"',
  },
  {
    page: 536,
    wrong: '‘* Judge not, that ye be not judged',
    right:
      '2. What general rule of recompense is given in the Scriptures ?\n‘* Judge not, that ye be not judged, for with what judgment ye judge, ye shalt',
    saw: '"2. What general rule of recompense is given in the Scriptures?" (tesseract lost the line; A-vision reads it)',
  },
  {
    page: 547,
    wrong: '54. What end is referred to?',
    right: '14. What end is referred to?',
    saw: '"14. What end is referred to?"',
  },
  {
    page: 25,
    wrong: '5. In symbolic language, what is represented by winds? Jer. 25 : 31—',
    right: '5. In symbolic language, what is represented by winds? Jer. 25:31-33; 49:36, 37.',
    saw: '"5. In symbolic language, what is represented by winds? Jer. 25:31– / 33; 49:36, 37."',
  },
  {
    page: 25,
    wrong: '333 49 + 36, 37-',
    right: '',
    saw: 'the second line of the citation, joined to the first',
  },
];

/** A citation the book prints that names no KJV verse, so the reader leaves
 *  it as text, and what the page shows it to be. */
export interface UnreadLook {
  readonly page: number;
  readonly printed: string;
  readonly saw: string;
}

/** The citations left as text, each a misprint the page image shows. */
export const UNREAD_LOOKS: readonly UnreadLook[] = [
  {
    page: 513,
    printed: '2 Peter 4:7',
    saw: 'the plate prints "2 Peter 4:7" after "But the end of all things is at hand: be ye therefore sober, and watch unto prayer", the words of 1 Peter 4:7; 2 Peter has three chapters, so the citation is the book\'s misprint, kept as printed',
  },
];

/** A page whose print OCR cannot lay out (a chart, a diagram), read again
 *  from its image: its paragraphs replace every paragraph the transcription
 *  made on that page. */
export interface PageRead {
  readonly page: number;
  readonly saw: string;
  /** Where the page's print begins inside the paragraph before it, for a
   *  page OCR ran into that paragraph (a chart turned on its side): that
   *  paragraph ends there and the page's paragraphs follow it. */
  readonly from?: string;
  readonly paragraphs: readonly {
    readonly kind: LocalParagraph['kind'];
    readonly text: string;
    /** The page it stands on, when not `page` (the line before the cut). */
    readonly page?: number;
  }[];
}

/** The pages read again from their images. */
export const PAGE_READS: readonly PageRead[] = [
  {
    page: 62,
    saw: 'the chart "The Law of God", two columns: as given by Jehovah, as changed by man',
    paragraphs: [
      {
        kind: 'table',
        text: 'The Law of God\nAs given by Jehovah: “I will not alter the thing that is gone out of my lips.”\nAs changed by man: “He shall think himself able to change times and laws.” Daniel 7:25, Douay Bible.\nI. Thou shalt have no other gods before me. | I. I am the Lord thy God: thou shalt not have strange gods before me.\nII. Thou shalt not make unto thee any graven image, or any likeness of any thing that is in heaven above, or that is in the earth beneath, or that is in the water under the earth; thou shalt not bow down thyself to them, nor serve them; for I the Lord thy God am a jealous God, visiting the iniquity of the fathers upon the children unto the third and fourth generation of them that hate me, and showing mercy unto thousands of them that love me, and keep my commandments. | (left out)\nIII. Thou shalt not take the name of the Lord thy God in vain; for the Lord will not hold him guiltless that taketh his name in vain. | II. Thou shalt not take the name of the Lord thy God in vain.\nIV. Remember the Sabbath day to keep it holy. Six days shalt thou labor, and do all thy work; but the seventh day is the Sabbath of the Lord thy God: in it thou shalt not do any work, thou, nor thy son, nor thy daughter, thy man-servant, nor thy maid-servant, nor thy cattle, nor thy stranger that is within thy gates; for in six days the Lord made heaven and earth, the sea, and all that in them is, and rested the seventh day; wherefore the Lord blessed the Sabbath day, and hallowed it. | III. Remember that thou keep holy the Sabbath day.\nV. Honor thy father and thy mother, that thy days may be long upon the land which the Lord thy God giveth thee. | IV. Honor thy father and thy mother.\nVI. Thou shalt not kill. | V. Thou shalt not kill.\nVII. Thou shalt not commit adultery. | VI. Thou shalt not commit adultery.\nVIII. Thou shalt not steal. | VII. Thou shalt not steal.\nIX. Thou shalt not bear false witness against thy neighbor. | VIII. Thou shalt not bear false witness against thy neighbor.\nX. Thou shalt not covet thy neighbor’s house, thou shalt not covet thy neighbor’s wife, nor his man-servant, nor his maid-servant, nor his ox, nor his ass, nor any thing that is thy neighbor’s. | IX. Thou shalt not covet thy neighbor’s wife. X. Thou shalt not covet thy neighbor’s goods.\n[See Ex. 20:3-17.] | [See Butler’s Catechism, p. 28, edition of 1877, published by Hoffman Bros., Milwaukee, Wis.]',
      },
    ],
  },
  {
    page: 94,
    saw: 'the "Diagram of the 2300 Days" and the paragraph under it',
    paragraphs: [
      {
        kind: 'table',
        text: 'Diagram of the 2300 Days.\n“Unto 2,300 days; then shall the sanctuary be cleansed.”: 2300 years, B. C. 457 to A. D. 1844.\n“70 weeks are determined upon thy people.”: 490 years, B. C. 457 to A. D. 34.\n7 weeks: 49 years, B. C. 457 to B. C. 408.\n3 score and 2 (62) weeks: 434 years, B. C. 408 to A. D. 27.\n1 week: 7 years, A. D. 27 to A. D. 34; 3½ and 3½, the cross at A. D. 31.\n1810 years: A. D. 34 to A. D. 1844.',
      },
      {
        kind: 'paragraph',
        text: 'The parallel lines show the full time of 2300 years. Commencing at B. C. 457, when the decree was given to restore and build Jerusalem, seven prophetic weeks, or forty-nine years, are measured off to show the time occupied in building the wall of the city. This time, however, is a part of the sixty-nine weeks that were to reach to the Messiah. Christ was anointed, as shown in the Reading, in A. D. 27. In the middle of the seventieth week (seven years) following, Messiah was crucified, when the sacrifices and oblations of the earthly sanctuary were to cease. Three and a half years later the Jews were rejected, and the remaining 1810 years are devoted to the Gentiles. These, as we have seen, ended in 1844.',
      },
    ],
  },
  {
    page: 176,
    saw: 'the "Diagram of the Kingdoms of Grace and Glory" and the paragraph under it',
    paragraphs: [
      {
        kind: 'table',
        text: 'Diagram of the Kingdoms of Grace and Glory.\nMarks: Adam. Abraham. Moses. Samuel. David. Babylonish Captivity. Medo-Persia. Grecia. Rome. Christ’s Death. Jerusalem Destroyed. Second Advent. New Jerusalem Descends.\nAdam to the Second Advent: Earthly kingdoms where sin reigns, and God’s law is disregarded.\nSecond Advent to New Jerusalem: 1,000 years. Earth desolate. Judgment of wicked.\nAfter: New Earth.\nAdam to the Second Advent: Kingdom of Grace, God’s arrangement to save men from sin and fit them for heaven.\nAdam to the bondage: Melchisedec Priesthood. Bondage.\nThe bondage to Christ’s death: Levitical Priesthood.\nChrist’s death to the Second Advent: Melchisedec Priesthood.',
      },
      {
        kind: 'paragraph',
        text: 'The two upper horizontal lines are designed to show the original kingdom given to Adam (Gen. 1:26), but which he, through disobedience, lost. Satan brought sin into that kingdom, and thus transformed it into a realm of wickedness. Another line, parallel to the others, represents the condition into which God permits men to come to show their allegiance to him, and may be denominated the kingdom of grace. This co-exists with the kingdoms of the world, and at any time those of any nation who so desire, may become subjects of this kingdom by keeping God’s commandments, and applying for pardon of their sins through the world’s Redeemer—the Lord Jesus Christ. Prior to the children of Israel’s going into Egyptian bondage, there was a priesthood known as the Melchisedec priesthood. After Israel went into bondage, we hear no more of the Melchisedec priesthood; but upon their release from slavery, the Levitical priesthood was instituted as a temporary measure until Christ should come and die for the sins of the world, and become our High Priest after the order of Melchisedec. Ps. 110:1, 4; Heb. 6:20. When Christ lays off his priesthood, and comes again, the kingdom of grace ceases, and he becomes King of kings. The earth lies desolate 1,000 years; then it is cleansed, and becomes the eternal abode of the saints,—the kingdom prepared for them from the foundation of the world. Matt. 25:34.',
      },
    ],
  },
  {
    page: 218,
    saw: 'the "Diagram of the Millennium" and the paragraph under it',
    paragraphs: [
      {
        kind: 'table',
        text: 'Diagram of the Millennium.\nAt its opening: The second coming of Christ. The righteous raised. The binding of Satan.\nAt its close: The holy city descends. The wicked raised. Satan loosed and destroyed.\nChristian Age: Last Days.\nThe Millennium, 1,000 years between the two resurrections: The Earth Desolated.\nEternity: New Earth State.',
      },
      {
        kind: 'paragraph',
        text: 'The diagram shows, at the left, the closing part of the Christian age. The perpendicular line through the parallel lines, marks the end of the Christian age, when the coming of Christ occurs, the righteous dead are raised, and the binding of Satan and the opening of the millennium take place. The millennium reaches from that point to the time when the wicked dead are raised. During this 1,000 years the earth lies desolate, the wicked having fallen dead at the second coming of Christ, and the righteous being at the same time taken to heaven to spend the millennium with the Saviour, where they sit in judgment on the wicked, preparatory to their being raised for the reception of their punishment. When these are raised, that unlooses Satan (releases him from his state of inactivity), and he, with the host of the wicked, encompasses the camp of the saints to destroy it, and then fire comes down from God out of heaven and devours them. The earth is cleansed by the same fire, and then becomes the eternal abode of the saints, as shown at the right of the diagram.',
      },
    ],
  },
  {
    page: 428,
    saw: 'the "Diagram of Eight Prominent Lines of Prophecy"',
    paragraphs: [
      {
        kind: 'table',
        text: 'Diagram of Eight Prominent Lines of Prophecy.\nKingdoms\tBabylon. Dan. 2:38.\tB. C. 606.\tMedo-Persia. Dan. 2:39.\t538.\tGrecia. Dan. 8:21.\t331.\tRome. Dan. 2:40. Luke 2:1.\t161.\tA. D. 31.\tTen Kingdoms of Western Europe. Dan. 2:41-43; 7:24.\t351 and 483.\tThe End: Christ comes. Earthly kingdoms cease. Dan. 2:44; 7:27.\n1260 Years Papal Supremacy\tDan. 7:25; Rev. 13:5.\t538 to 1798.\tBody of Beast destroyed. Dan. 7:11.\nUnited States\tRev. 13:11-17.\t1776.\n7 Trumpets. Rev. 8 and 9.\tFirst four trumpets, 225 years, 395 to 620.\tFifth trumpet, 1st Woe, 679 years, to July 27, 1299, and 150 years, to July 27, 1449.\tSixth trumpet, 2d Woe, 391 years and 15 days, to Aug. 11, 1840; 4 years, to 1844.\tSeventh trumpet, 3d Woe.\nThree Messages. Rev. 14:6-12.\n7 Seals. Rev. 6.\t1 White, from 31\t2 Red, 100\t3 Black, 323\t4 Pale, 538\t5 Reformation, 1517\t6, 1755, 1780, 1833\t7th Seal. Rev. 8:1, 2.\n7 Churches. Rev. 2 and 3.\t1 Ephesus, to 100\t2 Smyrna, to 323\t3 Pergamos, to 538\t4 Thyatira, to 1798\t5 Sardis, to 1833\t6 Philadelphia, to 1844\t7 Laodicea.\nThe 2300 Years and its Divisions. Dan. 8:14.\tFrom B. C. 457, 483 years, 69 weeks. Dan. 9:24-27.\tTo A. D. 27; 7 yrs, 1 wk, A. D. 27 to A. D. 34, the cross at A. D. 31.\t1810 years, to 1844.\tInvestigative Judgment. Cleansing of Sanctuary.\nThe End\tRighteous dead raised. 1 Thess. 4:16.\tRighteous living translated.\tSatan bound. Rev. 20:2.\t1000 years. Earth desolate. Saints in heaven judge the wicked dead. Rev. 20:4.\tNew Jerusalem descends. Satan loosed, wicked raised and destroyed. New Earth. Eternity.',
      },
    ],
  },
  {
    page: 406,
    saw: 'the plate "The Seven Seals. Revelation 6." (crops/p406-chart.jpg): a scroll of seven cells, each seal\'s years beside it',
    paragraphs: [
      {
        kind: 'table',
        text: 'The Seven Seals. Revelation 6.\nFirst Seal\tA. D. 31 to 100.\t69 years.\tThe white horse symbolizes the purity of the faith in the first century. The rider with a crown, going forth to conquer, is emblematical of the zeal and success of the earliest ministers of Christ.\nSecond Seal\t100 to 323.\t223 years.\tThe red horse indicates that the original purity of faith had become corrupted. The mystery of iniquity had begun to work (2 Thess. 2:7); errors arose; worldliness came in; the church sought the alliance of the state; and trouble and commotion were the result. The time of this seal extended to the conversion of Constantine.\nThird Seal\t323 to 538.\t215 years.\tThe corruption of this period is denoted by the black horse. Between 323 and 538 the darkest errors sprang up in the church, and the greatest worldliness prevailed. The celibacy of priests, the worship of images and relics, and a long train of superstitions, were substituted for true religion and genuine piety.\nFourth Seal\t538 to 1517.\t979 years.\tA pale horse, or one of a sickly, yellowish hue, well symbolizes the state of the professed church from 538 to the opening of the Reformation. Death sat on the horse, and power was given to him to kill, etc. This was just what the papacy did during those long years of her supremacy, as the blood of more than 50,000,000 martyrs testifies.\nFifth Seal\t1517 to 1755.\t238 years.\tThis covers the time of the Reformation. The souls slain under the preceding seal here cry for vengeance on their persecutors. White robes were given them, that is, righteousness (Rev. 19:8) was ascribed to them, and they were bidden to rest a little longer.\nSixth Seal\t1755 to the end.\tIndefinite.\tUnder this occurred the great earthquake of 1755, followed by the dark day and night of May 19, 1780. Then came the meteoric shower of Nov. 13, 1833, — the last sign given in this line of prophecy before the heavens depart “as a scroll when it is rolled together.”\nSeventh Seal\tThe End.\tThis brings the Lord’s coming and eternity.',
      },
    ],
  },
  {
    page: 412,
    from: 'W.L. TURNER,',
    saw: 'the plate "Diagram of the Seven Churches." (crops/p412-chart.jpg), turned on its side, and its note; the hymn\'s author, "H. L. TURNER.", closes p.411 (crops/p411-turner2.png)',
    paragraphs: [
      { kind: 'paragraph', page: 411, text: 'H. L. TURNER.' },
      {
        kind: 'table',
        text: 'Diagram of the Seven Churches.\nEphesus.\tA. D. 27 to 100.\t73 years.\tDesirable.\tPure.\nSmyrna.\t100 to 323.\t223 years.\tMyrrh, or sweet-smelling savor.\tPersecuted.\nPergamos.\t323 to 538.\t215 years.\tHight, or elevation.\tPopular.\nThyatira.\t538 to 1798.\t1260 years.\tSavor of labor, or sacrifice of contrition.\tWorldly Policy.\nSardis.\t1798 to 1833.\t35 years.\tSong of joy, or that which remains.\tLack of Zeal.\nPhiladelphia.\t1833 to 1844.\t11 years.\tBrotherly love.\tLove.\nLaodicea.\t1844 to the end.\tTo the End.\tA just people, or judging the people.\tLukewarm.',
      },
      {
        kind: 'paragraph',
        text: 'The messages to the seven churches are prophetical, and cover the entire Christian age. The diagram is designed to show the probable time covered by each. Beginning with A. D. 27, the time of the Saviour’s baptism and the opening of his earthly ministry, the first church, “Ephesus,” meaning desirable, began its history. This covered the lives of the early apostles, and gave way to the next state of the church about the beginning of the second century. This church was called “Smyrna,” meaning myrrh, or sweet-smelling savor, because of the pagan persecutions that beset them. About the year 323 the church was elevated, or lifted above its persecutions, and became popular by the conversion of the emperor Constantine to Christianity. In 538, another change took place, when the bishop of Rome was made head over the churches, and constituted the corrector of heretics. For 1260 years that power bore sway over God’s people, condemning whom it would, and during this time millions were put to death for their adherence to the Bible. The Thyatira church was censured for its worldly policy in suffering some of the Romish teachers to officiate among them. Passing the time when the power of Rome over the church of God was broken, in 1798, the church then entered its time of rejoicing, and received a name signifying song of joy. After the sign of the falling stars appeared (1833), which was to mark the time of the Lord’s coming near, the church passed into that expectant period; and while waiting for the Lord they distributed their goods to the needy, in a brotherly way, as did the apostles of old. Coming to 1844, when the great High Priest in heaven passed into the most holy place for the cleansing of the sanctuary, the investigative judgment opened, and this state of the church is to continue till the Lord comes to gather the faithful of all ages.',
      },
    ],
  },
  {
    page: 579,
    saw: 'the end of "False Shepherds" (question 14) and the poem under it, "Ask for the Guide Book"',
    paragraphs: [
      {
        kind: 'question',
        text: '14. What is to be the future of those who “add unto” or “take away from” the words of prophecy?',
      },
      {
        kind: 'answer',
        text: '“For I testify unto every man that heareth the words of the prophecy of this book, If any man shall add unto these things, God shall add unto him the plagues that are written in this book: and if any man shall take away from the words of the book of this prophecy, God shall take away his part out of the book of life, and out of the holy city, and from the things which are written in this book.” Rev. 22:18, 19. “Howl, ye shepherds, and cry: and wallow yourselves in the ashes, ye principal of the flock; for the days of your slaughter and of your dispersion are accomplished; and ye shall fall like a pleasant vessel, and the shepherds shall have no way to flee, nor the principal of the flock to escape. A voice of the cry of the shepherds, and a howling of the principal of the flock, shall be heard; for the Lord hath spoiled their pasture, and the peaceable habitations are cut down because of the fierce anger of the Lord.” Jer. 25:34-37.',
      },
      {
        kind: 'paragraph',
        text: 'Ask for the Guide Book, the Bible from heaven; For our salvation its pages were given; If of a truth you are seeking the way, Ask for the Guide Book, believe, and obey.',
      },
      {
        kind: 'paragraph',
        text: 'Heed not the voices that bid you remain, Heed not the false guides who seek only gain; Ask for the Guide Book,—its teachings are true,— Heeding it daily will carry you through.',
      },
      {
        kind: 'paragraph',
        text: 'Thousands are traveling in death’s downward way; Few walk the path that is narrow to-day: One ends in darkness, and one ends in light,— One is the wrong way, and one is the right.',
      },
      {
        kind: 'paragraph',
        text: 'Though you may teach that the Saviour has died, Claim to be just and appear sanctified,— Still, if the law of the Lord you deny, “Vain your profession,” the Lord will reply.',
      },
    ],
  },
];

/** Every signature the pages print under a hymn, letter for letter as its
 *  crop shows it (crops/p<page>-author.png), a stop or comma ending it or
 *  none: the check names a hymn's signature the book prints otherwise. */
export const HYMN_SIGNATURES: readonly string[] = [
  'ANNA BARBAULD.',
  'ANNE STEELE.',
  'ANNIE R. SMITH.',
  'AUGUSTUS M. TOPLADY.',
  'BENJAMIN BEDDOME.',
  'BERNARD BARTON.',
  'CHARLES WESLEY',
  'CHARLES WESLEY.',
  'EDWARD PERRONET.',
  'H. L. HASTINGS.',
  'H. L. TURNER.',
  'HARRIET AUBER',
  'HORATIUS BONAR.',
  'ISAAC WATTS.',
  'JAMES G. DECK.',
  'JAMES MONTGOMERY.',
  'JANE TAYLOR.',
  'JOHN NEWTON.',
  'JOHN WREFORD.',
  'LYDIA H SIGOURNEY.',
  'MRS. HORATIUS BONAR',
  'MRS. PHŒBE PALMER.',
  'P. P. BLISS',
  'PHILIP DODDRIDGE,',
  'PHILIP DODDRIDGE.',
  'R. F. COTTRELL.',
  'REGINALD HEBER.',
  'SAMUEL MEDLEY',
  'SIDNEY DYER.',
  'W. H. BELLAMY.',
  'WILLIAM B. COLLYER.',
  'WILLIAM B. TAPPAN.',
  'WILLIAM CULLEN BRYANT.',
  'WM. COWPER.',
  'WM. H. BATHURST.',
];

/** Page turns the page prints otherwise than the indent rule reads them
 *  (check.ts pageTurnsOf), each seen on the page's crop. */
export const TURN_KEYS: readonly TurnKey[] = [];

/** Lines inside a paragraph the indent rule reads as set off where the
 *  page sets them as the paragraph's own, each seen on its crop: the TSV
 *  lost a line's ellipsis or misplaced its first word, or a drop capital's
 *  tail. */
export const INDENT_KEYS: readonly IndentKey[] = [
  {
    page: 45,
    opening: 'and he shall judge among',
    saw: "crops9/x45.2.png: “. . and he shall judge”, the ellipsis's dots the TSV lost, at the continuation",
  },
  {
    page: 57,
    opening: '‘any work.',
    saw: 'crops9/x57.6.png: “any work.”, a mark in the margin read glued to the word',
  },
  {
    page: 203,
    opening: '"and the people shall',
    saw: 'crops9/x203.16.png: “and the people”, a mark in the margin read glued to the word',
  },
  {
    page: 362,
    opening: 'able to graft them',
    saw: "crops9/x362.6.png: the answer's continuation; the TSV boxes its first word right",
  },
  {
    page: 529,
    opening: 'heaven given among men',
    saw: "crops9/x529.4.png: the answer's continuation beside the drop capital's tail",
  },
];

/** Paragraph openings the structure check names where the book is wrong by
 *  a misread first letter, left to the words pass (br1889-words), each seen
 *  on the page's crop. */
export const STRUCTURE_KEYS: readonly StructureKey[] = [
  { page: 138, opening: '“tell you, Nay', saw: 'crops7/p138.png: “I tell you, Nay' },
  { page: 147, opening: '‘“ [will ransom', saw: 'crops7/p147.png: “I will ransom them' },
  { page: 153, opening: '“or. it became', saw: 'crops7/p153.png: “For it became him' },
  { page: 192, opening: '“for this zs', saw: 'crops7/p192.png: “For this is, italic F' },
  { page: 330, opening: '‘“} will therefore', saw: 'crops7/p330.png: “I will therefore' },
  { page: 397, opening: '‘“] was in the', saw: 'crops7/p397.png: “I was in the Spirit' },
  {
    page: 394,
    opening: 'a The seat',
    saw: 'crops7/q394.10.png: The seat of government, a speck above its e',
  },
  { page: 451, opening: '“immediately after', saw: 'crops7/p451.png: “Immediately after' },
  {
    page: 493,
    opening: '‘“ Him that',
    saw: 'crops9/x493.4.png: “Him that hath, the page’s “ read ‘“ (br1889-words)',
  },
];
