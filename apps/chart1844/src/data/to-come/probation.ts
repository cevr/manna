import type { ToComeEvent } from '../../schema.ts';
import { cite, EGW } from '../cite.ts';
import { ANDREWS, HASKELL, JAMES_WHITE_IN_FROOM, SMITH } from './names.ts';

/** The judgment that opened when the 2300 days ended, and runs until probation closes. */
export const investigativeJudgment: ToComeEvent = {
  id: 'investigative-judgment',
  title: 'The investigative judgment in the most holy place',
  order: 1,
  bearings: [
    {
      relation: 'before',
      event: 'second-advent',
      by: EGW,
      note: 'Ellen White: the judgment and the blotting out of sins are finished before the Lord comes.',
      quotes: [
        cite(
          'gc88',
          'GC88 485.2',
          EGW,
          'The work of the investigative Judgment and the blotting out of sins is to be accomplished before the second advent of the Lord.',
        ),
      ],
    },
    {
      relation: 'before',
      event: 'millennial-judgment',
      by: ANDREWS,
      note: 'Andrews: the righteous pass the judgment before they sit in judgment on the wicked.',
      quotes: [
        cite(
          'jeo',
          'JEO 6.1',
          ANDREWS,
          'the judgment must pass upon the righteous before they can sit in judgment upon the wicked.',
        ),
      ],
    },
  ],
  scriptures: [
    { ref: 'Daniel 7:10', text: 'the judgment was set, and the books were opened.' },
    {
      ref: 'Daniel 8:14',
      text: 'Unto two thousand and three hundred days; then shall the sanctuary be cleansed.',
    },
    { ref: 'Revelation 14:7', text: 'for the hour of his judgment is come' },
    { ref: 'Revelation 10:6', text: 'that there should be time no longer' },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 485.2',
      EGW,
      'The work of the investigative Judgment and the blotting out of sins is to be accomplished before the second advent of the Lord.',
    ),
    cite(
      'dar',
      'DAR 144.1',
      SMITH,
      'In 1844, the judgment of verse 10 began to sit; namely, the investigative Judgment',
    ),
    cite(
      'sdp',
      'SDP 252.2',
      HASKELL,
      'Finally the great High Priest entered within the holy of holies.',
    ),
    cite(
      'sdp',
      'SDP 252.2',
      HASKELL,
      'To Daniel the scene of the investigative judgment had been revealed.',
    ),
    cite(
      'dar',
      'DAR 492.2',
      SMITH,
      'but no prophetic period should extend beyond this message; those that reach to the latest point would all close there.',
    ),
  ],
  growsFrom: ['twenty-three-hundred', '2300-snow', 'most-holy', 'first-angel', 'trumpet-7'],
  depth: {
    line: 'At the end of the 2300 days Christ entered the most holy place, and the judgment of his people began; it is the one event to come already running.',
    paragraph:
      'The pioneers did not set a new date after 1844. They read the 2300 days as ending in the opening of a judgment in heaven: the books opened (Daniel 7:10), the sanctuary cleansed (Daniel 8:14), the hour of his judgment come (Revelation 14:7). Every other event in this order waits on its close.',
    argument: [
      'Ellen White: the investigative judgment and the blotting out of sins are accomplished before the second advent (GC88 485.2).',
      'Uriah Smith reads Daniel 7:10 as this judgment, begun when the 2300 days ended (DAR 144.1).',
      'Haskell: at the close of the 2300 days the High Priest entered the holy of holies, and Daniel had seen the investigative judgment (SDP 252.2).',
      'J. N. Andrews orders the judgment: the righteous are judged first, then sit in judgment on the wicked (JEO 6.1).',
      'Uriah Smith on Revelation 10:6: no prophetic period should extend beyond this message; those that reach to the latest point would all close there (DAR 492.2).',
    ],
  },
};

