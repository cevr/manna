import { Effect, FileSystem, Schema } from 'effect';

import { Hymn, sung } from './hymn.js';
import * as Midi from './midi.js';
import * as Score from './score.js';
import * as Sung from './sung.js';

/**
 * Lines of the compiled hymnal held to the printed page: for each, the tick
 * (`PER_BEAT` units, as `Timing` keeps them) each listed word starts on as
 * the page lays it under its note, and, where the page splits a word over
 * notes the compile can miss, the tick of one of its later syllables. A
 * word is matched by its printed text in the line, in order; `page` names
 * the image the line was read from (a photo in `data/photos`, a hymnary.org
 * scan page, or an SDAHImages engraving at the pinned commit).
 */
export interface Underlay {
  readonly hymn: number;
  /** Stanza n (from 1) or the refrain, and the line in it (from 1). */
  readonly part: number | 'refrain';
  readonly line: number;
  readonly page: string;
  /** Each listed word's first syllable's tick, in line order. */
  readonly words: ReadonlyArray<readonly [string, number]>;
  /** A word's later syllable (its place from 0 in the word) and the tick it starts on. */
  readonly pieces?: ReadonlyArray<readonly [string, number, number]>;
}

const SCAN = 'https://hymnary.org/page/fetch/SDAH1985/';
const ENGRAVING =
  'https://raw.githubusercontent.com/adventHymnals/SDAHImages/24de4e75ce84a4f253c76caf23635b5fd438ff81/docs/seventh-day-adventist-hymnal/SDAHimages/';
const photo = (n: number) => `data/photos/sdah-1985/${String(n).padStart(3, '0')}.jpg`;

