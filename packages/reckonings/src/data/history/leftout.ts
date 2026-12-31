/** Years a former context of a record gave, which stand on a present page of the record but not in its present context, and why. */
export interface LeftOut {
  readonly years: ReadonlyArray<readonly [record: string, year: string]>;
  readonly why: string;
}

/** Every such year, each read in its place on the page: the page has the year, but not the claim it stood for. */
export const leftOut: ReadonlyArray<LeftOut> = [
  {
    years: [
      ['punic-wars', '439'],
      ['pydna-168', '146'],
      ['clement-alexandria', '1800'],
      ['arianism', '318'],
      ['collyridians', '375'],
      ['ostrogoths', '553'],
      ['siege-of-rome-538', '553'],
      ['ajnadayn-634', '636'],
      ['finney-revivals', '1820'],
      ['reaper', '1820'],
      ['reaper', '1870'],
      ['iron-ships', '1859'],
      ['christian-endeavor', '1890'],
      ['sunday-movement', '1867'],
      ['telephone', '1900'],
      ['socialism', '1864'],
      ['christological-schisms', '640'],
    ],
    why: 'stands only in the title, the printing year or the page number of a book the page cites',
  },
  {
    years: [
      ['sunday-movement', '1863'],
      ['reaper', '1878'],
      ['assyria', '722'],
    ],
    why: 'the page gives it as a year of someone’s birth, death or reign, not as the date the former context told',
  },
  {
    years: [
      ['goths', '230'],
      ['christological-schisms', '630'],
      ['byzantine-empire', '500'],
    ],
    why: 'the page has the figure in a count, a weight or the name of an office, not as a year',
  },
  {
    years: [
      ['byzantine-empire', '1800'],
      ['byzantine-empire', '600'],
      ['christian-era', '730'],
      ['english-commonwealth', '1630'],
      ['south-african-colonies', '1860'],
      ['wesley', '1840'],
      ['united-states', '1790'],
      ['bucharest-1812', '1800'],
      ['wycliffe', '1380'],
      ['photography', '1870'],
      ['photography', '1880'],
      ['petroleum', '1880'],
      ['sewing-machine', '1850'],
      ['brooklyn-bridge', '1890'],
    ],
    why: 'the page uses the century or the decade for other matters, and not for what the former context told in it',
  },
  {
    years: [['nebuchadnezzar-ii', '586']],
    why: 'the page dates the siege of Tyre from it, not the fall of Jerusalem',
  },
  {
    years: [['scopas', '201']],
    why: 'the page gives it to the winter quarters of Antiochus, not to the recovery of Judaea by Scopas',
  },
  {
    years: [['antiochus-iv', '167']],
    why: 'the page gives it only as the end of a span whose event the sentence before it does not name plainly',
  },
  {
    years: [['julius-caesar', '50']],
    why: 'the page dates the breach with Pompey by it, not the conquest of Gaul',
  },
  {
    years: [['ataulf', '410']],
    why: 'the page dates the sack of Rome by it, not the start of his reign, which it puts in 411',
  },
  {
    years: [['attila-balkans-447', '442']],
    why: 'the page dates the recall of the Roman troops from Sicily by it, which places nothing in the wars with the Huns',
  },
  {
    years: [['chalons-451', '454']],
    why: 'the page dates the battle of Nedao by it, not the murder of Aetius',
  },
  {
    years: [['zeno', '488']],
    why: 'the page dates the end of a siege by it, not the sending of Theodoric to Italy',
  },
  {
    years: [['basilius-483', '502']],
    why: 'the page dates the synod that heard the charges against Symmachus by it, not one that annulled the decree of Basilius',
  },
  {
    years: [['arthur', '500']],
    why: 'the page dates the Saxon migration by it; that Arthur lived then is its report of a view, told in the context without the year',
  },
  {
    years: [['mohammed', '628']],
    why: 'the page dates the pilgrimage to Mecca by it, not the war with the Jews of Khaybar',
  },
  {
    years: [['ajnadayn-634', '633']],
    why: 'the page dates the setting out of the army by it, not the battle',
  },
  {
    years: [['austria', '1276']],
    why: 'the page dates the founding of a school in Hungary by it, not the coming of the Habsburgs to Austria',
  },
  {
    years: [['austria', '1683']],
    why: 'the page has it only in a table, as the first year of a span that holds a battle and a treaty',
  },
  {
    years: [['murad-i', '1369']],
    why: 'the page dates the sieges of two smaller towns by it, not the taking of Adrianople',
  },
  {
    years: [['discovery-of-america', '1513']],
    why: 'the page dates the burial of Columbus and a province by it, not the crossing of Balboa',
  },
  {
    years: [['calvin', '1533']],
    why: 'the page dates his return to Paris by it, and gives it as one view among others of when he turned to the reform',
  },
  {
    years: [['huguenots', '1550']],
    why: 'the page dates the name Huguenot and a church in London by it, not the growth of the churches of France',
  },
  {
    years: [['pilgrims-1620', '1630']],
    why: 'the page dates a later voyage of the ship by it, not the founding of Massachusetts Bay',
  },
  {
    years: [['american-revolution', '1780']],
    why: 'the page dates the war with the Dutch and the invasion of the South by it, not the forecast of Pownal',
  },
  {
    years: [['balkan-states', '1817']],
    why: 'the page dates a war in the Caucasus by it, not the self-government of Serbia',
  },
  {
    years: [['stars-1833', '1799']],
    why: 'the page dates the travels of Humboldt by it, not the shower of meteors he saw',
  },
  {
    years: [['iron-ships', '1866']],
    why: 'the page dates the voyages of steamers to China by it, not the cable across the Atlantic',
  },
  {
    years: [['socialism', '1892']],
    why: 'the page dates the Irish Plan of Campaign by it, not the bombings in France',
  },
  {
    years: [['telephone', '1878']],
    why: 'the page dates the showing of the telephone to the Queen by it, not the first exchanges',
  },
  {
    years: [['labor-capital', '1892']],
    why: 'the page has it only in a list of strikes, without the strike at Homestead',
  },
  {
    years: [['phonograph', '1887']],
    why: 'the page dates the founding of a company and a trade name by it, not the disc of Berliner',
  },
  {
    years: [['electric-power', '1896']],
    why: 'the page dates other companies and the work of Sprague by it, not the power sent from Niagara',
  },
];