/** The seal of the living God placed on the faithful while the winds are held. */
export const sealing: ToComeEvent = {
  id: 'sealing',
  title: 'The sealing of the servants of God',
  order: 2,
  bearings: [
    {
      relation: 'before',
      event: 'close-of-probation',
      by: EGW,
      note: 'Ellen White: when the third angel’s message closes, the loyal have received the seal.',
      quotes: [
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'all who have proved themselves loyal to the divine precepts have received “the seal of the living God.”',
        ),
      ],
    },
    {
      relation: 'during',
      event: 'investigative-judgment',
      by: HASKELL,
      note: 'Haskell: the sealing began soon after the first angel’s message and goes on while Christ ministers.',
      quotes: [
        cite(
          'ssp',
          'SSP 259.1',
          HASKELL,
          'Shortly after the giving of the first angel’s message, the sealing work brought to view in chapter seven was begun.',
        ),
      ],
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 7:3',
      text: 'till we have sealed the servants of our God in their foreheads.',
    },
    { ref: 'Ezekiel 9:4', text: 'set a mark upon the foreheads of the men that sigh and that cry' },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 613.2',
      EGW,
      'all who have proved themselves loyal to the divine precepts have received “the seal of the living God.”',
    ),
    cite(
      'dar',
      'DAR 443.1',
      SMITH,
      'is a divine messenger in charge of a work of reform to be carried on among men in reference to the Sabbath of the fourth commandment.',
    ),
    cite(
      'ssp',
      'SSP 259.1',
      HASKELL,
      'Shortly after the giving of the first angel’s message, the sealing work brought to view in chapter seven was begun.',
    ),
    cite(
      'sdp',
      'SDP 248.1',
      HASKELL,
      'Turkey stands as a national guidepost to the world, that men may know what is going on in the sanctuary above.',
    ),
  ],
  growsFrom: ['third-angel'],
  depth: {
    line: 'Before the winds of strife are let go, the servants of God are sealed in their foreheads.',
    paragraph:
      'The angel from the east holds back the four winds “till we have sealed the servants of our God” (Revelation 7:3). Smith and Haskell read the seal as the Sabbath of the fourth commandment, set against the mark of the beast; Ellen White says all who prove loyal have the seal when the third angel’s message closes.',
    argument: [
      'Uriah Smith: the sealing angel leads a reform on the Sabbath of the fourth commandment (DAR 443.1).',
      'Haskell: the sealing of chapter seven began shortly after the first angel’s message (SSP 259.1), and Turkey stands as a guidepost to what goes on in the sanctuary meanwhile (SDP 248.1).',
      'Ellen White: the loyal have received “the seal of the living God” when the third angel’s message closes (GC88 613.2).',
    ],
  },
};

/** The churches of the two-horned beast’s land join hands with its government. */
export const imageToTheBeast: ToComeEvent = {
  id: 'image-to-the-beast',
  title: 'The image to the beast',
  order: 3,
  bearings: [
    {
      relation: 'before',
      event: 'sunday-law',
      by: HASKELL,
      note: 'Haskell: the law that compels the mark gives life to the image, so the image stands first.',
      quotes: [
        cite(
          'ssp',
          'SSP 259.1',
          HASKELL,
          'The law which is passed compelling men to receive the mark of the beast, will give life to the image of the beast',
        ),
      ],
    },
  ],
  scriptures: [{ ref: 'Revelation 13:14', text: 'that they should make an image to the beast' }],
  quotes: [
    cite(
      'gc88',
      'GC88 445.1',
      EGW,
      'then Protestant America will have formed an image of the Roman hierarchy',
    ),
    cite(
      'dar',
      'DAR 562.1',
      SMITH,
      'together with the promulgation and enforcement of a general Sunday-Sabbath law, would fulfill what the prophecy sets forth in reference to the image and the mark of the beast',
    ),
    cite(
      'ssp',
      'SSP 257.2',
      HASKELL,
      'The church which does this, realizes its inability to reach the souls of men, and unites with the state and attempts to compel the conscience.',
    ),
  ],
  growsFrom: ['two-horned-beast', 'image-of-papacy'],
  depth: {
    line: 'The lamb-like beast has an image made to the papal beast: churches joined to civil power.',
    paragraph:
      'Otis Nichols’s chart already drew it: the two lamb-like horns “cause it to make the CHURCH the IMAGE of papacy.” Ellen White: when the leading churches of the United States influence the State to enforce their decrees, Protestant America will have formed an image of the Roman hierarchy. Smith and Haskell agree: a church that unites with the state to compel the conscience.',
    argument: [
      'Ellen White: the leading churches unite on common doctrine and influence the State; then Protestant America has formed an image of the Roman hierarchy (GC88 445.1).',
      'Uriah Smith: an ecclesiastical coalition with Roman Catholicism and a general Sunday-Sabbath law fulfil the image and the mark (DAR 562.1).',
      'Haskell: the church that cannot reach souls unites with the state and attempts to compel the conscience (SSP 257.2).',
    ],
  },
};

