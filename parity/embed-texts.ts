/** One text an embedder is asked for, and the side of the search it is on: a
 *  query and a document carry different prompts. */
export interface EmbedText {
  readonly role: 'query' | 'document';
  readonly text: string;
}

const QUERIES = [
  'the latter rain',
  'what does the Bible say about the state of the dead',
  'sanctuary cleansing 2300 days',
  'How should I keep the Sabbath?',
  'righteousness by faith',
  'health reform and diet',
  'investigative judgment',
  'who wrote the book of Hebrews',
  'love your enemies',
  'the seal of God and the mark of the beast',
  'prayer',
  'x',
  'JOHN 3:16',
  'john 3:16',
  'Daniel 8:14; Hebrews 9:23',
  'why did Jesus weep?',
  'three angels messages first angel hour of judgment',
  'faith without works',
  'comfort for those who mourn',
  'tithe & offerings',
];

const DOCUMENTS = [
  'In the beginning God created the heaven and the earth.',
  'And God said, Let there be light: and there was light.',
  'Jesus wept.',
  'The LORD is my shepherd; I shall not want.',
  'Thy word is a lamp unto my feet, and a light unto my path.',
  'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
  'Remember the sabbath day, to keep it holy.',
  'And he said unto me, Unto two thousand and three hundred days; then shall the sanctuary be cleansed.',
  'For the living know that they shall die: but the dead know not any thing, neither have they any more a reward; for the memory of them is forgotten.',
  'Now faith is the substance of things hoped for, the evidence of things not seen.',
  'Here is the patience of the saints: here are they that keep the commandments of God, and the faith of Jesus.',
  'He that hath an ear, let him hear what the Spirit saith unto the churches.',
  'Trust in the LORD with all thine heart; and lean not unto thine own understanding.',
  'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.',
  'Grace be with you all. Amen.',
  'So teach us to number our days, that we may apply our hearts unto wisdom.',
  'Selah.',
  'I am Alpha and Omega, the beginning and the end, the first and the last.',
  'Behold, I come quickly: hold that fast which thou hast, that no man take thy crown.',
  'The fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance: against such there is no law.',
];

/** Scripts, normal forms, joined emoji, code points no token holds (their UTF-8
 *  bytes are the tokens), and controls. */
const UNICODE = [
  'Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν',
  'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ',
  '起初，神创造天地。',
  'はじめに神は天と地とを創造された。',
  '태초에 하나님이 천지를 창조하시니라',
  'في البدء خلق الله السماوات والأرض',
  'В начале сотворил Бог небо и землю.',
  'आदि में परमेश्वर ने आकाश और पृथ्वी की सृष्टि की।',
  'caf\u00e9 caf\u0065\u0301',
  '\u{1F468}\u200D\u{1F469}\u200D\u{1F467} praying \u{1F64F}\u{1F3FD}',
  '\u{1F1E8}\u{1F1E6} \u2764\uFE0F',
  '\uE000\uF8FF private',
  '\u{10FFFF} \u{E0100} \u0378',
  '\u{12000}\u{12001} cuneiform',
  'soft\u00ADhyphen zero\u200Bwidth no\u00A0break',
  '\uFEFFbyte order mark',
  'null\u0000byte and \u0007 bell \u001B[0m',
  '\uFFFD replacement \uFFFF',
  '“Curly” ‘quotes’ — dashes – … ellipsis',
  'ﬁ ligature Ａ fullwidth ² ½ Ⅷ',
  'İstanbul ıßẞ',
  'a\u0300\u0301\u0302\u0303\u0304\u0305 stacked marks',
];

/** Runs of space, which the vocabulary holds as tokens of their own. */
const SPACES = [
  '',
  ' ',
  '  ',
  '   leading and trailing   ',
  '\n',
  'line one\nline two\n\nline four\n\n\n\nline eight',
  'tab\tseparated\t\tvalues',
  'carriage\r\nreturn',
  `${' '.repeat(40)}after forty spaces`,
  `a${'\n'.repeat(40)}b`,
  'double  spaces   and    more     here',
];

/** The spellings of tokens, which a text may hold as plain characters. Not
 *  <image_soft_token>: its id is past the model's table, so the TypeScript
 *  embedder fails on it and there is no row to record. */
const TOKENS = [
  '<bos>',
  'a <eos> b',
  '<pad><pad>',
  '<unk>',
  'an [multimodal] text',
  '<unused1><unused12>x<unused',
  '<0x41><0x0A>',
  '\u2581\u2581 lower one eighth block \u2581',
  '<end_of_image> <start_of_image>',
  '<start_of_turn>user\nhello<end_of_turn>',
  '<b>bold</b><br/>&nbsp;<i>it</i><table><tr>',
];

const OTHER = [
  '1234567890 3.14159 1,000,000 1844',
  'https://example.com/a/b?c=d&e=f#g',
  'const x = (a) => { return a?.b ?? "c"; };',
  'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  '!!!???...---===***',
  'Mahershalalhashbaz Nebuchadnezzar antidisestablishmentarianism',
];

/** Texts near and past the windows of 512 tokens (find) and 2,048 (search): the
 *  words tokenize one to one, so their counts place each text at an edge. */
const LONG = [
  ...[504, 505, 506, 507, 2040, 2041, 2042, 2043].map((words) => 'word '.repeat(words).trim()),
  `${DOCUMENTS.join(' ')} `.repeat(8),
  UNICODE.join('\n').repeat(6),
];

const as = (role: EmbedText['role'], texts: readonly string[]) =>
  texts.map((text): EmbedText => ({ role, text }));

/** The 100 fixed texts of parity/embed.ts. */
export const EMBED_TEXTS: readonly EmbedText[] = [
  ...as('query', QUERIES),
  ...as('document', [...DOCUMENTS, ...UNICODE]),
  ...as('query', SPACES),
  ...as('document', [...TOKENS, ...OTHER, ...LONG]),
];