/** Lines the compile lays a word off the page at main d729ab56d: hc-align's law. */
export const LAW: ReadonlyArray<Underlay> = [
  {
    hymn: 125,
    part: 1,
    line: 1,
    page: photo(125),
    words: [
      ['Joy', 1344],
      ['to', 1440],
      ['the', 1512],
      ['world,', 1536],
      ['the', 1680],
      ['Lord', 1728],
      ['is', 1824],
      ['come!', 1920],
    ],
  },
  {
    hymn: 125,
    part: 1,
    line: 2,
    page: photo(125),
    words: [
      ['Let', 2064],
      ['earth', 2112],
      ['receive', 2256],
      ['her', 2448],
      ['King;', 2496],
    ],
  },
  {
    hymn: 125,
    part: 1,
    line: 3,
    page: photo(125),
    words: [
      ['Let', 2640],
      ['every', 2688],
      ['heart', 2880],
      ['prepare', 3024],
      ['Him', 3168],
      ['room,', 3264],
    ],
  },
  {
    hymn: 142,
    part: 1,
    line: 1,
    page: `${ENGRAVING}142.png`,
    words: [
      ['Angels', 1536],
      ['we', 1728],
      ['have', 1824],
      ['heard', 1920],
      ['on', 2064],
      ['high,', 2112],
    ],
  },
  {
    hymn: 142,
    part: 1,
    line: 2,
    page: `${ENGRAVING}142.png`,
    words: [
      ['Singing', 2304],
      ['sweetly', 2496],
      ['through', 2688],
      ['the', 2832],
      ['night,', 2881],
    ],
  },
  {
    hymn: 142,
    part: 1,
    line: 3,
    page: `${ENGRAVING}142.png`,
    words: [
      ['And', 3072],
      ['the', 3168],
      ['mountains', 3264],
      ['in', 3456],
      ['reply', 3600],
    ],
  },
  {
    hymn: 142,
    part: 1,
    line: 4,
    page: `${ENGRAVING}142.png`,
    words: [
      ['Echoing', 3840],
      ['their', 4128],
      ['brave', 4224],
      ['delight.', 4368],
    ],
  },
  {
    hymn: 158,
    part: 1,
    line: 3,
    page: `${SCAN}154/high/1`,
    words: [
      ['O!', 4608],
      ['Sometimes', 5376],
      ['it', 5664],
      ['causes', 5760],
      ['me', 5952],
      ['to', 6048],
      ['tremble,', 6144],
      ['tremble,', 6528],
      ['tremble.', 6912],
    ],
  },
  {
    hymn: 158,
    part: 1,
    line: 4,
    page: `${SCAN}154/high/1`,
    words: [
      ['Were', 7488],
      ['you', 7584],
      ['there', 7680],
      ['when', 7872],
      ['they', 7968],
      ['crucified', 8064],
      ['my', 8400],
      ['Lord?', 8448],
    ],
  },
  {
    hymn: 171,
    part: 1,
    line: 2,
    page: `${SCAN}167/high/1`,
    words: [
      ['Risen,', 4224],
      ['conquering', 4416],
      ['Son;', 4608],
    ],
    pieces: [['Risen,', 1, 4320]],
  },
  {
    hymn: 171,
    part: 1,
    line: 3,
    page: `${SCAN}167/high/1`,
    words: [
      ['Endless', 4992],
      ['is', 5184],
      ['the', 5280],
      ['victory', 5376],
    ],
    pieces: [['Endless', 1, 5088]],
  },
  {
    hymn: 171,
    part: 1,
    line: 4,
    page: `${SCAN}167/high/1`,
    words: [
      ['Thou', 5760],
      ["o'er", 5856],
      ['death', 5952],
      ['hast', 6096],
      ['won.', 6145],
    ],
  },
  {
    hymn: 171,
    part: 1,
    line: 5,
    page: `${SCAN}167/high/1`,
    words: [
      ['Angels', 6528],
      ['in', 6720],
      ['bright', 6816],
      ['raiment', 6912],
    ],
    pieces: [
      ['Angels', 1, 6624],
      ['raiment', 1, 7104],
    ],
  },
  {
    hymn: 177,
    part: 1,
    line: 4,
    page: `${SCAN}172/high/1`,
    words: [
      ['With', 6240],
      ['joy', 6336],
      ['shall', 6528],
      ['I', 6624],
      ['lift', 6816],
      ['up', 6912],
      ['my', 7104],
      ['head.', 7200],
    ],
  },
  {
    hymn: 182,
    part: 1,
    line: 2,
    page: `${ENGRAVING}182.png`,
    words: [
      ['His', 4512],
      ['cross', 4608],
      ['stands', 4800],
      ['empty', 4992],
      ['to', 5376],
      ['the', 5568],
      ['sky.', 5760],
    ],
    pieces: [['empty', 1, 5184]],
  },
  {
    hymn: 182,
    part: 1,
    line: 3,
    page: `${ENGRAVING}182.png`,
    words: [
      ['Let', 6048],
      ['streets', 6144],
      ['and', 6336],
      ['homes', 6528],
      ['with', 6816],
      ['praises', 6912],
      ['ring.', 7296],
    ],
    pieces: [['praises', 1, 7104]],
  },
  {
    hymn: 182,
    part: 1,
    line: 4,
    page: `${ENGRAVING}182.png`,
    words: [
      ['His', 7584],
      ['love', 7680],
      ['in', 7872],
      ['death', 8064],
      ['shall', 8256],
      ['never', 8448],
      ['die.', 8832],
    ],
  },
  {
    hymn: 255,
    part: 1,
    line: 2,
    page: photo(255),
    words: [
      ['Should', 2304],
      ['set', 2352],
      ['His', 2400],
      ['love', 2448],
      ['upon', 2592],
      ['the', 2688],
      ['souls', 2736],
      ['of', 2784],
      ['men,', 2832],
    ],
  },
  {
    hymn: 255,
    part: 1,
    line: 3,
    page: photo(255),
    words: [
      ['Or', 3072],
      ['why', 3120],
      ['as', 3168],
      ['Shepherd', 3216],
      ['He', 3408],
      ['should', 3456],
      ['seek', 3504],
      ['the', 3552],
      ['wanderers,', 3600],
    ],
    pieces: [['wanderers,', 1, 3696]],
  },
  {
    hymn: 255,
    part: 1,
    line: 4,
    page: photo(255),
    words: [
      ['To', 3840],
      ['bring', 3888],
      ['them', 3936],
      ['back,', 3984],
      ['they', 4128],
      ['know', 4176],
      ['not', 4224],
      ['how', 4272],
      ['nor', 4320],
      ['when.', 4368],
    ],
  },
  {
    hymn: 270,
    part: 1,
    line: 1,
    page: `${ENGRAVING}270.png`,
    words: [['descending,', 1536]],
    pieces: [
      ['descending,', 1, 1584],
      ['descending,', 2, 1680],
    ],
  },
  {
    hymn: 270,
    part: 1,
    line: 2,
    page: `${ENGRAVING}270.png`,
    words: [
      ['You', 1728],
      ['are', 1776],
      ['the', 1824],
      ['love', 1872],
      ['that', 1968],
      ['knows', 2016],
      ['no', 2112],
      ['ending.', 2160],
    ],
    pieces: [['ending.', 1, 2256]],
  },
  {
    hymn: 270,
    part: 1,
    line: 3,
    page: `${ENGRAVING}270.png`,
    words: [
      ['All', 2304],
      ['of', 2352],
      ['our', 2400],
      ['shattered', 2448],
      ['dreams', 2592],
      ["You're", 2688],
      ['mending:', 2736],
    ],
    pieces: [['shattered', 1, 2544]],
  },
  {
    hymn: 284,
    part: 1,
    line: 3,
    page: photo(284),
    words: [
      ['And', 5280],
      ['now', 5376],
      ['He', 5568],
      ['is', 5664],
      ['watching', 5760],
      ['in', 6048],
      ['tenderness', 6144],
      ["o'er", 6528],
      ['me,', 6720],
    ],
    pieces: [['tenderness', 1, 6336]],
  },
  {
    hymn: 284,
    part: 1,
    line: 4,
    page: photo(284),
    words: [
      ['But', 6816],
      ['oh', 6912],
      ['that', 7104],
      ['my', 7200],
      ['Savior', 7296],
      ['were', 7584],
      ['your', 7680],
      ['Savior,', 7872],
      ['too.', 8064],
    ],
  },
  {
    hymn: 330,
    part: 1,
    line: 3,
    page: `${SCAN}320/high/1`,
    words: [
      ['Take', 3072],
      ['my', 3168],
      ['hands,', 3264],
      ['and', 3360],
      ['let', 3456],
      ['them', 3552],
      ['move', 3648],
    ],
  },
  {
    hymn: 330,
    part: 1,
    line: 4,
    page: `${SCAN}320/high/1`,
    words: [
      ['At', 3840],
      ['the', 3936],
      ['impulse', 4032],
      ['of', 4224],
      ['Thy', 4320],
      ['love,', 4416],
    ],
  },
  {
    hymn: 330,
    part: 1,
    line: 5,
    page: `${SCAN}320/high/1`,
    words: [
      ['At', 4608],
      ['the', 4704],
      ['impulse', 4800],
      ['of', 4992],
      ['Thy', 5088],
      ['love.', 5184],
    ],
  },
  {
    hymn: 355,
    part: 1,
    line: 2,
    page: photo(355),
    words: [
      ['Where', 4032],
      ['sound', 4128],
      ['the', 4224],
      ['cries', 4320],
      ['of', 4512],
      ['race', 4608],
      ['and', 4800],
      ['clan,', 4896],
    ],
  },
  {
    hymn: 355,
    part: 1,
    line: 3,
    page: photo(355),
    words: [
      ['Above', 5088],
      ['the', 5376],
      ['noise', 5472],
      ['of', 5664],
      ['selfish', 5760],
      ['strife,', 6048],
    ],
  },
  {
    hymn: 355,
    part: 1,
    line: 4,
    page: photo(355),
    words: [
      ['We', 6240],
      ['hear', 6336],
      ['Your', 6528],
      ['voice,', 6624],
      ['O', 6816],
      ['Son', 6912],
      ['of', 7104],
      ['Man.', 7200],
    ],
  },
  {
    hymn: 421,
    part: 1,
    line: 3,
    page: `${SCAN}406/high/1`,
    words: [
      ['Thy', 5280],
      ['name,', 5376],
      ['O', 5568],
      ['Jesus,', 5760],
      ['be', 6144],
      ['forever', 6240],
      ['blest:', 6528],
    ],
    pieces: [['forever', 2, 6432]],
  },
  {
    hymn: 421,
    part: 1,
    line: 4,
    page: `${SCAN}406/high/1`,
    words: [
      ['Alleluia!', 6720],
      ['Alleluia!', 7584],
    ],
    pieces: [['Alleluia!', 1, 7008]],
  },
  {
    hymn: 448,
    part: 1,
    line: 1,
    page: `${ENGRAVING}448.png`,
    words: [
      ['O,', 1632],
      ['when', 1728],
      ['shall', 1800],
      ['I', 1824],
      ['see', 1872],
      ['Jesus', 1920],
      ['and', 2064],
      ['reign', 2112],
      ['with', 2184],
      ['Him', 2208],
      ['above,', 2256],
    ],
    pieces: [['Jesus', 1, 2016]],
  },
  {
    hymn: 448,
    part: 1,
    line: 2,
    page: `${ENGRAVING}448.png`,
    words: [
      ['And', 2400],
      ['shall', 2448],
      ['hear', 2496],
      ['the', 2568],
      ['trumpet', 2592],
      ['sound', 2688],
      ['in', 2784],
      ['that', 2832],
      ['morning?', 2880],
    ],
  },
  {
    hymn: 480,
    part: 1,
    line: 1,
    page: `${SCAN}469/high/1`,
    words: [
      ['Dear', 2592],
      ['Lord', 2688],
      ['and', 2832],
      ['Father', 2880],
      ['of', 3072],
      ['mankind,', 3216],
    ],
    pieces: [['Father', 1, 2976]],
  },
  {
    hymn: 606,
    part: 1,
    line: 1,
    page: photo(606),
    words: [
      ['Once', 3456],
      ['to', 3648],
      ['every', 3840],
      ['man', 4224],
      ['and', 4416],
      ['nation', 4608],
    ],
    pieces: [['nation', 1, 4800]],
  },
  {
    hymn: 620,
    part: 1,
    line: 3,
    page: photo(620),
    words: [
      ['To', 3744],
      ["Canaan's", 3840],
      ['fair', 4032],
      ['and', 4128],
      ['happy', 4224],
      ['land,', 4416],
    ],
  },
  {
    hymn: 620,
    part: 1,
    line: 4,
    page: photo(620),
    words: [
      ['Where', 4512],
      ['my', 4608],
      ['possessions', 4704],
      ['lie.', 4992],
    ],
  },
  {
    hymn: 687,
    part: 1,
    line: 1,
    page: photo(687),
    words: [
      ['holy', 5376],
      ['temple,', 6144],
    ],
    pieces: [['holy', 1, 5760]],
  },
  {
    hymn: 693,
    part: 1,
    line: 2,
    page: `${SCAN}671/high/1`,
    words: [
      ['and', 3360],
      ['bless', 3456],
      ['all', 3648],
      ['souls', 3840],
      ['that', 3936],
      ['wait', 4032],
      ['before', 4128],
      ['Thee.', 4608],
    ],
    pieces: [['before', 1, 4224]],
  },
];