/** Sunday observance enforced by law: the test the third angel warns of. */
export const sundayLaw: ToComeEvent = {
  id: 'sunday-law',
  title: 'The Sunday law and the mark of the beast',
  order: 4,
  bearings: [
    {
      relation: 'after',
      event: 'image-to-the-beast',
      by: HASKELL,
      note: 'Haskell: the law compelling the mark gives life to the image.',
      quotes: [
        cite(
          'ssp',
          'SSP 259.1',
          HASKELL,
          'The law which is passed compelling men to receive the mark of the beast, will give life to the image of the beast',
        ),
      ],
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: EGW,
      note: 'Ellen White: enforced Sunday is the test of the mark; probation closes when “the final test has been brought upon the world.”',
      quotes: [
        cite(
          'gc88',
          'GC88 449.1',
          EGW,
          'But when Sunday observance shall be enforced by law, and the world shall be enlightened concerning the obligation of the true Sabbath',
        ),
        cite('gc88', 'GC88 613.2', EGW, 'the final test has been brought upon the world'),
      ],
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 13:16',
      text: 'to receive a mark in their right hand, or in their foreheads',
    },
    { ref: 'Revelation 13:17', text: 'that no man might buy or sell, save he that had the mark' },
    {
      ref: 'Revelation 14:9',
      text: 'If any man worship the beast and his image, and receive [his] mark in his forehead, or in his hand',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 449.1',
      EGW,
      'But when Sunday observance shall be enforced by law, and the world shall be enlightened concerning the obligation of the true Sabbath',
    ),
    cite(
      'dar',
      'DAR 562.1',
      SMITH,
      'together with the promulgation and enforcement of a general Sunday-Sabbath law, would fulfill what the prophecy sets forth in reference to the image and the mark of the beast',
    ),
    cite(
      'ssp',
      'SSP 259.1',
      HASKELL,
      'The image to the beast enforces the observance of Sunday, the first day of the week, instead of the Sabbath of the fourth commandment.',
    ),
    cite(
      'ssp',
      'SSP 259.1',
      HASKELL,
      'The law which is passed compelling men to receive the mark of the beast, will give life to the image of the beast',
    ),
  ],
  growsFrom: ['two-horned-beast', 'image-of-papacy', 'third-angel'],
  depth: {
    line: 'Sunday observance enforced by law is the mark of the beast the third angel warns against.',
    paragraph:
      'Smith calls it “a general Sunday-Sabbath law”; Haskell says the image enforces Sunday instead of the seventh day; Ellen White says that when Sunday observance is enforced by law and the true Sabbath is made known, keeping Sunday honors Rome above God. None of them gives it a date.',
    argument: [
      'Ellen White: when Sunday observance shall be enforced by law, and the world enlightened on the true Sabbath, its keeper pays homage to Rome (GC88 449.1).',
      'Uriah Smith: the enforcement of a general Sunday-Sabbath law fulfils the image and the mark (DAR 562.1).',
      'Haskell: the image enforces the observance of Sunday, and the law that compels the mark gives the image life (SSP 259.1).',
    ],
  },
};

