import type { HistoryRecord } from './schema.ts';

/** The records of history before Alexander: Assyria, Babylon and Persia. */
export const ancient: ReadonlyArray<HistoryRecord> = [
  {
    id: 'susa',
    name: 'Susa (Shushan)',
    kind: 'place',
    when: {
      from: {
        year: 4200,
        era: 'BC',
      },
      to: {
        year: 1200,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 23.2',
          by: 'Uriah Smith',
          text: 'He is supposed to have died at Shushan, or Susa, in Persia, about the year B. C. 530, aged nearly ninety-four years; his age',
        },
        dated: {
          words: 'B. C. 530',
          year: {
            year: 530,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: '‘Five Great Monarchies,’ and included the valley of the Euphrates, Susiana, Syria, and Palestine.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'Cyrus removed the imperial seat to Susa, a celebrated city in the province of Elam, east from Babylon, on the banks of the River Choaspes, a branch of the Tigris.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 96.2',
          by: 'Uriah Smith',
          text: 'This was doubtless owing to his having been absent at Shushan in the province of Elam, as narrated in chapter 8:1, 2, 27, whither',
        },
        prophecy: {
          verse: 'Daniel 5:10',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 146.1',
          by: 'Uriah Smith',
          text: 'came to pass, when I saw, that I was at Shushan in the palace, which is in the province of Elam; and I saw',
        },
        prophecy: {
          verse: 'Daniel 8:2',
          symbol: 'Shushan and the river Ulai',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 64.1',
          by: 'S. N. Haskell',
          text: 'the third year of Belshazzar’s reign, he was living at Shushan, the capital of Elam, some distance east of Babylon, and it was at',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 75.3',
          by: 'S. N. Haskell',
          text: 'When excluded from the council of Belshazzar, Daniel had spent a portion of his time at Shushan, the capital of Elam.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 78.2',
          by: 'S. N. Haskell',
          text: 'for before the death of Belshazzar, he had lived at Shushan, in the province of Elam.',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 79.1',
          by: 'S. N. Haskell',
          text: 'I was at Shushan in the palace, which is in the province of Elam.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 104.1',
          by: 'S. N. Haskell',
          text: 'He who for years had been chief counselor in the empire, now no longer dwelt in the capital, but had his residence in the palace at Shushan.',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 116.2',
          by: 'S. N. Haskell',
          text: 'Daniel, though living in the palace of Shushan, was carried by the angel to the river Ulai.',
        },
        prophecy: {
          verse: 'Daniel 8:25',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 118.1',
          by: 'S. N. Haskell',
          text: 'In the meantime he had been called from Shushan into Babylon and into the king’s court to interpret the strange writing on the wall.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 171.1',
          by: 'S. N. Haskell',
          text: 'His capital was at Shushan, in the province of Elam.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 185.2',
          by: 'S. N. Haskell',
          text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 264.3',
          by: 'S. N. Haskell',
          text: 'He slept with his fathers, after more than seventy years of faithful service in the courts of Babylon and Shushan.',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
    ],
    context:
      "Susa, the Bible's Shushan, was an ancient city of Elam in what is now southwest Iran, on the river Karkheh near the Ulai canal. Darius I made it one of the capitals of the Persian empire and built a great palace there, where the book of Esther is set. Alexander took it in 331 BC; it lived on through the Parthian and Sasanian periods and declined after the Mongols. French excavations from the 1880s uncovered its palace.",
    references: [
      {
        title: 'Susa',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Susa',
        read: '2026-12-21',
        note: 'Backs the context of Susa (Shushan), c. 4200 BC–1200 AD.',
      },
      {
        title: 'Susa ancient city Iran',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Susa-ancient-city-Iran',
        read: '2026-12-21',
        note: 'Backs the context of Susa (Shushan), c. 4200 BC–1200 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'bactria',
    name: 'Bactria',
    kind: 'place',
    when: {
      from: {
        year: 2500,
        era: 'BC',
      },
      to: {
        year: 10,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 54.3',
          by: 'Uriah Smith',
          text: 'At length two traitors, Bessus and Nabarzanes, seized the unfortunate prince, shut him up in a close cart, and fled with him as their prisoner toward Bactria.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 185.2',
          by: 'S. N. Haskell',
          text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Bactria was the land between the Hindu Kush and the Oxus river, in today's northern Afghanistan, a rich satrapy of the Persian empire. Alexander spent two hard years subduing it and its neighbor Sogdiana, and married the Bactrian Roxana. After his death it became a Greek kingdom, the Greco-Bactrian kingdom, cut off from the West until nomads overran it in the second century BC.",
    references: [
      {
        title: 'Bactria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Bactria',
        read: '2026-12-21',
        note: 'Backs the context of Bactria, c. 2500 BC–10 BC.',
      },
      {
        title: 'Bactria',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Bactria',
        read: '2026-12-21',
        note: 'Backs the context of Bactria, c. 2500 BC–10 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'nimrod-babel',
    name: 'Nimrod and the founding of Babylon',
    kind: 'founding',
    when: {
      from: {
        year: 2200,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 43.2',
          by: 'Uriah Smith',
          text: 'golden head of this great historic image, was founded by Nimrod, the great-grandson of Noah, over two thousand years before Christ.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 601.1',
          by: 'Uriah Smith',
          text: 'The beginning of Nimrod’s kingdom was Babel, or Babylon; and the place was so called because God there confounded the language of the builders',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 28.2',
          by: 'S. N. Haskell',
          text: 'And Cush begat Nimrod: he began to be a mighty one in the earth.',
        },
        prophecy: {
          verse: 'Daniel 2:1',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 203.1',
          by: 'S. N. Haskell',
          text: 'Babylon dates from the tower of Babel which Nimrod and others built.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 301.1',
          by: 'S. N. Haskell',
          text: 'Then the name Babel was applied, which means confusion.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
    ],
    context:
      'Genesis names Nimrod as a mighty hunter whose kingdom began with Babel, Erech, Accad and Calneh in the land of Shinar. History knows the beginnings of Babylon only as a small town mentioned in the late third millennium BC, which grew into a capital under the Amorite dynasty of Hammurabi in the 1700s BC. Nineteenth-century writers often identified Nimrod with Babylonian heroes or kings, an identification no record confirms.',
    references: [
      {
        title: 'Nimrod',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nimrod',
        read: '2026-12-21',
        note: 'Backs the context of Nimrod and the founding of Babylon, c. 2200 BC.',
      },
      {
        title: 'Babylon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Babylon',
        read: '2026-12-21',
        note: 'Backs the context of Nimrod and the founding of Babylon, c. 2200 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'assyria',
    name: 'Assyria',
    kind: 'power',
    when: {
      from: {
        year: 2025,
        era: 'BC',
      },
      to: {
        year: 609,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 43.2',
          by: 'Uriah Smith',
          text: 'It appears that Nimrod 44 also founded the city of Nineveh, which afterward became the capital of Syria.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 72.2',
          by: 'Uriah Smith',
          text: 'Chaldea and Assyria are still the first divisions of the image; Media and Persia, the second; Macedonia, Greece, Thrace, Asia Minor, and Egypt, the third.',
        },
        prophecy: {
          verse: 'Daniel 2:44',
          symbol: 'The stone cut out without hands',
          links: ['stone-kingdom'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 77.1',
          by: 'S. N. Haskell',
          text: 'century B. C., when Israel was taken captive by the Assyrians, they were scattered through the cities of the Medes.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 90.1',
          by: 'S. N. Haskell',
          text: 'independent kingdom, while it was still a subject province of Assyria, Habakkuk, a prophet of Israel, had been given a view of its work',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 161.1',
          by: 'S. N. Haskell',
          text: 'Likewise Assyria, Babylon, Greece, and Rome; whatever the nation and whatever its place in time, its history is noted by the divine historian only',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
    ],
    context:
      'Assyria was the kingdom of the upper Tigris, with its capitals at Ashur and later Nineveh, whose kings from the ninth century BC built the first great empire of the Near East. Tiglath-pileser III, Shalmaneser V, Sargon II and Sennacherib conquered Syria, took Samaria and carried the northern kingdom of Israel into exile in 722 BC, and held Babylon as a subject province, often against its revolts. After the death of Ashurbanipal the empire broke up: Nabopolassar made Babylon independent in 626 BC, Babylonians and Medes destroyed Nineveh in 612 BC, and the last Assyrian army was beaten at Carchemish in 605 BC by Nebuchadnezzar.',
    references: [
      {
        title: 'Assyria',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Assyria',
        read: '2026-12-21',
        note: 'Backs the context of Assyria, c. 2025 BC–609 BC.',
      },
      {
        title: 'Neo-Assyrian Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Neo-Assyrian_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Assyria, c. 2025 BC–609 BC.',
      },
      {
        title: 'Assyria',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Assyria',
        read: '2026-12-21',
        note: 'Backs the context of Assyria, c. 2025 BC–609 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'babylon',
    name: 'Babylon',
    kind: 'power',
    when: {
      from: {
        year: 1894,
        era: 'BC',
      },
      to: {
        year: 539,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 21.2',
          by: 'Uriah Smith',
          text: 'of Judah, in the first year of Nebuchadnezzar, king of Babylon, at the commencement of the seventy years’ captivity, B. C. 606.',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 24.1',
          by: 'Uriah Smith',
          text: 'In the third year of the reign of Jehoiakim king of Judah came Nebuchadnezzar king of Babylon unto Jerusalem, and besieged it.',
        },
        prophecy: {
          verse: 'Daniel 1:1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 26.2',
          by: 'Uriah Smith',
          text: 'they might teach the learning and the tongue of the Chaldeans.',
        },
        prophecy: {
          verse: 'Daniel 1:3',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 28.1',
          by: 'Uriah Smith',
          text: 'like relation to the heathen divinities and worship of the Chaldeans.',
        },
        prophecy: {
          verse: 'Daniel 1:6',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 28.3',
          by: 'Uriah Smith',
          text: 'to avoid the use of Jewish names by the 29 Chaldeans than to indicate any change of sentiment or practice on the part of',
        },
        prophecy: {
          verse: 'Daniel 1:8',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 31.1',
          by: 'Uriah Smith',
          text: 'well versed in all the arts and sciences of the Chaldeans, else he would not have been qualified to examine others therein.',
        },
        prophecy: {
          verse: 'Daniel 1:17',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 32.2',
          by: 'Uriah Smith',
          text: 'From this point the Jews reckoned, while the Chaldeans reckoned from the time he commenced to reign alone, on the death of his father.',
        },
        prophecy: {
          verse: 'Daniel 2:1',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 32.3',
          by: 'Uriah Smith',
          text: 'Then the king commanded to call the magicians, and the astrologers, and the sorcerers, and the Chaldeans, for to show the king his dreams.',
        },
        prophecy: {
          verse: 'Daniel 2:2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 33.2',
          by: 'Uriah Smith',
          text: 'Then spake the Chaldeans to the king in Syriack, O King, live forever; tell thy servants the dream, and we will show the interpretation.',
        },
        prophecy: {
          verse: 'Daniel 2:3',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 34.1',
          by: 'Uriah Smith',
          text: 'The king answered and said to the Chaldeans, The thing is gone from me; if ye will not make known unto me the dream',
        },
        prophecy: {
          verse: 'Daniel 2:5',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 35.1',
          by: 'Uriah Smith',
          text: 'Then Daniel answered with counsel and wisdom to Arioch the captain of the king’s guard, which was gone forth to slay the wise men of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 2:14',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 38.3',
          by: 'Uriah Smith',
          text: 'the king had ordained to destroy the wise men of Babylon; he went and said thus unto him: Destroy not the wise men of',
        },
        prophecy: {
          verse: 'Daniel 2:24',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 40.2',
          by: 'Uriah Smith',
          text: 'who trusted in him; (3) He brought conspicuously before the Chaldean nation the knowledge of the true God; (4) He poured contempt on the',
        },
        prophecy: {
          verse: 'Daniel 2:29',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 41.2',
          by: 'Uriah Smith',
          text: 'Nebuchadnezzar, practicing the Chaldean religion, was an idolator.',
        },
        prophecy: {
          verse: 'Daniel 2:31',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 43.2',
          by: 'Uriah Smith',
          text: 'The kingdom of Babylon, which finally developed into the golden head of this great historic image, was founded by Nimrod, the great-grandson of Noah',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.3',
          by: 'Uriah Smith',
          text: 'death of Nebuchadnezzar, broke out that fatal war between the Babylonians and the Medes, which was to result in the utter subversion of the',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 56.3',
          by: 'Uriah Smith',
          text: 'That Babylon, Medo-Persia, and Grecia are represented respectively by the head of gold, the breast and arms of silver, and the sides of brass, is acknowledged by all.',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 58.4',
          by: 'Uriah Smith',
          text: 'We might as well confine the Babylonian empire to the single reign of Nebuchadnezzar, or that of Persia to the reign of Cyrus, as',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 72.2',
          by: 'Uriah Smith',
          text: 'Chaldea and Assyria are still the first divisions of the image; Media and Persia, the second; Macedonia, Greece, Thrace, Asia Minor, and Egypt, the third.',
        },
        prophecy: {
          verse: 'Daniel 2:44',
          symbol: 'The stone cut out without hands',
          links: ['stone-kingdom'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 75.1',
          by: 'Uriah Smith',
          text: 'gifts, and made him ruler over the whole province of Babylon, and chief of the governors over all the wise men of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 2:46',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 78.1',
          by: 'Uriah Smith',
          text: 'up in the plain of Dura, in the province of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 3:1',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 79.3',
          by: 'Uriah Smith',
          text: 'It was probably the invention of the Chaldeans.',
        },
        prophecy: {
          verse: 'Daniel 3:6',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 79.4',
          by: 'Uriah Smith',
          text: 'Wherefore at that time certain Chaldeans came near, and accused the Jews.',
        },
        prophecy: {
          verse: 'Daniel 3:8',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 83.3',
          by: 'Uriah Smith',
          text: 'Then the king promoted Shadrach, Meshach, and Abed-nego in the province of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 3:26',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 86.1',
          by: 'Uriah Smith',
          text: 'Therefore made I a decree to bring in all the wise men of Babylon before me, that they might make known unto me the interpretation of the dream.',
        },
        prophecy: {
          verse: 'Daniel 4:4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 90.2',
          by: 'Uriah Smith',
          text: 'At the end of twelve months he walked in the palace of the kingdom of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 4:28',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 94.2',
          by: 'Uriah Smith',
          text: 'On this account, Cyrus, who was then besieging Babylon, learned of its approach, and knew when to lay his plans for the overthrow of the city.',
        },
        prophecy: {
          verse: 'Daniel 5:1',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 95.2',
          by: 'Uriah Smith',
          text: 'The king cried aloud to bring in the astrologers, the Chaldeans, and the soothsayers.',
        },
        prophecy: {
          verse: 'Daniel 5:5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 96.1',
          by: 'Uriah Smith',
          text: 'I say, thy father, made master of the magicians, astrologers, Chaldeans, and soothsayers; 12.',
        },
        prophecy: {
          verse: 'Daniel 5:10',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 99.1',
          by: 'Uriah Smith',
          text: 'In that night was Belshazzar the king of the Chaldeans slain.',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 106.3',
          by: 'Uriah Smith',
          text: 'Daniel was a chief actor in the kingdom of Babylon in the hight of its glory; and from that time on, to the time',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 113.1',
          by: 'Uriah Smith',
          text: 'In the first year of Belshazzar king of Babylon Daniel had a dream and visions of his head upon his bed; then he wrote',
        },
        prophecy: {
          verse: 'Daniel 7:1',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 114.6',
          by: 'Uriah Smith',
          text: 'of gold of the great image, namely, the kingdom of Babylon, and the other beasts the succeeding kingdoms shown by that image.',
        },
        prophecy: {
          verse: 'Daniel 7:4',
          symbol: "The lion with eagle's wings",
          links: ['beast-lion'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 115.3',
          by: 'Uriah Smith',
          text: 'Medo-Persia fell short of Babylon in wealth and magnificence, and the brilliancy of its career.',
        },
        prophecy: {
          verse: 'Daniel 7:5',
          symbol: 'The bear with three ribs',
          links: ['beast-bear'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 117.2',
          by: 'Uriah Smith',
          text: 'more than fifty-one hundred miles], without including his return to Babylon.”',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
        cites: 'Rollin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 121.5',
          by: 'Uriah Smith',
          text: 'The territory and subjects of the Babylonian kingdom still existed, though made subject to the Persians.',
        },
        prophecy: {
          verse: 'Daniel 7:11',
          symbol: 'The judgment and the Son of man',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 124.2',
          by: 'Uriah Smith',
          text: 'The lion is a production of nature; but it must have the unnatural addition of two wings’ to represent the kingdom of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 7:19',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 145.1',
          by: 'Uriah Smith',
          text: 'As the Chaldeans had a particular interest both in the history and the prophecies from chapter 2:4 to the end of chapter 7, the',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 145.3',
          by: 'Uriah Smith',
          text: 'about twenty years of age when he was carried to Babylon in the first year of Nebuchadnezzar, B. C. 606, he was at this',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 146.2',
          by: 'Uriah Smith',
          text: 'This was then in the hands of the Babylonians, and there the king of Babylon had a royal palace.',
        },
        prophecy: {
          verse: 'Daniel 8:2',
          symbol: 'Shushan and the river Ulai',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 150.1',
          by: 'Uriah Smith',
          text: 'who had Asia Minor; (3) Seleucus, who had Syria and Babylon, and from whom came the line of kings known as the “Seleucidae,” so',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 180.1',
          by: 'Uriah Smith',
          text: 'The diadem was removed, and the crown taken off, when Israel was subjected to the kingdom of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 8:17',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 181.3',
          by: 'Uriah Smith',
          text: 'This could not be said of the Babylonians, Persians, or Greeks, in reference to the Jews; for the Chaldean and Greek languages were used',
        },
        prophecy: {
          verse: 'Daniel 8:23',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 183.1',
          by: 'Uriah Smith',
          text: 'In the first year of Darius the son of Ahasuerus, of the seed of the Medes, which was made king over the realm of the Chaldeans; 2.',
        },
        prophecy: {
          verse: 'Daniel 9:1',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 198.2',
          by: 'Uriah Smith',
          text: 'the Chaldaic (or Eastern Aramaic), the language then used at Babylon; and 199 thus we are furnished with the original document by virtue of',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 213.2',
          by: 'Uriah Smith',
          text: 'On the overthrow of the kingdom of Babylon by the Medes and Persians, B. C. 538, Darius, through the courtesy of his nephew, Cyrus, was permitted to occupy the throne.',
        },
        prophecy: {
          verse: 'Daniel 10:1',
          symbol: "Daniel's last vision opened",
          links: [],
        },
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 224.2',
          by: 'Uriah Smith',
          text: 'lay to the north of Palestine; Seleucus had Syria and Babylon, which lay principally to the east; and Ptolemy had Egypt and the neighboring',
        },
        prophecy: {
          verse: 'Daniel 11:5',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 227.1',
          by: 'Uriah Smith',
          text: 'murders, invaded Syria, slew Laodice, and proceeded as far as Babylon.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 532.2',
          by: 'Uriah Smith',
          text: 'The four parts of the great image of Daniel 2 represent four kingdoms, — Babylon, or Chaldea, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 8.2',
          by: 'S. N. Haskell',
          text: 'as prime minister in the court of the kingdom of Babylon-Babylon, the city of renown, clothed with such magnificence that inspiration has seen fit',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 14.1',
          by: 'S. N. Haskell',
          text: 'king of Judah, 607 B. C., Nebuchadnezzar, the king of Babylon, came unto Jerusalem and besieged it; that in the siege, Jehoiakim was given',
        },
        prophecy: {
          verse: 'Daniel 1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 28.1',
          by: 'S. N. Haskell',
          text: 'The history of Babylon is the story of the great controversy between Christ and Satan, begun in heaven, continued on earth, and which will',
        },
        prophecy: {
          verse: 'Daniel 2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 28.2',
          by: 'S. N. Haskell',
          text: 'Babylon grew, and its mighty walls three hundred and fifty feet in height and eighty-seven feet thick, with the massive gates of brass, were',
        },
        prophecy: {
          verse: 'Daniel 2:1',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 30.2',
          by: 'S. N. Haskell',
          text: 'Then the king commanded to call the magicians, and the astrologers, and the sorcerers, and the Chaldeans, for to show the king his dreams.',
        },
        prophecy: {
          verse: 'Daniel 2:2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 31.1',
          by: 'S. N. Haskell',
          text: 'their first year as wise men in the court of Babylon, having finished their three-years’ course in the schools.',
        },
        prophecy: {
          verse: 'Daniel 2:5',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 32.4',
          by: 'S. N. Haskell',
          text: 'The schools of Babylon developed pride, love of pleasure, haughtiness, and self-esteem.',
        },
        prophecy: {
          verse: 'Daniel 2:10',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 33.4',
          by: 'S. N. Haskell',
          text: 'the king had ordained to destroy the wise men of Babylon: he went and said thus unto him: Destroy not the wise men of',
        },
        prophecy: {
          verse: 'Daniel 2:24',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 34.3',
          by: 'S. N. Haskell',
          text: 'Put yourselves in array against Babylon round about: all ye that bend the bow, shoot at her, spare no arrows: for she hath sinned against the Lord.',
        },
        prophecy: {
          verse: 'Daniel 2:26',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 36.3',
          by: 'S. N. Haskell',
          text: 'Babylon MarginI will go after my lovers, that give me my bread and my water, my wool and my flax, mine oil and my drink.',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 37.2',
          by: 'S. N. Haskell',
          text: 'The history of the city of Babylon is put on record because it is God’s object lesson to the world of to-day.',
        },
        prophecy: {
          verse: 'Daniel 2:48',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 39.1',
          by: 'S. N. Haskell',
          text: 'Meshach, and Abed-nego were appointed rulers in the province of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 3',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
        cites: 'Usher’s',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 39.2',
          by: 'S. N. Haskell',
          text: 'up in the plain of Dura, in the province of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 3:1',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 40.6',
          by: 'S. N. Haskell',
          text: 'It was wholly in accordance with the religion, the education, and the government of Babylon, for the king to erect an image such as he did.',
        },
        prophecy: {
          verse: 'Daniel 3:7',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 41.2',
          by: 'S. N. Haskell',
          text: 'Wherefore at that time certain Chaldeans came near, and accused the Jews.',
        },
        prophecy: {
          verse: 'Daniel 3:8',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 42.3',
          by: 'S. N. Haskell',
          text: 'thou hast set over the affairs of the province of Babylon, Shadrach, Meshach, and Abed-nego; these men, O king, have not regarded thee; they',
        },
        prophecy: {
          verse: 'Daniel 3:10',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 44.3',
          by: 'S. N. Haskell',
          text: 'Evidently by the teachings of the Jews in the court of Babylon and in remembrance of his vision.',
        },
        prophecy: {
          verse: 'Daniel 3:23',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 45.2',
          by: 'S. N. Haskell',
          text: 'The history of the Jews was told from mouth to mouth as those unacquainted with the three Hebrews asked who they were and how they came into Babylon.',
        },
        prophecy: {
          verse: 'Daniel 3:26',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 46.3',
          by: 'S. N. Haskell',
          text: 'We are told that they were advanced to higher positions in the province of Babylon, but we hear nothing further of them.',
        },
        prophecy: {
          verse: 'Daniel 3:29',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 47.2',
          by: 'S. N. Haskell',
          text: 'Then the king promoted Shadrach, Meshach, and Abed-nego, in the province of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 3:30',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 50.1',
          by: 'S. N. Haskell',
          text: 'It is a public document written by Nebuchadnezzar, king of Babylon, after his humiliation by the God of heaven.',
        },
        prophecy: {
          verse: 'Daniel 4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 50.2',
          by: 'S. N. Haskell',
          text: 'put his “sword into the hand of the king of Babylon,” and had made use of this monarch to punish other nations which had',
        },
        prophecy: {
          verse: 'Daniel 4:1',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 51.3',
          by: 'S. N. Haskell',
          text: 'will give the land of Egypt unto Nebuchadrezzar king of Babylon; and he shall take her multitude, and take her spoil, and take her',
        },
        prophecy: {
          verse: 'Daniel 4:4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 54.2',
          by: 'S. N. Haskell',
          text: 'Wherever Babylon laid her hand in conquest, Margin20.',
        },
        prophecy: {
          verse: 'Daniel 4:20',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 56.3',
          by: 'S. N. Haskell',
          text: 'We would have healed Babylon, but she is not healed: forsake her, and let us go every one into his own country: for her',
        },
        prophecy: {
          verse: 'Daniel 4:6',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 57.1',
          by: 'S. N. Haskell',
          text: 'kingdom with pride and satisfaction, exclaimed, “Is not this great Babylon, that I have built for the house of the kingdom by the might',
        },
        prophecy: {
          verse: 'Daniel 4:24',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 60.1',
          by: 'S. N. Haskell',
          text: 'The history of the Babylonian nation reveals to the one who searches for hidden principles, all that is necessary in order to understand the',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 64.4',
          by: 'S. N. Haskell',
          text: 'On going into Babylon they had been instructed by the Lord to build houses and plant vineyards, to marry and increase in numbers, and',
        },
        prophecy: {
          verse: 'Daniel 5:2',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 68.1',
          by: 'S. N. Haskell',
          text: 'In the dens of Babylon, men steeped in vice continued their wild orgies; in the palace halls Belshazzar feasted with a thousand of his lords.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 68.2',
          by: 'S. N. Haskell',
          text: 'The voice of them that flee and escape out of the land of Babylon, to declare in Zion the vengeance of the Lord our God, the vengeance of his temple.',
        },
        prophecy: {
          verse: 'Daniel 5:1',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 69.3',
          by: 'S. N. Haskell',
          text: 'But this was a lesson which the rulers of Babylon had not yet learned.',
        },
        prophecy: {
          verse: 'Daniel 5:5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 74.3',
          by: 'S. N. Haskell',
          text: 'Soon one post was running to “meet another, and one messenger to meet another, to show the king of Babylon that his city is taken at one end.”',
        },
        prophecy: {
          verse: 'Daniel 5:28',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 75.4',
          by: 'S. N. Haskell',
          text: 'Elam had revolted from Babylon, in fulfillment of the prophecy of Jeremiah.',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 77.1',
          by: 'S. N. Haskell',
          text: 'The first five chapters of the book of Daniel relate the history of the kingdom of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 78.2',
          by: 'S. N. Haskell',
          text: 'lo, I will raise and cause to come up against Babylon an assembly of great nations from the north country: and they shall set',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 80.1',
          by: 'S. N. Haskell',
          text: 'They are the off-shoots from that same root of Babylon, and by studying the iniquity of to-day, we can know the sins against which Daniel had to stand.',
        },
        prophecy: {
          verse: 'Daniel 6:2',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 82.3',
          by: 'S. N. Haskell',
          text: 'The heart of God was drawn toward Babylon.',
        },
        prophecy: {
          verse: 'Daniel 6:5',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 85.3',
          by: 'S. N. Haskell',
          text: 'And Zedekiah the king said unto Jeremiah, I am afraid of the Jews that are fallen to the Chaldeans, lest they deliver me into their hand, and they mock me.',
        },
        prophecy: {
          verse: 'Daniel 6:14',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 88.1',
          by: 'S. N. Haskell',
          text: 'The first half of the book of Daniel deals with questions pertaining particularly to the kingdom of Babylon as it existed in the days of the prophet.',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 89.2',
          by: 'S. N. Haskell',
          text: 'In the first year of Belshazzar king of Babylon Daniel had a dream and visions of his head upon his bed: then he wrote',
        },
        prophecy: {
          verse: 'Daniel 7:1',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 90.2',
          by: 'S. N. Haskell',
          text: 'This is Babylon as Habakkuk saw it.',
        },
        prophecy: {
          verse: 'Daniel 7:17',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 93.2',
          by: 'S. N. Haskell',
          text: 'Rome in religion renewed all the religious errors of Babylon, and in education she followed in the footsteps of her great mother.',
        },
        prophecy: {
          verse: 'Daniel 7:7',
          symbol: 'The fourth beast with ten horns',
          links: ['beast-fourth', 'ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 95.3',
          by: 'S. N. Haskell',
          text: 'those pagan principles which had lived since the days of Babylon took the name and outward form of Christianity, the power which bore sway',
        },
        prophecy: {
          verse: 'Daniel 7:20',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 102.2',
          by: 'S. N. Haskell',
          text: 'Babylon fell because she imputed her power unto the gods.',
        },
        prophecy: {
          verse: 'Daniel 7:11',
          symbol: 'The judgment and the Son of man',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 104.1',
          by: 'S. N. Haskell',
          text: 'Wickedness increased in the kingdom of Babylon, and no reverence whatever was shown for God or his people.',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 105.2',
          by: 'S. N. Haskell',
          text: 'At the fall of Babylon one hundred and twenty provinces recognized the authority of Cyrus and Darius.',
        },
        prophecy: {
          verse: 'Daniel 8:3',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.1',
          by: 'S. N. Haskell',
          text: 'been a rod in the hand of God to overthrow Babylon in its wickedness, repeated her sins, and in turn met the same fate.',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 116.2',
          by: 'S. N. Haskell',
          text: 'have built river walls exceeding the height of those of Babylon, to keep men away from the waters and to break the influence of',
        },
        prophecy: {
          verse: 'Daniel 8:25',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 118.1',
          by: 'S. N. Haskell',
          text: 'In the meantime he had been called from Shushan into Babylon and into the king’s court to interpret the strange writing on the wall.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 119.2',
          by: 'S. N. Haskell',
          text: 'Some who were in Babylon were careless and indifferent concerning the truth of God.',
        },
        prophecy: {
          verse: 'Daniel 9:3',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 126.2',
          by: 'S. N. Haskell',
          text: 'Then Darius the king made a decree, and search was made in the house of the rolls, where the treasures were laid up in Babylon.',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 154.2',
          by: 'S. N. Haskell',
          text: 'The sins of Babylon dazzled the eyes of the Jews who beheld them, and the voice of their God was but faintly heard.',
        },
        prophecy: {
          verse: 'Daniel 10',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 161.1',
          by: 'S. N. Haskell',
          text: 'The angel began with the history of the Persian kingdom, for at the time of the vision the Babylonian monarchy was entirely gone.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 179.3',
          by: 'S. N. Haskell',
          text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 180.1',
          by: 'S. N. Haskell',
          text: 'Medo-Persia was a daughter of Babylon, and she played the harlot also; that is, she partook of the sins of Babylon, and departed from the living God.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 201.2',
          by: 'S. N. Haskell',
          text: 'Babylon was an example of Satan’s power to establish a religion which counterfeited the heavenly worship.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 216.2',
          by: 'S. N. Haskell',
          text: 'In Babylon he had sought to make men drunk with idolatry; working through Medo-Persia he had hoped to slay those who were faithful to',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 221.1',
          by: 'S. N. Haskell',
          text: 'Babylon, Persia, Greece, and Rome had attempted the overthrow of truth, but there had been a constantly increasing grandeur in place of defeat.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 232.2',
          by: 'S. N. Haskell',
          text: 'among these holy vessels, for at the time of the Babylonian captivity, “the prophet, being warned of God, commanded the tabernacle and the ark',
        },
        prophecy: {
          verse: 'Daniel 11:28',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The fully developed papacy was not the work of one nor of two years any more than the universal power of Babylon, Medo-Persia, or Greece was an immediate acquisition.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 237.2',
          by: 'S. N. Haskell',
          text: 'It was Egyptian or Babylonian bondage for the Christian church.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 251.2',
          by: 'S. N. Haskell',
          text: 'From Babylon to the end of time a golden stream connected heaven and earth, as if the heavens were open and the dove of peace were descending.',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 261.4',
          by: 'S. N. Haskell',
          text: 'faith which separates every family from the culture of Egypt, Babylon, and Greece, and instead turns the hearts of parents to their children, binding',
        },
        prophecy: {
          verse: 'Daniel 12:4',
          symbol: 'Knowledge increased at the time of the end',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 12.3',
          by: 'S. N. Haskell',
          text: 'From his own day, when Babylon bore universal sway, until nations should be no more, Daniel was shown the world’s history.',
        },
        prophecy: {
          verse: 'Revelation 1:9',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 14.1',
          by: 'S. N. Haskell',
          text: 'The Hebrew prophet Daniel, was in the schools of Chaldea three years, during which time God revealed to the wise men of Babylon the',
        },
        prophecy: {
          verse: 'Revelation 1',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 148.2',
          by: 'S. N. Haskell',
          text: 'This lesson was taught by Nebuchadnezzar, the Babylonian monarch.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 225.1',
          by: 'S. N. Haskell',
          text: '226 of them in the order of their existence, were Babylon, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:1',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 240.1',
          by: 'S. N. Haskell',
          text: '241 of Babylon, Persia and Greece, in the once free and liberty loving America, will be the complete healing of the deadly wound.',
        },
        prophecy: {
          verse: 'Revelation 13:12',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 244.3',
          by: 'S. N. Haskell',
          text: 'when surrounded on all sides by the concentrated iniquity of Babylon, Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:18',
          symbol: 'The number of the beast',
          links: ['sea-beast', 'rome-666'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 253.1',
          by: 'S. N. Haskell',
          text: 'In the time of Babylonian supremacy it was the avowed object of Satan to hide the everlasting Gospel beneath a flood of false worship',
        },
        prophecy: {
          verse: 'Revelation 14',
          symbol: "The three angels' messages",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 291.1',
          by: 'S. N. Haskell',
          text: 'The picture is that of the orgies of ancient Babylon or the mysteries of Greece.',
        },
        prophecy: {
          verse: 'Revelation 17:1',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 295.1',
          by: 'S. N. Haskell',
          text: 'This was true in all the heathen kingdoms, Babylon, Persia, Greece, and Rome, until after the birth of Christ.',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 296.2',
          by: 'S. N. Haskell',
          text: 'Henceforth lordly Rome, which, like Babylon of old, had prided itself upon the fact that it was the master of the world, was guided and controlled by a prostitute woman.',
        },
        prophecy: {
          verse: 'Revelation 17:10',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 301.2',
          by: 'S. N. Haskell',
          text: 'completion, he built, sixteen hundred years later, the city of Babylon, which became the capital of the world.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 303.1',
          by: 'S. N. Haskell',
          text: 'complete ruin, and travellers to-day corroborate the words of Isaiah, “Babylon, the glory of kingdoms, the beauty of the Chaldees’ excellency, shall be as',
        },
        prophecy: {
          verse: 'Revelation 18:4',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 1.1',
          by: 'James White',
          text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 26.1',
          by: 'James White',
          text: 'She who had ruled over the nations sat in the dust, like a second Babylon, and there was no throne, where the Caesars had reigned.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 53.1',
          by: 'James White',
          text: 'In the prophetic description of the fall of Babylon, they who rode on horses are described as holding the bow and the lance; but',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 54.2',
          by: 'James White',
          text: 'their strength, but were they more solid than those of Babylon, I could oppose an engine of superior power; the position and management of',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 132.1',
          by: 'Josiah Litch',
          text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 157.1',
          by: 'Josiah Litch',
          text: 'She who had ruled over the nations sat in the dust, like a second Babylon, and there was no throne, where the Cæsars had reigned.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 184.3',
          by: 'Josiah Litch',
          text: 'In the prophetic description of the full of Babylon, they who rode on horses are described as holding the bow and the lance; but',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 185.2',
          by: 'Josiah Litch',
          text: 'their strength, but were they more solid than those of Babylon, I could oppose an engine of superior power; the position and management of',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Daubuz',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 264.2',
          by: 'Alexander Keith',
          text: 'like a second Babylon, and there was no throne, where the Cæsars had reigned.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 343.2',
          by: 'Alexander Keith',
          text: 'In the prophetic description of the fall of Babylon, they who rode on horses are described as holding the bow and the lance; but',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Babylon was a city on the Euphrates in southern Mesopotamia, capital of an old kingdom under Hammurabi and, from 626 to 539 BC, of the Neo-Babylonian or Chaldean empire. Under Nabopolassar and Nebuchadnezzar it overthrew Assyria and ruled from the Persian Gulf to the borders of Egypt. The city was famed for its double walls, its temple of Marduk with its ziggurat, and its wealth. Cyrus of Persia took it in 539 BC, and it slowly declined under the Persians, Alexander and the Seleucids until it was deserted.',
    references: [
      {
        title: 'Babylon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Babylon',
        read: '2026-12-21',
        note: 'Backs the context of Babylon, c. 1894 BC–539 BC.',
      },
      {
        title: 'Neo-Babylonian Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Neo-Babylonian_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Babylon, c. 1894 BC–539 BC.',
      },
      {
        title: 'Babylon ancient city Mesopotamia Asia',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/place/Babylon-ancient-city-Mesopotamia-Asia',
        read: '2026-12-21',
        note: 'Backs the context of Babylon, c. 1894 BC–539 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'bel-marduk',
    name: 'Bel (Marduk), god of Babylon',
    kind: 'other',
    when: {
      from: {
        year: 1800,
        era: 'BC',
      },
      to: {
        year: 100,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 28.1',
          by: 'Uriah Smith',
          text: 'given to Daniel, signified keeper of the hid treasures of Bel; Shadrach, inspiration of the sun (which the Chaldeans worshiped); Meshach, of the goddess',
        },
        prophecy: {
          verse: 'Daniel 1:6',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 46.2',
          by: 'Uriah Smith',
          text: 'terrace, till they equaled in hight the walls themselves, its temple of Belus, three miles in circumference, its two royal palaces, one three and',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'Xerxes, on his return from Greece, plundered the temple of Belus of its immense wealth, and then laid the lofty structure in ruins.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 52.1',
          by: 'S. N. Haskell',
          text: 'was known as Belteshazzar, a son of the heathen god Bel, but Daniel himself always retained his own Hebrew name.',
        },
        prophecy: {
          verse: 'Daniel 4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 52.3',
          by: 'S. N. Haskell',
          text: 'Bel boweth down, Nebo stoopeth; their idols were upon the beasts, and upon the cattle: your carriages were heavy laden; they are a burden to the weary beast.',
        },
        prophecy: {
          verse: 'Daniel 4:9',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 68.1',
          by: 'S. N. Haskell',
          text: 'The golden cup filled with wine was raised and the blessing of Bel invoked, but it never reached the lips of the half-intoxicated king.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 304.3',
          by: 'S. N. Haskell',
          text: 'And I will punish Bel in Babylon, and I will bring forth out of his mouth that which he hath swallowed up: and the',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
    ],
    context:
      "Bel, meaning lord, was the title of Marduk, the chief god of Babylon. His great temple Esagila stood in the city, with the seven-stage ziggurat Etemenanki beside it, which Herodotus calls the temple of Belus and which many have linked with the tower of Babel. Each new year the king took the hand of Bel's statue in a festival that renewed his right to rule. Nebuchadnezzar's inscriptions name Marduk as his lord, and Daniel's Babylonian name Belteshazzar was formed on Bel.",
    references: [
      {
        title: 'Marduk',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Marduk',
        read: '2026-12-21',
        note: 'Backs the context of Bel (Marduk), god of Babylon, c. 1800 BC–100 AD.',
      },
      {
        title: 'Etemenanki',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Etemenanki',
        read: '2026-12-21',
        note: 'Backs the context of Bel (Marduk), god of Babylon, c. 1800 BC–100 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'carthage',
    name: 'Carthage',
    kind: 'place',
    when: {
      from: {
        year: 814,
        era: 'BC',
      },
      to: {
        year: 698,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 253.2',
          by: 'Uriah Smith',
          text: 'of escape, fled in their ships, and took refuge in Carthage, and in the islands of the Ionian and Aegean Seas.',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 458.1',
          by: 'Uriah Smith',
          text: 'From the port of Carthage he repeatedly made piratical sallies, and preyed on the Roman commerce, and waged war with that empire.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 204.3',
          by: 'S. N. Haskell',
          text: 'Carthage, a rival city on the south of the Mediterranean, was the first point of attack, and for one hundred years Rome fought for supremacy.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 231.2',
          by: 'S. N. Haskell',
          text: 'Belisarius was hastened in his march toward Carthage by enemies of Gelimer and friends of the Catholic creed.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 51.1',
          by: 'S. N. Haskell',
          text: 'In illustration of this spirit, history gives the details of the execution of Cyprian, bishop of Carthage.',
        },
        prophecy: {
          verse: 'Revelation 2',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'A few years later, they were sole possessors of Carthage and northern Africa.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 154.1',
          by: 'S. N. Haskell',
          text: 'The Roman army stood under the walls of Carthage.',
        },
        prophecy: {
          verse: 'Revelation 8:9',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 12.2',
          by: 'James White',
          text: 'year they equipped a formidable navy in the port of Carthage; and Genseric himself, though in a very advanced age, still commanded in person',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 24.1',
          by: 'James White',
          text: 'court of Rome to the shores of Africa, and transforming Carthage into another Constantinople.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 143.3',
          by: 'Josiah Litch',
          text: 'year they equipped a formidable navy in the port of Carthage; and Genseric himself, though in a very advanced age, still commanded in person',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 155.1',
          by: 'Josiah Litch',
          text: 'court of Rome to the shores of Africa, and transforming Carthage into another Constantinople.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 240.4',
          by: 'Alexander Keith',
          text: 'maritime colony of Hippo, about two hundred miles westward of Carthage, had formerly acquired the distinguished epithet of Regius, from the residence of Numidian',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 258.3',
          by: 'Alexander Keith',
          text: 'court of Rome to the shores of Africa, and transforming Carthage into another Constantinople.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "Carthage, on the coast of today's Tunisia, was founded by Phoenicians from Tyre, by tradition in 814 BC, and became the head of a trading empire in the western Mediterranean until Rome destroyed it in 146 BC. Refounded as a Roman colony, it was the capital of Roman Africa and a great Christian center. Genseric's Vandals seized it by surprise on 19 October 439 and made its harbor the base of their fleet; Belisarius retook it in 533, and the Arabs destroyed it in 698.",
    references: [
      {
        title: 'Carthage',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Carthage',
        read: '2026-12-21',
        note: 'Backs the context of Carthage, 814 BC–698 AD.',
      },
      {
        title: 'Ancient Carthage',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ancient_Carthage',
        read: '2026-12-21',
        note: 'Backs the context of Carthage, 814 BC–698 AD.',
      },
      {
        title: 'Carthage ancient city Tunisia',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/place/Carthage-ancient-city-Tunisia',
        read: '2026-12-21',
        note: 'Backs the context of Carthage, 814 BC–698 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'caranus-aegae',
    name: 'Caranus and the goats of Aegae',
    kind: 'founding',
    when: {
      from: {
        year: 808,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 147.3',
          by: 'Uriah Smith',
          text: 'two hundred years before the time of Daniel, were called AEgeadae, the goats’ people;” the origin of which name he explains, according to heathen',
        },
        prophecy: {
          verse: 'Daniel 8:5',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 274.4',
          by: 'Alexander Keith',
          text: '(A. D. 611) the fortifications of Merdin, Dara, Amida, and Edessa were successively besieged, reduced, and destroyed by the Persian monarch: he passed the',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      "Ancient legend named Caranus, a descendant of Heracles from Argos, as the first king of Macedon, dating him to the eighth or ninth century BC. The tale says an oracle told him to follow goats, and he founded his capital where they led him, at Edessa, renamed Aegae, from the Greek word for goats. Aegae, at modern Vergina, stayed the royal burial place; Philip II was murdered there in 336 BC. Historians treat Caranus as a later invention, the dynasty's founder in older tradition being Perdiccas I.",
    references: [
      {
        title: 'Caranus of Macedon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Caranus_of_Macedon',
        read: '2026-12-21',
        note: 'Backs the context of Caranus and the goats of Aegae, c. 808 BC.',
      },
      {
        title: 'Aigai',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Aigai',
        read: '2026-12-21',
        note: 'Backs the context of Caranus and the goats of Aegae, c. 808 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'delphi',
    name: 'The oracle of Delphi',
    kind: 'place',
    when: {
      from: {
        year: 800,
        era: 'BC',
      },
      to: {
        year: 390,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 182.2',
          by: 'S. N. Haskell',
          text: 'a rent in a rock over which the temple of Delphi was built.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'Delphi, on the slopes of Mount Parnassus in central Greece, held the temple of Apollo where a priestess, the Pythia, gave oracles believed to come from the god, said by ancient writers to be inspired by vapours rising from a cleft in the rock. Cities and kings consulted it for centuries before war, colonizing or lawmaking. Its influence faded under Rome, and the oracle fell silent after the Christian emperor Theodosius banned pagan worship in the 390s.',
    references: [
      {
        title: 'Delphi',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Delphi',
        read: '2026-12-21',
        note: 'Backs the context of The oracle of Delphi, c. 800 BC–390 AD.',
      },
      {
        title: 'Pythia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pythia',
        read: '2026-12-21',
        note: 'Backs the context of The oracle of Delphi, c. 800 BC–390 AD.',
      },
      {
        title: 'Delphi',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Delphi',
        read: '2026-12-21',
        note: 'Backs the context of The oracle of Delphi, c. 800 BC–390 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'rome',
    name: 'Roman empire',
    kind: 'power',
    when: {
      from: {
        year: 753,
        era: 'BC',
      },
      to: {
        year: 476,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.2',
          by: 'Uriah Smith',
          text: 'Thus Babylon never conquered Grecia or Rome; but Rome was founded before Babylon had risen to the zenith of its power.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 56.3',
          by: 'Uriah Smith',
          text: 'One kingdom did this, and one only, and that was Rome.',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.5',
          by: 'Uriah Smith',
          text: 'Rome, before its division into ten kingdoms, lost that iron tenacity which it possessed to a superlative degree during the first centuries of its career.',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 66.1',
          by: 'Uriah Smith',
          text: 'With Rome fell the last of the universal empires belonging to this world in its present state.',
        },
        prophecy: {
          verse: 'Daniel 2:43',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 69.2',
          by: 'Uriah Smith',
          text: 'by verses 41-43 this side of the division of the Roman empire into ten kingdoms; which division was accomplished, as already noticed, between 351',
        },
        prophecy: {
          verse: 'Daniel 2:44',
          symbol: 'The stone cut out without hands',
          links: ['stone-kingdom'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 118.2',
          by: 'Uriah Smith',
          text: 'Under chapter 2:40 are given some reasons for supposing this power to be Rome.',
        },
        prophecy: {
          verse: 'Daniel 7:7',
          symbol: 'The fourth beast with ten horns',
          links: ['beast-fourth', 'ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 118.4',
          by: 'Uriah Smith',
          text: 'to the supremacy in the church of the bishop of Rome.',
        },
        prophecy: {
          verse: 'Daniel 7:8',
          symbol: 'The little horn and the three horns plucked up',
          links: ['little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 121.5',
          by: 'Uriah Smith',
          text: 'So of the Persian kingdom in respect to Grecia, and of Grecia in respect to Rome.',
        },
        prophecy: {
          verse: 'Daniel 7:11',
          symbol: 'The judgment and the Son of man',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 125.2',
          by: 'Uriah Smith',
          text: 'The rise of the ten horns, or the division of Rome into ten kingdoms, between the years A. D. 351 and 483, has already been noticed.',
        },
        prophecy: {
          verse: 'Daniel 7:21',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: 'A. D. 351',
          year: {
            year: 351,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 126.3',
          by: 'Uriah Smith',
          text: 'Perhaps enough has already been said respecting the fourth beast (Rome) and the ten horns, or ten kingdoms, which arose therefrom.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 144.1',
          by: 'Uriah Smith',
          text: 'July 21, 1870, in the great Ecumenical Council assembled at Rome, it was deliberately decreed, by a vote of 538 against 2, that the pope was infallible.',
        },
        prophecy: {
          verse: 'Daniel 7:27',
          symbol: 'The judgment and the kingdom given to the saints',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 151.2',
          by: 'Uriah Smith',
          text: 'The first is that the “little horn” here introduced denotes the Syrian king, Antiochus Epiphanes; the second, that it denotes the Roman power.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 158.1',
          by: 'Uriah Smith',
          text: 'Medo-Persia was pagan; Grecia was pagan; Rome in its first phase was pagan; these all were embraced in the “daily.”',
        },
        prophecy: {
          verse: 'Daniel 8:13',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 180.1',
          by: 'Uriah Smith',
          text: 'It was overturned again by the Medes and Persians, again by the Grecians, again by the Romans, corresponding to the three times the word is repeated by the prophet.',
        },
        prophecy: {
          verse: 'Daniel 8:17',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 181.2',
          by: 'Uriah Smith',
          text: 'Apply it to Rome, as set forth in remarks on verse 9, and all is harmonious and clear.',
        },
        prophecy: {
          verse: 'Daniel 8:23',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 189.1',
          by: 'Uriah Smith',
          text: 'But Daniel had no difficulty in understanding what the angel told him about the ram, he-goat, and little horn, the kingdoms of Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Daniel 9:22',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 194.3',
          by: 'Uriah Smith',
          text: 'to suppose that Josephus was so much afraid of the Romans that he refrained 195 from telling the world that he thought the fourth',
        },
        prophecy: {
          verse: 'Daniel 9:24',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
        cites: 'Josephus',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 201.2',
          by: 'Uriah Smith',
          text: 'eras was reckoned from the building of the city of Rome — ab urbe condita, expressed by the abbreviation A. U. C., or more',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 231.1',
          by: 'Uriah Smith',
          text: 'Henceforth the name of Rome stands upon the historic page, destined for long ages to control the affairs of the world, and exert a',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.1',
          by: 'Uriah Smith',
          text: 'of the young king of Egypt was entrusted by the Roman Senate to M. Emilius Lepidus, who appointed Aristomenes, an old and experienced minister',
        },
        prophecy: {
          verse: 'Daniel 11:15',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.5',
          by: 'Uriah Smith',
          text: 'Although Egypt could not stand before Antiochus, the king of the north, Antiochus could not stand before the Romans, who now came against him.',
        },
        prophecy: {
          verse: 'Daniel 11:16',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 235.3',
          by: 'Uriah Smith',
          text: 'Verse 16 brought us down to the conquest of Syria and Judea by the Romans.',
        },
        prophecy: {
          verse: 'Daniel 11:17',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 238.4',
          by: 'Uriah Smith',
          text: 'prediction between the victory over Pharnaces, and Caesar’s death at Rome, as brought to view in the following verse.',
        },
        prophecy: {
          verse: 'Daniel 11:18',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 239.2',
          by: 'Uriah Smith',
          text: 'Returning to Rome, the “fort of his own land,” he was made perpetual dictator; and such other powers and honors were granted him as',
        },
        prophecy: {
          verse: 'Daniel 11:19',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 240.1',
          by: 'Uriah Smith',
          text: 'He was the most exacting tax collector the Roman world had up to that time ever seen.”',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 240.4',
          by: 'Uriah Smith',
          text: 'Tiberius Caesar next appeared after Augustus Caesar on the Roman throne.',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 244.2',
          by: 'Uriah Smith',
          text: 'prophecy from the 14th verse; and that this is the Roman power is shown beyond controversy in the fulfillment of the prophecy in three',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 246.3',
          by: 'Uriah Smith',
          text: 'The usual manner in which nations had, before the days of Rome, entered upon valuable provinces and rich territory, was by war and conquest.',
        },
        prophecy: {
          verse: 'Daniel 11:24',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 246.7',
          by: 'Uriah Smith',
          text: 'this side of the league between the Jews and the Romans, B. C. 161, to the time when Rome had acquired universal dominion.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 250.1',
          by: 'Uriah Smith',
          text: 'Antony and sister of Caesar, declared to the people of Rome at the time Antony divorced her, that she had consented to marry him',
        },
        prophecy: {
          verse: 'Daniel 11:27',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 250.3',
          by: 'Uriah Smith',
          text: 'He returned to Rome with abundant honors and riches; for, says Prideaux (II, 380), “At this time such vast riches were brought to Rome',
        },
        prophecy: {
          verse: 'Daniel 11:28',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
        cites: 'Prideaux',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 252.4',
          by: 'Uriah Smith',
          text: 'Rome then lost its prestige.',
        },
        prophecy: {
          verse: 'Daniel 11:29',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 253.2',
          by: 'Uriah Smith',
          text: 'The prophetic narrative still has reference to the power which has been the subject of the prophecy from the sixteenth verse; namely, Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 254.4',
          by: 'Uriah Smith',
          text: '“And they shall pollute the sanctuary of strength,” or Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 264.2',
          by: 'Uriah Smith',
          text: 'the end should come, this power which the Church of Rome had possessed to punish heretics, which had been the cause of so much',
        },
        prophecy: {
          verse: 'Daniel 11:35',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 275.1',
          by: 'Uriah Smith',
          text: 'the end, occurred on the 10th of February, 1798, when Rome fell into the hands of Berthier, the general of the French.',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 284.1',
          by: 'Uriah Smith',
          text: 'of stripping the pope of his temporal power, and making Rome the capital of the nation.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 330.5',
          by: 'Uriah Smith',
          text: 'expression is parallel to 1 Corinthians 15:20, 23; Hebrews 1:6; Romans 8:29; and Colossians 1:15, 18, where we find such expressions applied to Christ',
        },
        prophecy: {
          verse: 'Revelation 1:4',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 336.1',
          by: 'Uriah Smith',
          text: 'desolate character of this island, it was used, under the Roman empire, as a place of banishment, which accounts for the exile of John',
        },
        prophecy: {
          verse: 'Revelation 1:9',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 352.2',
          by: 'Uriah Smith',
          text: 'He says (Romans 2:28, 29): “For he is not a Jew which is one outwardly; neither is that circumcision which is outward in the',
        },
        prophecy: {
          verse: 'Revelation 2:8',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 355.3',
          by: 'Uriah Smith',
          text: 'that time many of them suffered martyrdom in Constantinople and Rome, where the bishops and popes began to exercise the power which soon after',
        },
        prophecy: {
          verse: 'Revelation 2:12',
          symbol: 'The church of Pergamos',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 375.1',
          by: 'Uriah Smith',
          text: 'Romans 4:13, 14.',
        },
        prophecy: {
          verse: 'Revelation 3:14',
          symbol: 'The church of Laodicea',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 397.3',
          by: 'Uriah Smith',
          text: 'Romans 4:13; Galatians 3:29; Psalms 37:11; Matthew 5:5; 2 Peter 3:13; Isaiah 65:17-25; Revelation 21:1-5.',
        },
        prophecy: {
          verse: 'Revelation 5:8',
          symbol: 'The sealed book and the Lamb',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 407.3',
          by: 'Uriah Smith',
          text: 'This was true among the Roman emperors from the days of Constantine until the reign of Justinian, when he gave the same judicial power',
        },
        prophecy: {
          verse: 'Revelation 6:5',
          symbol: 'The third seal: the black horse',
          links: ['seven-seals'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 412.2',
          by: 'Uriah Smith',
          text: 'Thus the Church of Rome, which then molded the sentiment of the principal nations 413 of the earth, spared no pains to make her victims an abhorring unto all flesh.',
        },
        prophecy: {
          verse: 'Revelation 6:9',
          symbol: 'The fifth seal: the souls under the altar',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 437.3',
          by: 'Uriah Smith',
          text: 'By a comparison of Genesis 17:11 with Romans 4:11, and Revelation 7:3 with Ezekiel 9:4, in connection with the above definition, the reader will',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 446.2',
          by: 'Uriah Smith',
          text: 'Paul explains in Romans 11:17-24.',
        },
        prophecy: {
          verse: 'Revelation 7:4',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 454.3',
          by: 'Uriah Smith',
          text: 'and 7, commencing with the breaking up of the old Roman empire into its ten divisions, of which, in the first four trumpets, we',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 455.5',
          by: 'Uriah Smith',
          text: 'The first sore and heavy judgment which fell on Western Rome in its downward course, was the war with the Goths under Alaric, who opened the way for later inroads.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 457.5',
          by: 'Uriah Smith',
          text: 'The Roman empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,” etc., in allusion to',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 461.1',
          by: 'Uriah Smith',
          text: 'In the interpretation and application of this passage, we are brought to the third important event which resulted in the subversion of the Roman empire.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 463.2',
          by: 'Uriah Smith',
          text: 'We understand that this trumpet symbolizes the career of Odoacer, the barbarian monarch who was so intimately connected with the downfall of Western Rome.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 469.4',
          by: 'Uriah Smith',
          text: '“The Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were the instruments by which a false religion became',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 473.4',
          by: 'Uriah Smith',
          text: 'overspread the earth, and speedily extended their ravages over the Roman empire, from east to west.',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 476.2',
          by: 'Uriah Smith',
          text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire; and yet they were',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.7',
          by: 'Uriah Smith',
          text: 'the Arabs was not, like that of the Greeks and Romans, the efforts of a firm and compact infantry; their military force was chiefly',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 478.3',
          by: 'Uriah Smith',
          text: '15); “the third part of men,” or third of the Roman empire, — the Greek division of it.',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 481.3',
          by: 'Uriah Smith',
          text: 'And the eastern city of the Caesars became the seat of the Ottoman empire.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 481.6',
          by: 'Uriah Smith',
          text: 'Gibbon thus describes the first invasion of the Roman territories by the Turks: “The myriads of Turkish horse overspread a frontier of six hundred',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.3',
          by: 'Uriah Smith',
          text: 'be dispelled by the final deliverance or destruction of the Roman-empire:’ how ‘the double walls were reduced by the cannon to a heap of',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 487.3',
          by: 'Uriah Smith',
          text: 'of departed saints), fornications, and thefts, in countries where the Roman religion has prevailed, there has been no lack.',
        },
        prophecy: {
          verse: 'Revelation 9:20',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 504.2',
          by: 'Uriah Smith',
          text: '(See chapter 17:18: “And the woman which thou sawest is that great city which reigneth over the kings [kingdoms] of the earth.”) That city is the papal Roman power.',
        },
        prophecy: {
          verse: 'Revelation 11:13',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 509.7',
          by: 'Uriah Smith',
          text: '“A great red dragon,” pagan Rome.',
        },
        prophecy: {
          verse: 'Revelation 12:1',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 510.4',
          by: 'Uriah Smith',
          text: 'Judea became a Roman province sixty-three years before the birth of the Messiah.',
        },
        prophecy: {
          verse: 'Revelation 12:4',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 513.3',
          by: 'Uriah Smith',
          text: 'But all these features are very appropriate as applied to pagan Rome.',
        },
        prophecy: {
          verse: 'Revelation 12:7',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 519.3',
          by: 'Uriah Smith',
          text: 'These are, (1) pagan Rome; (2) papal Rome; (3) the two-horned beast, our own government under the control of apostate Protestantism, which is the',
        },
        prophecy: {
          verse: 'Revelation 12:13',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 521.1',
          by: 'Uriah Smith',
          text: 'and the beast first introduced in this, we have the Roman power as a whole brought to view in its two phases, pagan and',
        },
        prophecy: {
          verse: 'Revelation 13:1',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 527.3',
          by: 'Uriah Smith',
          text: 'The dragon, pagan Rome, and the leopard beast, papal Rome, present before us great organizations standing as the representatives of two great systems of false religion.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 588.2',
          by: 'Uriah Smith',
          text: 'To the Romans he wrote, directing their minds forward to a day when God should judge the secrets of men by Jesus Christ.',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 646.1',
          by: 'Uriah Smith',
          text: 'The seat of the beast is wherever the papal See is located, which has been thus far, and without doubt will continue to be, the city of Rome.',
        },
        prophecy: {
          verse: 'Revelation 16:10',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 657.3',
          by: 'Uriah Smith',
          text: 'Church and State. — This prophecy is more definite than others applicable to the Roman power, in that it distinguishes 658 between church and state.',
        },
        prophecy: {
          verse: 'Revelation 17:1',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 658.4',
          by: 'Uriah Smith',
          text: 'Had he not seen Rome launch its most fiery anathemas against the church, being himself in banishment under its cruel power at the time he wrote?',
        },
        prophecy: {
          verse: 'Revelation 17:6',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 659.2',
          by: 'Uriah Smith',
          text: 'Rome in Three Phases. — The beast of which the angel here speaks is evidently the scarlet beast.',
        },
        prophecy: {
          verse: 'Revelation 17:8',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 660.2',
          by: 'Uriah Smith',
          text: 'The Ten Horns. — On this subject, see remarks on Daniel 7:8, where they are shown to represent the ten kingdoms 661 that arose out of the Roman empire.',
        },
        prophecy: {
          verse: 'Revelation 17:12',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 664.2',
          by: 'Uriah Smith',
          text: 'The Lutheran, the Presbyterian, and the Episcopalian churches are all branches of the [Roman] Catholic.',
        },
        prophecy: {
          verse: 'Revelation 18:1',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 690.3',
          by: 'Uriah Smith',
          text: 'to the barren wastes of the Arabian desert, and in Romans 10:7, to the grave; but the passage which specially throws light upon the',
        },
        prophecy: {
          verse: 'Revelation 20:1',
          symbol: 'The thousand years',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 705.5',
          by: 'Uriah Smith',
          text: 'The 706 promise embraces the world (Romans 4:13); and the saints will go forth upon the new earth, not as servants or aliens, but',
        },
        prophecy: {
          verse: 'Revelation 21:7',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 709.1',
          by: 'Uriah Smith',
          text: 'Israel, and are addressed as the twelve tribes, as in Romans 2:28, 29; 9:6-8; Galatians 3:29; Ephesians 2:12, 13; James 1:1; Revelation 7:4.',
        },
        prophecy: {
          verse: 'Revelation 21:9',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 730.5',
          by: 'Uriah Smith',
          text: 'The despotic and arrogant pretensions of Rome have reached in our days their highest pitch, and we are consequently more than ever called upon',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 30.2',
          by: 'S. N. Haskell',
          text: 'Romans 11:33.',
        },
        prophecy: {
          verse: 'Daniel 2:2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 35.2',
          by: 'S. N. Haskell',
          text: 'the place of Babylon; Grecia followed the Medo-Persian kingdom, while Rome, the fourth kingdom, was to be broken into ten parts, which were to',
        },
        prophecy: {
          verse: 'Daniel 2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 40.6',
          by: 'S. N. Haskell',
          text: 'Romans 13:1.',
        },
        prophecy: {
          verse: 'Daniel 3:7',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 41.2',
          by: 'S. N. Haskell',
          text: 'Romans 6:23.',
        },
        prophecy: {
          verse: 'Daniel 3:8',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 43.2',
          by: 'S. N. Haskell',
          text: 'Romans 12:19.',
        },
        prophecy: {
          verse: 'Daniel 3:16',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 44.3',
          by: 'S. N. Haskell',
          text: 'Romans 14:4.',
        },
        prophecy: {
          verse: 'Daniel 3:23',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 47.2',
          by: 'S. N. Haskell',
          text: 'Romans 10:18.',
        },
        prophecy: {
          verse: 'Daniel 3:30',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 48.2',
          by: 'S. N. Haskell',
          text: 'Romans 15:4.',
        },
        prophecy: {
          verse: 'Daniel 3',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 53.2',
          by: 'S. N. Haskell',
          text: 'Romans 11:18.',
        },
        prophecy: {
          verse: 'Daniel 4:13',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 60.1',
          by: 'S. N. Haskell',
          text: 'Romans 13:1-7.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 73.3',
          by: 'S. N. Haskell',
          text: 'Romans 5:20.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 77.2',
          by: 'S. N. Haskell',
          text: 'Romans 1:19, 20, 25.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 85.3',
          by: 'S. N. Haskell',
          text: 'stone before the door, and the stone sealed with the Roman seal.',
        },
        prophecy: {
          verse: 'Daniel 6:14',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 91.2',
          by: 'S. N. Haskell',
          text: 'Romans 14:23.',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 93.2',
          by: 'S. N. Haskell',
          text: 'Rome in religion renewed all the religious errors of Babylon, and in education she followed in the footsteps of her great mother.',
        },
        prophecy: {
          verse: 'Daniel 7:7',
          symbol: 'The fourth beast with ten horns',
          links: ['beast-fourth', 'ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 95.3',
          by: 'S. N. Haskell',
          text: 'Pagan Rome fell because she presumed to hold authority over the person of Christ and his followers.',
        },
        prophecy: {
          verse: 'Daniel 7:20',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 110.1',
          by: 'S. N. Haskell',
          text: 'Rome extended her territory around the Mediterranean; there was no place where her arms were not victorious.',
        },
        prophecy: {
          verse: 'Daniel 8:24',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 111.1',
          by: 'S. N. Haskell',
          text: 'But Rome crucified him whom Heaven sent.',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 112.1',
          by: 'S. N. Haskell',
          text: 'Rome became nominally a Christian empire.',
        },
        prophecy: {
          verse: 'Daniel 8:12',
          symbol: 'The daily taken away',
          links: ['little-horn-rome', 'the-daily'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 113.2',
          by: 'S. N. Haskell',
          text: 'long shall be the vision concerning the daily sacrifice [pagan Rome] and the transgression of desolation [the papacy] to give both the sanctuary and',
        },
        prophecy: {
          verse: 'Daniel 8:21',
          symbol: 'The rough goat and its four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 133.3',
          by: 'S. N. Haskell',
          text: 'Romans 13:11, 12.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 135.4',
          by: 'S. N. Haskell',
          text: 'Romans 6:6-8.',
        },
        prophecy: {
          verse: 'Daniel 8:14',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 161.1',
          by: 'S. N. Haskell',
          text: 'Likewise Assyria, Babylon, Greece, and Rome; whatever the nation and whatever its place in time, its history is noted by the divine historian only',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 179.3',
          by: 'S. N. Haskell',
          text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 180.2',
          by: 'S. N. Haskell',
          text: 'yet differing widely from one another, so Greece, Medo-Persia, and Rome are three sisters, daughters of the same mother, but each endowed with special',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 187.2',
          by: 'S. N. Haskell',
          text: 'Romans 1:25.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 192.2',
          by: 'S. N. Haskell',
          text: 'Romans 1:20-22.',
        },
        prophecy: {
          verse: 'Daniel 11:3',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 197.3',
          by: 'S. N. Haskell',
          text: 'verse 14 the voice of the fourth beast is heard; Rome placed itself on the side of the helpless MarginNevertheless God did not choose',
        },
        prophecy: {
          verse: 'Daniel 11:13',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 200.2',
          by: 'S. N. Haskell',
          text: 'In the vision of the seventh chapter, Rome was represented as a beast too terrible to name.',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 201.1',
          by: 'S. N. Haskell',
          text: 'In this view Rome was presented in no milder form than in the previous vision.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 205.2',
          by: 'S. N. Haskell',
          text: 'Corsica and Sardinia were sold in the slave markets of Rome, and so numerous were these slaves, says Livy, that “Sardinians for sale” became',
        },
        prophecy: {
          verse: 'Daniel 11:15',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
        cites: 'Livy',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 210.1',
          by: 'S. N. Haskell',
          text: 'With these facts in mind, the prophecies of Daniel concerning Rome may be understood.',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 212.3',
          by: 'S. N. Haskell',
          text: 'Roman franchise was granted to the citizens of many cities hitherto excluded, and all scientific men, of whatever MarginAnd Saul said unto Samuel, Yea',
        },
        prophecy: {
          verse: 'Daniel 11:17',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 216.2',
          by: 'S. N. Haskell',
          text: 'the cross; the Jews were responsible for it, but the Roman law upheld them in the act; and had it not been done by',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 217.1',
          by: 'S. N. Haskell',
          text: 'of Cyrene helped bear the cross, and the centurion, a Roman soldier, convicted, said, “Truly, this was the Son of God.”',
        },
        prophecy: {
          verse: 'Daniel 11:22',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 218.2',
          by: 'S. N. Haskell',
          text: 'Quietly, yet steadily, the life-giving current of the stream of Christianity penetrated to the remotest corners of the vast Roman Empire.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 225.3',
          by: 'S. N. Haskell',
          text: 'Constantine conquered the Roman world; he sat as sole monarch of the empire Margin23.',
        },
        prophecy: {
          verse: 'Daniel 11:23',
          symbol: 'The league made with him',
          links: ['league-158'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 227.2',
          by: 'S. N. Haskell',
          text: 'No one had before dared to think that Rome could be quitted.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 231.2',
          by: 'S. N. Haskell',
          text: 'A force of Romans, the largest Belisarius could command from the weakened empire, aided by recruits from the east, landed in Africa.',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 233.3',
          by: 'S. N. Haskell',
          text: 'is the fact that the very code of law which Rome has bequeathed as a legacy to later times, is the work of this',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.1',
          by: 'S. N. Haskell',
          text: 'It is the period during which the little horn, that plucked up three of the ten divisions of the Roman empire, should bear sway.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'As those kingdoms grew in power, so papal Rome grew in power.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 250.2',
          by: 'S. N. Haskell',
          text: 'Daniel saw antichrist upheld by arms on the throne of Rome; he was carried through the Dark Ages; he watched, and lo, the darkness',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 261.4',
          by: 'S. N. Haskell',
          text: 'Romans 10:14, 15.',
        },
        prophecy: {
          verse: 'Daniel 12:4',
          symbol: 'Knowledge increased at the time of the end',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 18.2',
          by: 'S. N. Haskell',
          text: 'Romans 2:1.',
        },
        prophecy: {
          verse: 'Revelation 1:10',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 22.1',
          by: 'S. N. Haskell',
          text: 'Roman oppression became greater.',
        },
        prophecy: {
          verse: 'Revelation 1',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 23.3',
          by: 'S. N. Haskell',
          text: 'Romans 11:21.',
        },
        prophecy: {
          verse: 'Revelation 1:9',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 29.2',
          by: 'S. N. Haskell',
          text: 'Romans 8:34.',
        },
        prophecy: {
          verse: 'Revelation 1:2',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 31.2',
          by: 'S. N. Haskell',
          text: 'far North and East, met in trade, with citizens of Rome, Egypt, and Cyrene, men from the South and the West.',
        },
        prophecy: {
          verse: 'Revelation 1:4',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 33.1',
          by: 'S. N. Haskell',
          text: 'Romans 13:1.',
        },
        prophecy: {
          verse: 'Revelation 1:6',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 43.1',
          by: 'S. N. Haskell',
          text: 'and culture of the Greeks, backed by the government of Rome,-Christianity walked as a spotless virgin clothed in white.',
        },
        prophecy: {
          verse: 'Revelation 2:2',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 44.1',
          by: 'S. N. Haskell',
          text: 'Romans 5:3-5.',
        },
        prophecy: {
          verse: 'Revelation 2',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 46.2',
          by: 'S. N. Haskell',
          text: 'Romans 5:8.',
        },
        prophecy: {
          verse: 'Revelation 2:4',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 48.1',
          by: 'S. N. Haskell',
          text: 'Romans 2:28, 29.',
        },
        prophecy: {
          verse: 'Revelation 2:10',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 50.1',
          by: 'S. N. Haskell',
          text: 'During this period, martyrdom became popular in many parts of the Roman Empire.',
        },
        prophecy: {
          verse: 'Revelation 2:8',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 53.2',
          by: 'S. N. Haskell',
          text: 'centuries following the accession of Constantine the Great, to the Roman throne may be learned from the message delivered to the church of Pergamos.',
        },
        prophecy: {
          verse: 'Revelation 2:11',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 62.1',
          by: 'S. N. Haskell',
          text: 'Not only kings on their thrones, but every private individual in his own home, was amenable to the power of Rome.',
        },
        prophecy: {
          verse: 'Revelation 2:18',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 68.2',
          by: 'S. N. Haskell',
          text: 'Romans 6:3-5.',
        },
        prophecy: {
          verse: 'Revelation 2:25',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 72.1',
          by: 'S. N. Haskell',
          text: 'Romans 2:11.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 75.2',
          by: 'S. N. Haskell',
          text: 'Romans 6:16.',
        },
        prophecy: {
          verse: 'Revelation 3:1',
          symbol: 'The church of Sardis',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 85.1',
          by: 'S. N. Haskell',
          text: 'Romans 2:12.',
        },
        prophecy: {
          verse: 'Revelation 3:10',
          symbol: 'The church of Philadelphia',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 93.2',
          by: 'S. N. Haskell',
          text: 'Romans 5:8.',
        },
        prophecy: {
          verse: 'Revelation 4:2',
          symbol: 'The throne in heaven',
          links: ['holy-place'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 95.2',
          by: 'S. N. Haskell',
          text: 'Romans 1:20.',
        },
        prophecy: {
          verse: 'Revelation 4',
          symbol: 'The throne in heaven',
          links: ['holy-place'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 105.1',
          by: 'S. N. Haskell',
          text: 'Romans 4:21.',
        },
        prophecy: {
          verse: 'Revelation 5',
          symbol: 'The sealed book and the Lamb',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 111.3',
          by: 'S. N. Haskell',
          text: 'Romans 1:8.',
        },
        prophecy: {
          verse: 'Revelation 6',
          symbol: 'The seven seals',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 112.2',
          by: 'S. N. Haskell',
          text: 'Romans 16:19.',
        },
        prophecy: {
          verse: 'Revelation 6:2',
          symbol: 'The first seal: the white horse',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 117.2',
          by: 'S. N. Haskell',
          text: 'Romans 8:23, 24.',
        },
        prophecy: {
          verse: 'Revelation 6:9',
          symbol: 'The fifth seal: the souls under the altar',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 129.1',
          by: 'S. N. Haskell',
          text: 'Romans 13:3, 4.',
        },
        prophecy: {
          verse: 'Revelation 7',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 132.2',
          by: 'S. N. Haskell',
          text: 'Romans 4:11.',
        },
        prophecy: {
          verse: 'Revelation 7:2',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 136.2',
          by: 'S. N. Haskell',
          text: 'Romans 11:17, 18.',
        },
        prophecy: {
          verse: 'Revelation 7:4',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 143.1',
          by: 'S. N. Haskell',
          text: 'Romans 8:29.',
        },
        prophecy: {
          verse: 'Revelation 8:1',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 147.2',
          by: 'S. N. Haskell',
          text: 'Romans 11:20.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 148.3',
          by: 'S. N. Haskell',
          text: 'Rome, the universal kingdom at the time of Christ’s first advent, was wonderfully blessed with a knowledge of the truth, but in proportion to',
        },
        prophecy: {
          verse: 'Revelation 8:5',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 149.2',
          by: 'S. N. Haskell',
          text: 'As early as the days of Constantine, hordes of barbarians pressed upon the frontiers of the Roman territory.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 151.1',
          by: 'S. N. Haskell',
          text: 'While Honorius, who had experienced the invasion of the Goths, was still nominally the emperor of Rome, the Vandals were making their presence felt in Spain.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Appian',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 154.1',
          by: 'S. N. Haskell',
          text: 'Rome was at last aroused to take active measures against her constant and most persistent enemy.',
        },
        prophecy: {
          verse: 'Revelation 8:9',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 155.2',
          by: 'S. N. Haskell',
          text: 'nearly one hundred years previous to the final downfall of Rome, the Huns, one of the wildest of the Scythian tribes, had pressed upon',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 157.2',
          by: 'S. N. Haskell',
          text: 'Roman power was lost, although in name the Western Empire still existed.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 161.2',
          by: 'S. N. Haskell',
          text: 'Romans 4:5-7.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'The Turkish power had been bound, in a measure, by Rome; for as long as Rome held Constantinople, the Saracen power was limited in the East.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 180.2',
          by: 'S. N. Haskell',
          text: 'Romans 10:15.',
        },
        prophecy: {
          verse: 'Revelation 10',
          symbol: 'The angel with the little book',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 187.2',
          by: 'S. N. Haskell',
          text: 'Romans 16:25.',
        },
        prophecy: {
          verse: 'Revelation 10:7',
          symbol: 'The angel with the little book',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 191.1',
          by: 'S. N. Haskell',
          text: 'The eighth chapter portrays the fall of the Western Roman Empire.',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 193.1',
          by: 'S. N. Haskell',
          text: 'Romans 2:12, 13.',
        },
        prophecy: {
          verse: 'Revelation 11:1',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 201.2',
          by: 'S. N. Haskell',
          text: 'most closely to the truths developed in the withdrawal from Roman tyranny, have taken the lead in the work of education, in invention, in',
        },
        prophecy: {
          verse: 'Revelation 11:8',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 209.1',
          by: 'S. N. Haskell',
          text: 'Matthew 27:51-53; Romans 8:29; Ephesians 4:8 [margin]; 1 Corinthians 15:20.',
        },
        prophecy: {
          verse: 'Revelation 12',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 214.1',
          by: 'S. N. Haskell',
          text: '“There appeared another wonder in heaven;” it was the opposing power of Satan embodied in the ruling monarchy of earth-the empire of Rome, with Cæsar Augustus at its head.',
        },
        prophecy: {
          verse: 'Revelation 12:9',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 214.2',
          by: 'S. N. Haskell',
          text: 'Rome, at the time of the first advent, had, in her conquest about the Mediterranean, gained control of Palestine, the home of the Jews.',
        },
        prophecy: {
          verse: 'Revelation 12:3',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 217.2',
          by: 'S. N. Haskell',
          text: 'the whole history of Satan,-the power behind the throne of Rome in its evil doings toward the Christ.',
        },
        prophecy: {
          verse: 'Revelation 12:6',
          symbol: 'The woman in the wilderness 1260 days',
          links: ['dragon', '1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 220.2',
          by: 'S. N. Haskell',
          text: 'The papacy was established at Rome in 538 a. d. for twelve hundred and sixty years,-the “thousand two hundred and three score days” of',
        },
        prophecy: {
          verse: 'Revelation 12:10',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 224.2',
          by: 'S. N. Haskell',
          text: 'Romans 8:35.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 225.1',
          by: 'S. N. Haskell',
          text: 'Romans 1:20.',
        },
        prophecy: {
          verse: 'Revelation 13:1',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 227.3',
          by: 'S. N. Haskell',
          text: 'past, the power which was controlling in the growth of Rome, experimented on that nation, seeking for that form of administration which would best',
        },
        prophecy: {
          verse: 'Revelation 13:2',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 230.3',
          by: 'S. N. Haskell',
          text: 'Romans 1:5, 8.',
        },
        prophecy: {
          verse: 'Revelation 13:6',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 240.1',
          by: 'S. N. Haskell',
          text: 'The professed Protestant nation is imitating the papal power of Rome, thus forming the image to the beast.',
        },
        prophecy: {
          verse: 'Revelation 13:12',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 243.2',
          by: 'S. N. Haskell',
          text: 'Rome has been portrayed from all sides, and so definitely described that it cannot be mistaken.',
        },
        prophecy: {
          verse: 'Revelation 13:16',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 244.3',
          by: 'S. N. Haskell',
          text: 'sides by the concentrated iniquity of Babylon, Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:18',
          symbol: 'The number of the beast',
          links: ['sea-beast', 'rome-666'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 247.1',
          by: 'S. N. Haskell',
          text: 'Romans 5:20, 21.',
        },
        prophecy: {
          verse: 'Revelation 14',
          symbol: "The three angels' messages",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 283.2',
          by: 'S. N. Haskell',
          text: 'The principles which made Rome the most oppressive government, are revived and strengthened.',
        },
        prophecy: {
          verse: 'Revelation 16',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 293.1',
          by: 'S. N. Haskell',
          text: '294 whore, from her capital at Rome, the seven hilled city, controlled the nations of Europe.',
        },
        prophecy: {
          verse: 'Revelation 17:6',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 295.1',
          by: 'S. N. Haskell',
          text: 'This was true in all the heathen kingdoms, Babylon, Persia, Greece, and Rome, until after the birth of Christ.',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 296.2',
          by: 'S. N. Haskell',
          text: 'ten horns, identifying it with the government of the Western Roman Empire, described in the thirteenth chapter of Revelation and in the seventh chapter',
        },
        prophecy: {
          verse: 'Revelation 17:10',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 300.1',
          by: 'S. N. Haskell',
          text: 'church that was once pure, united with the government of Rome, and was known as the papacy, God called her Babylon the Great, the',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 314.4',
          by: 'S. N. Haskell',
          text: 'Romans 1:16.',
        },
        prophecy: {
          verse: 'Revelation 19',
          symbol: 'The marriage supper and the rider on the white horse',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 321.2',
          by: 'S. N. Haskell',
          text: 'They who were prepared to slay the people of God, fall, as did the Roman guard when the angel of the resurrection drew near to the earth.',
        },
        prophecy: {
          verse: 'Revelation 19:13',
          symbol: 'The marriage supper and the rider on the white horse',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 325.1',
          by: 'S. N. Haskell',
          text: 'Romans 6:16.',
        },
        prophecy: {
          verse: 'Revelation 20',
          symbol: 'The thousand years',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 341.2',
          by: 'S. N. Haskell',
          text: 'Romans 8:3.',
        },
        prophecy: {
          verse: 'Revelation 21:1',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 342.2',
          by: 'S. N. Haskell',
          text: 'Romans 5:20.',
        },
        prophecy: {
          verse: 'Revelation 21:4',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 343.2',
          by: 'S. N. Haskell',
          text: 'Romans 8:17.',
        },
        prophecy: {
          verse: 'Revelation 21',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 345.2',
          by: 'S. N. Haskell',
          text: 'Romans 8:22.',
        },
        prophecy: {
          verse: 'Revelation 21:17',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 346.2',
          by: 'S. N. Haskell',
          text: 'Romans 11:19-21.',
        },
        prophecy: {
          verse: 'Revelation 21:21',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 359.3',
          by: 'S. N. Haskell',
          text: 'Romans 16:25, 26.',
        },
        prophecy: {
          verse: 'Revelation 21',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 364.3',
          by: 'S. N. Haskell',
          text: 'Romans 1:17.',
        },
        prophecy: {
          verse: 'Daniel 8:14',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 1.1',
          by: 'James White',
          text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 3.1',
          by: 'James White',
          text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself, “the scourge of God.”',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 13.2',
          by: 'James White',
          text: 'In the obscurity of the night these destructive vessels were impelled against the unguarded and unsuspecting fleet of the Romans, who were awakened by a sense of their instant danger.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 23.4',
          by: 'James White',
          text: '“At the voice of the first angel, and the blast of his trumpet, the whole Roman world was in agitation, and ‘the storms of war’ passed over it all.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 30.4',
          by: 'James White',
          text: '“The Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were the instruments by which a false religion became',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 38.2',
          by: 'James White',
          text: 'overspread the earth, and speedily extended their ravages over the Roman empire, from east to west.',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 42.3',
          by: 'James White',
          text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 45.6',
          by: 'James White',
          text: 'the Arabs was not like that of the Greeks and Romans, the efforts of a firm and compact infantry: their military force was chiefly',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 47.3',
          by: 'James White',
          text: 'Undoubtedly, the same they were afterwards to slay; [see verse 15.] “The third part of men,” or third of the Roman empire—the Greek division of it.',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 51.4',
          by: 'James White',
          text: 'And the eastern 52 city of the Caesars became the seat of the Ottoman empire.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 52.3',
          by: 'James White',
          text: 'Gibbon describes the first invasion of the Roman territories by the Turks, thus: “The myriads of Turkish horse overspread a frontier of six hundred',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 53.1',
          by: 'James White',
          text: 'unknown before, 54 were the death-knell and doom of the Roman empire.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 132.1',
          by: 'Josiah Litch',
          text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 134.2',
          by: 'Josiah Litch',
          text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself “the scourge of God.”',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 144.2',
          by: 'Josiah Litch',
          text: 'In the obscurity of the night these destructive vessels were impelled against the unguarded and unsuspecting fleet of the Romans, who were awakened by a sense of their instant danger.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 154.4',
          by: 'Josiah Litch',
          text: '“At the voice of the first angel, and the blast of his trumpet, the whole Roman world was in agitation, and ‘the storms of war’ passed over it all.',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 161.4',
          by: 'Josiah Litch',
          text: '“The Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were 162 the instruments by which a false religion',
        },
        prophecy: {
          verse: 'Revelation 8:13',
          symbol: 'Woe, woe, woe',
          links: ['woe-angel'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 163.2',
          by: 'Josiah Litch',
          text: 'elapse, victory should again return to the banners of the Romans.’',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 169.3',
          by: 'Josiah Litch',
          text: 'the earth, 170 and speedily extended their ravages over the Roman empire, from east to west.',
        },
        prophecy: {
          verse: 'Revelation 9:3',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 173.3',
          by: 'Josiah Litch',
          text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were',
        },
        prophecy: {
          verse: 'Revelation 9:5',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 177.2',
          by: 'Josiah Litch',
          text: 'the Arabs was not like that if the Greeks and Romans, the efforts of a irm and compact infantry: their military force was chiefly',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 178.5',
          by: 'Josiah Litch',
          text: 'Undoubtedly, the same they were afterwards to slay; [see verse 15.] “The third part of men,” or third of the Roman empire-the Greek division of it.',
        },
        prophecy: {
          verse: 'Revelation 9:10',
          symbol: 'Five months',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 183.2',
          by: 'Josiah Litch',
          text: 'And the eastern city of the Cæsars became the seat of the Ottoman empire.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 183.5',
          by: 'Josiah Litch',
          text: 'Gibbon describes the first invasion of the Roman territories by the Turks, thus:—“The myriads of Turkish horse overspread a frontier of six hundred miles',
        },
        prophecy: {
          verse: 'Revelation 9:16',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 184.3',
          by: 'Josiah Litch',
          text: 'and unknown before, were the death-knell and doom of the Roman empire.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'review-1864',
          ref: 'ARSH February 9,  1864, page 83.15',
          by: 'James White',
          text: '1st Trumpet—(Revelation 8:7.)—The invasion of the Roman empire by the Northern Goths, under Alaric, a. d.',
        },
        prophecy: {
          verse: 'Revelation 8:7',
          symbol: 'The first trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 115.3',
          by: 'William Miller',
          text: 'the Jews and their dispersion, in the fall of imperial Rome, in the overthrow of the Asiatic kingdom, and in the taking away of',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 115.4',
          by: 'William Miller',
          text: 'The last three trumpets will claim our attention in 116 this discourse; the first four having their accomplishment under Rome Pagan; to the last three under Rome Papal.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 123.1',
          by: 'William Miller',
          text: 'is now but a little more than a bishop of Rome.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 146.3',
          by: 'Josiah Litch',
          text: 'four years, Christians suffered every indignity and torment, throughout the Roman empire, which ingenious cruelty could invent.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 147.2',
          by: 'Josiah Litch',
          text: 'The sea here spoken of was the Roman empire.',
        },
        prophecy: {
          verse: 'Revelation 8:8',
          symbol: 'The second trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 148.1',
          by: 'Josiah Litch',
          text: 'The Arian heresy spread itself all over the Christian world, and probably one third of the provinces which were tributary to the Roman empire embraced Arianism.',
        },
        prophecy: {
          verse: 'Revelation 8:10',
          symbol: 'The third trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 149.1',
          by: 'Josiah Litch',
          text: 'This trumpet sounded about 538, when the bishop of Rome obtained the supremacy in the church, and began to prohibit the laity from reading',
        },
        prophecy: {
          verse: 'Revelation 8:12',
          symbol: 'The fourth trumpet',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 153.1',
          by: 'Josiah Litch',
          text: 'It was given them after the rise of the Ottoman empire, to torment or harass and weaken men (the Roman empire in the east) five months.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 155.1',
          by: 'Josiah Litch',
          text: 'The last third of the ancient Roman empire was now reduced by Turkish arms.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 161.1',
          by: 'Josiah Litch',
          text: 'time when Justinian, emperor of Constantinople, decreed the bishop of Rome head of all bishops and churches, and by his arms reduced Rome, rescued',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 114.4',
          by: 'Josiah Litch',
          text: 'Like the Pope of Rome, the Turkish Sultan has exercised supreme power, both civil and ecclesiastical, throughout his dominions.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.8',
          by: 'Josiah Litch',
          text: 'part of men, or the third part of the old Roman empire; that part included in the Greek empire.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 221.2',
          by: 'Alexander Keith',
          text: 'the midst of persecution ; and the power of the Roman empire, after the subversion of Jerusalem, extended over the world, and was unchallenged',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 237.4',
          by: 'Alexander Keith',
          text: 'whole world in subjection and awe, the union of the Roman empire was dissolved, on the sounding of the first trumpet ; and in',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 246.3',
          by: 'Alexander Keith',
          text: 'in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 257.2',
          by: 'Alexander Keith',
          text: 'his reign, which was marked by the extinction of the Roman empire in the west, did not leave a memorable era in the history',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 272.6',
          by: 'Alexander Keith',
          text: 'The Roman empire declined, as it arose, by conquest ; but the Saracens and the Turks were the instruments by which a false religion',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 302.4',
          by: 'Alexander Keith',
          text: 'the immediate or remote authors of the fall of the Roman empire; nor can I refuse myself to those events which, from their uncommon',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
    ],
    context:
      'Rome began as a city on the Tiber, by tradition founded in 753 BC, and became a republic about 509 BC. It conquered Italy, then Carthage, the Greek kingdoms and Gaul, and under Augustus, from 27 BC, became an empire ruled by one man from Britain to Mesopotamia. Its roads, law and army held the Mediterranean world in the Pax Romana for two centuries. Weakened by civil war, plague and pressure on its frontiers, it was split into eastern and western halves; the western empire ended in 476, while the eastern, ruled from Constantinople, lasted until 1453.',
    references: [
      {
        title: 'Roman Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roman_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Roman empire, 753 BC–476 AD.',
      },
      {
        title: 'Ancient Rome',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ancient_Rome',
        read: '2026-12-21',
        note: 'Backs the context of Roman empire, 753 BC–476 AD.',
      },
      {
        title: 'Roman Empire',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Roman-Empire',
        read: '2026-12-21',
        note: 'Backs the context of Roman empire, 753 BC–476 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'nabonassar',
    name: 'Nabonassar and his era',
    kind: 'reign',
    when: {
      from: {
        year: 747,
        era: 'BC',
      },
      to: {
        year: 734,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'In the time of Tiglath-pileser of Assyria, Nabonassar ascended the throne of Babylon in 747 B. C. He is celebrated for the chronological era',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        dated: {
          words: '747 B. C.',
          year: {
            year: 747,
            era: 'BC',
          },
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 205.2',
          by: 'Uriah Smith',
          text: 'From this period downward we have the undisputed canon of Ptolemy, and the undoubted era of Nabonassar, extending below our vulgar era.',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
    ],
    context:
      "Nabonassar was king of Babylon from 747 to 734 BC, while Tiglath-pileser III of Assyria was rising to power. His reign became a fixed point of ancient chronology: the astronomer Ptolemy's list of kings, the Canon of Ptolemy, counts its years from the Era of Nabonassar, beginning 26 February 747 BC. Babylonian astronomical records kept from his time onward allow later historians to date the kings exactly.",
    references: [
      {
        title: 'Nabonassar',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nabonassar',
        read: '2026-12-21',
        note: 'Backs the context of Nabonassar and his era, 747 BC–734 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'tiglath-pileser',
    name: 'Tiglath-pileser III',
    kind: 'reign',
    when: {
      from: {
        year: 745,
        era: 'BC',
      },
      to: {
        year: 727,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'In the time of Tiglath-pileser of Assyria, Nabonassar ascended the throne of Babylon in 747 B. C. He is celebrated for the chronological era',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
    ],
    context:
      'Tiglath-pileser III reorganized the Assyrian army and state and began the great age of Assyrian conquest. He subdued Babylonia, Syria and the kingdom of Israel, deporting whole populations, and in 729 BC took the crown of Babylon himself. The Bible names him in 2 Kings 15-16 as taking tribute from Menahem and taking Galilee and Gilead.',
    references: [
      {
        title: 'Tiglath-Pileser III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Tiglath-Pileser_III',
        read: '2026-12-21',
        note: 'Backs the context of Tiglath-pileser III, 745 BC–727 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'merodach-baladan',
    name: 'Merodach-baladan',
    kind: 'reign',
    when: {
      from: {
        year: 722,
        era: 'BC',
      },
      to: {
        year: 710,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'name, and which began in 747 B. C. About 720 Merodach-baladan became king of Babylon, and sent ambassadors to Hezekiah, king of Judah (see',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 15.2',
          by: 'S. N. Haskell',
          text: 'At that time Merodach-baladan, king of Babylon, sent letters and a present to Hezekiah: for he had heard that he had been sick.',
        },
        prophecy: {
          verse: 'Daniel 1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 181.2',
          by: 'S. N. Haskell',
          text: 'At that time Merodach-baladan, the son of Baladan, king of Babylon, sent letters and a present to Hezekiah.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Marduk-apla-iddina II, the Bible's Merodach-baladan, was a Chaldean chief who ruled Babylon twice in defiance of Assyria, from 722 to 710 and briefly in 703 BC. Seeking allies against Assyria he sent envoys to Hezekiah of Judah, as 2 Kings 20 and Isaiah 39 tell. Sargon II and then Sennacherib drove him out, and he died in exile in Elam.",
    references: [
      {
        title: 'Marduk-apla-iddina II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Marduk-apla-iddina_II',
        read: '2026-12-21',
        note: 'Backs the context of Merodach-baladan, 722 BC–710 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'sargon',
    name: 'Sargon II',
    kind: 'reign',
    when: {
      from: {
        year: 722,
        era: 'BC',
      },
      to: {
        year: 705,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'A few years later, Sargon, king of Assyria, defeated and dethroned Merodach-baladan.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
    ],
    context:
      'Sargon II was king of Assyria, under whom the conquest of Samaria and the deportation of the northern kingdom of Israel were completed around 720 BC. He fought Merodach-baladan for Babylon and built a new capital, Dur-Sharrukin. Isaiah 20:1 is the only place the Bible names him, and he was unknown to history apart from it until his palace was dug up in the 1840s.',
    references: [
      {
        title: 'Sargon II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sargon_II',
        read: '2026-12-21',
        note: 'Backs the context of Sargon II, 722 BC–705 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'sennacherib',
    name: 'Sennacherib',
    kind: 'reign',
    when: {
      from: {
        year: 705,
        era: 'BC',
      },
      to: {
        year: 681,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'Sennacherib completed the subjection of Babylon, which he annexed to the Assyrian empire about 690 B. C. The conquest of Nineveh and the subversion',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
    ],
    context:
      'Sennacherib was king of Assyria, son of Sargon II, who made Nineveh his splendid capital. In 701 BC he invaded Judah and besieged Jerusalem in Hezekiah\'s reign, and his own annals boast of shutting Hezekiah up "like a bird in a cage". Babylon revolted repeatedly against him, and in 689 BC he sacked and flooded the city. He was murdered by his sons in 681 BC.',
    references: [
      {
        title: 'Sennacherib',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Sennacherib',
        read: '2026-12-21',
        note: 'Backs the context of Sennacherib, 705 BC–681 BC.',
      },
      {
        title: 'Sennacherib',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Sennacherib',
        read: '2026-12-21',
        note: 'Backs the context of Sennacherib, 705 BC–681 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'nabopolassar',
    name: 'Nabopolassar',
    kind: 'reign',
    when: {
      from: {
        year: 626,
        era: 'BC',
      },
      to: {
        year: 605,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 32.2',
          by: 'Uriah Smith',
          text: 'The explanation lies in the fact that Nebuchadnezzar reigned for two years conjointly with his father, Nabopollassar.',
        },
        prophecy: {
          verse: 'Daniel 2:1',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: '625 B. C., by Cyaxeres the Mede, and his ally Nabopolassar, the rebellious governor of Babylon, enabled the latter to found the Babylonian empire',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 31.1',
          by: 'S. N. Haskell',
          text: 'He had ruled two years conjointly with his father, Nabopolassar, and two years alone; so Daniel and his fellows were serving their first year',
        },
        prophecy: {
          verse: 'Daniel 2:5',
          symbol: 'The great image',
          links: [],
        },
      },
    ],
    context:
      'Nabopolassar was a Chaldean leader who made himself king of Babylon in 626 BC and threw off Assyrian rule. Allied with Cyaxares of the Medes he destroyed Nineveh in 612 BC and broke the last Assyrian resistance at Harran. He founded the Neo-Babylonian dynasty, and his son Nebuchadnezzar, sent at the head of his army, won at Carchemish in 605 just before his death.',
    references: [
      {
        title: 'Nabopolassar',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nabopolassar',
        read: '2026-12-21',
        note: 'Backs the context of Nabopolassar, 626 BC–605 BC.',
      },
      {
        title: 'Nabopolassar',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Nabopolassar',
        read: '2026-12-21',
        note: 'Backs the context of Nabopolassar, 626 BC–605 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'cyaxares',
    name: 'Cyaxares the Mede',
    kind: 'reign',
    when: {
      from: {
        year: 625,
        era: 'BC',
      },
      to: {
        year: 585,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'Assyrian empire, which was effected about 625 B. C., by Cyaxeres the Mede, and his ally Nabopolassar, the rebellious governor of Babylon, enabled the',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        dated: {
          words: '625 B. C.',
          year: {
            year: 625,
            era: 'BC',
          },
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.3',
          by: 'Uriah Smith',
          text: 'Cyaxeres, king of the Medes, who is called “Darius” in Daniel 5:31, summoned to his aid his nephew, Cyrus, of the Persian line, in his efforts against the Babylonians.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
    ],
    context:
      'Cyaxares was king of the Medes who made them a great power, reorganizing their army. Allied with Babylon he destroyed Nineveh in 612 BC and divided the Assyrian empire with Nabopolassar. He fought a long war with Lydia, ended in 585 BC by the eclipse that halted the battle of the Halys. The Greek writer Xenophon also names a later Cyaxares, son of Astyages, whom some identify with Darius the Mede.',
    references: [
      {
        title: 'Cyaxares',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cyaxares',
        read: '2026-12-21',
        note: 'Backs the context of Cyaxares the Mede, 625 BC–585 BC.',
      },
      {
        title: 'Cyaxares',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Cyaxares',
        read: '2026-12-21',
        note: 'Backs the context of Cyaxares the Mede, 625 BC–585 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'nineveh-falls',
    name: 'Nineveh falls',
    kind: 'fall',
    when: {
      from: {
        year: 612,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 43.2',
          by: 'Uriah Smith',
          text: 'It appears that Nimrod 44 also founded the city of Nineveh, which afterward became the capital of Syria.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 471.2',
          by: 'Uriah Smith',
          text: '“In the battle of Nineveh, which was fiercely fought from daybreak to the eleventh hour, twenty-eight standards, besides those which might be broken or',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 33.1',
          by: 'James White',
          text: 'In the battle of Nineveh, which was fiercely fought from daybreak to the eleventh hour, twenty-eight standards, besides those which might be broken or',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 164.2',
          by: 'Josiah Litch',
          text: 'In the battle of Nineveh, which was fiercely fought from daybreak to the eleventh hour, twenty-eight standards, besides those which might be broken or',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 277.2',
          by: 'Alexander Keith',
          text: 'of the European and Asiatic shores.* In the battle of Nineveh, which was fiercely fought from day-break to the eleventh hour, twenty-eight standards, besides',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Nineveh, on the Tigris, was the capital of Assyria at its height under Sennacherib and Ashurbanipal. In 612 BC an alliance of the Medes under Cyaxares and the Babylonians under Nabopolassar besieged and sacked it. The Assyrian empire collapsed within a few years, leaving Babylon and Media to divide its lands, with Egypt contesting Syria until Carchemish in 605 BC. The fall had been foretold by the prophet Nahum.',
    references: [
      {
        title: 'Battle of Nineveh (612 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Nineveh_(612_BC)',
        read: '2026-12-21',
        note: 'Backs the context of Nineveh falls, 612 BC.',
      },
      {
        title: 'Nineveh',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nineveh',
        read: '2026-12-21',
        note: 'Backs the context of Nineveh falls, 612 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'necho',
    name: 'Pharaoh Necho II',
    kind: 'reign',
    when: {
      from: {
        year: 610,
        era: 'BC',
      },
      to: {
        year: 595,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'a blank; but in 605 B. C. his army defeated Neco, king of Egypt, who had invaded Syria.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        dated: {
          words: '605 B. C.',
          year: {
            year: 605,
            era: 'BC',
          },
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 652.6',
          by: 'Uriah Smith',
          text: 'The hills of Megiddo, overlooking the plain of Esdraelon, was the place where Barak and Deborah destroyed Sisera’s army, and where Josiah was routed by the Egyptian king Pharaoh-Necho.',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
    ],
    context:
      "Necho II was a king of Egypt's 26th dynasty who tried to save Assyria and win Syria for Egypt. On his way north in 609 BC he killed King Josiah of Judah at Megiddo and later set Jehoiakim on Judah's throne. Nebuchadnezzar crushed his army at Carchemish in 605 BC, ending Egypt's hold on Syria. Herodotus says he also began a canal from the Nile to the Red Sea and sent a fleet around Africa.",
    references: [
      {
        title: 'Necho II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Necho_II',
        read: '2026-12-21',
        note: 'Backs the context of Pharaoh Necho II, 610 BC–595 BC.',
      },
      {
        title: 'Necho II',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Necho-II',
        read: '2026-12-21',
        note: 'Backs the context of Pharaoh Necho II, 610 BC–595 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'carchemish',
    name: 'Battle of Carchemish',
    kind: 'battle',
    when: {
      from: {
        year: 605,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 244.2',
          by: 'S. N. Haskell',
          text: 'Is not Calno as Carchemish? is not Hamath as Arpad? is not Samaria as Damascus?',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'At Carchemish on the upper Euphrates, in the summer of 605 BC, the Babylonian army under the crown prince Nebuchadnezzar destroyed the army of Pharaoh Necho II and the last Assyrian forces. The battle decided that Babylon, not Egypt, would rule Syria and Palestine. Jeremiah 46 dates a prophecy against Egypt by it, in the fourth year of Jehoiakim.',
    references: [
      {
        title: 'Battle of Carchemish',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Carchemish',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Carchemish, 605 BC.',
      },
      {
        title: 'Battle of Carchemish',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Carchemish',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Carchemish, 605 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'jerusalem-605',
    name: "Nebuchadnezzar's first siege of Jerusalem",
    kind: 'invasion',
    when: {
      from: {
        year: 605,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 21.2',
          by: 'Uriah Smith',
          text: 'of Nebuchadnezzar, king of Babylon, at the commencement of the seventy years’ captivity, B. C. 606.',
        },
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 24.1',
          by: 'Uriah Smith',
          text: 'In the third year of the reign of Jehoiakim king of Judah came Nebuchadnezzar king of Babylon unto Jerusalem, and besieged it.',
        },
        prophecy: {
          verse: 'Daniel 1:1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.2',
          by: 'Uriah Smith',
          text: 'Jerusalem was taken by Nebuchadnezzar in the first year of his reign, and third year of Jehoiakim, king of Judah (Daniel 1:1), B. C. 606.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 145.3',
          by: 'Uriah Smith',
          text: 'was carried to Babylon in the first year of Nebuchadnezzar, B. C. 606, he was at this time about eighty-eight years of age.',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 183.2',
          by: 'Uriah Smith',
          text: '184 Commencing the seventy years B. C. 606, Daniel understood that they were now drawing to their termination; and God had even commenced the',
        },
        prophecy: {
          verse: 'Daniel 9:1',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 189.1',
          by: 'Uriah Smith',
          text: 'Nor was he mistaken in regard to the ending of the seventy years’ captivity.',
        },
        prophecy: {
          verse: 'Daniel 9:22',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 197.1',
          by: 'Uriah Smith',
          text: 'We then inquire, When and how was Jerusalem restored after the seventy years’ captivity?',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 14.1',
          by: 'S. N. Haskell',
          text: 'begins the book with the simple statement that in the third year of the reign of Jehoiakim, king of Judah, 607 B. C., Nebuchadnezzar',
        },
        prophecy: {
          verse: 'Daniel 1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
        dated: {
          words: '607 B. C.',
          year: {
            year: 607,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 163.2',
          by: 'S. N. Haskell',
          text: 'One reason why the Jews were slow about withdrawing from ancient Babylon was because the children and youth had been neglected during the seventy years’ captivity.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 309.3',
          by: 'S. N. Haskell',
          text: 'The Jews in ancient Babylon near the close of the seventy years’ captivity, symbolized the people of God in modern Babylon as the time of the plagues draws near.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
    ],
    context:
      "In 605 BC, after his victory over Egypt at Carchemish, Nebuchadnezzar marched through Syria and Judah, and Jehoiakim of Judah became his vassal. Hostages from the royal family and nobles, Daniel among them by the Bible's account, were taken to Babylon. Babylonian records date the campaign to 605 BC; older chronologies like Ussher's and Prideaux's place it in 606 BC. Judah stayed subject to Babylon until its revolts brought the further captivities of 597 and 586 BC.",
    references: [
      {
        title: 'Jehoiakim',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Jehoiakim',
        read: '2026-12-21',
        note: "Backs the context of Nebuchadnezzar's first siege of Jerusalem, 605 BC.",
      },
      {
        title: 'Siege of Jerusalem (597 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(597_BC)',
        read: '2026-12-21',
        note: "Backs the context of Nebuchadnezzar's first siege of Jerusalem, 605 BC.",
      },
    ],
    differs: [
      {
        pioneer:
          'Smith dates the first captivity B. C. 606, after Prideaux and Ussher; Haskell gives 607 B. C.',
        reference:
          "The Babylonian Chronicle dates the campaign and Nebuchadnezzar's accession to 605 BC.",
      },
    ],
    landmark: 'captivity-607',
  },
  {
    id: 'nebuchadnezzar-ii',
    name: 'Nebuchadnezzar II',
    kind: 'reign',
    when: {
      from: {
        year: 605,
        era: 'BC',
      },
      to: {
        year: 562,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 21.2',
          by: 'Uriah Smith',
          text: 'the noble captives of Judah, in the first year of Nebuchadnezzar, king of Babylon, at the commencement of the seventy years’ captivity, B. C.',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 24.1',
          by: 'Uriah Smith',
          text: 'In the third year of the reign of Jehoiakim king of Judah came Nebuchadnezzar king of Babylon unto Jerusalem, and besieged it.',
        },
        prophecy: {
          verse: 'Daniel 1:1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 27.1',
          by: 'Uriah Smith',
          text: 'In the treatment which these Hebrew captives received, we see an instance of the wise policy and the liberality of the rising king, Nebuchadnezzar.',
        },
        prophecy: {
          verse: 'Daniel 1:3',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 28.3',
          by: 'Uriah Smith',
          text: 'Nebuchadnezzar appears upon this record wonderfully free from bigotry.',
        },
        prophecy: {
          verse: 'Daniel 1:8',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 30.3',
          by: 'Uriah Smith',
          text: 'Now at the end of the days that the king had said he should bring them in, then the prince of the eunuchs brought them in before Nebuchadnezzar.',
        },
        prophecy: {
          verse: 'Daniel 1:17',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 32.1',
          by: 'Uriah Smith',
          text: 'And in the second year of the reign of Nebuchadnezzar, Nebuchadnezzar dreamed dreams, wherewith his spirit was troubled, and his sleep brake from him.',
        },
        prophecy: {
          verse: 'Daniel 2:1',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 34.2',
          by: 'Uriah Smith',
          text: 'Some have severely censured Nebuchadnezzar in this matter, as acting the part of a heartless, unreasonable tyrant.',
        },
        prophecy: {
          verse: 'Daniel 2:5',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 37.2',
          by: 'Uriah Smith',
          text: 'known to Daniel by his dreaming the same dream that Nebuchadnezzar had dreamed; but Matthew Henry considers it more probable that “when he was',
        },
        prophecy: {
          verse: 'Daniel 2:19',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 39.3',
          by: 'Uriah Smith',
          text: 'But there is a God in heaven that revealeth secrets, and maketh known to the king Nebuchadnezzar what shall be in the latter days.',
        },
        prophecy: {
          verse: 'Daniel 2:26',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 40.2',
          by: 'Uriah Smith',
          text: 'Here is brought out another of the commendable traits of Nebuchadnezzar’s character.',
        },
        prophecy: {
          verse: 'Daniel 2:29',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 41.2',
          by: 'Uriah Smith',
          text: 'Nebuchadnezzar, practicing the Chaldean religion, was an idolator.',
        },
        prophecy: {
          verse: 'Daniel 2:31',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'He was succeeded by his more famous son, Nebuchadnezzar (604 B. C.), who was the greatest of the kings of Babylon.”',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        dated: {
          words: '604 B. C.',
          year: {
            year: 604,
            era: 'BC',
          },
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.2',
          by: 'Uriah Smith',
          text: 'Nebuchadnezzar reigned forty-three years, and was succeeded by the following rulers: His son, Evil-merodach, two years; Neriglissar, his son-in-law, four years; Laborosoarchod, Neriglissar’s son',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 58.4',
          by: 'Uriah Smith',
          text: 'well confine the Babylonian empire to the single reign of Nebuchadnezzar, or that of Persia to the reign of Cyrus, as to confine the',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 75.1',
          by: 'Uriah Smith',
          text: 'Then the king Nebuchadnezzar fell upon his face, and worshiped Daniel, and commanded that they should offer an oblation and sweet odors unto him.',
        },
        prophecy: {
          verse: 'Daniel 2:46',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 78.1',
          by: 'Uriah Smith',
          text: 'Nebuchadnezzar the king made an image of gold, whose hight was threescore cubits, and the breadth thereof six cubits; he set it up in',
        },
        prophecy: {
          verse: 'Daniel 3:1',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 79.1',
          by: 'Uriah Smith',
          text: 'Then Nebuchadnezzar the king sent to gather together the princes, the governors, and the captains, the judges, the treasurers, the counselors, the sheriffs, and',
        },
        prophecy: {
          verse: 'Daniel 3:2',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 79.4',
          by: 'Uriah Smith',
          text: 'They spake and said to the king Nebuchadnezzar, O king, live forever.',
        },
        prophecy: {
          verse: 'Daniel 3:8',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 80.2',
          by: 'Uriah Smith',
          text: 'Then Nebuchadnezzar in his rage and fury commanded to bring Shadrach, Meshach, and Abed-nego.',
        },
        prophecy: {
          verse: 'Daniel 3:13',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 81.2',
          by: 'Uriah Smith',
          text: 'Then was Nebuchadnezzar full of fury, and the form of his visage was changed against Shadrach, Meshach, and Abed-nego; therefore he spake, and commanded',
        },
        prophecy: {
          verse: 'Daniel 3:19',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 83.3',
          by: 'Uriah Smith',
          text: 'Then Nebuchadnezzar came near to the mouth of the burning fiery furnace, and spake, and said, Shadrach, Meshach, and Abed-nego, ye servants of the',
        },
        prophecy: {
          verse: 'Daniel 3:26',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 85.1',
          by: 'Uriah Smith',
          text: 'Nebuchadnezzar the king, unto all people, nations, and languages, that dwell in all the earth; Peace be multiplied unto you.',
        },
        prophecy: {
          verse: 'Daniel 4:1',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 86.1',
          by: 'Uriah Smith',
          text: 'I Nebuchadnezzar was at rest in mine house and flourishing in my palace: 5.',
        },
        prophecy: {
          verse: 'Daniel 4:4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 90.1',
          by: 'Uriah Smith',
          text: 'Nebuchadnezzar had given a minute statement of his dream; and as soon as Daniel informed him that the dream applied to himself, it was',
        },
        prophecy: {
          verse: 'Daniel 4:19',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 90.2',
          by: 'Uriah Smith',
          text: 'All this came upon the king Nebuchadnezzar.',
        },
        prophecy: {
          verse: 'Daniel 4:28',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 91.2',
          by: 'Uriah Smith',
          text: 'And at the end of the days I Nebuchadnezzar lifted up mine eyes unto heaven, and mine understanding returned unto me, and I blessed',
        },
        prophecy: {
          verse: 'Daniel 4:34',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 94.3',
          by: 'Uriah Smith',
          text: 'to bring the golden and silver vessels which his father Nebuchadnezzar had taken out of the temple which was in Jerusalem; that the king',
        },
        prophecy: {
          verse: 'Daniel 5:2',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 96.1',
          by: 'Uriah Smith',
          text: 'of the gods, was found in him; whom the king Nebuchadnezzar thy father, the king, I say, thy father, made master of the magicians',
        },
        prophecy: {
          verse: 'Daniel 5:10',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 97.1',
          by: 'Uriah Smith',
          text: 'O thou king, the most high God gave Nebuchadnezzar thy father a kingdom, and majesty, and glory, and honor; 19.',
        },
        prophecy: {
          verse: 'Daniel 5:17',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 114.6',
          by: 'Uriah Smith',
          text: 'to be but four universal kingdoms, as we learn from Nebuchadnezzar’s dream of the great image in chapter 2.',
        },
        prophecy: {
          verse: 'Daniel 7:4',
          symbol: "The lion with eagle's wings",
          links: ['beast-lion'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 145.3',
          by: 'Uriah Smith',
          text: 'he was carried to Babylon in the first year of Nebuchadnezzar, B. C. 606, he was at this time about eighty-eight years of age.',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 153.3',
          by: 'Uriah Smith',
          text: 'The field of vision here is substantially the same as that covered by Nebuchadnezzar’s image of chapter 2, and Daniel’s vision of chapter 7.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 187.3',
          by: 'Uriah Smith',
          text: 'The interpretation of the dream of Nebuchadnezzar was given in a night vision.',
        },
        prophecy: {
          verse: 'Daniel 9:20',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 188.2',
          by: 'Uriah Smith',
          text: 'Not the interpretation of Nebuchadnezzar’s image, nor the vision of chapter 7, for there was no difficulty with either of these; but the vision',
        },
        prophecy: {
          verse: 'Daniel 9:22',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 199.4',
          by: 'Uriah Smith',
          text: 'be supposed that the utter destruction of the city by Nebuchadnezzar, one hundred and forty-four years previous to that time, would have been reported',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 253.2',
          by: 'Uriah Smith',
          text: 'The news of the destruction of Tyre by Nebuchadnezzar, is said to be brought to them from Chittim, the islands and coasts of the',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 504.2',
          by: 'Uriah Smith',
          text: 'empire of Rome, as indicated by the ten toes of Nebuchadnezzar’s image, the ten horns of Daniel’s beast (Daniel 7:24), and John’s dragon.',
        },
        prophecy: {
          verse: 'Revelation 11:13',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 14.1',
          by: 'S. N. Haskell',
          text: 'the reign of Jehoiakim, king of Judah, 607 B. C., Nebuchadnezzar, the king of Babylon, came unto Jerusalem and besieged it; that in the',
        },
        prophecy: {
          verse: 'Daniel 1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
        dated: {
          words: '607 B. C.',
          year: {
            year: 607,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 25.2',
          by: 'S. N. Haskell',
          text: 'Among all the most promising youth gathered from the lands subdued by Nebuchadnezzar, the Hebrew captives stood unrivaled.',
        },
        prophecy: {
          verse: 'Daniel 1:18',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 28.1',
          by: 'S. N. Haskell',
          text: '“In the second year of Nebuchadnezzar, Nebuchadnezzar dreamed dreams.”',
        },
        prophecy: {
          verse: 'Daniel 2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 28.2',
          by: 'S. N. Haskell',
          text: 'And in the second year of the reign of Nebuchadnezzar Nebuchadnezzar dreamed dreams, wherewith his spirit was troubled, and his sleep brake from him.',
        },
        prophecy: {
          verse: 'Daniel 2:1',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 30.2',
          by: 'S. N. Haskell',
          text: 'might be exposed, the Lord had in his providence given Nebuchadnezzar this dream, and then allowed him to forget the details, while causing him',
        },
        prophecy: {
          verse: 'Daniel 2:2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 31.1',
          by: 'S. N. Haskell',
          text: 'This decree was made in the second year of Nebuchadnezzar’s reign.',
        },
        prophecy: {
          verse: 'Daniel 2:5',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 33.4',
          by: 'S. N. Haskell',
          text: 'But there is a God in heaven that revealeth secrets, and maketh known to the king Nebuchadnezzar what shall be in the latter days.',
        },
        prophecy: {
          verse: 'Daniel 2:24',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 36.3',
          by: 'S. N. Haskell',
          text: 'Then the king Nebuchadnezzar fell upon his face, and worshiped Daniel, and commanded that they should offer an oblation and sweet odors unto him.',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 37.2',
          by: 'S. N. Haskell',
          text: 'The relation of the Jews to the Babylon of Nebuchadnezzar is the same as that sustained by the remnant church, the true Israel, to',
        },
        prophecy: {
          verse: 'Daniel 2:48',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 39.1',
          by: 'S. N. Haskell',
          text: '“Nebuchadnezzar the king made an image of gold.”',
        },
        prophecy: {
          verse: 'Daniel 3',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
        cites: 'Usher’s',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 39.2',
          by: 'S. N. Haskell',
          text: 'Nebuchadnezzar had been humiliated when Daniel interpreted his dream, and he had then worshiped God.',
        },
        prophecy: {
          verse: 'Daniel 3:1',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 40.6',
          by: 'S. N. Haskell',
          text: 'the languages, fell down and worshiped the golden image that Nebuchadnezzar the king had set up.',
        },
        prophecy: {
          verse: 'Daniel 3:7',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 41.2',
          by: 'S. N. Haskell',
          text: 'They spake and said to the king Nebuchadnezzar, O king, live forever.',
        },
        prophecy: {
          verse: 'Daniel 3:8',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 42.3',
          by: 'S. N. Haskell',
          text: 'Then Nebuchadnezzar in his rage and fury commanded to bring Shadrach, Meshach, and Abednego.',
        },
        prophecy: {
          verse: 'Daniel 3:10',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 43.2',
          by: 'S. N. Haskell',
          text: 'Shadrach, Meshach, and Abed-nego, answered and said to the king, O Nebuchadnezzar, we are not careful to answer thee in this matter.',
        },
        prophecy: {
          verse: 'Daniel 3:16',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 44.3',
          by: 'S. N. Haskell',
          text: 'Then Nebuchadnezzar the king was astonied, and rose up in haste, and spake, and said unto his counselors, Did not we cast three men',
        },
        prophecy: {
          verse: 'Daniel 3:23',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 45.2',
          by: 'S. N. Haskell',
          text: 'Then Nebuchadnezzar came near to the mouth of the burning fiery furnace, and spake, and said, Shadrach, Meshach, and Abed-nego, ye servants of the',
        },
        prophecy: {
          verse: 'Daniel 3:26',
          symbol: 'The golden image on the plain of Dura',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 50.1',
          by: 'S. N. Haskell',
          text: 'It is a public document written by Nebuchadnezzar, king of Babylon, after his humiliation by the God of heaven.',
        },
        prophecy: {
          verse: 'Daniel 4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 50.2',
          by: 'S. N. Haskell',
          text: 'Nebuchadnezzar’s reign had been one long scene of warfare.',
        },
        prophecy: {
          verse: 'Daniel 4:1',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 51.3',
          by: 'S. N. Haskell',
          text: 'Having conquered the world, Nebuchadnezzar was at rest in his house, when one night he dreamed a dream.',
        },
        prophecy: {
          verse: 'Daniel 4:4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 53.2',
          by: 'S. N. Haskell',
          text: 'It is doubtful whether man ever received a message freighted with greater importance than this one given to Nebuchadnezzar.',
        },
        prophecy: {
          verse: 'Daniel 4:13',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 56.3',
          by: 'S. N. Haskell',
          text: 'Aside from the general application to the entire kingdom, a part of the dream pictures the experience of Nebuchadnezzar personally.',
        },
        prophecy: {
          verse: 'Daniel 4:6',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 57.1',
          by: 'S. N. Haskell',
          text: 'All this came upon the king Nebuchadnezzar.',
        },
        prophecy: {
          verse: 'Daniel 4:24',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 58.3',
          by: 'S. N. Haskell',
          text: 'The same hour was the thing fulfilled upon Nebuchadnezzar: and he was driven from men, and did eat grass as oxen, and his body',
        },
        prophecy: {
          verse: 'Daniel 4:29',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 61.3',
          by: 'S. N. Haskell',
          text: 'God; Behold, I will give the land of Egypt unto Nebuchadnezzar king of Babylon; and he shall take her multitude, and take her spoil',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 64.4',
          by: 'S. N. Haskell',
          text: 'to bring the golden and silver vessels which his grandfather Nebuchadnezzar had taken.',
        },
        prophecy: {
          verse: 'Daniel 5:2',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 68.2',
          by: 'S. N. Haskell',
          text: 'to bring the golden and silver vessels which his father Nebuchadnezzar had taken out of the temple which was in Jerusalem; that the king',
        },
        prophecy: {
          verse: 'Daniel 5:1',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 70.2',
          by: 'S. N. Haskell',
          text: 'made master of the wise men in the days of Nebuchadnezzar as the result of interpreting the king’s dream.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 88.3',
          by: 'S. N. Haskell',
          text: 'To Nebuchadnezzar the future of earthly governments only was shown, because he himself was earthly, and was incapable of grasping higher things; but to Daniel God opened scenes in heaven.',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 93.2',
          by: 'S. N. Haskell',
          text: 'This fourth beast is identical with the legs of iron in the image shown to Nebuchadnezzar, and the ten horns correspond to the mixture of iron Margin8.',
        },
        prophecy: {
          verse: 'Daniel 7:7',
          symbol: 'The fourth beast with ten horns',
          links: ['beast-fourth', 'ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 113.1',
          by: 'S. N. Haskell',
          text: 'In Nebuchadnezzar’s dream the end would come when the stone cut out without hands should smite the image and finally fill the whole earth.',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 125.3',
          by: 'S. N. Haskell',
          text: 'The vessels taken from the temple to Babylon by Nebuchadnezzar were returned to the leaders of the Jews, who carried them back to Jerusalem.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 163.3',
          by: 'S. N. Haskell',
          text: 'was offered in the first days of the captivity, when Nebuchadnezzar was witness to the fact that all the Chaldean learning was not worth',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 186.1',
          by: 'S. N. Haskell',
          text: 'As God brought Nebuchadnezzar and Cyrus in direct contact with his people, that they might know the God of heaven, so he permitted Alexander to learn of him.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 197.3',
          by: 'S. N. Haskell',
          text: 'finally lost all territorial supremacy, though like the kingdom of Nebuchadnezzar, the tree was cut down, yet the roots remain unto this day.',
        },
        prophecy: {
          verse: 'Daniel 11:13',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 202.3',
          by: 'S. N. Haskell',
          text: 'That was before the days of Nebuchadnezzar and the glories of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 250.2',
          by: 'S. N. Haskell',
          text: 'But there is a God in heaven that revealeth secrets, and maketh known to the king Nebuchadnezzar what shall be in the latter days.',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 14.3',
          by: 'S. N. Haskell',
          text: 'There is a God in heaven that revealeth secrets, and maketh known to the king Nebuchadnezzar what shall be in the latter days.',
        },
        prophecy: {
          verse: 'Revelation 1:19',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 148.2',
          by: 'S. N. Haskell',
          text: 'This lesson was taught by Nebuchadnezzar, the Babylonian monarch.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 148.3',
          by: 'S. N. Haskell',
          text: 'While the word was in the king’s mouth, there fell a voice from heaven, saying, O king Nebuchadnezzar, to thee it is spoken; The kingdom is departed from thee.',
        },
        prophecy: {
          verse: 'Revelation 8:5',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 340.1',
          by: 'S. N. Haskell',
          text: 'Destroyed by Nebuchadnezzar.',
        },
        prophecy: {
          verse: 'Revelation 21:1',
          symbol: 'The new Jerusalem',
          links: [],
        },
      },
    ],
    context:
      "Nebuchadnezzar II was the second and greatest king of the Neo-Babylonian empire, son of Nabopolassar. In 605 BC he defeated Egypt at Carchemish and became king the same year on his father's death; he went on to take Jerusalem in 597 and destroy it in 587/586. He rebuilt Babylon on a vast scale, with its walls, the Ishtar Gate and great temples, and its royal inscriptions boast of his building. Babylon was then the first city of the Near East, and his long reign of forty-three years was its height.",
    references: [
      {
        title: 'Nebuchadnezzar II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nebuchadnezzar_II',
        read: '2026-12-21',
        note: 'Backs the context of Nebuchadnezzar II, 605 BC–562 BC.',
      },
      {
        title: 'Nebuchadnezzar II',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Nebuchadnezzar-II',
        read: '2026-12-21',
        note: 'Backs the context of Nebuchadnezzar II, 605 BC–562 BC.',
      },
    ],
    differs: [
      {
        pioneer:
          "Smith dates Nebuchadnezzar's first year, when Daniel was carried away, B. C. 606; Haskell gives 607 B. C.",
        reference: "Babylonian records put Nebuchadnezzar's accession in 605 BC, after Carchemish.",
      },
    ],
    landmark: 'nebuchadnezzar',
  },
  {
    id: 'jehoiachin-597',
    name: 'The captivity of Jehoiachin',
    kind: 'fall',
    when: {
      from: {
        year: 597,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 25.2',
          by: 'Uriah Smith',
          text: 'subsequent overthrows, the first was under Jehoiachin, son of Jehoiakim, B. C. 599, when all the sacred vessels were either taken or destroyed, and',
        },
        prophecy: {
          verse: 'Daniel 1:1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
        dated: {
          words: 'B. C. 599',
          year: {
            year: 599,
            era: 'BC',
          },
        },
      },
    ],
    context:
      'In 597 BC Nebuchadnezzar besieged Jerusalem after Jehoiakim withheld tribute. Jehoiakim died during the siege, and his young son Jehoiachin surrendered after a short reign. The Babylonian Chronicle records the city taken on 2 Adar (16 March 597 BC); the king, his court, craftsmen and treasures of the temple were carried to Babylon, and Zedekiah was set up as a vassal king.',
    references: [
      {
        title: 'Siege of Jerusalem (597 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(597_BC)',
        read: '2026-12-21',
        note: 'Backs the context of The captivity of Jehoiachin, 597 BC.',
      },
    ],
    differs: [
      {
        pioneer: 'Smith dates the captivity of Jehoiachin B. C. 599.',
        reference:
          'The Babylonian Chronicle dates the taking of Jerusalem to 2 Adar, March 597 BC.',
      },
    ],
  },
  {
    id: 'jerusalem-586',
    name: 'Nebuchadnezzar destroys Jerusalem',
    kind: 'fall',
    when: {
      from: {
        year: 587,
        era: 'BC',
      },
      to: {
        year: 586,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 25.2',
          by: 'Uriah Smith',
          text: 'exception of a few husbandmen, were carried captive to Babylon, B. C. 588.',
        },
        prophecy: {
          verse: 'Daniel 1:1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
        dated: {
          words: 'B. C. 588',
          year: {
            year: 588,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 14.3',
          by: 'S. N. Haskell',
          text: 'There is a Hebrew maxim which says that “Jerusalem was destroyed because the education of her children was neglected.”',
        },
        prophecy: {
          verse: 'Daniel 1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
    ],
    context:
      "After Zedekiah rebelled, relying on Egypt, Nebuchadnezzar besieged Jerusalem for about eighteen months. The walls were breached in 587 or 586 BC; the temple of Solomon and the city were burned, Zedekiah was blinded and taken to Babylon, and much of the population was deported. Older chronologies, Ussher's and Prideaux's, date the fall to 588 BC. Judah ceased to be a kingdom and became a Babylonian province under Gedaliah.",
    references: [
      {
        title: 'Siege of Jerusalem (587 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(587_BC)',
        read: '2026-12-21',
        note: 'Backs the context of Nebuchadnezzar destroys Jerusalem, 587 BC–586 BC.',
      },
      {
        title: 'Siege of Jerusalem 587 586 BC',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/event/Siege-of-Jerusalem-587-586-BC',
        read: '2026-12-21',
        note: 'Backs the context of Nebuchadnezzar destroys Jerusalem, 587 BC–586 BC.',
      },
    ],
    differs: [
      {
        pioneer: 'Smith dates the destruction of Jerusalem B. C. 588.',
        reference: 'Historians date it 587 or 586 BC.',
      },
    ],
    landmark: 'jerusalem-falls',
  },
  {
    id: 'tyre-nebuchadnezzar',
    name: "Nebuchadnezzar's siege of Tyre",
    kind: 'battle',
    when: {
      from: {
        year: 586,
        era: 'BC',
      },
      to: {
        year: 573,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 253.2',
          by: 'Uriah Smith',
          text: 'The news of the destruction of Tyre by Nebuchadnezzar, is said to be brought to them from Chittim, the islands and coasts of the',
        },
        prophecy: {
          verse: 'Daniel 11:30',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 50.2',
          by: 'S. N. Haskell',
          text: 'To illustrate: For thirteen years the city of Tyre resisted every effort made by Nebuchadnezzar.',
        },
        prophecy: {
          verse: 'Daniel 4:1',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
    ],
    context:
      "Tyre was the leading city of the Phoenicians, a trading people of the Lebanese coast whose ships carried goods across the Mediterranean and who founded Carthage. After Nebuchadnezzar took Jerusalem in 586 BC he laid siege to Tyre, whose island town could be supplied from the sea, and the Jewish historian Josephus, quoting Phoenician records, gives the siege thirteen years. It ended about 573 BC with Tyre accepting Babylonian overlordship and a king of Babylon's choosing rather than with its capture. Its trade recovered under the Persians, and it stayed a great port until Alexander came.",
    references: [
      {
        title: 'Siege of Tyre (586–573 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Tyre_(586%E2%80%93573_BC)',
        read: '2026-12-21',
        note: "Backs the context of Nebuchadnezzar's siege of Tyre, c. 586 BC–573 BC.",
      },
      {
        title: 'Tyre',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Tyre',
        read: '2026-12-21',
        note: "Backs the context of Nebuchadnezzar's siege of Tyre, c. 586 BC–573 BC.",
      },
    ],
    differs: [],
  },
  {
    id: 'evil-merodach',
    name: 'Evil-merodach (Amel-Marduk)',
    kind: 'reign',
    when: {
      from: {
        year: 562,
        era: 'BC',
      },
      to: {
        year: 560,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.1',
          by: 'Uriah Smith',
          text: '“He died in 561 B. C., and was succeeded by his son Evil-merodach who reigned only two years.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.2',
          by: 'Uriah Smith',
          text: 'years, and was succeeded by the following rulers: His son, Evil-merodach, two years; Neriglissar, his son-in-law, four years; Laborosoarchod, Neriglissar’s son, nine months, which',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 92.1',
          by: 'Uriah Smith',
          text: 'During his insanity, his son, Evil-merodach, is said to have reigned as regent in his stead.',
        },
        prophecy: {
          verse: 'Daniel 4:34',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 18.1',
          by: 'S. N. Haskell',
          text: 'Evil-merodach king of Babylon in the year that he began to reign did lift up the head of Jehoiachin king of Judah out of',
        },
        prophecy: {
          verse: 'Daniel 1',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 63.1',
          by: 'S. N. Haskell',
          text: 'Evil-merodach, the son of Nebuchadnezzar, is mentioned but twice in the Scriptures, and in each case reference is made to one act of his life.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
    ],
    context:
      "Amel-Marduk, the Bible's Evil-merodach, was Nebuchadnezzar's son and successor. He released the exiled king Jehoiachin of Judah from prison and gave him a place at his table, as 2 Kings 25 records. Babylonian sources call his rule lawless, and after about two years he was murdered by his brother-in-law Neriglissar in 560 BC.",
    references: [
      {
        title: 'Amel-Marduk',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Amel-Marduk',
        read: '2026-12-21',
        note: 'Backs the context of Evil-merodach (Amel-Marduk), 562 BC–560 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'croesus',
    name: 'Croesus',
    kind: 'reign',
    when: {
      from: {
        year: 560,
        era: 'BC',
      },
      to: {
        year: 546,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.1',
          by: 'Uriah Smith',
          text: 'Nabonadius (or Labynetus), who became king in 555 B. C., formed an alliance with Croesus against Cyrus the Great.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
    ],
    context:
      'Croesus was the last king of Lydia in western Asia Minor, whose wealth from gold and his coinage became proverbial. He conquered the Greek cities of Ionia and was allied with Babylon and Egypt against the rising Persia. Herodotus tells that the Delphic oracle promised he would destroy a great empire if he attacked Persia; he did, and the empire he destroyed was his own when Cyrus took Sardis around 546 BC.',
    references: [
      {
        title: 'Croesus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Croesus',
        read: '2026-12-21',
        note: 'Backs the context of Croesus, 560 BC–546 BC.',
      },
      {
        title: 'Croesus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Croesus',
        read: '2026-12-21',
        note: 'Backs the context of Croesus, 560 BC–546 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'neriglissar',
    name: 'Neriglissar',
    kind: 'reign',
    when: {
      from: {
        year: 560,
        era: 'BC',
      },
      to: {
        year: 556,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.2',
          by: 'Uriah Smith',
          text: 'succeeded by the following rulers: His son, Evil-merodach, two years; Neriglissar, his son-in-law, four years; Laborosoarchod, Neriglissar’s son, nine months, which, being less than',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
    ],
    context:
      'Neriglissar, a Babylonian general and son-in-law of Nebuchadnezzar, seized the throne in 560 BC by murdering Amel-Marduk (Evil-merodach). He reigned about four years and campaigned in Cilicia. His young son Labashi-Marduk (Laborosoarchod in the Greek writers) reigned only a few months in 556 BC before being killed in a palace plot that brought Nabonidus to power. These quick turnovers show the dynasty weakening after Nebuchadnezzar.',
    references: [
      {
        title: 'Neriglissar',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Neriglissar',
        read: '2026-12-21',
        note: 'Backs the context of Neriglissar, 560 BC–556 BC.',
      },
      {
        title: 'Labashi-Marduk',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Labashi-Marduk',
        read: '2026-12-21',
        note: 'Backs the context of Neriglissar, 560 BC–556 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'cyrus',
    name: 'Cyrus the Great',
    kind: 'reign',
    when: {
      from: {
        year: 559,
        era: 'BC',
      },
      to: {
        year: 530,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 23.2',
          by: 'Uriah Smith',
          text: 'to Judea with other Hebrew captives, under the proclamation of Cyrus (Ezra 1:1), B. C. 536, which marked the close of the seventy years’',
        },
        dated: {
          words: 'B. C. 536',
          year: {
            year: 536,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 30.3',
          by: 'Uriah Smith',
          text: 'And Daniel continued even unto the first year of king Cyrus.',
        },
        prophecy: {
          verse: 'Daniel 1:17',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.1',
          by: 'Uriah Smith',
          text: 'Nabonadius (or Labynetus), who became king in 555 B. C., formed an alliance with Croesus against Cyrus the Great.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.3',
          by: 'Uriah Smith',
          text: 'Cyaxeres, king of the Medes, who is called “Darius” in Daniel 5:31, summoned to his aid his nephew, Cyrus, of the Persian line, in his efforts against the Babylonians.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 58.4',
          by: 'Uriah Smith',
          text: 'of Nebuchadnezzar, or that of Persia to the reign of Cyrus, as to confine the third kingdom, Grecia, to the reign of Alexander.',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 94.2',
          by: 'Uriah Smith',
          text: 'On this account, Cyrus, who was then besieging Babylon, learned of its approach, and knew when to lay his plans for the overthrow of the city.',
        },
        prophecy: {
          verse: 'Daniel 5:1',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 106.2',
          by: 'Uriah Smith',
          text: 'Two years later, B. C. 536, Darius dying, Cyrus took the throne.',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
        dated: {
          words: 'B. C. 536',
          year: {
            year: 536,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 111.1',
          by: 'Uriah Smith',
          text: 'So this Daniel prospered in the reign of Darius, and in the reign of Cyrus the Persian.',
        },
        prophecy: {
          verse: 'Daniel 6:25',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 115.3',
          by: 'Uriah Smith',
          text: '2, this kingdom dated from the overthrow of Babylon by Cyrus, B. C. 538, and continued to the battle of Arbela, B. C. 331',
        },
        prophecy: {
          verse: 'Daniel 7:5',
          symbol: 'The bear with three ribs',
          links: ['beast-bear'],
        },
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 146.2',
          by: 'Uriah Smith',
          text: 'Abradates, viceroy or prince of Shushan, revolted to Cyrus, and the province was joined to the Medes and Persians; so that, according to the',
        },
        prophecy: {
          verse: 'Daniel 8:2',
          symbol: 'Shushan and the river Ulai',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 197.2',
          by: 'Uriah Smith',
          text: 'These are, (1) The decree of Cyrus for the rebuilding of the house of God, B. C. 536 (Ezra 1:1-4); (2) The decree of',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 213.1',
          by: 'Uriah Smith',
          text: 'In the third year of Cyrus king of Persia a thing was revealed unto Daniel, whose name was called Belteshazzar; and the thing was',
        },
        prophecy: {
          verse: 'Daniel 10:1',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 217.2',
          by: 'Uriah Smith',
          text: 'very far advanced in years; for the third year of Cyrus was the seventy-third of his captivity; and being a youth when carried captive',
        },
        prophecy: {
          verse: 'Daniel 10:10',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 222.3',
          by: 'Uriah Smith',
          text: 'To stand up means to reign; three kings were to reign in Persia, referring, doubtless, to the immediate successors of Cyrus.',
        },
        prophecy: {
          verse: 'Daniel 11:1',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 647.2',
          by: 'Uriah Smith',
          text: 'Cyrus, without difficulty, turned the whole river from its channel at his siege of Babylon; and notwithstanding the numerous wars that have been carried',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 27.1',
          by: 'S. N. Haskell',
          text: 'The last words of the first chapter of Daniel are truly significant: “Daniel continued even unto the first year of King Cyrus.”',
        },
        prophecy: {
          verse: 'Daniel 1:21',
          symbol: "Daniel's captivity in Babylon",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 66.1',
          by: 'S. N. Haskell',
          text: 'History says that Cyrus was stopped by the death of a sacred white horse, which was drowned in crossing a river.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 69.3',
          by: 'S. N. Haskell',
          text: 'To Cyrus, the leader of the Persian army which was now outside the city walls, God had said that he held his hand to make him strong.',
        },
        prophecy: {
          verse: 'Daniel 5:5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 70.1',
          by: 'S. N. Haskell',
          text: 'While Belshazzar and his lords drank and feasted, the army of Cyrus was lowering the waters in the bed of the Euphrates, preparatory to entering the city.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 75.4',
          by: 'S. N. Haskell',
          text: 'That saith of Cyrus, He is my shepherd, and shall perform all my pleasure; even saying to Jerusalem, Thou shalt be built; and to',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 77.1',
          by: 'S. N. Haskell',
          text: 'With him is associated Cyrus, the Persian, the leader of the army, and heir to the throne.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 86.4',
          by: 'S. N. Haskell',
          text: 'Darius had his belief in God confirmed; and Cyrus had received a lesson he could not MarginGenesis 1:28.',
        },
        prophecy: {
          verse: 'Daniel 6:18',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 87.3',
          by: 'S. N. Haskell',
          text: 'So this Daniel prospered in the reign of Darius, and in the reign of Cyrus the Persian.',
        },
        prophecy: {
          verse: 'Daniel 6:24',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 91.2',
          by: 'S. N. Haskell',
          text: 'Darius was a Mede; and Cyrus, the leading general, a Persian.',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 104.1',
          by: 'S. N. Haskell',
          text: 'as that empire began to weaken, and the strength of Cyrus, the Persian general, was recognized, Elam, under Abradates, the viceroy or prince, had',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 105.1',
          by: 'S. N. Haskell',
          text: 'attributed to the line of Persian kings which began with Cyrus the Great.',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 105.2',
          by: 'S. N. Haskell',
          text: 'At the fall of Babylon one hundred and twenty provinces recognized the authority of Cyrus and Darius.',
        },
        prophecy: {
          verse: 'Daniel 8:3',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 118.1',
          by: 'S. N. Haskell',
          text: 'By Darius, Daniel had been made chief president, and occupied a position in Babylon next to Cyrus, the associate of Darius.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 119.2',
          by: 'S. N. Haskell',
          text: 'hearts of many, for seventy years after the decree of Cyrus, when all were at liberty to return to Palestine, there were still hundreds',
        },
        prophecy: {
          verse: 'Daniel 9:3',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 126.2',
          by: 'S. N. Haskell',
          text: 'was a record thus written: In the first year of Cyrus the king, the same Cyrus the king made a decree concerning the house',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 154.1',
          by: 'S. N. Haskell',
          text: 'the Mede, and on his death and the accession of Cyrus, Daniel had remained in the court, a counselor of the king.',
        },
        prophecy: {
          verse: 'Daniel 10',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 157.3',
          by: 'S. N. Haskell',
          text: 'From the first day of the fast his words had been heard, but their answer required the co-operation of Cyrus, the Persian king.',
        },
        prophecy: {
          verse: 'Daniel 10:9',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 161.1',
          by: 'S. N. Haskell',
          text: 'It was the third year of the sole reign of Cyrus, and the fifth year since Darius the Mede had taken Babylon.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 184.2',
          by: 'S. N. Haskell',
          text: 'Alexander, in Greek history, corresponds in some ways to Cyrus, the Persian.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 212.1',
          by: 'S. N. Haskell',
          text: 'a position to accomplish for the fourth kingdom what Nebuchadnezzar, Cyrus, and Alexander had done for the former three, but we have no record',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 215.4',
          by: 'S. N. Haskell',
          text: '“As in old time Cyrus was called to the throne of the world’s empire that he might set free the captives of the Lord',
        },
        prophecy: {
          verse: 'Daniel 11:20',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The work of Constantine and Justinian in gaining power for this new organization was parallel to the conquests of Cyrus, Alexander, and Cæsar in their conquests for their respective nations.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 250.2',
          by: 'S. N. Haskell',
          text: 'It was the third year of the sole reign of Cyrus, the Persian king.',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 36.2',
          by: 'James White',
          text: 'pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of the Caesars against him; while',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 167.2',
          by: 'Josiah Litch',
          text: 'pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of the Cæsars against him; while',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 274.4',
          by: 'Alexander Keith',
          text: 'Egypt itself, the only province which had been exempt since the time of Diocletian from foreign and domestic wars, was again subdued by the successors of Cyrus.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
    ],
    context:
      'Cyrus II, a Persian of the Achaemenid house, rose against his Median overlord Astyages about 550 BC and joined Media and Persia under one crown. He conquered Croesus of Lydia about 546 and Babylon in 539 BC, making the largest empire the world had yet seen. His policy of letting deported peoples return home, recorded on the Cyrus Cylinder, matches the decree for the Jews in Ezra 1. He died in battle in Central Asia in 530 BC and was succeeded by his son Cambyses.',
    references: [
      {
        title: 'Cyrus the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cyrus_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Cyrus the Great, 559 BC–530 BC.',
      },
      {
        title: 'Cyrus the Great',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Cyrus-the-Great',
        read: '2026-12-21',
        note: 'Backs the context of Cyrus the Great, 559 BC–530 BC.',
      },
    ],
    differs: [],
    landmark: 'decree-of-cyrus',
  },
  {
    id: 'nabonidus',
    name: 'Nabonidus',
    kind: 'reign',
    when: {
      from: {
        year: 556,
        era: 'BC',
      },
      to: {
        year: 539,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.1',
          by: 'Uriah Smith',
          text: 'Nabonadius (or Labynetus), who became king in 555 B. C., formed an alliance with Croesus against Cyrus the Great.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        dated: {
          words: '555 B. C.',
          year: {
            year: 555,
            era: 'BC',
          },
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.2',
          by: 'Uriah Smith',
          text: 'is not counted in the canon of Ptolemy; and lastly, Nabonadius, whose son, Belshazzar, grandson of Nebuchadnezzar, was associated with him on the throne',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 63.3',
          by: 'S. N. Haskell',
          text: 'Finally Nabonadius, the son-in-law of Nebuchadnezzar, was seated on the throne, and about the year 541 he associated with him his son Belshazzar.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 75.2',
          by: 'S. N. Haskell',
          text: 'When the kingdom was taken and Belshazzar slain, Nabonadius, the first ruler, at the head of an army, was surrounded by the enemy in another part of the kingdom.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
    ],
    context:
      "Nabonidus was the last king of the Neo-Babylonian empire, a noble not of Nebuchadnezzar's line who came to the throne after the murder of Labashi-Marduk. He favored the moon god Sin and spent years at Tayma in Arabia, leaving his son Belshazzar to rule Babylon, which estranged the priests of Marduk. Greek writers call him Labynetus. When Cyrus invaded in 539 BC, Nabonidus was defeated, captured and, by later accounts, spared and sent away.",
    references: [
      {
        title: 'Nabonidus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nabonidus',
        read: '2026-12-21',
        note: 'Backs the context of Nabonidus, 556 BC–539 BC.',
      },
      {
        title: 'Nabonidus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Nabonidus',
        read: '2026-12-21',
        note: 'Backs the context of Nabonidus, 556 BC–539 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'belshazzar',
    name: 'Belshazzar',
    kind: 'person',
    when: {
      from: {
        year: 553,
        era: 'BC',
      },
      to: {
        year: 539,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.1',
          by: 'Uriah Smith',
          text: 'He appears to have shared the royal power with his son, Belshazzar, whose mother was a daughter of Nebuchadnezzar.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.2',
          by: 'Uriah Smith',
          text: 'in the canon of Ptolemy; and lastly, Nabonadius, whose son, Belshazzar, grandson of Nebuchadnezzar, was associated with him on the throne, and with whom',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 94.1',
          by: 'Uriah Smith',
          text: 'Belshazzar the king made a great feast to a thousand of his lords, and drank wine before the thousand.',
        },
        prophecy: {
          verse: 'Daniel 5:1',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 94.3',
          by: 'Uriah Smith',
          text: 'Belshazzar, whiles he tasted the wine, commanded to bring the golden and silver vessels which his father Nebuchadnezzar had taken out of the temple',
        },
        prophecy: {
          verse: 'Daniel 5:2',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 95.2',
          by: 'Uriah Smith',
          text: 'Then was king Belshazzar greatly troubled, and his countenance was changed in him, and his lords were astonied.',
        },
        prophecy: {
          verse: 'Daniel 5:5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 96.2',
          by: 'Uriah Smith',
          text: 'Nebuchadnezzar 97 is here called Belshazzar’s father, according to the then common custom of calling any paternal ancestor, father, and any male descendant, son.',
        },
        prophecy: {
          verse: 'Daniel 5:10',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 97.1',
          by: 'Uriah Smith',
          text: 'And thou his son, O Belshazzar, hast not humbled thine heart, though thou knewest all this; 23.',
        },
        prophecy: {
          verse: 'Daniel 5:17',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 98.1',
          by: 'Uriah Smith',
          text: 'Then commanded Belshazzar, and they clothed Daniel with scarlet, and put a chain of gold about his neck, and made a proclamation concerning him',
        },
        prophecy: {
          verse: 'Daniel 5:25',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 99.1',
          by: 'Uriah Smith',
          text: 'In that night was Belshazzar the king of the Chaldeans slain.',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 113.1',
          by: 'Uriah Smith',
          text: 'In the first year of Belshazzar king of Babylon Daniel had a dream and visions of his head upon his bed; then he wrote',
        },
        prophecy: {
          verse: 'Daniel 7:1',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 145.2',
          by: 'Uriah Smith',
          text: 'In the third year of the reign of king Belshazzar a vision appeared unto me, even unto me Daniel, after that which appeared unto me at the first.',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 183.2',
          by: 'Uriah Smith',
          text: 'THE vision recorded in the preceding chapter was given in the third year of Belshazzar, B. C. 538.',
        },
        prophecy: {
          verse: 'Daniel 9:1',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 213.2',
          by: 'Uriah Smith',
          text: 'vision of the four beasts’ in the first year of Belshazzar, B. C. 540; four years since the vision of the ram, he-goat, little',
        },
        prophecy: {
          verse: 'Daniel 10:1',
          symbol: "Daniel's last vision opened",
          links: [],
        },
        dated: {
          words: 'B. C. 540',
          year: {
            year: 540,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 63.3',
          by: 'S. N. Haskell',
          text: 'Finally Nabonadius, the son-in-law of Nebuchadnezzar, was seated on the throne, and about the year 541 he associated with him his son Belshazzar.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 64.4',
          by: 'S. N. Haskell',
          text: 'In the third year of the reign of king Belshazzar a vision appeared unto me, even unto me Daniel, after that which appeared unto me at the first.',
        },
        prophecy: {
          verse: 'Daniel 5:2',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 68.1',
          by: 'S. N. Haskell',
          text: 'In the dens of Babylon, men steeped in vice continued their wild orgies; in the palace halls Belshazzar feasted with a thousand of his lords.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 68.2',
          by: 'S. N. Haskell',
          text: 'Belshazzar the king made a great feast to a thousand of his lords, and drank wine before the thousand.',
        },
        prophecy: {
          verse: 'Daniel 5:1',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 69.3',
          by: 'S. N. Haskell',
          text: 'Then was king Belshazzar greatly troubled, and his countenance was changed in him, and his lords were astonied.',
        },
        prophecy: {
          verse: 'Daniel 5:5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 72.2',
          by: 'S. N. Haskell',
          text: 'The language, therefore, was familiar to King Belshazzar.',
        },
        prophecy: {
          verse: 'Daniel 5:14',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 74.3',
          by: 'S. N. Haskell',
          text: 'Of those guests at the banquet of Belshazzar it is said, “I will make them drunken, that they may rejoice, and sleep a perpetual',
        },
        prophecy: {
          verse: 'Daniel 5:28',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 75.4',
          by: 'S. N. Haskell',
          text: 'In that night was Belshazzar the king of the Chaldeans slain.',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 78.2',
          by: 'S. N. Haskell',
          text: 'It will appear still more unusual when it is remembered that Daniel had been made third ruler of the Babylonian kingdom under Belshazzar.',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 89.1',
          by: 'S. N. Haskell',
          text: 'to Daniel in the first year of the reign of Belshazzar, about 540 B. C. The mere giving of this view bears the strongest',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
        dated: {
          words: '540 B. C.',
          year: {
            year: 540,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 89.2',
          by: 'S. N. Haskell',
          text: 'In the first year of Belshazzar king of Babylon Daniel had a dream and visions of his head upon his bed: then he wrote',
        },
        prophecy: {
          verse: 'Daniel 7:1',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 90.2',
          by: 'S. N. Haskell',
          text: 'the vision, bereft of its strength, abandoned by God, with Belshazzar standing at the head of the government.',
        },
        prophecy: {
          verse: 'Daniel 7:17',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 104.1',
          by: 'S. N. Haskell',
          text: 'In the third year of the reign of king Belshazzar a vision appeared unto me, even unto me Daniel, after that which appeared unto me at the first.',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 118.1',
          by: 'S. N. Haskell',
          text: 'That same night Belshazzar was slain, and the king of the Medes was proclaimed monarch of the world.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 171.1',
          by: 'S. N. Haskell',
          text: 'It was similar to the time when Belshazzar feasted with a thousand of his lords.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
    ],
    context:
      'Belshazzar was the eldest son of Nabonidus, the last king of Babylon. Cuneiform texts show that while Nabonidus stayed for about ten years at the oasis of Tayma in Arabia, Belshazzar governed Babylon and held royal authority. For centuries he was known only from Daniel, and critics doubted he had existed, until the Nabonidus Cylinder naming him was found in 1854. He is thought to have died when the Persians took the city in 539 BC.',
    references: [
      {
        title: 'Belshazzar',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Belshazzar',
        read: '2026-12-21',
        note: 'Backs the context of Belshazzar, c. 553 BC–539 BC.',
      },
      {
        title: 'Belshazzar',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Belshazzar',
        read: '2026-12-21',
        note: 'Backs the context of Belshazzar, c. 553 BC–539 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'abradates',
    name: 'Abradates of Susa',
    kind: 'person',
    when: {
      from: {
        year: 550,
        era: 'BC',
      },
      to: {
        year: 546,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 146.2',
          by: 'Uriah Smith',
          text: 'Abradates, viceroy or prince of Shushan, revolted to Cyrus, and the province was joined to the Medes and Persians; so that, according to the',
        },
        prophecy: {
          verse: 'Daniel 8:2',
          symbol: 'Shushan and the river Ulai',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 104.1',
          by: 'S. N. Haskell',
          text: 'strength of Cyrus, the Persian general, was recognized, Elam, under Abradates, the viceroy or prince, had revolted from Babylon, and joined the forces of',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
    ],
    context:
      "In Xenophon's Cyropaedia, Abradates is a king or prince of Susa, allied at first with Babylon, who went over to Cyrus with his chariots after Cyrus treated his captive wife Panthea with honour. He fell fighting for Cyrus against Croesus, and Panthea killed herself over his body. The Cyropaedia is a romance as much as a history, and no other source names him.",
    references: [
      {
        title: 'Abradatas',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Abradatas',
        read: '2026-12-21',
        note: 'Backs the context of Abradates of Susa, c. 550 BC–546 BC.',
      },
      {
        title: 'Cyropaedia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cyropaedia',
        read: '2026-12-21',
        note: 'Backs the context of Abradates of Susa, c. 550 BC–546 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'persian-empire',
    name: 'Persian empire',
    kind: 'power',
    when: {
      from: {
        year: 550,
        era: 'BC',
      },
      to: {
        year: 330,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 23.2',
          by: 'Uriah Smith',
          text: 'The personal history of Daniel reaches to a date a few years subsequent to the subversion of the Babylonian kingdom by the Medes and Persians.',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.1',
          by: 'Uriah Smith',
          text: 'Cyrus besieged Babylon, which he took by stratagem in 538 B. C., and with the death of Belshazzar, whom the Persians killed, the kingdom of Babylon ceased to exist.”',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 48.3',
          by: 'Uriah Smith',
          text: 'broke out that fatal war between the Babylonians and the Medes, which was to result in the utter subversion of the Babylonian kingdom.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 56.3',
          by: 'Uriah Smith',
          text: 'That Babylon, Medo-Persia, and Grecia are represented respectively by the head of gold, the breast and arms of silver, and the sides of brass, is acknowledged by all.',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 58.4',
          by: 'Uriah Smith',
          text: 'empire to the single reign of Nebuchadnezzar, or that of Persia to the reign of Cyrus, as to confine the third kingdom, Grecia, to',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 72.2',
          by: 'Uriah Smith',
          text: 'Chaldea and Assyria are still the first divisions of the image; Media and Persia, the second; Macedonia, Greece, Thrace, Asia Minor, and Egypt, the third.',
        },
        prophecy: {
          verse: 'Daniel 2:44',
          symbol: 'The stone cut out without hands',
          links: ['stone-kingdom'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 96.2',
          by: 'Uriah Smith',
          text: 'The country being swept by the Persian army would compel his return to Babylon at this time.',
        },
        prophecy: {
          verse: 'Daniel 5:10',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 98.1',
          by: 'Uriah Smith',
          text: 'PERES; Thy kingdom is divided, and given to the Medes and Persians.',
        },
        prophecy: {
          verse: 'Daniel 5:25',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 99.2',
          by: 'Uriah Smith',
          text: 'making known the fearful import of the heavenly writing, the Persian soldiery, through the emptied channel of the Euphrates, had made their way into',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 106.2',
          by: 'Uriah Smith',
          text: 'BABYLON was taken by the Persians, and Darius the Median placed upon the throne, B. C. 538.',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 107.2',
          by: 'Uriah Smith',
          text: 'Now, O king, establish the decree, and sign the writing, that it be not changed, according to the law of the Medes and Persians, which altereth not.',
        },
        prophecy: {
          verse: 'Daniel 6:6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 109.1',
          by: 'Uriah Smith',
          text: 'The king answered and said, The thing is true, according to the law of the Medes and Persians, which altereth not.',
        },
        prophecy: {
          verse: 'Daniel 6:11',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 111.1',
          by: 'Uriah Smith',
          text: 'So this Daniel prospered in the reign of Darius, and in the reign of Cyrus the Persian.',
        },
        prophecy: {
          verse: 'Daniel 6:25',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 115.3',
          by: 'Uriah Smith',
          text: 'Medo-Persia fell short of Babylon in wealth and magnificence, and the brilliancy of its career.',
        },
        prophecy: {
          verse: 'Daniel 7:5',
          symbol: 'The bear with three ribs',
          links: ['beast-bear'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 121.5',
          by: 'Uriah Smith',
          text: 'The territory and subjects of the Babylonian kingdom still existed, though made subject to the Persians.',
        },
        prophecy: {
          verse: 'Daniel 7:11',
          symbol: 'The judgment and the Son of man',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 124.2',
          by: 'Uriah Smith',
          text: 'The bear we also find in nature; but as a symbol of Medo-Persia an unnatural ferocity must be denoted by the insertion of three ribs into its mouth.',
        },
        prophecy: {
          verse: 'Daniel 7:19',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 146.2',
          by: 'Uriah Smith',
          text: 'revolted to Cyrus, and the province was joined to the Medes and Persians; so that, according to the prophecy of Isaiah (21: 2), Elam',
        },
        prophecy: {
          verse: 'Daniel 8:2',
          symbol: 'Shushan and the river Ulai',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 146.4',
          by: 'Uriah Smith',
          text: 'In verse 20 an interpretation of this symbol is given us in plain language: “The ram which thou sawest, having two horns, are the kings of Media and Persia.”',
        },
        prophecy: {
          verse: 'Daniel 8:3',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 148.1',
          by: 'Uriah Smith',
          text: 'Grecia lay west of Persia.',
        },
        prophecy: {
          verse: 'Daniel 8:5',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 148.5',
          by: 'Uriah Smith',
          text: 'Verses 6 and 7 give a concise account of the overthrow of the Persian empire by Alexander.',
        },
        prophecy: {
          verse: 'Daniel 8:6',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 149.4',
          by: 'Uriah Smith',
          text: 'The ram, Medo-Persia, became great; the goat, Grecia, became very great.',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 151.1',
          by: 'Uriah Smith',
          text: 'In the explanation which the angel gave to Daniel of these symbols, this one is not described in language so definite as that concerning Medo-Persia and Grecia.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 158.1',
          by: 'Uriah Smith',
          text: 'Medo-Persia was pagan; Grecia was pagan; Rome in its first phase was pagan; these all were embraced in the “daily.”',
        },
        prophecy: {
          verse: 'Daniel 8:13',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 180.1',
          by: 'Uriah Smith',
          text: 'It was overturned again by the Medes and Persians, again by the Grecians, again by the Romans, corresponding to the three times the word is repeated by the prophet.',
        },
        prophecy: {
          verse: 'Daniel 8:17',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 180.2',
          by: 'Uriah Smith',
          text: 'The ram which thou sawest having two horns are the kings of Media and Persia.',
        },
        prophecy: {
          verse: 'Daniel 8:20',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 181.3',
          by: 'Uriah Smith',
          text: 'This could not be said of the Babylonians, Persians, or Greeks, in reference to the Jews; for the Chaldean and Greek languages were used',
        },
        prophecy: {
          verse: 'Daniel 8:23',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 183.1',
          by: 'Uriah Smith',
          text: 'In the first year of Darius the son of Ahasuerus, of the seed of the Medes, which was made king over the realm of the Chaldeans; 2.',
        },
        prophecy: {
          verse: 'Daniel 9:1',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 189.1',
          by: 'Uriah Smith',
          text: 'But Daniel had no difficulty in understanding what the angel told him about the ram, he-goat, and little horn, the kingdoms of Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Daniel 9:22',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 198.2',
          by: 'Uriah Smith',
          text: 'B. C., a decree was granted to Ezra by the Persian emperor Artaxerxes Longimanus to go up to Jerusalem with as many of his',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 213.1',
          by: 'Uriah Smith',
          text: 'In the third year of Cyrus king of Persia a thing was revealed unto Daniel, whose name was called Belteshazzar; and the thing was',
        },
        prophecy: {
          verse: 'Daniel 10:1',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 218.1',
          by: 'Uriah Smith',
          text: 'But the prince of the kingdom of Persia withstood me one and twenty days: but, lo, Michael, one of the chief princes, came to',
        },
        prophecy: {
          verse: 'Daniel 10:13',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 220.3',
          by: 'Uriah Smith',
          text: 'now will I return to fight with the prince of Persia: and when I am gone forth, lo, the prince of Grecia shall come.',
        },
        prophecy: {
          verse: 'Daniel 10:18',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 222.1',
          by: 'Uriah Smith',
          text: 'Behold, there shall stand up yet three kings in Persia; and the fourth shall be far richer than they all; and by his strength',
        },
        prophecy: {
          verse: 'Daniel 11:1',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 223.2',
          by: 'Uriah Smith',
          text: 'Xerxes was the last Persian king who invaded Grecia; and the prophecy therefore passes over the nine successors of Xerxes in the Persian empire, and next introduces Alexander the Great.',
        },
        prophecy: {
          verse: 'Daniel 11:3',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'Among these were the images which Cambyses had formerly taken from Egypt and carried into Persia.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 274.4',
          by: 'Uriah Smith',
          text: 'those Eastern historic lands, covering not Egypt only, but Syria, Persia, Hindustan, even to the Ganges itself, he had no difficulty in persuading the',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 281.1',
          by: 'Uriah Smith',
          text: 'as in the preceding verses, it may mean that the Persians on the east, and the Russians on the north, will at some time',
        },
        prophecy: {
          verse: 'Daniel 11:44',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 285.2',
          by: 'Uriah Smith',
          text: 'sovereign of the world); excite war continually in Turkey and Persia; establish fortresses in the Black Sea; get control of the sea by degrees',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 295.1',
          by: 'Uriah Smith',
          text: 'chapter 11: “There shall stand up yet three kings in Persia;” “A mighty king shall stand up, that shall reign with great dominion.”',
        },
        prophecy: {
          verse: 'Daniel 12:1',
          symbol: 'Michael stands up',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 438.3',
          by: 'Uriah Smith',
          text: 'it be not changed, according to the law of the Medes and Persians, which altereth not;” that is, affix the signature of royalty, showing',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 469.5',
          by: 'Uriah Smith',
          text: '“Constantinople was besieged, for the first time after the extinction of the Western empire, by Chosroes, the king of Persia.”',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 477.7',
          by: 'Uriah Smith',
          text: 'Nor was it less successful against the Romans than the Persians.”',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 483.2',
          by: 'Uriah Smith',
          text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Elliott',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 532.2',
          by: 'Uriah Smith',
          text: 'The four parts of the great image of Daniel 2 represent four kingdoms, — Babylon, or Chaldea, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 595.3',
          by: 'Uriah Smith',
          text: 'on the shores of the Red Sea, Mesopotamia, the Crimea, Persia, Georgia, throughout the Ottoman empire, in Greece, Arabia, Toorkistan, Bokhara, 596 Afghanistan, Cashmere',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
        cites: 'Scott',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 648.6',
          by: 'Uriah Smith',
          text: 'The millions of Mohammedans of Persia, Afghanistan, Toorkistan, and India will rush to the field of conquest in behalf of their religion.',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 35.2',
          by: 'S. N. Haskell',
          text: 'Medo-Persia took the place of Babylon; Grecia followed the Medo-Persian kingdom, while Rome, the fourth kingdom, was to be broken into ten parts, which',
        },
        prophecy: {
          verse: 'Daniel 2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 65.2',
          by: 'S. N. Haskell',
          text: 'Moab, Edom, Tyre and Sidon, Ammon, Egypt, Arabia, and even Media and Persia knew that the fall of Babylon was decreed.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 69.3',
          by: 'S. N. Haskell',
          text: 'To Cyrus, the leader of the Persian army which was now outside the city walls, God had said that he held his hand to make him strong.',
        },
        prophecy: {
          verse: 'Daniel 5:5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 70.4',
          by: 'S. N. Haskell',
          text: 'prepare against her the nations with the kings of the Medes, the captains thereof, and all the rulers thereof, and all the land of',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 74.3',
          by: 'S. N. Haskell',
          text: 'PERES; Thy kingdom is divided, and given to the Medes and Persians.',
        },
        prophecy: {
          verse: 'Daniel 5:28',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 77.1',
          by: 'S. N. Haskell',
          text: 'of the fifth chapter, the government is transferred to the Medes, of whom Darius, known in history as Darius the Mede, a man of',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 78.2',
          by: 'S. N. Haskell',
          text: 'Make bright the arrows; gather the shields: the Lord hath raised up the spirit of the kings of the Medes.',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 82.3',
          by: 'S. N. Haskell',
          text: 'While the Medes and Persians knew about God, they did not know him.',
        },
        prophecy: {
          verse: 'Daniel 6:5',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 84.2',
          by: 'S. N. Haskell',
          text: 'The king answered and said, The thing is true, according to the law of the Medes and Persians, which altereth not.',
        },
        prophecy: {
          verse: 'Daniel 6:11',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 85.3',
          by: 'S. N. Haskell',
          text: 'the king, Know, O king, that the law of the Medes and Persians is, That no decree nor statute which the king establisheth may',
        },
        prophecy: {
          verse: 'Daniel 6:14',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 87.3',
          by: 'S. N. Haskell',
          text: 'So this Daniel prospered in the reign of Darius, and in the reign of Cyrus the Persian.',
        },
        prophecy: {
          verse: 'Daniel 6:24',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 91.2',
          by: 'S. N. Haskell',
          text: 'The Medo-Persian kingdom was bloodthirsty and cruel in its nature, and is represented by a bear.',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 104.1',
          by: 'S. N. Haskell',
          text: 'empire began to weaken, and the strength of Cyrus, the Persian general, was recognized, Elam, under Abradates, the viceroy or prince, had revolted from',
        },
        prophecy: {
          verse: 'Daniel 8:1',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 105.1',
          by: 'S. N. Haskell',
          text: 'apply to the double nature of the kingdom of the Medes and Persians, but the uneven horns of the ram give a more specific',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 105.2',
          by: 'S. N. Haskell',
          text: 'As the ram pushed westward, northward, and southward, and no beast could stand before it, so the Medo-Persian empire extended its dominion in these directions.',
        },
        prophecy: {
          verse: 'Daniel 8:3',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.2',
          by: 'S. N. Haskell',
          text: 'The first successful battle fought by the Grecians against the Medes was on the banks of the Granicus, a stream of Asia Minor.',
        },
        prophecy: {
          verse: 'Daniel 8:7',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 114.3',
          by: 'S. N. Haskell',
          text: 'The ram which thou sawest having two horns are the kings of Media and Persia.',
        },
        prophecy: {
          verse: 'Daniel 8:13',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 116.2',
          by: 'S. N. Haskell',
          text: '117 between the ram and the goat; between the Medo-Persian empire and the Greeks.',
        },
        prophecy: {
          verse: 'Daniel 8:25',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 118.1',
          by: 'S. N. Haskell',
          text: 'That same night Belshazzar was slain, and the king of the Medes was proclaimed monarch of the world.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 126.2',
          by: 'S. N. Haskell',
          text: 'the commandment of Cyrus, and Darius, and Artaxerxes, king of Persia.”',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 154.2',
          by: 'S. N. Haskell',
          text: 'The Lord stirred up the spirit of Cyrus king of Persia, that he made a proclamation throughout all his kingdom, and put it also',
        },
        prophecy: {
          verse: 'Daniel 10',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 157.3',
          by: 'S. N. Haskell',
          text: 'From the first day of the fast his words had been heard, but their answer required the co-operation of Cyrus, the Persian king.',
        },
        prophecy: {
          verse: 'Daniel 10:9',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 158.2',
          by: 'S. N. Haskell',
          text: 'But the prince of the kingdom of Persia withstood me one and twenty days: but, lo, Michael, one of the chief princes, came to',
        },
        prophecy: {
          verse: 'Daniel 10:12',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 159.3',
          by: 'S. N. Haskell',
          text: 'This fact is noticeable in the history of the Persian kings, which is contained MarginO Lord, open thou my lips; and my mouth shall show forth thy praise.',
        },
        prophecy: {
          verse: 'Daniel 10:16',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 161.1',
          by: 'S. N. Haskell',
          text: 'The angel began with the history of the Persian kingdom, for at the time of the vision the Babylonian monarchy was entirely gone.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 179.1',
          by: 'S. N. Haskell',
          text: 'The first two verses of the eleventh chapter of Daniel outline the history of the second kingdom, Medo-Persia.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 179.3',
          by: 'S. N. Haskell',
          text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 201.2',
          by: 'S. N. Haskell',
          text: 'Medo-Persia was a type of Oriental despotism.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 216.2',
          by: 'S. N. Haskell',
          text: 'had sought to make men drunk with idolatry; working through Medo-Persia he had hoped to slay those who were faithful to their God; through',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 221.1',
          by: 'S. N. Haskell',
          text: 'Babylon, Persia, Greece, and Rome had attempted the overthrow of truth, but there had been a constantly increasing grandeur in place of defeat.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The fully developed papacy was not the work of one nor of two years any more than the universal power of Babylon, Medo-Persia, or Greece was an immediate acquisition.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 248.2',
          by: 'S. N. Haskell',
          text: 'The fate of Babylon, Medo-Persia, Greece, and Rome is recorded for the edification MarginAnd the sixth angel poured out his vial upon the great',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 250.2',
          by: 'S. N. Haskell',
          text: 'It was the third year of the sole reign of Cyrus, the Persian king.',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 31.2',
          by: 'S. N. Haskell',
          text: 'Every nationality,-Parthians, Medes, Elamites, and dwellers in Mesopotamia, representing the far North and East, met in trade, with citizens of Rome, Egypt, and Cyrene',
        },
        prophecy: {
          verse: 'Revelation 1:4',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 77.2',
          by: 'S. N. Haskell',
          text: 'He visited Egypt, Abyssinia, Palestine, Syria, Persia, Bokhara, and India,-everywhere proclaiming the soon coming of the Messiah.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 147.2',
          by: 'S. N. Haskell',
          text: 'The prince of the kingdom of Persia withstood me one and twenty days: but, lo, Michael, one of the chief princes, came to help',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 148.3',
          by: 'S. N. Haskell',
          text: 'Now will I return to fight with the prince of Persia: and when I am gone forth, lo, the prince of Grecia shall come.',
        },
        prophecy: {
          verse: 'Revelation 8:5',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 162.2',
          by: 'S. N. Haskell',
          text: 'In Arabia were gathered, at this time, Christians, Jews, Persian fire-worshipers, and representatives of all sects and beliefs.',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 164.1',
          by: 'S. N. Haskell',
          text: 'The rapid progress which attended the Saracen arms was due, in great measure, to the strife between the Romans and Chosroes, the head of the modern Persian Empire.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 165.2',
          by: 'S. N. Haskell',
          text: 'In the course of a few years, Persia, Syria, Egypt, Africa and Spain had been conquered by Saracen arms.',
        },
        prophecy: {
          verse: 'Revelation 9:2',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 225.1',
          by: 'S. N. Haskell',
          text: '226 of them in the order of their existence, were Babylon, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:1',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 227.1',
          by: 'S. N. Haskell',
          text: 'The Medo-Persian government likewise fell when the life-giving Spirit of God was withdrawn; and the Greek Empire followed.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 240.1',
          by: 'S. N. Haskell',
          text: '241 of Babylon, Persia and Greece, in the once free and liberty loving America, will be the complete healing of the deadly wound.',
        },
        prophecy: {
          verse: 'Revelation 13:12',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 244.3',
          by: 'S. N. Haskell',
          text: 'surrounded on all sides by the concentrated iniquity of Babylon, Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:18',
          symbol: 'The number of the beast',
          links: ['sea-beast', 'rome-666'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 295.1',
          by: 'S. N. Haskell',
          text: 'This was true in all the heathen kingdoms, Babylon, Persia, Greece, and Rome, until after the birth of Christ.',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 31.3',
          by: 'James White',
          text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 45.6',
          by: 'James White',
          text: 'The morning of the succeeding day determined the fate of Persia.',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 162.3',
          by: 'Josiah Litch',
          text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 177.2',
          by: 'Josiah Litch',
          text: 'The morning of the succeeding day determined the fate of Persia.’',
        },
        prophecy: {
          verse: 'Revelation 9:9',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 274.3',
          by: 'Alexander Keith',
          text: 'Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 306.4',
          by: 'Alexander Keith',
          text: 'on the defeat of the Gaznevides and the subjection of Persia, and how they afterwards came like a whirlwind on the Asiatic provinces of',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Persian or Achaemenid empire was founded by Cyrus when he joined the Medes and Persians under his rule about 550 BC. Its kings ruled from the Aegean and Egypt to the Indus, through satraps over provinces, with capitals at Susa, Persepolis, Ecbatana and Babylon, and a royal road and couriers linking them. The Greek wars of Darius and Xerxes failed, and the empire fell to Alexander of Macedon between 334 and 330 BC.',
    references: [
      {
        title: 'Achaemenid Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Achaemenid_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Persian empire, 550 BC–330 BC.',
      },
      {
        title: 'Achaemenian dynasty',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Achaemenian-dynasty',
        read: '2026-12-21',
        note: 'Backs the context of Persian empire, 550 BC–330 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'babylon-falls-539',
    name: 'Cyrus takes Babylon',
    kind: 'fall',
    when: {
      from: {
        year: 539,
        era: 'BC',
        date: '10-12',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.1',
          by: 'Uriah Smith',
          text: 'Cyrus besieged Babylon, which he took by stratagem in 538 B. C., and with the death of Belshazzar, whom the Persians killed, the kingdom of Babylon ceased to exist.”',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        dated: {
          words: '538 B. C.',
          year: {
            year: 538,
            era: 'BC',
          },
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.1',
          by: 'Uriah Smith',
          text: 'At the taking of Babylon, B. C. 538, Cyrus, as an act of courtesy, assigned the first place in the kingdom to his uncle, Darius.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 590.1',
          by: 'Uriah Smith',
          text: 'given before the first; but the second message announces the fall of Babylon, and a voice is heard from heaven after that, saying, “Come',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 663.2',
          by: 'Uriah Smith',
          text: 'In chapter 14 we had a message announcing the fall of Babylon.',
        },
        prophecy: {
          verse: 'Revelation 18:1',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 65.2',
          by: 'S. N. Haskell',
          text: 'and the everlasting gospel, the hour of God’s judgment, the fall of Babylon, and the destruction of those upon whom was found the mark',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 74.3',
          by: 'S. N. Haskell',
          text: 'in the midst of her; at the noise of the taking of Babylon the earth is moved, and the cry is heard among the',
        },
        prophecy: {
          verse: 'Daniel 5:28',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 77.1',
          by: 'S. N. Haskell',
          text: 'This had brought the Medes into contact with the Jews two centuries before the fall of Babylon.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 105.2',
          by: 'S. N. Haskell',
          text: 'At the fall of Babylon one hundred and twenty provinces recognized the authority of Cyrus and Darius.',
        },
        prophecy: {
          verse: 'Daniel 8:3',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 186.2',
          by: 'S. N. Haskell',
          text: 'Moreover, the prophecies of Daniel concerning the rise and fall of Babylon, the conquests of Medo-Persia, and its subsequent fall and the rise of a third empire were explained.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 308.3',
          by: 'S. N. Haskell',
          text: 'The first one was rejected; and the second angel proclaimed the fall of Babylon.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 53.1',
          by: 'James White',
          text: 'In the prophetic description of the fall of Babylon, they who rode on horses are described as holding the bow and the lance; but',
        },
        prophecy: {
          verse: 'Revelation 9:17',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
        cites: 'Keith',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 343.2',
          by: 'Alexander Keith',
          text: 'In the prophetic description of the fall of Babylon, they who rode on horses are described as holding the bow and the lance; but',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In October 539 BC the Persian army under Cyrus, having beaten the Babylonians at Opis, entered Babylon with little fighting. Herodotus and Xenophon tell that the Persians turned the Euphrates aside and came in along the riverbed during a festival; the Nabonidus Chronicle simply records the city taken without battle. King Nabonidus was captured, and his son Belshazzar, who had governed the city, disappears from the record. The fall ended the Neo-Babylonian empire; older chronologies like Prideaux's date it 538 BC.",
    references: [
      {
        title: 'Fall of Babylon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fall_of_Babylon',
        read: '2026-12-21',
        note: 'Backs the context of Cyrus takes Babylon, 539 BC.',
      },
      {
        title: 'Babylon ancient city Mesopotamia Asia',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/place/Babylon-ancient-city-Mesopotamia-Asia',
        read: '2026-12-21',
        note: 'Backs the context of Cyrus takes Babylon, 539 BC.',
      },
    ],
    differs: [
      {
        pioneer: 'Smith dates the fall of Babylon to Cyrus B. C. 538, after Prideaux.',
        reference: 'The Nabonidus Chronicle dates it October 539 BC.',
      },
    ],
    landmark: 'babylon-falls',
  },
  {
    id: 'darius-the-mede',
    name: 'Darius the Mede (Cyaxares II)',
    kind: 'reign',
    when: {
      from: {
        year: 539,
        era: 'BC',
      },
      to: {
        year: 538,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 50.2',
          by: 'Uriah Smith',
          text: 'And Darius the Median took the kingdom, being about threescore and two years old.”',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 99.1',
          by: 'Uriah Smith',
          text: 'And Darius the Median took the kingdom, being about threescore and two years old.',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 106.2',
          by: 'Uriah Smith',
          text: 'BABYLON was taken by the Persians, and Darius the Median placed upon the throne, B. C. 538.',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 222.1',
          by: 'Uriah Smith',
          text: 'Also I in the first year of Darius the Mede, even I, stood to confirm and to strengthen him.',
        },
        prophecy: {
          verse: 'Daniel 11:1',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 75.4',
          by: 'S. N. Haskell',
          text: 'And Darius the Median took the kingdom, being about threescore and two years old.',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 77.1',
          by: 'S. N. Haskell',
          text: 'to the Medes, of whom Darius, known in history as Darius the Mede, a man of sixty-two years, is king.',
        },
        prophecy: {
          verse: 'Daniel 6',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 91.2',
          by: 'S. N. Haskell',
          text: 'Darius the Mede took the Babylonian kingdom, and ruled for a short time.',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.2',
          by: 'S. N. Haskell',
          text: 'Also I in the first year of Darius the Mede, even I, stood to confirm and to strengthen him.',
        },
        prophecy: {
          verse: 'Daniel 8:7',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 118.3',
          by: 'S. N. Haskell',
          text: 'And Darius the Median took the kingdom, being about threescore and two years old.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 154.1',
          by: 'S. N. Haskell',
          text: 'The prophet had been held in high esteem by Darius the Mede, and on his death and the accession of Cyrus, Daniel had remained',
        },
        prophecy: {
          verse: 'Daniel 10',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 161.1',
          by: 'S. N. Haskell',
          text: 'It was the third year of the sole reign of Cyrus, and the fifth year since Darius the Mede had taken Babylon.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
    ],
    context:
      'Daniel names Darius the Mede as the one who received the kingdom when Babylon fell. No inscription of the time names him, and historians identify him variously: with Gubaru, the governor Cyrus set over Babylon; with Cyrus himself; or, following Xenophon, with Cyaxares II, the uncle of Cyrus, as nineteenth-century writers like Prideaux and Smith did. The question is still open.',
    references: [
      {
        title: 'Darius the Mede',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Darius_the_Mede',
        read: '2026-12-21',
        note: 'Backs the context of Darius the Mede (Cyaxares II), c. 539 BC–538 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'euphrates',
    name: 'Euphrates turned from its course',
    kind: 'other',
    when: {
      from: {
        year: 539,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 44.1',
          by: 'Uriah Smith',
          text: 'Rawlinson’s ‘Five Great Monarchies,’ and included the valley of the Euphrates, Susiana, Syria, and Palestine.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
        cites: 'Rawlinson’s',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 49.1',
          by: 'Uriah Smith',
          text: 'There was no entrance for him into that city except he could find it where the River Euphrates entered and emerged, passing under its walls.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 56.4',
          by: 'Uriah Smith',
          text: 'victorious in war, advanced with rapid steps to the 57 Euphrates, the Danube, the Rhine, and the ocean, and the images of gold, or',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 99.2',
          by: 'Uriah Smith',
          text: 'writing, the Persian soldiery, through the emptied channel of the Euphrates, had made their way into the heart of the city, and were speeding',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 215.1',
          by: 'Uriah Smith',
          text: 'By the River Hiddekel the Syriac understands the Euphrates; the Vulgate, Greek, and Arabic, the Tigris; hence Wintle concludes that the prophet had this',
        },
        prophecy: {
          verse: 'Daniel 10:4',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'And he prevailed against them, even to the conquering of Syria, Cilicia, the upper parts beyond the Euphrates, and almost all Asia.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 480.1',
          by: 'Uriah Smith',
          text: 'Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 646.3',
          by: 'Uriah Smith',
          text: 'sixth angel poured out his vial upon the great river Euphrates; and the water thereof was dried up, that the way of the kings',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 9.1',
          by: 'S. N. Haskell',
          text: 'laid out in a perfect square, watered by the magnificent Euphrates, and surrounded by a wall eighty-seven feet thick and three hundred and fifty',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 28.2',
          by: 'S. N. Haskell',
          text: 'The Euphrates flowed through it as did the river of God through Paradise.',
        },
        prophecy: {
          verse: 'Daniel 2:1',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 70.1',
          by: 'S. N. Haskell',
          text: 'While Belshazzar and his lords drank and feasted, the army of Cyrus was lowering the waters in the bed of the Euphrates, preparatory to entering the city.',
        },
        prophecy: {
          verse: 'Daniel 5',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 248.2',
          by: 'S. N. Haskell',
          text: 'sixth angel poured out his vial upon the great river Euphrates; and the water thereof was dried up, that the way of the kings',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 251.2',
          by: 'S. N. Haskell',
          text: 'sixth angel poured out his vial upon the great river Euphrates; and the water thereof was dried up, that the way of the kings',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 78.3',
          by: 'S. N. Haskell',
          text: 'Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 172.2',
          by: 'S. N. Haskell',
          text: 'the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:12',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 177.1',
          by: 'S. N. Haskell',
          text: 'Loose the four angels which are bound in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 282.1',
          by: 'S. N. Haskell',
          text: 'stone to it, and cast it into the midst of Euphrates: Jeremiah 51:63.',
        },
        prophecy: {
          verse: 'Revelation 16',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 284.1',
          by: 'S. N. Haskell',
          text: 'The Turkish power designated as the River Euphrates, which has separated between the East and the West, gives way; and like the rushing together',
        },
        prophecy: {
          verse: 'Revelation 16:15',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 300.2',
          by: 'S. N. Haskell',
          text: 'Noah was still living when his descendants gathered in the valley of the Euphrates and founded a city.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 50.3',
          by: 'James White',
          text: 'Verse 14: “Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:14',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 50.5',
          by: 'James White',
          text: '“The four angels,” are the four principal sultanies of which the Ottoman empire is composed, located in the country of the Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 181.4',
          by: 'Josiah Litch',
          text: 'Verse 14: “Saying to the sixth angel which had the trumpet, Loose the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:14',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'prex2',
          ref: 'PREX2 182.1',
          by: 'Josiah Litch',
          text: '“The four angels,” are the four principal sultanies of which the Ottoman empire is composed, located in the country of the Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:15',
          symbol: 'An hour, a day, a month and a year',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 115.4',
          by: 'William Miller',
          text: 'in Bithynia, on or near the head waters of the Euphrates, as a scourge against this Papal abomination, now became a check to the',
        },
        prophecy: {
          verse: 'Revelation 9:1',
          symbol: 'The fifth trumpet, the first woe',
          links: ['trumpet-5', 'woe-1', 'fifth-trumpet'],
        },
      },
      {
        quote: {
          work: 'mwv2',
          ref: 'MWV2 120.2',
          by: 'William Miller',
          text: 'the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 155.1',
          by: 'Josiah Litch',
          text: 'the four angels which are bound in the great river Euphrates.”',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 157.1',
          by: 'Josiah Litch',
          text: 'The sixth woe yet continues, and will till the great river Euphrates is dried up, and the seventh trumpet sounds.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 115.2',
          by: 'Josiah Litch',
          text: 'four angels which are bound 116 in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'signs-1840',
          ref: 'HST August 1,  1840, page 70.7',
          by: 'Josiah Litch',
          text: 'the four angels which are bound in the great River Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 274.4',
          by: 'Alexander Keith',
          text: 'reduced, and destroyed by the Persian monarch: he passed the Euphrates, occupied the Syrian cities, Hierapolis, Chalcis, and Berrhœa or Aleppo, and soon encompassed',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 302.5',
          by: 'Alexander Keith',
          text: 'the four angels which are bound in the great river Euphrates.',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Euphrates, the longest river of western Asia, ran through the middle of Babylon, under its walls. Herodotus and Xenophon say that Cyrus, to take the city, dug channels to draw off the river into a basin or trench, so that his soldiers waded in along the bed while the Babylonians feasted. Babylonian documents record no siege, and some historians doubt the story, but it was the accepted account in the nineteenth century.',
    references: [
      {
        title: 'Euphrates',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Euphrates',
        read: '2026-12-21',
        note: 'Backs the context of Euphrates turned from its course, 539 BC.',
      },
      {
        title: 'Fall of Babylon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fall_of_Babylon',
        read: '2026-12-21',
        note: 'Backs the context of Euphrates turned from its course, 539 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'cambyses',
    name: 'Cambyses II',
    kind: 'reign',
    when: {
      from: {
        year: 530,
        era: 'BC',
      },
      to: {
        year: 522,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.1',
          by: 'Uriah Smith',
          text: 'But, two years afterward, B. C. 536, Darius died; and in the same year also died Cambyses, king of Persia, Cyrus’s father.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 107.1',
          by: 'Uriah Smith',
          text: 'By the victories of Cambyses and Darius Hystaspes, it was afterward enlarged to a hundred and twenty-seven provinces.',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 213.2',
          by: 'Uriah Smith',
          text: 'About this time, Cambyses, king of Persia, the father of Cyrus, having also died, Cyrus became sole monarch of the second universal empire of prophecy, B. C. 536.',
        },
        prophecy: {
          verse: 'Daniel 10:1',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 222.3',
          by: 'Uriah Smith',
          text: 'These were, (1) Cambyses, son of Cyrus; (2) Smerdis, an impostor; (3) Darius Hystaspes.',
        },
        prophecy: {
          verse: 'Daniel 11:1',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 226.5',
          by: 'Uriah Smith',
          text: 'Among these were the images which Cambyses had formerly taken from Egypt and carried into Persia.',
        },
        prophecy: {
          verse: 'Daniel 11:7',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 164.2',
          by: 'S. N. Haskell',
          text: 'Cambyses, his son, reigned nearly eight years, but most of his time was spent in useless and expensive warfare in Egypt and Ethiopia.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 195.1',
          by: 'S. N. Haskell',
          text: 'He not only invaded Syria, but went to Babylon, where he found some of the Egyptian gods and molten images which Cambyses had captured during his war in Egypt.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "Cambyses II, son of Cyrus, was the second king of the Persian empire. He conquered Egypt in 525 BC after the battle of Pelusium, and Herodotus paints him as cruel and impious there. While he was away, a man claiming to be his brother Bardiya (Smerdis) seized the throne, and Cambyses died on his way home in 522 BC. Some writers, following Xenophon, call Cyrus's father Cambyses too (Cambyses I).",
    references: [
      {
        title: 'Cambyses II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cambyses_II',
        read: '2026-12-21',
        note: 'Backs the context of Cambyses II, 530 BC–522 BC.',
      },
      {
        title: 'Cambyses II',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Cambyses-II',
        read: '2026-12-21',
        note: 'Backs the context of Cambyses II, 530 BC–522 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'darius-i',
    name: 'Darius I Hystaspes',
    kind: 'reign',
    when: {
      from: {
        year: 522,
        era: 'BC',
      },
      to: {
        year: 486,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'particularly provoked by this act, in the fifth year of Darius Hystaspes, B. C. 517, they rose in rebellion, which brought upon themselves again',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 517',
          year: {
            year: 517,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 107.1',
          by: 'Uriah Smith',
          text: 'By the victories of Cambyses and Darius Hystaspes, it was afterward enlarged to a hundred and twenty-seven provinces.',
        },
        prophecy: {
          verse: 'Daniel 6:1',
          symbol: "Daniel in the lions' den under Darius",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 197.2',
          by: 'Uriah Smith',
          text: 'house of God, B. C. 536 (Ezra 1:1-4); (2) The decree of Darius for the prosecution of that work, which had been hindered, B.',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 222.3',
          by: 'Uriah Smith',
          text: 'These were, (1) Cambyses, son of Cyrus; (2) Smerdis, an impostor; (3) Darius Hystaspes.',
        },
        prophecy: {
          verse: 'Daniel 11:1',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 166.2',
          by: 'S. N. Haskell',
          text: 'This is the man in history known as Darius Hystaspes, and is Darius the Persian spoken of in Ezra 4:24.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
    ],
    context:
      "Darius I, son of Hystaspes, seized the Persian throne in 522 BC and spent his first years putting down revolts across the empire, Babylon's among them, as his Behistun inscription records. He organized the empire into satrapies, built Persepolis and a canal from the Nile to the Red Sea, and allowed the rebuilding of the Jerusalem temple, finished in his sixth year. His army was beaten by the Athenians at Marathon in 490 BC, and he died preparing a new invasion of Greece.",
    references: [
      {
        title: 'Darius the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Darius_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Darius I Hystaspes, 522 BC–486 BC.',
      },
      {
        title: 'Darius I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Darius-I',
        read: '2026-12-21',
        note: 'Backs the context of Darius I Hystaspes, 522 BC–486 BC.',
      },
    ],
    differs: [],
    landmark: 'decree-of-darius',
  },
  {
    id: 'smerdis',
    name: 'Smerdis the Magian',
    kind: 'reign',
    when: {
      from: {
        year: 522,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.2',
          by: 'Uriah Smith',
          text: 'in order till the year B. C. 336, as follows: Smerdis the Magian, called Artaxerxes in Ezra 4:7, seven months, in the year B.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 222.3',
          by: 'Uriah Smith',
          text: 'These were, (1) Cambyses, son of Cyrus; (2) Smerdis, an impostor; (3) Darius Hystaspes.',
        },
        prophecy: {
          verse: 'Daniel 11:1',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 165.1',
          by: 'S. N. Haskell',
          text: 'Cambyses was slain while in Egypt; and before the report was circulated throughout the Medo-Persian empire, an impostor took the throne which belonged to Smerdis, the son of Cambyses.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
    ],
    context:
      "In 522 BC a man claiming to be Bardiya (Smerdis), the brother of Cambyses, ruled Persia for about seven months. Darius I's Behistun inscription says he was really Gaumata, a Magian priest, impersonating the real Bardiya whom Cambyses had secretly killed. Darius and six nobles killed him and Darius took the throne; some historians think the man was the true Bardiya and Darius the usurper. Many readers identify him with the Artaxerxes of Ezra 4:7.",
    references: [
      {
        title: 'Bardiya',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Bardiya',
        read: '2026-12-21',
        note: 'Backs the context of Smerdis the Magian, 522 BC.',
      },
      {
        title: 'Darius the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Darius_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Smerdis the Magian, 522 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'zopyrus',
    name: 'Zopyrus at Babylon',
    kind: 'other',
    when: {
      from: {
        year: 521,
        era: 'BC',
      },
      to: {
        year: 520,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'Zopyrus, one of the chief commanders of Darius, having cut off his own nose and ears, and mangled his body all over with stripes',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
    ],
    context:
      "Herodotus tells that when Babylon revolted against Darius I, a Persian noble named Zopyrus cut off his own nose and ears, went over to the Babylonians as a deserter abused by Darius, won their trust, and opened the gates to the Persians. Darius then had part of the walls pulled down. The Behistun inscription records two Babylonian revolts early in Darius's reign, in 522 and 521 BC.",
    references: [
      {
        title: 'Zopyrus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Zopyrus',
        read: '2026-12-21',
        note: 'Backs the context of Zopyrus at Babylon, 521 BC–520 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'persepolis',
    name: 'Persepolis',
    kind: 'place',
    when: {
      from: {
        year: 518,
        era: 'BC',
      },
      to: {
        year: 330,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 55.2',
          by: 'Uriah Smith',
          text: 'torch in hand, and fired the city and palace of Persepolis, one of the then finest palaces in the world.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 149.2',
          by: 'Uriah Smith',
          text: 'and scattered, its cities plundered, and the royal city of Persepolis, the capital of the Persian empire, and even in its ruins one of',
        },
        prophecy: {
          verse: 'Daniel 8:6',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
    ],
    context:
      "Persepolis was the ceremonial capital of the Persian kings, begun by Darius I about 518 BC in the highlands of Fars, with great audience halls and reliefs of tribute-bearers from every nation. Alexander took it in 330 BC and burned the palace, whether in revenge for Xerxes' burning of Athens or in a drunken revel, as the ancient writers differ. Its ruins still stand in southwest Iran.",
    references: [
      {
        title: 'Persepolis',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Persepolis',
        read: '2026-12-21',
        note: 'Backs the context of Persepolis, 518 BC–330 BC.',
      },
      {
        title: 'Persepolis',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Persepolis',
        read: '2026-12-21',
        note: 'Backs the context of Persepolis, 518 BC–330 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'pontifex-maximus',
    name: 'Pontifex Maximus',
    kind: 'other',
    when: {
      from: {
        year: 509,
        era: 'BC',
      },
      to: {
        year: 1450,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 208.3',
          by: 'S. N. Haskell',
          text: 'The highest religious officer during the life of paganism was the Pontifex Maximus, the pope of paganism, and he was a civil officer.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "The pontifex maximus was the head of the college of priests that oversaw Rome's state religion, an office held by leading senators such as Julius Caesar, and from Augustus onward always by the emperor. The emperor Gratian refused the title about 382. In later centuries the popes were called supreme pontiff, and by the fifteenth century they used the Latin title pontifex maximus itself on coins and inscriptions. Protestant writers saw in this a continuity between pagan Rome's religion and the papacy.",
    references: [
      {
        title: 'Pontifex maximus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pontifex_maximus',
        read: '2026-12-21',
        note: 'Backs the context of Pontifex Maximus, 509 BC–1450 AD.',
      },
      {
        title: 'pontifex maximus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/pontifex-maximus',
        read: '2026-12-21',
        note: 'Backs the context of Pontifex Maximus, 509 BC–1450 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'xerxes',
    name: 'Xerxes I',
    kind: 'reign',
    when: {
      from: {
        year: 486,
        era: 'BC',
      },
      to: {
        year: 465,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'Xerxes, on his return from Greece, plundered the temple of Belus of its immense wealth, and then laid the lofty structure in ruins.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 222.4',
          by: 'Uriah Smith',
          text: 'The fourth king from Cyrus was Xerxes, more famous for his riches than his generalship, and conspicuous in history for the magnificent 223 campaign',
        },
        prophecy: {
          verse: 'Daniel 11:1',
          symbol: 'The kings of Persia',
          links: [],
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 223.2',
          by: 'Uriah Smith',
          text: 'Xerxes was the last Persian king who invaded Grecia; and the prophecy therefore passes over the nine successors of Xerxes in the Persian empire, and next introduces Alexander the Great.',
        },
        prophecy: {
          verse: 'Daniel 11:3',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 105.2',
          by: 'S. N. Haskell',
          text: '106 made prominent in the eleventh chapter of Daniel, where Xerxes, the fourth from Cyrus, stirs up all the Eastern nations to war with',
        },
        prophecy: {
          verse: 'Daniel 8:3',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 106.1',
          by: 'S. N. Haskell',
          text: 'This was done when Xerxes crossed the Hellespont with a large army in 480 B. C. His army is said by Herodotus to have',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
        cites: 'Herodotus',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 170.3',
          by: 'S. N. Haskell',
          text: 'This king was Xerxes, who came to the throne on the death of Darius, in the year 486 B. C. Our interest lies in',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 225.1',
          by: 'S. N. Haskell',
          text: 'in the book of Esther, where the law passed by Xerxes, the greatest of Persian monarchs, would have blotted the people of God from',
        },
        prophecy: {
          verse: 'Revelation 13:1',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 242.1',
          by: 'S. N. Haskell',
          text: 'The decree of Xerxes, which demanded the slaying of all the Jews, on one day, throughout all the realm, in the days of Queen',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 238.3',
          by: 'Alexander Keith',
          text: 'the mouth of the Tiber, indeed surpassed the fleets of Xerxes and Alexander, if all the vessels, including the royal galley and the smallest',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
    ],
    context:
      'Xerxes I, son of Darius, put down revolts in Egypt and Babylon and in 480 BC led a vast army and fleet against Greece. He won at Thermopylae and burned Athens, but his fleet was beaten at Salamis that year and his army at Plataea in 479. He spent his later years building at Persepolis and was murdered in 465 BC. He is generally identified with the Ahasuerus of the book of Esther.',
    references: [
      {
        title: 'Xerxes I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Xerxes_I',
        read: '2026-12-21',
        note: 'Backs the context of Xerxes I, 486 BC–465 BC.',
      },
      {
        title: 'Xerxes I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Xerxes-I',
        read: '2026-12-21',
        note: 'Backs the context of Xerxes I, 486 BC–465 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'xerxes-invades-greece',
    name: 'Xerxes invades Greece',
    kind: 'invasion',
    when: {
      from: {
        year: 480,
        era: 'BC',
      },
      to: {
        year: 479,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 106.1',
          by: 'S. N. Haskell',
          text: 'This was done when Xerxes crossed the Hellespont with a large army in 480 B. C. His army is said by Herodotus to have',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
        dated: {
          words: '480 B. C.',
          year: {
            year: 480,
            era: 'BC',
          },
        },
        cites: 'Herodotus',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 176.1',
          by: 'S. N. Haskell',
          text: 'Not content with the extent of territory under his control, he mustered an immense army-over five million, historians state-and crossed the Hellespont to subdue Grecia.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
    ],
    context:
      "In 480 BC Xerxes crossed the Hellespont on bridges of boats with the largest army the ancient world had seen; Herodotus numbered it in millions, modern estimates in the low hundreds of thousands. At the pass of Thermopylae the Spartan king Leonidas and his small force held it for three days before they were outflanked and killed, and the Persians burned Athens. The Greek fleet under Themistocles then destroyed much of the Persian navy in the straits of Salamis, and Xerxes went back to Asia. In 479 BC the Greeks defeated the army he left behind at Plataea, ending Persia's attempts to conquer Greece.",
    references: [
      {
        title: 'Second Persian invasion of Greece',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Second_Persian_invasion_of_Greece',
        read: '2026-12-21',
        note: 'Backs the context of Xerxes invades Greece, 480 BC–479 BC.',
      },
      {
        title: 'Battle of Thermopylae',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Thermopylae',
        read: '2026-12-21',
        note: 'Backs the context of Xerxes invades Greece, 480 BC–479 BC.',
      },
      {
        title: 'Battle of Salamis',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Salamis',
        read: '2026-12-21',
        note: 'Backs the context of Xerxes invades Greece, 480 BC–479 BC.',
      },
      {
        title: 'Greco Persian Wars',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Greco-Persian-Wars',
        read: '2026-12-21',
        note: 'Backs the context of Xerxes invades Greece, 480 BC–479 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'artaxerxes-i',
    name: 'Artaxerxes I Longimanus',
    kind: 'reign',
    when: {
      from: {
        year: 465,
        era: 'BC',
      },
      to: {
        year: 424,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.2',
          by: 'Uriah Smith',
          text: '521 to 486; Xerxes, from B. C. 485 to 465; Artaxerxes Longimanus, from B. C. 464 to 424; Darius Nothus, from B. C. 423',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 464',
          year: {
            year: 464,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 198.2',
          by: 'Uriah Smith',
          text: 'a decree was granted to Ezra by the Persian emperor Artaxerxes Longimanus to go up to Jerusalem with as many of his people as',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 170.3',
          by: 'S. N. Haskell',
          text: 'who is called Ahasuerus in the book of Esther was Artaxerxes Longimanus, whose seventh year was 457 B. C. The favor shown by Ahasuerus',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
    ],
    context:
      "Artaxerxes I, called Longimanus (long-handed), was the son of Xerxes and came to the throne after his father's murder. He put down a revolt in Egypt supported by Athens, and the Peace of Callias around 449 BC ended the wars with the Greeks. Ezra went to Jerusalem with a royal letter in his seventh year, 458/457 BC, and Nehemiah in his twentieth to rebuild its walls.",
    references: [
      {
        title: 'Artaxerxes I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Artaxerxes_I',
        read: '2026-12-21',
        note: 'Backs the context of Artaxerxes I Longimanus, 465 BC–424 BC.',
      },
      {
        title: 'Artaxerxes I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Artaxerxes-I',
        read: '2026-12-21',
        note: 'Backs the context of Artaxerxes I Longimanus, 465 BC–424 BC.',
      },
    ],
    differs: [],
    landmark: 'decree-of-artaxerxes',
  },
  {
    id: 'decree-artaxerxes-457',
    name: "Artaxerxes' commission to Ezra",
    kind: 'decree',
    when: {
      from: {
        year: 458,
        era: 'BC',
      },
      to: {
        year: 457,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.1',
          by: 'Uriah Smith',
          text: 'completed in the seventh year of the reign of Artaxerxes, B. C. 457, and marked, as will hereafter be shown, the commencement of the',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 196.1',
          by: 'Uriah Smith',
          text: 'therefore and understand, that from the going forth of the commandment to restore and to build Jerusalem unto the Messiah the Prince shall be',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 218.2',
          by: 'Uriah Smith',
          text: 'the first of the series which finally constituted that notable commandment to restore and build Jerusalem, at the going forth of which the great',
        },
        prophecy: {
          verse: 'Daniel 10:13',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 243.2',
          by: 'Uriah Smith',
          text: 'it being the exact point where the 483 years from B. C. 457, which were to extend to the Messiah the Prince, terminated; and',
        },
        prophecy: {
          verse: 'Daniel 11:22',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 100.1',
          by: 'S. N. Haskell',
          text: 'hundred days or literal years which began in the year 457 B. C., with the decree to build and restore Jerusalem, and expired in',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 123.1',
          by: 'S. N. Haskell',
          text: 'should begin to reckon from the going forth of the commandment to restore and build Jerusalem.',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 126.1',
          by: 'S. N. Haskell',
          text: 'In the seventh year of the reign of that king, 457 B. C., was issued the third decree concerning the rebuilding of Jerusalem.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 170.3',
          by: 'S. N. Haskell',
          text: 'book of Esther was Artaxerxes Longimanus, whose seventh year was 457 B. C. The favor shown by Ahasuerus to the Jews would accord well',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.1',
          by: 'S. N. Haskell',
          text: 'As the year 457 B. C. was an important date in Jewish history, so 538 A. D. is a milepost in the history of the Christian church.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 13.1',
          by: 'S. N. Haskell',
          text: 'Sixty-nine weeks or 483 years from the commandment to restore Jerusalem unto Messiah.',
        },
        prophecy: {
          verse: 'Revelation 1:19',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 82.2',
          by: 'S. N. Haskell',
          text: 'On further investigation, it was found that the decree of Artaxerxes, from which the prophetic period is reckoned, went into effect in the autumn',
        },
        prophecy: {
          verse: 'Revelation 3:7',
          symbol: 'The church of Philadelphia',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 188.1',
          by: 'S. N. Haskell',
          text: 'first be understood; but soon it was seen that the decree of Artaxerxes, in 457 b. c., from which the two thousand three hundred',
        },
        prophecy: {
          verse: 'Revelation 10',
          symbol: 'The angel with the little book',
          links: [],
        },
        dated: {
          words: '457 b. c.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 189.1',
          by: 'S. N. Haskell',
          text: 'The decree of Artaxerxes.',
        },
        prophecy: {
          verse: 'Revelation 10:10',
          symbol: 'The angel with the little book',
          links: [],
        },
      },
    ],
    context:
      "In the seventh year of Artaxerxes I, 458 or 457 BC by modern reckoning, the scribe Ezra went from Babylon to Jerusalem with a royal letter, given in Ezra 7, authorizing him to lead back exiles, carry gifts to the temple and set up magistrates under the law of God. Persian kings commonly supported local temples and laws to keep their provinces loyal. Nehemiah followed in Artaxerxes' twentieth year to rebuild the walls.",
    references: [
      {
        title: 'Ezra',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ezra',
        read: '2026-12-21',
        note: "Backs the context of Artaxerxes' commission to Ezra, 458 BC–457 BC.",
      },
      {
        title: 'Artaxerxes I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Artaxerxes_I',
        read: '2026-12-21',
        note: "Backs the context of Artaxerxes' commission to Ezra, 458 BC–457 BC.",
      },
    ],
    differs: [],
    landmark: 'decree-457',
  },
  {
    id: 'greek-philosophy',
    name: 'Greek philosophy: Plato and Aristotle',
    kind: 'other',
    when: {
      from: {
        year: 427,
        era: 'BC',
      },
      to: {
        year: 322,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 405.3',
          by: 'Uriah Smith',
          text: '“Those vain fictions, which an attachment to the Platonic philosophy and to popular opinions had engaged the greatest part of the Christian doctors to',
        },
        prophecy: {
          verse: 'Revelation 6:5',
          symbol: 'The third seal: the black horse',
          links: ['seven-seals'],
        },
        cites: 'Mosheim',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 183.2',
          by: 'S. N. Haskell',
          text: 'Plato, the greatest of Greek philosophers, lived four hundred years before Christ, and his teachings have led the thoughts of writers in every age since then.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 187.2',
          by: 'S. N. Haskell',
          text: 'The spirit which wishes to exalt self is imitating the philosophy of the Greeks, and its result is death; for Greek philosophy is but',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 229.2',
          by: 'S. N. Haskell',
          text: 'Origen and Clement, recognized Fathers of the church, adopted the philosophy of the Greeks, and applied to the study of the Bible the same',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 40.1',
          by: 'S. N. Haskell',
          text: 'Jesus Christ was offered in place of the philosophy of Plato, whom the Greeks deified.',
        },
        prophecy: {
          verse: 'Revelation 2:1',
          symbol: 'The church of Ephesus',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 46.1',
          by: 'S. N. Haskell',
          text: 'These converted Greek philosophers stood side by side with the simple Gospel teachers, and in trying to refute paganism by argument, Christianity was in danger of weakening.',
        },
        prophecy: {
          verse: 'Revelation 2',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 50.1',
          by: 'S. N. Haskell',
          text: 'were no longer true prophets, false teachings spread rapidly; the philosophy of the Greeks led to a false interpretation of the Scriptures, and the',
        },
        prophecy: {
          verse: 'Revelation 2:8',
          symbol: 'The church of Smyrna',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 227.1',
          by: 'S. N. Haskell',
          text: 'The teachers of Greek philosophy followed in the wake of the Alexandrian conquests.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 292.2',
          by: 'S. N. Haskell',
          text: 'The church tolerated those who held false doctrines, and certain sects of philosophers who applied the reason of the Greeks to the study of God’s Word.',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
    ],
    context:
      'Plato, an Athenian disciple of Socrates, founded the Academy at Athens about 387 BC and wrote dialogues teaching that the true realities are eternal forms beyond the senses and that the soul is immortal. His pupil Aristotle, who tutored the young Alexander of Macedon from 343 BC, founded the Lyceum and wrote on logic, nature, ethics and politics. Their thought, with the poems of Homer that Greeks studied as the foundation of their education, shaped the learning of the whole Hellenistic and Roman world. Christian teachers at Alexandria and later the medieval schoolmen built much of their theology on Plato and Aristotle.',
    references: [
      {
        title: 'Plato',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Plato',
        read: '2026-12-21',
        note: 'Backs the context of Greek philosophy: Plato and Aristotle, 427 BC–322 BC.',
      },
      {
        title: 'Aristotle',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Aristotle',
        read: '2026-12-21',
        note: 'Backs the context of Greek philosophy: Plato and Aristotle, 427 BC–322 BC.',
      },
      {
        title: 'Ancient Greek philosophy',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ancient_Greek_philosophy',
        read: '2026-12-21',
        note: 'Backs the context of Greek philosophy: Plato and Aristotle, 427 BC–322 BC.',
      },
      {
        title: 'Plato',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Plato',
        read: '2026-12-21',
        note: 'Backs the context of Greek philosophy: Plato and Aristotle, 427 BC–322 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'darius-ii',
    name: 'Darius II Nothus',
    kind: 'reign',
    when: {
      from: {
        year: 423,
        era: 'BC',
      },
      to: {
        year: 404,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.2',
          by: 'Uriah Smith',
          text: 'to 465; Artaxerxes Longimanus, from B. C. 464 to 424; Darius Nothus, from B. C. 423 to 405; Artaxerxes Memnon, from B. C. 404',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 423',
          year: {
            year: 423,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 201.1',
          by: 'Uriah Smith',
          text: 'On this point, Prideaux (Connexion, Vol. I, p. 322) says: “In the fifteenth year of Darius Nothus ended the first seven weeks of Daniel’s prophecy.',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
        cites: 'Prideaux',
      },
    ],
    context:
      "Darius II, called Nothus (the bastard) as the son of Artaxerxes I by a Babylonian concubine, took the throne in 423 BC after a struggle among the king's sons. In his reign Persia used its gold to back Sparta against Athens in the last years of the Peloponnesian War. Revolts in Egypt began to tear it away from the empire near the end of his reign.",
    references: [
      {
        title: 'Darius II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Darius_II',
        read: '2026-12-21',
        note: 'Backs the context of Darius II Nothus, 423 BC–404 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'artaxerxes-ii',
    name: 'Artaxerxes II Mnemon',
    kind: 'reign',
    when: {
      from: {
        year: 404,
        era: 'BC',
      },
      to: {
        year: 358,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.2',
          by: 'Uriah Smith',
          text: 'to 424; Darius Nothus, from B. C. 423 to 405; Artaxerxes Memnon, from B. C. 404 to 359; Ochus, from B. C. 358 to',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 404',
          year: {
            year: 404,
            era: 'BC',
          },
        },
      },
    ],
    context:
      "Artaxerxes II, called Mnemon (the mindful), had the longest reign of the Persian kings. His brother Cyrus the Younger rebelled with Greek mercenaries and was killed at Cunaxa in 401 BC, after which the Ten Thousand marched home, as Xenophon tells. Egypt broke free during his reign, but through the King's Peace of 387 BC he regained the Greek cities of Asia.",
    references: [
      {
        title: 'Artaxerxes II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Artaxerxes_II',
        read: '2026-12-21',
        note: 'Backs the context of Artaxerxes II Mnemon, 404 BC–358 BC.',
      },
      {
        title: 'Artaxerxes II',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Artaxerxes-II',
        read: '2026-12-21',
        note: 'Backs the context of Artaxerxes II Mnemon, 404 BC–358 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'aetolians',
    name: 'Aetolian League',
    kind: 'power',
    when: {
      from: {
        year: 370,
        era: 'BC',
      },
      to: {
        year: 189,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 233.2',
          by: 'Uriah Smith',
          text: 'To this end he despatched Scopas, a famous general of AEtolia, then in the service of the Egyptians, into his native country to raise reinforcements for the army.',
        },
        prophecy: {
          verse: 'Daniel 11:15',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
    ],
    context:
      'The Aetolian League was a federation of the cities of Aetolia in western Greece, at its strongest in the third century BC. It helped Rome against Philip V, then, dissatisfied, invited Antiochus III into Greece in 192 BC. After Antiochus was driven out, Rome forced it into a subject alliance in 189 BC.',
    references: [
      {
        title: 'Aetolian League',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Aetolian_League',
        read: '2026-12-21',
        note: 'Backs the context of Aetolian League, 370 BC–189 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'artaxerxes-iii',
    name: 'Artaxerxes III Ochus',
    kind: 'reign',
    when: {
      from: {
        year: 358,
        era: 'BC',
      },
      to: {
        year: 338,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.2',
          by: 'Uriah Smith',
          text: 'to 405; Artaxerxes Memnon, from B. C. 404 to 359; Ochus, from B. C. 358 to 338; Arses, from B. C. 337 to 336.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 358',
          year: {
            year: 358,
            era: 'BC',
          },
        },
      },
    ],
    context:
      'Artaxerxes III, called Ochus before his reign, secured his throne by killing many of his relatives and restored the strength of the Persian empire. He reconquered Egypt in 343 BC and put down revolts in Phoenicia and Asia Minor. He was poisoned in 338 BC by his minister, the eunuch Bagoas, the year Philip of Macedon defeated the Greeks at Chaeronea.',
    references: [
      {
        title: 'Artaxerxes III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Artaxerxes_III',
        read: '2026-12-21',
        note: 'Backs the context of Artaxerxes III Ochus, 358 BC–338 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'arses',
    name: 'Arses (Artaxerxes IV)',
    kind: 'reign',
    when: {
      from: {
        year: 338,
        era: 'BC',
      },
      to: {
        year: 336,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.2',
          by: 'Uriah Smith',
          text: '404 to 359; Ochus, from B. C. 358 to 338; Arses, from B. C. 337 to 336.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 337',
          year: {
            year: 337,
            era: 'BC',
          },
        },
      },
    ],
    context:
      "Arses, crowned as Artaxerxes IV, was the youngest son of Artaxerxes III and was raised to the throne by the eunuch Bagoas after his father's murder. When he tried to free himself from Bagoas, he too was poisoned, in 336 BC. Bagoas then placed a distant royal relative on the throne, Darius III.",
    references: [
      {
        title: 'Artaxerxes IV',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Artaxerxes_IV',
        read: '2026-12-21',
        note: 'Backs the context of Arses (Artaxerxes IV), 338 BC–336 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'alexander-the-great',
    name: 'Alexander the Great',
    kind: 'reign',
    when: {
      from: {
        year: 336,
        era: 'BC',
      },
      to: {
        year: 323,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'Alexander the Great endeavored to rebuild it; but after employing ten thousand men two months to clear away the rubbish, he died from excessive',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 58.2',
          by: 'Uriah Smith',
          text: 'That the third kingdom was Grecia during the lifetime of Alexander only; (2) That the fourth kingdom was Alexander’s successors; (3) That the latest',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 116.2',
          by: 'Uriah Smith',
          text: 'The conquests of Grecia under 117 Alexander have no parallel in historic annals for suddenness and rapidity.',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 147.3',
          by: 'Uriah Smith',
          text: 'It is also very remarkable that Alexander’s son by Roxana was named Alexander AEgus, or the son of the goat; and some of Alexander’s',
        },
        prophecy: {
          verse: 'Daniel 8:5',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 148.5',
          by: 'Uriah Smith',
          text: 'Verses 6 and 7 give a concise account of the overthrow of the Persian empire by Alexander.',
        },
        prophecy: {
          verse: 'Daniel 8:6',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 150.1',
          by: 'Uriah Smith',
          text: 'Alexander fell in the prime of life.',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 151.4',
          by: 'Uriah Smith',
          text: 'that Seleucus made himself king over the Syrian portion of Alexander’s empire, thus constituting the Syrian horn of the goat, until that country was',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 180.3',
          by: 'Uriah Smith',
          text: 'Grecia attained its greatest glory as a unit under the leadership of Alexander the Great, a general as famous as the world has ever seen.',
        },
        prophecy: {
          verse: 'Daniel 8:20',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 223.2',
          by: 'Uriah Smith',
          text: 'The facts stated in these verses plainly point to Alexander, and the division of his empire.',
        },
        prophecy: {
          verse: 'Daniel 11:3',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 224.2',
          by: 'Uriah Smith',
          text: 'When Alexander’s empire was divided, the different portions lay toward the four winds of heaven, west, north, east, and south; these divisions of course',
        },
        prophecy: {
          verse: 'Daniel 11:5',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 229.3',
          by: 'Uriah Smith',
          text: 'In Alexandria, where Jews had resided since the days of Alexander, and enjoyed the privileges of the most favored citizens, forty thousand, according to',
        },
        prophecy: {
          verse: 'Daniel 11:12',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 235.3',
          by: 'Uriah Smith',
          text: 'was now all that remained of the “whole kingdom” of Alexander, not brought into subjection to the Roman power, which power now set its',
        },
        prophecy: {
          verse: 'Daniel 11:17',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 273.3',
          by: 'Uriah Smith',
          text: 'powers other than those which shortly after the death of Alexander, constituted respectively the southern and northern divisions of his empire.',
        },
        prophecy: {
          verse: 'Daniel 11:40',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 286.2',
          by: 'Uriah Smith',
          text: 'All the cajolery and flattery that Alexander practiced upon me was to gain my consent to effect that object.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 75.4',
          by: 'S. N. Haskell',
          text: 'and showed to him, as the high priest did to Alexander on a certain occasion, the prophecy that pertained to himself, and also revealed',
        },
        prophecy: {
          verse: 'Daniel 5:30',
          symbol: "The handwriting on the wall: Babylon's fall",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 92.1',
          by: 'S. N. Haskell',
          text: 'This not being sufficient to represent the rapidity of the conquest of Alexander, the first king, the leopard had on its back four wings of a fowl.',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.1',
          by: 'S. N. Haskell',
          text: 'No historian has ever given a more graphic account of the contest between the Greeks under Alexander the Great and the Persians under Darius.',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.2',
          by: 'S. N. Haskell',
          text: 'None could deliver the sinking cause of the Medo-Persian empire from the hands of the victorious Alexander.',
        },
        prophecy: {
          verse: 'Daniel 8:7',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 184.2',
          by: 'S. N. Haskell',
          text: 'It is in this language that Alexander is introduced in the divine records.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 188.2',
          by: 'S. N. Haskell',
          text: 'shall the king of the south, even one of his [Alexander’s] princes be strong; yet shall another exceed him in strength and have dominion',
        },
        prophecy: {
          verse: 'Daniel 11:4',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 193.1',
          by: 'S. N. Haskell',
          text: 'The kingdom of Alexander resolved itself into two divisions, a northern and a southern.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 200.1',
          by: 'S. N. Haskell',
          text: 'From a political point of view a general weakness prevailed in the once mighty empire of Alexander.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The work of Constantine and Justinian in gaining power for this new organization was parallel to the conquests of Cyrus, Alexander, and Cæsar in their conquests for their respective nations.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
        cites: 'Justin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 250.2',
          by: 'S. N. Haskell',
          text: 'Persia; he spread out before his vision the conquests of Alexander, and the division of his empire; he saw the workings of Greek literature',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 238.3',
          by: 'Alexander Keith',
          text: 'of the Tiber, indeed surpassed the fleets of Xerxes and Alexander, if all the vessels, including the royal galley and the smallest boat, did',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
        cites: 'Gibbon',
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 315.2',
          by: 'Alexander Keith',
          text: 'Less potent than Alexander, they were pressed like the Macedonian, both in Europe and Asia, by the shepherds of Scythia; and, had the Tartars',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Alexander III of Macedon became king at twenty when his father Philip II was murdered in 336 BC. Leading the Greeks against Persia, he won at the Granicus (334), Issus (333) and Gaugamela (331), took Egypt, Babylon and Persepolis, and marched as far as the Indus. He founded many cities called Alexandria and spread Greek language and culture across the East. He died in Babylon in June 323 BC, aged thirty-two, leaving no grown heir, and his generals soon carved his empire into rival kingdoms.',
    references: [
      {
        title: 'Alexander the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Alexander_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Alexander the Great, 336 BC–323 BC.',
      },
      {
        title: 'Alexander the Great',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Alexander-the-Great',
        read: '2026-12-21',
        note: 'Backs the context of Alexander the Great, 336 BC–323 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'darius-iii',
    name: 'Darius III Codomannus',
    kind: 'reign',
    when: {
      from: {
        year: 336,
        era: 'BC',
      },
      to: {
        year: 330,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 53.2',
          by: 'Uriah Smith',
          text: 'The year 335 is set down as the first of Darius Codomannus, the last of the line of the old Persian kings.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 148.5',
          by: 'Uriah Smith',
          text: 'Alexander first vanquished the generals of Darius at the River Granicus in Phrygia; he next attacked and totally routed Darius at the passes of',
        },
        prophecy: {
          verse: 'Daniel 8:6',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
    ],
    context:
      'Darius III, called Codomannus, was the last king of the Achaemenid Persian empire. Raised to the throne by Bagoas, he soon had him poisoned. Alexander of Macedon defeated his armies at the Granicus, at Issus in 333 BC and at Gaugamela (Arbela) in 331 BC. He fled east and in 330 BC was murdered by his own satrap Bessus, after which Alexander claimed the Persian throne.',
    references: [
      {
        title: 'Darius III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Darius_III',
        read: '2026-12-21',
        note: 'Backs the context of Darius III Codomannus, 336 BC–330 BC.',
      },
      {
        title: 'Darius III',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Darius-III',
        read: '2026-12-21',
        note: 'Backs the context of Darius III Codomannus, 336 BC–330 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'grecia',
    name: 'Macedonian (Grecian) empire',
    kind: 'power',
    when: {
      from: {
        year: 336,
        era: 'BC',
      },
      to: {
        year: 30,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 45.2',
          by: 'Uriah Smith',
          text: 'Thus Babylon never conquered Grecia or Rome; but Rome was founded before Babylon had risen to the zenith of its power.',
        },
        prophecy: {
          verse: 'Daniel 2:36',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 51.2',
          by: 'Uriah Smith',
          text: 'Xerxes, on his return from Greece, plundered the temple of Belus of its immense wealth, and then laid the lofty structure in ruins.',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 56.3',
          by: 'Uriah Smith',
          text: 'That Babylon, Medo-Persia, and Grecia are represented respectively by the head of gold, the breast and arms of silver, and the sides of brass, is acknowledged by all.',
        },
        prophecy: {
          verse: 'Daniel 2:40',
          symbol: 'The legs of iron',
          links: ['image-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 58.2',
          by: 'Uriah Smith',
          text: 'They are, (1) That the third kingdom was Grecia during the lifetime of Alexander only; (2) That the fourth kingdom was Alexander’s successors; (3)',
        },
        prophecy: {
          verse: 'Daniel 2:41',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 72.2',
          by: 'Uriah Smith',
          text: 'Chaldea and Assyria are still the first divisions of the image; Media and Persia, the second; Macedonia, Greece, Thrace, Asia Minor, and Egypt, the third.',
        },
        prophecy: {
          verse: 'Daniel 2:44',
          symbol: 'The stone cut out without hands',
          links: ['stone-kingdom'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 116.2',
          by: 'Uriah Smith',
          text: 'The third kingdom, Grecia, is represented by this symbol.',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 121.5',
          by: 'Uriah Smith',
          text: 'So of the Persian kingdom in respect to Grecia, and of Grecia in respect to Rome.',
        },
        prophecy: {
          verse: 'Daniel 7:11',
          symbol: 'The judgment and the Son of man',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 124.2',
          by: 'Uriah Smith',
          text: 'So the leopard is a beast of nature; but fitly to represent Grecia there is a departure from nature in respect to wings, and the number of heads.',
        },
        prophecy: {
          verse: 'Daniel 7:19',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 128.3',
          by: 'Uriah Smith',
          text: 'supposes the three kingdoms plucked up to have been the Greeks, the Lombards, and the Franks; and Sir Isaac Newton supposes they were the',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        cites: 'Newton',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 147.3',
          by: 'Uriah Smith',
          text: 'Verse 21: “And the rough goat is the king [or kingdom] of Grecia.”',
        },
        prophecy: {
          verse: 'Daniel 8:5',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 148.5',
          by: 'Uriah Smith',
          text: 'The contests between the Greeks and Persians are said to have been exceedingly furious; and some of the scenes as recorded in history are',
        },
        prophecy: {
          verse: 'Daniel 8:6',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 149.4',
          by: 'Uriah Smith',
          text: 'The ram, Medo-Persia, became great; the goat, Grecia, became very great.',
        },
        prophecy: {
          verse: 'Daniel 8:8',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 151.1',
          by: 'Uriah Smith',
          text: 'In the explanation which the angel gave to Daniel of these symbols, this one is not described in language so definite as that concerning Medo-Persia and Grecia.',
        },
        prophecy: {
          verse: 'Daniel 8:9',
          symbol: 'The little horn that waxed exceeding great',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 158.1',
          by: 'Uriah Smith',
          text: 'Medo-Persia was pagan; Grecia was pagan; Rome in its first phase was pagan; these all were embraced in the “daily.”',
        },
        prophecy: {
          verse: 'Daniel 8:13',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 180.1',
          by: 'Uriah Smith',
          text: 'It was overturned again by the Medes and Persians, again by the Grecians, again by the Romans, corresponding to the three times the word is repeated by the prophet.',
        },
        prophecy: {
          verse: 'Daniel 8:17',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 180.2',
          by: 'Uriah Smith',
          text: 'And the rough goat is the king of Grecia: and the great horn that is between his eyes is the first king.',
        },
        prophecy: {
          verse: 'Daniel 8:20',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 181.3',
          by: 'Uriah Smith',
          text: 'This could not be said of the Babylonians, Persians, or Greeks, in reference to the Jews; for the Chaldean and Greek languages were used',
        },
        prophecy: {
          verse: 'Daniel 8:23',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 189.1',
          by: 'Uriah Smith',
          text: 'But Daniel had no difficulty in understanding what the angel told him about the ram, he-goat, and little horn, the kingdoms of Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Daniel 9:22',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 192.2',
          by: 'Uriah Smith',
          text: 'Again, in Theodotion’s Greek version of Daniel (which is the version used in the Vatican copy of the Septuagint, as being the most faithful)',
        },
        prophecy: {
          verse: 'Daniel 9:24',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 212.3',
          by: 'Uriah Smith',
          text: 'as Hengstenberg (Christology, II, 321, 322) has shown, that the Greek translators thus understood it, but it is a sufficient objection to this that',
        },
        prophecy: {
          verse: 'Daniel 9:25',
          symbol: 'The seventy weeks',
          links: ['seventy-weeks', '70-weeks-miller', '70-weeks-snow'],
        },
        dated: {
          words: '322',
          year: {
            year: 322,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 215.1',
          by: 'Uriah Smith',
          text: 'the River Hiddekel the Syriac understands the Euphrates; the Vulgate, Greek, and Arabic, the Tigris; hence Wintle concludes that the prophet had this vision',
        },
        prophecy: {
          verse: 'Daniel 10:4',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 220.3',
          by: 'Uriah Smith',
          text: 'and when I am gone forth, lo, the prince of Grecia shall come.',
        },
        prophecy: {
          verse: 'Daniel 10:18',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 222.1',
          by: 'Uriah Smith',
          text: 'riches he shall stir up all against the realm of Grecia.',
        },
        prophecy: {
          verse: 'Daniel 11:1',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 223.2',
          by: 'Uriah Smith',
          text: 'Xerxes was the last Persian king who invaded Grecia; and the prophecy therefore passes over the nine successors of Xerxes in the Persian empire, and next introduces Alexander the Great.',
        },
        prophecy: {
          verse: 'Daniel 11:3',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 224.2',
          by: 'Uriah Smith',
          text: 'with respect to Palestine were situated as follows: Cassander had Greece and the adjacent countries, which lay to the west; Lysimachus had Thrace, which',
        },
        prophecy: {
          verse: 'Daniel 11:5',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 230.4',
          by: 'Uriah Smith',
          text: 'At the same time, Philip, king of Macedon, entered into a league with Antiochus to divide the dominions of Ptolemy 231 between them, each',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 235.3',
          by: 'Uriah Smith',
          text: 'Rome had previously conquered Macedon and Thrace.',
        },
        prophecy: {
          verse: 'Daniel 11:17',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 248.2',
          by: 'Uriah Smith',
          text: 'back to Egypt, and hasten at once into Thrace or Macedonia, and trust the issue to his land forces, who were composed of veteran',
        },
        prophecy: {
          verse: 'Daniel 11:25',
          symbol: 'Rome against the king of the south',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 286.2',
          by: 'Uriah Smith',
          text: '“In the course of a few years, Russia will have Constantinople, part of Turkey, and all of Greece.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 321.1',
          by: 'Uriah Smith',
          text: 'The Revelation, usually termed “The Apocalypse,” from its Greek name, Ἀποκάλυψις, meaning “a disclosure, a revelation,” has been described to be “a panorama of the glory of Christ.”',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 532.2',
          by: 'Uriah Smith',
          text: 'The four parts of the great image of Daniel 2 represent four kingdoms, — Babylon, or Chaldea, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 30.2',
          by: 'S. N. Haskell',
          text: 'Christ crucified, unto the Jews a stumbling-block, and unto the Greeks foolishness; but unto them which are called, both Jews and Greeks, Christ the',
        },
        prophecy: {
          verse: 'Daniel 2:2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 35.2',
          by: 'S. N. Haskell',
          text: 'Medo-Persia took the place of Babylon; Grecia followed the Medo-Persian kingdom, while Rome, the fourth kingdom, was to be broken into ten parts, which',
        },
        prophecy: {
          verse: 'Daniel 2',
          symbol: 'The great image',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 54.2',
          by: 'S. N. Haskell',
          text: 'The mysteries of Greece in a later day were but a repetition of the Babylonian mysteries.',
        },
        prophecy: {
          verse: 'Daniel 4:20',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 55.2',
          by: 'S. N. Haskell',
          text: 'We are in the habit of tracing the educational system of the world to Greece or Egypt; its principles are older than Greece.',
        },
        prophecy: {
          verse: 'Daniel 4',
          symbol: "Nebuchadnezzar's tree dream",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 92.1',
          by: 'S. N. Haskell',
          text: 'The Grecian kingdom, which followed the Medo-Persian, is compared to the sprightliness of a leopard in its natural state.',
        },
        prophecy: {
          verse: 'Daniel 7',
          symbol: 'The four beasts',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 92.3',
          by: 'S. N. Haskell',
          text: 'And the rough goat is the king of Grecia: and the great horn that is between the eyes is the first king.',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 93.2',
          by: 'S. N. Haskell',
          text: 'The fourth beast, Rome, which succeeded Greece in 161 B. C., had ten horns, which, said the angel, “are ten kings that shall arise.”',
        },
        prophecy: {
          verse: 'Daniel 7:7',
          symbol: 'The fourth beast with ten horns',
          links: ['beast-fourth', 'ten-kingdoms'],
        },
        dated: {
          words: '161 B. C.',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 105.2',
          by: 'S. N. Haskell',
          text: 'Cyrus, stirs up all the Eastern nations to war with Greece: “He did according to his will, and became great.”',
        },
        prophecy: {
          verse: 'Daniel 8:3',
          symbol: 'The ram with two horns',
          links: ['ram'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 106.1',
          by: 'S. N. Haskell',
          text: 'goat is the king [or kingdom] of  Grecia, and the great horn',
        },
        prophecy: {
          verse: 'Daniel 8',
          symbol: 'The ram, the he-goat and the little horn',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.2',
          by: 'S. N. Haskell',
          text: 'The first successful battle fought by the Grecians against the Medes was on the banks of the Granicus, a stream of Asia Minor.',
        },
        prophecy: {
          verse: 'Daniel 8:7',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 114.3',
          by: 'S. N. Haskell',
          text: 'And the rough goat is the king of Grecia: and the great horn that is between his eyes is the first king.',
        },
        prophecy: {
          verse: 'Daniel 8:13',
          symbol: 'The 2300 days and the sanctuary cleansed',
          links: ['twenty-three-hundred', '2300-miller', '2300-snow'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 116.2',
          by: 'S. N. Haskell',
          text: '117 between the ram and the goat; between the Medo-Persian empire and the Greeks.',
        },
        prophecy: {
          verse: 'Daniel 8:25',
          symbol: 'The king of fierce countenance',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 128.1',
          by: 'S. N. Haskell',
          text: 'Messiah, in the Hebrew, and Christ, in the Greek, are the same as “anointed” in English.',
        },
        prophecy: {
          verse: 'Daniel 9',
          symbol: "Daniel's prayer and the seventy weeks",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 156.3',
          by: 'S. N. Haskell',
          text: 'The Jews at the time that the Greeks came to Christ had a similar experience to that of the companions of Daniel.',
        },
        prophecy: {
          verse: 'Daniel 10:5',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 159.3',
          by: 'S. N. Haskell',
          text: 'and when I am gone forth, lo, the prince of Grecia shall come.',
        },
        prophecy: {
          verse: 'Daniel 10:16',
          symbol: "Daniel's last vision opened",
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 161.1',
          by: 'S. N. Haskell',
          text: 'Likewise Assyria, Babylon, Greece, and Rome; whatever the nation and whatever its place in time, its history is noted by the divine historian only',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 179.1',
          by: 'S. N. Haskell',
          text: 'That portion of the chapter included in verses three to thirteen records the history of the third kingdom, Greece.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 179.3',
          by: 'S. N. Haskell',
          text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Daniel 11:14',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 187.2',
          by: 'S. N. Haskell',
          text: 'wishes to exalt self is imitating the philosophy of the Greeks, and its result is death; for Greek philosophy is but a continuation of',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 192.2',
          by: 'S. N. Haskell',
          text: 'The first verses in the history of Greece (Daniel 11:3-5) bring the student face to face with that country as an intellectual power, and',
        },
        prophecy: {
          verse: 'Daniel 11:3',
          symbol: 'The mighty king and his kingdom divided to the four winds',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 193.1',
          by: 'S. N. Haskell',
          text: 'Both were Hellenized, but the northern represented more truly Greek principles, while the southern division was strongly tinctured with the old Egyptian ideas both of government and religion.',
        },
        prophecy: {
          verse: 'Daniel 11:6',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 197.3',
          by: 'S. N. Haskell',
          text: 'The life of the Greek kingdom is spent.',
        },
        prophecy: {
          verse: 'Daniel 11:13',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 200.1',
          by: 'S. N. Haskell',
          text: 'Gabriel, in narrating the events connected with the history of Greece, brought that empire down to the time when the southern division was in',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 205.2',
          by: 'S. N. Haskell',
          text: 'Macedonia and Greece were in a state of turmoil, and Rome interfered.',
        },
        prophecy: {
          verse: 'Daniel 11:15',
          symbol: 'The king of the south and the king of the north',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 216.2',
          by: 'S. N. Haskell',
          text: 'who were faithful to their God; through the teachings of Greece he had so fascinated man with the powers of his own mind that',
        },
        prophecy: {
          verse: 'Daniel 11:21',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 217.1',
          by: 'S. N. Haskell',
          text: 'The Greeks met him at the temple at the last great day of the feast; the thief hung beside him on Calvary; Simon of',
        },
        prophecy: {
          verse: 'Daniel 11:22',
          symbol: 'He that cometh against him: Rome',
          links: ['little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 218.2',
          by: 'S. N. Haskell',
          text: 'Him, for with him and his followers there was neither “Greek nor Jew, circumcision nor uncircumcision, barbarian, Scythian, bond nor free, but Christ was',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 235.2',
          by: 'S. N. Haskell',
          text: 'The fully developed papacy was not the work of one nor of two years any more than the universal power of Babylon, Medo-Persia, or Greece was an immediate acquisition.',
        },
        prophecy: {
          verse: 'Daniel 11:31',
          symbol: 'The daily taken away and the abomination placed',
          links: ['the-daily', 'little-horn-rome'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 241.3',
          by: 'S. N. Haskell',
          text: 'Perhaps it was hard to understand, when noting the policy of Greece in elevating human reason, what the result of such a course would be.',
        },
        prophecy: {
          verse: 'Daniel 11:37',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 242.1',
          by: 'S. N. Haskell',
          text: '“thus saith the Lord,” and even professed Christians follow the Greek intellect, studying the philosophy themselves, and teaching it to their children, apparently unconscious',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 250.2',
          by: 'S. N. Haskell',
          text: 'the division of his empire; he saw the workings of Greek literature and art, and watched this influence spread into Italy, there molding the',
        },
        prophecy: {
          verse: 'Daniel 12',
          symbol: 'The time of the end and the 1290 and 1335 days',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 261.4',
          by: 'S. N. Haskell',
          text: 'separates every family from the culture of Egypt, Babylon, and Greece, and instead turns the hearts of parents to their children, binding them all',
        },
        prophecy: {
          verse: 'Daniel 12:4',
          symbol: 'Knowledge increased at the time of the end',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 225.1',
          by: 'S. N. Haskell',
          text: '226 of them in the order of their existence, were Babylon, Medo-Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:1',
          symbol: 'The beast from the sea',
          links: ['sea-beast'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 227.1',
          by: 'S. N. Haskell',
          text: 'Through Greece, “the prince of the power of the air,” the “old dragon,” who was cast into the earth, attempted a new scheme for enslaving the truth.',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 240.1',
          by: 'S. N. Haskell',
          text: '241 of Babylon, Persia and Greece, in the once free and liberty loving America, will be the complete healing of the deadly wound.',
        },
        prophecy: {
          verse: 'Revelation 13:12',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 244.3',
          by: 'S. N. Haskell',
          text: 'on all sides by the concentrated iniquity of Babylon, Persia, Greece, and Rome.',
        },
        prophecy: {
          verse: 'Revelation 13:18',
          symbol: 'The number of the beast',
          links: ['sea-beast', 'rome-666'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 291.1',
          by: 'S. N. Haskell',
          text: 'The picture is that of the orgies of ancient Babylon or the mysteries of Greece.',
        },
        prophecy: {
          verse: 'Revelation 17:1',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 295.1',
          by: 'S. N. Haskell',
          text: 'This was true in all the heathen kingdoms, Babylon, Persia, Greece, and Rome, until after the birth of Christ.',
        },
        prophecy: {
          verse: 'Revelation 17',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
    ],
    context:
      'Macedon was a kingdom north of Greece that under Philip II (359-336 BC) became master of the Greek cities. His son Alexander led Greeks and Macedonians against Persia and won its whole empire, so that Greek became the common tongue of the East. After his death the empire split among his generals into the Hellenistic kingdoms, chiefly the Ptolemies in Egypt, the Seleucids in Syria and Asia, and the Antigonids in Macedon. Rome absorbed them one by one between 168 and 30 BC, when Egypt, the last, fell after Actium.',
    references: [
      {
        title: 'Macedonia (ancient kingdom)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Macedonia_(ancient_kingdom)',
        read: '2026-12-21',
        note: 'Backs the context of Macedonian (Grecian) empire, 336 BC–30 BC.',
      },
      {
        title: 'Hellenistic period',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Hellenistic_period',
        read: '2026-12-21',
        note: 'Backs the context of Macedonian (Grecian) empire, 336 BC–30 BC.',
      },
      {
        title: 'Macedonia ancient kingdom Europe',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/place/Macedonia-ancient-kingdom-Europe',
        read: '2026-12-21',
        note: 'Backs the context of Macedonian (Grecian) empire, 336 BC–30 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'granicus',
    name: 'Battle of the Granicus',
    kind: 'battle',
    when: {
      from: {
        year: 334,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 148.5',
          by: 'Uriah Smith',
          text: 'Alexander first vanquished the generals of Darius at the River Granicus in Phrygia; he next attacked and totally routed Darius at the passes of',
        },
        prophecy: {
          verse: 'Daniel 8:6',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.2',
          by: 'S. N. Haskell',
          text: 'The first successful battle fought by the Grecians against the Medes was on the banks of the Granicus, a stream of Asia Minor.',
        },
        prophecy: {
          verse: 'Daniel 8:7',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 162.1',
          by: 'S. N. Haskell',
          text: 'This thought was made emphatic when the rough goat was seen to meet the ram on the banks of the River Granicus.',
        },
        prophecy: {
          verse: 'Daniel 11:2',
          symbol: 'The kings of Persia',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 185.2',
          by: 'S. N. Haskell',
          text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "In May 334 BC, soon after crossing the Hellespont into Asia, Alexander attacked the Persian satraps' army drawn up behind the river Granicus in northwest Asia Minor. He led the cavalry across the river himself and nearly lost his life; the Persians were routed and their Greek mercenaries massacred. It was the first of his three great victories over Persia and opened Asia Minor to him.",
    references: [
      {
        title: 'Battle of the Granicus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_the_Granicus',
        read: '2026-12-21',
        note: 'Backs the context of Battle of the Granicus, 334 BC.',
      },
      {
        title: 'Battle of the Granicus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-the-Granicus',
        read: '2026-12-21',
        note: 'Backs the context of Battle of the Granicus, 334 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'issus',
    name: 'Battle of Issus',
    kind: 'battle',
    when: {
      from: {
        year: 333,
        era: 'BC',
        date: '11-05',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 117.2',
          by: 'Uriah Smith',
          text: 'first, from the extremity of Cilicia, where the battle of Issus was fought, to the temple of Jupiter Ammon in Libya; and his returning',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
        cites: 'Rollin',
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 148.5',
          by: 'Uriah Smith',
          text: 'next attacked and totally routed Darius at the passes of Issus in Cilicia, and afterward on the plains of Arbela in Syria.',
        },
        prophecy: {
          verse: 'Daniel 8:6',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.2',
          by: 'S. N. Haskell',
          text: 'the defeat of the Medo-Persian force at the pass of Issus, and the third and overwhelming defeat was on the plains of Arbela.',
        },
        prophecy: {
          verse: 'Daniel 8:7',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 185.2',
          by: 'S. N. Haskell',
          text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'At Issus, on the coast where Asia Minor meets Syria, Alexander met Darius III in November 333 BC. Though outnumbered, the Macedonians routed the Persians, and Darius fled, leaving his mother, wife and daughters as captives. The victory opened Syria, Phoenicia and Egypt to Alexander.',
    references: [
      {
        title: 'Battle of Issus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Issus',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Issus, 333 BC.',
      },
      {
        title: 'Battle of Issus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Issus',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Issus, 333 BC.',
      },
    ],
    differs: [],
  },
  {
    id: 'tyre-332',
    name: "Alexander's siege of Tyre",
    kind: 'battle',
    when: {
      from: {
        year: 332,
        era: 'BC',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 117.2',
          by: 'Uriah Smith',
          text: 'to the temple of Jupiter Ammon in Libya; and his returning from thence to Tyre, a journey of three hundred leagues at least, and',
        },
        prophecy: {
          verse: 'Daniel 7:6',
          symbol: 'The leopard with four wings and four heads',
          links: ['beast-leopard'],
        },
        cites: 'Rollin',
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 185.2',
          by: 'S. N. Haskell',
          text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'After his victory at Issus in 333 BC Alexander marched down the coast of Syria, and the cities of Phoenicia opened their gates except island Tyre, which refused to admit him. He besieged it for about seven months in 332 BC, building a causeway from the mainland across the strait, and took it by storm in the summer. Thousands of its people were killed and many more sold as slaves, a warning to every city on his road. He went on to take Gaza and enter Egypt without a fight.',
    references: [
      {
        title: 'Siege of Tyre (332 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Tyre_(332_BC)',
        read: '2026-12-21',
        note: "Backs the context of Alexander's siege of Tyre, 332 BC.",
      },
      {
        title: 'Siege of Tyre 332 BC',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Siege-of-Tyre-332-BC',
        read: '2026-12-21',
        note: "Backs the context of Alexander's siege of Tyre, 332 BC.",
      },
    ],
    differs: [],
  },
  {
    id: 'arbela-331',
    name: 'Battle of Arbela (Gaugamela)',
    kind: 'battle',
    when: {
      from: {
        year: 331,
        era: 'BC',
        date: '10-01',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 54.1',
          by: 'Uriah Smith',
          text: 'that the deciding point was reached on the field of Arbela, B. C. 331, in which the Grecians, though only one to twenty in',
        },
        prophecy: {
          verse: 'Daniel 2:39',
          symbol: 'The breast of silver and the belly of brass',
          links: ['image-media-persia', 'image-grecia'],
        },
        dated: {
          words: 'B. C. 331',
          year: {
            year: 331,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 115.3',
          by: 'Uriah Smith',
          text: 'Cyrus, B. C. 538, and continued to the battle of Arbela, B. C. 331, a period of 207 years.',
        },
        prophecy: {
          verse: 'Daniel 7:5',
          symbol: 'The bear with three ribs',
          links: ['beast-bear'],
        },
        dated: {
          words: 'B. C. 331',
          year: {
            year: 331,
            era: 'BC',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 148.5',
          by: 'Uriah Smith',
          text: 'of Issus in Cilicia, and afterward on the plains of Arbela in Syria.',
        },
        prophecy: {
          verse: 'Daniel 8:6',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 107.2',
          by: 'S. N. Haskell',
          text: 'the third and overwhelming defeat was on the plains of Arbela.',
        },
        prophecy: {
          verse: 'Daniel 8:7',
          symbol: 'The rough goat and its great and four horns',
          links: ['goat'],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 185.2',
          by: 'S. N. Haskell',
          text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      "At Gaugamela, near Arbela east of the Tigris, Alexander's army of about forty-seven thousand met the much larger army of Darius III on 1 October 331 BC. Alexander's cavalry charge broke through toward Darius, who fled, and the Persian army collapsed. After the battle Babylon, Susa and Persepolis opened to Alexander, and the Persian empire was in practice his.",
    references: [
      {
        title: 'Battle of Gaugamela',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Gaugamela',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Arbela (Gaugamela), 331 BC.',
      },
      {
        title: 'Battle of Gaugamela',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Battle-of-Gaugamela',
        read: '2026-12-21',
        note: 'Backs the context of Battle of Arbela (Gaugamela), 331 BC.',
      },
    ],
    differs: [],
    landmark: 'arbela',
  },
];