/** Lines the compile lays as the page does at main: any fix must keep them. */
export const HELD: ReadonlyArray<Underlay> = [
  {
    hymn: 11,
    part: 1,
    line: 1,
    page: `${ENGRAVING}011.png`,
    words: [
      ['The', 3360],
      ['God', 3456],
      ['of', 3552],
      ['Abraham', 3648],
      ['praise,', 3840],
    ],
    pieces: [['Abraham', 1, 3744]],
  },
  {
    hymn: 11,
    part: 2,
    line: 1,
    page: `${ENGRAVING}011.png`,
    words: [
      ['The', 9504],
      ['God', 9600],
      ['of', 9696],
      ['Abraham', 9792],
      ['praise,', 9984],
    ],
    pieces: [['Abraham', 1, 9888]],
  },
  {
    hymn: 11,
    part: 2,
    line: 2,
    page: `${ENGRAVING}011.png`,
    words: [
      ['At', 10272],
      ['whose', 10368],
      ['supreme', 10464],
      ['command', 10656],
    ],
  },
  {
    hymn: 11,
    part: 3,
    line: 5,
    page: `${ENGRAVING}011.png`,
    words: [
      ['Hail,', 18720],
      ["Abraham's", 18816],
      ['God', 19008],
      ['and', 19104],
      ['mine!', 19200],
    ],
    pieces: [["Abraham's", 1, 18912]],
  },
  {
    hymn: 158,
    part: 1,
    line: 1,
    page: `${SCAN}154/high/1`,
    words: [
      ['Were', 1728],
      ['you', 1824],
      ['there', 1920],
      ['when', 2112],
      ['they', 2208],
      ['crucified', 2304],
      ['my', 2640],
      ['Lord?', 2688],
    ],
  },
  {
    hymn: 158,
    part: 1,
    line: 2,
    page: `${SCAN}154/high/1`,
    words: [
      ['Were', 3264],
      ['you', 3360],
      ['there', 3456],
      ['when', 3648],
      ['they', 3744],
      ['crucified', 3840],
      ['my', 4176],
      ['Lord?', 4224],
    ],
  },
  {
    hymn: 177,
    part: 1,
    line: 1,
    page: `${SCAN}172/high/1`,
    words: [
      ['Jesus,', 2880],
      ['Your', 3072],
      ['blood', 3168],
      ['and', 3360],
      ['righteousness', 3456],
    ],
  },
  {
    hymn: 177,
    part: 1,
    line: 2,
    page: `${SCAN}172/high/1`,
    words: [
      ['My', 4032],
      ['beauty', 4128],
      ['are,', 4320],
      ['my', 4512],
      ['glorious', 4608],
      ['dress;', 4896],
    ],
  },
  {
    hymn: 177,
    part: 1,
    line: 3,
    page: `${SCAN}172/high/1`,
    words: [
      ['Mid', 5088],
      ['flaming', 5184],
      ['worlds,', 5472],
      ['in', 5664],
      ['these', 5760],
      ['arrayed,', 5952],
    ],
  },
  {
    hymn: 421,
    part: 1,
    line: 1,
    page: `${SCAN}406/high/1`,
    words: [
      ['For', 2400],
      ['all', 2496],
      ['the', 2592],
      ['saints', 2688],
      ['who', 2976],
      ['from', 3072],
      ['their', 3168],
      ['labors', 3264],
      ['rest,', 3456],
    ],
  },
  {
    hymn: 421,
    part: 1,
    line: 2,
    page: `${SCAN}406/high/1`,
    words: [
      ['Who', 3744],
      ['Thee', 3840],
      ['by', 4128],
      ['faith', 4224],
      ['before', 4416],
      ['the', 4704],
      ['world', 4800],
      ['confessed,', 4896],
    ],
  },
  {
    hymn: 421,
    part: 1,
    line: 3,
    page: `${SCAN}406/high/1`,
    words: [
      ['Thy', 5280],
      ['name,', 5376],
      ['O', 5568],
      ['Jesus,', 5760],
      ['be', 6144],
      ['forever', 6240],
    ],
  },
  {
    hymn: 125,
    part: 1,
    line: 1,
    page: photo(125),
    words: [
      ['Joy', 1344],
      ['to', 1440],
      ['the', 1512],
      ['world,', 1536],
      ['the', 1680],
      ['Lord', 1728],
    ],
  },
  {
    hymn: 142,
    part: 1,
    line: 1,
    page: `${ENGRAVING}142.png`,
    words: [
      ['Angels', 1536],
      ['we', 1728],
      ['have', 1824],
      ['heard', 1920],
    ],
  },
  {
    hymn: 171,
    part: 1,
    line: 1,
    page: `${SCAN}167/high/1`,
    words: [
      ['Thine', 3456],
      ['is', 3648],
      ['the', 3792],
      ['glory,', 3840],
    ],
    pieces: [['glory,', 1, 4033]],
  },
  {
    hymn: 182,
    part: 1,
    line: 1,
    page: `${ENGRAVING}182.png`,
    words: [
      ['Christ', 3072],
      ['is', 3264],
      ['alive!', 3408],
      ['Let', 3744],
      ['Christians', 3840],
      ['sing.', 4224],
    ],
  },
  {
    hymn: 255,
    part: 1,
    line: 1,
    page: photo(255),
    words: [
      ['I', 1536],
      ['cannot', 1584],
      ['tell', 1680],
      ['why', 1824],
      ['He', 1872],
      ['whom', 1920],
      ['angels', 1969],
      ['worship', 2064],
    ],
    pieces: [['worship', 1, 2160]],
  },
  {
    hymn: 270,
    part: 1,
    line: 4,
    page: `${ENGRAVING}270.png`,
    words: [
      ['Spirit,', 2880],
      ['now', 2976],
      ['live', 3024],
      ['in', 3120],
      ['me.', 3168],
    ],
  },
  {
    hymn: 330,
    part: 1,
    line: 1,
    page: `${SCAN}320/high/1`,
    words: [
      ['Take', 1536],
      ['my', 1632],
      ['life,', 1728],
      ['and', 1824],
      ['let', 1920],
      ['it', 2016],
      ['be', 2112],
    ],
  },
  {
    hymn: 330,
    part: 1,
    line: 2,
    page: `${SCAN}320/high/1`,
    words: [
      ['Consecrated,', 2304],
      ['Lord,', 2688],
      ['to', 2784],
      ['Thee;', 2880],
    ],
  },
  {
    hymn: 355,
    part: 1,
    line: 1,
    page: photo(355),
    words: [
      ['Where', 2880],
      ['cross', 2976],
      ['the', 3072],
      ['crowded', 3168],
      ['ways', 3456],
      ['of', 3648],
      ['life,', 3744],
    ],
  },
  {
    hymn: 620,
    part: 1,
    line: 1,
    page: photo(620),
    words: [
      ['On', 2208],
      ["Jordan's", 2304],
      ['stormy', 2496],
      ['banks', 2688],
      ['I', 2784],
      ['stand,', 2880],
    ],
  },
  {
    hymn: 620,
    part: 1,
    line: 2,
    page: photo(620),
    words: [
      ['And', 2976],
      ['cast', 3072],
      ['a', 3168],
      ['wishful', 3264],
      ['eye', 3456],
    ],
  },
  {
    hymn: 655,
    part: 1,
    line: 1,
    page: photo(655),
    words: [
      ['Happy', 2592],
      ['the', 2784],
      ['home', 2880],
      ['when', 3072],
      ['God', 3168],
      ['is', 3360],
      ['there,', 3456],
    ],
  },
  {
    hymn: 655,
    part: 1,
    line: 2,
    page: photo(655),
    words: [
      ['And', 3744],
      ['love', 3840],
      ['fills', 3936],
      ['every', 4032],
      ['breast;', 4320],
    ],
    pieces: [['every', 1, 4224]],
  },
  {
    hymn: 655,
    part: 1,
    line: 3,
    page: photo(655),
    words: [
      ['When', 4896],
      ['one', 4992],
      ['their', 5088],
      ['wish,', 5184],
      ['and', 5376],
      ['one', 5472],
      ['their', 5664],
      ['prayer,', 5760],
    ],
  },
  {
    hymn: 655,
    part: 1,
    line: 4,
    page: photo(655),
    words: [
      ['And', 6048],
      ['one', 6144],
      ['their', 6240],
      ['heavenly', 6336],
      ['rest.', 6624],
    ],
    pieces: [['heavenly', 1, 6528]],
  },
  {
    hymn: 693,
    part: 1,
    line: 1,
    page: `${SCAN}671/high/1`,
    words: [
      ['Almighty', 1920],
      ['Father,', 2304],
      ['hear', 2688],
      ['our', 2880],
      ['prayer,', 3072],
    ],
  },
  { hymn: 693, part: 1, line: 3, page: `${SCAN}671/high/1`, words: [['Amen.', 4992]] },
  {
    hymn: 695,
    part: 1,
    line: 1,
    page: `${SCAN}672/high/1`,
    words: [
      ['Praise', 1536],
      ['God', 1728],
      ['from', 1824],
      ['whom', 1920],
      ['all', 2016],
      ['blessings', 2112],
      ['flow;', 2496],
    ],
  },
  {
    hymn: 695,
    part: 1,
    line: 2,
    page: `${SCAN}672/high/1`,
    words: [
      ['Praise', 2688],
      ['Him', 2880],
      ['all', 2976],
      ['creatures', 3072],
      ['here', 3264],
      ['below;', 3456],
    ],
    pieces: [['below;', 1, 3648]],
  },
  {
    hymn: 695,
    part: 1,
    line: 3,
    page: `${SCAN}672/high/1`,
    words: [
      ['Praise', 3840],
      ['Him', 4032],
      ['above,', 4128],
      ['ye', 4320],
      ['heavenly', 4416],
      ['host;', 4800],
    ],
  },
  {
    hymn: 695,
    part: 1,
    line: 4,
    page: `${SCAN}672/high/1`,
    words: [
      ['Praise', 4992],
      ['Father,', 5184],
      ['Son,', 5376],
      ['and', 5472],
      ['Holy', 5568],
      ['Ghost.', 5952],
    ],
  },
  {
    hymn: 76,
    part: 2,
    line: 3,
    page: `${ENGRAVING}076.png`,
    words: [
      ['My', 7584],
      ['heart', 7680],
      ['restores', 7824],
      ['its', 7920],
      ['borrowed', 7968],
      ['ray,', 8064],
    ],
    pieces: [
      ['restores', 1, 7872],
      ['borrowed', 1, 8016],
    ],
  },
  {
    hymn: 128,
    part: 1,
    line: 2,
    page: photo(128),
    words: [
      ['And', 3072],
      ['usher', 3168],
      ['in', 3360],
      ['the', 3456],
      ['morning;', 3552],
    ],
    pieces: [
      ['usher', 1, 3264],
      ['morning;', 1, 3744],
    ],
  },
  {
    hymn: 399,
    part: 3,
    line: 2,
    page: `${ENGRAVING}399.png`,
    words: [
      ['True', 11904],
      ['memory', 12096],
      ['of', 12576],
      ['Thee,', 12672],
    ],
    pieces: [
      ['memory', 1, 12384],
      ['memory', 2, 12480],
    ],
  },
  {
    hymn: 537,
    part: 4,
    line: 2,
    page: `${SCAN}526/high/1`,
    words: [
      ['When,', 21505],
      ['by', 21649],
      ['Thy', 21696],
      ['grace,', 21792],
      ['the', 21840],
      ["victory's", 21888],
      ['won,', 22080],
    ],
    pieces: [["victory's", 1, 21984]],
  },
  {
    hymn: 537,
    part: 4,
    line: 3,
    page: `${SCAN}526/high/1`,
    words: [
      ["E'en", 22176],
      ["death's", 22272],
      ['cold', 22416],
      ['wave', 22464],
      ['I', 22560],
      ['will', 22656],
      ['not', 22752],
      ['flee,', 22848],
    ],
  },
  {
    hymn: 566,
    part: 2,
    line: 3,
    page: `${ENGRAVING}566.png`,
    words: [
      ['For', 6048],
      ['human', 6144],
      ["skill's", 6336],
      ['exploration', 6432],
    ],
    pieces: [
      ['human', 1, 6240],
      ['exploration', 1, 6528],
      ['exploration', 2, 6624],
      ['exploration', 3, 6720],
    ],
  },
  {
    hymn: 134,
    part: 1,
    line: 3,
    page: `${ENGRAVING}134.png`,
    words: [
      ['For', 4800],
      ['Thou', 4896],
      ['hast', 5088],
      ['left', 5184],
      ['Thy', 5376],
      ['heavenly', 5472],
      ['throne', 5760],
    ],
    pieces: [['heavenly', 1, 5664]],
  },
  {
    hymn: 232,
    part: 2,
    line: 6,
    page: photo(232),
    words: [
      ['Stars', 9792],
      ['upon', 9840],
      ['their', 9984],
      ['way,', 10080],
    ],
    pieces: [['upon', 1, 9888]],
  },
  {
    hymn: 232,
    part: 2,
    line: 7,
    page: photo(232),
    words: [
      ['All', 10368],
      ['the', 10464],
      ['heavenly', 10560],
      ['orders', 10656],
    ],
    pieces: [
      ['heavenly', 1, 10608],
      ['orders', 1, 10752],
    ],
  },
  {
    hymn: 551,
    part: 1,
    line: 4,
    page: `${ENGRAVING}551.png`,
    words: [
      ['Hiding', 3552],
      ['rock', 3648],
      ['and', 3792],
      ['treacherous', 3840],
      ['shoal,', 3936],
    ],
    pieces: [
      ['Hiding', 1, 3624],
      ['treacherous', 1, 3888],
    ],
  },
  {
    hymn: 551,
    part: 1,
    line: 5,
    page: `${ENGRAVING}551.png`,
    words: [
      ['Chart', 4128],
      ['and', 4200],
      ['compass', 4224],
      ['come', 4416],
      ['from', 4480],
      ['Thee;', 4512],
    ],
    pieces: [['compass', 1, 4368]],
  },
];