/** The straight testimony to the Laodiceans sifts the church. */
export const shaking: ToComeEvent = {
  id: 'shaking',
  title: 'The shaking among God’s people',
  order: 5,
  bearings: [
    {
      relation: 'before',
      event: 'loud-cry',
      by: EGW,
      note: 'Early Writings tells the shaking first, then the company, its numbers lessened, speaking with the power the angel names the loud cry.',
      quotes: [
        cite('ew', 'EW 271.1', EGW, 'Some had been shaken out and left by the way.'),
        cite(
          'ew',
          'EW 271.2',
          EGW,
          '“It is the latter rain, the refreshing from the presence of the Lord, the loud cry of the third angel.”',
        ),
      ],
    },
  ],
  scriptures: [
    { ref: 'Revelation 3:18', text: 'anoint thine eyes with eyesalve, that thou mayest see.' },
  ],
  quotes: [
    cite(
      'ew',
      'EW 270.2',
      EGW,
      'I asked the meaning of the shaking I had seen and was shown that it would be caused by the straight testimony',
    ),
    cite('ew', 'EW 271.1', EGW, 'Some had been shaken out and left by the way.'),
  ],
  growsFrom: ['third-angel'],
  depth: {
    line: 'The counsel of the True Witness to Laodicea shakes out those who will not bear it.',
    paragraph:
      'Ellen White alone, of the sources here, describes it: a shaking caused by the straight testimony called forth by the counsel to the Laodiceans; some are shaken out and their places filled, and then comes the latter rain and the loud cry.',
    argument: [
      'Ellen White: the shaking would be caused by the straight testimony of the True Witness to the Laodiceans (EW 270.2).',
      'Some had been shaken out and left by the way (EW 271.1); then the loud cry of the third angel (EW 271.2).',
      'Smith, Haskell and the others quoted here were not searched out on the shaking; the order rests on Early Writings.',
    ],
  },
};

/** The angel of Revelation 18 joins the third angel; the last call out of Babylon. */
export const loudCry: ToComeEvent = {
  id: 'loud-cry',
  title: 'The latter rain and the loud cry',
  order: 6,
  bearings: [
    {
      relation: 'before',
      event: 'close-of-probation',
      by: HASKELL,
      note: 'Haskell: before the close of probation the angel comes down and joins the third angel.',
      quotes: [
        cite(
          'ssp',
          'SSP 309.3',
          HASKELL,
          'Before the close of probation, an angel is seen to come down from heaven, and join the third angel.',
        ),
      ],
    },
    {
      relation: 'after',
      event: 'shaking',
      by: EGW,
      note: 'Early Writings: after the shaking, the loud cry of the third angel.',
      quotes: [
        cite(
          'ew',
          'EW 271.2',
          EGW,
          '“It is the latter rain, the refreshing from the presence of the Lord, the loud cry of the third angel.”',
        ),
      ],
    },
  ],
  scriptures: [
    { ref: 'Revelation 18:1', text: 'and the earth was lightened with his glory.' },
    { ref: 'Revelation 18:4', text: 'Come out of her, my people' },
    { ref: 'Joel 2:23', text: 'the former rain, and the latter rain' },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 611.1',
      EGW,
      'so the “latter rain” will be given at its close, for the ripening of the harvest.',
    ),
    cite(
      'gc88',
      'GC88 612.1',
      EGW,
      'By thousands of voices, all over the earth, the warning will be given.',
    ),
    cite(
      'ew',
      'EW 277.1',
      EGW,
      'Then I saw another mighty angel commissioned to descend to the earth, to unite his voice with the third angel, and give power and force to his message.',
    ),
    cite(
      'ew',
      'EW 271.2',
      EGW,
      '“It is the latter rain, the refreshing from the presence of the Lord, the loud cry of the third angel.”',
    ),
    cite(
      'ssp',
      'SSP 309.3',
      HASKELL,
      'Before the close of probation, an angel is seen to come down from heaven, and join the third angel.',
    ),
  ],
  growsFrom: ['second-angel', 'third-angel'],
  depth: {
    line: 'The latter rain ripens the harvest; another angel joins the third, and the earth is lightened with his glory.',
    paragraph:
      'The second angel’s cry, “Babylon is fallen,” is repeated with power (Revelation 18:1-4), and God’s people still in Babylon are called out before her plagues. Ellen White calls it the latter rain, given at the close of the gospel for the ripening of the harvest; Haskell sets it just before the close of probation.',
    argument: [
      'Ellen White: as the former rain at Pentecost, so the latter rain at the close, for the ripening of the harvest (GC88 611.1); by thousands of voices the warning is given (GC88 612.1).',
      'Early Writings: another mighty angel unites his voice with the third angel (EW 277.1); “the loud cry of the third angel” (EW 271.2).',
      'Haskell: before the close of probation an angel comes down and joins the third angel; this is the loud cry (SSP 309.3).',
    ],
  },
};

