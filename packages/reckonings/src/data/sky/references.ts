import type { Reference } from '../lives/schema.ts';

const READ = '2026-12-21';

const from =
  (title: string, source: string) =>
  (note: string): Reference => ({
    title,
    source,
    read: READ,
    note,
  });

/** Olaf Pedersen's survey of the Almagest, its list of the dated observations. */
export const almagest = from(
  'A Survey of the Almagest, Appendix A: dated observations',
  'Olaf Pedersen, https://ia802806.us.archive.org/25/items/ilmetauqeet_gmail_667/667.pdf',
);

/** The page of the same book that tells the eclipses of the fifth of Nabopolassar and the seventh of Cambyses. */
export const almagestText = from(
  'A Survey of the Almagest, page 208',
  'Olaf Pedersen, https://ia802806.us.archive.org/25/items/ilmetauqeet_gmail_667/667.pdf',
);

/** Horn and Wood's study of the seventh year of Artaxerxes. */
export const ezraSeven = from(
  'The Chronology of Ezra 7',
  'Siegfried H. Horn and Lynn H. Wood, http://www.friendsofsabbath.org/Further_Research/e-books/THE%20CHRONOLOGY%20OF%20EZRA%207%20(Siegried%20H%20Horn).pdf',
);

/** NASA's catalogue of lunar eclipses, the page of a century. */
export const lunarCanon = (century: string) =>
  from(
    'Five Millennium Catalog of Lunar Eclipses',
    `Fred Espenak and Jean Meeus, https://eclipse.gsfc.nasa.gov/LEcat5/LE${century}.html`,
  );

/** NASA's catalogue of solar eclipses, the page of a century. */
export const solarCanon = (century: string) =>
  from(
    'Five Millennium Catalog of Solar Eclipses',
    `Fred Espenak and Jean Meeus, https://eclipse.gsfc.nasa.gov/SEcat5/SE${century}.html`,
  );

/** NASA's table of the moon's phases, the page of a century. */
export const phaseTable = (century: string) =>
  from(
    'Six Millennium Catalog of Phases of the Moon',
    `Fred Espenak, https://eclipse.gsfc.nasa.gov/phase/phases${century}.html`,
  );

export const josephus = from(
  'The Antiquities of the Jews 17.167',
  'Flavius Josephus, https://lexundria.com/j_aj/17.167/wst',
);
export const plutarch = from(
  'Life of Alexander 31',
  'Plutarch, https://lexundria.com/plut_alex/31/prr',
);
export const arrian = (chapter: 'VII' | 'XV') =>
  from(
    `The Anabasis of Alexander, Book III, Chapter ${chapter}`,
    `Arrian, https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_III/Chapter_${chapter}`,
  );
export const livy = from(
  'The History of Rome 44.37',
  'Livy, https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.02.0149%3Abook%3D44%3Achapter%3D37',
);
export const tacitus = from(
  'The Annals 1.28',
  'Tacitus, https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.02.0078%3Abook%3D1%3Achapter%3D28',
);
export const phlegon = from(
  'Phlegon of Tralles',
  'Wikipedia, https://en.wikipedia.org/wiki/Phlegon_of_Tralles',
);
export const darkness = from(
  'Crucifixion darkness',
  'Wikipedia, https://en.wikipedia.org/wiki/Crucifixion_darkness',
);
export const darkDay = from(
  "New England's Dark Day",
  'Wikipedia, https://en.wikipedia.org/wiki/New_England%27s_Dark_Day',
);
export const leonids = from('Leonids', 'Wikipedia, https://en.wikipedia.org/wiki/Leonids');