const decode = Schema.decodeEffect(Schema.fromJsonString(Hymn));

/**
 * A listed line as the compiled hymn in `folder` lays it: each listed word
 * with the tick its first syllable starts on (`undefined` when the line has
 * no such word there), and each listed later syllable with its tick.
 */
export const laid = (
  underlay: Underlay,
  folder = new URL('../data/sdah-1985/', import.meta.url).pathname,
) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const hymn = yield* decode(
      yield* fs.readFileString(`${folder}${String(underlay.hymn).padStart(3, '0')}.json`),
    );
    const at = sung(hymn).findIndex(
      (l) => l.verse === underlay.part && l.line === underlay.line - 1,
    );
    const line = sung(hymn)[at];
    const times = hymn.timing?.lines[at]?.syllables ?? [];
    const syllables =
      line !== undefined && line.part._tag === 'Sung' ? (line.part.lines[line.line] ?? []) : [];
    const words = [...new Set(syllables.map((s) => s.word))].map((w) => {
      const ks = syllables.flatMap((s, k) => (s.word === w ? [k] : []));
      return {
        text: ks.map((k) => syllables[k]?.text ?? '').join(''),
        ticks: ks.map((k) => times[k]),
      };
    });
    let from = 0;
    const found = underlay.words.map(([text]) => {
      const k = words.findIndex((w, i) => i >= from && w.text === text);
      if (k >= 0) from = k + 1;
      return [text, k < 0 ? undefined : words[k]?.ticks[0]] as const;
    });
    const pieces = (underlay.pieces ?? []).map(
      ([text, k]) => [text, k, words.find((w) => w.text === text)?.ticks[k]] as const,
    );
    return { words: found, pieces };
  });