/** The crowning deception: Satan appears as Christ. */
export const satanPersonatesChrist: ToComeEvent = {
  id: 'satan-personates-christ',
  title: 'Satan personates Christ',
  order: 7,
  bearings: [
    {
      relation: 'order not stated',
      event: 'close-of-probation',
      by: EGW,
      note: 'Great Controversy tells it in the chapter that opens with the close of probation, but does not say whether it comes before or after the close.',
      quotes: [
        cite(
          'gc88',
          'GC88 624.1',
          EGW,
          'As the crowning act in the great drama of deception, Satan himself will personate Christ.',
        ),
      ],
    },
    {
      relation: 'before',
      event: 'second-advent',
      by: EGW,
      note: 'He makes it appear that Christ has come, before Christ comes.',
      quotes: [
        cite(
          'gc88',
          'GC88 624.1',
          EGW,
          'As the crowning act in the great drama of deception, Satan himself will personate Christ.',
        ),
      ],
    },
  ],
  scriptures: [
    { ref: '2 Thessalonians 2:9', text: 'with all power and signs and lying wonders' },
    { ref: 'Matthew 24:24', text: 'if [it were] possible, they shall deceive the very elect.' },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 624.1',
      EGW,
      'As the crowning act in the great drama of deception, Satan himself will personate Christ.',
    ),
  ],
  growsFrom: ['two-horned-beast'],
  depth: {
    line: 'As the crowning act of deception Satan appears as a being of dazzling brightness, claiming to be Christ.',
    paragraph:
      'Ellen White: Satan himself will personate Christ, in different parts of the earth, making it appear that Christ has come. The sources here leave its place against the close of probation unstated; the false advent comes before the true one.',
    argument: [
      'Ellen White: as the crowning act in the great drama of deception, Satan himself will personate Christ (GC88 624.1).',
      'Paul: his coming is “with all power and signs and lying wonders” (2 Thessalonians 2:9).',
      'Smith and Haskell were not found on this event in the passages searched.',
    ],
  },
};

