import type { ToComeEvent } from '../../schema.ts';
import { cite, EGW } from '../cite.ts';
import { ANDREWS, SMITH } from './names.ts';
import { MOUNT_OF_OLIVES } from './places.ts';

/** Satan confined to the desolate earth with no one to deceive. */
export const satanBound: ToComeEvent = {
  id: 'satan-bound',
  title: 'Satan bound a thousand years',
  order: 21,
  names: [
    'the home of Satan with his evil angels',
    'he is bound',
    'deprived of his power',
    'Satan is passing his thousand years',
  ],
  lines: [
    {
      line: 'satan',
      note: 'Ellen White: the empty earth is the home of Satan with his evil angels.',
      quotes: [
        cite(
          'gc88',
          'GC88 659.1',
          EGW,
          'Here is to be the home of Satan with his evil angels for a thousand years.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'earth-desolate',
      by: EGW,
      note: 'Ellen White: he is bound in this sense, that none remain on whom he can exercise his power.',
      quotes: [
        cite(
          'gc88',
          'GC88 659.1',
          EGW,
          'It is in this sense that he is bound; there are none remaining, upon whom he can exercise his power.',
        ),
      ],
      reading: {
        first: 'there are none remaining',
        carries: 'in this sense',
        second: 'he is bound',
      },
    },
  ],
  scriptures: [{ ref: 'Revelation 20:2', text: 'and bound him a thousand years' }],
  quotes: [
    cite(
      'gc88',
      'GC88 659.1',
      EGW,
      'Here is to be the home of Satan with his evil angels for a thousand years.',
    ),
  ],
  growsFrom: ['dragon'],
  depth: {
    line: 'The dragon is bound a thousand years: shut up to an empty earth with none to deceive.',
    paragraph:
      'Ellen White reads the chain as circumstance: limited to the desolate earth, with none left on whom to work, Satan is bound.',
    argument: [
      'Ellen White: here is to be the home of Satan with his evil angels for a thousand years (GC88 659.1).',
    ],
  },
};

/** The judgment given to the saints in heaven. */
export const millennialJudgment: ToComeEvent = {
  id: 'millennial-judgment',
  title: 'The saints judge the wicked during the thousand years',
  order: 22,
  names: [
    'evil angels are judged',
    'sit in judgment upon the wicked',
    'the examination of the cases of all wicked men',
    'the saints are with Christ in heaven',
    'the judgment written',
    'This work being accomplished',
    'that work of judgment',
  ],
  lines: [
    {
      line: 'heaven',
      note: 'Smith: the saints are with Christ in heaven during the thousand years.',
      quotes: [
        cite(
          'dar',
          'DAR 696.2',
          SMITH,
          'the saints are with Christ in heaven during the thousand years while the earth lies desolate',
        ),
      ],
    },
    {
      line: 'church',
      note: 'Ellen White: Satan and evil angels are judged by Christ and his people.',
      quotes: [
        cite(
          'gc88',
          'GC88 661.1',
          EGW,
          'Satan also and evil angels are judged by Christ and his people.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'first-resurrection',
      by: ANDREWS,
      note: 'Andrews: the saints judge only after they are changed to immortality.',
      quotes: [
        cite(
          'jeo',
          'JEO 7.1',
          ANDREWS,
          'They are to take part in the examination of the cases of all wicked men and fallen angels.',
        ),
        cite(
          'jeo',
          'JEO 7.1',
          ANDREWS,
          'But this is not to be till they have been changed to immortality, and exalted to thrones of glory.',
        ),
      ],
      reading: {
        first: 'they have been changed to immortality',
        carries: 'not to be till',
        second: 'the examination of the cases of all wicked men',
      },
    },
    {
      relation: 'after',
      event: 'investigative-judgment',
      by: ANDREWS,
      note: 'Andrews: the righteous pass the judgment before they judge the wicked.',
      quotes: [
        cite(
          'jeo',
          'JEO 6.1',
          ANDREWS,
          'the judgment must pass upon the righteous before they can sit in judgment upon the wicked.',
        ),
      ],
      reading: {
        first: 'the judgment must pass upon the righteous',
        carries: 'before',
        second: 'sit in judgment upon the wicked',
      },
    },
    {
      relation: 'during',
      event: 'earth-desolate',
      by: SMITH,
      note: 'Smith: the saints are with Christ in heaven during the thousand years while the earth lies desolate.',
      quotes: [
        cite(
          'dar',
          'DAR 696.2',
          SMITH,
          'the saints are with Christ in heaven during the thousand years while the earth lies desolate',
        ),
      ],
      reading: {
        first: 'the saints are with Christ in heaven',
        carries: 'during the thousand years while',
        second: 'the earth lies desolate',
      },
    },
    {
      relation: 'at the same time',
      event: 'satan-bound',
      by: SMITH,
      note: 'Smith: while Satan passes his thousand years bound upon the desolate earth, the saints accomplish that work of judgment.',
      quotes: [
        cite(
          'sttd',
          'STTHD 320.2',
          SMITH,
          'While Satan is passing his thousand years upon this desolate earth, bound',
        ),
        cite(
          'sttd',
          'STTHD 320.2',
          SMITH,
          'the saints are accomplishing that work of judgment which they perform in connection with Christ in Heaven',
        ),
      ],
      reading: {
        first: 'Satan is passing his thousand years',
        carries: 'while',
        second: 'that work of judgment',
      },
    },
  ],
  scriptures: [
    { ref: 'Revelation 20:4', text: 'and judgment was given unto them' },
    { ref: '1 Corinthians 6:3', text: 'Know ye not that we shall judge angels?' },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 661.1',
      EGW,
      'Satan also and evil angels are judged by Christ and his people.',
    ),
    cite(
      'jeo',
      'JEO 6.1',
      ANDREWS,
      'the judgment must pass upon the righteous before they can sit in judgment upon the wicked.',
    ),
    cite(
      'jeo',
      'JEO 7.1',
      ANDREWS,
      'But this is not to be till they have been changed to immortality, and exalted to thrones of glory.',
    ),
  ],
  growsFrom: ['trumpet-7'],
  depth: {
    line: 'Thrones are set and judgment is given to the saints: they judge the wicked and the fallen angels.',
    paragraph:
      'Andrews sets the order of the judgment: the righteous first, in the investigative judgment; then, made immortal, they sit in judgment on wicked men and angels. Ellen White: Satan and evil angels are judged by Christ and his people.',
    argument: [
      'J. N. Andrews: the judgment must pass upon the righteous before they can sit in judgment upon the wicked (JEO 6.1), and not till they are changed to immortality (JEO 7.1).',
      'Ellen White: Satan also and evil angels are judged by Christ and his people (GC88 661.1).',
    ],
  },
};

/** The wicked dead raised at the end of the thousand years. */
export const secondResurrection: ToComeEvent = {
  id: 'second-resurrection',
  title: 'The second resurrection',
  order: 23,
  names: [
    'the wicked will be raised from the dead',
    'he bids the wicked dead arise',
    'the wicked dead are raised',
  ],
  lines: [
    {
      line: 'world',
      note: 'Ellen White: the wicked dead arise to receive their doom.',
      quotes: [
        cite(
          'gc88',
          'GC88 662.1',
          EGW,
          'As he descends in terrific majesty, he bids the wicked dead arise to receive their doom.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'millennial-judgment',
      by: EGW,
      note: 'Ellen White: at the close of the thousand years the wicked are raised for the execution of “the judgment written.”',
      quotes: [
        cite(
          'gc88',
          'GC88 661.2',
          EGW,
          'At the close of the thousand years the second resurrection will take place.',
        ),
        cite(
          'gc88',
          'GC88 661.2',
          EGW,
          'Then the wicked will be raised from the dead, and appear before God for the execution of “the judgment written.”',
        ),
      ],
      reading: {
        first: 'the judgment written',
        carries: 'for the execution of',
        second: 'the wicked will be raised from the dead',
      },
    },
    {
      relation: 'at the same time',
      event: 'holy-city-descends',
      by: EGW,
      note: 'Ellen White: as he descends, he bids the wicked dead arise.',
      quotes: [
        cite(
          'gc88',
          'GC88 662.1',
          EGW,
          'As he descends in terrific majesty, he bids the wicked dead arise to receive their doom.',
        ),
      ],
      reading: {
        first: 'he bids the wicked dead arise',
        carries: 'as',
        second: 'he descends in terrific majesty',
      },
    },
    {
      relation: 'after',
      event: 'satan-bound',
      by: EGW,
      note: 'Ellen White: Satan was deprived of his power; but as the wicked dead are raised his hopes revive.',
      quotes: [
        cite(
          'gc88',
          'GC88 663.1',
          EGW,
          'While deprived of his power, and cut off from his work of deception, the prince of evil was miserable and dejected',
        ),
        cite(
          'gc88',
          'GC88 663.1',
          EGW,
          'but as the wicked dead are raised, and he sees the vast multitudes upon his side, his hopes revive',
        ),
      ],
      reading: {
        first: 'deprived of his power',
        carries: 'but as',
        second: 'the wicked dead are raised',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 20:5',
      text: 'But the rest of the dead lived not again until the thousand years were finished.',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 661.2',
      EGW,
      'At the close of the thousand years the second resurrection will take place.',
    ),
    cite(
      'gc88',
      'GC88 662.1',
      EGW,
      'As he descends in terrific majesty, he bids the wicked dead arise to receive their doom.',
    ),
    cite(
      'dar',
      'DAR 298.1',
      SMITH,
      'first, of the righteous exclusively, at the coming of Christ; secondly, of the wicked exclusively, a thousand years thereafter.',
    ),
  ],
  growsFrom: [],
  depth: {
    line: '“The rest of the dead lived not again until the thousand years were finished”: then the wicked rise.',
    paragraph:
      'Ellen White: at the close of the thousand years Christ returns with the redeemed, and the wicked dead arise to receive their doom, with the same spirit of rebellion. Smith: the second division of the resurrection, of the wicked only.',
    argument: [
      'Ellen White: at the close of the thousand years the second resurrection will take place (GC88 661.2); he bids the wicked dead arise (GC88 662.1).',
      'Uriah Smith: the wicked exclusively, a thousand years after the first (DAR 298.1).',
    ],
  },
};

/** Christ returns with the saints and the New Jerusalem settles on the earth. */
export const holyCityDescends: ToComeEvent = {
  id: 'holy-city-descends',
  title: 'The holy city comes down',
  order: 24,
  names: [
    'the New Jerusalem, in its dazzling splendor',
    'he descends in terrific majesty',
    'come down out of Heaven',
    'the city come down',
  ],
  lines: [
    {
      line: 'heaven',
      note: 'Ellen White: the New Jerusalem comes down out of Heaven.',
      quotes: [
        cite(
          'gc88',
          'GC88 662.3',
          EGW,
          'As the New Jerusalem, in its dazzling splendor, comes down out of Heaven, it rests upon the place purified and made ready to receive it',
        ),
      ],
    },
  ],
  places: [
    {
      note: 'Ellen White: Christ descends upon the Mount of Olives.',
      quotes: [cite('gc88', 'GC88 662.3', EGW, 'Christ descends upon the Mount of Olives')],
      at: MOUNT_OF_OLIVES,
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'millennial-judgment',
      by: SMITH,
      note: 'Smith: the work of judgment accomplished, the thousand years expire; the holy city has then come down out of Heaven.',
      quotes: [
        cite(
          'sttd',
          'STTHD 320.3',
          SMITH,
          'This work being accomplished, the thousand years expire',
        ),
        cite('sttd', 'STTHD 320.3', SMITH, 'the holy city, which has then come down out of Heaven'),
      ],
      reading: {
        first: 'This work being accomplished',
        carries: 'then',
        second: 'come down out of Heaven',
      },
    },
    {
      relation: 'after',
      event: 'satan-bound',
      by: SMITH,
      note: 'Smith: Satan passes his thousand years bound; the holy city has come down when they expire.',
      quotes: [
        cite(
          'sttd',
          'STTHD 320.2',
          SMITH,
          'While Satan is passing his thousand years upon this desolate earth, bound',
        ),
        cite('sttd', 'STTHD 320.3', SMITH, 'the holy city, which has then come down out of Heaven'),
      ],
      reading: {
        first: 'Satan is passing his thousand years',
        carries: 'then',
        second: 'come down out of Heaven',
      },
    },
  ],
  scriptures: [
    { ref: 'Revelation 21:2', text: 'coming down from God out of heaven' },
    {
      ref: 'Zechariah 14:4',
      text: 'And his feet shall stand in that day upon the mount of Olives',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 662.1',
      EGW,
      'At the close of the thousand years, Christ again returns to the earth.',
    ),
    cite(
      'gc88',
      'GC88 662.3',
      EGW,
      'As the New Jerusalem, in its dazzling splendor, comes down out of Heaven, it rests upon the place purified and made ready to receive it',
    ),
    cite(
      'dar',
      'DAR 696.2',
      SMITH,
      'the saints and the city come down, and the wicked dead are raised and come up against it',
    ),
  ],
  growsFrom: [],
  depth: {
    line: 'At the close of the thousand years Christ returns, and the New Jerusalem comes down from God.',
    paragraph:
      'Ellen White: Christ descends on the Mount of Olives; the New Jerusalem comes down and rests on the place made ready. Smith: the saints and the city come down, and the wicked dead are raised and come up against it.',
    argument: [
      'Ellen White: at the close of the thousand years, Christ again returns (GC88 662.1); the New Jerusalem rests upon the place made ready (GC88 662.3).',
      'Uriah Smith: the saints and the city come down (DAR 696.2).',
    ],
  },
};

/** Gog and Magog: the raised wicked marshalled against the beloved city. */
export const lastAssault: ToComeEvent = {
  id: 'last-assault',
  title: 'Satan’s last assault on the city',
  order: 25,
  names: [
    'a last mighty struggle',
    'he determines not to yield the great controversy',
    'come up against it',
  ],
  lines: [
    {
      line: 'satan',
      note: 'Ellen White: Satan prepares for a last mighty struggle for the supremacy.',
      quotes: [
        cite(
          'gc88',
          'GC88 663.1',
          EGW,
          'Now Satan prepares for a last mighty struggle for the supremacy.',
        ),
      ],
    },
    {
      line: 'world',
      note: 'Smith: the wicked dead come up against the city.',
      quotes: [
        cite(
          'dar',
          'DAR 696.2',
          SMITH,
          'the saints and the city come down, and the wicked dead are raised and come up against it',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'second-resurrection',
      by: EGW,
      note: 'Ellen White: as the wicked dead are raised, Satan’s hopes revive.',
      quotes: [
        cite(
          'gc88',
          'GC88 663.1',
          EGW,
          'but as the wicked dead are raised, and he sees the vast multitudes upon his side, his hopes revive, and he determines not to yield the great controversy.',
        ),
      ],
      reading: {
        first: 'the wicked dead are raised',
        carries: 'his hopes revive',
        second: 'he determines not to yield the great controversy',
      },
    },
    {
      relation: 'after',
      event: 'holy-city-descends',
      by: SMITH,
      note: 'Smith: the city comes down, and the wicked dead come up against it.',
      quotes: [
        cite(
          'dar',
          'DAR 696.2',
          SMITH,
          'the saints and the city come down, and the wicked dead are raised and come up against it',
        ),
      ],
      reading: {
        first: 'the city come down',
        carries: 'are raised and',
        second: 'come up against it',
      },
    },
  ],
  scriptures: [
    { ref: 'Revelation 20:8', text: 'to gather them together to battle' },
    {
      ref: 'Revelation 20:9',
      text: 'and compassed the camp of the saints about, and the beloved city: and fire came down from God out of heaven, and devoured them.',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 663.1',
      EGW,
      'Now Satan prepares for a last mighty struggle for the supremacy.',
    ),
    cite(
      'dar',
      'DAR 696.2',
      SMITH,
      'the saints and the city come down, and the wicked dead are raised and come up against it',
    ),
  ],
  growsFrom: ['dragon'],
  depth: {
    line: 'Loosed among the raised wicked, Satan marshals them against the camp of the saints and the beloved city.',
    paragraph:
      'Ellen White: seeing the multitudes on his side, Satan prepares a last mighty struggle for the supremacy. Smith: the wicked dead are raised and come up against the city.',
    argument: [
      'Ellen White: now Satan prepares for a last mighty struggle for the supremacy (GC88 663.1).',
      'Uriah Smith: the wicked dead are raised and come up against it (DAR 696.2).',
    ],
  },
};

/** The judgment executed: the books opened before all the lost. */
export const greatWhiteThrone: ToComeEvent = {
  id: 'great-white-throne',
  title: 'The great white throne',
  order: 26,
  names: ['the books of record are opened', 'receive their judgment'],
  lines: [
    {
      line: 'world',
      note: 'Ellen White: the wicked are conscious of every sin which they have ever committed.',
      quotes: [
        cite(
          'gc88',
          'GC88 666.1',
          EGW,
          'As soon as the books of record are opened, and the eye of Jesus looks upon the wicked, they are conscious of every sin which they have ever committed.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'last-assault',
      by: SMITH,
      note: 'Smith: the wicked dead come up against the city, and there receive their judgment.',
      quotes: [
        cite(
          'dar',
          'DAR 696.2',
          SMITH,
          'the wicked dead are raised and come up against it; that the latter there receive their judgment',
        ),
      ],
      reading: {
        first: 'come up against it',
        carries: 'the latter there',
        second: 'receive their judgment',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 20:12',
      text: 'and the dead were judged out of those things which were written in the books, according to their works.',
    },
  ],
  quotes: [
    cite(
      'gc88',
      'GC88 666.1',
      EGW,
      'As soon as the books of record are opened, and the eye of Jesus looks upon the wicked, they are conscious of every sin which they have ever committed.',
    ),
  ],
  growsFrom: [],
  depth: {
    line: 'The books are opened before the lost: each sees his own life and the cross above the throne.',
    paragraph:
      'Ellen White: as soon as the books of record are opened and the eye of Jesus looks on the wicked, they are conscious of every sin; the cross is revealed above the throne, and every knee bows.',
    argument: [
      'Ellen White: they are conscious of every sin which they have ever committed (GC88 666.1).',
    ],
  },
};

/** The second death: fire comes down from God out of heaven. */
export const fireDestroysWicked: ToComeEvent = {
  id: 'fire-destroys-wicked',
  title: 'Fire from God destroys the wicked',
  order: 27,
  names: [
    'The wicked receive their recompense',
    'Satan’s work of ruin is forever ended',
    'the purifying fires',
    'The fire that consumes the wicked',
  ],
  lines: [
    {
      line: 'world',
      note: 'Ellen White: the wicked receive their recompense in the earth.',
      quotes: [
        cite('gc88', 'GC88 673.1', EGW, 'The wicked receive their recompense in the earth.'),
      ],
    },
    {
      line: 'satan',
      note: 'Ellen White: Satan’s work of ruin is forever ended.',
      quotes: [cite('gc88', 'GC88 673.2', EGW, 'Satan’s work of ruin is forever ended.')],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'great-white-throne',
      by: SMITH,
      note: 'Smith: they receive their judgment, and purifying fires destroy them.',
      quotes: [
        cite(
          'dar',
          'DAR 696.2',
          SMITH,
          'that the latter there receive their judgment; and that from the purifying fires which destroy them',
        ),
      ],
      reading: {
        first: 'receive their judgment',
        carries: 'and that from',
        second: 'the purifying fires',
      },
    },
  ],
  scriptures: [
    {
      ref: 'Revelation 20:9',
      text: 'and compassed the camp of the saints about, and the beloved city: and fire came down from God out of heaven, and devoured them.',
    },
    { ref: 'Malachi 4:1', text: 'the day that cometh shall burn them up' },
    { ref: '2 Peter 3:10', text: 'the elements shall melt with fervent heat' },
  ],
  quotes: [
    cite('gc88', 'GC88 672.2', EGW, 'Fire comes down from God out of Heaven.'),
    cite('gc88', 'GC88 673.1', EGW, 'The wicked receive their recompense in the earth.'),
    cite('gc88', 'GC88 673.2', EGW, 'Satan’s work of ruin is forever ended.'),
    cite(
      'dar',
      'DAR 696.2',
      SMITH,
      'from the purifying fires which destroy them come forth the new heavens and the new earth',
    ),
  ],
  growsFrom: [],
  depth: {
    line: 'Fire comes down from God out of heaven: the wicked receive their recompense in the earth, and Satan’s work is ended.',
    paragraph:
      'Ellen White: the wicked receive their recompense in the earth, some as in a moment, some many days, all according to their deeds; Satan’s work of ruin is forever ended. Smith: from the purifying fires that destroy them come the new heavens and earth.',
    argument: [
      'Ellen White: fire comes down from God out of Heaven (GC88 672.2); the wicked receive their recompense in the earth (GC88 673.1).',
      'Satan’s work of ruin is forever ended (GC88 673.2).',
      'Uriah Smith: from the purifying fires which destroy them come forth the new heavens and the new earth (DAR 696.2).',
    ],
  },
};

/** The first dominion restored: the home of the saved. */
export const earthMadeNew: ToComeEvent = {
  id: 'earth-made-new',
  title: 'The earth made new',
  order: 28,
  names: [
    'the abode of the righteous throughout endless ages',
    'Every trace of the curse is swept away',
  ],
  lines: [
    {
      line: 'church',
      note: 'Smith: it is the abode of the righteous throughout endless ages.',
      quotes: [
        cite(
          'dar',
          'DAR 696.2',
          SMITH,
          'to be the abode of the righteous throughout endless ages.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'fire-destroys-wicked',
      by: EGW,
      note: 'Ellen White: the fire that consumes the wicked purifies the earth.',
      quotes: [
        cite('gc88', 'GC88 673.4', EGW, 'The fire that consumes the wicked purifies the earth.'),
        cite('gc88', 'GC88 673.4', EGW, 'Every trace of the curse is swept away.'),
      ],
      reading: {
        first: 'The fire that consumes the wicked',
        carries: 'purifies the earth',
        second: 'Every trace of the curse is swept away',
      },
    },
  ],
  scriptures: [
    { ref: 'Revelation 21:1', text: 'And I saw a new heaven and a new earth' },
    { ref: '2 Peter 3:13', text: 'new heavens and a new earth, wherein dwelleth righteousness.' },
  ],
  quotes: [
    cite('gc88', 'GC88 673.4', EGW, 'The fire that consumes the wicked purifies the earth.'),
    cite('gc88', 'GC88 673.4', EGW, 'Every trace of the curse is swept away.'),
    cite(
      'gc88',
      'GC88 674.2',
      EGW,
      'The earth originally given to man as his kingdom, betrayed by him into the hands of Satan, and so long held by the mighty foe, has been brought back',
    ),
    cite(
      'dar',
      'DAR 696.2',
      SMITH,
      'from the purifying fires which destroy them come forth the new heavens and the new earth',
    ),
    cite('dar', 'DAR 696.2', SMITH, 'to be the abode of the righteous throughout endless ages.'),
  ],
  growsFrom: ['stone-kingdom'],
  depth: {
    line: 'A new heaven and a new earth: the dominion Adam lost is given back, and the curse is gone.',
    paragraph:
      'The stone of Daniel 2 becomes a mountain and fills the whole earth. Ellen White: the fire that consumes the wicked purifies the earth; every trace of the curse is swept away, and the earth Satan held is brought back. Smith: the new earth is the abode of the righteous through endless ages.',
    argument: [
      'Ellen White: the fire that consumes the wicked purifies the earth; every trace of the curse is swept away (GC88 673.4).',
      'The earth betrayed into the hands of Satan has been brought back (GC88 674.2).',
      'Uriah Smith: the new heavens and the new earth, the abode of the righteous (DAR 696.2).',
    ],
  },
};
