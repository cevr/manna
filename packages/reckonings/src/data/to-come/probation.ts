import type { ToComeEvent } from '../../schema.ts';
import { cite, EDSON, EGW, review } from '../cite.ts';
import {
  ANDREWS,
  BATES,
  COMMITTEE,
  COTTRELL,
  HASKELL,
  JAMES_WHITE,
  JONES,
  J_H_WAGGONER,
  NICOLA,
  SMITH,
} from './names.ts';
import { CONSTANTINOPLE, JERUSALEM, PALESTINE, UNITED_STATES } from './places.ts';

/** The judgment that opened when the 2300 days ended, and runs until probation closes. */
export const investigativeJudgment: ToComeEvent = {
  id: 'investigative-judgment',
  title: 'The investigative judgment in the most holy place',
  order: 1,
  names: [
    'Christ ministers in the most holy place',
    'the decision of the investigative judgment',
    'the investigative judgment began',
    'the only cases considered',
    'The work of the investigative Judgment',
    'the judgment must pass upon the righteous',
    'The judgment work',
    'the hour of his judgment',
    'his intercession in the sanctuary above',
    'His work in the sanctuary',
  ],
  lines: [
    {
      line: 'heaven',
      by: HASKELL,
      note: 'It began before the throne of God, in the most holy apartment.',
      quotes: [
        cite(
          'ssp',
          'SSP 267.1',
          HASKELL,
          'At that time, Christ entered into the most holy apartment, where the investigative judgment began before the throne of God.',
        ),
      ],
    },
    {
      line: 'church',
      by: EGW,
      note: 'Only the professed people of God are considered.',
      quotes: [
        cite(
          'gc88',
          'GC88 480.1',
          EGW,
          'the only cases considered are those of the professed people of God.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'before',
      event: 'michael-stands-up',
      by: ANDREWS,
      note: 'When the people of God have passed the investigative judgment, they are prepared for the standing up of Michael.',
      quotes: [
        cite(
          'jeo',
          'JEO 35.1',
          ANDREWS,
          'the people of God have thus passed the decision of the investigative judgment',
        ),
        cite(
          'jeo',
          'JEO 35.1',
          ANDREWS,
          'they are prepared for the standing up of Michael to deliver his people',
        ),
      ],
      reading: {
        first: 'the decision of the investigative judgment',
        carries: 'they are prepared for',
        second: 'the standing up of Michael',
      },
    },
    {
      relation: 'before',
      event: 'second-advent',
      by: EGW,
      note: 'The judgment and the blotting out of sins are finished before the Lord comes.',
      quotes: [
        cite(
          'gc88',
          'GC88 485.2',
          EGW,
          'The work of the investigative Judgment and the blotting out of sins is to be accomplished before the second advent of the Lord.',
        ),
      ],
      reading: {
        first: 'The work of the investigative Judgment',
        carries: 'before',
        second: 'the second advent of the Lord',
      },
    },
    {
      relation: 'before',
      event: 'millennial-judgment',
      by: ANDREWS,
      note: 'The righteous pass the judgment before they sit in judgment on the wicked.',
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
      relation: 'before',
      event: 'close-of-probation',
      by: HASKELL,
      note: 'The judgment continues until the sealing angel reports his work accomplished; then probation is closed.',
      quotes: [
        cite(
          'ssp',
          'SSP 267.1',
          HASKELL,
          'The judgment work continues until the sealing angel returns from the earth with the words that his work has been accomplished.',
        ),
        cite('ssp', 'SSP 267.2', HASKELL, 'Probation is closed.'),
      ],
      reading: {
        first: 'The judgment work',
        carries: 'continues until',
        second: 'Probation is closed',
      },
    },
    {
      relation: 'order not stated',
      event: 'shaking',
      by: EGW,
      note: 'We are now living in the great day of atonement. The shaking is not named here, and no one passage was found that sets the two in order.',
      quotes: [cite('gc88', 'GC88 490.1', EGW, 'We are now living in the great day of atonement.')],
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
    cite(
      'ssp',
      'SSP 267.1',
      HASKELL,
      'At that time, Christ entered into the most holy apartment, where the investigative judgment began before the throne of God.',
    ),
    cite(
      'gc88',
      'GC88 480.1',
      EGW,
      'the only cases considered are those of the professed people of God.',
    ),
  ],
  growsFrom: ['twenty-three-hundred', '2300-snow', 'most-holy', 'first-angel', 'trumpet-7'],
  depth: {
    line: 'At the end of the 2300 days Christ entered the most holy place, and the judgment of his people began; it is running still.',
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
  order: 4,
  names: [
    'the sealing time',
    'securing the seal of the living God',
    'receiving the seal of God',
    'the living righteous will receive the seal of God',
    'the servants of God are sealed',
    'sealed must now stand wholly by faith',
    'they will be sealed with the seal',
    'The sealing',
    'the saints will be sealed',
    'the sealing of the 144,000',
    'The sealing angel goes through Jerusalem',
    'the seal of the living God',
    'the sealing angel',
    'they are sealed',
    'The sealing, as described',
    'the Lord’s own seal',
    'the sealing work move on in earnest',
    'follows the sealing work',
    'place the seal of God on the foreheads',
    'the seal of His law',
    'sealed, and he himself in mercy holds the winds',
    'God’s people are sealed',
    'the sealing of God’s people is finished',
    'the saints were numbered and sealed',
    'the preaching of the sealing message',
    'it is the sealing message',
    'they are sealed with the seal',
    'all are sealed',
    'the saints are all sealed',
    'The sealing of the saints',
  ],
  lines: [
    {
      line: 'church',
      by: HASKELL,
      note: 'The sealing angel goes through the church.',
      quotes: [
        cite(
          'sdp',
          'SDP 248.1',
          HASKELL,
          'The sealing angel goes through Jerusalem (the church) to place the seal of the living God on the foreheads of the faithful',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'before',
      event: 'close-of-probation',
      by: EGW,
      note: 'When the third angel’s message closes, the loyal have received the seal.',
      quotes: [
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'all who have proved themselves loyal to the divine precepts have received “the seal of the living God.”',
        ),
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'Then Jesus ceases his intercession in the sanctuary above.',
        ),
      ],
      reading: {
        first: 'the seal of the living God',
        carries: 'then',
        second: 'Jesus ceases his intercession',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: EGW,
      note: 'The living righteous will receive the seal of God prior to the close of probation.',
      quotes: [
        cite(
          'sm-1',
          '1SM 66.2',
          EGW,
          'the living righteous will receive the seal of God prior to the close of probation',
        ),
      ],
      reading: {
        first: 'the living righteous will receive the seal of God',
        carries: 'prior to',
        second: 'the close of probation',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: EGW,
      note: 'The saints were numbered and sealed; then she saw Jesus throw down the censer.',
      quotes: [
        cite(
          'ew',
          'EW 279.2',
          EGW,
          'the saints were numbered and sealed. Then I saw Jesus, who had been ministering before the ark containing the ten commandments, throw down the censer.',
        ),
      ],
      reading: {
        first: 'the saints were numbered and sealed',
        carries: 'then',
        second: 'throw down the censer',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: HASKELL,
      note: 'His mediatorial work is over, and those who have been sealed must now stand wholly by faith.',
      quotes: [
        cite(
          'sdp',
          'SDP 253.1',
          HASKELL,
          'His mediatorial work is over; the door from whence has streamed those rays of light and mercy is closed forever.',
        ),
        cite(
          'sdp',
          'SDP 253.1',
          HASKELL,
          'Those who have been sealed must now stand wholly by faith',
        ),
      ],
      reading: {
        first: 'sealed must now stand wholly by faith',
        carries: 'those who have been',
        second: 'His mediatorial work is over',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: HASKELL,
      note: 'The sealing angel returns with the words that his work has been accomplished; then Christ rises from the judgment throne, and probation is closed.',
      quotes: [
        cite(
          'ssp',
          'SSP 267.1',
          HASKELL,
          'The judgment work continues until the sealing angel returns from the earth with the words that his work has been accomplished.',
        ),
        cite('ssp', 'SSP 267.1', HASKELL, 'Then Christ rises from the judgment throne'),
        cite('ssp', 'SSP 267.2', HASKELL, 'Probation is closed.'),
      ],
      reading: { first: 'the sealing angel', carries: 'then', second: 'Probation is closed' },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: HASKELL,
      note: 'On the censer: when the angel returns to heaven with the message that all are sealed, Christ casts the censer to the earth.',
      quotes: [
        cite(
          'ssp',
          'SSP 148.1',
          HASKELL,
          'When the angel returns to heaven with the message that all are sealed, Christ casts the censer to the earth',
        ),
      ],
      reading: {
        first: 'all are sealed',
        carries: 'When the angel returns to heaven with the message that',
        second: 'Christ casts the censer to the earth',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: J_H_WAGGONER,
      note: 'The blessing of the Spirit, given to the saints when they are sealed, will enable them to stand when Jesus ceases his priestly work.',
      inWork: 'The Atonement',
      quotes: [
        cite(
          'aers',
          'AERS 226.1',
          J_H_WAGGONER,
          'refers specially to the blessing of the Spirit which will be given to the saints when they are sealed with the seal of the living God (Revelation 7),',
        ),
        cite(
          'aers',
          'AERS 226.1',
          J_H_WAGGONER,
          'which will enable them to stand when Jesus ceases his priestly work',
        ),
      ],
      reading: {
        first: 'they are sealed with the seal',
        carries: 'which will enable them to stand when',
        second: 'Jesus ceases his priestly work',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: COTTRELL,
      note: 'The sealing of the saints is the last work done for them in their probationary state. He sets it inside that state, and does not name its close.',
      quotes: [
        cite(
          'mbsg',
          'MBSG 4.1',
          COTTRELL,
          'The sealing of the saints being the last work done for them in their probationary state, before their final deliverance,',
        ),
      ],
      reading: {
        first: 'The sealing of the saints',
        carries: 'being the last work done for them in',
        second: 'their probationary state',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: EDSON,
      note: 'May God help you by securing the seal of the living God before the last notes of the sealing angel die away, and the echo come back.',
      quotes: [
        cite(
          'advent-review-1850-september',
          'ADRE September 1850, page 16.6',
          EDSON,
          'by securing the seal of the living God, before the last notes of the sealing angel shall die away, and the doleful echo come back,',
        ),
        cite(
          'advent-review-1850-september',
          'ADRE September 1850, page 16.6',
          EDSON,
          '‘HE THAT IS FILTHY LET HIM BE FILTHY STILL.’',
        ),
      ],
      reading: {
        first: 'securing the seal of the living God',
        carries: 'before',
        second: 'HE THAT IS FILTHY LET HIM BE FILTHY STILL',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: JONES,
      note: 'Receiving the seal of God, with faith, prepares the character for the close of probation. His words say what the seal prepares for; they do not say when it is given.',
      quotes: [
        cite(
          'home-missionary-1893-november',
          'HOMI November 1893, page 12.13',
          JONES,
          'receiving the seal of God, the perfect image of Jesus Christ, reflected in the character',
        ),
        cite(
          'home-missionary-1893-november',
          'HOMI November 1893, page 12.13',
          JONES,
          'this prepares the character for the close of probation.',
        ),
      ],
      reading: {
        first: 'receiving the seal of God',
        carries: 'this prepares',
        second: 'the close of probation',
      },
    },
    {
      relation: 'at the same time',
      event: 'close-of-probation',
      by: EGW,
      note: 'Sins are pardoned now, “that they may be blotted out before He leaves the sanctuary”; and when Jesus leaves the sanctuary, of those who are holy and righteous, “they will be sealed with the seal of the living God”. The words can be read as sealed at that time, or as standing sealed by then.',
      inWork: 'Early Writings',
      quotes: [
        cite(
          'ew',
          'EW 48.1',
          EGW,
          'Jesus is in His holy temple and will now accept our sacrifices, our prayers, and our confessions of faults and sins',
        ),
        cite(
          'ew',
          'EW 48.1',
          EGW,
          'and will pardon all the transgressions of Israel, that they may be blotted out before He leaves the sanctuary.',
        ),
        cite(
          'ew',
          'EW 48.1',
          EGW,
          'When Jesus leaves the sanctuary, then they who are holy and righteous will be holy and righteous still; for all their sins will then be blotted out,',
        ),
        cite('ew', 'EW 48.1', EGW, 'and they will be sealed with the seal of the living God.'),
      ],
      reading: {
        first: 'Jesus leaves the sanctuary',
        carries: 'when',
        second: 'they will be sealed with the seal',
      },
      alsoRead: {
        relation: 'before',
        words: 'that they may be blotted out before He leaves the sanctuary',
      },
    },
    {
      relation: 'at the same time',
      event: 'close-of-probation',
      by: EGW,
      note: 'In a letter: Jesus is soon to step out from between God and man, and the sealing will then be accomplished.',
      quotes: [
        cite(
          'ltms-1',
          '1LtMs, Lt 5, 1849, par. 16',
          EGW,
          'Jesus is soon to step out from between God and man.',
        ),
        cite(
          'ltms-1',
          '1LtMs, Lt 5, 1849, par. 16',
          EGW,
          'The sealing will then be accomplished—finished up.',
        ),
      ],
      reading: {
        first: 'Jesus is soon to step out from between God and man',
        carries: 'will then be accomplished',
        second: 'The sealing',
      },
    },
    {
      relation: 'at the same time',
      event: 'close-of-probation',
      by: JAMES_WHITE,
      note: 'As Christ ceases to offer his blood for sinners, the saints will be sealed.',
      inWork: 'the Review',
      quotes: [
        cite(
          'review-1856-autumn',
          'ARSH October 30,  1856, page 205.9',
          JAMES_WHITE,
          'As Christ ceases to offer his blood for sinners, the saints will be sealed',
        ),
      ],
      reading: {
        first: 'ceases to offer his blood for sinners',
        carries: 'As Christ',
        second: 'the saints will be sealed',
      },
    },
    {
      relation: 'at the same time',
      event: 'close-of-probation',
      by: SMITH,
      note: 'With the sealing of the 144,000, probation ends.',
      quotes: [
        cite('s144', 'S144 4.2', SMITH, 'hence, with the sealing of the 144,000, probation ends'),
      ],
      reading: {
        first: 'the sealing of the 144,000',
        carries: 'hence, with',
        second: 'probation ends',
      },
    },
    {
      relation: 'at the same time',
      event: 'close-of-probation',
      by: J_H_WAGGONER,
      note: 'On the age to come: when he leaves that station, as priest, the saints will be sealed.',
      quotes: [
        cite(
          'rdac',
          'RDAC 157.1',
          J_H_WAGGONER,
          'when he leaves that station the saints will be sealed with the seal of the living God',
        ),
      ],
      reading: {
        first: 'he leaves that station',
        carries: 'when',
        second: 'the saints will be sealed',
      },
    },
    {
      relation: 'during',
      event: 'investigative-judgment',
      by: SMITH,
      note: 'On her words that the sealing time is very short: it synchronizes exactly with the period during which Christ ministers in the most holy place. It lies within that period, and is as long as it.',
      onWordsOf: EGW,
      quotes: [
        cite(
          'vegw',
          'VEGW 40.1',
          SMITH,
          'When is the sealing time? It synchronizes exactly with the period during which Christ ministers in the most holy place.',
        ),
      ],
      reading: {
        first: 'the sealing time',
        carries: 'synchronizes exactly with the period during which',
        second: 'Christ ministers in the most holy place',
      },
    },
    {
      relation: 'during',
      event: 'investigative-judgment',
      by: HASKELL,
      note: 'The judgment work continues until the sealing angel reports his work accomplished.',
      quotes: [
        cite(
          'ssp',
          'SSP 267.1',
          HASKELL,
          'The judgment work continues until the sealing angel returns from the earth with the words that his work has been accomplished.',
        ),
      ],
      reading: { first: 'the sealing angel', carries: 'until', second: 'The judgment work' },
    },
    {
      relation: 'after',
      event: 'image-to-the-beast',
      by: EGW,
      note: 'Of the image to the beast she has just quoted from the prophecy: this is the test the people of God must have before they are sealed.',
      quotes: [
        cite(
          'ltms-6',
          '6LtMs, Lt 11, 1890, par. 11',
          EGW,
          'that they should make an image to the beast',
        ),
        cite(
          'ltms-6',
          '6LtMs, Lt 11, 1890, par. 12',
          EGW,
          'This is the test that the people of God must have before they are sealed.',
        ),
      ],
      reading: {
        first: 'make an image to the beast',
        carries: 'before',
        second: 'they are sealed',
      },
    },
    {
      relation: 'at the same time',
      event: 'image-to-the-beast',
      by: HASKELL,
      note: 'The sealing is going forward while the beast and his image are striving to gain the recognition of all.',
      quotes: [
        cite(
          'ssp',
          'SSP 246.1',
          HASKELL,
          'The sealing, as described in the seventh chapter of Revelation, is going forward, while the beast and his image, the ruling powers of earth, are striving',
        ),
      ],
      reading: {
        first: 'The sealing, as described',
        carries: 'while',
        second: 'the beast and his image',
      },
    },
    {
      relation: 'at the same time',
      event: 'sunday-law',
      by: HASKELL,
      note: 'A counter sealing, the mark, goes on at the same time.',
      quotes: [
        cite(
          'ssp',
          'SSP 259.1',
          HASKELL,
          'enables angels to place the seal of God on the foreheads of those who obey the everlasting Gospel.',
        ),
        cite('ssp', 'SSP 259.1', HASKELL, 'But a counter sealing goes on at the same time.'),
      ],
      reading: {
        first: 'place the seal of God on the foreheads',
        carries: 'at the same time',
        second: 'a counter sealing',
      },
    },
    {
      relation: 'before',
      event: 'satan-personates-christ',
      by: HASKELL,
      note: 'When Satan thus appears, the lives of those who have received the seal of his law will be demanded.',
      quotes: [
        cite(
          'ssp',
          'SSP 242.1',
          HASKELL,
          'When Satan thus appears, he demands the life of all who have not the mark of the beast, and who refuse to worship his image.',
        ),
        cite(
          'ssp',
          'SSP 242.1',
          HASKELL,
          'those who have received His mark,-the seal of His law,-will be demanded.',
        ),
      ],
      reading: {
        first: 'the seal of His law',
        carries: 'those who have received',
        second: 'Satan thus appears',
      },
    },
    {
      relation: 'before',
      event: 'king-of-the-north',
      by: HASKELL,
      note: 'While the sealing goes forward Turkey stands as a guidepost; when it leaves Europe, earth’s history will be short.',
      quotes: [
        cite(
          'sdp',
          'SDP 248.1',
          HASKELL,
          'The sealing angel goes through Jerusalem (the church) to place the seal of the living God on the foreheads of the faithful',
        ),
        cite(
          'sdp',
          'SDP 248.1',
          HASKELL,
          'while this work goes forward, Turkey stands as a national guidepost to the world',
        ),
        cite('sdp', 'SDP 248.2', HASKELL, 'when that move is made, earth’s history will be short.'),
      ],
      reading: {
        first: 'The sealing angel goes through Jerusalem',
        carries: 'while this work goes forward',
        second: 'that move is made',
      },
    },
    {
      relation: 'before',
      event: 'king-of-the-north',
      by: NICOLA,
      note: 'Only one thing prevents the Turk’s removal; God’s people are not yet sealed.',
      quotes: [
        cite(
          'gcb-1896',
          'GCB October 1,  1896, page 760.5',
          NICOLA,
          'he may “plant the tabernacles of his palace between the seas,”',
        ),
        cite(
          'gcb-1896',
          'GCB October 1,  1896, page 760.5',
          NICOLA,
          'Only one thing prevents it. God’s people are not yet',
        ),
        cite(
          'gcb-1896',
          'GCB October 1,  1896, page 760.5',
          NICOLA,
          'sealed, and he himself in mercy holds the winds of strife',
        ),
      ],
      reading: {
        first: 'sealed, and he himself in mercy holds the winds',
        carries: 'Only one thing prevents it',
        second: 'plant the tabernacles of his palace',
      },
    },
    {
      relation: 'before',
      event: 'shaking',
      by: EGW,
      note: 'As soon as God’s people are sealed and prepared for the shaking, it will come.',
      quotes: [
        cite(
          'ltms-17',
          '17LtMs, Ms 173, 1902, par. 25',
          EGW,
          'just as soon as God’s people are sealed and prepared for the shaking, it will come.',
        ),
      ],
      reading: {
        first: 'God’s people are sealed',
        carries: 'just as soon as',
        second: 'the shaking',
      },
    },
    {
      relation: 'order not stated',
      event: 'shaking',
      by: EGW,
      note: 'In the next sentence, of the shaking: “Indeed, it has begun already”.',
      quotes: [
        cite('ltms-17', '17LtMs, Ms 173, 1902, par. 25', EGW, 'Indeed, it has begun already'),
      ],
    },
    {
      relation: 'after',
      event: 'loud-cry',
      by: EGW,
      note: 'Before the sealing of God’s people is finished, we shall have the outpouring of the Spirit of God.',
      quotes: [
        cite(
          'ltms-22',
          '22LtMs, Lt 30, 1907, par. 7',
          EGW,
          'Before the work is closed up and the sealing of God’s people is finished, we shall have the outpouring of the Spirit of God.',
        ),
      ],
      reading: {
        first: 'the outpouring of the Spirit of God',
        carries: 'before',
        second: 'the sealing of God’s people is finished',
      },
    },
    {
      relation: 'after',
      event: 'loud-cry',
      by: EGW,
      note: 'In the order of her narrative and with no word of order between the two: they had received the latter rain; then the angel reported that the saints were numbered and sealed.',
      quotes: [
        cite(
          'ew',
          'EW 279.1',
          EGW,
          'They had received the latter rain, or refreshing from the presence of the Lord, and the living testimony had been revived.',
        ),
        cite('ew', 'EW 279.2', EGW, 'the saints were numbered and sealed.'),
      ],
      reading: {
        first: 'the latter rain',
        carries: 'they had received',
        second: 'the saints were numbered and sealed',
      },
    },
    {
      relation: 'before',
      event: 'loud-cry',
      by: HASKELL,
      note: 'Forty years from the preaching of the sealing message until the time of the loud cry.',
      quotes: [
        cite(
          'sdp',
          'SDP 172.2',
          HASKELL,
          'it was forty years from the preaching of the sealing message until the time of the loud cry.',
        ),
      ],
      reading: {
        first: 'the preaching of the sealing message',
        carries: 'until the time of',
        second: 'the loud cry',
      },
    },
    {
      relation: 'before',
      event: 'loud-cry',
      by: JAMES_WHITE,
      note: 'After the sealing message the next event, which immediately follows, is the day and night cry of the sealed ones. The loud cry he names is that of Revelation 14:14, 15.',
      quotes: [
        cite('ttam', 'TTAM 15.1', JAMES_WHITE, 'therefore, it is the sealing message.'),
        cite(
          'ttam',
          'TTAM 15.1',
          JAMES_WHITE,
          'The next event in their history, which immediately follows, is the day and night cry of God’s elect or sealed ones',
        ),
        cite(
          'ttam',
          'TTAM 15.1',
          JAMES_WHITE,
          'represented by the loud cry of the fourth angel, [Revelation 14:14, 15,]',
        ),
      ],
      reading: {
        first: 'it is the sealing message',
        carries: 'The next event in their history, which immediately follows',
        second: 'the loud cry of the fourth angel',
      },
    },
    {
      relation: 'at the same time',
      event: 'loud-cry',
      by: JAMES_WHITE,
      note: 'When a time of comparative peace comes the sealing work will move on in earnest, and the message will swell into the loud cry. Three paragraphs earlier he gives Revelation 18:1-5 as the figure of the message’s future power.',
      inWork: 'the Review',
      quotes: [
        cite(
          'review-1862',
          review('September 9,  1862', '116.14'),
          JAMES_WHITE,
          'When a time of comparative peace shall come, then will the sealing work move on in earnest.',
        ),
        cite(
          'review-1862',
          review('September 9,  1862', '116.14'),
          JAMES_WHITE,
          'The message will forget its feebleness, and will swell into the loud cry.',
        ),
      ],
      reading: {
        first: 'the sealing work move on in earnest',
        carries: 'when a time of comparative peace shall come',
        second: 'swell into the loud cry',
      },
    },
    {
      relation: 'at the same time',
      event: 'loud-cry',
      by: COMMITTEE,
      note: 'In a call to prayer: after an earnest work in the church follows “the sealing work, or the loud cry of the third message”.',
      quotes: [
        cite(
          'review-1865',
          review('February 21,  1865', '100.26'),
          COMMITTEE,
          'then follows the sealing work, or the loud cry of the third message',
        ),
      ],
      reading: {
        first: 'follows the sealing work',
        carries: ', or',
        second: 'the loud cry of the third message',
      },
    },
    {
      relation: 'at the same time',
      event: 'loud-cry',
      by: JONES,
      note: 'On God’s people going up into the mount: their voice is lifted up in the loud cry, and then, too, the Lord’s own seal is affixed upon them.',
      quotes: [
        cite(
          'bible-echo-1898',
          'BEST March 7,  1898, page 73.7',
          JONES,
          'when the voice is lifted up with strength in the loud cry, it may be heard far, far away',
        ),
        cite(
          'bible-echo-1898',
          'BEST March 7,  1898, page 73.8',
          JONES,
          'Then, too, upon us, and because of His own completed work in us, there will be affixed the Lord’s own seal',
        ),
      ],
      reading: {
        first: 'the Lord’s own seal',
        carries: 'Then, too',
        second: 'lifted up with strength in the loud cry',
      },
    },
    {
      relation: 'at the same time',
      event: 'loud-cry',
      by: J_H_WAGGONER,
      note: 'The refreshing is given to the saints when they are sealed.',
      quotes: [
        cite(
          'aers',
          'AERS 226.1',
          J_H_WAGGONER,
          'refers specially to the blessing of the Spirit which will be given to the saints when they are sealed with the seal of the living God',
        ),
      ],
      reading: {
        first: 'the blessing of the Spirit',
        carries: 'when',
        second: 'they are sealed with the seal',
      },
    },
  ],
  differs: [
    {
      event: 'close-of-probation',
      says: [
        {
          by: EGW,
          note: 'It is told both ways, in passages of her own: the living righteous will receive the seal of God prior to the close of probation, and the loyal have received it, then Jesus ceases his intercession; and, in a letter, the sealing is accomplished when Jesus steps out from between God and man. A passage of hers can be read either way: sins are pardoned now, “that they may be blotted out before He leaves the sanctuary”, and when Jesus leaves the sanctuary, of those who are holy and righteous, “they will be sealed with the seal of the living God”: as sealed at that time, or as standing sealed by then.',
        },
        {
          by: J_H_WAGGONER,
          note: 'He has it both ways too: the blessing of the Spirit, given to the saints when they are sealed, enabling them to stand when Jesus ceases his priestly work; and the saints sealed when he leaves that station.',
        },
        {
          by: HASKELL,
          note: 'The sealing is done before probation is closed, and the censer is cast to the earth when the angel returns with the message that all are sealed.',
        },
        {
          by: EDSON,
          note: 'The seal is secured before the word “HE THAT IS FILTHY LET HIM BE FILTHY STILL”.',
        },
        { by: JONES, note: 'The seal is received as what prepares for the close of probation.' },
        {
          by: COTTRELL,
          note: 'The sealing is the last work done for the saints in their probationary state.',
        },
        {
          by: JAMES_WHITE,
          note: 'The saints are sealed as Christ ceases to offer his blood for sinners.',
        },
        { by: SMITH, note: 'Probation ends with the sealing of the 144,000.' },
      ],
      sides: [
        {
          relation: 'before',
          quote: cite(
            'gc88',
            'GC88 613.2',
            EGW,
            'all who have proved themselves loyal to the divine precepts have received “the seal of the living God.”',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'sm-1',
            '1SM 66.2',
            EGW,
            'the living righteous will receive the seal of God prior to the close of probation',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'ew',
            'EW 279.2',
            EGW,
            'the saints were numbered and sealed. Then I saw Jesus, who had been ministering before the ark containing the ten commandments, throw down the censer.',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'sdp',
            'SDP 253.1',
            HASKELL,
            'Those who have been sealed must now stand wholly by faith',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'ssp',
            'SSP 267.1',
            HASKELL,
            'The judgment work continues until the sealing angel returns from the earth with the words that his work has been accomplished.',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'ssp',
            'SSP 148.1',
            HASKELL,
            'When the angel returns to heaven with the message that all are sealed, Christ casts the censer to the earth',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'aers',
            'AERS 226.1',
            J_H_WAGGONER,
            'refers specially to the blessing of the Spirit which will be given to the saints when they are sealed with the seal of the living God (Revelation 7),',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'advent-review-1850-september',
            'ADRE September 1850, page 16.6',
            EDSON,
            '‘HE THAT IS FILTHY LET HIM BE FILTHY STILL.’',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'home-missionary-1893-november',
            'HOMI November 1893, page 12.13',
            JONES,
            'this prepares the character for the close of probation.',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'mbsg',
            'MBSG 4.1',
            COTTRELL,
            'The sealing of the saints being the last work done for them in their probationary state, before their final deliverance,',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'ew',
            'EW 48.1',
            EGW,
            'and will pardon all the transgressions of Israel, that they may be blotted out before He leaves the sanctuary.',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'ew',
            'EW 48.1',
            EGW,
            'and they will be sealed with the seal of the living God.',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'ltms-1',
            '1LtMs, Lt 5, 1849, par. 16',
            EGW,
            'The sealing will then be accomplished—finished up.',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'review-1856-autumn',
            'ARSH October 30,  1856, page 205.9',
            JAMES_WHITE,
            'As Christ ceases to offer his blood for sinners, the saints will be sealed',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            's144',
            'S144 4.2',
            SMITH,
            'hence, with the sealing of the 144,000, probation ends',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'rdac',
            'RDAC 157.1',
            J_H_WAGGONER,
            'when he leaves that station the saints will be sealed with the seal of the living God',
          ),
        },
      ],
    },
    {
      event: 'image-to-the-beast',
      says: [
        { by: EGW, note: 'The test of the image comes before the people of God are sealed.' },
        {
          by: HASKELL,
          note: 'The sealing goes forward while the beast and his image strive for the recognition of all.',
        },
      ],
      sides: [
        {
          relation: 'after',
          quote: cite(
            'ltms-6',
            '6LtMs, Lt 11, 1890, par. 12',
            EGW,
            'This is the test that the people of God must have before they are sealed.',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'ssp',
            'SSP 246.1',
            HASKELL,
            'The sealing, as described in the seventh chapter of Revelation, is going forward, while the beast and his image, the ruling powers of earth, are striving',
          ),
        },
      ],
    },
    {
      event: 'shaking',
      says: [
        {
          by: EGW,
          note: 'God’s people are sealed and prepared before the shaking comes, and in the next sentence she says “it has begun already”.',
        },
      ],
      sides: [
        {
          relation: 'before',
          quote: cite(
            'ltms-17',
            '17LtMs, Ms 173, 1902, par. 25',
            EGW,
            'just as soon as God’s people are sealed and prepared for the shaking, it will come.',
          ),
        },
        {
          relation: 'order not stated',
          quote: cite(
            'ltms-17',
            '17LtMs, Ms 173, 1902, par. 25',
            EGW,
            'Indeed, it has begun already',
          ),
        },
      ],
    },
    {
      event: 'loud-cry',
      says: [
        { by: EGW, note: 'The outpouring of the Spirit comes before the sealing is finished.' },
        { by: HASKELL, note: 'The sealing message is preached before the loud cry.' },
        {
          by: JAMES_WHITE,
          note: 'The loud cry of Revelation 14:14, 15 follows the sealing message immediately; and the sealing work moves on in earnest, and the message swells into the loud cry, when comparative peace comes.',
        },
        { by: COMMITTEE, note: 'It names “the sealing work, or the loud cry” together.' },
        {
          by: JONES,
          note: 'The Lord’s own seal is affixed “then, too”, when the voice is lifted up in the loud cry.',
        },
        {
          by: J_H_WAGGONER,
          note: 'The blessing of the Spirit is given to the saints when they are sealed.',
        },
      ],
      sides: [
        {
          relation: 'after',
          quote: cite(
            'ltms-22',
            '22LtMs, Lt 30, 1907, par. 7',
            EGW,
            'Before the work is closed up and the sealing of God’s people is finished, we shall have the outpouring of the Spirit of God.',
          ),
        },
        {
          relation: 'after',
          quote: cite('ew', 'EW 279.2', EGW, 'the saints were numbered and sealed.'),
        },
        {
          relation: 'before',
          quote: cite(
            'sdp',
            'SDP 172.2',
            HASKELL,
            'it was forty years from the preaching of the sealing message until the time of the loud cry.',
          ),
        },
        {
          relation: 'before',
          quote: cite(
            'ttam',
            'TTAM 15.1',
            JAMES_WHITE,
            'represented by the loud cry of the fourth angel, [Revelation 14:14, 15,]',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'review-1862',
            review('September 9,  1862', '116.14'),
            JAMES_WHITE,
            'The message will forget its feebleness, and will swell into the loud cry.',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'review-1865',
            review('February 21,  1865', '100.26'),
            COMMITTEE,
            'then follows the sealing work, or the loud cry of the third message',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'bible-echo-1898',
            'BEST March 7,  1898, page 73.8',
            JONES,
            'Then, too, upon us, and because of His own completed work in us, there will be affixed the Lord’s own seal',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'aers',
            'AERS 226.1',
            J_H_WAGGONER,
            'refers specially to the blessing of the Spirit which will be given to the saints when they are sealed with the seal of the living God',
          ),
        },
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
    cite(
      'present-truth',
      'PT August 1,  1849, par. 6',
      EGW,
      'Satan is now using every device in this sealing time, to keep the minds of God’s people from the present, sealing truth',
    ),
    cite(
      'ew',
      'EW 67.1',
      EGW,
      'that they may be purified and fitted through suffering to receive the seal of the living God',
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
      'Ellen White: before the sealing is finished we shall have the outpouring of the Spirit of God (22LtMs, Lt 30, par. 7).',
      'James White: the loud cry of Revelation 14:14, 15 follows the sealing message immediately (TTAM 15.1); Haskell has the sealing message preached forty years before the loud cry (SDP 172.2).',
      'James White: when comparative peace comes “then will the sealing work move on in earnest”, and the message “will swell into the loud cry” (Review, vol. 20, page 116.14). The General Conference Committee: “then follows the sealing work, or the loud cry of the third message” (Review, vol. 25, page 100.26).',
      'Jones: the voice is lifted up in the loud cry, and “then, too,” the Lord’s own seal is affixed (Bible Echo, vol. 13, pages 73.7 and 73.8).',
      'Against the shaking and the latter rain her words, Haskell’s, James White’s, the General Conference Committee’s, Jones’s and J. H. Waggoner’s do not fall in one order: each stands under its place in the order.',
    ],
  },
};

/** The churches of the two-horned beast’s land join hands with its government. */
export const imageToTheBeast: ToComeEvent = {
  id: 'image-to-the-beast',
  title: 'The image to the beast',
  order: 2,
  names: [
    'the beast and his image',
    'the formation of an image to the beast',
    '“image of the beast” is to be formed',
    'the image of the beast',
    'make an image to the Beast',
    'the image of the beast will be formed',
    'worship his image',
    'make an image to the beast',

    'form an image to the beast',
    'formed an image of the Roman hierarchy',
  ],
  lines: [
    {
      line: 'world',
      by: EGW,
      note: 'Protestant America will have formed an image of the Roman hierarchy.',
      quotes: [
        cite(
          'gc88',
          'GC88 445.1',
          EGW,
          'then Protestant America will have formed an image of the Roman hierarchy',
        ),
      ],
    },
  ],
  places: [
    {
      by: EGW,
      note: 'The leading churches of the United States.',
      quotes: [
        cite(
          'gc88',
          'GC88 445.1',
          EGW,
          'When the leading churches of the United States, uniting upon such points of doctrine as are held by them in common, shall influence the State to enforce their decrees',
        ),
      ],
      at: UNITED_STATES,
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'loud-cry',
      by: JAMES_WHITE,
      note: 'Of the call of Revelation 18:4: when the people of God are called out, and have all left the nominal churches, then these are fit for the formation of an image. He does not say “loud cry” here.',
      quotes: [
        cite(
          'lifin',
          'LIFIN 244.1',
          JAMES_WHITE,
          'But many of the people of God are yet to be found in connection with these churches, and are yet to be called out.',
        ),
        cite(
          'lifin',
          'LIFIN 244.1',
          JAMES_WHITE,
          'And when this shall be accomplished, and the good have all left the nominal churches',
        ),
        cite(
          'lifin',
          'LIFIN 244.1',
          JAMES_WHITE,
          'then we shall have most fitting material for the formation of an image to the beast',
        ),
      ],
      reading: {
        first: 'are yet to be called out',
        carries: 'when this shall be accomplished',
        second: 'the formation of an image to the beast',
      },
    },
    {
      relation: 'at the same time',
      event: 'loud-cry',
      by: SMITH,
      note: 'The churches by whom the image is to be formed raise the arm of oppression, and the saints are called out when they begin.',
      quotes: [
        cite('dar', 'DAR 673.2', SMITH, 'By these the “image of the beast” is to be formed.'),
        cite(
          'dar',
          'DAR 673.2',
          SMITH,
          'the time for this message to be given, and for the saints to be called out, will be when she begins to raise against them the arm of oppression',
        ),
      ],
      reading: {
        first: '“image of the beast” is to be formed',
        carries: 'will be when',
        second: 'for the saints to be called out',
      },
    },
    {
      relation: 'before',
      event: 'sunday-law',
      by: HASKELL,
      note: 'The law that compels the mark gives life to the image, so the image stands first.',
      quotes: [
        cite(
          'ssp',
          'SSP 259.1',
          HASKELL,
          'The law which is passed compelling men to receive the mark of the beast, will give life to the image of the beast',
        ),
      ],
      reading: {
        first: 'the image of the beast',
        carries: 'will give life to',
        second: 'The law which is passed',
      },
    },
    {
      relation: 'after',
      event: 'investigative-judgment',
      by: JONES,
      note: 'The people now living, called because the hour of his judgment is come, are they who will be called upon to make the image.',
      quotes: [
        cite(
          'review-1900',
          'ARSH October 9,  1900, page 649.5',
          JONES,
          'The people now living are they who will be called upon to make an image to the Beast',
        ),
        cite(
          'review-1900',
          'ARSH October 9,  1900, page 649.5',
          JONES,
          'because “the hour of his judgment is come.”',
        ),
      ],
      reading: {
        first: 'the hour of his judgment',
        carries: 'will be called upon to',
        second: 'make an image to the Beast',
      },
    },
    {
      relation: 'at the same time',
      event: 'sunday-law',
      by: EGW,
      note: 'In the very act of enforcing a religious duty the churches would form the image.',
      quotes: [
        cite(
          'gc88',
          'GC88 448.4',
          EGW,
          'But in the very act of enforcing a religious duty by secular power, the churches would themselves form an image to the beast',
        ),
      ],
      reading: {
        first: 'enforcing a religious duty by secular power',
        carries: 'in the very act of',
        second: 'form an image to the beast',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: EGW,
      note: 'The image is formed before probation closes, the great test for the people of God.',
      quotes: [
        cite(
          'ltms-6',
          '6LtMs, Lt 11, 1890, par. 10',
          EGW,
          'the image of the beast will be formed before probation closes; for it is to be the great test for the people of God',
        ),
      ],
      reading: {
        first: 'the image of the beast will be formed',
        carries: 'before',
        second: 'probation closes',
      },
    },
  ],
  differs: [
    {
      event: 'loud-cry',
      says: [
        {
          by: JAMES_WHITE,
          note: 'The people of God are called out, and then the image is formed.',
        },
        {
          by: SMITH,
          note: 'The saints are called out when the churches that form the image begin to oppress.',
        },
      ],
      sides: [
        {
          relation: 'after',
          quote: cite(
            'lifin',
            'LIFIN 244.1',
            JAMES_WHITE,
            'then we shall have most fitting material for the formation of an image to the beast',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'dar',
            'DAR 673.2',
            SMITH,
            'By these the “image of the beast” is to be formed.',
          ),
        },
      ],
    },
    {
      event: 'sunday-law',
      says: [
        { by: HASKELL, note: 'The law gives life to an image already standing.' },
        { by: EGW, note: 'The churches form the image in the very act of enforcing.' },
      ],
      sides: [
        {
          relation: 'before',
          quote: cite(
            'ssp',
            'SSP 259.1',
            HASKELL,
            'The law which is passed compelling men to receive the mark of the beast, will give life to the image of the beast',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'gc88',
            'GC88 448.4',
            EGW,
            'But in the very act of enforcing a religious duty by secular power, the churches would themselves form an image to the beast',
          ),
        },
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
    cite(
      'dar',
      'DAR 641.3',
      SMITH,
      'the formation of the image and the enforcement of the worship are just in the future.',
    ),
    cite(
      'gcdb-1893',
      'GCB/GCDB 1893, page 87.5',
      JONES,
      'We have come to the image of the beast; that part is reached; that prophecy is fulfilled.',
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
  order: 3,
  names: [
    'enforce the Sunday law',
    'The law which is passed',
    'the final test',
    'the mark of the beast',
    'a counter sealing',
    'enforce the observance of the Sunday',
    'enforcing a religious duty by secular power',
    'The mark of the beast',
    'the decree shall go forth enforcing the counterfeit sabbath',
  ],
  lines: [
    {
      line: 'world',
      by: EGW,
      note: 'The rulers of our nation will enforce it by legislative enactments.',
      quotes: [
        cite(
          'review-egw',
          'RH December 18,  1888, Art. A, par. 6',
          EGW,
          'The rulers of our nation will, by legislative enactments, enforce the Sunday law, and thus God’s people be brought into great peril.',
        ),
      ],
    },
  ],
  places: [
    {
      by: EGW,
      note: 'The enforcement of Sunday-keeping in the United States.',
      quotes: [
        cite(
          'gc88',
          'GC88 448.4',
          EGW,
          'the enforcement of Sunday-keeping in the United States would be an enforcement of the worship of the beast',
        ),
      ],
      at: UNITED_STATES,
    },
    {
      by: EGW,
      note: 'Foreign nations will follow the United States.',
      quotes: [
        cite(
          'testimonies-6',
          '6T 395.1',
          EGW,
          'Foreign nations will follow the example of the United States.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'image-to-the-beast',
      by: HASKELL,
      note: 'The law compelling the mark gives life to the image.',
      quotes: [
        cite(
          'ssp',
          'SSP 259.1',
          HASKELL,
          'The law which is passed compelling men to receive the mark of the beast, will give life to the image of the beast',
        ),
      ],
      reading: {
        first: 'the image of the beast',
        carries: 'will give life to',
        second: 'The law which is passed',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: EGW,
      note: 'The final test has been brought upon the world; then Jesus ceases his intercession.',
      quotes: [
        cite('gc88', 'GC88 613.2', EGW, 'the final test has been brought upon the world'),
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'Then Jesus ceases his intercession in the sanctuary above.',
        ),
      ],
      reading: {
        first: 'the final test',
        carries: 'then',
        second: 'Jesus ceases his intercession',
      },
    },
    {
      relation: 'during',
      event: 'investigative-judgment',
      by: EGW,
      note: 'The final test is brought upon the world while his intercession in the sanctuary still goes on; then he ceases it.',
      quotes: [
        cite('gc88', 'GC88 613.2', EGW, 'the final test has been brought upon the world'),
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'Then Jesus ceases his intercession in the sanctuary above.',
        ),
      ],
      reading: {
        first: 'the final test',
        carries: 'then Jesus ceases',
        second: 'his intercession in the sanctuary above',
      },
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
    cite(
      'review-egw',
      'RH December 18,  1888, Art. A, par. 6',
      EGW,
      'The rulers of our nation will, by legislative enactments, enforce the Sunday law, and thus God’s people be brought into great peril.',
    ),
    cite(
      'gc88',
      'GC88 448.4',
      EGW,
      'the enforcement of Sunday-keeping in the United States would be an enforcement of the worship of the beast',
    ),
    cite(
      'testimonies-6',
      '6T 395.1',
      EGW,
      'Foreign nations will follow the example of the United States.',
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
  order: 6,
  names: [
    'a shaking among God’s people',
    'the shaking',
    'shaken out and left by the way',
    'and the shaking',
    'the gold will be separated from the dross',
  ],
  lines: [
    {
      line: 'church',
      by: EGW,
      note: 'A shaking among God’s people.',
      quotes: [
        cite(
          'ltms-6',
          '6LtMs, Lt 15a, 1890, par. 17',
          EGW,
          'There is to be a shaking among God’s people',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'before',
      event: 'loud-cry',
      by: EGW,
      note: 'In the order of her narrative: some had been shaken out; then what made the great change was the latter rain, the loud cry.',
      quotes: [
        cite('ew', 'EW 271.1', EGW, 'Some had been shaken out and left by the way.'),
        cite(
          'ew',
          'EW 271.2',
          EGW,
          '“It is the latter rain, the refreshing from the presence of the Lord, the loud cry of the third angel.”',
        ),
      ],
      reading: {
        first: 'shaken out and left by the way',
        carries: 'some had been',
        second: 'the latter rain',
      },
    },
    {
      relation: 'before',
      event: 'loud-cry',
      by: JONES,
      note: 'Of Joel’s second chapter, as given in the Testimony on “The Shaking”: the shaking prepares for the loud cry.',
      quotes: [
        cite(
          'gcdb-1893',
          'GCB/GCDB 1893, page 150.6',
          JONES,
          'Now let us turn to the book of Joel and read that second chapter again.',
        ),
        cite(
          'gcdb-1893',
          'GCB/GCDB 1893, page 150.6',
          JONES,
          'If you turn to that Testimony (Vol. 1, p. 180) that tells about “The Shaking,” you will find this chapter there given by the Spirit of the Lord',
        ),
        cite(
          'gcdb-1893',
          'GCB/GCDB 1893, page 150.6',
          JONES,
          'It applies to the time of the shaking, and the shaking prepares for the loud cry.',
        ),
      ],
      reading: { first: 'and the shaking', carries: 'prepares for', second: 'the loud cry' },
    },
    {
      relation: 'at the same time',
      event: 'sunday-law',
      by: EGW,
      note: 'When the mark of the beast is urged upon us, in this time the gold is separated from the dross in the church.',
      quotes: [
        cite('testimonies-5', '5T 81.1', EGW, 'The mark of the beast will be urged upon us.'),
        cite(
          'testimonies-5',
          '5T 81.1',
          EGW,
          'In this time the gold will be separated from the dross in the church.',
        ),
      ],
      reading: {
        first: 'The mark of the beast',
        carries: 'in this time',
        second: 'the gold will be separated from the dross',
      },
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
    cite(
      'ltms-6',
      '6LtMs, Lt 15a, 1890, par. 17',
      EGW,
      'There is to be a shaking among God’s people',
    ),
    cite(
      'present-truth',
      'PT April 1,  1850, par. 9',
      EGW,
      'The mighty shaking has commenced, and will go on',
    ),
    cite('review-egw', 'RH June 18,  1901, par. 1', EGW, 'We are in the shaking time.'),
  ],
  growsFrom: ['third-angel'],
  depth: {
    line: 'The counsel of the True Witness to Laodicea shakes out those who will not bear it.',
    paragraph:
      'Of the sources here Ellen White describes it: a shaking caused by the straight testimony called forth by the counsel to the Laodiceans; some are shaken out and their places filled, and then comes the latter rain and the loud cry.',
    argument: [
      'Ellen White: the shaking would be caused by the straight testimony of the True Witness to the Laodiceans (EW 270.2).',
      'Some had been shaken out and left by the way (EW 271.1); then the loud cry of the third angel (EW 271.2).',
      'In a manuscript she has God’s people sealed and prepared for the shaking before it comes, and says it has begun already (17LtMs, Ms 173).',
      'Smith and Haskell were searched on the shaking and nothing was found; its place rests on Ellen White, and on A. T. Jones, who has it prepare for the loud cry (page 150.6).',
    ],
  },
};

/** The angel of Revelation 18 joins the third angel; the last call out of Babylon. */
export const loudCry: ToComeEvent = {
  id: 'loud-cry',
  title: 'The latter rain and the loud cry',
  order: 7,
  names: [
    'lifted up with strength in the loud cry',
    'swell into the loud cry',
    'the loud cry of the third message',
    'are yet to be called out',
    'for the saints to be called out',
    'the warning will be given',
    'the outpouring of the Spirit of God',
    'the latter rain',
    'the loud cry',
    'the loud cry of the fourth angel',
    'join the third angel',
    'The Lord then comes particularly near to his people',
    'the loud cry of “the third angel”',
    'the blessing of the Spirit',
  ],
  lines: [
    {
      line: 'church',
      by: EGW,
      note: 'They had received the latter rain.',
      quotes: [
        cite(
          'ew',
          'EW 279.1',
          EGW,
          'They had received the latter rain, or refreshing from the presence of the Lord, and the living testimony had been revived.',
        ),
      ],
    },
    {
      line: 'world',
      by: EGW,
      note: 'The warning is given all over the earth.',
      quotes: [
        cite(
          'gc88',
          'GC88 612.1',
          EGW,
          'By thousands of voices, all over the earth, the warning will be given.',
        ),
      ],
    },
  ],
  places: [
    {
      by: EGW,
      note: 'All over the earth.',
      quotes: [
        cite(
          'gc88',
          'GC88 612.1',
          EGW,
          'By thousands of voices, all over the earth, the warning will be given.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'before',
      event: 'close-of-probation',
      by: HASKELL,
      note: 'Before the close of probation the angel comes down and joins the third angel.',
      quotes: [
        cite(
          'ssp',
          'SSP 309.3',
          HASKELL,
          'Before the close of probation, an angel is seen to come down from heaven, and join the third angel.',
        ),
      ],
      reading: {
        first: 'join the third angel',
        carries: 'before',
        second: 'the close of probation',
      },
    },
    {
      relation: 'after',
      event: 'shaking',
      by: EGW,
      note: 'In the order of her narrative: some had been shaken out; then what made the great change was the latter rain, the loud cry.',
      quotes: [
        cite('ew', 'EW 271.1', EGW, 'Some had been shaken out and left by the way.'),
        cite(
          'ew',
          'EW 271.2',
          EGW,
          '“It is the latter rain, the refreshing from the presence of the Lord, the loud cry of the third angel.”',
        ),
      ],
      reading: {
        first: 'shaken out and left by the way',
        carries: 'some had been',
        second: 'the latter rain',
      },
    },
    {
      relation: 'at the same time',
      event: 'sunday-law',
      by: EGW,
      note: 'The decree for the counterfeit sabbath and the loud cry are joined in one “when”.',
      quotes: [
        cite(
          'signs-egw',
          'ST November 8,  1899, par. 2',
          EGW,
          'when the decree shall go forth enforcing the counterfeit sabbath, and the loud cry of “the third angel” shall warn men against the worship of the beast and his image',
        ),
      ],
      reading: {
        first: 'the decree shall go forth enforcing the counterfeit sabbath',
        carries: 'when',
        second: 'the loud cry of “the third angel”',
      },
    },
    {
      relation: 'during',
      event: 'investigative-judgment',
      by: EGW,
      note: 'The latter rain has been received and the third angel’s message is given while Jesus still intercedes; then he ceases.',
      quotes: [
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'They have received “the latter rain,” “the refreshing from the presence of the Lord,” and they are prepared for the trying hour before them.',
        ),
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'Then Jesus ceases his intercession in the sanctuary above.',
        ),
      ],
      reading: {
        first: 'the latter rain',
        carries: 'then Jesus ceases',
        second: 'his intercession in the sanctuary above',
      },
    },
    {
      relation: 'at the same time',
      event: 'close-of-probation',
      by: SMITH,
      note: 'The Lord comes near with the refreshing just as his people pass the line of their probation.',
      quotes: [
        cite(
          'ptv',
          'PTV 18.4',
          SMITH,
          'The Lord then comes particularly near to his people, just as their sins are blotted out, and they pass the line of their probation.',
        ),
      ],
      reading: {
        first: 'The Lord then comes particularly near to his people',
        carries: 'just as',
        second: 'pass the line of their probation',
      },
    },
  ],
  differs: [
    {
      event: 'close-of-probation',
      says: [
        { by: HASKELL, note: 'The angel joins the third angel before the close of probation.' },
        {
          by: SMITH,
          note: 'The refreshing comes just as the Lord’s people pass the line of their probation.',
        },
      ],
      sides: [
        {
          relation: 'before',
          quote: cite(
            'ssp',
            'SSP 309.3',
            HASKELL,
            'Before the close of probation, an angel is seen to come down from heaven, and join the third angel.',
          ),
        },
        {
          relation: 'at the same time',
          quote: cite(
            'ptv',
            'PTV 18.4',
            SMITH,
            'The Lord then comes particularly near to his people, just as their sins are blotted out, and they pass the line of their probation.',
          ),
        },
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
    cite(
      'ew',
      'EW 279.1',
      EGW,
      'The power of God had rested upon His people; they had accomplished their work and were prepared for the trying hour before them.',
    ),
    cite(
      'gcdb-1893',
      'GCB/GCDB 1893, page 87.5',
      JONES,
      'Now we have come to the loud cry, haven’t we?',
    ),
    cite(
      'ew',
      'EW 279.1',
      EGW,
      'They had received the latter rain, or refreshing from the presence of the Lord, and the living testimony had been revived.',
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
  order: 5,
  names: [
    'Satan himself will personate Christ',
    'Satan will manifest himself among men',
    'the great deceiver will make it appear that Christ has come',
    'Satan thus appears',
  ],
  lines: [
    {
      line: 'satan',
      by: EGW,
      note: 'The crowning act in the drama of deception is his own.',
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
      line: 'world',
      by: EGW,
      note: 'He manifests himself among men in different parts of the earth.',
      quotes: [
        cite(
          'gc88',
          'GC88 624.1',
          EGW,
          'In different parts of the earth, Satan will manifest himself among men as a majestic being of dazzling brightness',
        ),
      ],
    },
  ],
  places: [
    {
      by: EGW,
      note: 'In different parts of the earth.',
      quotes: [
        cite(
          'gc88',
          'GC88 624.1',
          EGW,
          'In different parts of the earth, Satan will manifest himself among men as a majestic being of dazzling brightness',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'order not stated',
      event: 'close-of-probation',
      by: EGW,
      note: 'It is told in the chapter that opens with the close of probation, with no word whether it comes before or after the close.',
      inWork: 'The Great Controversy',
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
      note: 'The great deceiver makes it appear that Christ has come while the church still looks to the Saviour’s advent.',
      quotes: [
        cite(
          'gc88',
          'GC88 624.1',
          EGW,
          'The church has long professed to look to the Saviour’s advent as the consummation of her hopes.',
        ),
        cite(
          'gc88',
          'GC88 624.1',
          EGW,
          'Now the great deceiver will make it appear that Christ has come.',
        ),
      ],
      reading: {
        first: 'the great deceiver will make it appear that Christ has come',
        carries: 'professed to look to',
        second: 'the Saviour’s advent',
      },
    },
    {
      relation: 'after',
      event: 'sunday-law',
      by: HASKELL,
      note: 'When he appears, the mark of the beast is already on men, and he demands the life of all who have it not.',
      quotes: [
        cite(
          'ssp',
          'SSP 242.1',
          HASKELL,
          'When Satan thus appears, he demands the life of all who have not the mark of the beast, and who refuse to worship his image.',
        ),
      ],
      reading: {
        first: 'the mark of the beast',
        carries: 'who have not',
        second: 'Satan thus appears',
      },
    },
    {
      relation: 'after',
      event: 'image-to-the-beast',
      by: HASKELL,
      note: 'When he appears, there are those who refuse to worship the image.',
      quotes: [
        cite(
          'ssp',
          'SSP 242.1',
          HASKELL,
          'When Satan thus appears, he demands the life of all who have not the mark of the beast, and who refuse to worship his image.',
        ),
      ],
      reading: {
        first: 'worship his image',
        carries: 'who refuse to',
        second: 'Satan thus appears',
      },
    },
    {
      relation: 'at the same time',
      event: 'death-decree',
      by: HASKELL,
      note: 'When Satan thus appears, he demands the life of all who have not the mark.',
      quotes: [
        cite(
          'ssp',
          'SSP 242.1',
          HASKELL,
          'When Satan thus appears, he demands the life of all who have not the mark of the beast, and who refuse to worship his image.',
        ),
      ],
      reading: { first: 'Satan thus appears', carries: 'when', second: 'demands the life' },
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
    cite(
      'ssp',
      'SSP 241.4',
      HASKELL,
      'and finally, at the very end of time, he appears in person claiming to be the Christ.',
    ),
    cite(
      'gc88',
      'GC88 624.1',
      EGW,
      'In different parts of the earth, Satan will manifest himself among men as a majestic being of dazzling brightness',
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
      'Haskell: at the very end of time he appears in person claiming to be the Christ (SSP 241.4), and demands the life of all who have not the mark of the beast (SSP 242.1).',
      'Smith was not found on this event in the passages searched.',
    ],
  },
};

/** Daniel 11:45 read as Turkey moving its seat to Jerusalem. */
export const kingOfTheNorth: ToComeEvent = {
  id: 'king-of-the-north',
  title: 'The king of the north plants his palace in the glorious holy mountain',
  order: 8,
  names: [
    'the Turk, driven from Europe',
    'that move is made',
    'plant the tabernacles of his palace',
    'the king of the north plants the tabernacles of his palace',
    'the capital of Turkey is removed to Palestine',
  ],
  lines: [
    {
      line: 'world',
      by: SMITH,
      note: 'The Turk, driven from Europe, moves his seat of government.',
      quotes: [
        cite(
          'dar',
          'DAR 293.2',
          SMITH,
          'when the Turk, driven from Europe, shall hastily make Jerusalem his temporary seat of government.',
        ),
      ],
    },
  ],
  places: [
    {
      by: SMITH,
      note: 'The Turk makes Jerusalem his temporary seat of government.',
      quotes: [
        cite(
          'dar',
          'DAR 293.2',
          SMITH,
          'when the Turk, driven from Europe, shall hastily make Jerusalem his temporary seat of government.',
        ),
      ],
      at: JERUSALEM,
    },
    {
      by: HASKELL,
      note: 'He will remove from Constantinople.',
      quotes: [
        cite(
          'sdp',
          'SDP 247.3',
          HASKELL,
          'The time will come when he will remove from Constantinople, and take up his abode in Palestine',
        ),
      ],
      at: CONSTANTINOPLE,
    },
    {
      by: HASKELL,
      note: 'In Palestine, between the Mediterranean and Red Seas.',
      quotes: [
        cite(
          'sdp',
          'SDP 247.3',
          HASKELL,
          'The time will come when he will remove from Constantinople, and take up his abode in Palestine',
        ),
        cite(
          'sdp',
          'SDP 247.3',
          HASKELL,
          'plant his tabernacle between the Mediterranean and Red Seas.',
        ),
      ],
      at: PALESTINE,
    },
  ],
  bearings: [
    {
      relation: 'before',
      event: 'michael-stands-up',
      by: SMITH,
      note: 'When the king of the north plants the tabernacles of his palace, then Michael stands up.',
      quotes: [
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'When the king of the north plants the tabernacles of his palace between the seas in the glorious holy mountain',
        ),
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'then Michael, our Lord, stands up, or receives from his Father the kingdom, preparatory to his return to this earth.',
        ),
      ],
      reading: {
        first: 'the king of the north plants the tabernacles of his palace',
        carries: 'then',
        second: 'Michael, our Lord, stands up',
      },
    },
    {
      relation: 'before',
      event: 'close-of-probation',
      by: HASKELL,
      note: 'When Turkey leaves Europe, earth’s history will be short; then the decree “He that is unjust, let him be unjust still.”',
      quotes: [
        cite(
          'sdp',
          'SDP 248.2',
          HASKELL,
          'No man knows when Turkey will take its departure from Europe, but when that move is made, earth’s history will be short.',
        ),
        cite(
          'sdp',
          'SDP 248.2',
          HASKELL,
          'Then it will be said, “He that is unjust let him be unjust still',
        ),
      ],
      reading: {
        first: 'that move is made',
        carries: 'then',
        second: 'He that is unjust let him be unjust still',
      },
    },
    {
      relation: 'during',
      event: 'investigative-judgment',
      by: HASKELL,
      note: 'When the capital is removed to Palestine, Christ is finishing his work in the sanctuary.',
      quotes: [
        cite(
          'ssp',
          'SSP 179.1',
          HASKELL,
          'when the capital of Turkey is removed to Palestine, then Christ, finishing His work in the sanctuary, throws His censer on the earth',
        ),
      ],
      reading: {
        first: 'the capital of Turkey is removed to Palestine',
        carries: 'then Christ, finishing',
        second: 'His work in the sanctuary',
      },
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
  depth: {
    line: 'Smith and Haskell taught that Turkey would leave Constantinople and make Jerusalem its seat; then Michael stands up.',
    paragraph:
      'Daniel 11:45: “he shall plant the tabernacles of his palace between the seas in the glorious holy mountain; yet he shall come to his end.” Smith: the Turk, driven from Europe, makes Jerusalem his temporary seat of government, and the standing up of Michael follows. Haskell: Turkey will remove from Constantinople to Palestine, and no man knows when.',
    argument: [
      'Uriah Smith: the time of Daniel 12:1 is fixed not by figures but by an event, when the Turk makes Jerusalem his seat (DAR 293.2), the most probable point (DAR 292.1).',
      'Haskell: Turkey will remove from Constantinople and take up its abode in Palestine (SDP 247.3); when it leaves Europe earth’s history will be short (SDP 248.2).',
    ],
  },
};

/** Christ ends his intercession; every case is decided. */
export const closeOfProbation: ToComeEvent = {
  id: 'close-of-probation',
  title: 'The close of probation',
  order: 9,
  names: [
    'Christ casts the censer to the earth',
    'mercy no longer pleads',
    'Probation is closed',
    'probation closes',
    'Jesus ceases his intercession',
    'the close of probation',
    'pass the line of their probation',
    'He that is unjust let him be unjust still',
    'Jesus’ work was done in the sanctuary',
    'he leaves the sanctuary',
    'the probation of the world is finished',
    'throw down the censer',
    'HE THAT IS FILTHY LET HIM BE FILTHY STILL',
    'His mediatorial work is over',
    'Jesus ceases his priestly work',
    'Jesus leaves the sanctuary',
    'Jesus is soon to step out from between God and man',
    'ceases to offer his blood for sinners',
    'he leaves that station',
    'probation ends',
    'their probationary state',
  ],
  lines: [
    {
      line: 'heaven',
      by: EGW,
      note: 'Jesus ceases his intercession in the sanctuary above.',
      quotes: [
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'Then Jesus ceases his intercession in the sanctuary above.',
        ),
      ],
    },
    {
      line: 'world',
      by: EGW,
      note: 'Mercy no longer pleads for the guilty inhabitants of the earth.',
      quotes: [
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'When the third angel’s message closes, mercy no longer pleads for the guilty inhabitants of the earth.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'at the same time',
      event: 'michael-stands-up',
      by: SMITH,
      note: 'When Michael stands up, our Lord ceases his work as High Priest and the probation of the world is finished.',
      quotes: [
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'then Michael, our Lord, stands up, or receives from his Father the kingdom, preparatory to his return to this earth.',
        ),
        cite('dar', 'DAR 296.2', SMITH, 'Or it might have been expressed in words like these'),
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'Then our Lord ceases his work as our great High Priest, and the probation of the world is finished.',
        ),
      ],
      reading: {
        first: 'Michael, our Lord, stands up',
        carries: 'Or it might have been expressed in words like these',
        second: 'the probation of the world is finished',
      },
    },
    {
      relation: 'before',
      event: 'seven-last-plagues',
      by: EGW,
      note: 'Jesus’ work is done in the sanctuary, and then come the plagues.',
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
  names: [
    'the standing up of Michael',
    'Michael, our Lord, stands up',
    'he thus stands up',
    'Michael stand up',
    'His priestly robes are laid aside',
    'Christ will lay aside his priestly attire',
    'Michael stands up to reign',
  ],
  lines: [
    {
      line: 'heaven',
      by: SMITH,
      note: 'Michael receives the kingdom from his Father.',
      quotes: [
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'then Michael, our Lord, stands up, or receives from his Father the kingdom, preparatory to his return to this earth.',
        ),
      ],
    },
  ],
  bearings: [
    {
      relation: 'after',
      event: 'king-of-the-north',
      by: SMITH,
      note: 'When the king of the north plants his palace in the holy mountain, then Michael stands up.',
      quotes: [
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'When the king of the north plants the tabernacles of his palace between the seas in the glorious holy mountain',
        ),
        cite(
          'dar',
          'DAR 296.2',
          SMITH,
          'then Michael, our Lord, stands up, or receives from his Father the kingdom, preparatory to his return to this earth.',
        ),
      ],
      reading: {
        first: 'the king of the north plants the tabernacles of his palace',
        carries: 'then',
        second: 'Michael, our Lord, stands up',
      },
    },
    {
      relation: 'before',
      event: 'second-advent',
      by: SMITH,
      note: 'Michael stands up for some length of time before he returns personally to this earth.',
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
    {
      relation: 'after',
      event: 'sealing',
      by: EGW,
      note: 'The passage opens with the standing up of Michael, and says of that time that the loyal have received the seal.',
      quotes: [
        cite(
          'gc88',
          'GC88 613.1',
          EGW,
          '“At that time shall Michael stand up, the great prince which standeth for the children of thy people;',
        ),
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'all who have proved themselves loyal to the divine precepts have received “the seal of the living God.”',
        ),
      ],
      reading: {
        first: 'the seal of the living God',
        carries: 'have received',
        second: 'Michael stand up',
      },
    },
    {
      relation: 'after',
      event: 'sealing',
      by: JAMES_WHITE,
      note: 'When the work of sealing is done, Christ will lay aside his priestly attire.',
      quotes: [
        cite(
          'bearf',
          'BEARF 22.2',
          JAMES_WHITE,
          'until the servants of God are sealed by the last warning message. When that work is done, Christ will lay aside his priestly attire',
        ),
      ],
      reading: {
        first: 'the servants of God are sealed',
        carries: 'when that work is done',
        second: 'Christ will lay aside his priestly attire',
      },
    },
    {
      relation: 'after',
      event: 'sealing',
      by: BATES,
      note: 'The saints are all sealed; now Michael stands up to reign.',
      quotes: [
        cite(
          'slg',
          'SLG 20.1',
          BATES,
          'Jesus has finished his work there, the saints are all sealed. Now Michael stands up to reign',
        ),
      ],
      reading: {
        first: 'the saints are all sealed',
        carries: 'now',
        second: 'Michael stands up to reign',
      },
    },
    {
      relation: 'after',
      event: 'loud-cry',
      by: EGW,
      note: 'The passage opens with the standing up of Michael, and says of that time that God’s people have received the latter rain.',
      quotes: [
        cite(
          'gc88',
          'GC88 613.1',
          EGW,
          '“At that time shall Michael stand up, the great prince which standeth for the children of thy people;',
        ),
        cite(
          'gc88',
          'GC88 613.2',
          EGW,
          'They have received “the latter rain,” “the refreshing from the presence of the Lord,” and they are prepared for the trying hour before them.',
        ),
      ],
      reading: {
        first: 'the latter rain',
        carries: 'they have received',
        second: 'Michael stand up',
      },
    },
    {
      relation: 'before',
      event: 'time-of-trouble',
      by: SMITH,
      note: 'The priestly robes are laid aside, and the time of trouble follows.',
      quotes: [
        cite('dar', 'DAR 295.3', SMITH, 'His priestly robes are laid aside for royal vesture.'),
        cite(
          'dar',
          'DAR 295.3',
          SMITH,
          'And from that time on, till the terrified nations behold the majestic form of their insulted King',
        ),
        cite(
          'dar',
          'DAR 295.3',
          SMITH,
          'by a time of trouble such as never was, a series of judgments unparalleled in the world’s history, culminating in the revelation of the Lord Jesus Christ from heaven',
        ),
      ],
      reading: {
        first: 'His priestly robes are laid aside',
        carries: 'from that time on',
        second: 'a time of trouble such as never was',
      },
    },
    {
      relation: 'after',
      event: 'sunday-law',
      by: EGW,
      note: 'The passage opens with the standing up of Michael, and says of that time that the final test has been brought upon the world.',
      quotes: [
        cite(
          'gc88',
          'GC88 613.1',
          EGW,
          '“At that time shall Michael stand up, the great prince which standeth for the children of thy people;',
        ),
        cite('gc88', 'GC88 613.2', EGW, 'the final test has been brought upon the world'),
      ],
      reading: {
        first: 'the final test',
        carries: 'has been brought upon the world',
        second: 'Michael stand up',
      },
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