/** Daniel 11:45 read as Turkey moving its seat to Jerusalem, and its standing. */
export const kingOfTheNorth: ToComeEvent = {
  id: 'king-of-the-north',
  title: 'The king of the north plants his palace in the glorious holy mountain',
  order: 8,
  bearings: [
    {
      relation: 'before',
      event: 'michael-stands-up',
      by: SMITH,
      note: 'Smith: when the king of the north plants the tabernacles of his palace, then Michael stands up.',
      quotes: [
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'When the king of the north plants the tabernacles of his palace between the seas in the glorious holy mountain',
        ),
      ],
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: HASKELL,
      note: 'Haskell: when Turkey leaves Europe, earth’s history will be short; then the decree “He that is unjust, let him be unjust still.”',
      quotes: [
        cite(
          'sdp',
          'SDP 248.2',
          HASKELL,
          'No man knows when Turkey will take its departure from Europe, but when that move is made, earth’s history will be short.',
        ),
      ],
    },
    {
      relation: 'order not stated',
      event: 'close-of-probation',
      by: EGW,
      note: 'Ellen White, in the passages searched, does not name Turkey or the king of the north.',
      quotes: [],
    },
  ],
  scriptures: [
    {
      ref: 'Daniel 11:45',
      text: 'And he shall plant the tabernacles of his palace between the seas in the glorious holy mountain; yet he shall come to his end, and none shall help him.',
    },
  ],
  quotes: [
    cite(
      'dar',
      'DAR 293.2',
      SMITH,
      'when the Turk, driven from Europe, shall hastily make Jerusalem his temporary seat of government.',
    ),
    cite(
      'dar',
      'DAR 292.1',
      SMITH,
      'Thus all evidence goes to show that the Turk must soon leave Europe.',
    ),
    cite(
      'dar',
      'DAR 292.1',
      SMITH,
      'Where will he then plant the tabernacles of his palace? In Jerusalem? That certainly is the most probable point.',
    ),
    cite(
      'sdp',
      'SDP 247.3',
      HASKELL,
      'The time will come when he will remove from Constantinople, and take up his abode in Palestine',
    ),
    cite(
      'sdp',
      'SDP 248.2',
      HASKELL,
      'No man knows when Turkey will take its departure from Europe, but when that move is made, earth’s history will be short.',
    ),
  ],
  growsFrom: ['sixth-trumpet', 'trumpet-6', 'woe-2'],
  standing: {
    verdict: 'disputed',
    summary:
      'Uriah Smith (Daniel and the Revelation, edition of 1897) reads the king of the north of Daniel 11:45 as Turkey, driven from Europe to make Jerusalem its seat; Haskell (The Story of Daniel the Prophet) agrees. James White argued against it as positiveness on unfulfilled prophecy (Review and Herald, November 29, 1877) and held that the last power of Daniel 11 is Rome (Review and Herald, October 3, 1878); these words are quoted from Froom, Prophetic Faith of Our Fathers, vol. 4, and the 1877 words match the Review page scanned at the Adventist archives. Turkey’s seat was never moved to Jerusalem.',
    quotes: [
      cite(
        'pff4',
        'PFF4 1066.8',
        JAMES_WHITE_IN_FROOM,
        'Here we should tread lightly, and take positions carefully, lest we be found removing the landmarks fully established in the advent movement.',
      ),
      cite(
        'pff4',
        'PFF4 1066.6',
        JAMES_WHITE_IN_FROOM,
        'the student should put forth his propositions with not too much positiveness, lest he find himself straying in the field of fancy.',
      ),
      cite(
        'pff4',
        'PFF4 1067.3',
        JAMES_WHITE_IN_FROOM,
        'If so, then the last power mentioned in that chapter is Rome.',
      ),
      cite(
        'pff4',
        'PFF4 1067.5',
        JAMES_WHITE_IN_FROOM,
        'True, Turkey is bad enough off; but its waning power and its end is the subject of the prophecy of John and not of Daniel.',
      ),
    ],
  },
  depth: {
    line: 'Smith and Haskell taught that Turkey would leave Constantinople and make Jerusalem its seat; then Michael stands up.',
    paragraph:
      'Daniel 11:45: “he shall plant the tabernacles of his palace between the seas in the glorious holy mountain; yet he shall come to his end.” Smith: the Turk, driven from Europe, makes Jerusalem his temporary seat of government, and the standing up of Michael follows. Haskell: Turkey will remove from Constantinople to Palestine, and no man knows when. James White resisted: tread lightly on unfulfilled prophecy; the last power of Daniel 11 is Rome.',
    argument: [
      'Uriah Smith: the time of Daniel 12:1 is fixed not by figures but by an event, when the Turk makes Jerusalem his seat (DAR 293.2), the most probable point (DAR 292.1).',
      'Haskell: Turkey will remove from Constantinople and take up its abode in Palestine (SDP 247.3); when it leaves Europe earth’s history will be short (SDP 248.2).',
      'James White: positions on the Eastern question rest on prophecies not yet fulfilled; tread lightly (Review and Herald, as quoted in PFF4 1066.8); Turkey’s end belongs to John’s prophecy, not Daniel’s (PFF4 1067.5).',
      'Ellen White: not found on Turkey or the king of the north in the passages searched.',
    ],
  },
};

/** Christ ends his intercession; every case is decided. */
export const closeOfProbation: ToComeEvent = {
  id: 'close-of-probation',
  title: 'The close of probation',
  order: 9,
  bearings: [
    {
      relation: 'during',
      event: 'michael-stands-up',
      by: SMITH,
      note: 'Smith: when Michael stands up, our Lord ceases his work as High Priest and the probation of the world is finished.',
      quotes: [
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'Then our Lord ceases his work as our great High Priest, and the probation of the world is finished.',
        ),
      ],
    },
    {
      relation: 'before',
      event: 'seven-last-plagues',
      by: EGW,
      note: 'Ellen White: when Christ ceases his intercession, the unmingled wrath is poured out.',
      quotes: [
        cite(
          'gc88',
          'GC88 627.2',
          EGW,
          'The plagues upon Egypt when God was about to deliver Israel, were similar in character to those more terrible and extensive judgments',
        ),
      ],
    },
  ],
  scriptures: [{ ref: 'Revelation 22:11', text: 'He that is unjust, let him be unjust still' }],
  quotes: [
    cite(
      'gc88',
      'GC88 613.2',
      EGW,
      'When the third angel’s message closes, mercy no longer pleads for the guilty inhabitants of the earth.',
    ),
    cite('gc88', 'GC88 613.2', EGW, 'Then Jesus ceases his intercession in the sanctuary above.'),
    cite('gc88', 'GC88 613.2', EGW, 'Every case has been decided for life or death.'),
    cite(
      'dar',
      'DAR 296.2',
      SMITH,
      'Then our Lord ceases his work as our great High Priest, and the probation of the world is finished.',
    ),
    cite(
      'sdp',
      'SDP 253.1',
      HASKELL,
      'His mediatorial work is over; the door from whence has streamed those rays of light and mercy is closed forever.',
    ),
  ],
  growsFrom: ['most-holy', 'third-angel'],
  depth: {
    line: 'When the third angel’s message closes, Christ ceases his intercession: “He that is unjust, let him be unjust still.”',
    paragraph:
      'The judgment that began at the end of the 2300 days ends. Ellen White: every case has been decided for life or death, and Jesus ceases his intercession in the sanctuary above. Smith ties it to the standing up of Michael; Haskell: his mediatorial work is over and the door of mercy is closed forever.',
    argument: [
      'Ellen White: when the third angel’s message closes, mercy no longer pleads for the guilty (GC88 613.2); then Jesus ceases his intercession, and every case has been decided.',
      'Uriah Smith: then our Lord ceases his work as our great High Priest, and the probation of the world is finished (DAR 296.2).',
      'Haskell: his mediatorial work is over; the door of mercy is closed forever (SDP 253.1).',
    ],
  },
};