/** Hymns whose verse 1, read alone, keeps its opening though its closing phrase repeats it. */
export const OPENINGS: ReadonlyArray<number> = [10, 58, 152, 540];

/** Whether verse 1 of hymn `n`, read alone with its words (stanza 1 and the refrain sung after it), starts on its own first note. */
export const keepsOpening = (n: number) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const name = String(n).padStart(3, '0');
    const hymn = yield* decode(
      yield* fs.readFileString(new URL(`../data/sdah-1985/${name}.json`, import.meta.url).pathname),
    );
    const midi = yield* Midi.parse(
      yield* fs.readFile(new URL(`../data/midi/${name}.mid`, import.meta.url).pathname),
    );
    const score = Score.fromMidi(midi, hymn.verses.midi);
    const span = score.verses.spans[0];
    const verse = score.melody.filter(
      (note) => span !== undefined && note.start >= span.start && note.start < span.end,
    );
    const lines = sung(hymn);
    const order = hymn.refrain?.order;
    const chorus =
      order === 'first-and-last' || order === 'after-last'
        ? []
        : lines.filter((l) => l.verse === 'refrain').slice(0, hymn.refrain?.part.lines.length);
    const words = [...lines.filter((l) => l.verse === 1), ...chorus].map((l) => l.text);
    const alone = Score.findVerses(
      verse,
      1,
      score.beatsPerBar * score.ticksPerBeat,
      Sung.need(words),
    );
    return alone.spans[0]?.start === verse[0]?.start;
  });
