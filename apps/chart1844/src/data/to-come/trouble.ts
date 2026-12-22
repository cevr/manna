import type { ToComeEvent } from '../../schema.ts';
import { cite, EGW } from '../cite.ts';
import { BATES, HASKELL, JAMES_WHITE, J_H_WAGGONER, LOUGHBOROUGH, SMITH } from './names.ts';
import { JERUSALEM } from './places.ts';

/** The trouble of Daniel 12:1 that follows the close of probation. */
export const timeOfTrouble: ToComeEvent = {
  id: 'time-of-trouble',
  title: 'The time of trouble such as never was',
  order: 11,
  names: [
    'In that fearful time',
    'a time of trouble such as never was',
    'one great, final trouble',
    'the time of trouble mentioned in Daniel',
  ],
  lines: [
    {
      line: 'world',
      note: 'Smith: it is national calamity.',
      quotes: [
        cite(
          'dar',
          'DAR 296.3',
          SMITH,
          'the time of trouble mentioned in Daniel is not a time of religious persecution, but of national calamity.',
        ),
      ],
    },
    {
      line: 'church',
      note: 'Ellen White: the righteous must live without an intercessor.',
      quotes: [
        cite(
          'gc88',
          'GC88 614.1',
          EGW,
          'In that fearful time the righteous must live in the sight of a holy God without an intercessor.',
        ),
      ],
    },
    {
      line: 'satan',
      note: 'Ellen White: it is Satan who plunges the inhabitants of the earth into it.',
      quotes: [
        cite(
          'gc88',
          'GC88 614.1',
          EGW,
          'Satan will then plunge the inhabitants of the earth into one great, final trouble.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'close-of-probation',
      by: EGW,
      note: 'Ellen White: when he leaves the sanctuary, Satan plunges the earth into one great, final trouble.',
      quotes: [
        cite(
          'gc88',
          'GC88 614.1',
          EGW,
          'When he leaves the sanctuary, darkness covers the inhabitants of the earth.',
        ),
        cite(
          'gc88',
          'GC88 614.1',
          EGW,
          'Satan will then plunge the inhabitants of the earth into one great, final trouble.',
        ),
      ],
      reading: {
        first: 'he leaves the sanctuary',
        carries: 'then',
        second: 'one great, final trouble',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Daniel 12:1',
      text: 'there shall be a time of trouble, such as never was since there was a nation',
    },
    {
      ref: 'Daniel 12:1',
      text: 'at that time thy people shall be delivered, every one that shall be found written in the book.',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 614.1',
      EGW,
      'In that fearful time the righteous must live in the sight of a holy God without an intercessor.',
    ),
    cite(
      'gc88',
      'GC88 614.1',
      EGW,
      'Satan will then plunge the inhabitants of the earth into one great, final trouble.',
    ),
    cite(
      'dar',
      'DAR 296.3',
      SMITH,
      'the time of trouble mentioned in Daniel is not a time of religious persecution, but of national calamity.',
    ),
    cite('dar', 'DAR 296.3', SMITH, 'It includes the seven last plagues of Revelation 16'),
    cite(
      'sdp',
      'SDP 253.1',
      HASKELL,
      'His mediatorial work is over; the door from whence has streamed those rays of light and mercy is closed forever.',
    ),
  ],
  growsFrom: ['daniel-twelve'],
  depth: {
    line: 'With no intercessor, the righteous live through a trouble such as never was; out of it every one written in the book is delivered.',
    paragraph:
      'Smith separates it from the tribulation of Matthew 24, which fell on the church: this is national calamity on the world, and it includes the seven last plagues. Ellen White: in that fearful time the righteous must live in the sight of a holy God without an intercessor.',
    argument: [
      'Ellen White: Satan will then plunge the inhabitants of the earth into one great, final trouble (GC88 614.1).',
      'Uriah Smith: the time of trouble of Daniel 12:1 is national calamity, not religious persecution (DAR 296.3); it includes the seven last plagues of Revelation 16.',
      'Haskell: those who have been sealed must stand by faith alone through the time of trouble (SDP 253.1).',
    ],
  },
};

/** The wrath of God without mixture, after the close of probation. */
export const sevenLastPlagues: ToComeEvent = {
  id: 'seven-last-plagues',
  title: 'The seven last plagues',
  order: 12,
  names: [
    'judgments which are to fall upon the world',
    'the seven last plagues',
    'These plagues',
    'the outpouring of the plagues',
    'all the others',
  ],
  lines: [
    {
      line: 'world',
      note: 'Ellen White: the judgments fall upon the world.',
      quotes: [
        cite(
          'gc88',
          'GC88 627.2',
          EGW,
          'judgments which are to fall upon the world just before the final deliverance of God’s people.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'close-of-probation',
      by: EGW,
      note: 'Ellen White: Jesus’ work is done in the sanctuary, and then come the plagues.',
      quotes: [
        cite(
          'ew',
          'EW 36.2',
          EGW,
          'the four angels would hold the four winds until Jesus’ work was done in the sanctuary, and then will come the seven last plagues.',
        ),
      ],
      reading: {
        first: 'Jesus’ work was done in the sanctuary',
        carries: 'then',
        second: 'the seven last plagues',
      },
    },
    {
      relation: 'during',
      event: 'time-of-trouble',
      by: SMITH,
      note: 'Smith: the time of trouble includes the seven last plagues.',
      quotes: [
        cite(
          'dar',
          'DAR 296.3',
          SMITH,
          'the time of trouble mentioned in Daniel is not a time of religious persecution, but of national calamity.',
        ),
        cite('dar', 'DAR 296.3', SMITH, 'It includes the seven last plagues of Revelation 16'),
      ],
      reading: {
        first: 'the seven last plagues',
        carries: 'It includes',
        second: 'the time of trouble mentioned in Daniel',
      },
    },
    {
      relation: 'before',
      event: 'first-resurrection',
      by: JAMES_WHITE,
      note: 'James White, from the first: all seven are to be poured out before the first resurrection.',
      quotes: [
        cite(
          'awlf',
          'AWLF 1.10',
          JAMES_WHITE,
          'the seven last plagues were all in the future, and that they were all to be poured out before the first resurrection.',
        ),
      ],
      reading: {
        first: 'the seven last plagues',
        carries: 'before',
        second: 'the first resurrection',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 15:1',
      text: 'seven angels having the seven last plagues; for in them is filled up the wrath of God.',
    },
    { ref: 'Revelation 16:1', text: 'pour out the vials of the wrath of God upon the earth.' },
    {
      ref: 'Revelation 18:8',
      text: 'Therefore shall her plagues come in one day, death, and mourning, and famine',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 627.2',
      EGW,
      'The plagues upon Egypt when God was about to deliver Israel, were similar in character to those more terrible and extensive judgments',
    ),
    cite('dar', 'DAR 296.3', SMITH, 'It includes the seven last plagues of Revelation 16'),
    cite('ssp', 'SSP 274.2', HASKELL, 'The seven angels come to the earth one at a time'),
    cite(
      'awlf',
      'AWLF 1.10',
      JAMES_WHITE,
      'the seven last plagues were all in the future, and that they were all to be poured out before the first resurrection.',
    ),
    cite(
      'gc88',
      'GC88 627.2',
      EGW,
      'judgments which are to fall upon the world just before the final deliverance of God’s people.',
    ),
  ],
  growsFrom: ['woe-3', 'trumpet-7'],
  standing: {
    verdict: 'revised',
    summary:
      'Bates, in 1847, read the famines and calamities of his day as the plagues already rolling through the earth; James White wrote the same year that all seven were future and fall before the first resurrection, and that became the settled reading (Smith, Haskell, Ellen White). How long they last is the first question of the questions record.',
    quotes: [
      cite(
        'bp2',
        'BP2 93.4',
        BATES,
        'We know, too, that they are the mighty plagues, the last wo, that is rolling through the earth like pealing thunder',
      ),
      cite(
        'awlf',
        'AWLF 1.10',
        JAMES_WHITE,
        'the seven last plagues were all in the future, and that they were all to be poured out before the first resurrection.',
      ),
    ],
  },
  depth: {
    line: 'Seven angels pour out the vials of the wrath of God: the third woe that Otis Nichols’s chart says “cometh quickly.”',
    paragraph:
      'The plagues fall after Christ leaves the sanctuary, on those who worship the beast and his image. Ellen White likens them to the plagues on Egypt; Haskell: the seven angels come to the earth one at a time. Whether they take one prophetic day, a year, is set out in the questions.',
    argument: [
      'Ellen White: when Christ ceases his intercession, the unmingled wrath is poured out; the plagues upon Egypt were like them (GC88 627.2).',
      'Haskell: the seven angels come to the earth one at a time, as God’s Spirit is withdrawn from one element after another (SSP 274.2).',
      'Uriah Smith: they belong to the time of trouble of Daniel 12:1 (DAR 296.3).',
      'James White: all seven are future and are poured out before the first resurrection (AWLF 1.10).',
    ],
  },
};

/** The image of the beast decrees death to those who will not worship. */
export const deathDecree: ToComeEvent = {
  id: 'death-decree',
  title: 'The decree to put the Sabbath keepers to death',
  order: 13,
  names: [
    'demands the life',
    'be issued against those who hallow the Sabbath',
    'A decree went forth to slay',
  ],
  lines: [
    {
      line: 'world',
      note: 'Ellen White: a decree is issued against those who hallow the Sabbath.',
      quotes: [
        cite(
          'gc88',
          'GC88 615.1',
          EGW,
          'a decree will finally be issued against those who hallow the Sabbath of the fourth commandment',
        ),
      ],
    },
  ],
  places: [
    {
      note: 'Ellen White: a simultaneous movement, in different lands.',
      quotes: [
        cite(
          'gc88',
          'GC88 635.1',
          EGW,
          'there will be, in different lands, a simultaneous movement for their destruction.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'sunday-law',
      by: EGW,
      note: 'Ellen White: religious and secular authorities have combined to enforce the observance of the Sunday, and finally a decree is issued against those who hallow the Sabbath.',
      quotes: [
        cite(
          'gc88',
          'GC88 615.1',
          EGW,
          'religious and secular authorities have combined to enforce the observance of the Sunday',
        ),
        cite(
          'gc88',
          'GC88 615.1',
          EGW,
          'a decree will finally be issued against those who hallow the Sabbath of the fourth commandment',
        ),
      ],
      reading: {
        first: 'enforce the observance of the Sunday',
        carries: 'finally',
        second: 'be issued against those who hallow the Sabbath',
      },
    },
    {
      relation: 'after',
      event: 'seven-last-plagues',
      by: EGW,
      note: 'Early Writings: the plagues enraged the wicked, and then a decree went forth to slay the saints. The plagues have begun when the decree goes out.',
      quotes: [
        cite('ew', 'EW 36.2', EGW, 'These plagues enraged the wicked against the righteous'),
        cite('ew', 'EW 36.2', EGW, 'A decree went forth to slay'),
      ],
      reading: {
        first: 'These plagues',
        carries: 'enraged the wicked',
        second: 'A decree went forth to slay',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 13:15',
      text: 'cause that as many as would not worship the image of the beast should be killed.',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 615.1',
      EGW,
      'the persistent refusal of a small minority to yield to the popular demand, will make them objects of universal execration.',
    ),
    cite(
      'gc88',
      'GC88 635.1',
      EGW,
      'When the protection of human laws shall be withdrawn from those who honor the law of God, there will be, in different lands, a simultaneous movement for their destruction.',
    ),
    cite(
      'gc88',
      'GC88 635.1',
      EGW,
      'As the time appointed in the decree draws near, the people will conspire to root out the hated sect.',
    ),
    cite(
      'ssp',
      'SSP 242.1',
      HASKELL,
      'will be repeated by the powers that be, and the lives of the followers of God, those who have received His mark,-the seal of His law,-will be demanded.',
    ),
  ],
  growsFrom: ['image-of-papacy'],
  depth: {
    line: 'The image causes “as many as would not worship the image of the beast” to be killed: a decree with a time appointed.',
    paragraph:
      'Ellen White: those who refuse Sunday become objects of universal execration; the protection of law is withdrawn, a time is appointed in the decree, and the people conspire to strike in one night. Haskell: Satan, appearing as the Saviour, demands the life of all who have not the mark, and the decree of Xerxes is repeated. Smith was not found on the decree itself beyond Revelation 13:15.',
    argument: [
      'Ellen White: the persistent refusal of a small minority will make them objects of universal execration (GC88 615.1).',
      'When the protection of human laws shall be withdrawn, a simultaneous movement for their destruction (GC88 635.1).',
      'As the time appointed in the decree draws near, the people conspire to root out the hated sect (GC88 635.1).',
      'Haskell: the lives of those who have received the seal of God’s law will be demanded (SSP 242.1).',
    ],
  },
};

/** The anguish of God’s people under the decree. */
export const jacobsTrouble: ToComeEvent = {
  id: 'jacobs-trouble',
  title: 'The time of Jacob’s trouble',
  order: 14,
  names: ['the time of Jacob’s trouble'],
  lines: [
    {
      line: 'church',
      note: 'Ellen White: the people of God are plunged into it.',
      quotes: [
        cite(
          'gc88',
          'GC88 616.1',
          EGW,
          'The people of God will then be plunged into those scenes of affliction and distress described by the prophet as the time of Jacob’s trouble.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'death-decree',
      by: EGW,
      note: 'Ellen White: the decree went forth to slay the saints, which caused them to cry for deliverance; this was the time of Jacob’s trouble.',
      quotes: [
        cite('ew', 'EW 36.2', EGW, 'A decree went forth to slay'),
        cite(
          'ew',
          'EW 36.2',
          EGW,
          'the saints, which caused them to cry day and night for deliverance.',
        ),
        cite('ew', 'EW 36.2', EGW, 'This was the time of Jacob’s trouble.'),
      ],
      reading: {
        first: 'A decree went forth to slay',
        carries: 'which caused them to',
        second: 'the time of Jacob’s trouble',
      },
    },
    {
      relation: 'during',
      event: 'seven-last-plagues',
      by: HASKELL,
      note: 'Haskell: Jacob’s trouble is the time of the outpouring of the plagues.',
      quotes: [
        cite(
          'ssp',
          'SSP 261.1',
          HASKELL,
          'This is the time of Jacob’s trouble, spoken of by the prophets; it is the time of the outpouring of the plagues',
        ),
      ],
      reading: {
        first: 'the time of Jacob’s trouble',
        carries: 'it is the time of',
        second: 'the outpouring of the plagues',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Jeremiah 30:7',
      text: "it [is] even the time of Jacob's trouble; but he shall be saved out of it.",
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 616.1',
      EGW,
      'The people of God will then be plunged into those scenes of affliction and distress described by the prophet as the time of Jacob’s trouble.',
    ),
    cite(
      'gc88',
      'GC88 630.2',
      EGW,
      'Yet for the elect’s sake, the time of trouble will be shortened.',
    ),
    cite('gc88', 'GC88 630.2', EGW, 'But they must wait yet a little longer.'),
  ],
  growsFrom: [],
  depth: {
    line: 'Like Jacob wrestling, God’s people plead day and night for deliverance; for the elect’s sake the time is shortened.',
    paragraph:
      'Ellen White takes Jeremiah 30:7 as the anguish of the saints after the decree: they must wait a little longer, but for the elect’s sake the time of trouble will be shortened.',
    argument: [
      'Ellen White: the people of God will then be plunged into the time of Jacob’s trouble (GC88 616.1).',
      'They must wait yet a little longer (GC88 630.2).',
      'Yet for the elect’s sake, the time of trouble will be shortened (GC88 630.2).',
    ],
  },
};

/** The sixth plague: Smith reads the Euphrates as the Turkish empire brought to its end. */
export const sixthPlague: ToComeEvent = {
  id: 'sixth-plague',
  title: 'The Euphrates dried up and the gathering to Armageddon',
  order: 15,
  names: [
    'spirits of devils',
    'The drying up of the river',
    'the sixth vial is poured out',
    'the sixth plague',
  ],
  lines: [
    {
      line: 'world',
      note: 'Smith: the river is the Turkish empire.',
      quotes: [
        cite(
          'dar',
          'DAR 648.4',
          SMITH,
          'The drying up of the river in this sense would be the consumption of the Turkish empire',
        ),
      ],
    },
    {
      line: 'satan',
      note: 'Smith: the spirits of devils go forth to deceive the kings of the earth.',
      quotes: [
        cite(
          'dar',
          'DAR 650.1',
          SMITH,
          'it is one province of these spirits of devils to deceive, for they go forth working miracles, and thereby deceive the kings of the earth',
        ),
      ],
    },
  ],
  places: [
    {
      note: 'Smith: the battle is fought near Jerusalem.',
      quotes: [
        cite('dar', 'DAR 648.6', SMITH, 'Where is the battle to be fought? — Near Jerusalem.'),
      ],
      at: JERUSALEM,
    },
  ],
  bearings: [
    {
      relation: 'during',
      event: 'seven-last-plagues',
      by: SMITH,
      note: 'Smith: the drying up of the river is the result of this plague, as in the case of all the others.',
      quotes: [
        cite(
          'dar',
          'DAR 648.4',
          SMITH,
          'The drying up of the river in this sense would be the consumption of the Turkish empire',
        ),
        cite(
          'dar',
          'DAR 648.4',
          SMITH,
          'as the result of this plague, as in the case of all the others.',
        ),
      ],
      reading: {
        first: 'The drying up of the river',
        carries: 'as in the case of',
        second: 'all the others',
      },
    },
    {
      relation: 'before',
      event: 'voice-of-god',
      by: J_H_WAGGONER,
      note: 'Waggoner: the nations are gathered when the sixth vial is poured out; the voice of God is heard at the pouring out of the seventh and last plague.',
      quotes: [
        cite(
          'rdac',
          'RDAC 31.1',
          J_H_WAGGONER,
          'when the sixth vial is poured out, under which the nations are gathered to battle',
        ),
        cite(
          'rdac',
          'RDAC 31.1',
          J_H_WAGGONER,
          'the pouring out of the seventh and last plague, when the voice of God is heard',
        ),
      ],
      reading: {
        first: 'the sixth vial is poured out',
        carries: 'the seventh and last',
        second: 'the voice of God is heard',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 16:12',
      text: 'the great river Euphrates; and the water thereof was dried up',
    },
    {
      ref: 'Revelation 16:16',
      text: 'And he gathered them together into a place called in the Hebrew tongue Armageddon.',
    },
  ],
  quotes: [
    cite(
      'dar',
      'DAR 648.4',
      SMITH,
      'The drying up of the river in this sense would be the consumption of the Turkish empire',
    ),
    cite('dar', 'DAR 648.6', SMITH, 'Where is the battle to be fought? — Near Jerusalem.'),
    cite(
      'dar',
      'DAR 650.1',
      SMITH,
      'it is one province of these spirits of devils to deceive, for they go forth working miracles, and thereby deceive the kings of the earth',
    ),
  ],
  growsFrom: ['trumpet-6', 'sixth-trumpet', 'woe-3'],
  depth: {
    line: 'The great river Euphrates is dried up; the spirits of devils gather the kings to the battle of the great day.',
    paragraph:
      'Smith reads the Euphrates as the Ottoman power that held its land, as the sixth trumpet did; its drying up is the consumption of the Turkish empire, the king of the north coming to his end, and the battle is fought near Jerusalem.',
    argument: [
      'Uriah Smith: the drying up of the river is the consumption of the Turkish empire (DAR 648.4).',
      'Where is the battle to be fought? Near Jerusalem (DAR 648.6).',
      'This links the sixth trumpet of the charts (the Ottoman power) to the sixth plague.',
    ],
  },
};

/** At midnight God’s voice says “It is done” and declares the day and hour of Jesus’ coming. */
export const voiceOfGod: ToComeEvent = {
  id: 'voice-of-god',
  title: 'The voice of God delivers his people',
  order: 16,
  names: [
    'The voice of God is heard from Heaven',
    'the deliverance of his people',
    'the voice of God is heard',
    'delivered by the voice of God',
    'God’s covenant of peace',
  ],
  lines: [
    {
      line: 'heaven',
      note: 'Ellen White: the voice of God is heard from Heaven.',
      quotes: [
        cite(
          'gc88',
          'GC88 640.2',
          EGW,
          'The voice of God is heard from Heaven, declaring the day and hour of Jesus’ coming, and delivering the everlasting covenant to his people.',
        ),
      ],
    },
    {
      line: 'church',
      note: 'Ellen White: his power is manifested for the deliverance of his people.',
      quotes: [
        cite(
          'gc88',
          'GC88 636.2',
          EGW,
          'It is at midnight that God manifests his power for the deliverance of his people.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'jacobs-trouble',
      by: EGW,
      note: 'Ellen White: in the time of Jacob’s trouble the saints cried out, and then were delivered by the voice of God.',
      quotes: [
        cite('ew', 'EW 36.2', EGW, 'This was the time of Jacob’s trouble.'),
        cite(
          'ew',
          'EW 36.2',
          EGW,
          'Then all the saints cried out with anguish of spirit, and were delivered by the voice of God.',
        ),
      ],
      reading: {
        first: 'the time of Jacob’s trouble',
        carries: 'then',
        second: 'delivered by the voice of God',
      },
    },
    {
      relation: 'before',
      event: 'second-advent',
      by: EGW,
      note: 'Ellen White: the voice of God declares the day and hour of Jesus’ coming, and then the cloud appears.',
      quotes: [
        cite(
          'gc88',
          'GC88 640.2',
          EGW,
          'The voice of God is heard from Heaven, declaring the day and hour of Jesus’ coming, and delivering the everlasting covenant to his people.',
        ),
        cite(
          'gc88',
          'GC88 640.3',
          EGW,
          'Soon there appears in the east a small black cloud, about half the size of a man’s hand.',
        ),
      ],
      reading: {
        first: 'The voice of God is heard from Heaven',
        carries: 'soon',
        second: 'a small black cloud',
      },
    },
  ],
  scriptures: [
    { ref: 'Revelation 16:17', text: 'It is done.' },
    {
      ref: 'Joel 3:16',
      text: 'The LORD also shall roar out of Zion, and utter his voice from Jerusalem; and the heavens and the earth shall shake',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 636.2',
      EGW,
      'It is at midnight that God manifests his power for the deliverance of his people.',
    ),
    cite(
      'gc88',
      'GC88 636.2',
      EGW,
      'whence comes the voice of God like the sound of many waters, saying, “It is done.”',
    ),
    cite(
      'gc88',
      'GC88 640.2',
      EGW,
      'The voice of God is heard from Heaven, declaring the day and hour of Jesus’ coming, and delivering the everlasting covenant to his people.',
    ),
    cite(
      'ew',
      'EW 34.1',
      EGW,
      'And as God spoke the day and the hour of Jesus’ coming and delivered the everlasting covenant to His people',
    ),
  ],
  growsFrom: ['woe-3'],
  depth: {
    line: 'Under the seventh plague God’s voice says “It is done,” declares the day and hour of Jesus’ coming, and delivers his people.',
    paragraph:
      'Ellen White saw the deliverance at midnight: the voice of God like many waters says “It is done,” and declares the day and hour of Jesus’ coming. This is the only naming of the day she records, and it is God’s, not a reckoning; see the questions.',
    argument: [
      'Ellen White: it is at midnight that God manifests his power for the deliverance of his people (GC88 636.2).',
      'The voice of God is heard from Heaven, declaring the day and hour of Jesus’ coming (GC88 640.2); the same in her first vision (EW 34.1).',
    ],
  },
};

/** Daniel 12:2: some righteous and some wicked raised before the advent. */
export const specialResurrection: ToComeEvent = {
  id: 'special-resurrection',
  title: 'The special resurrection',
  order: 17,
  names: [
    'the resurrection brought to view in the verse before us',
    'gives up some of those who have slumbered',
    'come forth from the tomb glorified',
    'They are raised',
    'the grave yields up a part of its dead',
  ],
  lines: [
    {
      line: 'church',
      note: 'Ellen White: those who died in the faith of the third angel’s message come forth glorified.',
      quotes: [
        cite(
          'gc88',
          'GC88 637.1',
          EGW,
          'All who have died in the faith of the third angel’s message come forth from the tomb glorified',
        ),
      ],
    },
    {
      line: 'world',
      note: 'Smith: many of both righteous and wicked come up together.',
      quotes: [
        cite(
          'dar',
          'DAR 298.2',
          SMITH,
          'But in the resurrection brought to view in the verse before us, many of both righteous and wicked come up together.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'before',
      event: 'second-advent',
      by: HASKELL,
      note: 'Haskell: just before his second coming the earth gives up some of its dead.',
      quotes: [
        cite(
          'sdp',
          'SDP 254.2',
          HASKELL,
          'So just before his second coming the earth gives up some of those who have slumbered in its bosom.',
        ),
      ],
      reading: {
        first: 'gives up some of those who have slumbered',
        carries: 'just before',
        second: 'his second coming',
      },
    },
    {
      relation: 'during',
      event: 'voice-of-god',
      by: EGW,
      note: 'Ellen White: they come forth to hear God’s covenant of peace.',
      quotes: [
        cite(
          'gc88',
          'GC88 637.1',
          EGW,
          'All who have died in the faith of the third angel’s message come forth from the tomb glorified, to hear God’s covenant of peace',
        ),
      ],
      reading: {
        first: 'come forth from the tomb glorified',
        carries: 'to hear',
        second: 'God’s covenant of peace',
      },
    },
    {
      relation: 'during',
      event: 'sixth-plague',
      by: LOUGHBOROUGH,
      note: 'Loughborough: they are raised under the sixth plague.',
      quotes: [
        cite(
          'qsm',
          'QSM 29.1',
          LOUGHBOROUGH,
          'They are raised under the sixth plague, and see the final outpouring of God’s judgments under the seventh plague',
        ),
      ],
      reading: { first: 'They are raised', carries: 'raised under', second: 'the sixth plague' },
    },
    {
      relation: 'after',
      event: 'sixth-plague',
      by: HASKELL,
      note: 'Haskell: the grave yields up a part of its dead while the seventh plague is falling.',
      quotes: [
        cite(
          'sdp',
          'SDP 254.1',
          HASKELL,
          'for upon the wicked the seventh plague is falling, and from it none escape.',
        ),
        cite(
          'sdp',
          'SDP 254.1',
          HASKELL,
          'Then it is that the grave yields up a part of its dead.',
        ),
      ],
      reading: {
        first: 'the seventh plague',
        carries: 'Then it is that',
        second: 'the grave yields up a part of its dead',
      },
    },
  ],
  differs: [
    {
      event: 'sixth-plague',
      note: 'Loughborough has them raised under the sixth plague; Haskell has the grave yield up its dead as the seventh plague is falling.',
      sides: [
        {
          relation: 'during',
          quote: cite(
            'qsm',
            'QSM 29.1',
            LOUGHBOROUGH,
            'They are raised under the sixth plague, and see the final outpouring of God’s judgments under the seventh plague',
          ),
        },
        {
          relation: 'after',
          quote: cite(
            'sdp',
            'SDP 254.1',
            HASKELL,
            'Then it is that the grave yields up a part of its dead.',
          ),
        },
      ],
    },
  ],
  scriptures: [
    {
      ref: 'Daniel 12:2',
      text: 'And many of them that sleep in the dust of the earth shall awake, some to everlasting life, and some to shame [and] everlasting contempt.',
    },
    { ref: 'Revelation 1:7', text: 'and they [also] which pierced him' },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 637.1',
      EGW,
      'All who have died in the faith of the third angel’s message come forth from the tomb glorified',
    ),
    cite(
      'dar',
      'DAR 298.2',
      SMITH,
      'But in the resurrection brought to view in the verse before us, many of both righteous and wicked come up together.',
    ),
    cite('sdp', 'SDP 254.1', HASKELL, 'Then it is that the grave yields up a part of its dead.'),
    cite(
      'sdp',
      'SDP 254.2',
      HASKELL,
      'So just before his second coming the earth gives up some of those who have slumbered in its bosom.',
    ),
  ],
  growsFrom: ['daniel-twelve'],
  depth: {
    line: '“Many of them that sleep in the dust” awake, some to life and some to contempt, to see him come.',
    paragraph:
      'Smith: Daniel 12:2 is neither the first resurrection, of the righteous only, nor the second, of the wicked only, since many of both rise together. Ellen White: those who died in the faith of the third angel’s message rise glorified, and those who pierced him rise to see him come.',
    argument: [
      'Uriah Smith: in this resurrection many of both righteous and wicked come up together (DAR 298.2).',
      'Ellen White: all who have died in the faith of the third angel’s message come forth glorified (GC88 637.1).',
      'Haskell: the grave yields up a part of its dead, just before his second coming (SDP 254.1, 254.2).',
    ],
  },
};

/** Christ comes on the white cloud: the harvest of the 1850 chart. */
export const secondAdvent: ToComeEvent = {
  id: 'second-advent',
  title: 'The second coming of Christ',
  order: 18,
  names: [
    'He comes to the earth to gather His people',
    'the second coming of Christ',
    'the second advent of the Lord',
    'the Saviour’s advent',
    'he returns personally to this earth',
    'a small black cloud',
    'his second coming',
    'their Lord in the air',
    'the coming of Christ',
  ],
  lines: [
    {
      line: 'church',
      note: 'Haskell: he comes to gather his people.',
      quotes: [
        cite(
          'cis',
          'CIS 242.3',
          HASKELL,
          'When Christ leaves the heavenly sanctuary, it will be but a short time until He comes to the earth to gather His people.',
        ),
      ],
    },
    {
      line: 'world',
      note: 'Smith: it is literal, personal, visible, resulting in destruction to all his foes.',
      quotes: [
        cite(
          'dar',
          'DAR 609.4',
          SMITH,
          'the second coming of Christ is a future, definite event, literal, personal, visible, resulting in destruction to all his foes, and everlasting life to all his people!',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'michael-stands-up',
      by: SMITH,
      note: 'Smith: Michael stands up some length of time before he returns.',
      quotes: [
        cite(
          'dar',
          'DAR 296.1',
          SMITH,
          'he thus stands up, or takes the kingdom, marking the introduction of this decisive period in human history, for some length of time before he returns personally to this earth.',
        ),
      ],
      reading: {
        first: 'he thus stands up',
        carries: 'before',
        second: 'he returns personally to this earth',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 14:14',
      text: 'behold a white cloud, and upon the cloud [one] sat like unto the Son of man',
    },
    {
      ref: '1 Thessalonians 4:16',
      text: 'For the Lord himself shall descend from heaven with a shout',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 640.3',
      EGW,
      'Soon there appears in the east a small black cloud, about half the size of a man’s hand.',
    ),
    cite(
      'gc88',
      'GC88 640.3',
      EGW,
      'The people of God know this to be the sign of the Son of man.',
    ),
    cite(
      'dar',
      'DAR 609.4',
      SMITH,
      'the second coming of Christ is a future, definite event, literal, personal, visible, resulting in destruction to all his foes, and everlasting life to all his people!',
    ),
    cite(
      'cis',
      'CIS 242.3',
      HASKELL,
      'When Christ leaves the heavenly sanctuary, it will be but a short time until He comes to the earth to gather His people.',
    ),
  ],
  growsFrom: ['harvest', 'stone-kingdom', 'trumpet-7'],
  depth: {
    line: 'A small black cloud grows into the great white cloud: the Son of man comes, literal, personal, visible.',
    paragraph:
      'The pioneers did not reckon its day after 1844. Ellen White: the cloud appears after the voice of God; Smith: a future, definite event, literal, personal, visible; Haskell: a short time after Christ leaves the sanctuary he comes to gather his people. On its day, see the questions.',
    argument: [
      'Ellen White: soon there appears in the east a small black cloud, the sign of the Son of man (GC88 640.3).',
      'Uriah Smith: the second coming is a future, definite event, literal, personal, visible (DAR 609.4).',
      'Haskell: when Christ leaves the heavenly sanctuary, it will be but a short time until he comes (CIS 242.3).',
    ],
  },
};

/** The righteous dead raised and the living changed, caught up together. */
export const firstResurrection: ToComeEvent = {
  id: 'first-resurrection',
  title: 'The first resurrection and the translation of the living',
  order: 19,
  names: [
    'the first resurrection',
    'with the risen saints are caught up',
    'his people to the city of God',
    'they have been changed to immortality',
  ],
  lines: [
    {
      line: 'church',
      note: 'Ellen White: the living are made immortal and caught up with the risen saints.',
      quotes: [
        cite(
          'gc88',
          'GC88 645.1',
          EGW,
          'now they are made immortal, and with the risen saints are caught up to meet their Lord in the air.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'during',
      event: 'second-advent',
      by: EGW,
      note: 'Ellen White: at his coming the living are changed and caught up with the risen saints.',
      quotes: [
        cite(
          'gc88',
          'GC88 645.1',
          EGW,
          'now they are made immortal, and with the risen saints are caught up to meet their Lord in the air.',
        ),
      ],
      reading: {
        first: 'with the risen saints are caught up',
        carries: 'to meet',
        second: 'their Lord in the air',
      },
    },
  ],
  scriptures: [
    {
      ref: '1 Thessalonians 4:17',
      text: 'shall be caught up together with them in the clouds, to meet the Lord in the air',
    },
    {
      ref: '1 Corinthians 15:52',
      text: 'In a moment, in the twinkling of an eye, at the last trump',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 645.1',
      EGW,
      'The living righteous are changed “in a moment, in the twinkling of an eye.”',
    ),
    cite(
      'gc88',
      'GC88 645.1',
      EGW,
      'now they are made immortal, and with the risen saints are caught up to meet their Lord in the air.',
    ),
    cite(
      'dar',
      'DAR 298.1',
      SMITH,
      'first, of the righteous exclusively, at the coming of Christ; secondly, of the wicked exclusively, a thousand years thereafter.',
    ),
  ],
  growsFrom: ['harvest', 'trumpet-7'],
  depth: {
    line: 'The righteous dead rise; the living are changed in a moment, and all are caught up to meet the Lord.',
    paragraph:
      'Smith: the resurrection comes in two divisions, the righteous at the coming of Christ and the wicked a thousand years after. Ellen White: the living righteous are made immortal and caught up with the risen saints.',
    argument: [
      'Uriah Smith: first of the righteous exclusively, at the coming of Christ; secondly of the wicked exclusively, a thousand years thereafter (DAR 298.1).',
      'Ellen White: the living righteous are changed in a moment and caught up with the risen saints (GC88 645.1).',
    ],
  },
};

/** At his coming the living wicked die and the earth is emptied. */
export const earthDesolate: ToComeEvent = {
  id: 'earth-desolate',
  title: 'The wicked slain and the earth left desolate',
  order: 20,
  names: [
    'the wicked are blotted from the face of the whole earth',
    'the earth is emptied of its inhabitants',
    'there are none remaining',
    'the earth lies desolate',
  ],
  lines: [
    {
      line: 'world',
      note: 'Ellen White: the wicked are blotted from the face of the whole earth.',
      quotes: [
        cite(
          'gc88',
          'GC88 657.1',
          EGW,
          'At the coming of Christ the wicked are blotted from the face of the whole earth',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'during',
      event: 'second-advent',
      by: EGW,
      note: 'Ellen White: at the coming of Christ the wicked are blotted from the face of the earth.',
      quotes: [
        cite(
          'gc88',
          'GC88 657.1',
          EGW,
          'At the coming of Christ the wicked are blotted from the face of the whole earth',
        ),
      ],
      reading: {
        first: 'the wicked are blotted from the face of the whole earth',
        carries: 'at',
        second: 'the coming of Christ',
      },
    },
    {
      relation: 'after',
      event: 'first-resurrection',
      by: EGW,
      note: 'Ellen White: Christ takes his people to the city of God, and the earth is emptied of its inhabitants.',
      quotes: [
        cite(
          'gc88',
          'GC88 657.1',
          EGW,
          'Christ takes his people to the city of God, and the earth is emptied of its inhabitants.',
        ),
      ],
      reading: {
        first: 'his people to the city of God',
        carries: 'takes',
        second: 'the earth is emptied of its inhabitants',
      },
    },
  ],
  scriptures: [
    { ref: '2 Thessalonians 2:8', text: 'shall destroy with the brightness of his coming' },
    { ref: 'Jeremiah 4:23', text: 'I beheld the earth, and, lo, [it was] without form, and void' },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 657.1',
      EGW,
      'At the coming of Christ the wicked are blotted from the face of the whole earth',
    ),
    cite(
      'gc88',
      'GC88 657.1',
      EGW,
      'Christ takes his people to the city of God, and the earth is emptied of its inhabitants.',
    ),
    cite(
      'dar',
      'DAR 696.2',
      SMITH,
      'the saints are with Christ in heaven during the thousand years while the earth lies desolate',
    ),
  ],
  growsFrom: ['harvest'],
  depth: {
    line: 'The living wicked are slain by the brightness of his coming; the saints go to the city of God and the earth lies empty.',
    paragraph:
      'Ellen White and Smith agree: Christ takes his people to heaven for the thousand years while the earth lies desolate, against the teaching of a world converted or reigned over on earth in that time.',
    argument: [
      'Ellen White: Christ takes his people to the city of God, and the earth is emptied of its inhabitants (GC88 657.1).',
      'Uriah Smith: the saints are with Christ in heaven during the thousand years while the earth lies desolate (DAR 696.2).',
    ],
  },
};