/** Daniel 12:1: Christ takes the kingdom and lays off his priestly work. */
export const michaelStandsUp: ToComeEvent = {
  id: 'michael-stands-up',
  title: 'Michael stands up',
  order: 10,
  bearings: [
    {
      relation: 'after',
      event: 'king-of-the-north',
      by: SMITH,
      note: 'Smith: when the king of the north plants his palace in the holy mountain, then Michael stands up.',
      quotes: [
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'When the king of the north plants the tabernacles of his palace between the seas in the glorious holy mountain',
        ),
      ],
    },
    {
      relation: 'before',
      event: 'second-advent',
      by: SMITH,
      note: 'Smith: Michael stands up for some length of time before he returns personally to this earth.',
      quotes: [
        cite(
          'dar',
          'DAR 296.1',
          SMITH,
          'marking the introduction of this decisive period in human history, for some length of time before he returns personally to this earth.',
        ),
      ],
    },
  ],
  scriptures: [
    {
      ref: 'Daniel 12:1',
      text: 'And at that time shall Michael stand up, the great prince which standeth for the children of thy people',
    },
  ],
  quotes: [
    cite(
      'dar',
      'DAR 296.2',
      SMITH,
      'Then our Lord ceases his work as our great High Priest, and the probation of the world is finished.',
    ),
    cite(
      'dar',
      'DAR 296.1',
      SMITH,
      'marking the introduction of this decisive period in human history, for some length of time before he returns personally to this earth.',
    ),
    cite(
      'dar',
      'DAR 293.2',
      SMITH,
      'not a time revealed in names or figures which specify any particular year or month or day',
    ),
    cite(
      'gc88',
      'GC88 613.1',
      EGW,
      '“At that time shall Michael stand up, the great prince which standeth for the children of thy people;',
    ),
    cite(
      'gc88',
      'GC88 614.1',
      EGW,
      'When he leaves the sanctuary, darkness covers the inhabitants of the earth.',
    ),
  ],
  growsFrom: ['daniel-twelve', 'stone-kingdom'],
  depth: {
    line: '“At that time shall Michael stand up”: Christ takes the kingdom and his work as High Priest ends.',
    paragraph:
      'Smith: Daniel 12:1 gives no year, month or day, but a time made definite by an event; when Michael stands up, our Lord receives the kingdom, ceases his work as High Priest, and some length of time passes before he returns to the earth. Ellen White opens her chapter on the time of trouble with Daniel 12:1, then tells how Jesus leaves the sanctuary.',
    argument: [
      'Uriah Smith: “not a time revealed in names or figures which specify any particular year or month or day” (DAR 293.2).',
      'Smith: Michael stands up, or takes the kingdom, for some length of time before he returns personally (DAR 296.1); then probation is finished (DAR 296.2).',
      'Ellen White heads the chapter with Daniel 12:1 (GC88 613.1); when he leaves the sanctuary, darkness covers the earth (GC88 614.1).',
    ],
  },
};
