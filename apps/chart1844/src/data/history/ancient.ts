import type { NamedRecord } from './schema.ts';

/** The records of history before Alexander: Assyria, Babylon and Persia. */
export const ancient: ReadonlyArray<NamedRecord> = [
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
        ref: 'DAR 23.2',
        names: 'Shushan',
        text: 'He is supposed to have died at Shushan, or Susa, in Persia, about the year B. C. 530, aged nearly ninety-four years; his age',
        dated: {
          words: 'B. C. 530',
          year: {
            year: 530,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 44.1',
        names: 'Susiana',
        text: '‘Five Great Monarchies,’ and included the valley of the Euphrates, Susiana, Syria, and Palestine.',
        cites: 'Rawlinson’s',
      },
      {
        ref: 'DAR 51.2',
        names: 'Susa',
        text: 'Cyrus removed the imperial seat to Susa, a celebrated city in the province of Elam, east from Babylon, on the banks of the River Choaspes, a branch of the Tigris.',
      },
      {
        ref: 'DAR 55.1',
        names: 'Susa',
        text: 'Throwing his cloak over the body, he commanded it to be conveyed to the captive ladies of Susa, himself furnishing the necessary means for a royal funeral.',
      },
      {
        ref: 'DAR 96.2',
        names: 'Shushan',
        text: 'This was doubtless owing to his having been absent at Shushan in the province of Elam, as narrated in chapter 8:1, 2, 27, whither',
      },
      {
        ref: 'DAR 146.2',
        names: 'Shushan',
        text: 'Shushan, as we learn from Prideaux, was the metropolis of the province of Elam.',
        cites: 'Prideaux',
      },
      {
        ref: 'SDP 64.1',
        names: 'Shushan',
        text: 'the third year of Belshazzar’s reign, he was living at Shushan, the capital of Elam, some distance east of Babylon, and it was at',
      },
      {
        ref: 'SDP 75.3',
        names: 'Shushan',
        text: 'When excluded from the council of Belshazzar, Daniel had spent a portion of his time at Shushan, the capital of Elam.',
      },
      {
        ref: 'SDP 104.1',
        names: 'Shushan',
        text: 'He who for years had been chief counselor in the empire, now no longer dwelt in the capital, but had his residence in the palace at Shushan.',
      },
      {
        ref: 'SDP 116.2',
        names: 'Shushan',
        text: 'Daniel, though living in the palace of Shushan, was carried by the angel to the river Ulai.',
      },
      {
        ref: 'SDP 118.1',
        names: 'Shushan',
        text: 'In the meantime he had been called from Shushan into Babylon and into the king’s court to interpret the strange writing on the wall.',
      },
      {
        ref: 'SDP 171.1',
        names: 'Shushan',
        text: 'His capital was at Shushan, in the province of Elam.',
      },
      {
        ref: 'SDP 174.1',
        names: 'Shushan',
        text: 'The city of Shushan first heard the decree, and consternation filled the hearts of the Jews.',
      },
      {
        ref: 'SDP 174.2',
        names: 'Shushan',
        text: 'The Hebrews of Shushan put on sackcloth, and for three days fasted for the queen.',
      },
      {
        ref: 'SDP 185.2',
        names: 'Susa',
        text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
      },
      {
        ref: 'SDP 264.3',
        names: 'Shushan',
        text: 'He slept with his fathers, after more than seventy years of faithful service in the courts of Babylon and Shushan.',
      },
    ],
    context:
      "Susa, the Bible's Shushan, was an ancient city of Elam in what is now southwest Iran, on the river Karkheh. Darius I made it one of the capitals of the Persian empire and built a great palace there, where the book of Esther is set. It surrendered to Alexander the Great; it lived on through the Parthian and Sasanian periods and declined after the Mongols. French excavations from 1885 uncovered its palace.",
    references: [
      {
        title: 'Susa',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Susa',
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
        ref: 'DAR 54.3',
        names: 'Bactria',
        text: 'At length two traitors, Bessus and Nabarzanes, seized the unfortunate prince, shut him up in a close cart, and fled with him as their prisoner toward Bactria.',
      },
      {
        ref: 'SDP 185.2',
        names: 'Bactria',
        text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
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
        ref: 'DAR 43.2',
        names: 'Nimrod',
        text: 'golden head of this great historic image, was founded by Nimrod, the great-grandson of Noah, over two thousand years before Christ.',
      },
      {
        ref: 'DAR 601.1',
        names: 'Nimrod',
        text: 'The beginning of Nimrod’s kingdom was Babel, or Babylon; and the place was so called because God there confounded the language of the builders',
      },
      {
        ref: 'DAR 606.2',
        names: 'Babel',
        text: 'languages of those who were dispersed at the tower of Babel.',
      },
      {
        ref: 'SSP 301.1',
        names: 'Babel',
        text: 'Then the name Babel was applied, which means confusion.',
      },
      {
        ref: 'SSP 313.2',
        names: 'Babel',
        text: 'of Babylon, the mother of harlots, and the confusion of Babel is replaced by the divine harmony, which, for six thousand years, has been',
      },
    ],
    context:
      'Genesis names Nimrod as a mighty hunter whose kingdom began with Babel, Erech, Accad and Calneh in the land of Shinar. History knows the beginnings of Babylon only as a small town mentioned in the late third millennium BC, which grew into a capital under the Amorite dynasty of Hammurabi in the eighteenth century BC. Nineteenth-century writers often identified Nimrod with Babylonian heroes or kings, an identification no record confirms.',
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
        ref: 'DAR 43.2',
        names: 'Nineveh',
        text: 'It appears that Nimrod 44 also founded the city of Nineveh, which afterward became the capital of Syria.',
      },
      {
        ref: 'DAR 44.1',
        names: 'Assyrian',
        text: '“About 1270 B. C., the Assyrian kings became masters of Chaldea, or Babylonia, of which Babylon was the capital.',
        dated: {
          words: '1270 B. C.',
          year: {
            year: 1270,
            era: 'BC',
          },
        },
        cites: 'Rawlinson’s',
      },
      {
        ref: 'DAR 72.2',
        names: 'Assyria',
        text: 'Chaldea and Assyria are still the first divisions of the image; Media and Persia, the second; Macedonia, Greece, Thrace, Asia Minor, and Egypt, the third.',
      },
      {
        ref: 'DAR 471.2',
        names: 'Assyria',
        text: 'The cities and palaces of Assyria were opened for the first time to the Romans.”',
      },
      {
        ref: 'SDP 77.1',
        names: 'Assyrians',
        text: 'century B. C., when Israel was taken captive by the Assyrians, they were scattered through the cities of the Medes.',
      },
      {
        ref: 'SDP 90.1',
        names: 'Assyria',
        text: 'independent kingdom, while it was still a subject province of Assyria, Habakkuk, a prophet of Israel, had been given a view of its work',
      },
      {
        ref: 'SDP 161.1',
        names: 'Assyria',
        text: 'Likewise Assyria, Babylon, Greece, and Rome; whatever the nation and whatever its place in time, its history is noted by the divine historian only',
      },
      {
        ref: 'SSP 284.1',
        names: 'Assyria',
        text: 'the valley of Jehoshaphat,-the ancient meeting place for Egypt and Assyria, known in the Hebrew as Megiddo, and in Greek as Armageddon.',
      },
      {
        ref: 'SSTR 33.1',
        names: 'Assyria',
        text: 'The cities and palaces of Assyria were open for the first time to the Romans.',
      },
      {
        ref: 'PREX2 164.2',
        names: 'Assyria',
        text: 'The cities and palaces of Assyria were open for the first time to the Romans.',
      },
      {
        ref: 'SOT1 277.2',
        names: 'Assyria',
        text: 'The cities and palaces of Assyria were open for the first time to the Romans.',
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
        ref: 'DAR 21.2',
        names: 'Babylon',
        text: 'of Judah, in the first year of Nebuchadnezzar, king of Babylon, at the commencement of the seventy years’ captivity, B. C. 606.',
      },
      {
        ref: 'DAR 22.1',
        names: 'Babylon',
        text: 'by Jeremiah (Jer. 25:11), Daniel resided at the court of Babylon, most of the time prime minister of that brilliant monarchy.',
      },
      {
        ref: 'DAR 22.3',
        names: 'Chaldean',
        text: 'But it is not alone nor chiefly his connection with the Chaldean monarchy, the glory of kingdoms, that perpetuates the memory of Daniel, and covers his name with honor.',
      },
      {
        ref: 'DAR 23.1',
        names: 'Babylon',
        text: 'that the predictions were not written in the age of Babylon, but after the events themselves had transpired.',
      },
      {
        ref: 'DAR 23.2',
        names: 'Babylonian',
        text: 'The personal history of Daniel reaches to a date a few years subsequent to the subversion of the Babylonian kingdom by the Medes and Persians.',
      },
      {
        ref: 'DAR 24.2',
        names: 'Babylon',
        text: 'was king of Judah; (2) That Nebuchadnezzar was king of Babylon; (3) That the latter came against the former; (4) That this was in',
      },
      {
        ref: 'DAR 25.1',
        names: 'Babylon',
        text: 'Jehoiakim, though bound for the purpose of being taken to Babylon, having humbled himself, was permitted to remain as ruler in Jerusalem, tributary to the king of Babylon.',
      },
      {
        ref: 'DAR 25.2',
        names: 'Babylon',
        text: 'the exception of a few husbandmen, were carried captive to Babylon, B. C. 588.',
        dated: {
          words: 'B. C. 588',
          year: {
            year: 588,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 25.3',
        names: 'Chaldeans',
        text: 'Not that the Chaldeans were the favorites of Heaven, but God made use of them to punish the iniquities of his people.',
      },
      {
        ref: 'DAR 26.1',
        names: 'Babylon',
        text: 'nourished and instructed in the palace of the king of Babylon; and, though captives in a strange land, they were doubtless in some respects',
      },
      {
        ref: 'DAR 26.3',
        names: 'Babylon',
        text: 'had vaingloriously shown to the messengers of the king of Babylon all the treasures and holy things of his palace and kingdom, he was',
      },
      {
        ref: 'DAR 27.4',
        names: 'Chaldeans',
        text: 'Though captives, they were royal children, and they were treated as such by the humane king of the Chaldeans.',
      },
      {
        ref: 'DAR 27.5',
        names: 'Babylonians',
        text: 'Were there not enough native Babylonians to fill these positions of trust and honor?',
      },
      {
        ref: 'DAR 28.1',
        names: 'Chaldeans',
        text: 'like relation to the heathen divinities and worship of the Chaldeans.',
      },
      {
        ref: 'DAR 28.3',
        names: 'Chaldeans',
        text: 'to avoid the use of Jewish names by the 29 Chaldeans than to indicate any change of sentiment or practice on the part of',
      },
      {
        ref: 'DAR 31.1',
        names: 'Chaldeans',
        text: 'well versed in all the arts and sciences of the Chaldeans, else he would not have been qualified to examine others therein.',
      },
      {
        ref: 'DAR 32.2',
        names: 'Chaldeans',
        text: 'From this point the Jews reckoned, while the Chaldeans reckoned from the time he commenced to reign alone, on the death of his father.',
      },
      {
        ref: 'DAR 33.1',
        names: 'Chaldeans',
        text: 'The Chaldeans here mentioned were a sect of philosophers similar to the magicians and astrologers, who made physic, divinations, etc., their study.',
      },
      {
        ref: 'DAR 33.3',
        names: 'Chaldean',
        text: 'They addressed themselves to the king in Syriac, a dialect of the Chaldean language which was used by the educated and cultured 34 classes.',
      },
      {
        ref: 'DAR 36.3',
        names: 'Chaldeans',
        text: 'But God would give the heathen systems of the Chaldeans the first chance.',
      },
      {
        ref: 'DAR 38.4',
        names: 'Babylon',
        text: 'Daniel’s first plea is for the wise men of Babylon.',
      },
      {
        ref: 'DAR 40.2',
        names: 'Chaldean',
        text: 'who trusted in him; (3) He brought conspicuously before the Chaldean nation the knowledge of the true God; (4) He poured contempt on the',
      },
      {
        ref: 'DAR 41.2',
        names: 'Chaldean',
        text: 'Nebuchadnezzar, practicing the Chaldean religion, was an idolator.',
      },
      {
        ref: 'DAR 43.2',
        names: 'Babylon',
        text: 'The kingdom of Babylon, which finally developed into the golden head of this great historic image, was founded by Nimrod, the great-grandson of Noah',
      },
      {
        ref: 'DAR 44.1',
        names: 'Babylon',
        text: 'time of Tiglath-pileser of Assyria, Nabonassar ascended the throne of Babylon in 747 B. C. He is celebrated for the chronological era which bears',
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
        ref: 'DAR 44.2',
        names: 'Chaldeans',
        text: 'From this point the Jews computed his reign, but the Chaldeans from the date of his sole reign, 604 B. C., as stated above.',
        dated: {
          words: '604 B. C.',
          year: {
            year: 604,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 45.1',
        names: 'Babylon',
        text: 'Cyrus besieged Babylon, which he took by stratagem in 538 B. C., and with the death of Belshazzar, whom the Persians killed, the kingdom of Babylon ceased to exist.”',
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
        ref: 'DAR 45.2',
        names: 'Babylon',
        text: '2 symbolizes the four great prophetic universal monarchies, and reckon Babylon as the first of these, it is asked how this can be true',
      },
      {
        ref: 'DAR 46.1',
        names: 'Babylon',
        text: 'In 606 B. C. Babylon came in contact with the people of God, when Nebuchadnezzar conquered Jerusalem and led Judah into captivity.',
        dated: {
          words: '606 B. C.',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 46.2',
        names: 'Babylon',
        text: 'Babylon, its metropolis, towered to a hight never reached by any of its successors.',
      },
      {
        ref: 'DAR 47.1',
        names: 'Babylon',
        text: 'Such was Babylon, with Nebuchadnezzar, in the prime of life, bold, vigorous, and accomplished, seated upon its throne, when Daniel entered its impregnable walls',
      },
      {
        ref: 'DAR 47.3',
        names: 'Babylon',
        text: 'and jasper; whose streets are not the stone-paved streets of Babylon, smooth and beautiful as they were, but transparent gold; whose river is not',
      },
      {
        ref: 'DAR 48.3',
        names: 'Babylonians',
        text: 'death of Nebuchadnezzar, broke out that fatal war between the Babylonians and the Medes, which was to result in the utter subversion of the',
      },
      {
        ref: 'DAR 49.1',
        names: 'Babylon',
        text: 'followed its channel into the heart of the city of Babylon.',
      },
      {
        ref: 'DAR 50.1',
        names: 'Babylon',
        text: 'They went into their brutish revelry subjects of the king of Babylon; they awoke from it slaves to the king of Persia.',
      },
      {
        ref: 'DAR 50.2',
        names: 'Chaldeans',
        text: 'record, “In that night was Belshazzar the king of the Chaldeans 51 slain.',
      },
      {
        ref: 'DAR 51.2',
        names: 'Babylon',
        text: 'But before we take leave of Babylon, let us glance forward to the end of its thenceforth melancholy history.',
      },
      {
        ref: 'DAR 53.1',
        names: 'Babylonish empire',
        text: 'Viewed from a Scriptural standpoint, the principal event under the Babylonish empire was the captivity of the children of Israel; so the principal event',
      },
      {
        ref: 'DAR 56.3',
        names: 'Babylon',
        text: 'That Babylon, Medo-Persia, and Grecia are represented respectively by the head of gold, the breast and arms of silver, and the sides of brass, is acknowledged by all.',
      },
      {
        ref: 'DAR 58.4',
        names: 'Babylonian',
        text: 'We might as well confine the Babylonian empire to the single reign of Nebuchadnezzar, or that of Persia to the reign of Cyrus, as',
      },
      {
        ref: 'DAR 58.5',
        names: 'Babylon',
        text: 'When Persia had conquered Babylon, we had the second empire; and when Grecia had conquered Persia, we had the third.',
      },
      {
        ref: 'DAR 59.3',
        names: 'Babylonian',
        text: 'The Persian was not the same as the Babylonian, nor the Grecian the same as either of the two that preceded it.',
      },
      {
        ref: 'DAR 61.2',
        names: 'Babylon',
        text: 'When Persia conquered Babylon, and Greece Persia, neither of the conquered empires is said to have been broken in pieces, though crushed beneath the overwhelming power of a hostile nation.',
      },
      {
        ref: 'DAR 65.1',
        names: 'Babylon',
        text: 'of the Roman empire in the territory formerly occupied by Babylon, or Persia, or Grecia, but in the territory proper of the Roman kingdom',
      },
      {
        ref: 'DAR 72.2',
        names: 'Chaldea',
        text: 'Chaldea and Assyria are still the first divisions of the image; Media and Persia, the second; Macedonia, Greece, Thrace, Asia Minor, and Egypt, the third.',
      },
      {
        ref: 'DAR 75.2',
        names: 'Chaldean',
        text: 'We have dwelt quite at length on the interpretation of the dream, which Daniel made known to the Chaldean monarch.',
      },
      {
        ref: 'DAR 76.1',
        names: 'Babylon',
        text: 'He was made ruler over the whole province of Babylon, and chief of the governors over all the wise men of Babylon.',
      },
      {
        ref: 'DAR 76.3',
        names: 'Babylon',
        text: 'At his request they were placed over the affairs of Babylon, while Daniel himself sat in the gate of the king.',
      },
      {
        ref: 'DAR 80.1',
        names: 'Chaldeans',
        text: 'These Chaldeans who accused the Jews were probably the sect of philosophers who went by that name, and who were still smarting under the',
      },
      {
        ref: 'DAR 84.1',
        names: 'Chaldeans',
        text: 'This the Chaldeans had undoubtedly done.',
      },
      {
        ref: 'DAR 87.3',
        names: 'Babylon',
        text: 'Babylon, where Nebuchadnezzar reigned, was about in the center of the then known world.',
      },
      {
        ref: 'DAR 91.1',
        names: 'Babylon',
        text: 'upon the wonders of that wonder of the world, great Babylon, the beauty of kingdoms, he forgot the source of all his strength and',
      },
      {
        ref: 'DAR 94.2',
        names: 'Babylon',
        text: 'On this account, Cyrus, who was then besieging Babylon, learned of its approach, and knew when to lay his plans for the overthrow of the city.',
        shares: ['babylon-falls-539'],
      },
      {
        ref: 'DAR 96.2',
        names: 'Babylon',
        text: 'The country being swept by the Persian army would compel his return to Babylon at this time.',
      },
      {
        ref: 'DAR 98.2',
        names: 'Babylonish captivity',
        text: 'was the character used by the Jews previous to the Babylonish captivity.',
      },
      {
        ref: 'DAR 99.2',
        names: 'Babylon',
        text: 'But they found him and slew him; and with him the empire of Babylon ceased to be.',
      },
      {
        ref: 'DAR 100.1',
        names: 'Babylon',
        text: 'From sunlight unto starlight, trumpets told  Her king’s command in Babylon the old;  From sunlight unto starlight, west and east,  A thousand satraps girt',
      },
      {
        ref: 'DAR 103.1',
        names: 'Chaldea',
        text: 'With wand of ebony and sable stole,  Chaldea’s wisest scan the spectral scroll.',
      },
      {
        ref: 'DAR 106.3',
        names: 'Babylon',
        text: 'Daniel was a chief actor in the kingdom of Babylon in the hight of its glory; and from that time on, to the time',
      },
      {
        ref: 'DAR 107.1',
        names: 'Babylon',
        text: 'who, for being a great man in the empire of Babylon, might have been esteemed an enemy by Darius, and so have been banished',
      },
      {
        ref: 'DAR 114.6',
        names: 'Babylon',
        text: 'of gold of the great image, namely, the kingdom of Babylon, and the other beasts the succeeding kingdoms shown by that image.',
      },
      {
        ref: 'DAR 115.1',
        names: 'Babylon',
        text: 'At first the lion had eagle’s wings, denoting the rapidity with which Babylon extended its conquests under Nebuchadnezzar.',
      },
      {
        ref: 'DAR 115.3',
        names: 'Babylon',
        text: 'Medo-Persia fell short of Babylon in wealth and magnificence, and the brilliancy of its career.',
      },
      {
        ref: 'DAR 117.2',
        names: 'Babylon',
        text: 'more than fifty-one hundred miles], without including his return to Babylon.”',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 121.5',
        names: 'Babylonian',
        text: 'The territory and subjects of the Babylonian kingdom still existed, though made subject to the Persians.',
      },
      {
        ref: 'DAR 124.2',
        names: 'Babylon',
        text: 'The lion is a production of nature; but it must have the unnatural addition of two wings’ to represent the kingdom of Babylon.',
      },
      {
        ref: 'DAR 145.1',
        names: 'Chaldeans',
        text: 'As the Chaldeans had a particular interest both in the history and the prophecies from chapter 2:4 to the end of chapter 7, the',
      },
      {
        ref: 'DAR 145.3',
        names: 'Babylon',
        text: 'about twenty years of age when he was carried to Babylon in the first year of Nebuchadnezzar, B. C. 606, he was at this',
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 146.2',
        names: 'Babylonians',
        text: 'This was then in the hands of the Babylonians, and there the king of Babylon had a royal palace.',
      },
      {
        ref: 'DAR 150.1',
        names: 'Babylon',
        text: 'who had Asia Minor; (3) Seleucus, who had Syria and Babylon, and from whom came the line of kings known as the “Seleucidae,” so',
      },
      {
        ref: 'DAR 180.1',
        names: 'Babylon',
        text: 'The diadem was removed, and the crown taken off, when Israel was subjected to the kingdom of Babylon.',
      },
      {
        ref: 'DAR 181.3',
        names: 'Babylonians',
        text: 'This could not be said of the Babylonians, Persians, or Greeks, in reference to the Jews; for the Chaldean and Greek languages were used',
      },
      {
        ref: 'DAR 183.2',
        names: 'Babylon',
        text: 'had even commenced the fulfillment by overthrowing the kingdom of Babylon.',
        shares: ['babylon-falls-539'],
      },
      {
        ref: 'DAR 198.2',
        names: 'Babylon',
        text: 'the Chaldaic (or Eastern Aramaic), the language then used at Babylon; and 199 thus we are furnished with the original document by virtue of',
      },
      {
        ref: 'DAR 207.3',
        names: 'Babylon',
        text: 'to be dated, not from the starting of Ezra from Babylon, but from the actual commencement of the work at Jerusalem; which it is',
      },
      {
        ref: 'DAR 213.2',
        names: 'Babylon',
        text: 'On the overthrow of the kingdom of Babylon by the Medes and Persians, B. C. 538, Darius, through the courtesy of his nephew, Cyrus, was permitted to occupy the throne.',
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 224.2',
        names: 'Babylon',
        text: 'lay to the north of Palestine; Seleucus had Syria and Babylon, which lay principally to the east; and Ptolemy had Egypt and the neighboring',
      },
      {
        ref: 'DAR 227.1',
        names: 'Babylon',
        text: 'murders, invaded Syria, slew Laodice, and proceeded as far as Babylon.',
      },
      {
        ref: 'DAR 532.2',
        names: 'Babylon',
        text: 'The four parts of the great image of Daniel 2 represent four kingdoms, — Babylon, or Chaldea, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'DAR 533.2',
        names: 'Babylon',
        text: 'Babylon and Medo-Persia covered all the civilized portion of Asia.',
      },
      {
        ref: 'SDP 8.2',
        names: 'Babylon',
        text: 'as prime minister in the court of the kingdom of Babylon-Babylon, the city of renown, clothed with such magnificence that inspiration has seen fit',
      },
      {
        ref: 'SDP 9.2',
        names: 'Babylon',
        text: 'Such was Babylon, glowing in the light of the Syrian sun, and fanned by the blandest zephyrs that ever blew, when Daniel entered to',
      },
      {
        ref: 'SDP 14.1',
        names: 'Babylon',
        text: 'king of Judah, 607 B. C., Nebuchadnezzar, the king of Babylon, came unto Jerusalem and besieged it; that in the siege, Jehoiakim was given',
      },
      {
        ref: 'SDP 15.1',
        names: 'Babylon',
        text: 'On the king’s recovery he was visited by ambassadors from Babylon, to whom he showed all his treasures.',
      },
      {
        ref: 'SDP 16.5',
        names: 'Babylon',
        text: 'Thus was Babylon described, and Jerusalem’s impending doom portrayed.',
      },
      {
        ref: 'SDP 17.2',
        names: 'Babylon',
        text: '18 would either have united his forces with the king of Judah, or, opposing, would have been smitten as by a thunder-bolt, failing, paid tribute to Babylon.',
      },
      {
        ref: 'SDP 18.1',
        names: 'Babylon',
        text: 'Part of the treasures of this city were already in Babylon.',
      },
      {
        ref: 'SDP 19.3',
        names: 'Babylon',
        text: 'She repeated to her son the words of God, that some day Hebrew children must stand in the heathen court at Babylon.',
      },
      {
        ref: 'SDP 20.1',
        names: 'Babylon',
        text: 'Daniel and his three companions were snatched from the shelter of home, and with others were placed under the charge of Ashpenaz, master of the eunuchs in Babylon.',
      },
      {
        ref: 'SDP 20.2',
        names: 'Babylon',
        text: 'They had not been educated in the schools of Jerusalem, much less in those of Babylon.',
      },
      {
        ref: 'SDP 27.1',
        names: 'Babylonish captivity',
        text: 'In other words, Daniel lived all the days of the Babylonish captivity,-over seventy years,-and had the pleasure of knowing that Cyrus whose name the',
      },
      {
        ref: 'SDP 28.1',
        names: 'Babylon',
        text: 'The history of Babylon is the story of the great controversy between Christ and Satan, begun in heaven, continued on earth, and which will',
      },
      {
        ref: 'SDP 28.2',
        names: 'Babylon',
        text: 'Babylon grew, and its mighty walls three hundred and fifty feet in height and eighty-seven feet thick, with the massive gates of brass, were',
      },
      {
        ref: 'SDP 29.1',
        names: 'Babylon',
        text: 'The king favored education, and during his reign Babylon was the educational center of the world.',
      },
      {
        ref: 'SDP 29.2',
        names: 'Babylon',
        text: 'Babylon was proud of her educational system; she trusted to it for salvation, but it was the cause of her ruin.',
      },
      {
        ref: 'SDP 30.2',
        names: 'Babylon',
        text: 'That the pretended knowledge of the wise men of Babylon might be exposed, the Lord had in his providence given Nebuchadnezzar this dream, and',
      },
      {
        ref: 'SDP 31.1',
        names: 'Babylon',
        text: 'their first year as wise men in the court of Babylon, having finished their three-years’ course in the schools.',
      },
      {
        ref: 'SDP 32.1',
        names: 'Babylon',
        text: 'Daniel had been granted a diploma from the schools of Babylon by Nebuchadnezzar himself, and had been accounted ten times wiser than his fellow',
      },
      {
        ref: 'SDP 32.4',
        names: 'Babylon',
        text: 'The schools of Babylon developed pride, love of pleasure, haughtiness, and self-esteem.',
      },
      {
        ref: 'SDP 33.1',
        names: 'Babylon',
        text: 'When Babylon had outgrown the counsels of Heaven, another Hebrew meets the men of the schools.',
      },
      {
        ref: 'SDP 34.1',
        names: 'Babylonian',
        text: 'In the image revealed to Nebuchadnezzar, the glory of the Babylonian kingdom is recognized by the Lord, and represented by the head of gold.',
      },
      {
        ref: 'SDP 34.2',
        names: 'Babylon',
        text: 'down, and sit in the dust, O virgin daughter of Babylon, sit on the ground; there is no throne, O daughter of the Chaldeans',
      },
      {
        ref: 'SDP 35.2',
        names: 'Babylon',
        text: 'Medo-Persia took the place of Babylon; Grecia followed the Medo-Persian kingdom, while Rome, the fourth kingdom, was to be broken into ten parts, which',
      },
      {
        ref: 'SDP 35.3',
        names: 'Babylon',
        text: 'The “glory of kingdoms” formed the head of gold, all following kingdoms deteriorated from Babylon as shown by the grade of metals forming the image.',
      },
      {
        ref: 'SDP 36.2',
        names: 'Babylon',
        text: 'The youth of twenty-one was made ruler over all the provinces of Babylon, and chief governor over all the wise men of the kingdom.',
      },
      {
        ref: 'SDP 36.3',
        names: 'Babylon',
        text: 'Babylon',
      },
      {
        ref: 'SDP 37.1',
        names: 'Babylon',
        text: 'Zedekiah, king of Judah, deliver himself to the king of Babylon, Jerusalem would not be burned, and the world would receive the light of',
      },
      {
        ref: 'SDP 37.2',
        names: 'Babylon',
        text: 'The history of the city of Babylon is put on record because it is God’s object lesson to the world of to-day.',
      },
      {
        ref: 'SDP 38.1',
        names: 'Chaldea',
        text: 'As God called Abraham out from the idolatry of Chaldea, and made him the father of the Hebrew nation; as he delivered to that',
      },
      {
        ref: 'SDP 39.1',
        names: 'Babylon',
        text: 'Meshach, and Abed-nego were appointed rulers in the province of Babylon.',
        cites: 'Usher’s',
      },
      {
        ref: 'SDP 40.3',
        names: 'Babylon',
        text: 'Babylon was not only the greatest and most powerful government in the days of Nebuchadnezzar, but it is a symbol of earthly governments of',
      },
      {
        ref: 'SDP 40.6',
        names: 'Babylon',
        text: 'It was wholly in accordance with the religion, the education, and the government of Babylon, for the king to erect an image such as he did.',
      },
      {
        ref: 'SDP 41.1',
        names: 'Babylonian',
        text: 'Hence it is, that again, in the person of the Babylonian king, Satan is challenging the government of God.',
      },
      {
        ref: 'SDP 41.2',
        names: 'Chaldeans',
        text: 'Then it was, certain Chaldeans,-teachers in the realm, jealous of the position and power of these Hebrews,-having waited for a chance to accuse them',
      },
      {
        ref: 'SDP 44.1',
        names: 'Babylon',
        text: 'assemblage of princes and rulers of the vast kingdom of Babylon.',
      },
      {
        ref: 'SDP 44.3',
        names: 'Babylon',
        text: 'Evidently by the teachings of the Jews in the court of Babylon and in remembrance of his vision.',
      },
      {
        ref: 'SDP 45.2',
        names: 'Babylon',
        text: 'The history of the Jews was told from mouth to mouth as those unacquainted with the three Hebrews asked who they were and how they came into Babylon.',
      },
      {
        ref: 'SDP 46.1',
        names: 'Babylonian',
        text: 'When Daniel interpreted the dream, worldly wisdom and the learning of the Babylonian schools fell before the simple gospel teaching as carried out by faithful mothers in Israel.',
      },
      {
        ref: 'SDP 46.3',
        names: 'Babylon',
        text: 'We are told that they were advanced to higher positions in the province of Babylon, but we hear nothing further of them.',
      },
      {
        ref: 'SDP 48.1',
        names: 'Babylonians',
        text: 'by eating and drinking according to the custom of the Babylonians, contrary to God’s requirements, that one wrong step would undoubtedly have led to',
      },
      {
        ref: 'SDP 48.2',
        names: 'Babylon',
        text: 'All the world was called to worship the image set up in the province of Babylon; refusing, they would suffer death.',
      },
      {
        ref: 'SDP 50.1',
        names: 'Babylon',
        text: 'It is a public document written by Nebuchadnezzar, king of Babylon, after his humiliation by the God of heaven.',
      },
      {
        ref: 'SDP 50.2',
        names: 'Babylon',
        text: 'put his “sword into the hand of the king of Babylon,” and had made use of this monarch to punish other nations which had',
      },
      {
        ref: 'SDP 51.1',
        names: 'Babylon',
        text: 'But this tree of Egypt was lifted up because of its greatness, and God sent Babylon to hew it to the ground.',
      },
      {
        ref: 'SDP 51.2',
        names: 'Babylonian',
        text: 'familiar to the Jews and there were Hebrews in the Babylonian court.',
      },
      {
        ref: 'SDP 52.1',
        names: 'Babylonian',
        text: 'Daniel’s name had been changed when he first entered the Babylonian court, and to the king and his associates he was known as Belteshazzar',
      },
      {
        ref: 'SDP 52.2',
        names: 'Babylonian',
        text: 'The most magnificent specimens that the world afforded had been transplanted into the Babylonian gardens.',
      },
      {
        ref: 'SDP 54.1',
        names: 'Babylon',
        text: 'When Daniel realized the true significance of the dream, and foresaw the humiliation of the king of Babylon, “his thoughts troubled him.”',
      },
      {
        ref: 'SDP 54.2',
        names: 'Babylon',
        text: 'Wherever Babylon laid her hand in conquest',
      },
      {
        ref: 'SDP 55.1',
        names: 'Babylonian',
        text: 'Nations and peoples to-day, unconscious of their origin, are perpetuating Babylonian religious customs when they celebrate Christmas with feasting, lighted candles, holly, and mistletoe.',
      },
      {
        ref: 'SDP 55.2',
        names: 'Babylon',
        text: 'The influence of Babylon in educational lines was no less marked than her influence in government and religion, and the educational root of the',
      },
      {
        ref: 'SDP 56.1',
        names: 'Babylon',
        text: 'Seeds of truth had been planted in Babylon.',
      },
      {
        ref: 'SDP 56.2',
        names: 'Babylonian',
        text: 'We should watch and guard against the evils which spring from the Babylonian root.',
      },
      {
        ref: 'SDP 57.1',
        names: 'Babylon',
        text: 'kingdom with pride and satisfaction, exclaimed, “Is not this great Babylon, that I have built for the house of the kingdom by the might',
      },
      {
        ref: 'SDP 60.1',
        names: 'Babylonian',
        text: 'The history of the Babylonian nation reveals to the one who searches for hidden principles, all that is necessary in order to understand the',
      },
      {
        ref: 'SDP 61.1',
        names: 'Babylon',
        text: 'Wisdom was given to the people of Babylon, the holy Watcher protected the king on his throne, and God gave power to the ruler in battle, making him a conqueror.',
      },
      {
        ref: 'SDP 61.2',
        names: 'Babylon',
        text: 'Had Babylon taken the proffered help, she would, in spite of all the power of Satan as prince of this world, have linked her',
      },
      {
        ref: 'SDP 61.3',
        names: 'Babylon',
        text: 'Babylon is an object lesson to the nations which are in existence to-day.',
      },
      {
        ref: 'SDP 62.2',
        names: 'Babylon',
        text: 'The study of the book of Daniel demands, therefore, that we take time to trace the history of Babylon as a nation.',
      },
      {
        ref: 'SDP 63.1',
        names: 'Babylon',
        text: 'The Jewish ex-ruler was given clothing and a king’s provisions, and exalted above other kings in Babylon all the remainder of his days.',
      },
      {
        ref: 'SDP 63.2',
        names: 'Babylonian',
        text: 'Evil-merodach had been raised in the Babylonian court, and had known of the Jews and their history from his youth up.',
      },
      {
        ref: 'SDP 64.1',
        names: 'Babylon',
        text: 'at Shushan, the capital of Elam, some distance east of Babylon, and it was at that place that he saw the vision which the',
      },
      {
        ref: 'SDP 64.2',
        names: 'Babylon',
        text: 'tongue, and people, there will be some souls from ancient Babylon, who, having heard the proclamation of the message, separated from her sins, and',
      },
      {
        ref: 'SDP 64.4',
        names: 'Babylon',
        text: 'On going into Babylon they had been instructed by the Lord to build houses and plant vineyards, to marry and increase in numbers, and',
      },
      {
        ref: 'SDP 65.2',
        names: 'Babylonian',
        text: 'destruction of those upon whom was found the mark of Babylonian worship.',
      },
      {
        ref: 'SDP 66.1',
        names: 'Babylon',
        text: 'Those whom he could not use when granted peace and prosperity and a city of their own, he used when slaves under the iron heel of Babylon.',
      },
      {
        ref: 'SDP 67.1',
        names: 'Babylonian',
        text: 'prepare to leave, for the army came also, and the Babylonian and Medo-Persian forces met in open battle.',
      },
      {
        ref: 'SDP 67.2',
        names: 'Babylon',
        text: 'Those who were now in Babylon must live or die with the Babylonians, except God stay the hand of the destroyer.',
      },
      {
        ref: 'SDP 68.1',
        names: 'Babylon',
        text: 'In the dens of Babylon, men steeped in vice continued their wild orgies; in the palace halls Belshazzar feasted with a thousand of his lords.',
      },
      {
        ref: 'SDP 69.1',
        names: 'Chaldean',
        text: 'The Chaldean astrologers and soothsayers were called, but the writing was meaningless to them.',
      },
      {
        ref: 'SDP 69.2',
        names: 'Babylon',
        text: 'But however strong she might seem, God had said, “Though Babylon should mount up to heaven, and though she should fortify the height of',
      },
      {
        ref: 'SDP 69.3',
        names: 'Babylon',
        text: 'But this was a lesson which the rulers of Babylon had not yet learned.',
      },
      {
        ref: 'SDP 70.2',
        names: 'Chaldeans',
        text: 'As the Chaldeans were unable to read the writing on the wall, the king’s terror increased.',
      },
      {
        ref: 'SDP 70.4',
        names: 'Babylonian',
        text: 'Nebuchadnezzar had called him Belteshazzar, in honor of the Babylonian god Bel, but to the last this Hebrew, who knew the Lord, remained true',
      },
      {
        ref: 'SDP 73.3',
        names: 'Babylonian',
        text: 'God gave the Babylonian monarchs, and through them the entire kingdom, an abundance of time to accept him.',
      },
      {
        ref: 'SDP 74.2',
        names: 'Babylonians',
        text: 'In their reckless feeling of security, the Babylonians had left open the gates in the walls which lined the river-banks inside the city.',
      },
      {
        ref: 'SDP 74.3',
        names: 'Babylon',
        text: 'Soon one post was running to “meet another, and one messenger to meet another, to show the king of Babylon that his city is taken at one end.”',
      },
      {
        ref: 'SDP 75.2',
        names: 'Babylon',
        text: 'This left Daniel sole ruler in Babylon.',
      },
      {
        ref: 'SDP 75.4',
        names: 'Babylon',
        text: 'Elam had revolted from Babylon, in fulfillment of the prophecy of Jeremiah.',
      },
      {
        ref: 'SDP 76.2',
        names: 'Babylon',
        text: 'Nations to-day are repeating the history of the last years of the kingdom of Babylon.',
      },
      {
        ref: 'SDP 77.1',
        names: 'Babylon',
        text: 'The first five chapters of the book of Daniel relate the history of the kingdom of Babylon.',
      },
      {
        ref: 'SDP 78.1',
        names: 'Babylon',
        text: 'The Persians at the time of the overthrow of Babylon were physically strong and rugged, due in great measure to the simplicity of their habits and their temperance in eating.',
      },
      {
        ref: 'SDP 79.1',
        names: 'Babylonians',
        text: 'He fulfilled his duties under the Medes just as faithfully as under the Babylonians.',
      },
      {
        ref: 'SDP 80.1',
        names: 'Babylon',
        text: 'They are the off-shoots from that same root of Babylon, and by studying the iniquity of to-day, we can know the sins against which Daniel had to stand.',
      },
      {
        ref: 'SDP 81.1',
        names: 'Babylon',
        text: 'the senate and outside the senate, is the history of Babylon, for Rome was one of the governments which were built upon Babylonian principles.',
      },
      {
        ref: 'SDP 82.3',
        names: 'Babylon',
        text: 'The heart of God was drawn toward Babylon.',
      },
      {
        ref: 'SDP 88.1',
        names: 'Babylon',
        text: 'The first half of the book of Daniel deals with questions pertaining particularly to the kingdom of Babylon as it existed in the days of the prophet.',
      },
      {
        ref: 'SDP 88.2',
        names: 'Babylon',
        text: 'By a continuous chain of events, the prophet gives the history from the days of Babylon to the great investigative judgment, which is the central theme of the chapter.',
      },
      {
        ref: 'SDP 90.1',
        names: 'Babylon',
        text: 'Babylon, the first of these kingdoms, was represented to Nebuchadnezzar as the golden head of the great image.',
      },
      {
        ref: 'SDP 90.2',
        names: 'Babylon',
        text: 'This is Babylon as Habakkuk saw it.',
      },
      {
        ref: 'SDP 91.1',
        names: 'Babylon',
        text: 'The prophet Habakkuk gives the reason for this sudden weakening of the mighty power of Babylon.',
      },
      {
        ref: 'SDP 91.2',
        names: 'Babylonian',
        text: 'Darius the Mede took the Babylonian kingdom, and ruled for a short time.',
      },
      {
        ref: 'SDP 93.1',
        names: 'Babylon',
        text: 'The same truth was represented in chapter four when the tree representing Babylon was cut down, but the roots remained in the ground.',
      },
      {
        ref: 'SDP 93.2',
        names: 'Babylon',
        text: 'Rome in religion renewed all the religious errors of Babylon, and in education she followed in the footsteps of her great mother.',
      },
      {
        ref: 'SDP 94.1',
        names: 'Babylon',
        text: 'To Babylon God sent his people, the Jews, to scatter the truths of his kingdom and lead men to repentance.',
      },
      {
        ref: 'SDP 95.3',
        names: 'Babylon',
        text: 'those pagan principles which had lived since the days of Babylon took the name and outward form of Christianity, the power which bore sway',
      },
      {
        ref: 'SDP 96.1',
        names: 'Babylon',
        text: 'The little horn had all the power of Babylon.',
      },
      {
        ref: 'SDP 102.2',
        names: 'Babylon',
        text: 'Babylon fell because she imputed her power unto the gods.',
      },
      {
        ref: 'SDP 104.1',
        names: 'Babylon',
        text: 'Wickedness increased in the kingdom of Babylon, and no reverence whatever was shown for God or his people.',
      },
      {
        ref: 'SDP 107.1',
        names: 'Babylon',
        text: 'been a rod in the hand of God to overthrow Babylon in its wickedness, repeated her sins, and in turn met the same fate.',
      },
      {
        ref: 'SDP 113.1',
        names: 'Babylon',
        text: 'very ones who were at that time in bondage to Babylon, would be called to suffer these things.',
      },
      {
        ref: 'SDP 116.2',
        names: 'Babylon',
        text: 'have built river walls exceeding the height of those of Babylon, to keep men away from the waters and to break the influence of',
      },
      {
        ref: 'SDP 118.1',
        names: 'Babylon',
        text: 'In the meantime he had been called from Shushan into Babylon and into the king’s court to interpret the strange writing on the wall.',
      },
      {
        ref: 'SDP 119.1',
        names: 'Babylon',
        text: '“These nations shall serve the king of Babylon seventy years.',
      },
      {
        ref: 'SDP 119.2',
        names: 'Babylon',
        text: 'Some who were in Babylon were careless and indifferent concerning the truth of God.',
      },
      {
        ref: 'SDP 124.1',
        names: 'Babylonish captivity',
        text: 'Long before the Babylonish captivity began, the prophet Isaiah 44:28 wrote of Cyrus, “He is my shepherd, and shall perform all my pleasure; even',
      },
      {
        ref: 'SDP 124.3',
        names: 'Babylon',
        text: 'Then it was that every Jew in Babylon was at liberty to return to Palestine.',
      },
      {
        ref: 'SDP 125.1',
        names: 'Babylon',
        text: 'Daniel watched with anxiety the preparations which were made to depart, and at the end of the first year scarcely fifty thousand had journeyed from Babylon to Jerusalem.',
      },
      {
        ref: 'SDP 125.3',
        names: 'Babylon',
        text: 'The vessels taken from the temple to Babylon by Nebuchadnezzar were returned to the leaders of the Jews, who carried them back to Jerusalem.',
      },
      {
        ref: 'SDP 126.1',
        names: 'Babylon',
        text: 'it allowed the taking of a free-will offering from all Babylon for the cause at Jerusalem; (3) it proclaimed perfect freedom to follow the',
      },
      {
        ref: 'SDP 127.1',
        names: 'Babylon',
        text: 'issued, Nehemiah, who was a cupbearer for the king in Babylon, was mourning over the troubles in Jerusalem, and in answer to his petition',
      },
      {
        ref: 'SDP 127.2',
        names: 'Babylon',
        text: 'The nation was scarcely from under the hands of Babylon till the people held their own brethren as slaves because of debt.',
      },
      {
        ref: 'SDP 154.2',
        names: 'Babylon',
        text: 'The sins of Babylon dazzled the eyes of the Jews who beheld them, and the voice of their God was but faintly heard.',
      },
      {
        ref: 'SDP 155.1',
        names: 'Babylon',
        text: 'be that his people-the Jews-would cling to the sins of Babylon until they were overtaken by the persecutions described as belonging to the latter',
      },
      {
        ref: 'SDP 161.1',
        names: 'Babylonian',
        text: 'The angel began with the history of the Persian kingdom, for at the time of the vision the Babylonian monarchy was entirely gone.',
      },
      {
        ref: 'SDP 161.3',
        names: 'Babylon',
        text: '162 time was ripe for Israel’s deliverance from the bondage of Babylon.',
      },
      {
        ref: 'SDP 163.1',
        names: 'Babylon',
        text: 'When it is remembered that Babylon was the personification of all vileness; that injustice and oppression abounded, and that the decree of Cyrus was',
      },
      {
        ref: 'SDP 163.2',
        names: 'Babylon',
        text: 'One reason why the Jews were slow about withdrawing from ancient Babylon was because the children and youth had been neglected during the seventy years’ captivity.',
      },
      {
        ref: 'SDP 163.3',
        names: 'Chaldean',
        text: 'This opportunity was offered in the first days of the captivity, when Nebuchadnezzar was witness to the fact that all the Chaldean learning was not worth one',
      },
      {
        ref: 'SDP 164.1',
        names: 'Babylon',
        text: 'and there was little influence exerted to bring others from Babylon.',
      },
      {
        ref: 'SDP 164.2',
        names: 'Babylon',
        text: 'The Jews were still at liberty to leave Babylon, but such a time of national quiet was not conducive to great activity on their',
      },
      {
        ref: 'SDP 166.2',
        names: 'Babylon',
        text: 'This is the way he worked: In the city of Babylon, six of the chief men of the empire suspected that the reigning king',
      },
      {
        ref: 'SDP 167.3',
        names: 'Babylon',
        text: 'The warnings of Jeremiah were still heard: “Flee out of the midst of Babylon, and deliver',
      },
      {
        ref: 'SDP 168.2',
        names: 'Babylon',
        text: 'Deliver thyself, O Zion, that dwellest with the daughter of Babylon.”',
      },
      {
        ref: 'SDP 169.3',
        names: 'Babylon',
        text: 'If we had lived in Babylon in the days of Darius, would he have hearkened?',
      },
      {
        ref: 'SDP 170.1',
        names: 'Babylon',
        text: 'king of Persia; and had the Jews come out of Babylon, and followed where God would have led, such would have been the history',
      },
      {
        ref: 'SDP 170.3',
        names: 'Babylon',
        text: '171 of the acts of this king with reference to the people of God who were still living in the kingdom of Babylon, over which Xerxes was sole monarch.',
      },
      {
        ref: 'SDP 171.1',
        names: 'Babylon',
        text: 'Truly Medo-Persia was the daughter of Babylon.',
      },
      {
        ref: 'SDP 173.1',
        names: 'Babylon',
        text: 'So Israel was given forty years in Babylon while angels held the winds of strife.',
      },
      {
        ref: 'SDP 175.2',
        names: 'Babylon',
        text: 'will find a people situated as were the Jews in Babylon; it will find others who have withdrawn from Babylon, and as the enemy',
      },
      {
        ref: 'SDP 176.3',
        names: 'Babylon',
        text: 'It was not until the twentieth year of Artaxerxes, after Ezra had labored for Israel thirteen years, that Nehemiah came from Babylon and stirred the people into activity.',
      },
      {
        ref: 'SDP 177.1',
        names: 'Babylon',
        text: 'A remnant was saved from Babylon, but it was only a remnant; and that remnant, after years of struggling and much halting, was as a brand snatched from the burning.',
      },
      {
        ref: 'SDP 179.3',
        names: 'Babylon',
        text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SDP 180.1',
        names: 'Babylon',
        text: 'Medo-Persia was a daughter of Babylon, and she played the harlot also; that is, she partook of the sins of Babylon, and departed from the living God.',
      },
      {
        ref: 'SDP 180.2',
        names: 'Babylon',
        text: 'people, and while her part differed from the dealings of Babylon with that same people, so the Greek nation was called of God to',
      },
      {
        ref: 'SDP 181.2',
        names: 'Babylon',
        text: '182 The gross idolatry of Babylon and Egypt was replaced in Greece by a more refined worship, if there can be said to be degrees of refinement in licentiousness.',
      },
      {
        ref: 'SDP 184.1',
        names: 'Babylon',
        text: 'Babylon enslaved the bodies of God’s people, Medo-Persia made laws to slay them, but Greece captured their minds, and enslaved them to her ideas.',
      },
      {
        ref: 'SDP 187.1',
        names: 'Babylon',
        text: 'a choice—a fit consummation of all Greek teaching—was met at Babylon when the king, at his very prime, laid down and died with no',
      },
      {
        ref: 'SDP 189.2',
        names: 'Babylon',
        text: 'It might seem to the casual observer that Greece was not in reality a ruling power in the sense that Babylon and Medo-Persia were universal monarchies.',
      },
      {
        ref: 'SDP 190.2',
        names: 'Babylon',
        text: '191 When the Jews returned from Babylon, they were strongly tinctured with Babylonian ideas of education and religion.',
      },
      {
        ref: 'SDP 195.1',
        names: 'Babylon',
        text: 'He not only invaded Syria, but went to Babylon, where he found some of the Egyptian gods and molten images which Cambyses had captured during his war in Egypt.',
      },
      {
        ref: 'SDP 198.1',
        names: 'Babylon',
        text: 'the idols of Egypt, nor drink of the wines of Babylon, but if he is entrapped by the more pleasing sophistries of Greece, his',
      },
      {
        ref: 'SDP 201.2',
        names: 'Babylon',
        text: 'Babylon was an example of Satan’s power to establish a religion which counterfeited the heavenly worship.',
      },
      {
        ref: 'SDP 202.1',
        names: 'Babylon',
        text: 'When Babylon was overthrown and Medo-Persia was no more, Greece lived on in the minds of men.',
      },
      {
        ref: 'SDP 202.2',
        names: 'Babylon',
        text: 'was united the false system of the religion of ancient Babylon, the governmental tyranny of Medo-Persia, and the mixture of good and evil in',
      },
      {
        ref: 'SDP 202.3',
        names: 'Babylon',
        text: 'That was before the days of Nebuchadnezzar and the glories of Babylon.',
      },
      {
        ref: 'SDP 203.1',
        names: 'Babylon',
        text: 'the arch-enemy had failed to carry in the history of Babylon, Medo-Persia, and Greece, he now attempted with redoubled vigor to thwart the plans',
      },
      {
        ref: 'SDP 216.2',
        names: 'Babylon',
        text: 'In Babylon he had sought to make men drunk with idolatry; working through Medo-Persia he had hoped to slay those who were faithful to',
      },
      {
        ref: 'SDP 221.1',
        names: 'Babylon',
        text: 'Babylon, Persia, Greece, and Rome had attempted the overthrow of truth, but there had been a constantly increasing grandeur in place of defeat.',
      },
      {
        ref: 'SDP 228.1',
        names: 'Babylon',
        text: 'That is, future history must deal with church and state, not with kingdoms such as Babylon, Medo-Persia, and Greece.',
      },
      {
        ref: 'SDP 235.2',
        names: 'Babylon',
        text: 'The fully developed papacy was not the work of one nor of two years any more than the universal power of Babylon, Medo-Persia, or Greece was an immediate acquisition.',
      },
      {
        ref: 'SDP 237.2',
        names: 'Babylonian',
        text: 'It was Egyptian or Babylonian bondage for the Christian church.',
      },
      {
        ref: 'SDP 238.2',
        names: 'Babylon',
        text: 'Red Sea on dry land, was marvelous; the deliverance from Babylon was a wonder in the eyes of the world; but the birth of',
      },
      {
        ref: 'SDP 240.1',
        names: 'Babylon',
        text: 'Jews when they were granted an opportunity to return from Babylon to Jerusalem.',
      },
      {
        ref: 'SDP 248.2',
        names: 'Babylon',
        text: 'The fate of Babylon, Medo-Persia, Greece, and Rome is recorded for the edification',
      },
      {
        ref: 'SDP 251.2',
        names: 'Babylon',
        text: 'From Babylon to the end of time a golden stream connected heaven and earth, as if the heavens were open and the dove of peace were descending.',
      },
      {
        ref: 'SDP 261.4',
        names: 'Babylon',
        text: 'faith which separates every family from the culture of Egypt, Babylon, and Greece, and instead turns the hearts of parents to their children, binding',
      },
      {
        ref: 'SDP 264.3',
        names: 'Babylon',
        text: 'He slept with his fathers, after more than seventy years of faithful service in the courts of Babylon and Shushan.',
      },
      {
        ref: 'SSP 12.3',
        names: 'Babylon',
        text: 'From his own day, when Babylon bore universal sway, until nations should be no more, Daniel was shown the world’s history.',
      },
      {
        ref: 'SSP 14.1',
        names: 'Chaldea',
        text: 'The Hebrew prophet Daniel, was in the schools of Chaldea three years, during which time God revealed to the wise men of Babylon the',
      },
      {
        ref: 'SSP 148.2',
        names: 'Babylonian',
        text: 'This lesson was taught by Nebuchadnezzar, the Babylonian monarch.',
      },
      {
        ref: 'SSP 184.2',
        names: 'Babylonish captivity',
        text: 'The bondage in Egypt was revealed to Abraham; it was also plainly prophesied that the Babylonish captivity would continue seventy years.',
      },
      {
        ref: 'SSP 225.1',
        names: 'Babylon',
        text: '226 of them in the order of their existence, were Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SSP 240.1',
        names: 'Babylon',
        text: '241 of Babylon, Persia and Greece, in the once free and liberty loving America, will be the complete healing of the deadly wound.',
      },
      {
        ref: 'SSP 244.3',
        names: 'Babylon',
        text: 'when surrounded on all sides by the concentrated iniquity of Babylon, Persia, Greece, and Rome.',
      },
      {
        ref: 'SSP 253.1',
        names: 'Babylonian',
        text: 'In the time of Babylonian supremacy it was the avowed object of Satan to hide the everlasting Gospel beneath a flood of false worship',
      },
      {
        ref: 'SSP 257.2',
        names: 'Babylon',
        text: 'Babylon, the universal kingdom which offered the worship of idols for the worship of Jehovah, is used by the Spirit to symbolize the churches',
      },
      {
        ref: 'SSP 288.3',
        names: 'Babylon',
        text: 'Babylon, the nation of the earth which has long made nations drunk with the wine of her fornication, comes in remembrance before God in',
      },
      {
        ref: 'SSP 291.1',
        names: 'Babylon',
        text: 'The picture is that of the orgies of ancient Babylon or the mysteries of Greece.',
      },
      {
        ref: 'SSP 295.1',
        names: 'Babylon',
        text: 'This was true in all the heathen kingdoms, Babylon, Persia, Greece, and Rome, until after the birth of Christ.',
      },
      {
        ref: 'SSP 296.2',
        names: 'Babylon',
        text: 'Henceforth lordly Rome, which, like Babylon of old, had prided itself upon the fact that it was the master of the world, was guided and controlled by a prostitute woman.',
      },
      {
        ref: 'SSP 301.2',
        names: 'Babylon',
        text: 'completion, he built, sixteen hundred years later, the city of Babylon, which became the capital of the world.',
      },
      {
        ref: 'SSP 301.3',
        names: 'Babylon',
        text: 'The sins of Babylon are almost beyond number; but some are pointed out with distinctness by the spirit of inspiration.',
      },
      {
        ref: 'SSP 302.1',
        names: 'Babylon',
        text: 'The city of Babylon was called the golden',
      },
      {
        ref: 'SSP 303.1',
        names: 'Babylon',
        text: 'complete ruin, and travellers to-day corroborate the words of Isaiah, “Babylon, the glory of kingdoms, the beauty of the Chaldees’ excellency, shall be as',
      },
      {
        ref: 'SSP 304.1',
        names: 'Babylon',
        text: 'This was literally fulfilled in the earthly kingdom, Babylon; and it is placed on record in the inspired Word, that men may there read',
      },
      {
        ref: 'SSP 304.2',
        names: 'Babylon',
        text: 'Moreover, to Jeremiah was given a message from God for Babylon, which he wrote out, and sent by the hand of the chief chamberlain',
      },
      {
        ref: 'SSP 304.3',
        names: 'Babylon',
        text: '305 shows the repetition of the sins of the city Babylon, as the church entered the Middle Ages.',
      },
      {
        ref: 'SSP 306.2',
        names: 'Babylon',
        text: 'The messages sent to Babylon, the city, concerning its overthrow, were repeated to Rome in the person of the martyrs.',
      },
      {
        ref: 'SSP 309.2',
        names: 'Babylon the city',
        text: 'As Babylon the city, became the home of the bittern and the owl, birds of prey, so Babylon the church, takes the spirit of',
      },
      {
        ref: 'SSP 309.3',
        names: 'Babylon',
        text: '310 the sins of Babylon, and some even of the kings of the earth repent.',
      },
      {
        ref: 'SSP 311.1',
        names: 'Babylon',
        text: 'so angels will hurry the sincere and true-hearted out of Babylon, for her destruction cometh like the burning of Sodom.',
      },
      {
        ref: 'SSP 311.2',
        names: 'Babylon',
        text: 'To the Jews in Babylon, the same call was given and those who were true to Jehovah, fled to the mountains, that they might',
      },
      {
        ref: 'SSP 313.1',
        names: 'Babylon',
        text: 'As the ancient city of Babylon was overthrown because she forsook the way of life, so modern Babylon dies.',
      },
      {
        ref: 'SSP 313.2',
        names: 'Babylon',
        text: 'The story of Babylon the city, and again of Babylon the church, is the picture divinely given of a worldly life under the dominion',
      },
      {
        ref: 'SSP 330.2',
        names: 'Babylon',
        text: 'I will mention Egypt and Babylon among those who acknowledge Me.',
      },
      {
        ref: 'SSTR 1.1',
        names: 'Babylonian',
        text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
      },
      {
        ref: 'PREX2 132.1',
        names: 'Babylonian',
        text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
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
        ref: 'DAR 28.1',
        names: 'Bel',
        text: 'given to Daniel, signified keeper of the hid treasures of Bel; Shadrach, inspiration of the sun (which the Chaldeans worshiped); Meshach, of the goddess',
      },
      {
        ref: 'DAR 46.2',
        names: 'temple of Belus',
        text: 'terrace, till they equaled in hight the walls themselves, its temple of Belus, three miles in circumference, its two royal palaces, one three and',
      },
      {
        ref: 'DAR 51.2',
        names: 'temple of Belus',
        text: 'Xerxes, on his return from Greece, plundered the temple of Belus of its immense wealth, and then laid the lofty structure in ruins.',
      },
      {
        ref: 'SDP 52.1',
        names: 'Bel',
        text: 'was known as Belteshazzar, a son of the heathen god Bel, but Daniel himself always retained his own Hebrew name.',
      },
      {
        ref: 'SDP 68.1',
        names: 'Bel',
        text: 'The golden cup filled with wine was raised and the blessing of Bel invoked, but it never reached the lips of the half-intoxicated king.',
      },
      {
        ref: 'SDP 70.4',
        names: 'Bel',
        text: 'had called him Belteshazzar, in honor of the Babylonian god Bel, but to the last this Hebrew, who knew the Lord, remained true to',
      },
    ],
    context:
      "Bel, meaning lord, was the title of Marduk, the chief god of Babylon. His great temple Esagila stood in the city, with the seven-stage ziggurat Etemenanki beside it, which Herodotus calls the temple of Belus and which many have linked with the tower of Babel. Each new year the king took the hand of Bel's statue in a festival that renewed his right to rule. Nebuchadnezzar's inscriptions name Marduk as his lord.",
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
        ref: 'DAR 253.2',
        names: 'Carthage',
        text: 'of escape, fled in their ships, and took refuge in Carthage, and in the islands of the Ionian and Aegean Seas.',
      },
      {
        ref: 'DAR 253.3',
        names: 'Carthage',
        text: 'Was ever a naval warfare, with Carthage as a base of operations, waged against the Roman empire?',
      },
      {
        ref: 'DAR 458.1',
        names: 'Carthage',
        text: 'From the port of Carthage he repeatedly made piratical sallies, and preyed on the Roman commerce, and waged war with that empire.',
      },
      {
        ref: 'DAR 459.1',
        names: 'Carthage',
        text: 'year they equipped a formidable navy in the port of Carthage, and Genseric himself, though at a very advanced age, still commanded in person',
      },
      {
        ref: 'DAR 459.5',
        names: 'Carthage',
        text: 'The fleet that sailed from Constantinople to Carthage consisted 460 of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded',
        cites: 'Gibbon',
      },
      {
        ref: 'SDP 204.3',
        names: 'Carthage',
        text: 'Carthage, a rival city on the south of the Mediterranean, was the first point of attack, and for one hundred years Rome fought for supremacy.',
      },
      {
        ref: 'SDP 205.1',
        names: 'Carthage',
        text: 'During the years when Rome hovered over Carthage, like an eagle ready to descend upon its prey, she was also carrying on wars of aggression in other directions.',
      },
      {
        ref: 'SDP 231.2',
        names: 'Carthage',
        text: 'Belisarius was hastened in his march toward Carthage by enemies of Gelimer and friends of the Catholic creed.',
      },
      {
        ref: 'SSP 51.1',
        names: 'Carthage',
        text: 'In illustration of this spirit, history gives the details of the execution of Cyprian, bishop of Carthage.',
      },
      {
        ref: 'SSP 151.1',
        names: 'Carthage',
        text: 'A few years later, they were sole possessors of Carthage and northern Africa.',
        cites: 'Appian',
      },
      {
        ref: 'SSP 154.1',
        names: 'Carthage',
        text: 'The Roman army stood under the walls of Carthage.',
      },
      {
        ref: 'SSTR 12.2',
        names: 'Carthage',
        text: 'year they equipped a formidable navy in the port of Carthage; and Genseric himself, though in a very advanced age, still commanded in person',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 13.2',
        names: 'Carthage',
        text: 'The fleet that sailed from Constantinople to Carthage, consisted of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded one hundred thousand men.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 24.1',
        names: 'Carthage',
        text: 'court of Rome to the shores of Africa, and transforming Carthage into another Constantinople.',
      },
      {
        ref: 'PREX2 143.3',
        names: 'Carthage',
        text: 'year they equipped a formidable navy in the port of Carthage; and Genseric himself, though in a very advanced age, still commanded in person',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 144.2',
        names: 'Carthage',
        text: 'The fleet that sailed from Constantinople to Carthage, consisted of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded one hundred thousand men.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 155.1',
        names: 'Carthage',
        text: 'court of Rome to the shores of Africa, and transforming Carthage into another Constantinople.',
      },
      {
        ref: 'SOT1 240.4',
        names: 'Carthage',
        text: 'And Carthage was at length (in the year 439) surprised by the Vandals, five hundred and eighty years after the destruction of the city and republic by the younger Scipio.†',
        dated: {
          words: '439',
          year: {
            year: 439,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SOT1 241.2',
        names: 'Carthage',
        text: 'six centuries, the fleet that issued from the port of Carthage, again claimed the empire of the Mediterranean.',
      },
      {
        ref: 'SOT1 242.2',
        names: 'Carthage',
        text: 'licentiousness of Vandals and Moors, whose blind passions revenged the injuries of Carthage.',
      },
      {
        ref: 'SOT1 242.5',
        names: 'Carthage',
        text: 'year they equipped a formidable navy in the port of Carthage; and Genseric himself, though in a very advanced age, still commanded in person',
      },
      {
        ref: 'SOT1 243.5',
        names: 'Carthage',
        text: 'The fleet that sailed from Constantinople to Carthage consisted of eleven hundred and thirteen ships, and the number of soldiers and mariners exceeded one hundred thousand men.',
      },
      {
        ref: 'SOT1 258.3',
        names: 'Carthage',
        text: 'court of Rome to the shores of Africa, and transforming Carthage into another Constantinople.',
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
        ref: 'DAR 147.3',
        names: 'AEgeadae',
        text: 'two hundred years before the time of Daniel, were called AEgeadae, the goats’ people;” the origin of which name he explains, according to heathen',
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
        ref: 'SDP 182.2',
        names: 'Delphi',
        text: 'a rent in a rock over which the temple of Delphi was built.',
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
        ref: 'DAR 45.2',
        names: 'Rome',
        text: 'Thus Babylon never conquered Grecia or Rome; but Rome was founded before Babylon had risen to the zenith of its power.',
      },
      {
        ref: 'DAR 56.3',
        names: 'Rome',
        text: 'One kingdom did this, and one only, and that was Rome.',
      },
      {
        ref: 'DAR 56.4',
        names: 'Rome',
        text: 'their kings, were successively broken by the iron monarchy of Rome.”',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 57.2',
        names: 'Romans',
        text: '“The empire of the Romans filled the world.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 57.5',
        names: 'Rome',
        text: 'Rome, before its division into ten kingdoms, lost that iron tenacity which it possessed to a superlative degree during the first centuries of its career.',
      },
      {
        ref: 'DAR 57.6',
        names: 'Roman',
        text: 'The question therefore naturally arises, Do the ten toes of the image represent the ten final divisions of the Roman empire?',
      },
      {
        ref: 'DAR 59.2',
        names: 'Rome',
        text: 'And Rome did the same.',
      },
      {
        ref: 'DAR 59.3',
        names: 'Roman',
        text: 'And this we find in the Roman kingdom, and in it alone.',
      },
      {
        ref: 'DAR 60.1',
        names: 'Rome',
        text: 'It can easily be seen how fatal to this theory is the admission that the fourth empire is Rome.',
      },
      {
        ref: 'DAR 62.2',
        names: 'Roman',
        text: 'From this digression we return to the inquiry, Do the toes represent the ten divisions of the Roman empire?',
      },
      {
        ref: 'DAR 62.3',
        names: 'Rome',
        text: 'The ten horns, beyond controversy, represent the ten kingdoms into which Rome was divided.',
      },
      {
        ref: 'DAR 63.1',
        names: 'Roman',
        text: 'the beginning of this work of the dismemberment of the Roman empire earlier than A. D. 351, and none assign its close to a',
        dated: {
          words: 'A. D. 351',
          year: {
            year: 351,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 63.2',
        names: 'Rome',
        text: 'image denote the ten kingdoms, we are sometimes reminded that Rome, before its division into ten kingdoms, was divided into two parts, the Western',
      },
      {
        ref: 'DAR 63.3',
        names: 'Rome',
        text: 'But if the toes do indicate division at all, it can be nothing but the division of Rome into ten parts.',
      },
      {
        ref: 'DAR 64.1',
        names: 'Roman',
        text: 'legs of the image do signify the separation of the Roman empire into its eastern and western divisions.',
      },
      {
        ref: 'DAR 64.2',
        names: 'Rome',
        text: 'The two legs of iron symbolize Rome, not merely during its closing years, but from the very beginning of its existence as a nation',
      },
      {
        ref: 'DAR 64.3',
        names: 'Rome',
        text: 'great parts is denoted by the other symbols under which Rome is represented in the book of Daniel; namely, the great and terrible beast',
      },
      {
        ref: 'DAR 65.1',
        names: 'Roman',
        text: 'are not, therefore, to look for the divisions of the Roman empire in the territory formerly occupied by Babylon, or Persia, or Grecia, but',
      },
      {
        ref: 'DAR 66.1',
        names: 'Rome',
        text: 'When Rome fell, such possibilities forever passed away.',
      },
      {
        ref: 'DAR 69.2',
        names: 'Roman',
        text: 'by verses 41-43 this side of the division of the Roman empire into ten kingdoms; which division was accomplished, as already noticed, between 351',
      },
      {
        ref: 'DAR 70.1',
        names: 'fourth kingdom',
        text: 'The fourth kingdom is first destroyed, the fragments are removed, the territory is cleared, and then the fifth is established as a succeeding kingdom in the order of time.',
      },
      {
        ref: 'DAR 72.2',
        names: 'fourth kingdom',
        text: 'it is all now concentrated in the divisions of the fourth kingdom; but the others, in location and substance, though without dominion, are still',
      },
      {
        ref: 'DAR 73.2',
        names: 'Roman',
        text: '“So it is, and has been, respecting the ten kingdoms of Europe once under the Roman scepter.',
      },
      {
        ref: 'DAR 74.2',
        names: 'Roman',
        text: '“It is certain that the Roman empire was divided into ten kingdoms; and though they might be sometimes more and sometimes fewer, yet they',
        cites: 'Scott',
      },
      {
        ref: 'DAR 113.4',
        names: 'fourth beast',
        text: 'And further, in the explanation in verse 23, the angel said, “The fourth beast shall be the fourth kingdom upon the earth.”',
      },
      {
        ref: 'DAR 118.2',
        names: 'Rome',
        text: 'Under chapter 2:40 are given some reasons for supposing this power to be Rome.',
      },
      {
        ref: 'DAR 121.5',
        names: 'Rome',
        text: 'So of the Persian kingdom in respect to Grecia, and of Grecia in respect to Rome.',
      },
      {
        ref: 'DAR 124.2',
        names: 'fourth beast',
        text: 'But he was astonished at this fourth beast, so unnatural and dreadful; for the further we come down the stream of time, the further',
      },
      {
        ref: 'DAR 125.2',
        names: 'Rome',
        text: 'The rise of the ten horns, or the division of Rome into ten kingdoms, between the years A. D. 351 and 483, has already been noticed.',
        dated: {
          words: 'A. D. 351',
          year: {
            year: 351,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 126.2',
        names: 'fourth beast',
        text: 'We have here further particulars respecting the fourth beast and the little horn.',
      },
      {
        ref: 'DAR 126.3',
        names: 'Rome',
        text: 'Perhaps enough has already been said respecting the fourth beast (Rome) and the ten horns, or ten kingdoms, which arose therefrom.',
      },
      {
        ref: 'DAR 127.1',
        names: 'Rome',
        text: 'and for the first few centuries of the Christian era, Rome was the largest, richest, and most powerful city in the world.',
      },
      {
        ref: 'DAR 127.2',
        names: 'Roman',
        text: 'The bishops in the different parts of the Roman empire felt a pleasure in yielding to the bishop of Rome some portion of that',
      },
      {
        ref: 'DAR 128.1',
        names: 'Rome',
        text: 'check the influence of the Catholics; and the possession of Rome and Italy by a people of the Arian persuasion, would be fatal to',
      },
      {
        ref: 'DAR 128.2',
        names: 'Roman',
        text: 'the confusion that existed on the breaking up of the Roman empire, and the imperfect accounts of the transactions which occurred in the rise',
      },
      {
        ref: 'DAR 128.3',
        names: 'Rome',
        text: 'of Ravenna, the Lombards, and the Senate and Dukedom of Rome.',
      },
      {
        ref: 'DAR 129.3',
        names: 'Romans',
        text: 'Odoacer, the leader of the Heruli, was the first of the barbarians who reigned over the Romans.',
      },
      {
        ref: 'DAR 130.2',
        names: 'Roman',
        text: 'whole of the vast Gothic population which descended on the Roman empire, so far as it was Christian at all, held to the faith',
      },
      {
        ref: 'DAR 130.3',
        names: 'Rome',
        text: 'hostile, established a powerful sovereignty before the very gates of Rome.',
      },
      {
        ref: 'DAR 133.1',
        names: 'Rome',
        text: 'all of high treason; and truly the chief men of Rome were suspected at this very time of carrying on a treasonable correspondence with',
      },
      {
        ref: 'DAR 134.1',
        names: 'Roman',
        text: 'persecutors of the Catholics; in Sardinia and Corsica, under the Roman Episcopate, we may presume, as well as in Africa.”',
      },
      {
        ref: 'DAR 134.3',
        names: 'Rome',
        text: 'He says: “Princes whom these stormy times often shook upon their thrones, offered their protection if Rome would in its turn support them.',
      },
      {
        ref: 'DAR 135.1',
        names: 'Rome',
        text: 'The Vandals fell before the victorious arms of Belisarius in 534; and the Goths, retiring, left him in undisputed possession of Rome in 538.',
      },
      {
        ref: 'DAR 135.4',
        names: 'Roman',
        text: 'enumerations of the ten kingdoms which rose out of the Roman empire, varying the second list from the first according to the changes which',
      },
      {
        ref: 'DAR 136.3',
        names: 'Rome',
        text: 'To none can this apply so well or so fully as to the popes of Rome.',
      },
      {
        ref: 'DAR 137.2',
        names: 'Rome',
        text: 'the gospel, and opposing the corruptions of the Church of Rome.',
      },
      {
        ref: 'DAR 140.2',
        names: 'Rome',
        text: 'that the primitive Christians prayed for the continuance of imperial Rome; for they knew that when this form of government should cease, another far',
      },
      {
        ref: 'DAR 141.1',
        names: 'Rome',
        text: 'up to make room for the papacy, were driven from Rome; and this was not accomplished, as already shown, till A. D. 538.',
      },
      {
        ref: 'DAR 144.1',
        names: 'Rome',
        text: 'July 21, 1870, in the great Ecumenical Council assembled at Rome, it was deliberately decreed, by a vote of 538 against 2, that the pope was infallible.',
      },
      {
        ref: 'DAR 151.2',
        names: 'Roman',
        text: 'The first is that the “little horn” here introduced denotes the Syrian king, Antiochus Epiphanes; the second, that it denotes the Roman power.',
      },
      {
        ref: 'DAR 151.3',
        names: 'little horn',
        text: 'The little horn came out of one of the four horns of the goat.',
      },
      {
        ref: 'DAR 151.4',
        names: 'Romans',
        text: 'of the goat, until that country was conquered by the Romans, twenty-six kings ruled in succession over that territory.',
      },
      {
        ref: 'DAR 152.1',
        names: 'little horn',
        text: 'If it were proper to apply the little horn to any one of these twenty-six Syrian kings, it should certainly be applied to the',
      },
      {
        ref: 'DAR 152.2',
        names: 'Rome',
        text: 'was this very Epiphanes, his son, who was carried to Rome.',
      },
      {
        ref: 'DAR 152.3',
        names: 'Romans',
        text: 'temporary conquests in Egypt, which he immediately relinquished when the Romans took the part of Ptolemy, and commanded him to desist from his designs',
      },
      {
        ref: 'DAR 152.4',
        names: 'Romans',
        text: 'was obliged to abandon Egypt at the dictation of the Romans, to whom he paid enormous sums of money as 153 tribute.',
      },
      {
        ref: 'DAR 153.2',
        names: 'Rome',
        text: 'It will be just as easy to show that it does denote Rome.',
      },
      {
        ref: 'DAR 153.3',
        names: 'Rome',
        text: 'And in both those prophetic delineations we have found that the power which succeeded Grecia as the fourth great power, was Rome.',
      },
      {
        ref: 'DAR 153.4',
        names: 'Rome',
        text: 'But 154 seven years before this, that is, in B. C. 168, Rome had conquered Macedonia, and made that country a part of its empire.',
        dated: {
          words: 'B. C. 168',
          year: {
            year: 168,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 154.1',
        names: 'Rome',
        text: 'This was true of Rome.',
      },
      {
        ref: 'DAR 154.2',
        names: 'Rome',
        text: 'Rome conquered Syria B. C. 65, and made it a province.',
        dated: {
          words: 'B. C. 65',
          year: {
            year: 65,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 154.3',
        names: 'Romans',
        text: 'The Romans made it a province of their empire, B. C. 63, and eventually destroyed the city and the temple, and scattered the Jews',
        dated: {
          words: 'B. C. 63',
          year: {
            year: 63,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 154.4',
        names: 'Rome',
        text: 'Rome did this also.',
      },
      {
        ref: 'DAR 154.5',
        names: 'Rome',
        text: 'Rome alone did this.',
      },
      {
        ref: 'DAR 154.6',
        names: 'Rome',
        text: 'This little horn must be understood to symbolize Rome in its entire history, including its two phases, pagan and papal.',
      },
      {
        ref: 'DAR 155.1',
        names: 'Rome',
        text: 'Though conquering Rome politically, they were themselves vanquished religiously by the theology of Rome, and became the perpetrators of the same empire in another phase.',
      },
      {
        ref: 'DAR 156.1',
        names: 'Rome',
        text: 'Rome meets all the specifications of the prophecy.',
      },
      {
        ref: 'DAR 158.1',
        names: 'Rome',
        text: 'Medo-Persia was pagan; Grecia was pagan; Rome in its first phase was pagan; these all were embraced in the “daily.”',
      },
      {
        ref: 'DAR 167.3',
        names: 'Romans',
        text: 'In this more permanent form it existed, saving only the time it lay in ruins in Daniel’s day, till its final destruction by the Romans in A. D. 70.',
        dated: {
          words: 'A. D. 70',
          year: {
            year: 70,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 180.1',
        names: 'Romans',
        text: 'It was overturned again by the Medes and Persians, again by the Grecians, again by the Romans, corresponding to the three times the word is repeated by the prophet.',
      },
      {
        ref: 'DAR 181.2',
        names: 'Rome',
        text: 'Apply it to Rome, as set forth in remarks on verse 9, and all is harmonious and clear.',
      },
      {
        ref: 'DAR 181.3',
        names: 'Romans',
        text: 'No people made a more formidable appearance in warlike array than the Romans.',
      },
      {
        ref: 'DAR 181.4',
        names: 'Romans',
        text: 'At no time were the Jews more corrupt, morally, as a nation, than at the time they came under the jurisdiction of the Romans.',
      },
      {
        ref: 'DAR 182.1',
        names: 'Romans',
        text: 'The success of the Romans was owing largely to the aid of their allies, and divisions among their enemies, of which they were ever ready to take advantage.',
      },
      {
        ref: 'DAR 182.2',
        names: 'Romans',
        text: 'How full of meaning is such a description, and how applicable to the Romans!',
      },
      {
        ref: 'DAR 182.3',
        names: 'Rome',
        text: 'And Rome, finally, in the person of one of its governors, stood up against the Prince of princes, by giving sentence of death against Jesus Christ.',
      },
      {
        ref: 'DAR 189.1',
        names: 'Rome',
        text: 'But Daniel had no difficulty in understanding what the angel told him about the ram, he-goat, and little horn, the kingdoms of Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'DAR 191.2',
        names: 'little horn',
        text: 'The symbols of the ram, the he-goat, and the little horn were explained.',
      },
      {
        ref: 'DAR 194.3',
        names: 'Romans',
        text: 'to suppose that Josephus was so much afraid of the Romans that he refrained 195 from telling the world that he thought the fourth',
        cites: 'Josephus',
      },
      {
        ref: 'DAR 201.2',
        names: 'Rome',
        text: 'eras was reckoned from the building of the city of Rome — ab urbe condita, expressed by the abbreviation A. U. C., or more',
      },
      {
        ref: 'DAR 204.1',
        names: 'Roman',
        text: 'recorded in a curious and valuable passage of a respectable Roman Consul, Aurelius Cassiodorius Senator, about A. D. 514: ‘In the consulate of Tiberius',
      },
      {
        ref: 'DAR 211.2',
        names: 'Roman',
        text: '27 speaks of the soon-following destruction of Jerusalem by the Roman power; and finally of the destruction of that power itself, called in the',
      },
      {
        ref: 'DAR 213.2',
        names: 'little horn',
        text: '540; four years since the vision of the ram, he-goat, little horn, and 2300 days of chapter 8, in the third year of Belshazzar',
      },
      {
        ref: 'DAR 231.1',
        names: 'Rome',
        text: 'Henceforth the name of Rome stands upon the historic page, destined for long ages to control the affairs of the world, and exert a',
      },
      {
        ref: 'DAR 231.2',
        names: 'Rome',
        text: 'Rome spoke; and Syria and Macedonia soon found a change coming over the aspect of their dream.',
      },
      {
        ref: 'DAR 231.3',
        names: 'Romans',
        text: 'infant of his kingdom by piecemeal, Providence raised up the Romans against them, who entirely subverted the kingdoms of Philip and Antiochus, and reduced',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 232.1',
        names: 'Romans',
        text: 'The Romans being more prominently than any other people the subject of Daniel’s prophecy, their first interference in the affairs of these kingdoms is',
        cites: 'Polybius',
      },
      {
        ref: 'DAR 232.2',
        names: 'Romans',
        text: 'the south; others, to the robbers of Daniel’s people, the Romans.',
        cites: 'Polybius',
      },
      {
        ref: 'DAR 233.1',
        names: 'Roman',
        text: 'of the young king of Egypt was entrusted by the Roman Senate to M. Emilius Lepidus, who appointed Aristomenes, an old and experienced minister',
      },
      {
        ref: 'DAR 233.3',
        names: 'Romans',
        text: 'from his war with Attalus at the dictation of the Romans, took speedy steps for the recovery of Palestine and Coele-Syria from the hands',
      },
      {
        ref: 'DAR 233.5',
        names: 'Roman',
        text: 'Syria was conquered, and added to the Roman empire, when Pompey, B. C. 65, deprived Antiochus Asiaticus of his possessions, and reduced Syria to a Roman province.',
        dated: {
          words: 'B. C. 65',
          year: {
            year: 65,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 234.1',
        names: 'Rome',
        text: 'Rome became connected with the people of God, the Jews, by alliance, B. C. 161, from which date it holds a prominent place in the prophetic calendar.',
      },
      {
        ref: 'DAR 235.3',
        names: 'Rome',
        text: 'Rome had previously conquered Macedon and Thrace.',
      },
      {
        ref: 'DAR 235.4',
        names: 'Romans',
        text: 'It was provided in his will that they should marry together, and reign jointly; and because they were young, they were placed under the guardianship of the Romans.',
      },
      {
        ref: 'DAR 236.2',
        names: 'Rome',
        text: 'children under the guardianship of the senate and people of Rome, the whole authority of which was now vested in his person as consul',
      },
      {
        ref: 'DAR 236.3',
        names: 'Roman',
        text: 'Cleopatra, aware of the foible of the great Roman conqueror, judged that the beauty of her presence would be more effectual in securing judgment',
      },
      {
        ref: 'DAR 237.2',
        names: 'Rome',
        text: 'Rome had now entered into and absorbed the whole of the original kingdom of Alexander.',
      },
      {
        ref: 'DAR 238.2',
        names: 'Rome',
        text: 'Cleopatra afterward joined herself to Antony, the enemy of Augustus Caesar, and exerted her whole power against Rome.',
      },
      {
        ref: 'DAR 238.4',
        names: 'Rome',
        text: 'prediction between the victory over Pharnaces, and Caesar’s death at Rome, as brought to view in the following verse.',
      },
      {
        ref: 'DAR 239.2',
        names: 'Rome',
        text: 'Returning to Rome, the “fort of his own land,” he was made perpetual dictator; and such other powers and honors were granted him as',
      },
      {
        ref: 'DAR 239.4',
        names: 'the senate',
        text: 'Having subsequently firmly established himself in the empire, the senate conferred upon him the title of Augustus, and the other members of the Triumvirate',
      },
      {
        ref: 'DAR 240.1',
        names: 'Roman',
        text: 'He was the most exacting tax collector the Roman world had up to that time ever seen.”',
      },
      {
        ref: 'DAR 240.2',
        names: 'Rome',
        text: 'Rome reached in his days the pinnacle of its greatness and power.',
      },
      {
        ref: 'DAR 240.4',
        names: 'Roman',
        text: 'Tiberius Caesar next appeared after Augustus Caesar on the Roman throne.',
      },
      {
        ref: 'DAR 241.2',
        names: 'servile senate',
        text: 'dissimulation, he affected to decline, until repeatedly solicited by the servile senate.”',
      },
      {
        ref: 'DAR 241.3',
        names: 'servile senate',
        text: 'Dissimulation on his part, flattery on the part of the servile senate, and a possession of the kingdom without opposition — such were the',
      },
      {
        ref: 'DAR 241.5',
        names: 'Rome',
        text: 'in the 242 bay of Naples, never to return to Rome.',
        cites: 'Tacitus',
      },
      {
        ref: 'DAR 244.2',
        names: 'Roman',
        text: 'prophecy from the 14th verse; and that this is the Roman power is shown beyond controversy in the fulfillment of the prophecy in three',
      },
      {
        ref: 'DAR 245.1',
        names: 'Romans',
        text: 'verse 23, takes us back to the time when the Romans became directly connected with the people of God by the Jewish league, B.',
      },
      {
        ref: 'DAR 245.2',
        names: 'Romans',
        text: 'not be lawful for any that are subject to the Romans, to make war with the nation of the Jews, nor to assist those',
        cites: 'Prideaux',
      },
      {
        ref: 'DAR 246.1',
        names: 'Romans',
        text: 'At this time the Romans were a small people, and began to work deceitfully, or with cunning, as the word signifies.',
      },
      {
        ref: 'DAR 246.3',
        names: 'Rome',
        text: 'The usual manner in which nations had, before the days of Rome, entered upon valuable provinces and rich territory, was by war and conquest.',
      },
      {
        ref: 'DAR 246.4',
        names: 'Rome',
        text: 'And those who thus came under the dominion of Rome derived no small advantage therefrom.',
      },
      {
        ref: 'DAR 246.5',
        names: 'Romans',
        text: 'This the Romans did from the strong fortress of their seven-hilled city.',
      },
      {
        ref: 'DAR 246.7',
        names: 'Romans',
        text: 'this side of the league between the Jews and the Romans, B. C. 161, to the time when Rome had acquired universal dominion.',
        dated: {
          words: 'B. C. 161',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 247.1',
        names: 'Rome',
        text: 'gratify her avarice, celebrated a triumph at Alexandria instead of Rome, and otherwise so affronted the Roman people that Augustus had no difficulty in',
      },
      {
        ref: 'DAR 247.2',
        names: 'Roman',
        text: 'head of her infamous troop of eunuchs, foolishly threatened the Roman capital with approaching ruin.',
      },
      {
        ref: 'DAR 249.1',
        names: 'Rome',
        text: '“time” devices were to be forecast from the stronghold, or Rome, we should conclude that at the end of that period western supremacy would',
      },
      {
        ref: 'DAR 250.1',
        names: 'Rome',
        text: 'Antony and sister of Caesar, declared to the people of Rome at the time Antony divorced her, that she had consented to marry him',
      },
      {
        ref: 'DAR 250.3',
        names: 'Rome',
        text: 'He returned to Rome with abundant honors and riches; for, says Prideaux (II, 380), “At this time such vast riches were brought to Rome',
        cites: 'Prideaux',
      },
      {
        ref: 'DAR 250.4',
        names: 'Romans',
        text: 'The next great enterprise of the Romans after the overthrow of Egypt, was the expedition against Judea, and the capture and destruction of Jerusalem.',
      },
      {
        ref: 'DAR 251.1',
        names: 'Romans',
        text: 'Under Vespasian the Romans invaded Judea, and took the cities of Galilee, Chorazin, Bethsaida, and Capernaum, where Christ had been rejected.',
      },
      {
        ref: 'DAR 251.2',
        names: 'Roman',
        text: 'As an honor to himself, the Roman commander had determined to save the temple; but the Lord had said that there should not remain',
      },
      {
        ref: 'DAR 252.4',
        names: 'Rome',
        text: 'Rome then lost its prestige.',
      },
      {
        ref: 'DAR 252.5',
        names: 'Rome',
        text: 'fatal step 253 of removing the seat of empire from Rome to Constantinople directly led.',
      },
      {
        ref: 'DAR 253.2',
        names: 'Rome',
        text: 'The prophetic narrative still has reference to the power which has been the subject of the prophecy from the sixteenth verse; namely, Rome.',
      },
      {
        ref: 'DAR 253.3',
        names: 'Roman',
        text: 'Was ever a naval warfare, with Carthage as a base of operations, waged against the Roman empire?',
      },
      {
        ref: 'DAR 254.1',
        names: 'Rome',
        text: 'Leo, both of which proved to be utter failures; and Rome was obliged to submit to the humiliation of seeing its provinces ravaged, and',
        cites: 'Clarke',
      },
      {
        ref: 'DAR 254.2',
        names: 'Rome',
        text: 'The man of sin was raised to his presumptuous throne by the defeat of the Arian Goths, who then held possession of Rome, in A. D. 538.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 254.4',
        names: 'Rome',
        text: '“And they shall pollute the sanctuary of strength,” or Rome.',
      },
      {
        ref: 'DAR 255.3',
        names: 'Rome',
        text: 'D. 496, the French and other 256 nations of Western Rome were pagan; but subsequently to that event, the efforts to convert idolaters to',
      },
      {
        ref: 'DAR 256.3',
        names: 'Rome',
        text: 'The condition of the See of Rome was also peculiar at this time.',
      },
      {
        ref: 'DAR 256.4',
        names: 'Rome',
        text: 'to commence open hostilities in behalf of their master at Rome.',
      },
      {
        ref: 'DAR 258.2',
        names: 'Rome',
        text: 'is pouring down upon the nominally Christian empire of Western Rome, triumphing everywhere, and its triumphs everywhere distinguished by the most savage cruelty.',
      },
      {
        ref: 'DAR 258.4',
        names: 'Rome',
        text: 'that on suspicion that the interests of the See of Rome demand it, they excommunicate the emperor.',
      },
      {
        ref: 'DAR 259.3',
        names: 'Rome',
        text: 'the contest which had long existed between the sees of Rome and Constantinople as to which should have the precedency, by giving the preference',
      },
      {
        ref: 'DAR 260.1',
        names: 'Rome',
        text: '“Justinian, pious, fortunate, renowned, triumphant, emperor, consul, etc., to John, the most holy archbishop of our city of Rome, and patriarch.',
        cites: 'Justin',
      },
      {
        ref: 'DAR 260.6',
        names: 'Rome',
        text: 'The preamble of the 9th states that “as the elder Rome was the founder of the laws, so was it not to be questioned',
      },
      {
        ref: 'DAR 261.1',
        names: 'Roman',
        text: 'close of the sixth century, John of Constantinople denied the Roman supremacy, and assumed for himself the title of universal bishop; whereupon, Gregory the',
      },
      {
        ref: 'DAR 261.2',
        names: 'Rome',
        text: 'decree could not at once be carried into effect; for Rome and Italy were held by the Ostrogoths, who were Arians in faith, and',
      },
      {
        ref: 'DAR 262.1',
        names: 'Rome',
        text: 'Belisarius entered Rome Dec.',
      },
      {
        ref: 'DAR 264.2',
        names: 'Rome',
        text: 'the end should come, this power which the Church of Rome had possessed to punish heretics, which had been the cause of so much',
      },
      {
        ref: 'DAR 275.1',
        names: 'Rome',
        text: 'the end, occurred on the 10th of February, 1798, when Rome fell into the hands of Berthier, the general of the French.',
      },
      {
        ref: 'DAR 284.1',
        names: 'Rome',
        text: 'of stripping the pope of his temporal power, and making Rome the capital of the nation.',
      },
      {
        ref: 'DAR 336.1',
        names: 'Roman',
        text: 'desolate character of this island, it was used, under the Roman empire, as a place of banishment, which accounts for the exile of John',
      },
      {
        ref: 'DAR 337.1',
        names: 'Rome',
        text: 'Domitian, who was then invested with the imperial purple of Rome, more eminent for his vices than even for his civil position, quailed before',
      },
      {
        ref: 'DAR 355.3',
        names: 'Rome',
        text: 'that time many of them suffered martyrdom in Constantinople and Rome, where the bishops and popes began to exercise the power which soon after',
      },
      {
        ref: 'DAR 407.3',
        names: 'Roman',
        text: 'This was true among the Roman emperors from the days of Constantine until the reign of Justinian, when he gave the same judicial power',
        cites: 'Justin',
      },
      {
        ref: 'DAR 412.2',
        names: 'Rome',
        text: 'Thus the Church of Rome, which then molded the sentiment of the principal nations 413 of the earth, spared no pains to make her victims an abhorring unto all flesh.',
      },
      {
        ref: 'DAR 413.2',
        names: 'Romish',
        text: 'Not a few terrible outbursts of Romish hate and persecution were yet to be felt by the church.',
      },
      {
        ref: 'DAR 454.3',
        names: 'Roman',
        text: 'and 7, commencing with the breaking up of the old Roman empire into its ten divisions, of which, in the first four trumpets, we',
      },
      {
        ref: 'DAR 455.5',
        names: 'Rome',
        text: 'The first sore and heavy judgment which fell on Western Rome in its downward course, was the war with the Goths under Alaric, who opened the way for later inroads.',
      },
      {
        ref: 'DAR 455.7',
        names: 'Roman',
        text: 'and onward, and refers to these desolating invasions of the Roman empire by the Goths.',
      },
      {
        ref: 'DAR 456.1',
        names: 'Roman',
        text: 'of the first trumpet, the first storm that pervaded the Roman earth, and the first fall of Rome.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'DAR 456.2',
        names: 'Rome',
        text: '“A furious tempest was excited among the nations of Germany, from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 457.2',
        names: 'Roman',
        text: 'The union of the Roman empire was dissolved; its genius was humbled in the dust; and armies of unknown barbarians, issuing from the frozen',
        cites: 'Gibbon’s',
      },
      {
        ref: 'DAR 457.5',
        names: 'Roman',
        text: 'The Roman empire, after Constantine, was divided into three parts; and hence the frequent remark, “a third part of men,” etc., in allusion to',
      },
      {
        ref: 'DAR 458.1',
        names: 'Roman',
        text: 'four remarkable events which contributed to the downfall of the Roman empire, and the first trumpet refers to the ravages of the Goths under',
      },
      {
        ref: 'DAR 459.5',
        names: 'Romans',
        text: 'In the obscurity of the night, these destructive vessels were impelled against the unguarded and unsuspecting fleet of the Romans, who were awakened by a sense of their instant danger.',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 460.1',
        names: 'Rome',
        text: 'part which this bold corsair acted in the downfall of Rome, Mr. Gibbon uses this significant language: “Genseric, a name which, in the destruction',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 461.1',
        names: 'Roman',
        text: 'In the interpretation and application of this passage, we are brought to the third important event which resulted in the subversion of the Roman empire.',
      },
      {
        ref: 'DAR 461.3',
        names: 'Roman',
        text: 'the desolating wars and furious invasions of Attila against the Roman power, which he carried on at the head of his hordes of Huns.',
      },
      {
        ref: 'DAR 462.4',
        names: 'Rome',
        text: 'The Western emperor with the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
        cites: 'Keith',
      },
      {
        ref: 'DAR 463.2',
        names: 'Rome',
        text: 'We understand that this trumpet symbolizes the career of Odoacer, the barbarian monarch who was so intimately connected with the downfall of Western Rome.',
      },
      {
        ref: 'DAR 463.4',
        names: 'Roman',
        text: 'that assembly, in their last act of obedience to a Roman prince, still affected the spirit of freedom and the forms of the constitution.',
        cites: 'Litch',
      },
      {
        ref: 'DAR 464.1',
        names: 'Rome',
        text: '“The power and glory of Rome as bearing rule over any nation, became extinct.',
        cites: 'Litch',
      },
      {
        ref: 'DAR 464.2',
        names: 'Roman',
        text: 'The imperial Roman power, of which either Rome or Constantinople had been jointly or singly the seat, whether in the West or the East',
      },
      {
        ref: 'DAR 464.3',
        names: 'Roman',
        text: 'the third part of the sun was smitten, and the Roman imperial power was at an end in the city of the Caesars, yet',
      },
      {
        ref: 'DAR 465.1',
        names: 'Roman',
        text: '‘The Roman Consulship Extinguished by Justinian, A. D. 541,’ is the title of the last paragraph of the fortieth chapter of Gibbon’s History of',
        cites: 'Justin',
      },
      {
        ref: 'DAR 465.3',
        names: 'Rome',
        text: 'The glory of Rome had long departed; its provinces one after another been rent from it; the territory still attached to it become like',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 466.1',
        names: 'Rome',
        text: 'Ostrogoth, on destroying the Heruli 467 and their kingdom at Rome and Ravenna, ruled in Italy from A. D. 493 to 526 as an',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 467.2',
        names: 'Rome',
        text: 'The fearful ravages of these barbarian hordes, who, under their bold but cruel and desperate leaders, devastated and finally subdued Rome, are vividly portrayed in the following spirited lines: —',
      },
      {
        ref: 'DAR 467.4',
        names: 'Roman',
        text: 'They were but as the preliminary drops of a shower before the 468 torrent which was soon to fall upon the Roman world.',
      },
      {
        ref: 'DAR 469.4',
        names: 'Roman',
        text: '“The Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were the instruments by which a false religion became',
        cites: 'Keith',
      },
      {
        ref: 'DAR 470.1',
        names: 'Romans',
        text: 'elapse, victory would again return to the banners of the Romans.',
      },
      {
        ref: 'DAR 470.3',
        names: 'Roman',
        text: '“Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'DAR 470.4',
        names: 'Roman',
        text: 'Even the overthrow of the Roman empire would not have opened a door for Mohammedanism, or for the progress of the Saracenic armed propagators',
      },
      {
        ref: 'DAR 471.2',
        names: 'Romans',
        text: 'The cities and palaces of Assyria were opened for the first time to the Romans.”',
      },
      {
        ref: 'DAR 471.3',
        names: 'Roman',
        text: '“The Roman emperor was not strengthened by the conquests which he achieved; and a way was prepared at the same time, and by the',
      },
      {
        ref: 'DAR 472.1',
        names: 'Roman',
        text: 'Arabia,’ and ‘the first war of the Mohammedans against the Roman empire.’',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 473.4',
        names: 'Roman',
        text: 'overspread the earth, and speedily extended their ravages over the Roman empire, from east to west.',
      },
      {
        ref: 'DAR 476.2',
        names: 'Roman',
        text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire; and yet they were',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 477.7',
        names: 'Romans',
        text: 'the Arabs was not, like that of the Greeks and Romans, the efforts of a firm and compact infantry; their military force was chiefly',
      },
      {
        ref: 'DAR 478.3',
        names: 'Roman',
        text: '15); “the third part of men,” or third of the Roman empire, — the Greek division of it.',
      },
      {
        ref: 'DAR 481.3',
        names: 'Caesars',
        text: 'And the eastern city of the Caesars became the seat of the Ottoman empire.',
      },
      {
        ref: 'DAR 481.6',
        names: 'Roman',
        text: 'Gibbon thus describes the first invasion of the Roman territories by the Turks: “The myriads of Turkish horse overspread a frontier of six hundred',
        shares: ['seljuk-sultans'],
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 483.3',
        names: 'Roman',
        text: 'be dispelled by the final deliverance or destruction of the Roman-empire:’ how ‘the double walls were reduced by the cannon to a heap of',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 487.3',
        names: 'Roman',
        text: 'of departed saints), fornications, and thefts, in countries where the Roman religion has prevailed, there has been no lack.',
      },
      {
        ref: 'DAR 504.2',
        names: 'Roman',
        text: '(See chapter 17:18: “And the woman which thou sawest is that great city which reigneth over the kings [kingdoms] of the earth.”) That city is the papal Roman power.',
      },
      {
        ref: 'DAR 509.7',
        names: 'Rome',
        text: '“A great red dragon,” pagan Rome.',
      },
      {
        ref: 'DAR 510.4',
        names: 'Roman',
        text: 'A third of these, the kings, were taken away by the Roman power.',
      },
      {
        ref: 'DAR 511.1',
        names: 'dragon',
        text: 'The dragon stood before the woman, to devour her child.',
      },
      {
        ref: 'DAR 511.3',
        names: 'Roman',
        text: 'But who was Herod? — A Roman governor.',
      },
      {
        ref: 'DAR 512.1',
        names: 'Rome',
        text: 'As we have said, Rome, in the person of Herod, attempted to destroy Jesus Christ when he sent forth and destroyed all the children',
      },
      {
        ref: 'DAR 513.3',
        names: 'Rome',
        text: 'But all these features are very appropriate as applied to pagan Rome.',
      },
      {
        ref: 'DAR 514.1',
        names: 'Rome',
        text: 'And why a similar symbol is also employed to represent Rome with some of its peculiar features is evident.',
      },
      {
        ref: 'DAR 519.3',
        names: 'Rome',
        text: 'These are, (1) pagan Rome; (2) papal Rome; (3) the two-horned beast, our own government under the control of apostate Protestantism, which is the',
      },
      {
        ref: 'DAR 521.1',
        names: 'Roman',
        text: 'and the beast first introduced in this, we have the Roman power as a whole brought to view in its two phases, pagan and',
      },
      {
        ref: 'DAR 521.3',
        names: 'dragon',
        text: 'The symbols of earthly governments embraced in the prophecy are, the dragon of chapter 12, and the leopard beast and two-horned beast of chapter 13.',
      },
      {
        ref: 'DAR 522.1',
        names: 'dragon',
        text: 'But the powers introduced in this prophecy, — the dragon, the leopard beast, and the two-horned beast, — are all persecuting powers.',
      },
      {
        ref: 'DAR 522.2',
        names: 'Roman',
        text: 'The Roman empire, is the undeniable answer.',
      },
      {
        ref: 'DAR 523.1',
        names: 'Roman',
        text: 'The answer still is, The Roman empire.',
      },
      {
        ref: 'DAR 523.2',
        names: 'Rome',
        text: 'By what power was pagan Rome succeeded?',
      },
      {
        ref: 'DAR 523.3',
        names: 'Roman',
        text: 'The leopard beast alone, therefore, symbolizes the Roman empire in its papal form, the controlling influence being ecclesiastical.',
      },
      {
        ref: 'DAR 524.6',
        names: 'Roman',
        text: 'The little horn arose on the cessation of the pagan form of the Roman empire.',
      },
      {
        ref: 'DAR 525.3',
        names: 'Rome',
        text: 'Now Rome is represented by two symbols, the dragon and the leopard beast, because it has presented two phases, the pagan and the papal',
      },
      {
        ref: 'DAR 526.2',
        names: 'Rome',
        text: 'the city of God, Jerusalem above, and pointing them to Rome as the eternal city; and he blasphemes them that dwell in heaven by',
      },
      {
        ref: 'DAR 527.3',
        names: 'Rome',
        text: 'The dragon, pagan Rome, and the leopard beast, papal Rome, present before us great organizations standing as the representatives of two great systems of false religion.',
      },
      {
        ref: 'DAR 532.1',
        names: 'dragon',
        text: 'In Revelation 12, we have a great red dragon.',
      },
      {
        ref: 'DAR 532.2',
        names: 'Rome',
        text: 'The four parts of the great image of Daniel 2 represent four kingdoms, — Babylon, or Chaldea, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'DAR 533.1',
        names: 'Rome',
        text: 'The dragon of Revelation 12 is the acknowledged symbol of pagan Rome.',
      },
      {
        ref: 'DAR 533.2',
        names: 'Rome',
        text: 'Rome, with the ten kingdoms into which it was divided, as represented by the ten toes of the image, the ten horns of the',
      },
      {
        ref: 'DAR 540.11',
        names: 'the first link in this chain',
        text: 'The dragon, the first link in this chain of prophecy, was a relentless persecutor of the church of God.',
      },
      {
        ref: 'DAR 542.1',
        names: 'Rome',
        text: 'There is nothing imaginary in the statement that the creed-power is now beginning to prohibit the Bible as really as Rome did, though in a subtler way.”',
      },
      {
        ref: 'DAR 547.4',
        names: 'Rome',
        text: 'Was not this the way things went with Rome?',
      },
      {
        ref: 'DAR 553.1',
        names: 'Rome',
        text: 'revised edition of that law, emanating from the pope of Rome, and expressing his will.',
      },
      {
        ref: 'DAR 561.1',
        names: 'Rome',
        text: 'Their course is attributable to an error unwittingly received from the Church of Rome, not to an act of worship rendered to it.',
      },
      {
        ref: 'DAR 572.1',
        names: 'Rome',
        text: 'So said Rome in its palmiest days of dungeons, stakes, and blood; so she would say to-day had she the power; and so apostatized',
      },
      {
        ref: 'DAR 588.2',
        names: 'Romans',
        text: 'To the Romans he wrote, directing their minds forward to a day when God should judge the secrets of men by Jesus Christ.',
      },
      {
        ref: 'DAR 595.2',
        names: 'Rome',
        text: 'English and American publications on this doctrine have been sent to Holland, Germany, India, Ireland, Constantinople, Rome, and to nearly every missionary station on the globe.',
      },
      {
        ref: 'DAR 601.3',
        names: 'Romish',
        text: 'present generation, it follows, if no other church but the Romish is included in Babylon, that the people 602 of God, as a body',
      },
      {
        ref: 'DAR 602.1',
        names: 'seven hills',
        text: 'And then, taking the city and the mountains to be literal, and finding Rome built upon just seven hills, the application is made at once to literal Rome.',
      },
      {
        ref: 'DAR 602.5',
        names: 'Rome',
        text: 'But the seven hills on which Rome is built, are not successive, and it would be absurd to apply such language to them.',
      },
      {
        ref: 'DAR 603.2',
        names: 'Rome',
        text: 'Again, Rome was the seat of the dragon of chapter 12, and this was transferred to the beast (Revelation 13:2), thus becoming the seat',
      },
      {
        ref: 'DAR 603.3',
        names: 'Rome',
        text: 'Were the city of Rome the Babylon of the Apocalypse, what nonsense should we have in chapter 18:1-4; for in this case the fall',
      },
      {
        ref: 'DAR 604.1',
        names: 'Romish',
        text: 'the form of a dragon; the second is the great Romish apostasy, symbolized by the beast; and the third is the daughters, or descendants',
      },
      {
        ref: 'DAR 605.1',
        names: 'Rome',
        text: 'Rome, having the power, destroyed vast multitudes of those whom she adjudged heretics.',
      },
      {
        ref: 'DAR 605.2',
        names: 'Romish',
        text: 'how many in the Protestant church, in imitation of the Romish, adopt the title of “Reverend,” which in our version of the Scriptures is',
        shares: ['papacy'],
      },
      {
        ref: 'DAR 608.2',
        names: 'Rome',
        text: 'birds; but such is not at all the result to Rome of the loss of civil power.',
      },
      {
        ref: 'DAR 646.1',
        names: 'Rome',
        text: 'The seat of the beast is wherever the papal See is located, which has been thus far, and without doubt will continue to be, the city of Rome.',
      },
      {
        ref: 'DAR 657.3',
        names: 'Roman',
        text: 'Church and State. — This prophecy is more definite than others applicable to the Roman power, in that it distinguishes 658 between church and state.',
      },
      {
        ref: 'DAR 658.2',
        names: 'Rome',
        text: 'Is Rome, then, Babylon, to the exclusion of all other religious bodies? — No, from the fact that she is called the mother of',
      },
      {
        ref: 'DAR 658.4',
        names: 'Rome',
        text: 'Had he not seen Rome launch its most fiery anathemas against the church, being himself in banishment under its cruel power at the time he wrote?',
      },
      {
        ref: 'DAR 659.2',
        names: 'Rome',
        text: 'Rome in Three Phases. — The beast of which the angel here speaks is evidently the scarlet beast.',
      },
      {
        ref: 'DAR 659.3',
        names: 'Roman',
        text: 'The seven forms of government that have existed in the Roman empire are usually enumerated as follows: (1) kingly; (2) consular; (3) decemvirate; (4)',
      },
      {
        ref: 'DAR 660.2',
        names: 'Roman',
        text: 'The Ten Horns. — On this subject, see remarks on Daniel 7:8, where they are shown to represent the ten kingdoms 661 that arose out of the Roman empire.',
      },
      {
        ref: 'DAR 664.2',
        names: 'Roman',
        text: 'The Lutheran, the Presbyterian, and the Episcopalian churches are all branches of the [Roman] Catholic.',
      },
      {
        ref: 'DAR 664.3',
        names: 'Rome',
        text: 'legitimate daughters of that mother of harlots, the Church of Rome.”',
      },
      {
        ref: 'DAR 730.5',
        names: 'Rome',
        text: 'The despotic and arrogant pretensions of Rome have reached in our days their highest pitch, and we are consequently more than ever called upon',
      },
      {
        ref: 'DAR 737.3',
        names: 'Rome',
        text: '3 — The Ten Divisions of Rome',
      },
      {
        ref: 'DAR 737.4',
        names: 'Roman',
        text: 'The ten kingdoms which arose out of the old Roman empire, are symbolized by the ten horns on the fourth beast of Daniel 7.',
      },
      {
        ref: 'DAR 737.5',
        names: 'Roman',
        text: 'Machiavelli, the historian of Florence, writing simply as a historian, names the Huns as one of the nations principally concerned in the breaking up of the Roman empire.',
        cites: 'Machiavelli',
      },
      {
        ref: 'DAR 738.4',
        names: 'Romish',
        text: 'although he continued his vehement attacks upon vital points of Romish doctrine, he escaped the fate of others similarly accused; but over forty years',
      },
      {
        ref: 'DAR 741.3',
        names: 'Rome',
        text: 'Being sent on an errand to Rome, the impression was deepened, and when the pope issued his famous bull granting the sale of indulgences',
      },
      {
        ref: 'SDP 35.2',
        names: 'Rome',
        text: 'the place of Babylon; Grecia followed the Medo-Persian kingdom, while Rome, the fourth kingdom, was to be broken into ten parts, which were to',
      },
      {
        ref: 'SDP 35.3',
        names: 'fourth kingdom',
        text: 'There were to be no more universal kingdoms ruled by men when the power of the fourth kingdom was broken, it was to remain divided until the end.',
      },
      {
        ref: 'SDP 81.1',
        names: 'Roman',
        text: 'Roman history, with its stories of trusts, monopolies, and corporations, its bribery in the senate and outside the senate, is the history of Babylon',
      },
      {
        ref: 'SDP 92.2',
        names: 'fourth beast',
        text: 'but lightly touched upon in this chapter, but when the fourth beast, “dreadful and terrible, and strong exceedingly,” appeared, Daniel “would know the truth,”',
      },
      {
        ref: 'SDP 92.3',
        names: 'fourth beast',
        text: 'of the mightiest beasts of the earth, but when the fourth beast was considered, there was no animal with a character to represent its',
      },
      {
        ref: 'SDP 93.1',
        names: 'Rome',
        text: 'so strong that no natural beast could symbolize even pagan Rome.',
      },
      {
        ref: 'SDP 93.2',
        names: 'Rome',
        text: 'The fourth beast, Rome, which succeeded Greece in 161 B. C., had ten horns, which, said the angel, “are ten kings that shall arise.”',
        dated: {
          words: '161 B. C.',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 94.1',
        names: 'Roman',
        text: 'There was a time when the Roman empire had a most wonderful opportunity to accept the true God.',
      },
      {
        ref: 'SDP 94.2',
        names: 'Roman',
        text: 'But Roman history did not end with the division.',
      },
      {
        ref: 'SDP 95.2',
        names: 'Rome',
        text: 'Rome was dropping into ruin; her cities had been sacked, her government broken.',
      },
      {
        ref: 'SDP 95.3',
        names: 'Rome',
        text: '96 Rome in the days of Christ was the center of the world.',
      },
      {
        ref: 'SDP 96.1',
        names: 'Rome',
        text: 'Kings rose and fell at the dictates of Rome.',
      },
      {
        ref: 'SDP 97.3',
        names: 'fourth beast',
        text: 'It was during the time when the fourth beast had dominion and power that the Saviour was crucified.',
      },
      {
        ref: 'SDP 102.1',
        names: 'fourth beast',
        text: 'The life of the fourth beast, especially of the little horn, is prolonged beyond the time of the investigative judgment.',
      },
      {
        ref: 'SDP 102.2',
        names: 'fourth beast',
        text: 'Of the fourth beast Daniel says, “I beheld till the beast was slain, and his body destroyed, and given to the burning flame.”',
      },
      {
        ref: 'SDP 109.2',
        names: 'power symbolized by the fourth beast',
        text: 'Here is brought to his view the power symbolized by the fourth beast of Daniel seven.',
      },
      {
        ref: 'SDP 110.1',
        names: 'Rome',
        text: 'Rome extended her territory around the Mediterranean; there was no place where her arms were not victorious.',
      },
      {
        ref: 'SDP 111.1',
        names: 'Rome',
        text: 'But Rome crucified him whom Heaven sent.',
      },
      {
        ref: 'SDP 112.1',
        names: 'Rome',
        text: 'Rome became nominally a Christian empire.',
      },
      {
        ref: 'SDP 112.2',
        names: 'Rome',
        text: 'Twice Daniel had been shown the twofold history of Rome: first as a pagan power, when it was more cruel than any pagan government',
      },
      {
        ref: 'SDP 113.1',
        names: 'Roman',
        text: 'The end also of this oppressive power he had been shown was the lake of fire, when Roman authority should be broken without hands.',
      },
      {
        ref: 'SDP 113.2',
        names: 'Rome',
        text: 'long shall be the vision concerning the daily sacrifice [pagan Rome] and the transgression of desolation [the papacy] to give both the sanctuary and',
      },
      {
        ref: 'SDP 115.2',
        names: 'Roman',
        text: 'Before Gabriel, the Roman guard fell like dead men, and his voice shook the earth as the Saviour came from the tomb.',
      },
      {
        ref: 'SDP 128.3',
        names: 'fourth kingdom',
        text: '129 weeks found the Jews under the control of the fourth kingdom, the dreadful and terrible beast which Daniel has before described.',
      },
      {
        ref: 'SDP 161.1',
        names: 'Rome',
        text: 'Likewise Assyria, Babylon, Greece, and Rome; whatever the nation and whatever its place in time, its history is noted by the divine historian only',
      },
      {
        ref: 'SDP 179.3',
        names: 'Rome',
        text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SDP 180.2',
        names: 'Rome',
        text: 'yet differing widely from one another, so Greece, Medo-Persia, and Rome are three sisters, daughters of the same mother, but each endowed with special',
      },
      {
        ref: 'SDP 193.1',
        names: 'fourth beast',
        text: 'This will again be seen in the Mohammedan work of the Middle Ages during the supremacy of the fourth beast.',
      },
      {
        ref: 'SDP 197.3',
        names: 'Rome',
        text: 'In verse 14 the voice of the fourth beast is heard; Rome placed itself on the side of the helpless',
      },
      {
        ref: 'SDP 200.1',
        names: 'fourth kingdom',
        text: 'Without noticing the details, the angel of prophecy speaks of the first appearance of the fourth kingdom as it comes in contact with the divisions of the third kingdom, Greece.',
      },
      {
        ref: 'SDP 200.2',
        names: 'Rome',
        text: 'In the vision of the seventh chapter, Rome was represented as a beast too terrible to name.',
      },
      {
        ref: 'SDP 201.1',
        names: 'Rome',
        text: 'In this view Rome was presented in no milder form than in the previous vision.',
      },
      {
        ref: 'SDP 201.2',
        names: 'Rome',
        text: 'Putting all these thoughts together, it will be seen that Rome, the fourth kingdom, the successor of Greece, would be noted for the decisive policy which it maintained.',
      },
      {
        ref: 'SDP 202.2',
        names: 'Rome',
        text: 'As represented to John, Rome, the beast of Revelation 13:2, combined the characteristics of the leopard, the bear, and the lion.',
      },
      {
        ref: 'SDP 202.3',
        names: 'Rome',
        text: '203 It was then that Rome arose to prominence before the prophet’s eye.',
      },
      {
        ref: 'SDP 203.1',
        names: 'seven-hilled city',
        text: 'He chose for this purpose the seven-hilled city.',
      },
      {
        ref: 'SDP 204.1',
        names: 'Rome',
        text: 'In its earliest days Rome was ruled by kings, but it was impossible for a Western king to imitate the customs of the Oriental monarchies.',
      },
      {
        ref: 'SDP 204.2',
        names: 'Rome',
        text: 'In Rome he attempted to counterfeit that phase of the divine government.',
      },
      {
        ref: 'SDP 204.3',
        names: 'Rome',
        text: 'It was as a republic that Rome began her',
      },
      {
        ref: 'SDP 205.1',
        names: 'Rome',
        text: 'During the years when Rome hovered over Carthage, like an eagle ready to descend upon its prey, she was also carrying on wars of aggression in other directions.',
      },
      {
        ref: 'SDP 205.2',
        names: 'Rome',
        text: 'Corsica and Sardinia were sold in the slave markets of Rome, and so numerous were these slaves, says Livy, that “Sardinians for sale” became',
        cites: 'Livy',
      },
      {
        ref: 'SDP 206.1',
        names: 'Rome',
        text: 'It was Antiochus IV who proposed to unite with Philip V of Macedon against the young king of Egypt when Rome interfered.',
      },
      {
        ref: 'SDP 206.2',
        names: 'Rome',
        text: 'Rome controlled Egypt because the education of the heir to the throne was in the hand of a Roman senator, and a Roman army',
      },
      {
        ref: 'SDP 206.3',
        names: 'Rome',
        text: 'Rome was a republic only in name.',
      },
      {
        ref: 'SDP 207.1',
        names: 'Rome',
        text: 'In the early days of Rome the army was made up of men who left the plow and the shop for the defense of',
      },
      {
        ref: 'SDP 207.2',
        names: 'The senate',
        text: 'The senate, supposed to represent the people, became a corporation greedy for gain and enriched by the spoils of war.',
      },
      {
        ref: 'SDP 207.3',
        names: 'Romans',
        text: 'Tradition made the Romans the descendants of the god of war, Mars, the Bruiser, and they',
      },
      {
        ref: 'SDP 208.1',
        names: 'Rome',
        text: 'The religion of Rome was secondary to its government.',
      },
      {
        ref: 'SDP 208.2',
        names: 'Rome',
        text: 'Although religion was subservient to the state, yet the form of religion in Rome played an important part in its history, especially in the second or papal phase.',
      },
      {
        ref: 'SDP 208.3',
        names: 'Roman',
        text: 'In the Roman temples a body of priests performed the sacred rites, but they were appointed by the state.',
      },
      {
        ref: 'SDP 209.1',
        names: 'Rome',
        text: 'In literature and education Rome borrowed largely from Greece, so that the intellectual supremacy of that nation must be traced to Greece, although the',
      },
      {
        ref: 'SDP 209.2',
        names: 'Rome',
        text: 'It was, however, the education which prevailed in Greece, and which was copied by Rome, that trained a class of citizens for warfare, from tyranny, and for the papacy.',
      },
      {
        ref: 'SDP 209.3',
        names: 'Roman',
        text: 'Roman law is extolled as the basis of all civil law to-day.',
      },
      {
        ref: 'SDP 210.1',
        names: 'Rome',
        text: 'With these facts in mind, the prophecies of Daniel concerning Rome may be understood.',
      },
      {
        ref: 'SDP 210.2',
        names: 'Roman',
        text: 'The Roman army, with Pompey as leader, swept through Asia Minor and Syria, and the entire kingdom of the Seleucidæ fell at his feet.',
      },
      {
        ref: 'SDP 211.1',
        names: 'Roman',
        text: 'In the days of Roman supremacy, as in the days of Solomon, it was the divine will that Israel should be the light of the world.',
      },
      {
        ref: 'SDP 211.2',
        names: 'Rome',
        text: 'It was during the rule of the first triumvirate that Egypt, the kingdom of the south, was again entered by Rome.',
      },
      {
        ref: 'SDP 212.1',
        names: 'fourth kingdom',
        text: 'a general stood in a position to accomplish for the fourth kingdom what Nebuchadnezzar, Cyrus, and Alexander had done for the former three, but',
      },
      {
        ref: 'SDP 212.2',
        names: 'Rome',
        text: 'with such rapidity that he sent the famous dispatch to Rome, “I came, I saw, I conquered” (Veni, Vidi, Vici).',
      },
      {
        ref: 'SDP 212.3',
        names: 'Roman',
        text: 'Roman franchise was granted to the citizens of many cities hitherto excluded, and all scientific men, of whatever',
      },
      {
        ref: 'SDP 213.2',
        names: 'Rome',
        text: 'Rome had none of these; every barrier of the Roman constitution had been leveled by the ambition of Octavius, called Cæsar Augustus.',
      },
      {
        ref: 'SDP 214.1',
        names: 'fourth kingdom',
        text: 'Thus was Cæsar Augustus, the raiser of taxes, brought to the head of the fourth kingdom.',
      },
      {
        ref: 'SDP 214.2',
        names: 'Roman',
        text: 'After centuries of strife and turmoil, wars, bloodshed, and oppression, the world lay passive at the feet of the Roman emperor.',
      },
      {
        ref: 'SDP 216.1',
        names: 'Rome',
        text: 'a temporal king, one who should break the yoke of Rome and establish for them a separate kingdom.',
      },
      {
        ref: 'SDP 216.2',
        names: 'Roman',
        text: 'the cross; the Jews were responsible for it, but the Roman law upheld them in the act; and had it not been done by',
      },
      {
        ref: 'SDP 217.1',
        names: 'Roman',
        text: 'of Cyrene helped bear the cross, and the centurion, a Roman soldier, convicted, said, “Truly, this was the Son of God.”',
      },
      {
        ref: 'SDP 218.2',
        names: 'Roman',
        text: 'Quietly, yet steadily, the life-giving current of the stream of Christianity penetrated to the remotest corners of the vast Roman Empire.',
      },
      {
        ref: 'SDP 221.1',
        names: 'Rome',
        text: 'Babylon, Persia, Greece, and Rome had attempted the overthrow of truth, but there had been a constantly increasing grandeur in place of defeat.',
      },
      {
        ref: 'SDP 221.2',
        names: 'fourth beast',
        text: 'This is Paul’s description of the mystery of iniquity, the fourth beast of the vision of Daniel seven.',
      },
      {
        ref: 'SDP 222.3',
        names: 'Rome',
        text: 'The history of Rome becomes the history of religious controversy, and the struggle between truth and error is greater than ever before.',
      },
      {
        ref: 'SDP 224.1',
        names: 'Rome',
        text: 'The close of the third century of the Christian era found the government of Rome greatly weakened.',
      },
      {
        ref: 'SDP 225.3',
        names: 'Roman',
        text: 'Constantine conquered the Roman world; he sat as sole monarch of the empire',
      },
      {
        ref: 'SDP 226.1',
        names: 'Roman',
        text: 'generous patron, who seated Christianity on the throne of the Roman world; and the Greeks, who celebrate the festival of the imperial saint, seldom',
      },
      {
        ref: 'SDP 227.1',
        names: 'Rome',
        text: 'About the reign of Constantine cluster events of the greatest interest, not to Rome only, but to the church of God and to the world.',
      },
      {
        ref: 'SDP 227.2',
        names: 'Rome',
        text: 'No one had before dared to think that Rome could be quitted.',
      },
      {
        ref: 'SDP 228.1',
        names: 'Rome',
        text: 'This was seen in its strongest light in pagan Rome, but with Constantine the policy changed.',
      },
      {
        ref: 'SDP 229.2',
        names: 'Rome',
        text: 'on the battlefield when Constantine contended for the throne of Rome; paganism and Christianity met in more deadly conflict in Alexandria, where Christian and',
      },
      {
        ref: 'SDP 230.1',
        names: 'Roman',
        text: 'It was popular among the barbarian tribes who invaded the western division of the Roman empire.',
      },
      {
        ref: 'SDP 230.2',
        names: 'Roman',
        text: 'According to the vision of Daniel 7, the Roman kingdom would be divided into ten parts, represented by the ten horns of the fourth',
      },
      {
        ref: 'SDP 231.1',
        names: 'Roman',
        text: 'of making the attack because of the weakness of the Roman army, and the cost of the undertaking, his purpose was confirmed by the',
      },
      {
        ref: 'SDP 231.2',
        names: 'Romans',
        text: 'A force of Romans, the largest Belisarius could command from the weakened empire, aided by recruits from the east, landed in Africa.',
      },
      {
        ref: 'SDP 233.2',
        names: 'Rome',
        text: 'By 538 the way was clear for the papacy to sit enthroned in Rome.',
      },
      {
        ref: 'SDP 233.3',
        names: 'Rome',
        text: 'is the fact that the very code of law which Rome has bequeathed as a legacy to later times, is the work of this',
      },
      {
        ref: 'SDP 234.1',
        names: 'Rome',
        text: 'as the personification of all tyranny swayed the scepter of Rome, and the followers of the One who proclaimed a covenant of peace to',
      },
      {
        ref: 'SDP 235.1',
        names: 'Roman',
        text: 'It is the period during which the little horn, that plucked up three of the ten divisions of the Roman empire, should bear sway.',
      },
      {
        ref: 'SDP 235.2',
        names: 'Rome',
        text: 'As those kingdoms grew in power, so papal Rome grew in power.',
      },
      {
        ref: 'SDP 236.2',
        names: 'Rome',
        text: 'Kings upon their thrones were compelled to recognize the superior authority of the power of Rome, and failure to do so meant the removal of their crowns.',
      },
      {
        ref: 'SDP 239.2',
        names: 'Rome',
        text: 'monasteries, and the spark there kindled, lighted a fire which Rome was unable to extinguish.',
      },
      {
        ref: 'SDP 239.3',
        names: 'Rome',
        text: 'Rome retreated into narrower and still narrower bounds, not before the sword, but before the onward march of truth.',
      },
      {
        ref: 'SDP 248.2',
        names: 'Rome',
        text: 'The fate of Babylon, Medo-Persia, Greece, and Rome is recorded for the edification',
      },
      {
        ref: 'SDP 250.2',
        names: 'Rome',
        text: 'Daniel saw antichrist upheld by arms on the throne of Rome; he was carried through the Dark Ages; he watched, and lo, the darkness',
      },
      {
        ref: 'SSP 22.1',
        names: 'Roman',
        text: 'Roman oppression became greater.',
      },
      {
        ref: 'SSP 31.2',
        names: 'Rome',
        text: 'far North and East, met in trade, with citizens of Rome, Egypt, and Cyrene, men from the South and the West.',
      },
      {
        ref: 'SSP 43.1',
        names: 'Rome',
        text: 'and culture of the Greeks, backed by the government of Rome,-Christianity walked as a spotless virgin clothed in white.',
      },
      {
        ref: 'SSP 45.1',
        names: 'Rome',
        text: 'Cæsar ruled with unlimited power at Rome.',
      },
      {
        ref: 'SSP 50.1',
        names: 'Roman',
        text: 'During this period, martyrdom became popular in many parts of the Roman Empire.',
      },
      {
        ref: 'SSP 51.1',
        names: 'Roman',
        text: 'In the Roman world the religion of all nations was respected, but the Christians were not a nation, they were but a sect of a despised race.',
      },
      {
        ref: 'SSP 53.2',
        names: 'Roman',
        text: 'centuries following the accession of Constantine the Great, to the Roman throne may be learned from the message delivered to the church of Pergamos.',
      },
      {
        ref: 'SSP 55.2',
        names: 'Roman',
        text: 'fifth centuries, and for “Balac” is read “Constantine,” or “the Roman Emperor,” the exact history of the church is portrayed.',
      },
      {
        ref: 'SSP 62.1',
        names: 'Rome',
        text: 'Not only kings on their thrones, but every private individual in his own home, was amenable to the power of Rome.',
      },
      {
        ref: 'SSP 148.2',
        names: 'Roman',
        text: 'God, in the voice of the first four trumpets, taught this lesson to the Roman Empire.',
      },
      {
        ref: 'SSP 148.3',
        names: 'Rome',
        text: 'Rome, the universal kingdom at the time of Christ’s first advent, was wonderfully blessed with a knowledge of the truth, but in proportion to',
      },
      {
        ref: 'SSP 149.1',
        names: 'Rome',
        text: 'In the days of Constantine the empire was divided, Rome being the western capital, and Constantinople the eastern.',
      },
      {
        ref: 'SSP 149.2',
        names: 'Roman',
        text: 'As early as the days of Constantine, hordes of barbarians pressed upon the frontiers of the Roman territory.',
      },
      {
        ref: 'SSP 150.1',
        names: 'Rome',
        text: 'Folly and imprudence provoked the Goths, and the city of Rome was awakened one night in the year 410 by the tremendous trumpet of the barbarian soldiers.',
        dated: {
          words: '410',
          year: {
            year: 410,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 151.1',
        names: 'Rome',
        text: 'While Honorius, who had experienced the invasion of the Goths, was still nominally the emperor of Rome, the Vandals were making their presence felt in Spain.',
        cites: 'Appian',
      },
      {
        ref: 'SSP 154.1',
        names: 'Rome',
        text: 'Rome was at last aroused to take active measures against her constant and most persistent enemy.',
      },
      {
        ref: 'SSP 155.1',
        names: 'Roman',
        text: 'He lived to see the final extinction of the Roman Empire of the West in 476.',
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 155.2',
        names: 'Rome',
        text: 'nearly one hundred years previous to the final downfall of Rome, the Huns, one of the wildest of the Scythian tribes, had pressed upon',
      },
      {
        ref: 'SSP 156.1',
        names: 'Rome',
        text: 'Rome was the next point of attack, but the city escaped the hand of Attila, its salvation being purchased by the gift of the princess Honoria, with an immense dowry.',
      },
      {
        ref: 'SSP 157.1',
        names: 'Rome',
        text: 'But Rome was not delivered from her enemies.',
      },
      {
        ref: 'SSP 157.2',
        names: 'Roman',
        text: 'Roman power was lost, although in name the Western Empire still existed.',
      },
      {
        ref: 'SSP 158.1',
        names: 'Rome',
        text: 'Its fulfillment was the extinction of the light of Western Rome.',
        shares: ['fall-of-the-west-476'],
      },
      {
        ref: 'SSP 158.2',
        names: 'Roman',
        text: 'On the death of Attila he entered the service of the Roman princes.',
      },
      {
        ref: 'SSP 159.1',
        names: 'Roman',
        text: 'He reigned fourteen years, from 476 to 490, a. d., but the Roman Empire of the West was a thing of the past.',
        shares: ['fall-of-the-west-476'],
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 159.2',
        names: 'Rome',
        text: 'Rome was now broken into fragments, and the ten divisions presented to the prophet Daniel were each given power.',
      },
      {
        ref: 'SSP 159.3',
        names: 'Roman',
        text: 'In the distress caused by the numerous invasions of the barbarians, the bishop of the Roman diocese had acted well his part.',
      },
      {
        ref: 'SSP 160.1',
        names: 'Rome',
        text: 'The fall of Rome was a mighty shaking up of nations, divinely symbolized by the trumpets blown by angels who stand in the presence of God.',
      },
      {
        ref: 'SSP 164.1',
        names: 'Romans',
        text: 'The rapid progress which attended the Saracen arms was due, in great measure, to the strife between the Romans and Chosroes, the head of the modern Persian Empire.',
      },
      {
        ref: 'SSP 172.2',
        names: 'Rome',
        text: 'The Turkish power had been bound, in a measure, by Rome; for as long as Rome held Constantinople, the Saracen power was limited in the East.',
      },
      {
        ref: 'SSP 191.1',
        names: 'Roman',
        text: 'The eighth chapter portrays the fall of the Western Roman Empire.',
        shares: ['fall-of-the-west-476'],
      },
      {
        ref: 'SSP 192.1',
        names: 'Rome',
        text: 'The barbarians in 476 left Rome in a divided state.',
        dated: {
          words: '476',
          year: {
            year: 476,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 195.2',
        names: 'Rome',
        text: 'This power was established in Rome in 538 a. d. on the ruins of the Western Empire, and continued until 1798 a. d.',
      },
      {
        ref: 'SSP 201.2',
        names: 'Roman',
        text: 'most closely to the truths developed in the withdrawal from Roman tyranny, have taken the lead in the work of education, in invention, in',
      },
      {
        ref: 'SSP 210.2',
        names: 'Roman',
        text: 'for a mighty Prince who would deliver them from the Roman yoke.',
      },
      {
        ref: 'SSP 211.1',
        names: 'Rome',
        text: 'severed; else the earth would have been destroyed, and neither Rome, with its boasted grandeur, nor Satan, with all his power, could have saved',
      },
      {
        ref: 'SSP 214.1',
        names: 'Rome',
        text: '“There appeared another wonder in heaven;” it was the opposing power of Satan embodied in the ruling monarchy of earth-the empire of Rome, with Cæsar Augustus at its head.',
      },
      {
        ref: 'SSP 214.2',
        names: 'Rome',
        text: 'Rome, at the time of the first advent, had, in her conquest about the Mediterranean, gained control of Palestine, the home of the Jews.',
      },
      {
        ref: 'SSP 217.2',
        names: 'Rome',
        text: 'the whole history of Satan,-the power behind the throne of Rome in its evil doings toward the Christ.',
      },
      {
        ref: 'SSP 218.1',
        names: 'Romans',
        text: 'saw the jealousy among Jewish rulers, the cruelty of the Romans; and as the cross was approached, the pain which pierced them was akin',
      },
      {
        ref: 'SSP 220.2',
        names: 'Rome',
        text: 'The papacy was established at Rome in 538 a. d. for twelve hundred and sixty years,-the “thousand two hundred and three score days” of',
      },
      {
        ref: 'SSP 225.1',
        names: 'Rome',
        text: '226 of them in the order of their existence, were Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SSP 227.2',
        names: 'Rome',
        text: 'The successor of Greece was Rome, and profiting by past failures, the devil combined the strength of all preceding kingdoms in this fourth.',
      },
      {
        ref: 'SSP 227.3',
        names: 'Rome',
        text: 'past, the power which was controlling in the growth of Rome, experimented on that nation, seeking for that form of administration which would best',
      },
      {
        ref: 'SSP 228.1',
        names: 'Cæsars',
        text: 'Paul himself preached Christ to the household of the Cæsars; and emperors found that though they might spurn the teachings of the Christ, yet',
      },
      {
        ref: 'SSP 229.1',
        names: 'Rome',
        text: 'The ancient city was left to the papal power and the pope occupied in Rome a throne higher than any occupied by the Cæsars.',
      },
      {
        ref: 'SSP 234.2',
        names: 'Rome',
        text: 'Rome sprang into existence in the midst of many peoples; the beast arose from the sea, but away from all the strife, outside the',
      },
      {
        ref: 'SSP 239.1',
        names: 'Rome',
        text: 'When unable to check the onward march of freedom, as it was started in America, the more wary plans, which had been combined in Rome, were introduced into America.',
      },
      {
        ref: 'SSP 239.2',
        names: 'Rome',
        text: 'Wall Street dictates to thousands; and the masses pay their Peter’s pence to the moneyed classes as surely as it was ever exacted in Rome.',
      },
      {
        ref: 'SSP 240.1',
        names: 'Rome',
        text: 'The professed Protestant nation is imitating the papal power of Rome, thus forming the image to the beast.',
      },
      {
        ref: 'SSP 241.1',
        names: 'Rome',
        text: 'the Babylon, which swayed the world from her seat at Rome.',
      },
      {
        ref: 'SSP 242.2',
        names: 'Rome',
        text: 'truly as the enrollment of Augustus Cæsar, the taxgatherer of Rome, brought the parents of Jesus to the attention of the nation.',
      },
      {
        ref: 'SSP 243.2',
        names: 'Rome',
        text: 'Rome has been portrayed from all sides, and so definitely described that it cannot be mistaken.',
      },
      {
        ref: 'SSP 244.3',
        names: 'Rome',
        text: 'sides by the concentrated iniquity of Babylon, Persia, Greece, and Rome.',
      },
      {
        ref: 'SSP 283.2',
        names: 'Rome',
        text: 'The principles which made Rome the most oppressive government, are revived and strengthened.',
      },
      {
        ref: 'SSP 293.1',
        names: 'Rome',
        text: '294 whore, from her capital at Rome, the seven hilled city, controlled the nations of Europe.',
      },
      {
        ref: 'SSP 295.1',
        names: 'Rome',
        text: 'This was true in all the heathen kingdoms, Babylon, Persia, Greece, and Rome, until after the birth of Christ.',
      },
      {
        ref: 'SSP 296.1',
        names: 'Roman',
        text: 'The Roman nation was the recognized mistress of the world in the days of the Saviour.',
      },
      {
        ref: 'SSP 296.2',
        names: 'Roman',
        text: 'ten horns, identifying it with the government of the Western Roman Empire, described in the thirteenth chapter of Revelation and in the seventh chapter',
      },
      {
        ref: 'SSP 297.1',
        names: 'Rome',
        text: 'Rome, as a pagan nation, often shed blood; all the universal',
      },
      {
        ref: 'SSP 300.1',
        names: 'Rome',
        text: 'church that was once pure, united with the government of Rome, and was known as the papacy, God called her Babylon the Great, the',
      },
      {
        ref: 'SSP 304.3',
        names: 'Roman',
        text: 'The Roman See gained power gradually.',
      },
      {
        ref: 'SSP 305.1',
        names: 'Rome',
        text: 'they were, at the feet of the high priest of Rome.”',
      },
      {
        ref: 'SSP 305.2',
        names: 'Rome',
        text: 'For years England, as a government, paid to Rome a tribute of a thousand marks.',
      },
      {
        ref: 'SSP 306.1',
        names: 'Rome',
        text: 'The treatment of Columbus by the Spanish government, one of the daughters of Rome, is an illustration of the tyranny exercised over body and mind.',
      },
      {
        ref: 'SSP 306.2',
        names: 'Rome',
        text: 'The messages sent to Babylon, the city, concerning its overthrow, were repeated to Rome in the person of the martyrs.',
      },
      {
        ref: 'SSP 307.2',
        names: 'Rome',
        text: 'The hatred which Europe once manifested toward the central ecclesiastical power is fast disappearing; and before the outpouring of the plagues, there will be general agreement to exalt Rome.',
      },
      {
        ref: 'SSP 309.2',
        names: 'Rome',
        text: 'What Rome of the Middle Ages accomplished under the cover of darkness, modern Babylon will repeat in the full blaze of intellectual life.',
      },
      {
        ref: 'SSP 321.2',
        names: 'Roman',
        text: 'They who were prepared to slay the people of God, fall, as did the Roman guard when the angel of the resurrection drew near to the earth.',
      },
      {
        ref: 'SSP 345.1',
        names: 'Rome',
        text: 'had been condemned, his name recorded on the books of Rome as a criminal and an exile; what joy, then, must have come to',
      },
      {
        ref: 'SSTR 1.1',
        names: 'Roman',
        text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
      },
      {
        ref: 'SSTR 1.2',
        names: 'Rome',
        text: 'The first decisive step in the downfall of Rome, was the removal of the seat of empire from the west to the east.',
      },
      {
        ref: 'SSTR 1.3',
        names: 'Roman',
        text: 'The sounding of the seven trumpets I understand to shadow forth the instrumentalities by which the 2 Roman empire was to be overthrown and subverted, and finally ruined.',
      },
      {
        ref: 'SSTR 3.1',
        names: 'Rome',
        text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself, “the scourge of God.”',
      },
      {
        ref: 'SSTR 5.2',
        names: 'Rome',
        text: 'to the courts of Arcadius and Honorius, (of Constantinople and Rome,) till he declared and executed his resolution of invading the dominions of the',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 6.1',
        names: 'Romans',
        text: 'enjoyed the proud satisfaction of seeing the emperor of the Romans fly before him.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 6.2',
        names: 'Rome',
        text: 'But although Alaric thus put to flight the emperor 7 of the west, deliverance soon came, and Rome was saved from his hands.',
      },
      {
        ref: 'SSTR 7.1',
        names: 'Rome',
        text: 'the northern extremity of Germany almost to the gates of Rome, and left the remains of his army to achieve the destruction of the',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 8.1',
        names: 'Rome',
        text: 'Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed a state of quiet and prosperity, which',
      },
      {
        ref: 'SSTR 9.3',
        names: 'Roman',
        text: 'of the first trumpet, the first storm that pervaded the Roman earth, and the first fall of Rome.',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 10.1',
        names: 'Rome',
        text: '“A furious tempest was excited among the nations of Germany; from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 10.4',
        names: 'Roman',
        text: 'The union of the Roman empire was dissolved; its genius was humbled in the dust; and armies of unknown barbarians, issuing from the frozen',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SSTR 13.2',
        names: 'Romans',
        text: 'In the obscurity of the night these destructive vessels were impelled against the unguarded and unsuspecting fleet of the Romans, who were awakened by a sense of their instant danger.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 14.3',
        names: 'Roman',
        text: '“A third angel sounded;—and a third name is associated with the downfall of the Roman empire.',
        cites: 'Keith',
      },
      {
        ref: 'SSTR 15.1',
        names: 'Roman',
        text: 'Alaric and Genseric, in the decline and fall of the Roman empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 15.2',
        names: 'Rome',
        text: 'spread desolation along its coast, throughout the long-extended territory of Rome, which was then finally separated from the empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 15.3',
        names: 'Rome',
        text: 'west;’ and in the overthrow of the naval power of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 16.2',
        names: 'Rome',
        text: 'in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'SSTR 16.3',
        names: 'Roman',
        text: 'the full extent of the term as applicable to the Roman empire, and the wide scene over which the hail and fire swept on',
      },
      {
        ref: 'SSTR 18.1',
        names: 'Romans',
        text: 'But as the barbarian despised, or affected to despise, the Romans of the east, whom he had so often vanquished, he soon declared his',
      },
      {
        ref: 'SSTR 18.2',
        names: 'Romans',
        text: 'An alliance was formed between the Romans and Visigoths.',
      },
      {
        ref: 'SSTR 20.1',
        names: 'Rome',
        text: '“‘The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating, by a solemn and suppliant embassy, the wrath of Attila.',
      },
      {
        ref: 'SSTR 20.2',
        names: 'Romans',
        text: 'of waters, he concluded a treaty of peace with the Romans, ‘at the conflux of the lake and river,’ on the spot where Mincius',
      },
      {
        ref: 'SSTR 21.1',
        names: 'Roman',
        text: 'imply that it came from beyond the bounds of the Roman Empire, on part of which it fell.',
      },
      {
        ref: 'SSTR 22.4',
        names: 'Rome',
        text: 'The western emperor, with the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
      },
      {
        ref: 'SSTR 23.1',
        names: 'Roman',
        text: 'his reign, which was marked by the extinction of the Roman empire in the west, did not leave a memorable era in the history',
      },
      {
        ref: 'SSTR 23.4',
        names: 'Roman',
        text: '“At the voice of the first angel, and the blast of his trumpet, the whole Roman world was in agitation, and ‘the storms of war’ passed over it all.',
      },
      {
        ref: 'SSTR 24.1',
        names: 'Rome',
        text: '“Though the union of the empire was dissolved there was still an emperor in Rome.',
      },
      {
        ref: 'SSTR 24.2',
        names: 'Roman',
        text: 'invasions, was enough to destroy the lasts remaining parts of Roman greatness in Italy, and to abolish the office and the name of the',
      },
      {
        ref: 'SSTR 24.3',
        names: 'Rome',
        text: 'Long had the emperor of Rome shone and ruled in the earth, like the sun in the firmament.',
      },
      {
        ref: 'SSTR 25.1',
        names: 'Caesars',
        text: 'The throne of the Caesars had for ages been the sun of the world; while other kings were designated as stars.',
      },
      {
        ref: 'SSTR 25.2',
        names: 'Roman',
        text: 'that assembly, in their last act of obedience to a Roman prince, still affected the spirit of freedom and the forms of the constitution.',
      },
      {
        ref: 'SSTR 26.1',
        names: 'Rome',
        text: '“The power and the glory or Rome, as bearing rule over any nation, became extinct.',
      },
      {
        ref: 'SSTR 27.1',
        names: 'Roman',
        text: 'The imperial Roman power, of which either Rome or Constantinople had been jointly or singly the seat, whether in the west or the east',
      },
      {
        ref: 'SSTR 27.2',
        names: 'Roman',
        text: 'the third part of the sun was smitten, and the Roman imperial power was at an end in the city of the Caesars, yet',
      },
      {
        ref: 'SSTR 28.1',
        names: 'Roman',
        text: '‘The Roman consulship extinguished by Justinian, A. D. 541,’ is the title of the last paragraph of the fortieth chapter of Gibbon’s History of',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 28.2',
        names: 'Rome',
        text: '“The calamities of imperial Rome, in its downfall, were told to the very last of them, till Rome 29 was without an emperor, a consul, or a senate.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 29.1',
        names: 'Rome',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the eastern empire.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 30.4',
        names: 'Roman',
        text: '“The Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were the instruments by which a false religion became',
      },
      {
        ref: 'SSTR 31.1',
        names: 'Rome',
        text: 'The imperial power of the city of Rome was annihilated, and the office and the name of the emperor of the west was abolished for a season.',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.5',
        names: 'Romans',
        text: 'elapse, victory should again return to the banners of the Romans.’',
      },
      {
        ref: 'SSTR 32.2',
        names: 'Roman',
        text: '“Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'SSTR 32.3',
        names: 'Roman',
        text: 'to specify the annual tribute or the ransom of the Roman empire: a thousand talents of gold, a thousand talents of silver, a thousand',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Roman',
        text: 'Even the overthrow of the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators',
      },
      {
        ref: 'SSTR 33.1',
        names: 'Roman',
        text: 'insult with impunity the capital of the east; while the Roman emperor explored his perilous way through the Black Sea and the mountains of',
      },
      {
        ref: 'SSTR 34.2',
        names: 'Roman',
        text: '“The Roman emperor was not strengthened by the conquests which he achieved; and a way was prepared at the same time, and by the',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Roman',
        text: '‘and the first war of the Mahometans 36 against the Roman empire.’',
      },
      {
        ref: 'SSTR 36.2',
        names: 'Caesars',
        text: 'Cyrus, and Heraclius was gallantly defending the empire of the Caesars against him; while idolatry and metaphysics were diffusing their baneful influence through the',
      },
      {
        ref: 'SSTR 36.3',
        names: 'Roman',
        text: 'tutelar saints were honored—and when the ‘mutual destruction’ of the Roman and Persian empires prepared the way of the fanatic robbers—or opened the bottomless',
      },
      {
        ref: 'SSTR 37.3',
        names: 'Rome',
        text: 'erected his throne on the ruins of Christianity and of Rome.',
      },
      {
        ref: 'SSTR 38.2',
        names: 'Roman',
        text: 'overspread the earth, and speedily extended their ravages over the Roman empire, from east to west.',
      },
      {
        ref: 'SSTR 42.3',
        names: 'Roman',
        text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were',
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 45.6',
        names: 'Romans',
        text: 'the Arabs was not like that of the Greeks and Romans, the efforts of a firm and compact infantry: their military force was chiefly',
      },
      {
        ref: 'SSTR 47.3',
        names: 'Roman',
        text: 'Undoubtedly, the same they were afterwards to slay; [see verse 15.] “The third part of men,” or third of the Roman empire—the Greek division of it.',
      },
      {
        ref: 'SSTR 51.4',
        names: 'Caesars',
        text: 'And the eastern 52 city of the Caesars became the seat of the Ottoman empire.',
      },
      {
        ref: 'SSTR 52.3',
        names: 'Roman',
        text: 'Gibbon describes the first invasion of the Roman territories by the Turks, thus: “The myriads of Turkish horse overspread a frontier of six hundred',
        shares: ['seljuk-sultans'],
        cites: 'Gibbon',
      },
      {
        ref: 'SSTR 53.1',
        names: 'Roman',
        text: 'unknown before, 54 were the death-knell and doom of the Roman empire.',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 132.1',
        names: 'Roman',
        text: 'The great leading features of Daniel’s visions were the four great governments of antiquity, beginning with the Babylonian, and ending with the Roman, in its papal form.',
      },
      {
        ref: 'PREX2 132.2',
        names: 'Rome',
        text: 'The first decisive step, as has been already remarked, in the downfall of Rome, was the removal of the seat of empire from the west to the east.',
      },
      {
        ref: 'PREX2 132.3',
        names: 'Roman',
        text: 'The sounding of the seven trumpets I understand to shadow forth the instrumentalities by 133 which the Roman empire was to be overthrown and subverted, and finally ruined.',
      },
      {
        ref: 'PREX2 134.2',
        names: 'Rome',
        text: 'The first sore and heavy judgment which fell on western Rome in its downward course, was the war with the Goths under Alaric, styled by himself “the scourge of God.”',
      },
      {
        ref: 'PREX2 136.2',
        names: 'Rome',
        text: 'to the courts of Arcadius and Honorius, (of Constantinople and Rome,) till he declared and executed his resolution of invading the dominions of the',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 137.1',
        names: 'Romans',
        text: 'enjoyed the proud satisfaction of seeing the emperor of the Romans fly before him.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 138.1',
        names: 'Rome',
        text: 'But although Alaric thus put to flight the emperor of the west, deliverance soon came, and Rome was saved from his hands.',
      },
      {
        ref: 'PREX2 138.2',
        names: 'Rome',
        text: 'the northern extremities of Germany almost to the gates of Rome, and left the remains of his army to achieve the destruction of the',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 139.1',
        names: 'Rome',
        text: 'Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed a state of quiet and prosperity, which',
      },
      {
        ref: 'PREX2 140.3',
        names: 'Roman',
        text: 'of the first trumpet, the first storm that pervaded the Roman earth, and the first fall of Rome.',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 141.1',
        names: 'Rome',
        text: '“A furious tempest was excited among the nations of Germany; from the northern extremity of which the barbarians marched almost to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 142.1',
        names: 'Roman',
        text: 'The union of the Roman empire was dissolved; its genius was humbled in the dust; and armies of unknown barbarians, issuing from the frozen',
        cites: 'Gibbon’s',
      },
      {
        ref: 'PREX2 144.2',
        names: 'Romans',
        text: 'In the obscurity of the night these destructive vessels were impelled against the unguarded and unsuspecting fleet of the Romans, who were awakened by a sense of their instant danger.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 146.1',
        names: 'Roman',
        text: 'a third name is associated with the downfall of the Roman empire-The sounding of the trumpets manifestly denotes the order of the commencement, not',
        cites: 'Keith',
      },
      {
        ref: 'PREX2 146.2',
        names: 'Roman',
        text: 'Alaric and Genseric, in the decline and fall of the Roman empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 146.3',
        names: 'Rome',
        text: 'spread desolation along its coast, throughout the long-extended territory of Rome, which was then finally separated from the 147 empire.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 147.1',
        names: 'Rome',
        text: 'west;’ and in the overthrow of the naval power of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 147.3',
        names: 'Rome',
        text: 'in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'PREX2 148.1',
        names: 'Roman',
        text: 'the full extent of the term as applicable to the Roman empire, and the wide scene over which the hail and fire swept on',
      },
      {
        ref: 'PREX2 149.1',
        names: 'Romans',
        text: 'But as the barbarian despised, or affected to despise, the Romans of the east, whom he had so often vanquished, he soon, declared his',
      },
      {
        ref: 'PREX2 149.2',
        names: 'Romans',
        text: 'An alliance was formed between the Romans and Visigoths.',
      },
      {
        ref: 'PREX2 151.1',
        names: 'Rome',
        text: '“‘The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating, by a solemn and suppliant embassy, the wrath of Attila.',
      },
      {
        ref: 'PREX2 151.2',
        names: 'Romans',
        text: 'of waters, he concluded a treaty of peace with the Romans, ‘at the conflux of the lake and river,’ on the spot where Mincius',
      },
      {
        ref: 'PREX2 153.5',
        names: 'Rome',
        text: 'The western emperor, with 154 the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
      },
      {
        ref: 'PREX2 154.1',
        names: 'Roman',
        text: 'his reign, which was marked by the extinction of the Roman empire in the west, did not leave a memorable era in the history',
      },
      {
        ref: 'PREX2 154.4',
        names: 'Roman',
        text: '“At the voice of the first angel, and the blast of his trumpet, the whole Roman world was in agitation, and ‘the storms of war’ passed over it all.',
      },
      {
        ref: 'PREX2 155.1',
        names: 'Rome',
        text: '“Though the union of the empire was dissolved, there was still an emperor in Rome.',
      },
      {
        ref: 'PREX2 155.2',
        names: 'Roman',
        text: 'invasions, was enough to destroy the last remaining parts of Roman greatness in Italy, and to abolish the office and the name of emperor',
      },
      {
        ref: 'PREX2 155.3',
        names: 'Rome',
        text: 'Long had the emperor of Rome shone and ruled in the earth, like the sun in the firmament.',
      },
      {
        ref: 'PREX2 156.1',
        names: 'Cæsars',
        text: 'The throne of the Cæsars had for ages been the sun of the world; while other kings were designated as stars.',
      },
      {
        ref: 'PREX2 156.2',
        names: 'Roman',
        text: 'that assembly, in their last act of obedience to a Roman prince, still affected the spirit of freedom and the forms of the constitution.',
      },
      {
        ref: 'PREX2 157.1',
        names: 'Rome',
        text: '“The power and the glory of Rome, as bearing rule over any nation, became extinct.',
      },
      {
        ref: 'PREX2 158.1',
        names: 'Roman',
        text: 'The imperial Roman power, of which either Rome or Constantinople had been jointly or singly the seat, whether in the west or the east',
      },
      {
        ref: 'PREX2 158.2',
        names: 'Roman',
        text: 'the third part of the sun was smitten, and the Roman imperial power was at an end in the city of the Cæsars, yet',
      },
      {
        ref: 'PREX2 159.1',
        names: 'Roman',
        text: '‘The Roman consulship extinguished by Justinian, A. D. 541,’ is the title of the last paragraph of the fortieth chapter of Gibbon’s History of',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.1',
        names: 'Rome',
        text: '“The calamities of imperial Rome, in its downfall, were told to the very last of them, till Rome was without an emperor, a consul, or a senate.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 160.2',
        names: 'Rome',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the Eastern empire.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 161.4',
        names: 'Roman',
        text: '“The Roman empire declined, as it arose, by conquest; but the Saracens and the Turks were 162 the instruments by which a false religion',
      },
      {
        ref: 'PREX2 162.1',
        names: 'Rome',
        text: 'The imperial power of the city of Rome was annihilated, and the office and the name of emperor of the west was abolished for a season.',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 163.2',
        names: 'Romans',
        text: 'elapse, victory should again return to the banners of the Romans.’',
      },
      {
        ref: 'PREX2 163.4',
        names: 'Roman',
        text: '“Chosroes subjugated the Roman possessions in Asia, and Africa.',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Roman',
        text: 'Even the overthrow of the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators',
      },
      {
        ref: 'PREX2 164.2',
        names: 'Roman',
        text: 'insult with impunity the capital of the east; while the Roman emperor explored his perilous way through the Black Sea and the mountains of',
      },
      {
        ref: 'PREX2 165.2',
        names: 'Roman',
        text: '“The Roman emperor was not strengthened by the conquests which he achieved; and a way was prepared at the same time, and by the',
      },
      {
        ref: 'PREX2 166.3',
        names: 'Roman',
        text: 'Arabia,’ ‘and the first war of the Mahometans against the Roman empire.’-And the fifth angel sounded, and I saw a star fall from heaven',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 167.2',
        names: 'Cæsars',
        text: 'Cyrus, and Heraclius was gallantly defending the empire of the Cæsars against him; while idolatry and metaphysics were diffusing their baleful influence through the',
      },
      {
        ref: 'PREX2 168.1',
        names: 'Roman',
        text: 'tutelary saints were honored-and when the ‘mutual destruction’ of the Roman and Persian empires prepared the way of the fanatic robbers,-or opened the bottomless',
      },
      {
        ref: 'PREX2 168.4',
        names: 'Rome',
        text: 'erected his throne on the ruins of Christianity and of Rome.',
      },
      {
        ref: 'PREX2 169.3',
        names: 'Roman',
        text: 'the earth, 170 and speedily extended their ravages over the Roman empire, from east to west.',
      },
      {
        ref: 'PREX2 173.3',
        names: 'Roman',
        text: '“Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 177.2',
        names: 'Romans',
        text: 'the Arabs was not like that if the Greeks and Romans, the efforts of a irm and compact infantry: their military force was chiefly',
      },
      {
        ref: 'PREX2 178.5',
        names: 'Roman',
        text: 'Undoubtedly, the same they were afterwards to slay; [see verse 15.] “The third part of men,” or third of the Roman empire-the Greek division of it.',
      },
      {
        ref: 'PREX2 183.2',
        names: 'Cæsars',
        text: 'And the eastern city of the Cæsars became the seat of the Ottoman empire.',
      },
      {
        ref: 'PREX2 183.5',
        names: 'Roman',
        text: 'Gibbon describes the first invasion of the Roman territories by the Turks, thus:—“The myriads of Turkish horse overspread a frontier of six hundred miles',
        shares: ['seljuk-sultans'],
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 184.3',
        names: 'Roman',
        text: 'and unknown before, were the death-knell and doom of the Roman empire.',
        cites: 'Keith',
      },
      {
        ref: 'ARSH February 9,  1864, page 83.15',
        names: 'Roman',
        text: '1st Trumpet—(Revelation 8:7.)—The invasion of the Roman empire by the Northern Goths, under Alaric, a. d.',
      },
      {
        ref: 'MWV2 115.3',
        names: 'Rome',
        text: 'the Jews and their dispersion, in the fall of imperial Rome, in the overthrow of the Asiatic kingdom, and in the taking away of',
        shares: ['fall-of-the-west-476'],
      },
      {
        ref: 'MWV2 115.4',
        names: 'Rome',
        text: 'The last three trumpets will claim our attention in 116 this discourse; the first four having their accomplishment under Rome Pagan; to the last three under Rome Papal.',
      },
      {
        ref: 'MWV2 116.2',
        names: 'Rome',
        text: 'After the downfall of Pagan Rome, and the rise of the anti-Christians abomination, Mahomet promulgated a religion which evidently came from the bottomless pit',
      },
      {
        ref: 'MWV2 117.4',
        names: 'Rome',
        text: 'By those men having not the seal of God, etc., I understand the anti-Christian church, or Papal Rome.',
      },
      {
        ref: 'PSC 146.3',
        names: 'Roman',
        text: 'four years, Christians suffered every indignity and torment, throughout the Roman empire, which ingenious cruelty could invent.',
      },
      {
        ref: 'PSC 147.2',
        names: 'Roman',
        text: 'The sea here spoken of was the Roman empire.',
      },
      {
        ref: 'PSC 148.1',
        names: 'Roman',
        text: 'The Arian heresy spread itself all over the Christian world, and probably one third of the provinces which were tributary to the Roman empire embraced Arianism.',
      },
      {
        ref: 'PSC 153.1',
        names: 'Roman',
        text: 'It was given them after the rise of the Ottoman empire, to torment or harass and weaken men (the Roman empire in the east) five months.',
      },
      {
        ref: 'PSC 154.1',
        names: 'Rome',
        text: 'During that length of time, the eastern empire of Rome was harassed beyond measure by the Ottoman power, but was not subjected entirely to it.',
      },
      {
        ref: 'PSC 155.1',
        names: 'Roman',
        text: 'The last third of the ancient Roman empire was now reduced by Turkish arms.',
      },
      {
        ref: 'PSC 161.1',
        names: 'Rome',
        text: 'of all bishops and churches, and by his arms reduced Rome, rescued it from the Goths, and left the way open for the bishop',
      },
      {
        ref: 'PSC 163.2',
        names: 'Roman',
        text: 'The judgments sent on the Roman earth during the reign of popery, are represented as being by the authority of the two witnesses.',
      },
      {
        ref: 'PSC 163.3',
        names: 'little horn',
        text: 'the end of that same period the power of the little horn is to be broken.',
      },
      {
        ref: 'PSC 166.1',
        names: 'Roman',
        text: '“And they that dwell on the earth (the Roman earth) shall rejoice over them, and make merry, and shall send gifts one to another',
      },
      {
        ref: 'PSC 167.1',
        names: 'Rome',
        text: 'In 1798, Rome was taken by the French, the pope deposed, and carried away captive to France, where he died in exile the next year.',
      },
      {
        ref: 'PSC 168.2',
        names: 'Roman',
        text: '(Roman earth.)',
      },
      {
        ref: 'APEC 114.4',
        names: 'Rome',
        text: 'Like the Pope of Rome, the Turkish Sultan has exercised supreme power, both civil and ecclesiastical, throughout his dominions.',
      },
      {
        ref: 'HST August 1,  1840, page 70.8',
        names: 'Roman',
        text: 'part of men, or the third part of the old Roman empire; that part included in the Greek empire.',
      },
      {
        ref: 'SOT1 221.2',
        names: 'Roman',
        text: 'the midst of persecution ; and the power of the Roman empire, after the subversion of Jerusalem, extended over the world, and was unchallenged',
      },
      {
        ref: 'SOT1 221.3',
        names: 'Rome',
        text: 'trumpets denote the successive events which caused the downfall of Rome, and that the fifth and sixth trumpets, or the first and second woe',
      },
      {
        ref: 'SOT1 223.2',
        names: 'Roman',
        text: 'The Roman empire, according to other prophecies, was indeed to be subverted, and to be divided into various kingdoms.',
      },
      {
        ref: 'SOT1 223.3',
        names: 'Rome',
        text: 'The western empire, that of Rome itself, was repeatedly attacked, and finally subverted by the',
      },
      {
        ref: 'SOT1 224.2',
        names: 'Roman',
        text: 'to the historian of the decline and fall of the Roman empire, whose province it is and whose subject it forms.',
      },
      {
        ref: 'SOT1 224.4',
        names: 'Roman',
        text: 'At the beginning of the 30th chapter of his history, Gibbon thus describes the first irruption of the Goths on the Roman empire :—',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 224.5',
        names: 'Rome',
        text: '“If the subjects of Rome could be ignorant of their obligations to the great Theodosius, they were too soon convinced, how painfully the spirit',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 225.4',
        names: 'Romans',
        text: 'When resisted and attacked by Stilicho, the general of the Romans, Alaric concluded a treaty with the eastern emperor, and',
      },
      {
        ref: 'SOT1 226.2',
        names: 'Rome',
        text: 'to the courts of Arcadius and Honorius (of Constantinople and Rome,) till he declared and executed his resolution of invading the dominions of the',
      },
      {
        ref: 'SOT1 226.3',
        names: 'Roman',
        text: 'The learned Rufinus, who was summoned by his enemies to appear before a Roman synod, wisely preferred the dangers of a besieged city; and the barbarians',
      },
      {
        ref: 'SOT1 227.3',
        names: 'Rome',
        text: 'Stilicho alone had courage and authority to resist this disgraceful measure, which would have abandoned Rome and Italy to',
      },
      {
        ref: 'SOT1 228.3',
        names: 'Roman',
        text: 'The fortresses of the Rhine were abandoned ; and the safety of Gaul was protected only by the faith of the Germans, and the ancient terror of the Roman name.',
      },
      {
        ref: 'SOT1 229.3',
        names: 'Rome',
        text: 'But the imperial power of Rome, though apparently about to be extinguished, was not to be destroyed—the sun was not to be smitten, nor',
      },
      {
        ref: 'SOT1 229.4',
        names: 'Roman',
        text: 'on the earth, and had not extended over all the Roman world.',
      },
      {
        ref: 'SOT1 230.3',
        names: 'Roman',
        text: 'the secret and remote causes of the fall of the Roman empire.',
      },
      {
        ref: 'SOT1 231.4',
        names: 'Rome',
        text: 'at their approach within an hundred and eighty miles of Rome, and anxiously compared the danger which they had escaped, with the new perils',
      },
      {
        ref: 'SOT1 231.7',
        names: 'Roman',
        text: 'afterwards retreated, may be considered as the fall of the Roman empire in the countries beyond the Alps ; and the barriers which had',
      },
      {
        ref: 'SOT1 232.2',
        names: 'Rome',
        text: 'Franks, and the neutrality of the Alemanni, the subjects of Rome, unconscious of the approaching calamities, enjoyed the state of quiet and prosperity, which',
      },
      {
        ref: 'SOT1 232.3',
        names: 'Rome',
        text: 'one part of the empire to another, the power of Rome was broken, in regions which neither Goths, nor Vandals, nor Germans reached.',
      },
      {
        ref: 'SOT1 233.3',
        names: 'Rome',
        text: 'throne was no longer compromised, even by the fall of Rome, the city of the Cæsars was thrice besieged and finally sacked by Alaric',
      },
      {
        ref: 'SOT1 233.4',
        names: 'Rome',
        text: 'directed, and even compelled, his march to the gates of Rome.',
      },
      {
        ref: 'SOT1 233.5',
        names: 'Romans',
        text: 'sack of Rome) a cruel slaughter was made of the Romans; and that the streets were filled with dead bodies, which remained without burial',
      },
      {
        ref: 'SOT1 234.2',
        names: 'Rome',
        text: 'The palaces of Rome were stripped of their splendid and costly furniture.',
      },
      {
        ref: 'SOT1 234.3',
        names: 'Roman',
        text: 'of the first trumpet, the first storm that pervaded the Roman earth, and the first fall of Rome.',
      },
      {
        ref: 'SOT1 235.2',
        names: 'Romans',
        text: 'And the emperor of the Romans fled before the king of the Goths.',
      },
      {
        ref: 'SOT1 236.5',
        names: 'Roman',
        text: 'The union of the Roman empire was dissolved; its genius was humbled in the dust; and armies of unknown barbarians, issuing from the frozen',
      },
      {
        ref: 'SOT1 237.4',
        names: 'Roman',
        text: 'whole world in subjection and awe, the union of the Roman empire was dissolved, on the sounding of the first trumpet ; and in',
      },
      {
        ref: 'SOT1 237.5',
        names: 'Rome',
        text: 'the hopes of plenty and pleasure; and Albinus, prefect of Rome, informed the court, with some anxiety and surprise, that, in a single day',
      },
      {
        ref: 'SOT1 238.2',
        names: 'Rome',
        text: 'Africa had hitherto been the granary of Rome, and, in days of peril, the retreat and refuge of the Romans.',
      },
      {
        ref: 'SOT1 238.3',
        names: 'Roman',
        text: '“ The apparent tranquillity,” continues Gibbon, “ was soon disturbed by the approach of an hostile armament from the country which afforded the daily subsistence of the Roman people.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 238.4',
        names: 'Rome',
        text: 'but in none of the stages of its overthrow was Rome destined to fall by internal dissension or revolt; but every part of the',
      },
      {
        ref: 'SOT1 239.3',
        names: 'Roman',
        text: 'names of Alaric and Attila, in the destruction of the Roman empire; or, in other words, who, as well as they, obeyed the trumpet',
      },
      {
        ref: 'SOT1 240.3',
        names: 'Roman',
        text: 'been exasperated rather than reclaimed by their dread of the Roman arms.',
      },
      {
        ref: 'SOT1 240.4',
        names: 'Roman',
        text: '“ The long and narrow tract of the African coast was filled with frequent monuments of Roman art and magnificence.',
      },
      {
        ref: 'SOT1 241.3',
        names: 'Rome',
        text: 'the whole coast of Africa, and on the fleets of Rome.',
      },
      {
        ref: 'SOT1 241.4',
        names: 'Rome',
        text: 'The naval power of Rome was unequal to the task of saving even the imperial city from the ravages of the Vandals.',
      },
      {
        ref: 'SOT1 242.2',
        names: 'Rome',
        text: 'elapsed since the Gothic invasion, the pomp and luxury of Rome were in some measure restored, and it was difficult either to escape, or',
      },
      {
        ref: 'SOT1 242.3',
        names: 'Rome',
        text: 'After Genseric had secured the empire of the Mediterranean, the emperors of Rome and of Constantinople strove in vain to dispossess him of his power.',
      },
      {
        ref: 'SOT1 243.5',
        names: 'Romans',
        text: 'In the obscurity of the night these destructive vessels were impelled against the unguarded and unsuspecting fleet of the Romans, who were awakened by a sense of their instant danger.',
      },
      {
        ref: 'SOT1 244.6',
        names: 'Roman',
        text: 'A third angel sounded;—and a third name is associated with the downfall of the Roman empire.',
      },
      {
        ref: 'SOT1 245.3',
        names: 'Roman',
        text: 'Alaric and Genseric, in the decline and fall of the Roman empire.',
      },
      {
        ref: 'SOT1 245.4',
        names: 'Rome',
        text: 'spread desolation along its coast, throughout the long-extended territory of Rome, which was then finally separated from the empire.',
      },
      {
        ref: 'SOT1 245.5',
        names: 'Rome',
        text: 'west;” and in the overthrow of the naval power of Rome.',
      },
      {
        ref: 'SOT1 246.3',
        names: 'Rome',
        text: 'in which Genseric and Attila first assaulted the empire of Rome, and accelerated its ruin.',
      },
      {
        ref: 'SOT1 246.4',
        names: 'Roman',
        text: 'the full extent of the term as applicable to the Roman empire, and the wide scene over which the storm of hail and fire',
      },
      {
        ref: 'SOT1 247.4',
        names: 'Romans',
        text: 'But as the barbarian despised, or affected to despise, the Romans of the east, whom he had so often vanquished, he soon declared his',
      },
      {
        ref: 'SOT1 248.2',
        names: 'Romans',
        text: 'after a long and laborious march, fixed his camp under the walls of Orleans.—An alliance was formed between the Romans and Visigoths.',
      },
      {
        ref: 'SOT1 249.2',
        names: 'Rome',
        text: '“ The western emperor, with the senate and people of Rome, embraced the most salutary resolution of deprecating by a solemn and suppliant embassy',
      },
      {
        ref: 'SOT1 249.3',
        names: 'Romans',
        text: 'of waters, he concluded a treaty of peace with the Romans at the conflux of the lake and river, on the spot where the',
      },
      {
        ref: 'SOT1 252.4',
        names: 'Rome',
        text: 'The western emperor, with the senate and people of Rome, humbly and fearfully deprecated the wrath of Attila.',
      },
      {
        ref: 'SOT1 252.5',
        names: 'Rome',
        text: 'the time of the invasion of Italy by Attila, till Rome was no longer the seat of an emperor or the head of an',
      },
      {
        ref: 'SOT1 253.2',
        names: 'Rome',
        text: 'As it had been wormwood, the waters which it tainted also became wormwood to Rome; and from thence new calamities arose, which accelerated and caused the subversion of the empire.',
      },
      {
        ref: 'SOT1 253.3',
        names: 'Rome',
        text: 'After the death of Attila, the emperors both of Rome and Constantinople vainly attempted to recover from Genseric the province of Africa and the empire of the sea.',
      },
      {
        ref: 'SOT1 254.4',
        names: 'Rome',
        text: 'Ricimer, apprehensive or impatient of a superior, retired from Rome, and fixed his residence at Milan, (the palace of which had before been possessed by Attila.)',
      },
      {
        ref: 'SOT1 255.2',
        names: 'Rome',
        text: 'emperor, marched from Milan to the gates of Rome, and, fixing his camp on the banks of the Anio, impatiently expected the arrival of Olybrius, his imperial candidate.',
      },
      {
        ref: 'SOT1 255.3',
        names: 'Rome',
        text: 'Anio to the Milvian bridge, already possessed two quarters of Rome, the Vatican and the Janiculum, which are separated by the Tiber from the',
      },
      {
        ref: 'SOT1 255.4',
        names: 'Rome',
        text: 'with irresistible violence into the heart of the city, and Rome (if we may use the language of a contemporary pope), was subverted by',
      },
      {
        ref: 'SOT1 255.5',
        names: 'Rome',
        text: 'Italy was divided against itself; and Milan contended with Rome.',
      },
      {
        ref: 'SOT1 256.2',
        names: 'Rome',
        text: 'tributary streams, hordes of relentless enemies and oppressors issued against Rome, and prepared the way for its final subversion.',
      },
      {
        ref: 'SOT1 256.4',
        names: 'Roman',
        text: 'a just subject of complaint, that the life of the Roman people depended on the accidents of winds and waves.',
      },
      {
        ref: 'SOT1 256.6',
        names: 'Rome',
        text: 'in reference to the fall of the imperial power in Rome, and as affecting kings no less than their subjects, the fact that many',
      },
      {
        ref: 'SOT1 257.2',
        names: 'Roman',
        text: 'his reign, which was marked by the extinction of the Roman empire in the west, did not leave a memorable era in the history',
      },
      {
        ref: 'SOT1 257.5',
        names: 'Roman',
        text: 'first angel, and the blast of his trumpet, the whole Roman world was in agitation, and “ the storms of war” passed over it',
      },
      {
        ref: 'SOT1 258.2',
        names: 'Rome',
        text: 'which rises at its base; so the mighty empire of Rome, which had been built up by human hands, when rapidly assailed by successive',
      },
      {
        ref: 'SOT1 258.3',
        names: 'Rome',
        text: 'Though the union of the empire was dissolved, there was still an emperor in Rome.',
      },
      {
        ref: 'SOT1 258.4',
        names: 'Rome',
        text: 'the extinction of the western empire and the fall of Rome, the storm of fire and hail needed not to be renewed, nor was',
      },
      {
        ref: 'SOT1 259.2',
        names: 'Roman',
        text: 'invasions, was enough to destroy the last remaining parts of Roman greatness in Italy, and to abolish the office and the name of emperor',
      },
      {
        ref: 'SOT1 259.3',
        names: 'Rome',
        text: 'Long had the emperor of Rome shone and ruled in the earth, like the sun in the firmament.',
      },
      {
        ref: 'SOT1 259.4',
        names: 'Cæsars',
        text: 'The throne of the Cæsars had for ages been the sun of the world; while other kings were designated as stars.',
      },
      {
        ref: 'SOT1 260.2',
        names: 'Romans',
        text: 'the Romans.',
      },
      {
        ref: 'SOT1 260.5',
        names: 'Roman',
        text: 'countries to the north of the Danube; and in the Roman provinces between the river and the Alps.',
      },
      {
        ref: 'SOT1 261.2',
        names: 'Roman',
        text: 'The dangerous alliance of these strangers had oppressed and insulted the last remains of Roman freedom and dignity.',
      },
      {
        ref: 'SOT1 262.3',
        names: 'Roman',
        text: 'that assembly, in their last act of obedience to a Roman prince, still affected the spirit of freedom and the forms of the constitution.',
      },
      {
        ref: 'SOT1 263.2',
        names: 'Rome',
        text: 'statues erected to his honour in the several quarters of Rome; he entertained a friendly but ambiguous correspondence with the patrician Odoacer; and he',
      },
      {
        ref: 'SOT1 263.3',
        names: 'Rome',
        text: 'The plebeians of Rome who were fed by the hands of their master perished or disappeared as soon as his liberality was suppressed; the',
      },
      {
        ref: 'SOT1 263.4',
        names: 'Rome',
        text: 'The power and the glory of Rome, as bearing rule over any nation, became extinct.',
      },
      {
        ref: 'SOT1 264.2',
        names: 'Cæsars',
        text: 'like a second Babylon, and there was no throne, where the Cæsars had reigned.',
      },
      {
        ref: 'SOT1 264.3',
        names: 'Roman',
        text: 'Odoacer devolved on the Roman magistrates the odious and oppressive task of collecting the public revenue.',
      },
      {
        ref: 'SOT1 264.4',
        names: 'Roman',
        text: 'ambiguous consent of the emperor of the east.”‡ The imperial Roman power, of which either Rome or Constantinople had been jointly or singly the',
      },
      {
        ref: 'SOT1 265.2',
        names: 'Rome',
        text: 'The power of the Cæsars was unknown in Italy; and a Gothic king reigned over Rome.',
      },
      {
        ref: 'SOT1 265.3',
        names: 'Roman',
        text: 'the third part of the sun was smitten, and the Roman imperial power was at an end in the city of the Cæsars, yet',
      },
      {
        ref: 'SOT1 265.4',
        names: 'Roman',
        text: 'He did not spare what barbarians had hallowed. “ The Roman consulship EXTINGUISHED by Justinian A. D. 541,” is the title of the last',
        cites: 'Justin',
      },
      {
        ref: 'SOT1 266.2',
        names: 'Rome',
        text: 'down till the two former were EXTINGUISHED, in reference to Rome and Italy, which so long had ranked as the first of cities and',
      },
      {
        ref: 'SOT1 266.3',
        names: 'Rome',
        text: 'conqueror ; and Justinian once more received the keys of Rome, which, under his reign had been five times taken and recovered.',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 267.2',
        names: 'Roman',
        text: 'Ascend six hundred years, and contemplate the kings of the earth soliciting an audience, as the slaves or freedmen of the Roman senate.',
      },
      {
        ref: 'SOT1 267.3',
        names: 'Rome',
        text: 'deigned to mention, and contemplate, not the lordly senators of Rome, nor the kings of the earth awaiting their decision, but the venerable and',
      },
      {
        ref: 'SOT1 268.3',
        names: 'Rome',
        text: 'The calamities of imperial Rome, in its downfall, were told to the very last of them, till Rome was without an emperor, a consul',
      },
      {
        ref: 'SOT1 268.4',
        names: 'Rome',
        text: 'In respect to civil authority, Rome became subject to Ravenna, and Italy was a conquered province of the Eastern empire.',
      },
      {
        ref: 'SOT1 269.2',
        names: 'Romans',
        text: 'pope conferred on Charlemagne the title of emperor of the Romans.—That title was again transferred from the king of France to the emperor of',
      },
      {
        ref: 'SOT1 269.3',
        names: 'Rome',
        text: 'There was no longer an emperor in Rome to hinder or restrain the ascendancy of the pope.—He that previously letted (or hindered) was taken',
      },
      {
        ref: 'SOT1 270.2',
        names: 'Rome',
        text: 'Rome was weighed in the balance and found wanting.',
      },
      {
        ref: 'SOT1 271.2',
        names: 'Rome',
        text: 'the extinction of the imperial power of the city of Rome,—are illustrations of the revelation of Jesus Christ, and serve to bring us down',
      },
      {
        ref: 'SOT1 272.6',
        names: 'Roman',
        text: 'The Roman empire declined, as it arose, by conquest ; but the Saracens and the Turks were the instruments by which a false religion',
      },
      {
        ref: 'SOT1 273.2',
        names: 'Rome',
        text: 'city of Rome was annihilated, and the office and the name of emperor of the west was abolished for a season.',
      },
      {
        ref: 'SOT1 275.5',
        names: 'Romans',
        text: 'elapse, victory should again return to the banners of the Romans.”‡ “ At the time when this prediction is said to have been delivered',
      },
      {
        ref: 'SOT1 276.2',
        names: 'Roman',
        text: 'Chosroes subjugated the Roman possessions in Asia and Africa.',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Roman',
        text: 'Even the overthrow of the Roman empire would not have opened a door for Mahometanism, or for the progress of the Saracenic armed propagators',
      },
      {
        ref: 'SOT1 276.4',
        names: 'Roman',
        text: 'with impunity the capital of the east ; while the Roman emperor explored his perilous way through the Black Sea and the mountains of',
      },
      {
        ref: 'SOT1 277.2',
        names: 'Romans',
        text: 'The cities and palaces of Assyria were open for the first time to the Romans.',
      },
      {
        ref: 'SOT1 278.4',
        names: 'Roman',
        text: 'The Roman emperor was not strengthened by the conquests which he achieved; and a way was prepared at the same time, and by the',
      },
      {
        ref: 'SOT1 279.3',
        names: 'Rome',
        text: 'When Christianity was promulgated, Rome was in its prime.',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Roman',
        text: 'glory and magnificence, like a star, Chosroes was invading the Roman empire, Mahomet, an obscure citizen, was preaching at Mecca, and observed with secret',
      },
      {
        ref: 'SOT1 281.2',
        names: 'Roman',
        text: 'Arabia, and the first war of the Mahometans against the Roman empire.—And the fifth angel sounded, and I saw a star fall from heaven',
      },
      {
        ref: 'SOT1 282.2',
        names: 'Rome',
        text: 'Greece and Rome, the seeds of a new empire, and of a new religion, were sown in the inaccessible deserts of Arabia.',
      },
      {
        ref: 'SOT1 282.3',
        names: 'Roman',
        text: 'tutelary saints were hon-oured-and when the mutual destruction of the Roman and Persian empires prepared the way of the fanatic robbers,—or opened the bottomless',
      },
      {
        ref: 'SOT1 283.4',
        names: 'Rome',
        text: 'erected his throne on the ruins of Christianity and of Rome.',
      },
      {
        ref: 'SOT1 284.6',
        names: 'Roman',
        text: 'overspread the earth, and speedily extended their ravages over the Roman empire, from east to west.',
      },
      {
        ref: 'SOT1 285.4',
        names: 'Roman republic',
        text: '“In the victorious days of the Roman republic, it had been the aim of the senate to confine their consuls and legions to a',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 286.2',
        names: 'successors of Augustus',
        text: 'With the same rigour and success they invaded the successors of Augustus and those of Artaxerxes ; and the rival monarchies at the same',
      },
      {
        ref: 'SOT1 287.8',
        names: 'Rome',
        text: 'to despise the splendid weakness both of Rome and',
      },
      {
        ref: 'SOT1 291.3',
        names: 'Roman',
        text: 'Their constant incursions into the Roman territory, and frequent assaults on Constantinople itself, were an unceasing torment throughout the empire, which yet they were',
      },
      {
        ref: 'SOT1 292.2',
        names: 'Rome',
        text: 'third part of men, and the other to eradicate a superstitious and corrupted faith, and which was not to be extinguished but with the flames of Rome.',
      },
      {
        ref: 'SOT1 296.2',
        names: 'Romans',
        text: 'the Arabs was not like that of the Greeks and Romans, the efforts of a firm and compact infantry : their military force was',
      },
      {
        ref: 'SOT1 299.3',
        names: 'Roman',
        text: 'After the battle of Yermuck, the Roman army no longer appeared in the field; and the Saracens might securely choose among the fortified towns',
      },
      {
        ref: 'SOT1 302.4',
        names: 'Roman',
        text: 'the immediate or remote authors of the fall of the Roman empire; nor can I refuse myself to those events which, from their uncommon',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 305.3',
        names: 'Rome',
        text: 'Christendom began, after the subversion of the western empire of Rome, and when all the trumpets that had been sounded against it had terminated',
      },
      {
        ref: 'SOT1 306.4',
        names: 'Rome',
        text: 'afterwards came like a whirlwind on the Asiatic provinces of Rome; and we have now again to take up a page of their early',
      },
      {
        ref: 'SOT1 309.3',
        names: 'Roman',
        text: 'Armenia and Georgia, (A. D. 1065,) the frontier of the Roman empire, was the news of a day.',
      },
      {
        ref: 'SOT1 311.2',
        names: 'Roman',
        text: 'and Damascus; and the third, our peculiar care, invaded the Roman provinces of Asia Minor.',
      },
      {
        ref: 'SOT1 312.2',
        names: 'Roman',
        text: 'free conquest and hereditary command of the provinces of the Roman empire, and from Arzeroum to Constantinople, and the unknown regions of the West.',
      },
      {
        ref: 'SOT1 314.2',
        names: 'Roman',
        text: 'the task for which they were already prepared, threatened the Roman empire with destruction.',
      },
      {
        ref: 'SOT1 315.2',
        names: 'Roman',
        text: 'some surprise may be excited by the escape of the Roman empire, whose relics, at the time of the Mogul invasion, were dismembered by',
      },
      {
        ref: 'SOT1 320.2',
        names: 'Rome',
        text: 'bushel of oats on the altar of St. Peter’s at Rome.”*',
      },
      {
        ref: 'SOT1 325.2',
        names: 'Roman',
        text: 'In each of these instances, as we have previously seen, the Roman empire was partially destroyed ; and under the fourth trumpet the western empire was extinguished.',
      },
      {
        ref: 'SOT1 326.2',
        names: 'Rome',
        text: 'hands, notwithstanding that they pushed at both, neither Rome nor Constantinople ever fell.',
      },
      {
        ref: 'SOT1 327.2',
        names: 'Roman',
        text: 'for taking Constantinople, and subverting the last remains of the Roman empire—that the short period of twenty years alone intervened from the first Turkish',
      },
      {
        ref: 'SOT1 328.2',
        names: 'Rome',
        text: 'feed his horse on the altar of St. Peter at Rome.',
      },
      {
        ref: 'SOT1 328.3',
        names: 'Roman',
        text: 'The Roman world was now contracted to a corner of Thrace, between the Propontis and the Black Sea, about fifty miles in length and',
      },
      {
        ref: 'SOT1 329.2',
        names: 'Roman',
        text: 'But the Turks were checked again in a manner neither thought nor dreamt of by either Greek or Roman.',
      },
      {
        ref: 'SOT1 335.5',
        names: 'Rome',
        text: 'Alaric, as recorded by Gibbon, solemnly assevered, that he felt a secret and preternatural impulse, which directed, and even compelled, his march to the gates of Rome.',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 336.2',
        names: 'Romans',
        text: 'Beware of the gold and silver of the Romans; in arms we are superior; and, with the aid of God, and the prayers of',
      },
      {
        ref: 'SOT1 337.4',
        names: 'Roman',
        text: 'the maritime states might have saved the relics of the Roman name, and maintained a Christian fortress in the heart of the Ottoman empire.—Mahomet',
      },
      {
        ref: 'SOT1 338.3',
        names: 'Roman',
        text: 'crusade for the preservation of the last capital of the Roman empire, though it had sent forth seven for the recovery of a tomb.',
      },
      {
        ref: 'SOT1 339.4',
        names: 'Roman',
        text: 'days, (the twenty-fourth part of a single year,) the last Roman emperor was slain, and a barbarian Turk was seated on the throne of',
      },
      {
        ref: 'SOT1 341.4',
        names: 'Romans',
        text: 'The eastern empire of the Romans ceased; and an apostate church was punished.',
      },
      {
        ref: 'SOT1 341.5',
        names: 'Roman',
        text: 'thus announces the first irruption of the Turks into the Roman territories, in words which we here cannot but repeat—The MYRIADS of TURKISH HORSE',
      },
      {
        ref: 'SOT1 343.2',
        names: 'Roman',
        text: 'unknown before, were the death-knell and the doom of the Roman empire.',
      },
      {
        ref: 'SOT1 346.2',
        names: 'Romans',
        text: 'was fortunately reserved for the distressful period when the degenerated Romans of the East were incapable of contending with the warlike enthusiasm and useful',
      },
      {
        ref: 'SOT1 346.3',
        names: 'Roman',
        text: 'The Roman empire survived all their attacks.',
      },
      {
        ref: 'SOT1 347.4',
        names: 'Roman',
        text: 'and from Gibbon’s History, the decline and fall of the Roman empire, from the first irruption of the Goths on Rome to the last',
        cites: 'Gibbon’s',
      },
      {
        ref: 'SOT1 349.2',
        names: 'Roman',
        text: 'be dispelled by the final deliverance or destruction of the Roman empire.',
      },
      {
        ref: 'SOT1 349.4',
        names: 'Rome',
        text: 'because without its ease, could calmly trace the decline of Rome from the blaze of vain glory that encircled the Cæsars, to the dark',
      },
      {
        ref: 'SOT1 351.4',
        names: 'Roman',
        text: 'To the meaning of the third part, as a term associated with the downfall of the ancient Roman Empire, we have already adverted.',
      },
      {
        ref: 'SOT1 351.5',
        names: 'Roman',
        text: 'How, as pertaining to the Roman Empire, or the imperial power, the dynasty of the Cæsars, as well as the life of the emperor',
      },
      {
        ref: 'SOT1 352.3',
        names: 'Roman',
        text: 'sultan himself passed in triumph through the gate of St. Romanus.',
      },
      {
        ref: 'SOT1 353.4',
        names: 'Roman',
        text: 'The woe, as if with a mouth, vollied forth fire, and smoke, and brimstone; but it vanished not with the thick smoke in which the Roman empire was extinguished.',
      },
      {
        ref: 'SOT1 354.2',
        names: 'Roman empire',
        text: 'The eastern Roman empire was subdivided among Turkish despots, armed with supreme authority: their tails were like unto serpents, and had HEADS, and with them they do hurt.',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'SOT1 356.2',
        names: 'Rome',
        text: 'that reigned, throughout the fifteenth century, in the church of Rome, or among all the nations of western and northern Europe, yet he could',
      },
      {
        ref: 'SOT1 357.3',
        names: 'Roman',
        text: 'It is the remarkable testimony of the same Roman',
      },
      {
        ref: 'SOT1 357.4',
        names: 'Rome',
        text: 'the affairs which are commonly carried to the court of Rome, as the canonization of saints, the privileges of monasteries, the affairs of religious',
      },
      {
        ref: 'SOT1 359.3',
        names: 'Rome',
        text: 'others the famous Savanavola, had the courage to declare, that Rome was become the image of Babylon; and this notion was adopted by multitudes',
      },
      {
        ref: 'SOT1 359.4',
        names: 'Roman',
        text: 'The additions that were made to the Roman ritual, re-lating to the worship of the Virgin Mary, public and private prayers, the traffic of',
      },
      {
        ref: 'SOT1 361.2',
        names: 'Rome',
        text: 'from which neither the first nor yet the second woe deterred the church of Rome.',
      },
      {
        ref: 'SOT1 361.3',
        names: 'Roman',
        text: 'after having described its fall, no longer appertains to the Roman historian; and it is before the sepulchre of the martyr that the new',
      },
      {
        ref: 'SOT1 362.2',
        names: 'Cæsars',
        text: 'from that kingdom, compared to which the throne of the Cæsars was a bauble, their sceptre a straw, and all the history of their',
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
    id: 'rome-founding',
    name: 'The founding of Rome',
    kind: 'founding',
    when: {
      from: {
        year: 753,
        era: 'BC',
      },
      circa: true,
    },
    mentions: [
      {
        ref: 'DAR 240.2',
        names: 'foundation of Rome',
        text: 'of Janus was for the third time shut since the foundation of Rome, signifying that all the world was at peace; and at this',
      },
      {
        ref: 'SOT1 252.5',
        names: 'twelve centuries from the days of Romulus',
        text: 'After a duration for nearly twelve centuries from the days of Romulus, scarcely the fourth part of one elapsed from the time of the',
      },
    ],
    context:
      "Roman myth held that the city was founded by Romulus, a twin son of the god Mars who had been suckled with his brother by a she-wolf. The usual date for the founding, 753 BC, is Varro's reckoning. Digging shows instead that Rome grew from several hilltop villages which had joined into one city by the later eighth century BC.",
    references: [
      {
        title: 'Founding of Rome',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Founding_of_Rome',
        read: '2026-12-21',
        note: 'Backs the context of The founding of Rome, c. 753 BC.',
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
        ref: 'DAR 44.1',
        names: 'Nabonassar',
        text: 'In the time of Tiglath-pileser of Assyria, Nabonassar ascended the throne of Babylon in 747 B. C. He is celebrated for the chronological era',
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
        ref: 'DAR 205.2',
        names: 'Nabonassar',
        text: 'From this period downward we have the undisputed canon of Ptolemy, and the undoubted era of Nabonassar, extending below our vulgar era.',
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
        ref: 'DAR 44.1',
        names: 'Tiglath-pileser',
        text: 'In the time of Tiglath-pileser of Assyria, Nabonassar ascended the throne of Babylon in 747 B. C. He is celebrated for the chronological era',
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
      {
        title: 'Menahem',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Menahem',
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
        ref: 'DAR 44.1',
        names: 'Merodach-baladan',
        text: 'name, and which began in 747 B. C. About 720 Merodach-baladan became king of Babylon, and sent ambassadors to Hezekiah, king of Judah (see',
        cites: 'Rawlinson’s',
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
        ref: 'DAR 44.1',
        names: 'Sargon',
        text: 'A few years later, Sargon, king of Assyria, defeated and dethroned Merodach-baladan.',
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
      {
        title: 'Dur-Sharrukin',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Dur-Sharrukin',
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
        ref: 'DAR 44.1',
        names: 'Sennacherib',
        text: 'Sennacherib completed the subjection of Babylon, which he annexed to the Assyrian empire about 690 B. C. The conquest of Nineveh and the subversion',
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
        ref: 'DAR 32.2',
        names: 'Nabopollassar',
        text: 'The explanation lies in the fact that Nebuchadnezzar reigned for two years conjointly with his father, Nabopollassar.',
      },
      {
        ref: 'DAR 44.1',
        names: 'Nabopolassar',
        text: '625 B. C., by Cyaxeres the Mede, and his ally Nabopolassar, the rebellious governor of Babylon, enabled the latter to found the Babylonian empire',
        cites: 'Rawlinson’s',
      },
      {
        ref: 'DAR 44.2',
        names: 'Nabopolassar',
        text: 'Nebuchadnezzar reigned two years 45 conjointly with his father, Nabopolassar.',
      },
      {
        ref: 'SDP 31.1',
        names: 'Nabopolassar',
        text: 'He had ruled two years conjointly with his father, Nabopolassar, and two years alone; so Daniel and his fellows were serving their first year',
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
        ref: 'DAR 44.1',
        names: 'Cyaxeres',
        text: 'Assyrian empire, which was effected about 625 B. C., by Cyaxeres the Mede, and his ally Nabopolassar, the rebellious governor of Babylon, enabled the',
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
        ref: 'DAR 48.3',
        names: 'Cyaxeres',
        text: 'Cyaxeres, king of the Medes, who is called “Darius” in Daniel 5:31, summoned to his aid his nephew, Cyrus, of the Persian line, in his efforts against the Babylonians.',
      },
      {
        ref: 'DAR 107.1',
        names: 'Darius',
        text: 'Darius set over the kingdom a hundred and twenty princes, there being, as is supposed, at that time a hundred and twenty provinces in',
      },
      {
        ref: 'DAR 183.2',
        names: 'Darius',
        text: 'In the same year, which was also the first of Darius, the events narrated in this chapter occurred.',
      },
      {
        ref: 'DAR 213.2',
        names: 'Darius',
        text: 'Daniel respecting the seventy weeks, in the first year of Darius, B. C. 538, as recorded in chapter 9.',
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 222.3',
        names: 'Darius',
        text: 'The angel, after stating that he stood, in the first year of Darius, to confirm and strengthen him, turns his attention to the future.',
      },
      {
        ref: 'SDP 75.1',
        names: 'Darius',
        text: '“In that night was Belshazzar slain,” and the kingdom was given to Darius, the aged king of the Medes.',
      },
      {
        ref: 'SDP 78.1',
        names: 'Darius',
        text: 'is given in verse I of the sixth chapter, for Darius immediately placed one hundred and twenty princes over the one hundred and twenty',
      },
      {
        ref: 'SDP 81.2',
        names: 'Darius',
        text: 'Because Daniel did guard the king’s interests, Darius was about to set him over the whole realm.',
      },
      {
        ref: 'SDP 82.1',
        names: 'Darius',
        text: 'With manifest respect for the king, and with words which flattered him, a committee of the princes waited upon Darius.',
      },
      {
        ref: 'SDP 82.2',
        names: 'Darius',
        text: 'It exalted Darius above all earthly monarchs, and attempted to place him above God.',
      },
      {
        ref: 'SDP 84.2',
        names: 'Darius',
        text: '85 flashed across the mind of Darius.',
      },
      {
        ref: 'SDP 85.2',
        names: 'Darius',
        text: 'Daniel and Darius met at the mouth of the lions’ den, but there was not another man in the realm so fitted to go inside as this same Daniel.',
      },
      {
        ref: 'SDP 86.4',
        names: 'Darius',
        text: 'Darius had his belief in God confirmed; and Cyrus had received a lesson he could not',
      },
      {
        ref: 'SDP 87.1',
        names: 'Darius',
        text: 'Darius published to “all people, nations, and languages, that dwell in all the earth,” “that in every dominion of my kingdom men tremble and fear before the God of Daniel.”',
      },
      {
        ref: 'SDP 104.1',
        names: 'Darius',
        text: '105 and Darius, her downfall was so imminent that in this vision the history of nations begins with the rising kingdom of the Medes and Persians.',
      },
      {
        ref: 'SDP 105.2',
        names: 'Darius',
        text: 'At the fall of Babylon one hundred and twenty provinces recognized the authority of Cyrus and Darius.',
      },
      {
        ref: 'SDP 118.1',
        names: 'Darius',
        text: 'By Darius, Daniel had been made chief president, and occupied a position in Babylon next to Cyrus, the associate of Darius.',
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
      {
        title: 'Cyaxares_II',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cyaxares_II',
        read: '2026-12-21',
        note: 'Backs the context of Cyaxares the Mede, 625 BC–585 BC.',
      },
    ],
    differs: [
      {
        pioneer:
          'Smith dates the first year of Darius the Mede, whom he takes for a second Cyaxares, to 538 B. C. (DAR 213.2).',
        reference:
          'The Cyaxares of history reigned about 625 to 585 BC; the second Cyaxares is known from Xenophon alone, and Babylon fell in 539 BC.',
      },
    ],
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
        ref: 'DAR 44.1',
        names: 'conquest of Nineveh',
        text: 'annexed to the Assyrian empire about 690 B. C. The conquest of Nineveh and the subversion of the Assyrian empire, which was effected about',
        cites: 'Rawlinson’s',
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
        ref: 'DAR 44.1',
        names: 'Neco',
        text: 'a blank; but in 605 B. C. his army defeated Neco, king of Egypt, who had invaded Syria.',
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
        ref: 'DAR 652.6',
        names: 'the Egyptian king Pharaoh-Necho',
        text: 'The hills of Megiddo, overlooking the plain of Esdraelon, was the place where Barak and Deborah destroyed Sisera’s army, and where Josiah was routed by the Egyptian king Pharaoh-Necho.',
      },
      {
        ref: 'SDP 17.2',
        names: 'swallowed up by Egyptian darkness',
        text: 'He who might have been the light of heathen nations was swallowed up by Egyptian darkness.',
      },
      {
        ref: 'SSP 284.1',
        names: 'slain by Pharaoh Nechoh',
        text: 'In the valley of Megiddo, Josiah, king of Israel, was slain by Pharaoh Nechoh, who was passing by that valley to the stronghold of the Abyssinians on the Euphrates.',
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
    ],
    differs: [],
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
        ref: 'DAR 21.2',
        names: 'Nebuchadnezzar',
        text: 'the noble captives of Judah, in the first year of Nebuchadnezzar, king of Babylon, at the commencement of the seventy years’ captivity, B. C.',
      },
      {
        ref: 'DAR 24.2',
        names: 'Nebuchadnezzar',
        text: 'narrative: (1) That Jehoiakim was king of Judah; (2) That Nebuchadnezzar was king of Babylon; (3) That the latter came against the former; (4)',
      },
      {
        ref: 'DAR 25.1',
        names: 'Nebuchadnezzar',
        text: 'This seeming discrepancy is explained by the fact that Nebuchadnezzar set out on his expedition near the close of the third year of Jehoiakim, from which point Daniel reckons.',
      },
      {
        ref: 'DAR 25.2',
        names: 'Nebuchadnezzar',
        text: 'This was the first time Jerusalem was taken by Nebuchadnezzar.',
      },
      {
        ref: 'DAR 27.1',
        names: 'Nebuchadnezzar',
        text: 'In the treatment which these Hebrew captives received, we see an instance of the wise policy and the liberality of the rising king, Nebuchadnezzar.',
      },
      {
        ref: 'DAR 28.3',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar appears upon this record wonderfully free from bigotry.',
      },
      {
        ref: 'DAR 29.1',
        names: 'Nebuchadnezzar',
        text: '30 In the character of Nebuchadnezzar we shall find many things worthy of our highest admiration.',
      },
      {
        ref: 'DAR 32.2',
        names: 'Nebuchadnezzar',
        text: 'DANIEL was carried into captivity in the first year of Nebuchadnezzar.',
      },
      {
        ref: 'DAR 34.2',
        names: 'Nebuchadnezzar',
        text: 'Some have severely censured Nebuchadnezzar in this matter, as acting the part of a heartless, unreasonable tyrant.',
      },
      {
        ref: 'DAR 37.2',
        names: 'Nebuchadnezzar',
        text: 'known to Daniel by his dreaming the same dream that Nebuchadnezzar had dreamed; but Matthew Henry considers it more probable that “when he was',
      },
      {
        ref: 'DAR 39.4',
        names: 'Nebuchadnezzar',
        text: 'And he it is, says Daniel, who maketh known to the king Nebuchadnezzar what shall be in the latter days.',
      },
      {
        ref: 'DAR 40.2',
        names: 'Nebuchadnezzar',
        text: 'Here is brought out another of the commendable traits of Nebuchadnezzar’s character.',
      },
      {
        ref: 'DAR 41.2',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar, practicing the Chaldean religion, was an idolator.',
      },
      {
        ref: 'DAR 42.1',
        names: 'Nebuchadnezzar',
        text: 'But how admirably adapted was this representation to convey a great and needful truth to the mind of Nebuchadnezzar.',
      },
      {
        ref: 'DAR 44.1',
        names: 'Nebuchadnezzar',
        text: 'He was succeeded by his more famous son, Nebuchadnezzar (604 B. C.), who was the greatest of the kings of Babylon.”',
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
        ref: 'DAR 44.2',
        names: 'Nebuchadnezzar',
        text: 'Jerusalem was taken by Nebuchadnezzar in the first year of his reign, and third year of Jehoiakim, king of Judah (Daniel 1:1), B. C. 606.',
      },
      {
        ref: 'DAR 45.1',
        names: 'Nebuchadnezzar',
        text: 'He appears to have shared the royal power with his son, Belshazzar, whose mother was a daughter of Nebuchadnezzar.',
        cites: 'Rawlinson’s',
      },
      {
        ref: 'DAR 46.1',
        names: 'Nebuchadnezzar',
        text: 'In 606 B. C. Babylon came in contact with the people of God, when Nebuchadnezzar conquered Jerusalem and led Judah into captivity.',
      },
      {
        ref: 'DAR 47.1',
        names: 'Nebuchadnezzar',
        text: 'Such was Babylon, with Nebuchadnezzar, in the prime of life, bold, vigorous, and accomplished, seated upon its throne, when Daniel entered its impregnable walls',
      },
      {
        ref: 'DAR 48.2',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar reigned forty-three years, and was succeeded by the following rulers: His son, Evil-merodach, two years; Neriglissar, his son-in-law, four years; Laborosoarchod, Neriglissar’s son',
      },
      {
        ref: 'DAR 48.3',
        names: 'Nebuchadnezzar',
        text: 'year of Neriglissar, only two years after the death of Nebuchadnezzar, broke out that fatal war between the Babylonians and the Medes, which was',
      },
      {
        ref: 'DAR 51.2',
        names: 'Nebuchadnezzar',
        text: 'according to a celebrated traveler, the few remaining ruins of Nebuchadnezzar’s palace were so full of serpents and venomous reptiles that they could not',
      },
      {
        ref: 'DAR 52.1',
        names: 'Nebuchadnezzar',
        text: 'of this image; and hence when it was said to Nebuchadnezzar, “Thou art this head of gold,” although the personal pronoun was used, the',
        cites: 'Prideaux',
      },
      {
        ref: 'DAR 58.4',
        names: 'Nebuchadnezzar',
        text: 'well confine the Babylonian empire to the single reign of Nebuchadnezzar, or that of Persia to the reign of Cyrus, as to confine the',
      },
      {
        ref: 'DAR 75.2',
        names: 'Nebuchadnezzar',
        text: 'From this we must now return to the palace of Nebuchadnezzar, and to Daniel, as he stands in the presence of the king, having',
      },
      {
        ref: 'DAR 78.2',
        names: 'Nebuchadnezzar',
        text: 'In that dream the head was of gold, representing Nebuchadnezzar’s kingdom.',
      },
      {
        ref: 'DAR 81.1',
        names: 'Nebuchadnezzar',
        text: 'But no, says Nebuchadnezzar, I will overlook this offense, if upon a second trial they comply with the law.',
      },
      {
        ref: 'DAR 81.3',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar was not entirely free from the faults and follies into which an absolute monarch so easily runs.',
      },
      {
        ref: 'DAR 83.1',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar subsequently called him an angel.',
      },
      {
        ref: 'DAR 85.2',
        names: 'Nebuchadnezzar',
        text: 'It was from the pen of Nebuchadnezzar, and was promulgated in the usual form.',
      },
      {
        ref: 'DAR 86.3',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar was at rest in his house.',
      },
      {
        ref: 'DAR 87.1',
        names: 'Nebuchadnezzar',
        text: 'What could strike with fear the heart of such a monarch as Nebuchadnezzar?',
      },
      {
        ref: 'DAR 87.2',
        names: 'Nebuchadnezzar',
        text: 'Here, Nebuchadnezzar distinctly remembers the dream, but meets the mortification of having his magicians ignominiously fail him again.',
      },
      {
        ref: 'DAR 87.3',
        names: 'Nebuchadnezzar',
        text: 'The remarkable illustration of the reign of Nebuchadnezzar.',
      },
      {
        ref: 'DAR 88.2',
        names: 'Nebuchadnezzar',
        text: 'This may be determined by ascertaining how long Nebuchadnezzar, in fulfillment of this prediction, was driven out to have his dwelling with the beasts',
      },
      {
        ref: 'DAR 88.3',
        names: 'Nebuchadnezzar',
        text: 'They are represented as demanding this dealing with Nebuchadnezzar.',
      },
      {
        ref: 'DAR 89.1',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar acknowledges the supremacy of the true God over the heathen oracles.',
      },
      {
        ref: 'DAR 90.1',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar had given a minute statement of his dream; and as soon as Daniel informed him that the dream applied to himself, it was',
      },
      {
        ref: 'DAR 91.1',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar failed to profit by the warning he had received; yet God bore with him twelve months before the blow fell.',
      },
      {
        ref: 'DAR 92.1',
        names: 'Nebuchadnezzar',
        text: 'Hence the return of Nebuchadnezzar to his kingdom must have been anticipated, and looked for with interest.',
      },
      {
        ref: 'DAR 92.3',
        names: 'Nebuchadnezzar',
        text: 'version, says Dr. Clarke, 563 B. C., one year before Nebuchadnezzar’s death; though some place the date of this decree seventeen years before his',
        dated: {
          words: '563 B. C.',
          year: {
            year: 563,
            era: 'BC',
          },
        },
        cites: 'Clarke',
      },
      {
        ref: 'DAR 96.2',
        names: 'Nebuchadnezzar',
        text: 'supposed to have been the queen mother, the daughter of Nebuchadnezzar, in whose memory the wonderful part Daniel had acted in her father’s reign',
      },
      {
        ref: 'DAR 97.2',
        names: 'Nebuchadnezzar',
        text: 'He then rehearses the experience of the king’s grandfather, Nebuchadnezzar, as set forth in the preceding chapter.',
      },
      {
        ref: 'DAR 114.6',
        names: 'Nebuchadnezzar',
        text: 'to be but four universal kingdoms, as we learn from Nebuchadnezzar’s dream of the great image in chapter 2.',
      },
      {
        ref: 'DAR 115.1',
        names: 'Nebuchadnezzar',
        text: 'At first the lion had eagle’s wings, denoting the rapidity with which Babylon extended its conquests under Nebuchadnezzar.',
      },
      {
        ref: 'DAR 145.3',
        names: 'Nebuchadnezzar',
        text: 'he was carried to Babylon in the first year of Nebuchadnezzar, B. C. 606, he was at this time about eighty-eight years of age.',
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 153.3',
        names: 'Nebuchadnezzar',
        text: 'The field of vision here is substantially the same as that covered by Nebuchadnezzar’s image of chapter 2, and Daniel’s vision of chapter 7.',
      },
      {
        ref: 'DAR 187.3',
        names: 'Nebuchadnezzar',
        text: 'The interpretation of the dream of Nebuchadnezzar was given in a night vision.',
      },
      {
        ref: 'DAR 188.2',
        names: 'Nebuchadnezzar',
        text: 'Not the interpretation of Nebuchadnezzar’s image, nor the vision of chapter 7, for there was no difficulty with either of these; but the vision',
      },
      {
        ref: 'DAR 199.4',
        names: 'Nebuchadnezzar',
        text: 'be supposed that the utter destruction of the city by Nebuchadnezzar, one hundred and forty-four years previous to that time, would have been reported',
        shares: ['jerusalem-586'],
      },
      {
        ref: 'DAR 504.2',
        names: 'Nebuchadnezzar',
        text: 'empire of Rome, as indicated by the ten toes of Nebuchadnezzar’s image, the ten horns of Daniel’s beast (Daniel 7:24), and John’s dragon.',
      },
      {
        ref: 'SDP 14.1',
        names: 'Nebuchadnezzar',
        text: 'the reign of Jehoiakim, king of Judah, 607 B. C., Nebuchadnezzar, the king of Babylon, came unto Jerusalem and besieged it; that in the',
        dated: {
          words: '607 B. C.',
          year: {
            year: 607,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 25.1',
        names: 'Nebuchadnezzar',
        text: 'When, at the end of three years, King Nebuchadnezzar tested the ability and acquirements of the royal princes from nations whom he had been',
      },
      {
        ref: 'SDP 25.2',
        names: 'Nebuchadnezzar',
        text: 'Among all the most promising youth gathered from the lands subdued by Nebuchadnezzar, the Hebrew captives stood unrivaled.',
      },
      {
        ref: 'SDP 28.1',
        names: 'Nebuchadnezzar',
        text: '“In the second year of Nebuchadnezzar, Nebuchadnezzar dreamed dreams.”',
      },
      {
        ref: 'SDP 28.2',
        names: 'Nebuchadnezzar',
        text: 'It was to such a kingdom that Nebuchadnezzar fell heir, and the beauty and power of the kingdom were increased by him in every',
      },
      {
        ref: 'SDP 29.1',
        names: 'Nebuchadnezzar',
        text: 'Not only the power, but the wisdom also, of Nebuchadnezzar was exceedingly great.',
      },
      {
        ref: 'SDP 29.2',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar and his counselors,-the wise men, astrologers, and soothsayers,-on one side, represented the education of the world.',
      },
      {
        ref: 'SDP 30.1',
        names: 'Nebuchadnezzar',
        text: 'But why did God give Nebuchadnezzar a dream?',
      },
      {
        ref: 'SDP 30.2',
        names: 'Nebuchadnezzar',
        text: 'might be exposed, the Lord had in his providence given Nebuchadnezzar this dream, and then allowed him to forget the details, while causing him',
      },
      {
        ref: 'SDP 31.1',
        names: 'Nebuchadnezzar',
        text: 'This decree was made in the second year of Nebuchadnezzar’s reign.',
      },
      {
        ref: 'SDP 32.1',
        names: 'Nebuchadnezzar',
        text: 'been granted a diploma from the schools of Babylon by Nebuchadnezzar himself, and had been accounted ten times wiser than his fellow students, he',
      },
      {
        ref: 'SDP 32.2',
        names: 'Nebuchadnezzar',
        text: 'God showed Daniel the same things which he had revealed to Nebuchadnezzar, but which were hidden from him by the glamour of worldliness.',
      },
      {
        ref: 'SDP 33.3',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar was careworn from loss of sleep, and in great anxiety because the dream troubled him; but Daniel was calm, conscious of his connection with God, the King of kings.',
      },
      {
        ref: 'SDP 34.1',
        names: 'Nebuchadnezzar',
        text: 'In the image revealed to Nebuchadnezzar, the glory of the Babylonian kingdom is recognized by the Lord, and represented by the head of gold.',
      },
      {
        ref: 'SDP 35.1',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar’s kingdom lasted only until the reign of his grandson, when the second or inferior nation represented by the breast and arms of silver came upon the stage of action.',
      },
      {
        ref: 'SDP 36.2',
        names: 'Nebuchadnezzar',
        text: 'It should be remembered that this dream as recorded in the second chapter of Daniel was given to Nebuchadnezzar in the second year of his sole reign.',
      },
      {
        ref: 'SDP 37.1',
        names: 'Nebuchadnezzar',
        text: 'Having acknowledged the God of Daniel, Nebuchadnezzar was in a position to save Jerusalem instead of destroying it.',
      },
      {
        ref: 'SDP 37.2',
        names: 'Nebuchadnezzar',
        text: 'The relation of the Jews to the Babylon of Nebuchadnezzar is the same as that sustained by the remnant church, the true Israel, to',
      },
      {
        ref: 'SDP 39.1',
        names: 'Nebuchadnezzar',
        text: '“Nebuchadnezzar the king made an image of gold.”',
        cites: 'Usher’s',
      },
      {
        ref: 'SDP 39.2',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar had been humiliated when Daniel interpreted his dream, and he had then worshiped God.',
      },
      {
        ref: 'SDP 40.1',
        names: 'Nebuchadnezzar',
        text: 'Then a decree was issued by Nebuchadnezzar calling to the capital the governors and rulers of provinces from all over the world.',
      },
      {
        ref: 'SDP 40.3',
        names: 'Nebuchadnezzar',
        text: 'the greatest and most powerful government in the days of Nebuchadnezzar, but it is a symbol of earthly governments of all time, and for',
      },
      {
        ref: 'SDP 42.1',
        names: 'Nebuchadnezzar',
        text: 'Self exaltation brooks no opposition, and the men were called forthwith into the presence of Nebuchadnezzar.',
      },
      {
        ref: 'SDP 46.2',
        names: 'Nebuchadnezzar',
        text: 'It was only a partial appreciation of these principles which Nebuchadnezzar at first gained; nevertheless it led to the decree that throughout the whole',
      },
      {
        ref: 'SDP 50.1',
        names: 'Nebuchadnezzar',
        text: 'It is a public document written by Nebuchadnezzar, king of Babylon, after his humiliation by the God of heaven.',
      },
      {
        ref: 'SDP 50.2',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar’s reign had been one long scene of warfare.',
      },
      {
        ref: 'SDP 51.1',
        names: 'Nebuchadnezzar',
        text: 'was given a view of the capture of Egypt by Nebuchadnezzar, and was told to send the testimony to Pharaoh, king of Egypt.',
      },
      {
        ref: 'SDP 51.2',
        names: 'Nebuchadnezzar',
        text: 'This prophecy must have been known to Nebuchadnezzar, if not before, at least after his victory over Egypt, for it was familiar to the',
      },
      {
        ref: 'SDP 51.3',
        names: 'Nebuchadnezzar',
        text: 'Having conquered the world, Nebuchadnezzar was at rest in his house, when one night he dreamed a dream.',
      },
      {
        ref: 'SDP 53.1',
        names: 'Nebuchadnezzar',
        text: 'As Nebuchadnezzar gazed upon the tree, he saw a “watcher, even an holy one,”-a messenger from heaven, whose appearance was similar to the one',
      },
      {
        ref: 'SDP 53.2',
        names: 'Nebuchadnezzar',
        text: 'It is doubtful whether man ever received a message freighted with greater importance than this one given to Nebuchadnezzar.',
      },
      {
        ref: 'SDP 54.1',
        names: 'Nebuchadnezzar',
        text: 'He did so, plainly telling the king that the tree seen in the vision was emblematic of Nebuchadnezzar himself, and his dominion.',
      },
      {
        ref: 'SDP 56.3',
        names: 'Nebuchadnezzar',
        text: 'Aside from the general application to the entire kingdom, a part of the dream pictures the experience of Nebuchadnezzar personally.',
      },
      {
        ref: 'SDP 57.1',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar became as the beasts.',
      },
      {
        ref: 'SDP 58.1',
        names: 'Nebuchadnezzar',
        text: 'This is illustrated by Nebuchadnezzar’s case.',
      },
      {
        ref: 'SDP 58.3',
        names: 'Nebuchadnezzar',
        text: '59 dealing with the king Nebuchadnezzar, God was working for the salvation of the ruler and those affected by his influence.',
      },
      {
        ref: 'SDP 62.3',
        names: 'Nebuchadnezzar',
        text: 'The reign of Nebuchadnezzar closed shortly after the restoration of his reason as related in the fourth chapter of Daniel.',
      },
      {
        ref: 'SDP 63.1',
        names: 'Nebuchadnezzar',
        text: 'Evil-merodach, the son of Nebuchadnezzar, is mentioned but twice in the Scriptures, and in each case reference is made to one act of his life.',
      },
      {
        ref: 'SDP 63.2',
        names: 'Nebuchadnezzar',
        text: 'It would not be an impossible thing that Daniel, made chief of the Chaldean wise men by Nebuchadnezzar, had been the instructor of the prince.',
      },
      {
        ref: 'SDP 63.3',
        names: 'Nebuchadnezzar',
        text: 'Finally Nabonadius, the son-in-law of Nebuchadnezzar, was seated on the throne, and about the year 541 he associated with him his son Belshazzar.',
      },
      {
        ref: 'SDP 64.4',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar king of Babylon hath broken his bones.”',
      },
      {
        ref: 'SDP 70.2',
        names: 'Nebuchadnezzar',
        text: 'made master of the wise men in the days of Nebuchadnezzar as the result of interpreting the king’s dream.',
      },
      {
        ref: 'SDP 70.4',
        names: 'Nebuchadnezzar',
        text: 'Nebuchadnezzar had called him Belteshazzar, in honor of the Babylonian god Bel, but to the last this Hebrew, who knew the Lord, remained true',
      },
      {
        ref: 'SDP 73.2',
        names: 'Nebuchadnezzar',
        text: 'dealt with the nations, and this answers the question why Nebuchadnezzar might one day be in favor with God and the next day be',
      },
      {
        ref: 'SDP 88.3',
        names: 'Nebuchadnezzar',
        text: 'To Nebuchadnezzar the future of earthly governments only was shown, because he himself was earthly, and was incapable of grasping higher things; but to Daniel God opened scenes in heaven.',
      },
      {
        ref: 'SDP 90.1',
        names: 'Nebuchadnezzar',
        text: 'Babylon, the first of these kingdoms, was represented to Nebuchadnezzar as the golden head of the great image.',
      },
      {
        ref: 'SDP 93.2',
        names: 'Nebuchadnezzar',
        text: 'This fourth beast is identical with the legs of iron in the image shown to Nebuchadnezzar, and the ten horns correspond to the mixture of iron',
      },
      {
        ref: 'SDP 113.1',
        names: 'Nebuchadnezzar',
        text: 'In Nebuchadnezzar’s dream the end would come when the stone cut out without hands should smite the image and finally fill the whole earth.',
      },
      {
        ref: 'SDP 125.3',
        names: 'Nebuchadnezzar',
        text: 'The vessels taken from the temple to Babylon by Nebuchadnezzar were returned to the leaders of the Jews, who carried them back to Jerusalem.',
      },
      {
        ref: 'SDP 163.3',
        names: 'Nebuchadnezzar',
        text: 'This opportunity was offered in the first days of the captivity, when Nebuchadnezzar was witness to the fact that all the Chaldean learning was not worth one',
      },
      {
        ref: 'SDP 171.2',
        names: 'Nebuchadnezzar',
        text: 'This was Hadassah, known as Esther, an orphan of the house of Saul, whose parents had been among the royal captives in the days of Nebuchadnezzar.',
      },
      {
        ref: 'SDP 186.1',
        names: 'Nebuchadnezzar',
        text: 'As God brought Nebuchadnezzar and Cyrus in direct contact with his people, that they might know the God of heaven, so he permitted Alexander to learn of him.',
      },
      {
        ref: 'SDP 186.2',
        names: 'Nebuchadnezzar',
        text: 'Daniel, who had witnessed before Nebuchadnezzar and Cyrus',
      },
      {
        ref: 'SDP 190.1',
        names: 'Nebuchadnezzar',
        text: 'They had been warned against fleeing to Egypt for protection in the days of Nebuchadnezzar at the siege of Jerusalem.',
      },
      {
        ref: 'SDP 197.3',
        names: 'Nebuchadnezzar',
        text: 'finally lost all territorial supremacy, though like the kingdom of Nebuchadnezzar, the tree was cut down, yet the roots remain unto this day.',
      },
      {
        ref: 'SDP 202.3',
        names: 'Nebuchadnezzar',
        text: 'That was before the days of Nebuchadnezzar and the glories of Babylon.',
      },
      {
        ref: 'SDP 212.1',
        names: 'Nebuchadnezzar',
        text: 'in a position to accomplish for the fourth kingdom what Nebuchadnezzar, Cyrus, and Alexander had done for the former three, but we have no',
      },
      {
        ref: 'SSP 148.2',
        names: 'Nebuchadnezzar',
        text: 'This lesson was taught by Nebuchadnezzar, the Babylonian monarch.',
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
        ref: 'DAR 21.2',
        names: 'seventy years’ captivity',
        text: 'of Nebuchadnezzar, king of Babylon, at the commencement of the seventy years’ captivity, B. C. 606.',
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 22.1',
        names: 'seventy years’ captivity',
        text: 'During the seventy years’ captivity of the Jews, B. C. 606-536, predicted by Jeremiah (Jer. 25:11), Daniel resided at the court of Babylon, most',
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 23.2',
        names: 'seventy years’ captivity',
        text: '1:1), B. C. 536, which marked the close of the seventy years’ captivity.',
      },
      {
        ref: 'DAR 25.1',
        names: 'B. C. 606',
        text: 'This overthrow of Jerusalem was predicted by Jeremiah, and immediately accomplished, B. C. 606.',
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 44.2',
        names: 'B. C. 606',
        text: 'Jerusalem was taken by Nebuchadnezzar in the first year of his reign, and third year of Jehoiakim, king of Judah (Daniel 1:1), B. C. 606.',
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 46.1',
        names: '606 B',
        text: 'In 606 B. C. Babylon came in contact with the people of God, when Nebuchadnezzar conquered Jerusalem and led Judah into captivity.',
        dated: {
          words: '606 B. C.',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 76.2',
        names: 'long captivity',
        text: 'service to his fellow-countrymen less favored than himself in their long captivity.',
      },
      {
        ref: 'DAR 109.2',
        names: 'captivity of Judah',
        text: 'king: “That Daniel, which is of the children of the captivity of Judah.”',
      },
      {
        ref: 'DAR 145.3',
        names: 'B. C. 606',
        text: 'was carried to Babylon in the first year of Nebuchadnezzar, B. C. 606, he was at this time about eighty-eight years of age.',
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 181.4',
        names: 'sold into captivity',
        text: 'It was on account of the transgressions of his people that they were sold into captivity.',
      },
      {
        ref: 'DAR 183.2',
        names: 'B. C. 606',
        text: '184 Commencing the seventy years B. C. 606, Daniel understood that they were now drawing to their termination; and God had even commenced the',
        dated: {
          words: 'B. C. 606',
          year: {
            year: 606,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 184.2',
        names: 'at the end of the seventy years',
        text: 'in this manner: God has promised to release his people at the end of the seventy years, and he will accomplish this promise; I',
      },
      {
        ref: 'DAR 184.4',
        names: 'furnace of captivity',
        text: 'and upholding them, that the Jews were then in the furnace of captivity, but only on account of their sins.',
      },
      {
        ref: 'DAR 185.1',
        names: 'seventy years of captivity',
        text: 'And although he had suffered long for others’ sins, enduring seventy years of captivity for the wrongs of his people, himself meanwhile living a',
      },
      {
        ref: 'DAR 187.1',
        names: 'seventy years of captivity',
        text: 'Daniel understood the seventy years of captivity to be near their termination.',
      },
      {
        ref: 'DAR 189.1',
        names: 'seventy years’ captivity',
        text: 'Nor was he mistaken in regard to the ending of the seventy years’ captivity.',
      },
      {
        ref: 'DAR 197.1',
        names: 'seventy years’ captivity',
        text: 'We then inquire, When and how was Jerusalem restored after the seventy years’ captivity?',
      },
      {
        ref: 'DAR 217.2',
        names: 'seventy-third of his captivity',
        text: 'in years; for the third year of Cyrus was the seventy-third of his captivity; and being a youth when carried captive, he cannot be',
      },
      {
        ref: 'SDP 14.1',
        names: 'third year of the reign of Jehoiakim',
        text: 'begins the book with the simple statement that in the third year of the reign of Jehoiakim, king of Judah, 607 B. C., Nebuchadnezzar',
        dated: {
          words: '607 B. C.',
          year: {
            year: 607,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 14.2',
        names: 'captivity of Judah',
        text: 'Since the captivity of Judah is an object lesson to people of the last generation, it is doubly necessary that we trace the relationship between certain causes and results.',
      },
      {
        ref: 'SDP 15.2',
        names: 'future captivity of the Hebrew race',
        text: 'Here was portrayed the future captivity of the Hebrew race.',
      },
      {
        ref: 'SDP 16.2',
        names: 'captivity of Judah',
        text: 'Manasseh decided in favor of the heathen deities; did evil in the sight of God; and “for the sins of Manasseh” came the captivity of Judah.',
      },
      {
        ref: 'SDP 17.2',
        names: 'Treasures from the house of God',
        text: 'Treasures from the house of God were ruthlessly torn from their place and dedicated to heathen worship.',
      },
      {
        ref: 'SDP 19.3',
        names: 'first siege of Jerusalem',
        text: 'At the first siege of Jerusalem, 607 B. C., Daniel was not over eighteen years of age; about the age of the prince Zedekiah, who afterward ruled in Jerusalem.',
        dated: {
          words: '607 B. C.',
          year: {
            year: 607,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 64.4',
        names: 'captivity would last seventy years',
        text: 'pray for the peace and prosperity of Babylon, for their captivity would last seventy years.',
      },
      {
        ref: 'SDP 84.1',
        names: 'captivity of Judah',
        text: 'It was enough; the accusation was made against “that Daniel which is of the children of the captivity of Judah.”',
      },
      {
        ref: 'SDP 118.3',
        names: 'length of the captivity',
        text: 'The prophecies of Jeremiah were the only ones which told plainly the length of the captivity.',
      },
      {
        ref: 'SDP 154.1',
        names: 'their captivity',
        text: 'for his race, and he still carried the burden of their captivity on his heart.',
      },
      {
        ref: 'SDP 163.2',
        names: 'seventy years’ captivity',
        text: 'One reason why the Jews were slow about withdrawing from ancient Babylon was because the children and youth had been neglected during the seventy years’ captivity.',
      },
      {
        ref: 'SSP 309.3',
        names: 'seventy years’ captivity',
        text: 'The Jews in ancient Babylon near the close of the seventy years’ captivity, symbolized the people of God in modern Babylon as the time of the plagues draws near.',
      },
    ],
    context:
      "In 605 BC, after his victory over Egypt at Carchemish, Nebuchadnezzar marched through Syria and Judah, and Jehoiakim of Judah became his vassal. Hostages from the royal family and nobles, Daniel among them by the Bible's account, were taken to Babylon. Babylonian records date the campaign to 605 BC; Smith, after the older chronologies, places it in 606 BC. Judah stayed subject to Babylon until its revolts brought the further captivities of 597 and 586 BC.",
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
        ref: 'DAR 25.2',
        names: 'B. C. 599',
        text: 'subsequent overthrows, the first was under Jehoiachin, son of Jehoiakim, B. C. 599, when all the sacred vessels were either taken or destroyed, and',
        dated: {
          words: 'B. C. 599',
          year: {
            year: 599,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 17.2',
        names: 'Jehoiachin languished nearly thirty-seven years in a prison',
        text: 'philosophy of the world; and, as a result, his son Jehoiachin languished nearly thirty-seven years in a prison in Babylon.',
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
        ref: 'DAR 25.2',
        names: 'B. C. 588',
        text: 'exception of a few husbandmen, were carried captive to Babylon, B. C. 588.',
        dated: {
          words: 'B. C. 588',
          year: {
            year: 588,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 199.4',
        names: 'destruction of the city by Nebuchadnezzar',
        text: 'it cannot for a moment be supposed that the utter destruction of the city by Nebuchadnezzar, one hundred and forty-four years previous to that',
        shares: ['nebuchadnezzar-ii'],
      },
      {
        ref: 'SDP 14.3',
        names: 'Jerusalem was destroyed because',
        text: 'There is a Hebrew maxim which says that “Jerusalem was destroyed because the education of her children was neglected.”',
      },
      {
        ref: 'SDP 17.1',
        names: 'destruction of Jerusalem',
        text: 'Josiah was spared the sight of the complete destruction of Jerusalem because of the reforms which he attempted.',
      },
      {
        ref: 'SDP 17.2',
        names: 'Jerusalem was destroyed',
        text: '“Jerusalem was destroyed, because the education of her children was neglected.”',
      },
    ],
    context:
      'After Zedekiah rebelled, relying on Egypt, Nebuchadnezzar besieged Jerusalem for about eighteen months. The walls were breached in 587 or 586 BC; the temple of Solomon and the city were burned, Zedekiah was blinded and taken to Babylon, and much of the population was deported. Smith, after the older chronologies, dates the fall to 588 BC. Judah ceased to be a kingdom and became a Babylonian province under Gedaliah.',
    references: [
      {
        title: 'Siege of Jerusalem (587 BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(587_BC)',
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
        ref: 'DAR 253.2',
        names: 'destruction of Tyre by Nebuchadnezzar',
        text: 'The news of the destruction of Tyre by Nebuchadnezzar, is said to be brought to them from Chittim, the islands and coasts of the',
      },
      {
        ref: 'SDP 50.2',
        names: 'city of Tyre resisted',
        text: 'To illustrate: For thirteen years the city of Tyre resisted every effort made by Nebuchadnezzar.',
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
        title: 'Phoenicia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Phoenicia',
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
        ref: 'DAR 45.1',
        names: 'Evil-merodach',
        text: '“He died in 561 B. C., and was succeeded by his son Evil-merodach who reigned only two years.',
        cites: 'Rawlinson’s',
      },
      {
        ref: 'DAR 48.2',
        names: 'Evil-merodach',
        text: 'years, and was succeeded by the following rulers: His son, Evil-merodach, two years; Neriglissar, his son-in-law, four years; Laborosoarchod, Neriglissar’s son, nine months, which',
      },
      {
        ref: 'DAR 92.1',
        names: 'Evil-merodach',
        text: 'During his insanity, his son, Evil-merodach, is said to have reigned as regent in his stead.',
      },
      {
        ref: 'SDP 63.1',
        names: 'Evil-merodach',
        text: 'Evil-merodach, the son of Nebuchadnezzar, is mentioned but twice in the Scriptures, and in each case reference is made to one act of his life.',
      },
      {
        ref: 'SDP 63.2',
        names: 'Evil-merodach',
        text: 'Evil-merodach had been raised in the Babylonian court, and had known of the Jews and their history from his youth up.',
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
        ref: 'DAR 45.1',
        names: 'Croesus',
        text: 'Nabonadius (or Labynetus), who became king in 555 B. C., formed an alliance with Croesus against Cyrus the Great.',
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
        ref: 'DAR 48.2',
        names: 'Neriglissar',
        text: 'succeeded by the following rulers: His son, Evil-merodach, two years; Neriglissar, his son-in-law, four years; Laborosoarchod, Neriglissar’s son, nine months, which, being less than',
      },
      {
        ref: 'DAR 48.3',
        names: 'Neriglissar',
        text: 'In the first year of Neriglissar, only two years after the death of Nebuchadnezzar, broke out that fatal war between the Babylonians and the',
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
        ref: 'DAR 23.2',
        names: 'Cyrus',
        text: 'to Judea with other Hebrew captives, under the proclamation of Cyrus (Ezra 1:1), B. C. 536, which marked the close of the seventy years’',
        dated: {
          words: 'B. C. 536',
          year: {
            year: 536,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 31.2',
        names: 'Cyrus',
        text: 'And it is added that Daniel continued even unto the first year of King Cyrus.',
      },
      {
        ref: 'DAR 45.1',
        names: 'Cyrus',
        text: 'Nabonadius (or Labynetus), who became king in 555 B. C., formed an alliance with Croesus against Cyrus the Great.',
        cites: 'Rawlinson’s',
      },
      {
        ref: 'DAR 48.3',
        names: 'Cyrus',
        text: 'Cyaxeres, king of the Medes, who is called “Darius” in Daniel 5:31, summoned to his aid his nephew, Cyrus, of the Persian line, in his efforts against the Babylonians.',
      },
      {
        ref: 'DAR 49.1',
        names: 'Cyrus',
        text: 'Cyrus resolved to accomplish by stratagem what he could not effect by force; and learning of the approach of an annual festival, in which',
      },
      {
        ref: 'DAR 50.1',
        names: 'Cyrus',
        text: 'reckless carelessness and presumption, a state of things upon which Cyrus calculated largely for the carrying out of his purpose.',
      },
      {
        ref: 'DAR 50.2',
        names: 'Cyrus',
        text: 'The soldiers of Cyrus first made known their presence in the city by falling upon the royal guards in the very vestibule of the palace of the king.',
      },
      {
        ref: 'DAR 51.2',
        names: 'Cyrus',
        text: 'Cyrus removed the imperial seat to Susa, a celebrated city in the province of Elam, east from Babylon, on the banks of the River Choaspes, a branch of the Tigris.',
      },
      {
        ref: 'DAR 52.2',
        names: 'Cyrus',
        text: 'Not in extent; for Cyrus subdued all the East from the AEgean Sea to the River Indus, and thus erected the most extensive 53',
      },
      {
        ref: 'DAR 53.1',
        names: 'Cyrus',
        text: 'At the taking of Babylon, B. C. 538, Cyrus, as an act of courtesy, assigned the first place in the kingdom to his uncle, Darius.',
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 53.2',
        names: 'Cyrus',
        text: 'After a reign of seven years, Cyrus left the kingdom to his son, Cambyses, called Ahasuerus in Ezra 4:6, who reigned seven years and',
      },
      {
        ref: 'DAR 58.4',
        names: 'Cyrus',
        text: 'of Nebuchadnezzar, or that of Persia to the reign of Cyrus, as to confine the third kingdom, Grecia, to the reign of Alexander.',
      },
      {
        ref: 'DAR 94.2',
        names: 'Cyrus',
        text: 'On this account, Cyrus, who was then besieging Babylon, learned of its approach, and knew when to lay his plans for the overthrow of the city.',
      },
      {
        ref: 'DAR 106.2',
        names: 'Cyrus',
        text: 'Two years later, B. C. 536, Darius dying, Cyrus took the throne.',
        dated: {
          words: 'B. C. 536',
          year: {
            year: 536,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 115.3',
        names: 'Cyrus',
        text: '2, this kingdom dated from the overthrow of Babylon by Cyrus, B. C. 538, and continued to the battle of Arbela, B. C. 331',
        shares: ['babylon-falls-539'],
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 146.2',
        names: 'Cyrus',
        text: 'Abradates, viceroy or prince of Shushan, revolted to Cyrus, and the province was joined to the Medes and Persians; so that, according to the',
      },
      {
        ref: 'DAR 197.2',
        names: 'Cyrus',
        text: 'These are, (1) The decree of Cyrus for the rebuilding of the house of God, B. C. 536 (Ezra 1:1-4); (2) The decree of',
      },
      {
        ref: 'DAR 205.2',
        names: 'Cyrus',
        text: '“The Bible gives the data for a complete system of chronology, extending from the creation to the birth of Cyrus — a clearly ascertained date.',
      },
      {
        ref: 'DAR 206.2',
        names: 'Cyrus',
        text: 'the God of Israel, and according to the commandment of Cyrus, and Darius, and Artaxerxes, king of Persia.”',
      },
      {
        ref: 'DAR 213.2',
        names: 'Cyrus',
        text: 'The third year of Cyrus was B. C. 534.',
        dated: {
          words: 'B. C. 534',
          year: {
            year: 534,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 217.2',
        names: 'Cyrus',
        text: 'very far advanced in years; for the third year of Cyrus was the seventy-third of his captivity; and being a youth when carried captive',
      },
      {
        ref: 'DAR 222.3',
        names: 'Cyrus',
        text: 'To stand up means to reign; three kings were to reign in Persia, referring, doubtless, to the immediate successors of Cyrus.',
      },
      {
        ref: 'DAR 222.4',
        names: 'Cyrus',
        text: 'The fourth king from Cyrus was Xerxes, more famous for his riches than his generalship, and conspicuous in history for the magnificent 223 campaign',
        cites: 'Newton',
      },
      {
        ref: 'DAR 647.2',
        names: 'Cyrus',
        text: 'Cyrus, without difficulty, turned the whole river from its channel at his siege of Babylon; and notwithstanding the numerous wars that have been carried',
        shares: ['babylon-falls-539'],
      },
      {
        ref: 'SDP 27.1',
        names: 'Cyrus',
        text: 'The last words of the first chapter of Daniel are truly significant: “Daniel continued even unto the first year of King Cyrus.”',
      },
      {
        ref: 'SDP 66.1',
        names: 'Cyrus',
        text: 'History says that Cyrus was stopped by the death of a sacred white horse, which was drowned in crossing a river.',
      },
      {
        ref: 'SDP 69.3',
        names: 'Cyrus',
        text: 'To Cyrus, the leader of the Persian army which was now outside the city walls, God had said that he held his hand to make him strong.',
      },
      {
        ref: 'SDP 70.1',
        names: 'Cyrus',
        text: 'While Belshazzar and his lords drank and feasted, the army of Cyrus was lowering the waters in the bed of the Euphrates, preparatory to entering the city.',
      },
      {
        ref: 'SDP 74.2',
        names: 'Cyrus',
        text: 'The besieging army of Cyrus, which had long been held at bay by the massive walls, was eagerly watching the river.',
      },
      {
        ref: 'SDP 75.2',
        names: 'Cyrus',
        text: 'that over one hundred years before, Isaiah had prophesied that Cyrus should take the kingdom, was ready to welcome him whom God had said',
      },
      {
        ref: 'SDP 75.3',
        names: 'Cyrus',
        text: 'There is also good reason to believe that Daniel and Cyrus were not strangers.',
      },
      {
        ref: 'SDP 75.4',
        names: 'Cyrus',
        text: '76 Daniel may have formed an acquaintance with Cyrus, and showed to him, as the high priest did to Alexander on a certain occasion',
      },
      {
        ref: 'SDP 77.1',
        names: 'Cyrus',
        text: 'With him is associated Cyrus, the Persian, the leader of the army, and heir to the throne.',
      },
      {
        ref: 'SDP 77.2',
        names: 'Cyrus',
        text: 'and doubtless the words of Isaiah, which are addressed to Cyrus, had this belief in mind, for the Lord says, “I form the light',
      },
      {
        ref: 'SDP 86.4',
        names: 'Cyrus',
        text: 'Darius had his belief in God confirmed; and Cyrus had received a lesson he could not',
      },
      {
        ref: 'SDP 87.1',
        names: 'Cyrus',
        text: 'From this time Daniel prospered-during the reign of Darius, and in the reign of Cyrus, who issued the wonderful decree for the deliverance of the Jews.',
      },
      {
        ref: 'SDP 91.2',
        names: 'Cyrus',
        text: 'Darius was a Mede; and Cyrus, the leading general, a Persian.',
      },
      {
        ref: 'SDP 104.1',
        names: 'Cyrus',
        text: 'as that empire began to weaken, and the strength of Cyrus, the Persian general, was recognized, Elam, under Abradates, the viceroy or prince, had',
      },
      {
        ref: 'SDP 105.1',
        names: 'Cyrus',
        text: 'attributed to the line of Persian kings which began with Cyrus the Great.',
      },
      {
        ref: 'SDP 105.2',
        names: 'Cyrus',
        text: 'At the fall of Babylon one hundred and twenty provinces recognized the authority of Cyrus and Darius.',
      },
      {
        ref: 'SDP 106.1',
        names: 'Cyrus',
        text: 'The eleventh chapter states that the fourth kingdom after Cyrus should stir up the nations against Greece.',
      },
      {
        ref: 'SDP 118.1',
        names: 'Cyrus',
        text: 'By Darius, Daniel had been made chief president, and occupied a position in Babylon next to Cyrus, the associate of Darius.',
      },
      {
        ref: 'SDP 118.3',
        names: 'Cyrus',
        text: 'Prophecy had foretold that Cyrus would restore to the Jews their freedom; the time of their deliverance drew near, and Daniel searched carefully for an understanding of the time.',
      },
      {
        ref: 'SDP 119.2',
        names: 'Cyrus',
        text: 'hearts of many, for seventy years after the decree of Cyrus, when all were at liberty to return to Palestine, there were still hundreds',
      },
      {
        ref: 'SDP 124.1',
        names: 'Cyrus',
        text: 'God raised up Cyrus and placed him on the throne, that he might restore the Jews to their native city.',
      },
      {
        ref: 'SDP 124.2',
        names: 'Cyrus',
        text: 'In the first chapter of the book of Ezra is recorded the decree of Cyrus.',
      },
      {
        ref: 'SDP 124.3',
        names: 'Cyrus',
        text: 'If necessary, the expense of going would be borne by the government of Cyrus.',
      },
      {
        ref: 'SDP 125.2',
        names: 'Cyrus',
        text: 'Cyrus was discouraged and disgusted because of the feeble response, and relapsed into indifference.',
      },
      {
        ref: 'SDP 125.4',
        names: 'Cyrus',
        text: 'searching of the royal records, which revealed the decree of Cyrus.',
      },
      {
        ref: 'SDP 126.2',
        names: 'Cyrus',
        text: '“They builded and furnished it, according to the commandment of Cyrus, and Darius, and Artaxerxes, king of Persia.”',
      },
      {
        ref: 'SDP 154.1',
        names: 'Cyrus',
        text: 'the Mede, and on his death and the accession of Cyrus, Daniel had remained in the court, a counselor of the king.',
      },
      {
        ref: 'SDP 154.2',
        names: 'Cyrus',
        text: 'Cyrus, in the first year of his reign, had issued an emancipation proclamation to the Jews.',
      },
      {
        ref: 'SDP 155.2',
        names: 'Cyrus',
        text: 'Two years after the decree of Cyrus, Daniel determined to humble his heart before God by prayer and fasting until he should understand the matter.',
      },
      {
        ref: 'SDP 158.1',
        names: 'Cyrus',
        text: 'This influence was at work in the heart of Cyrus, and so pressing were the petitions offered by Daniel that Christ himself came in person to help Gabriel.',
      },
      {
        ref: 'SDP 161.1',
        names: 'Cyrus',
        text: 'It was the third year of the sole reign of Cyrus, and the fifth year since Darius the Mede had taken Babylon.',
      },
      {
        ref: 'SDP 161.3',
        names: 'Cyrus',
        text: 'He reigned but two years, when Cyrus took the kingdom.',
      },
      {
        ref: 'SDP 162.1',
        names: 'Cyrus',
        text: 'From the accession of Cyrus to the end of the history of Medo-Persia, Gabriel worked with the kings.',
      },
      {
        ref: 'SDP 162.2',
        names: 'Cyrus',
        text: 'Of the seven years of the reign of Cyrus, the third was already entered at the time of the vision.',
      },
      {
        ref: 'SDP 163.1',
        names: 'Cyrus',
        text: 'that injustice and oppression abounded, and that the decree of Cyrus was a call from God to liberty and purity of life, the effect',
      },
      {
        ref: 'SDP 163.3',
        names: 'Cyrus',
        text: 'The end of the seventy years and the response to the decree of Cyrus answer, No. They did not teach others; they failed even to teach their own children.',
      },
      {
        ref: 'SDP 164.1',
        names: 'Cyrus',
        text: 'There is little wonder that after waiting two full years to see results, Cyrus was perplexed and astonished at the outcome.',
      },
      {
        ref: 'SDP 164.2',
        names: 'Cyrus',
        text: 'Cyrus struggled between two influences, but was restrained by Gabriel from doing any act of violence.',
      },
      {
        ref: 'SDP 166.3',
        names: 'Cyrus',
        text: 'to the throne who would carry forward the work of Cyrus.',
      },
      {
        ref: 'SDP 167.1',
        names: 'Cyrus',
        text: 'Darius issued a decree which covered all that was contained in the decree of Cyrus, and more also.',
      },
      {
        ref: 'SDP 170.2',
        names: 'Cyrus',
        text: 'said, speaking in the third year of the reign of Cyrus, “Behold, there shall stand up yet three kings in Persia; and the fourth',
      },
      {
        ref: 'SDP 170.3',
        names: 'Cyrus',
        text: 'The three kings who followed Cyrus were Cambyses, Pseudo-Smerdis, and Darius.',
      },
      {
        ref: 'SDP 176.3',
        names: 'Cyrus',
        text: '177 Eighty years had passed since the decree of Cyrus-eighty years of forbearance; but even after the experience of the days of Esther and',
      },
      {
        ref: 'SDP 184.2',
        names: 'Cyrus',
        text: 'Alexander, in Greek history, corresponds in some ways to Cyrus, the Persian.',
      },
      {
        ref: 'SDP 186.1',
        names: 'Cyrus',
        text: 'As God brought Nebuchadnezzar and Cyrus in direct contact with his people, that they might know the God of heaven, so he permitted Alexander to learn of him.',
      },
      {
        ref: 'SDP 186.2',
        names: 'Cyrus',
        text: 'Daniel, who had witnessed before Nebuchadnezzar and Cyrus',
      },
      {
        ref: 'SDP 212.1',
        names: 'Cyrus',
        text: 'a position to accomplish for the fourth kingdom what Nebuchadnezzar, Cyrus, and Alexander had done for the former three, but we have no record',
      },
      {
        ref: 'SDP 215.4',
        names: 'Cyrus',
        text: '“As in old time Cyrus was called to the throne of the world’s empire that he might set free the captives of the Lord',
      },
      {
        ref: 'SDP 235.2',
        names: 'Cyrus',
        text: 'The work of Constantine and Justinian in gaining power for this new organization was parallel to the conquests of Cyrus, Alexander, and Cæsar in their conquests for their respective nations.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 250.2',
        names: 'Cyrus',
        text: 'It was the third year of the sole reign of Cyrus, the Persian king.',
      },
      {
        ref: 'SSTR 36.2',
        names: 'Cyrus',
        text: 'pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of the Caesars against him; while',
      },
      {
        ref: 'PREX2 167.2',
        names: 'Cyrus',
        text: 'pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of the Cæsars against him; while',
      },
      {
        ref: 'SOT1 274.4',
        names: 'Cyrus',
        text: 'Egypt itself, the only province which had been exempt since the time of Diocletian from foreign and domestic wars, was again subdued by the successors of Cyrus.',
      },
      {
        ref: 'SOT1 281.2',
        names: 'Cyrus',
        text: 'pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of the Cæsars against him; while',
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
        ref: 'DAR 45.1',
        names: 'Nabonadius',
        text: 'Nabonadius (or Labynetus), who became king in 555 B. C., formed an alliance with Croesus against Cyrus the Great.',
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
        ref: 'DAR 48.2',
        names: 'Nabonadius',
        text: 'is not counted in the canon of Ptolemy; and lastly, Nabonadius, whose son, Belshazzar, grandson of Nebuchadnezzar, was associated with him on the throne',
      },
      {
        ref: 'DAR 48.3',
        names: 'Nabonadius',
        text: 'the Medes and Persians, until, in the eighteenth year of Nabonadius (the third year of his son Belshazzar), Cyrus laid siege to Babylon, the',
      },
      {
        ref: 'SDP 63.3',
        names: 'Nabonadius',
        text: 'Finally Nabonadius, the son-in-law of Nebuchadnezzar, was seated on the throne, and about the year 541 he associated with him his son Belshazzar.',
      },
      {
        ref: 'SDP 64.2',
        names: 'Nabonadius',
        text: 'During the reign of Nabonadius and Belshazzar, events of the greatest importance occurred.',
      },
      {
        ref: 'SDP 75.2',
        names: 'Nabonadius',
        text: 'When the kingdom was taken and Belshazzar slain, Nabonadius, the first ruler, at the head of an army, was surrounded by the enemy in another part of the kingdom.',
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
        ref: 'DAR 45.1',
        names: 'Belshazzar',
        text: 'Cyrus besieged Babylon, which he took by stratagem in 538 B. C., and with the death of Belshazzar, whom the Persians killed, the kingdom of Babylon ceased to exist.”',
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
        ref: 'DAR 48.2',
        names: 'Belshazzar',
        text: 'in the canon of Ptolemy; and lastly, Nabonadius, whose son, Belshazzar, grandson of Nebuchadnezzar, was associated with him on the throne, and with whom',
      },
      {
        ref: 'DAR 48.3',
        names: 'Belshazzar',
        text: 'eighteenth year of Nabonadius (the third year of his son Belshazzar), Cyrus laid siege to Babylon, the only city in all the East which',
      },
      {
        ref: 'DAR 50.2',
        names: 'Belshazzar',
        text: 'Belshazzar soon became aware of the cause of the disturbance, and died vainly fighting for his imperiled life.',
      },
      {
        ref: 'DAR 94.2',
        names: 'Belshazzar',
        text: 'Our translation reads that Belshazzar, having invited a thousand of his lords, drank before the thousand.',
      },
      {
        ref: 'DAR 96.2',
        names: 'Belshazzar',
        text: 'Nebuchadnezzar 97 is here called Belshazzar’s father, according to the then common custom of calling any paternal ancestor, father, and any male descendant, son.',
      },
      {
        ref: 'DAR 98.3',
        names: 'Belshazzar',
        text: 'Notwithstanding this terrible denunciation, Belshazzar did not forget his promise, but had Daniel at once invested with the scarlet robe and chain of gold',
      },
      {
        ref: 'DAR 99.2',
        names: 'Belshazzar',
        text: 'While Belshazzar was indulging in his presumptuous revelry, while the angel’s hand was tracing the doom of the empire on the walls of the',
      },
      {
        ref: 'DAR 99.3',
        names: 'Belshazzar',
        text: 'As a fitting conclusion to this chapter, we give the following beautiful poetic description of Belshazzar’s feast, from the pen of Edwin Arnold, author of The Light of Asia.',
      },
      {
        ref: 'DAR 100.1',
        names: 'Belshazzar',
        text: 'And reined their chargers to the palace hall  Where king Belshazzar held high festival:  A pleasant palace under pleasant skies,  With cloistered courts and',
      },
      {
        ref: 'DAR 100.2',
        names: 'Belshazzar',
        text: 'of the East from sea to distant sea,  The king Belshazzar feasteth royally —   And not that dreamer in the desert cave  Peopled his',
      },
      {
        ref: 'DAR 105.2',
        names: 'Belshazzar',
        text: 'That night they slew him on his father’s throne,  The deed unnoticed and the hand unknown:  Crownless and scepterless Belshazzar lay,  A robe of purple round a form of clay.',
      },
      {
        ref: 'DAR 113.2',
        names: 'Belshazzar',
        text: 'THIS is the same Belshazzar mentioned in chapter 5.',
      },
      {
        ref: 'DAR 145.3',
        names: 'Belshazzar',
        text: 'The first year of Belshazzar was B. C. 540.',
        dated: {
          words: 'B. C. 540',
          year: {
            year: 540,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 183.2',
        names: 'Belshazzar',
        text: 'THE vision recorded in the preceding chapter was given in the third year of Belshazzar, B. C. 538.',
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 213.2',
        names: 'Belshazzar',
        text: 'vision of the four beasts’ in the first year of Belshazzar, B. C. 540; four years since the vision of the ram, he-goat, little',
        dated: {
          words: 'B. C. 540',
          year: {
            year: 540,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 63.3',
        names: 'Belshazzar',
        text: 'Finally Nabonadius, the son-in-law of Nebuchadnezzar, was seated on the throne, and about the year 541 he associated with him his son Belshazzar.',
      },
      {
        ref: 'SDP 64.1',
        names: 'Belshazzar',
        text: 'dismissal is not stated, but in the third year of Belshazzar’s reign, he was living at Shushan, the capital of Elam, some distance east',
      },
      {
        ref: 'SDP 64.2',
        names: 'Belshazzar',
        text: 'During the reign of Nabonadius and Belshazzar, events of the greatest importance occurred.',
      },
      {
        ref: 'SDP 68.1',
        names: 'Belshazzar',
        text: 'In the dens of Babylon, men steeped in vice continued their wild orgies; in the palace halls Belshazzar feasted with a thousand of his lords.',
      },
      {
        ref: 'SDP 70.1',
        names: 'Belshazzar',
        text: 'While Belshazzar and his lords drank and feasted, the army of Cyrus was lowering the waters in the bed of the Euphrates, preparatory to entering the city.',
      },
      {
        ref: 'SDP 70.3',
        names: 'Belshazzar',
        text: 'As he came before Belshazzar, the monarch promised to make him third ruler in the kingdom if he would interpret the writing.',
      },
      {
        ref: 'SDP 70.4',
        names: 'Belshazzar',
        text: 'He rebuked Belshazzar for his departure from true principles, and for his great wickedness and pride.',
      },
      {
        ref: 'SDP 71.1',
        names: 'Belshazzar',
        text: '“And thou, his son, O Belshazzar, hast not humbled thine heart, though thou knewest all this; but hast lifted up thyself against the Lord',
      },
      {
        ref: 'SDP 72.2',
        names: 'Belshazzar',
        text: 'The language, therefore, was familiar to King Belshazzar.',
      },
      {
        ref: 'SDP 74.3',
        names: 'Belshazzar',
        text: 'Of those guests at the banquet of Belshazzar it is said, “I will make them drunken, that they may rejoice, and sleep a perpetual',
      },
      {
        ref: 'SDP 75.1',
        names: 'Belshazzar',
        text: '“In that night was Belshazzar slain,” and the kingdom was given to Darius, the aged king of the Medes.',
        shares: ['babylon-falls-539'],
      },
      {
        ref: 'SDP 75.2',
        names: 'Belshazzar',
        text: 'When the kingdom was taken and Belshazzar slain, Nabonadius, the first ruler, at the head of an army, was surrounded by the enemy in another part of the kingdom.',
      },
      {
        ref: 'SDP 75.3',
        names: 'Belshazzar',
        text: 'When excluded from the council of Belshazzar, Daniel had spent a portion of his time at Shushan, the capital of Elam.',
      },
      {
        ref: 'SDP 89.1',
        names: 'Belshazzar',
        text: 'to Daniel in the first year of the reign of Belshazzar, about 540 B. C. The mere giving of this view bears the strongest',
        dated: {
          words: '540 B. C.',
          year: {
            year: 540,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 90.2',
        names: 'Belshazzar',
        text: 'the vision, bereft of its strength, abandoned by God, with Belshazzar standing at the head of the government.',
      },
      {
        ref: 'SDP 118.1',
        names: 'Belshazzar',
        text: 'That same night Belshazzar was slain, and the king of the Medes was proclaimed monarch of the world.',
      },
      {
        ref: 'SDP 171.1',
        names: 'Belshazzar',
        text: 'It was similar to the time when Belshazzar feasted with a thousand of his lords.',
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
        title: 'Nabonidus_Cylinder',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Nabonidus_Cylinder',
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
        ref: 'DAR 146.2',
        names: 'Abradates',
        text: 'Abradates, viceroy or prince of Shushan, revolted to Cyrus, and the province was joined to the Medes and Persians; so that, according to the',
      },
      {
        ref: 'SDP 104.1',
        names: 'Abradates',
        text: 'strength of Cyrus, the Persian general, was recognized, Elam, under Abradates, the viceroy or prince, had revolted from Babylon, and joined the forces of',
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
        ref: 'DAR 23.2',
        names: 'Persia',
        text: 'is supposed to have died at Shushan, or Susa, in Persia, about the year B. C. 530, aged nearly ninety-four years; his age being',
        dated: {
          words: 'B. C. 530',
          year: {
            year: 530,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 45.1',
        names: 'Persians',
        text: 'Cyrus besieged Babylon, which he took by stratagem in 538 B. C., and with the death of Belshazzar, whom the Persians killed, the kingdom of Babylon ceased to exist.”',
        cites: 'Rawlinson’s',
      },
      {
        ref: 'DAR 48.3',
        names: 'Medes',
        text: 'broke out that fatal war between the Babylonians and the Medes, which was to result in the utter subversion of the Babylonian kingdom.',
      },
      {
        ref: 'DAR 50.1',
        names: 'Persian',
        text: 'But in the drunken revelry of that fatal night, these river gates were all left open, and the entrance of the Persian soldiers was not perceived.',
      },
      {
        ref: 'DAR 51.2',
        names: 'Persian',
        text: 'which brought upon themselves again the whole strength of the Persian empire.',
      },
      {
        ref: 'DAR 52.2',
        names: 'Medo-Persia',
        text: 'The succeeding kingdom, Medo-Persia, is the one which answers to the breast and arms of silver of the great image.',
      },
      {
        ref: 'DAR 53.1',
        names: 'Medo-Persian',
        text: 'the children of Israel; so the principal event under the Medo-Persian kingdom was the restoration of Israel to their own land.',
      },
      {
        ref: 'DAR 53.2',
        names: 'Persian',
        text: 'The year 335 is set down as the first of Darius Codomannus, the last of the line of the old Persian kings.',
      },
      {
        ref: 'DAR 54.1',
        names: 'Persians',
        text: 'The cause and particulars of the contest between the Greeks and Persians we leave to histories specially devoted to such matters.',
      },
      {
        ref: 'DAR 55.1',
        names: 'Persian',
        text: 'When Alexander came up, he beheld only the lifeless form of the Persian king.',
      },
      {
        ref: 'DAR 56.3',
        names: 'Medo-Persia',
        text: 'That Babylon, Medo-Persia, and Grecia are represented respectively by the head of gold, the breast and arms of silver, and the sides of brass, is acknowledged by all.',
      },
      {
        ref: 'DAR 58.4',
        names: 'Persia',
        text: 'empire to the single reign of Nebuchadnezzar, or that of Persia to the reign of Cyrus, as to confine the third kingdom, Grecia, to',
      },
      {
        ref: 'DAR 58.5',
        names: 'Persia',
        text: 'When Persia had conquered Babylon, we had the second empire; and when Grecia had conquered Persia, we had the third.',
      },
      {
        ref: 'DAR 59.3',
        names: 'Persian',
        text: 'The Persian was not the same as the Babylonian, nor the Grecian the same as either of the two that preceded it.',
      },
      {
        ref: 'DAR 61.2',
        names: 'Persia',
        text: 'When Persia conquered Babylon, and Greece Persia, neither of the conquered empires is said to have been broken in pieces, though crushed beneath the overwhelming power of a hostile nation.',
      },
      {
        ref: 'DAR 64.2',
        names: 'Persian',
        text: 'Thus the division (that is, the two elements) of the Persian kingdom, denoted by the two horns of the ram (Daniel 8:20), also by',
      },
      {
        ref: 'DAR 65.1',
        names: 'Persia',
        text: 'Roman empire in the territory formerly occupied by Babylon, or Persia, or Grecia, but in the territory proper of the Roman kingdom, which was',
      },
      {
        ref: 'DAR 72.2',
        names: 'Media and Persia',
        text: 'Chaldea and Assyria are still the first divisions of the image; Media and Persia, the second; Macedonia, Greece, Thrace, Asia Minor, and Egypt, the third.',
      },
      {
        ref: 'DAR 96.2',
        names: 'Persian',
        text: 'The country being swept by the Persian army would compel his return to Babylon at this time.',
      },
      {
        ref: 'DAR 99.2',
        names: 'Persian',
        text: 'making known the fearful import of the heavenly writing, the Persian soldiery, through the emptied channel of the Euphrates, had made their way into',
      },
      {
        ref: 'DAR 106.2',
        names: 'Persians',
        text: 'BABYLON was taken by the Persians, and Darius the Median placed upon the throne, B. C. 538.',
        shares: ['babylon-falls-539'],
      },
      {
        ref: 'DAR 106.3',
        names: 'Medes and Persians',
        text: 'and from that time on, to the time when the Medes and Persians took the throne of universal empire, he was at least a',
      },
      {
        ref: 'DAR 108.1',
        names: 'Medes and Persians',
        text: 'the statute-book as one of the unalterable laws of the Medes and Persians.',
      },
      {
        ref: 'DAR 115.3',
        names: 'Medo-Persia',
        text: 'Medo-Persia fell short of Babylon in wealth and magnificence, and the brilliancy of its career.',
      },
      {
        ref: 'DAR 121.5',
        names: 'Persians',
        text: 'The territory and subjects of the Babylonian kingdom still existed, though made subject to the Persians.',
      },
      {
        ref: 'DAR 124.2',
        names: 'Medo-Persia',
        text: 'The bear we also find in nature; but as a symbol of Medo-Persia an unnatural ferocity must be denoted by the insertion of three ribs into its mouth.',
      },
      {
        ref: 'DAR 146.2',
        names: 'Medes and Persians',
        text: 'revolted to Cyrus, and the province was joined to the Medes and Persians; so that, according to the prophecy of Isaiah (21: 2), Elam',
      },
      {
        ref: 'DAR 146.4',
        names: 'Media and Persia',
        text: 'In verse 20 an interpretation of this symbol is given us in plain language: “The ram which thou sawest, having two horns, are the kings of Media and Persia.”',
      },
      {
        ref: 'DAR 148.1',
        names: 'Persia',
        text: 'Grecia lay west of Persia.',
      },
      {
        ref: 'DAR 149.1',
        names: 'Persian',
        text: 'utmost extent in which it was ever possessed by the Persian kings.”',
      },
      {
        ref: 'DAR 149.2',
        names: 'Medo-Persia',
        text: 'The language of verse 7 sets forth the completeness of the subjection of Medo-Persia to Alexander.',
      },
      {
        ref: 'DAR 149.4',
        names: 'Medo-Persia',
        text: 'The ram, Medo-Persia, became great; the goat, Grecia, became very great.',
      },
      {
        ref: 'DAR 151.1',
        names: 'Medo-Persia',
        text: 'In the explanation which the angel gave to Daniel of these symbols, this one is not described in language so definite as that concerning Medo-Persia and Grecia.',
      },
      {
        ref: 'DAR 152.4',
        names: 'Persia',
        text: 'Persia is simply called great, though it reigned over a hundred and twenty-seven provinces.',
      },
      {
        ref: 'DAR 158.1',
        names: 'Medo-Persia',
        text: 'Medo-Persia was pagan; Grecia was pagan; Rome in its first phase was pagan; these all were embraced in the “daily.”',
      },
      {
        ref: 'DAR 180.1',
        names: 'Medes and Persians',
        text: 'It was overturned again by the Medes and Persians, again by the Grecians, again by the Romans, corresponding to the three times the word is repeated by the prophet.',
      },
      {
        ref: 'DAR 180.3',
        names: 'Persian',
        text: 'The distinguishing feature of the Persian empire, the union of the two nationalities which composed it, is represented by the two horns of the ram.',
      },
      {
        ref: 'DAR 181.3',
        names: 'Persians',
        text: 'This could not be said of the Babylonians, Persians, or Greeks, in reference to the Jews; for the Chaldean and Greek languages were used',
      },
      {
        ref: 'DAR 189.1',
        names: 'Medo-Persia',
        text: 'But Daniel had no difficulty in understanding what the angel told him about the ram, he-goat, and little horn, the kingdoms of Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'DAR 198.2',
        names: 'Persian',
        text: 'B. C., a decree was granted to Ezra by the Persian emperor Artaxerxes Longimanus to go up to Jerusalem with as many of his',
      },
      {
        ref: 'DAR 199.3',
        names: 'Persian',
        text: 'It was necessary that a Persian decree should be put in writing, and signed by the king.',
      },
      {
        ref: 'DAR 206.2',
        names: 'Persia',
        text: 'the commandment of Cyrus, and Darius, and Artaxerxes, king of Persia.”',
      },
      {
        ref: 'DAR 213.2',
        names: 'Medes and Persians',
        text: 'On the overthrow of the kingdom of Babylon by the Medes and Persians, B. C. 538, Darius, through the courtesy of his nephew, Cyrus, was permitted to occupy the throne.',
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 218.2',
        names: 'Persia',
        text: 'But why was the delay? — The king of Persia withstood the angel.',
      },
      {
        ref: 'DAR 218.3',
        names: 'Persia',
        text: 'But the king of Persia must act before Daniel’s prayer is answered; and the angel hastens to the Persian king.',
      },
      {
        ref: 'DAR 220.4',
        names: 'Persia',
        text: 'He then announced his intention to return, as soon as his communication was complete, to fight with the king of Persia.',
      },
      {
        ref: 'DAR 222.3',
        names: 'Persia',
        text: 'Three kings shall yet stand up in Persia.',
      },
      {
        ref: 'DAR 223.2',
        names: 'Persian',
        text: 'fullest extent it was ever possessed by any of the Persian kings.” — Prideaux, Vol. I, p. 378.',
        dated: {
          words: '378',
          year: {
            year: 378,
            era: 'BC',
          },
        },
        cites: 'Prideaux, Vol. I, p',
      },
      {
        ref: 'DAR 226.5',
        names: 'Persia',
        text: 'Among these were the images which Cambyses had formerly taken from Egypt and carried into Persia.',
      },
      {
        ref: 'DAR 295.1',
        names: 'Persia',
        text: 'chapter 11: “There shall stand up yet three kings in Persia;” “A mighty king shall stand up, that shall reign with great dominion.”',
      },
      {
        ref: 'DAR 438.3',
        names: 'Medes and Persians',
        text: 'it be not changed, according to the law of the Medes and Persians, which altereth not;” that is, affix the signature of royalty, showing',
      },
      {
        ref: 'DAR 469.5',
        names: 'Persia',
        text: '“Constantinople was besieged, for the first time after the extinction of the Western empire, by Chosroes, the king of Persia.”',
      },
      {
        ref: 'DAR 470.1',
        names: 'Persian',
        text: '“While the Persian monarch contemplated the wonders of his art and power, he received an epistle from an obscure citizen of Mecca, inviting him',
      },
      {
        ref: 'DAR 470.3',
        names: 'Persian',
        text: 'The experience of six years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute of',
      },
      {
        ref: 'DAR 470.4',
        names: 'Persia',
        text: '“The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'DAR 471.1',
        names: 'Persia',
        text: 'and the mountains of Armenia, penetrated into the heart of Persia, and recalled the armies of the great king to the defense of their',
      },
      {
        ref: 'DAR 471.2',
        names: 'Persians',
        text: 'which might be broken or torn, were taken from the Persians; the greatest part of their army was cut in pieces, and the victors',
      },
      {
        ref: 'DAR 471.3',
        names: 'Persian',
        text: 'the dark and delusive Mohammedan creed, speedily overspread both the Persian and the Roman empire.',
      },
      {
        ref: 'DAR 471.4',
        names: 'Persians',
        text: 'Arabs the same provinces which he had rescued from the Persians.”',
        cites: 'Gibbon',
      },
      {
        ref: 'DAR 472.2',
        names: 'Persian',
        text: 'And the fall of Chosroes, the Persian king, may well be represented as the opening of the bottomless pit, inasmuch as it prepared the',
      },
      {
        ref: 'DAR 477.7',
        names: 'Persians',
        text: 'Nor was it less successful against the Romans than the Persians.”',
      },
      {
        ref: 'DAR 483.2',
        names: 'Persians',
        text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 532.2',
        names: 'Medo-Persia',
        text: 'The four parts of the great image of Daniel 2 represent four kingdoms, — Babylon, or Chaldea, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'DAR 533.2',
        names: 'Medo-Persia',
        text: 'Babylon and Medo-Persia covered all the civilized portion of Asia.',
      },
      {
        ref: 'DAR 595.3',
        names: 'Persia',
        text: 'on the shores of the Red Sea, Mesopotamia, the Crimea, Persia, Georgia, throughout the Ottoman empire, in Greece, Arabia, Toorkistan, Bokhara, 596 Afghanistan, Cashmere',
        cites: 'Scott',
      },
      {
        ref: 'DAR 648.6',
        names: 'Persia',
        text: 'The millions of Mohammedans of Persia, Afghanistan, Toorkistan, and India will rush to the field of conquest in behalf of their religion.',
      },
      {
        ref: 'SDP 35.2',
        names: 'Medo-Persia',
        text: 'Medo-Persia took the place of Babylon; Grecia followed the Medo-Persian kingdom, while Rome, the fourth kingdom, was to be broken into ten parts, which',
      },
      {
        ref: 'SDP 65.2',
        names: 'Media and Persia',
        text: 'Moab, Edom, Tyre and Sidon, Ammon, Egypt, Arabia, and even Media and Persia knew that the fall of Babylon was decreed.',
      },
      {
        ref: 'SDP 66.1',
        names: 'Medes and Persians',
        text: 'In the year 539 B. C., the general of the combined forces of the Medes and Persians started toward Babylon.',
      },
      {
        ref: 'SDP 67.1',
        names: 'Medo-Persian',
        text: 'leave, for the army came also, and the Babylonian and Medo-Persian forces met in open battle.',
      },
      {
        ref: 'SDP 69.3',
        names: 'Persian',
        text: 'To Cyrus, the leader of the Persian army which was now outside the city walls, God had said that he held his hand to make him strong.',
      },
      {
        ref: 'SDP 72.1',
        names: 'Medes and Persians',
        text: 'thy kingdom is divided, and given to the Medes and Persians.',
      },
      {
        ref: 'SDP 73.3',
        names: 'Medes and Persians',
        text: 'That there might be no misunderstanding, the last word read, “Thy kingdom is divided, and given to the Medes and Persians.”',
      },
      {
        ref: 'SDP 74.2',
        names: 'Persians',
        text: 'So the Persians, once in the river-bed, easily entered the city through the open gates.',
      },
      {
        ref: 'SDP 75.1',
        names: 'Medes',
        text: '“In that night was Belshazzar slain,” and the kingdom was given to Darius, the aged king of the Medes.',
      },
      {
        ref: 'SDP 76.2',
        names: 'Medo-Persia',
        text: 'Medo-Persia was the instrument in the Lord’s hands to punish Babylon.',
      },
      {
        ref: 'SDP 77.1',
        names: 'Medes',
        text: 'of the fifth chapter, the government is transferred to the Medes, of whom Darius, known in history as Darius the Mede, a man of',
      },
      {
        ref: 'SDP 77.2',
        names: 'Medes',
        text: 'The habits of both the Medes and the Persians, but more particularly of the Persians, brought them in close touch with nature, and in',
      },
      {
        ref: 'SDP 78.1',
        names: 'Persians',
        text: 'The Persians at the time of the overthrow of Babylon were physically strong and rugged, due in great measure to the simplicity of their habits and their temperance in eating.',
      },
      {
        ref: 'SDP 79.1',
        names: 'Medes',
        text: 'He fulfilled his duties under the Medes just as faithfully as under the Babylonians.',
      },
      {
        ref: 'SDP 82.3',
        names: 'Medes and Persians',
        text: 'While the Medes and Persians knew about God, they did not know him.',
      },
      {
        ref: 'SDP 84.2',
        names: 'Medes and Persians',
        text: 'the king’s seal was unalterable in the kingdom of the Medes and Persians, yet the king spent the entire day pleading with those in',
      },
      {
        ref: 'SDP 91.2',
        names: 'Medo-Persian',
        text: 'The Medo-Persian kingdom was bloodthirsty and cruel in its nature, and is represented by a bear.',
      },
      {
        ref: 'SDP 92.1',
        names: 'Medo-Persian',
        text: 'After the Medo-Persian kingdom arose and fell, there came forth another entirely different from that represented by the nature of a bear.',
      },
      {
        ref: 'SDP 93.1',
        names: 'Medo-Persia',
        text: 'When Medo-Persia fell, she left her principles of government, education, and religion still alive, transmitting them to her posterity, the nations of earth.',
      },
      {
        ref: 'SDP 94.1',
        names: 'Medes',
        text: 'The Medes and the Persians received the gospel from this same people, and representatives from Greece came to Jerusalem, into the very temple, in',
      },
      {
        ref: 'SDP 104.1',
        names: 'Persian',
        text: 'empire began to weaken, and the strength of Cyrus, the Persian general, was recognized, Elam, under Abradates, the viceroy or prince, had revolted from',
      },
      {
        ref: 'SDP 105.1',
        names: 'Medes and Persians',
        text: 'apply to the double nature of the kingdom of the Medes and Persians, but the uneven horns of the ram give a more specific',
      },
      {
        ref: 'SDP 105.2',
        names: 'Medo-Persian',
        text: 'As the ram pushed westward, northward, and southward, and no beast could stand before it, so the Medo-Persian empire extended its dominion in these directions.',
      },
      {
        ref: 'SDP 106.1',
        names: 'Persian',
        text: 'But in spite of all preparations, the Persian army was defeated at Thermopylæ, at Salamis, and at Plateæ, and Xerxes, discouraged and disheartened, gave over the attempt to invade Greece.',
      },
      {
        ref: 'SDP 106.2',
        names: 'Medo-Persia',
        text: 'Later, the he goat, Greece, came toward the ram, Medo-Persia, “and rushed upon him in the heat of his strength.',
      },
      {
        ref: 'SDP 107.1',
        names: 'Persians',
        text: 'No historian has ever given a more graphic account of the contest between the Greeks under Alexander the Great and the Persians under Darius.',
      },
      {
        ref: 'SDP 107.2',
        names: 'Medes',
        text: 'The first successful battle fought by the Grecians against the Medes was on the banks of the Granicus, a stream of Asia Minor.',
      },
      {
        ref: 'SDP 116.2',
        names: 'Medo-Persian',
        text: '117 between the ram and the goat; between the Medo-Persian empire and the Greeks.',
      },
      {
        ref: 'SDP 118.1',
        names: 'Medes',
        text: 'That same night Belshazzar was slain, and the king of the Medes was proclaimed monarch of the world.',
      },
      {
        ref: 'SDP 124.2',
        names: 'Persia',
        text: 'the Lord stirred up the spirit of Cyrus, the king of Persia, that',
      },
      {
        ref: 'SDP 125.3',
        names: 'Persia',
        text: 'the issuing of a second decree by Darius, king of Persia, in 520 B. C. Work on the house of God stopped for fifteen',
        dated: {
          words: '520 B. C.',
          year: {
            year: 520,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 125.4',
        names: 'Persian',
        text: 'to work, the Lord stirred up the heart of the Persian king to help them.',
      },
      {
        ref: 'SDP 126.1',
        names: 'Persian',
        text: 'Jerusalem was subject to the Persian government until the days of Ezra in the reign of Artaxerxes.',
      },
      {
        ref: 'SDP 126.2',
        names: 'Persia',
        text: 'the commandment of Cyrus, and Darius, and Artaxerxes, king of Persia.”',
      },
      {
        ref: 'SDP 159.3',
        names: 'Persian',
        text: 'This fact is noticeable in the history of the Persian kings, which is contained',
      },
      {
        ref: 'SDP 160.1',
        names: 'Persia',
        text: 'For an understanding of the history of Persia, it is necessary to study carefully Ezra, Esther, Nehemiah, Haggai, and Zechariah.',
      },
      {
        ref: 'SDP 161.1',
        names: 'Persian',
        text: 'The angel began with the history of the Persian kingdom, for at the time of the vision the Babylonian monarchy was entirely gone.',
      },
      {
        ref: 'SDP 161.2',
        names: 'Medo-Persian',
        text: 'It was for such a purpose that the Medo-Persian kingdom came into existence, and when it had fulfilled that work, and the Spirit of',
      },
      {
        ref: 'SDP 161.3',
        names: 'Medo-Persian',
        text: 'The Medo-Persian empire was born when the',
      },
      {
        ref: 'SDP 162.1',
        names: 'Medo-Persia',
        text: 'From the accession of Cyrus to the end of the history of Medo-Persia, Gabriel worked with the kings.',
      },
      {
        ref: 'SDP 165.1',
        names: 'Medo-Persian',
        text: 'Cambyses was slain while in Egypt; and before the report was circulated throughout the Medo-Persian empire, an impostor took the throne which belonged to Smerdis, the son of Cambyses.',
      },
      {
        ref: 'SDP 166.2',
        names: 'Persian',
        text: 'This is the man in history known as Darius Hystaspes, and is Darius the Persian spoken of in Ezra 4:24.',
      },
      {
        ref: 'SDP 166.3',
        names: 'Persians',
        text: 'Gabriel still guarded the throne of the Persians, and while the weak-hearted Jews left off building the temple because of a little opposition, God',
      },
      {
        ref: 'SDP 170.1',
        names: 'Persia',
        text: 'saw these things in the days of Darius, king of Persia; and had the Jews come out of Babylon, and followed where God would',
      },
      {
        ref: 'SDP 170.2',
        names: 'Persia',
        text: 'Cyrus, “Behold, there shall stand up yet three kings in Persia; and the fourth shall be far richer than they all.”',
      },
      {
        ref: 'SDP 170.3',
        names: 'Persia',
        text: 'The fourth king of Persia after Cyrus the Great was noted for his wealth, and the great army he raised against the Greeks.',
      },
      {
        ref: 'SDP 171.1',
        names: 'Medo-Persian',
        text: 'The Medo-Persian kingdom was at its height during the reign of this king.',
      },
      {
        ref: 'SDP 171.2',
        names: 'Persian',
        text: 'Then she was set aside, and a Jewish maiden, her nationality being unknown, became queen of the Persian kingdom.',
      },
      {
        ref: 'SDP 172.1',
        names: 'Persia',
        text: 'They had failed to take advantage of the time of national favor, and Persia had turned against them.',
      },
      {
        ref: 'SDP 173.3',
        names: 'Medes and Persians',
        text: 'It was sealed with the king’s signet, and the laws of the Medes and Persians were unchangeable.',
      },
      {
        ref: 'SDP 175.2',
        names: 'Persians',
        text: 'every Jew should bear arms and defend himself against the Persians.',
      },
      {
        ref: 'SDP 176.2',
        names: 'Medo-Persian',
        text: 'The Spirit of God was not yet withdrawn from the Medo-Persian court, and although Xerxes is the last king mentioned in the vision which',
      },
      {
        ref: 'SDP 177.2',
        names: 'Medo-Persia',
        text: 'Medo-Persia sank into a state of weakness, and the angel withdrew his sheltering wings; probation was passed for another nation.',
      },
      {
        ref: 'SDP 178.1',
        names: 'Persian',
        text: 'The history of the Persian empire, until it passed its zenith, is the history of the decrees; and when that nation ceased to help',
      },
      {
        ref: 'SDP 178.2',
        names: 'Medo-Persian',
        text: 'The life of each individual may be read in the history of the years of Medo-Persian supremacy.',
      },
      {
        ref: 'SDP 179.1',
        names: 'Medo-Persia',
        text: 'The first two verses of the eleventh chapter of Daniel outline the history of the second kingdom, Medo-Persia.',
      },
      {
        ref: 'SDP 179.3',
        names: 'Medo-Persia',
        text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SDP 180.1',
        names: 'Medo-Persia',
        text: 'Medo-Persia was a daughter of Babylon, and she played the harlot also; that is, she partook of the sins of Babylon, and departed from the living God.',
      },
      {
        ref: 'SDP 180.2',
        names: 'Medo-Persia',
        text: 'As Medo-Persia had an important part to play in connection with God’s people, and while her part differed from the dealings of Babylon with',
      },
      {
        ref: 'SDP 184.1',
        names: 'Medo-Persia',
        text: 'Babylon enslaved the bodies of God’s people, Medo-Persia made laws to slay them, but Greece captured their minds, and enslaved them to her ideas.',
      },
      {
        ref: 'SDP 184.2',
        names: 'Persia',
        text: 'The angel had said, “When I am gone forth [from Persia], lo, the prince of Grecia shall come.”',
      },
      {
        ref: 'SDP 185.2',
        names: 'Persia',
        text: 'Babylon, and giving several members of the royal family of Persia in marriage to his generals, he sought to win the favor of the',
      },
      {
        ref: 'SDP 186.2',
        names: 'Medo-Persia',
        text: 'Moreover, the prophecies of Daniel concerning the rise and fall of Babylon, the conquests of Medo-Persia, and its subsequent fall and the rise of a third empire were explained.',
      },
      {
        ref: 'SDP 189.2',
        names: 'Medo-Persia',
        text: 'It might seem to the casual observer that Greece was not in reality a ruling power in the sense that Babylon and Medo-Persia were universal monarchies.',
      },
      {
        ref: 'SDP 201.2',
        names: 'Medo-Persia',
        text: 'Medo-Persia was a type of Oriental despotism.',
      },
      {
        ref: 'SDP 202.1',
        names: 'Medo-Persia',
        text: 'When Babylon was overthrown and Medo-Persia was no more, Greece lived on in the minds of men.',
      },
      {
        ref: 'SDP 202.2',
        names: 'Medo-Persia',
        text: 'of the religion of ancient Babylon, the governmental tyranny of Medo-Persia, and the mixture of good and evil in the intellectual culture of Greece.',
      },
      {
        ref: 'SDP 203.1',
        names: 'Medo-Persia',
        text: 'arch-enemy had failed to carry in the history of Babylon, Medo-Persia, and Greece, he now attempted with redoubled vigor to thwart the plans of',
      },
      {
        ref: 'SDP 216.2',
        names: 'Medo-Persia',
        text: 'had sought to make men drunk with idolatry; working through Medo-Persia he had hoped to slay those who were faithful to their God; through',
      },
      {
        ref: 'SDP 221.1',
        names: 'Persia',
        text: 'Babylon, Persia, Greece, and Rome had attempted the overthrow of truth, but there had been a constantly increasing grandeur in place of defeat.',
      },
      {
        ref: 'SDP 228.1',
        names: 'Medo-Persia',
        text: 'That is, future history must deal with church and state, not with kingdoms such as Babylon, Medo-Persia, and Greece.',
      },
      {
        ref: 'SDP 235.2',
        names: 'Medo-Persia',
        text: 'The fully developed papacy was not the work of one nor of two years any more than the universal power of Babylon, Medo-Persia, or Greece was an immediate acquisition.',
      },
      {
        ref: 'SDP 248.2',
        names: 'Medo-Persia',
        text: 'The fate of Babylon, Medo-Persia, Greece, and Rome is recorded for the edification',
      },
      {
        ref: 'SDP 250.2',
        names: 'Persian',
        text: 'It was the third year of the sole reign of Cyrus, the Persian king.',
      },
      {
        ref: 'SSP 31.2',
        names: 'Medes',
        text: 'Every nationality,-Parthians, Medes, Elamites, and dwellers in Mesopotamia, representing the far North and East, met in trade, with citizens of Rome, Egypt, and Cyrene',
      },
      {
        ref: 'SSP 77.2',
        names: 'Persia',
        text: 'He visited Egypt, Abyssinia, Palestine, Syria, Persia, Bokhara, and India,-everywhere proclaiming the soon coming of the Messiah.',
      },
      {
        ref: 'SSP 162.2',
        names: 'Persian',
        text: 'In Arabia were gathered, at this time, Christians, Jews, Persian fire-worshipers, and representatives of all sects and beliefs.',
      },
      {
        ref: 'SSP 164.1',
        names: 'Persian',
        text: 'The rapid progress which attended the Saracen arms was due, in great measure, to the strife between the Romans and Chosroes, the head of the modern Persian Empire.',
      },
      {
        ref: 'SSP 165.2',
        names: 'Persia',
        text: 'In the course of a few years, Persia, Syria, Egypt, Africa and Spain had been conquered by Saracen arms.',
      },
      {
        ref: 'SSP 169.1',
        names: 'Persians',
        text: 'the head of one hundred and twenty thousand Arabs and Persians, and that one thousand eight hundred ships approached the Bosporus, both armies intending',
      },
      {
        ref: 'SSP 225.1',
        names: 'Medo-Persia',
        text: '226 of them in the order of their existence, were Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SSP 227.1',
        names: 'Medo-Persian',
        text: 'The Medo-Persian government likewise fell when the life-giving Spirit of God was withdrawn; and the Greek Empire followed.',
      },
      {
        ref: 'SSP 240.1',
        names: 'Persia',
        text: '241 of Babylon, Persia and Greece, in the once free and liberty loving America, will be the complete healing of the deadly wound.',
      },
      {
        ref: 'SSP 242.1',
        names: 'Medes and Persians',
        text: 'It will be as the laws of the Medes and Persians, from which there was no appeal.',
      },
      {
        ref: 'SSP 244.3',
        names: 'Persia',
        text: 'surrounded on all sides by the concentrated iniquity of Babylon, Persia, Greece, and Rome.',
      },
      {
        ref: 'SSP 295.1',
        names: 'Persia',
        text: 'This was true in all the heathen kingdoms, Babylon, Persia, Greece, and Rome, until after the birth of Christ.',
      },
      {
        ref: 'SSTR 31.3',
        names: 'Persia',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'SSTR 31.5',
        names: 'Persian',
        text: '“‘While the Persian monarch contemplated the wonders of his art and power, he received an epistle from an obscure citizen of Mecca, inviting him',
      },
      {
        ref: 'SSTR 32.3',
        names: 'Persian',
        text: 'The experience of six years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or',
      },
      {
        ref: 'SSTR 32.4',
        names: 'Persia',
        text: '“The king of Persia despised the obscure Saracen, 33 and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'SSTR 33.1',
        names: 'Persians',
        text: 'He permitted the Persians to oppress for a while the provinces, and to insult with impunity the capital of the east; while the Roman',
      },
      {
        ref: 'SSTR 34.1',
        names: 'Persians',
        text: '“‘The Greeks and modern Persians minutely described how Chosroes was insulted, and famished, and tortured by the command of an inhuman son, who so',
      },
      {
        ref: 'SSTR 34.2',
        names: 'Persian',
        text: 'the dark and delusive Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'SSTR 34.4',
        names: 'Persian',
        text: 'Of the Persian spoils the most valuable 35 portion had been expended in the war, distributed to the soldiers, or buried by an unlucky',
      },
      {
        ref: 'SSTR 36.2',
        names: 'Persia',
        text: '” ‘While Chosroes of Persia was pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire',
      },
      {
        ref: 'SSTR 36.3',
        names: 'Persian',
        text: 'were honored—and when the ‘mutual destruction’ of the Roman and Persian empires prepared the way of the fanatic robbers—or opened the bottomless pit, from',
      },
      {
        ref: 'SSTR 45.6',
        names: 'Persia',
        text: 'The morning of the succeeding day determined the fate of Persia.',
      },
      {
        ref: 'PREX2 162.3',
        names: 'Persia',
        text: '“Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.”',
        cites: 'Justin',
      },
      {
        ref: 'PREX2 163.2',
        names: 'Persian',
        text: '“‘While the Persian monarch con tern plated the wonders of his art and power, he received an epistle from an obscure citizen of Mecca',
      },
      {
        ref: 'PREX2 163.4',
        names: 'Persian',
        text: 'The experience of six years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or',
      },
      {
        ref: 'PREX2 164.1',
        names: 'Persia',
        text: '“The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'PREX2 164.2',
        names: 'Persians',
        text: 'He permitted the Persians to oppress for a while the provinces, and to insult with impunity the capital of the east; while the Roman',
      },
      {
        ref: 'PREX2 165.1',
        names: 'Persians',
        text: '“‘The Greeks and modern Persians minutely described how Chosroes was insulted, and famished, and tortured by the command of an inhuman son, who so',
      },
      {
        ref: 'PREX2 165.2',
        names: 'Persian',
        text: 'dark and delusive 166 Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'PREX2 166.2',
        names: 'Persian',
        text: 'Of the Persian spoils the most valuable portion had been expended in the war, distributed to the soldiers, or buried by an unlucky tempest in the waves of the Euxine.',
        cites: 'Gibbon',
      },
      {
        ref: 'PREX2 167.2',
        names: 'Persia',
        text: '“‘While Chosroes of Persia was pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of',
      },
      {
        ref: 'PREX2 168.1',
        names: 'Persian',
        text: 'were honored-and when the ‘mutual destruction’ of the Roman and Persian empires prepared the way of the fanatic robbers,-or opened the bottomless pit, from',
      },
      {
        ref: 'PREX2 177.2',
        names: 'Persia',
        text: 'The morning of the succeeding day determined the fate of Persia.’',
      },
      {
        ref: 'SOT1 274.3',
        names: 'Persia',
        text: 'Constantinople was besieged for the first time after the extinction of the western empire, by Chosroes, the king of Persia.',
      },
      {
        ref: 'SOT1 274.4',
        names: 'Persian',
        text: 'and Edessa were successively besieged, reduced, and destroyed by the Persian monarch: he passed the Euphrates, occupied the Syrian cities, Hierapolis, Chalcis, and Berrhœa',
      },
      {
        ref: 'SOT1 275.2',
        names: 'Persian',
        text: 'Bosphorus ; Chalcedon surrendered after a long siege, and a Persian camp was maintained for ten years in the province of Constantinople.*',
      },
      {
        ref: 'SOT1 275.3',
        names: 'Persian',
        text: 'the Hellespont and the Nile, the ancient limits of the Persian monarchy.',
      },
      {
        ref: 'SOT1 275.5',
        names: 'Persian',
        text: '“ While the Persian monarch contemplated the wonders of his art and power, he received an epistle from an obscure citizen of Mecca, inviting',
      },
      {
        ref: 'SOT1 276.2',
        names: 'Persian',
        text: 'The experience of six years at length persuaded the Persian monarch to renounce the conquest of Constantinople, and to specify the annual tribute or',
      },
      {
        ref: 'SOT1 276.3',
        names: 'Persia',
        text: 'The king of Persia despised the obscure Saracen, and derided the message of the pretended prophet of Mecca.',
      },
      {
        ref: 'SOT1 276.4',
        names: 'Persians',
        text: 'He permitted the Persians to oppress for a while the provinces, and to insult with impunity the capital of the east ; while the',
      },
      {
        ref: 'SOT1 277.2',
        names: 'Persians',
        text: 'which might be broken or torn, were taken from the Persians; the greatest part of their army was cut in pieces, and the victors',
      },
      {
        ref: 'SOT1 278.2',
        names: 'Persians',
        text: 'The Greeks and Modern Persians minutely describe how Chosroes was insulted and famished, and tortured by the command of an inhuman son, who so.',
      },
      {
        ref: 'SOT1 278.4',
        names: 'Persian',
        text: 'the dark and delusive Mahometan creed, speedily overspread both the Persian and Roman empires.',
      },
      {
        ref: 'SOT1 278.6',
        names: 'Persian',
        text: 'Of the Persian spoils the most valuable portion had been expended in the war, distributed to the soldiers, or buried by',
      },
      {
        ref: 'SOT1 279.2',
        names: 'Persians',
        text: 'Arabs the same provinces which he had rescued from the Persians.',
      },
      {
        ref: 'SOT1 279.3',
        names: 'Persia',
        text: 'On the one hand they entered into the already vanquished and dismembered kingdom of Persia, and, on the other, into the exhausted provinces of the Roman empire.',
      },
      {
        ref: 'SOT1 280.2',
        names: 'Persians',
        text: 'his mission; and the first expedition of Heraclius against the Persians, (A. D. 622,) is coeval with the commencement of the Hegira, or Mahometan',
      },
      {
        ref: 'SOT1 281.2',
        names: 'Persia',
        text: 'While Chosroes of Persia was pursuing his dreams of recovering and enlarging the empire of Cyrus, and Heraclius was gallantly defending the empire of',
      },
      {
        ref: 'SOT1 282.3',
        names: 'Persian',
        text: 'were hon-oured-and when the mutual destruction of the Roman and Persian empires prepared the way of the fanatic robbers,—or opened the bottomless pit, from',
      },
      {
        ref: 'SOT1 296.2',
        names: 'Persia',
        text: 'The morning of the succeeding day determined the fate of Persia.”* With a touch of the hand the Arab horses dart away with the swiftness of the wind.',
      },
      {
        ref: 'SOT1 300.2',
        names: 'Persia',
        text: 'prompted by despair to invite the Bowides, the sultans of Persia, who silenced the factions of Bagdad by their irresistible arms.',
      },
      {
        ref: 'SOT1 306.4',
        names: 'Persia',
        text: 'on the defeat of the Gaznevides and the subjection of Persia, and how they afterwards came like a whirlwind on the Asiatic provinces of',
      },
      {
        ref: 'SOT1 308.2',
        names: 'Persia',
        text: '(the king who came like a whirlwind,) the Sultan of Persia marched from Hamadan; the proud were crushed, the prostrate were spared, the prince',
      },
      {
        ref: 'SOT1 309.2',
        names: 'Persian',
        text: 'had been exposed by the presence and poverty of the Persian dynasty.',
      },
      {
        ref: 'SOT1 310.2',
        names: 'Persia',
        text: 'was the greatest prince of his age.—After the conquest of Persia and Syria, he marched at the head of innumerable armies, to achieve the',
      },
      {
        ref: 'SOT1 311.2',
        names: 'Persian',
        text: 'reconciled the surviving candidates confirmed a lasting separation in the Persian dynasty, the ELDEST and principal branch of the house of Seljuk.',
      },
      {
        ref: 'SOT1 311.3',
        names: 'Persia',
        text: 'Thus was the Turkish empire divided into the four sultanies of Persia, Kerman, Syria, and Roum.',
      },
      {
        ref: 'SOT1 314.3',
        names: 'Persia',
        text: 'the Seljukian dynasty, were finally extirpated by the Khans of Persia.‡—Fifteen hundred thousand Moguls and Tartars were inscribed on the military roll.§—The life and',
      },
      {
        ref: 'SOT1 315.2',
        names: 'Persia',
        text: 'and Armenia, the sultans of Iconium, and the emirs of Persia, were decided by the frown or smile of the Great Khan.',
      },
      {
        ref: 'SOT1 316.6',
        names: 'Persia',
        text: 'they all confessed the supremacy of the Khans of Persia, and he often interposed his authority, and sometimes his arms, to check their depredations',
      },
      {
        ref: 'SOT1 337.2',
        names: 'Persians',
        text: 'It had hitherto defied Goths, Persians, Avars, Saracens, and Turks.',
      },
      {
        ref: 'SOT1 362.2',
        names: 'Persian',
        text: 'From the first founder of the Persian empire to the last of the Cæsars, we have seen the truth of that word traced down',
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
        ref: 'DAR 45.1',
        names: 'Cyrus besieged Babylon',
        text: 'Cyrus besieged Babylon, which he took by stratagem in 538 B. C., and with the death of Belshazzar, whom the Persians killed, the kingdom of Babylon ceased to exist.”',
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
        ref: 'DAR 49.1',
        names: 'Euphrates',
        text: 'There was no entrance for him into that city except he could find it where the River Euphrates entered and emerged, passing under its walls.',
      },
      {
        ref: 'DAR 53.1',
        names: 'taking of Babylon',
        text: 'At the taking of Babylon, B. C. 538, Cyrus, as an act of courtesy, assigned the first place in the kingdom to his uncle, Darius.',
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 94.2',
        names: 'besieging Babylon',
        text: 'On this account, Cyrus, who was then besieging Babylon, learned of its approach, and knew when to lay his plans for the overthrow of the city.',
        shares: ['babylon'],
      },
      {
        ref: 'DAR 99.2',
        names: 'Euphrates',
        text: 'writing, the Persian soldiery, through the emptied channel of the Euphrates, had made their way into the heart of the city, and were speeding',
      },
      {
        ref: 'DAR 106.2',
        names: 'BABYLON was taken by the Persians',
        text: 'BABYLON was taken by the Persians, and Darius the Median placed upon the throne, B. C. 538.',
        shares: ['persian-empire'],
      },
      {
        ref: 'DAR 115.3',
        names: 'overthrow of Babylon by Cyrus',
        text: 'the exposition of chapter 2, this kingdom dated from the overthrow of Babylon by Cyrus, B. C. 538, and continued to the battle of',
        shares: ['cyrus'],
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 183.2',
        names: 'overthrowing the kingdom of Babylon',
        text: 'their termination; and God had even commenced the fulfillment by overthrowing the kingdom of Babylon.',
        shares: ['babylon'],
      },
      {
        ref: 'DAR 215.1',
        names: 'Euphrates',
        text: 'By the River Hiddekel the Syriac understands the Euphrates; the Vulgate, Greek, and Arabic, the Tigris; hence Wintle concludes that the prophet had this',
      },
      {
        ref: 'DAR 647.2',
        names: 'Cyrus, without difficulty',
        text: 'Cyrus, without difficulty, turned the whole river from its channel at his siege of Babylon; and notwithstanding the numerous wars that have been carried',
        shares: ['cyrus'],
      },
      {
        ref: 'SDP 9.1',
        names: 'Euphrates',
        text: 'laid out in a perfect square, watered by the magnificent Euphrates, and surrounded by a wall eighty-seven feet thick and three hundred and fifty',
      },
      {
        ref: 'SDP 28.2',
        names: 'Euphrates',
        text: 'The Euphrates flowed through it as did the river of God through Paradise.',
      },
      {
        ref: 'SDP 65.2',
        names: 'fall of Babylon',
        text: 'and the everlasting gospel, the hour of God’s judgment, the fall of Babylon, and the destruction of those upon whom was found the mark',
      },
      {
        ref: 'SDP 66.1',
        names: 'started toward Babylon',
        text: 'In the year 539 B. C., the general of the combined forces of the Medes and Persians started toward Babylon.',
      },
      {
        ref: 'SDP 67.1',
        names: 'forces met in open battle',
        text: 'for the army came also, and the Babylonian and Medo-Persian forces met in open battle.',
      },
      {
        ref: 'SDP 69.2',
        names: 'the siege of Babylon had been on',
        text: 'For days the siege of Babylon had been on.',
      },
      {
        ref: 'SDP 70.1',
        names: 'Euphrates',
        text: 'While Belshazzar and his lords drank and feasted, the army of Cyrus was lowering the waters in the bed of the Euphrates, preparatory to entering the city.',
      },
      {
        ref: 'SDP 74.2',
        names: 'Euphrates',
        text: 'In the midst of their feasting and rioting, none had noticed that the waters in the Euphrates were steadily diminishing.',
      },
      {
        ref: 'SDP 74.3',
        names: 'his city is taken',
        text: 'Soon one post was running to “meet another, and one messenger to meet another, to show the king of Babylon that his city is taken at one end.”',
      },
      {
        ref: 'SDP 75.1',
        names: 'In that night was Belshazzar slain',
        text: '“In that night was Belshazzar slain,” and the kingdom was given to Darius, the aged king of the Medes.',
        shares: ['belshazzar'],
      },
      {
        ref: 'SDP 77.1',
        names: 'fall of Babylon',
        text: 'This had brought the Medes into contact with the Jews two centuries before the fall of Babylon.',
      },
      {
        ref: 'SDP 90.2',
        names: 'The wings were shorn',
        text: 'The wings were shorn, and then Babylon was represented as it existed at the time of the vision, bereft of its strength, abandoned by',
      },
      {
        ref: 'SDP 91.1',
        names: '538 B. C',
        text: 'Two years after the vision, in the year 538 B. C., Daniel was a witness to the complete overthrow of the kingdom.',
        dated: {
          words: '538 B. C.',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 91.2',
        names: '538',
        text: 'The history of the second great kingdom covers the years from 538 to 331 B. C.',
        dated: {
          words: '331 B. C.',
          year: {
            year: 331,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 105.2',
        names: 'fall of Babylon',
        text: 'At the fall of Babylon one hundred and twenty provinces recognized the authority of Cyrus and Darius.',
      },
      {
        ref: 'SDP 186.2',
        names: 'fall of Babylon',
        text: 'Moreover, the prophecies of Daniel concerning the rise and fall of Babylon, the conquests of Medo-Persia, and its subsequent fall and the rise of a third empire were explained.',
      },
    ],
    context:
      'In October 539 BC the Persian army under Cyrus, having beaten the Babylonians at Opis, entered Babylon with little fighting. Herodotus and Xenophon tell that the Persians turned the Euphrates aside and came in along the riverbed during a festival; the Nabonidus Chronicle simply records the city taken without battle. King Nabonidus was captured, and his son Belshazzar, who had governed the city, disappears from the record. The fall ended the Neo-Babylonian empire; Smith, after Prideaux, dates it 538 BC.',
    references: [
      {
        title: 'Fall of Babylon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fall_of_Babylon',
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
        ref: 'DAR 50.2',
        names: 'Darius the Median',
        text: 'And Darius the Median took the kingdom, being about threescore and two years old.”',
      },
      {
        ref: 'DAR 53.1',
        names: 'his uncle, Darius',
        text: 'At the taking of Babylon, B. C. 538, Cyrus, as an act of courtesy, assigned the first place in the kingdom to his uncle, Darius.',
      },
      {
        ref: 'DAR 106.2',
        names: 'Darius the Median',
        text: 'BABYLON was taken by the Persians, and Darius the Median placed upon the throne, B. C. 538.',
        dated: {
          words: 'B. C. 538',
          year: {
            year: 538,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 77.1',
        names: 'Darius the Mede',
        text: 'to the Medes, of whom Darius, known in history as Darius the Mede, a man of sixty-two years, is king.',
      },
      {
        ref: 'SDP 91.2',
        names: 'Darius the Mede',
        text: 'Darius the Mede took the Babylonian kingdom, and ruled for a short time.',
      },
      {
        ref: 'SDP 154.1',
        names: 'Darius the Mede',
        text: 'The prophet had been held in high esteem by Darius the Mede, and on his death and the accession of Cyrus, Daniel had remained',
      },
      {
        ref: 'SDP 161.1',
        names: 'Darius the Mede',
        text: 'It was the third year of the sole reign of Cyrus, and the fifth year since Darius the Mede had taken Babylon.',
      },
      {
        ref: 'SDP 161.3',
        names: 'Darius the Mede',
        text: 'The first king of the united empire was Darius the Mede.',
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
        ref: 'DAR 53.1',
        names: 'Cambyses',
        text: 'But, two years afterward, B. C. 536, Darius died; and in the same year also died Cambyses, king of Persia, Cyrus’s father.',
      },
      {
        ref: 'DAR 53.2',
        names: 'Cambyses',
        text: 'of seven years, Cyrus left the kingdom to his son, Cambyses, called Ahasuerus in Ezra 4:6, who reigned seven years and five months, to',
      },
      {
        ref: 'DAR 107.1',
        names: 'Cambyses',
        text: 'By the victories of Cambyses and Darius Hystaspes, it was afterward enlarged to a hundred and twenty-seven provinces.',
      },
      {
        ref: 'DAR 213.2',
        names: 'Cambyses',
        text: 'About this time, Cambyses, king of Persia, the father of Cyrus, having also died, Cyrus became sole monarch of the second universal empire of prophecy, B. C. 536.',
      },
      {
        ref: 'DAR 222.3',
        names: 'Cambyses',
        text: 'These were, (1) Cambyses, son of Cyrus; (2) Smerdis, an impostor; (3) Darius Hystaspes.',
      },
      {
        ref: 'DAR 226.5',
        names: 'Cambyses',
        text: 'Among these were the images which Cambyses had formerly taken from Egypt and carried into Persia.',
      },
      {
        ref: 'SDP 164.2',
        names: 'Cambyses',
        text: 'Cambyses, his son, reigned nearly eight years, but most of his time was spent in useless and expensive warfare in Egypt and Ethiopia.',
      },
      {
        ref: 'SDP 165.1',
        names: 'Cambyses',
        text: 'Cambyses was slain while in Egypt; and before the report was circulated throughout the Medo-Persian empire, an impostor took the throne which belonged to Smerdis, the son of Cambyses.',
      },
      {
        ref: 'SDP 170.3',
        names: 'Cambyses',
        text: 'The three kings who followed Cyrus were Cambyses, Pseudo-Smerdis, and Darius.',
      },
      {
        ref: 'SDP 195.1',
        names: 'Cambyses',
        text: 'He not only invaded Syria, but went to Babylon, where he found some of the Egyptian gods and molten images which Cambyses had captured during his war in Egypt.',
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
        title: 'Cambyses_I',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cambyses_I',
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
        ref: 'DAR 51.2',
        names: 'Darius Hystaspes',
        text: 'particularly provoked by this act, in the fifth year of Darius Hystaspes, B. C. 517, they rose in rebellion, which brought upon themselves again',
        dated: {
          words: 'B. C. 517',
          year: {
            year: 517,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 53.2',
        names: 'Darius Hystaspes',
        text: 'Ezra 4:7, seven months, in the year B. C. 522; Darius Hystaspes, from B. C. 521 to 486; Xerxes, from B. C. 485 to',
        dated: {
          words: 'B. C. 521',
          year: {
            year: 521,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 107.1',
        names: 'Darius Hystaspes',
        text: 'By the victories of Cambyses and Darius Hystaspes, it was afterward enlarged to a hundred and twenty-seven provinces.',
      },
      {
        ref: 'DAR 197.2',
        names: 'decree of Darius',
        text: 'house of God, B. C. 536 (Ezra 1:1-4); (2) The decree of Darius for the prosecution of that work, which had been hindered, B.',
      },
      {
        ref: 'DAR 222.3',
        names: 'Darius Hystaspes',
        text: 'These were, (1) Cambyses, son of Cyrus; (2) Smerdis, an impostor; (3) Darius Hystaspes.',
      },
      {
        ref: 'SDP 125.3',
        names: 'decree by Darius',
        text: 'further progress was impossible until the issuing of a second decree by Darius, king of Persia, in 520 B. C. Work on the house',
        dated: {
          words: '520 B. C.',
          year: {
            year: 520,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 166.2',
        names: 'Darius Hystaspes',
        text: 'This is the man in history known as Darius Hystaspes, and is Darius the Persian spoken of in Ezra 4:24.',
      },
      {
        ref: 'SDP 166.3',
        names: 'Darius',
        text: 'So it ceased unto the second year of the reign of Darius king of Persia.',
      },
      {
        ref: 'SDP 167.1',
        names: 'Darius',
        text: 'Darius issued a decree which covered all that was contained in the decree of Cyrus, and more also.',
      },
      {
        ref: 'SDP 167.2',
        names: 'decree of Darius',
        text: 'When the decree of Darius was received, the accusers went with great speed to the Jewish leaders.',
      },
      {
        ref: 'SDP 170.1',
        names: 'Darius',
        text: 'Zechariah saw these things in the days of Darius, king of Persia; and had the Jews come out of Babylon, and followed where God',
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
      {
        title: 'Second_Temple',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Second_Temple',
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
        ref: 'DAR 53.2',
        names: 'Smerdis',
        text: 'in order till the year B. C. 336, as follows: Smerdis the Magian, called Artaxerxes in Ezra 4:7, seven months, in the year B.',
      },
      {
        ref: 'DAR 222.3',
        names: 'Smerdis',
        text: 'These were, (1) Cambyses, son of Cyrus; (2) Smerdis, an impostor; (3) Darius Hystaspes.',
      },
      {
        ref: 'SDP 165.1',
        names: 'Smerdis',
        text: 'Cambyses was slain while in Egypt; and before the report was circulated throughout the Medo-Persian empire, an impostor took the throne which belonged to Smerdis, the son of Cambyses.',
      },
      {
        ref: 'SDP 165.2',
        names: 'Smerdis',
        text: 'As soon as the Jews at Jerusalem heard the reading of the letter from the false Smerdis, all work ceased.',
      },
      {
        ref: 'SDP 166.2',
        names: 'Smerdis',
        text: 'Forcing their way into the presence of Smerdis, they recognized the impostor, and slew him, and Darius, the chief of the band, was made king.',
      },
      {
        ref: 'SDP 170.3',
        names: 'Smerdis',
        text: 'The three kings who followed Cyrus were Cambyses, Pseudo-Smerdis, and Darius.',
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
        ref: 'DAR 51.2',
        names: 'Zopyrus',
        text: 'Zopyrus, one of the chief commanders of Darius, having cut off his own nose and ears, and mangled his body all over with stripes',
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
      {
        title: 'Behistun_Inscription',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Behistun_Inscription',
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
        ref: 'DAR 55.2',
        names: 'Persepolis',
        text: 'torch in hand, and fired the city and palace of Persepolis, one of the then finest palaces in the world.',
      },
      {
        ref: 'DAR 149.2',
        names: 'Persepolis',
        text: 'and scattered, its cities plundered, and the royal city of Persepolis, the capital of the Persian empire, and even in its ruins one of',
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
        ref: 'SDP 208.3',
        names: 'Pontifex Maximus',
        text: 'The highest religious officer during the life of paganism was the Pontifex Maximus, the pope of paganism, and he was a civil officer.',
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
        ref: 'DAR 51.2',
        names: 'Xerxes',
        text: 'Xerxes, on his return from Greece, plundered the temple of Belus of its immense wealth, and then laid the lofty structure in ruins.',
      },
      {
        ref: 'DAR 53.2',
        names: 'Xerxes',
        text: 'C. 522; Darius Hystaspes, from B. C. 521 to 486; Xerxes, from B. C. 485 to 465; Artaxerxes Longimanus, from B. C. 464 to',
        dated: {
          words: 'B. C. 485',
          year: {
            year: 485,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 222.4',
        names: 'Xerxes',
        text: 'The fourth king from Cyrus was Xerxes, more famous for his riches than his generalship, and conspicuous in history for the magnificent 223 campaign',
        cites: 'Newton',
      },
      {
        ref: 'DAR 223.2',
        names: 'Xerxes',
        text: 'Xerxes was the last Persian king who invaded Grecia; and the prophecy therefore passes over the nine successors of Xerxes in the Persian empire, and next introduces Alexander the Great.',
      },
      {
        ref: 'SDP 105.2',
        names: 'Xerxes',
        text: '106 made prominent in the eleventh chapter of Daniel, where Xerxes, the fourth from Cyrus, stirs up all the Eastern nations to war with',
      },
      {
        ref: 'SDP 106.1',
        names: 'Xerxes',
        text: 'This was done when Xerxes crossed the Hellespont with a large army in 480 B. C. His army is said by Herodotus to have',
        cites: 'Herodotus',
      },
      {
        ref: 'SDP 170.3',
        names: 'Xerxes',
        text: 'This king was Xerxes, who came to the throne on the death of Darius, in the year 486 B. C. Our interest lies in',
      },
      {
        ref: 'SDP 173.1',
        names: 'Xerxes',
        text: 'At the end of that time Xerxes yielded to the suggestion of Haman, and issued a decree against that “certain people scattered abroad and',
      },
      {
        ref: 'SDP 174.2',
        names: 'Xerxes',
        text: 'On one hand she saw death at the hand of Xerxes; on the other, the approval of her God.',
      },
      {
        ref: 'SDP 175.2',
        names: 'Xerxes',
        text: 'Mordecai was promoted to the position of chief counselor of Xerxes; and a decree issued that on the day appointed for the slaughter of',
      },
      {
        ref: 'SDP 176.1',
        names: 'Xerxes',
        text: 'Xerxes was a cruel, arrogant man, and his character is shown not only in his dealing with the Hebrew race, but with other peoples as well.',
      },
      {
        ref: 'SDP 176.2',
        names: 'Xerxes',
        text: 'was not yet withdrawn from the Medo-Persian court, and although Xerxes is the last king mentioned in the vision which Daniel saw, yet God',
      },
      {
        ref: 'SDP 176.3',
        names: 'Xerxes',
        text: 'even after the experience of the days of Esther and Xerxes there was little interest manifested in the rebuilding of Zion, and the company',
      },
      {
        ref: 'SSP 225.1',
        names: 'Xerxes',
        text: 'in the book of Esther, where the law passed by Xerxes, the greatest of Persian monarchs, would have blotted the people of God from',
      },
      {
        ref: 'SSP 242.1',
        names: 'Xerxes',
        text: 'The decree of Xerxes, which demanded the slaying of all the Jews, on one day, throughout all the realm, in the days of Queen',
      },
      {
        ref: 'SOT1 238.3',
        names: 'Xerxes',
        text: 'the mouth of the Tiber, indeed surpassed the fleets of Xerxes and Alexander, if all the vessels, including the royal galley and the smallest',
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
        ref: 'DAR 222.4',
        names: 'campaign he organized against Grecia',
        text: 'his generalship, and conspicuous in history for the magnificent 223 campaign he organized against Grecia, and his utter failure in that enterprise.',
        cites: 'Newton',
      },
      {
        ref: 'DAR 223.2',
        names: 'invaded Grecia',
        text: 'Xerxes was the last Persian king who invaded Grecia; and the prophecy therefore passes over the nine successors of Xerxes in the Persian empire, and next introduces Alexander the Great.',
        shares: ['grecia'],
      },
      {
        ref: 'SDP 106.1',
        names: 'crossed the Hellespont',
        text: 'This was done when Xerxes crossed the Hellespont with a large army in 480 B. C. His army is said by Herodotus to have',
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
        ref: 'SDP 176.1',
        names: 'crossed the Hellespont',
        text: 'Not content with the extent of territory under his control, he mustered an immense army-over five million, historians state-and crossed the Hellespont to subdue Grecia.',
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
        ref: 'DAR 53.1',
        names: 'reign of Artaxerxes',
        text: '6:14), which was completed in the seventh year of the reign of Artaxerxes, B. C. 457, and marked, as will hereafter be shown, the',
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 53.2',
        names: 'Artaxerxes Longimanus',
        text: '521 to 486; Xerxes, from B. C. 485 to 465; Artaxerxes Longimanus, from B. C. 464 to 424; Darius Nothus, from B. C. 423',
        dated: {
          words: 'B. C. 464',
          year: {
            year: 464,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 197.2',
        names: 'the same king in his twentieth year',
        text: '457 (Ezra 7); and (4) The commission to Nehemiah from the same king in his twentieth year, B. C. 444.',
        dated: {
          words: 'B. C. 444',
          year: {
            year: 444,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 198.2',
        names: 'Artaxerxes Longimanus',
        text: 'a decree was granted to Ezra by the Persian emperor Artaxerxes Longimanus to go up to Jerusalem with as many of his people as',
      },
      {
        ref: 'DAR 199.1',
        names: 'twentieth year of the same king',
        text: 'Thirteen years after this, in the twentieth year of the same king, B. C. 444, Nehemiah sought and obtained permission to go up to Jerusalem.',
        dated: {
          words: 'B. C. 444',
          year: {
            year: 444,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 200.4',
        names: 'twentieth of Artaxerxes',
        text: 'And lastly, the seventy weeks, or 490 years, dating from the twentieth of Artaxerxes, extend to A. D. 47, with absolutely nothing to mark their termination.',
      },
      {
        ref: 'DAR 201.1',
        names: 'Artaxerxes Longimanus',
        text: 'had been commenced by Ezra in the seventh year of Artaxerxes Longimanus.”',
      },
      {
        ref: 'SDP 176.2',
        names: 'Artaxerxes Longimanus',
        text: 'to the Israelites; and it was during the reign of Artaxerxes Longimanus, the successor of Xerxes that the final decree for the return of',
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
        title: 'Ezra',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ezra',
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
        ref: 'DAR 53.1',
        names: 'B. C. 457',
        text: 'completed in the seventh year of the reign of Artaxerxes, B. C. 457, and marked, as will hereafter be shown, the commencement of the',
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 196.2',
        names: 'commandment to restore',
        text: 'They were to date from the going forth of the commandment to restore and build Jerusalem.',
      },
      {
        ref: 'DAR 197.2',
        names: 'decree of Artaxerxes',
        text: 'had been hindered, B. C. 519 (Ezra 6:1-12); (3) The decree of Artaxerxes to Ezra, B. C. 457 (Ezra 7); and (4) The commission',
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 198.2',
        names: '457 B. C.',
        text: 'which we are to decide here are briefly these: In 457 B. C., a decree was granted to Ezra by the Persian emperor Artaxerxes',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 201.1',
        names: '457 B. C.',
        text: 'In this case, 457 B. C. is our starting-point.',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 201.2',
        names: 'B. C. 457',
        text: 'Dating from B. C. 457, they end in A. D. 27.',
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 205.1',
        names: 'B. C. 457',
        text: 'Was the seventh of Artaxerxes B. C. 457?',
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 205.2',
        names: 'seventh year of Artaxerxes',
        text: 'This canon places the seventh year of Artaxerxes in the year B. C. 457; and the accuracy of this canon is demonstrated by the',
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 206.1',
        names: 'B. C. 457',
        text: 'the decree given to Ezra in the seventh of Artaxerxes, B. C. 457, there is the most perfect harmony throughout.',
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 206.2',
        names: 'B. C. 457',
        text: 'It is thus evident that the decree to Ezra in the seventh of Artaxerxes, B. C. 457, is the point from which to date the seventy weeks.',
        dated: {
          words: 'B. C. 457',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 207.1',
        names: '457 B. C.',
        text: 'and as all reliable expositors agree; that they commenced in 457 B. C. and ended in A. D. 1844, provided the number is right',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 207.3',
        names: '457 B. C.',
        text: 'be extended to the autumn of 1844 if they commence 457 B. C., as it requires only 1843 years, in addition to the 457',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 218.2',
        names: 'commandment to restore',
        text: 'the first of the series which finally constituted that notable commandment to restore and build Jerusalem, at the going forth of which the great',
      },
      {
        ref: 'DAR 243.2',
        names: 'B. C. 457',
        text: 'it being the exact point where the 483 years from B. C. 457, which were to extend to the Messiah the Prince, terminated; and',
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
        ref: 'SDP 100.1',
        names: '457 B. C.',
        text: 'hundred days or literal years which began in the year 457 B. C., with the decree to build and restore Jerusalem, and expired in',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 123.1',
        names: 'commandment to restore',
        text: 'should begin to reckon from the going forth of the commandment to restore and build Jerusalem.',
      },
      {
        ref: 'SDP 126.1',
        names: '457 B. C.',
        text: 'In the seventh year of the reign of that king, 457 B. C., was issued the third decree concerning the rebuilding of Jerusalem.',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 126.2',
        names: '457 B. C.',
        text: 'This was in the year 457 B. C., and is the time from which the period of seventy weeks should be reckoned, according to the words of Gabriel to Daniel.',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 127.1',
        names: 'decree of Artaxerxes',
        text: 'Between fifteen and twenty years after the decree of Artaxerxes was issued, Nehemiah, who was a cupbearer for the king in Babylon, was mourning',
      },
      {
        ref: 'SDP 128.1',
        names: 'commandment to restore',
        text: '“From the going forth of the commandment to restore and to build Jerusalem unto Messiah the prince shall be seven weeks and threescore and',
      },
      {
        ref: 'SDP 128.2',
        names: 'decree of Artaxerxes',
        text: 'From the decree of Artaxerxes, four hundred and fifty-seven years reach into the year 1 A. D., in the present dispensation.',
      },
      {
        ref: 'SDP 131.1',
        names: '457 B. C.',
        text: 'be no question as to the accuracy of the date 457 B. C. as the beginning of the seventy weeks, for it is established',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 176.3',
        names: '457 B. C.',
        text: 'This is the decree of the year 457 B. C., mentioned in chapter ten, page 126, and is the date from which to reckon',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 235.1',
        names: '457 B. C.',
        text: 'As the year 457 B. C. was an important date in Jewish history, so 538 A. D. is a milepost in the history of the Christian church.',
        dated: {
          words: '457 B. C.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SSP 82.2',
        names: '457 b. c.',
        text: 'reckoned, went into effect in the autumn of the year 457 b. c.; hence, this reckoning would cause those days to expire in the',
        dated: {
          words: '457 b. c.',
          year: {
            year: 457,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SSP 188.1',
        names: 'decree of Artaxerxes',
        text: 'first be understood; but soon it was seen that the decree of Artaxerxes, in 457 b. c., from which the two thousand three hundred',
        dated: {
          words: '457 b. c.',
          year: {
            year: 457,
            era: 'BC',
          },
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
        ref: 'DAR 405.3',
        names: 'Platonic',
        text: '“Those vain fictions, which an attachment to the Platonic philosophy and to popular opinions had engaged the greatest part of the Christian doctors to',
        cites: 'Mosheim',
      },
      {
        ref: 'SDP 183.2',
        names: 'Plato',
        text: 'Plato, the greatest of Greek philosophers, lived four hundred years before Christ, and his teachings have led the thoughts of writers in every age since then.',
      },
      {
        ref: 'SDP 183.3',
        names: 'Plato',
        text: 'Plato’s writings have replaced the Bible with many, and a large number of modern writers, both of prose and poetry, recognize him as their intellectual leader.',
      },
      {
        ref: 'SDP 184.3',
        names: 'Aristotle',
        text: 'He was educated by Aristotle, the illustrious pupil of Plato, in the wisdom of the Greeks.',
      },
      {
        ref: 'SDP 187.2',
        names: 'philosophy of the Greeks',
        text: 'The spirit which wishes to exalt self is imitating the philosophy of the Greeks, and its result is death; for Greek philosophy is but',
      },
      {
        ref: 'SDP 189.2',
        names: 'Greek philosophy',
        text: 'Egyptian idolatry and Greek philosophy sat enthroned beside each other.',
      },
      {
        ref: 'SDP 190.2',
        names: 'Greek philosophy',
        text: 'The rabbis of Jerusalem mingled the principles of Greek philosophy so thoroughly with the statutes of Jehovah, which they were commanded to teach the',
      },
      {
        ref: 'SDP 192.1',
        names: 'Greek philosophy',
        text: 'The world might become intoxicated with Greek philosophy, but God left man without excuse by placing the word of life in the household tongue of the nations.',
      },
      {
        ref: 'SDP 199.1',
        names: 'Greek philosophy',
        text: 'man in all its varied forms, then it is that Greek philosophy and skepticism come forth in full force.',
      },
      {
        ref: 'SDP 229.2',
        names: 'philosophy of the Greeks',
        text: 'Origen and Clement, recognized Fathers of the church, adopted the philosophy of the Greeks, and applied to the study of the Bible the same',
      },
      {
        ref: 'SSP 40.1',
        names: 'Plato',
        text: 'Jesus Christ was offered in place of the philosophy of Plato, whom the Greeks deified.',
      },
      {
        ref: 'SSP 46.1',
        names: 'Greek philosophers',
        text: 'These converted Greek philosophers stood side by side with the simple Gospel teachers, and in trying to refute paganism by argument, Christianity was in danger of weakening.',
      },
      {
        ref: 'SSP 50.1',
        names: 'philosophy of the Greeks',
        text: 'were no longer true prophets, false teachings spread rapidly; the philosophy of the Greeks led to a false interpretation of the Scriptures, and the',
      },
      {
        ref: 'SSP 57.2',
        names: 'philosophy of the Greeks',
        text: 'The doctrine of the Nicolaitanes, as described under the church of Ephesus, was a mingling of the pure teachings of Christ with the philosophy of the Greeks.',
      },
      {
        ref: 'SSP 227.1',
        names: 'Greek philosophy',
        text: 'The teachers of Greek philosophy followed in the wake of the Alexandrian conquests.',
      },
      {
        ref: 'SSP 292.2',
        names: 'sects of philosophers',
        text: 'The church tolerated those who held false doctrines, and certain sects of philosophers who applied the reason of the Greeks to the study of God’s Word.',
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
        ref: 'DAR 53.2',
        names: 'Darius Nothus',
        text: 'to 465; Artaxerxes Longimanus, from B. C. 464 to 424; Darius Nothus, from B. C. 423 to 405; Artaxerxes Memnon, from B. C. 404',
        dated: {
          words: 'B. C. 423',
          year: {
            year: 423,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 201.1',
        names: 'Darius Nothus',
        text: 'On this point, Prideaux (Connexion, Vol. I, p. 322) says: “In the fifteenth year of Darius Nothus ended the first seven weeks of Daniel’s prophecy.',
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
        ref: 'DAR 53.2',
        names: 'Artaxerxes Memnon',
        text: 'to 424; Darius Nothus, from B. C. 423 to 405; Artaxerxes Memnon, from B. C. 404 to 359; Ochus, from B. C. 358 to',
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
        ref: 'DAR 233.2',
        names: 'AEtolia',
        text: 'To this end he despatched Scopas, a famous general of AEtolia, then in the service of the Egyptians, into his native country to raise reinforcements for the army.',
      },
      {
        ref: 'DAR 233.3',
        names: 'AEtolian',
        text: 'king of the south had chosen, namely, Scopas and his AEtolian forces.',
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
    id: 'philip-ii',
    name: 'Philip II of Macedon',
    kind: 'reign',
    when: {
      from: {
        year: 359,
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
        ref: 'SDP 107.2',
        names: 'Philip',
        text: 'He was but a young man of twenty when, by the death of his father, Philip of Macedon, he fell heir to a small dominion.',
      },
      {
        ref: 'SDP 184.2',
        names: 'Philip',
        text: 'He was not a Greek, but a Macedonian, the son of Philip of Macedon.',
      },
      {
        ref: 'SDP 200.1',
        names: 'Philip',
        text: 'hands of a child, Ptolemy Epiphanes, and when two men, Philip of Macedon and Antiochus of Syria, although jealous of each other, were willing',
      },
    ],
    context:
      'Philip II was king of Macedon from 359 BC until his death in 336 BC, and the father of Alexander the Great. He rebuilt the Macedonian army around the phalanx and siege engines, and brought a kingdom on the edge of the Greek world to rule over it in less than twenty-five years. After beating Athens and Thebes at Chaeronea in 338 BC he joined the Greek states in the Hellenic League and was chosen to lead it against Persia. That war passed to his son.',
    references: [
      {
        title: 'Philip II of Macedon',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Philip_II_of_Macedon',
        read: '2026-12-21',
        note: 'Backs the context of Philip II of Macedon, 359 BC–336 BC.',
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
        ref: 'DAR 53.2',
        names: 'Ochus',
        text: 'to 405; Artaxerxes Memnon, from B. C. 404 to 359; Ochus, from B. C. 358 to 338; Arses, from B. C. 337 to 336.',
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
      'Artaxerxes III, called Ochus before his reign, secured his throne by killing many of his relatives and restored the strength of the Persian empire. He reconquered Egypt about 340 BC and put down revolts in Phoenicia and Asia Minor. He was poisoned in 338 BC by his minister, the eunuch Bagoas, the year Philip of Macedon defeated the Greeks at Chaeronea.',
    references: [
      {
        title: 'Artaxerxes III',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Artaxerxes_III',
        read: '2026-12-21',
        note: 'Backs the context of Artaxerxes III Ochus, 358 BC–338 BC.',
      },
      {
        title: 'Battle_of_Chaeronea_(338_BC)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Chaeronea_(338_BC)',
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
        ref: 'DAR 53.2',
        names: 'Arses',
        text: '404 to 359; Ochus, from B. C. 358 to 338; Arses, from B. C. 337 to 336.',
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
        ref: 'DAR 51.2',
        names: 'Alexander',
        text: 'Alexander the Great endeavored to rebuild it; but after employing ten thousand men two months to clear away the rubbish, he died from excessive',
      },
      {
        ref: 'DAR 53.2',
        names: 'Alexander',
        text: 'says the last-named historian, ere he found his formidable enemy, Alexander, at the head of the Greek soldiers, preparing to dismount him from it.',
      },
      {
        ref: 'DAR 54.1',
        names: 'Alexander',
        text: 'number as compared with the Persians, were entirely victorious; and Alexander thenceforth became absolute lord of the Persian empire to the utmost extent that',
      },
      {
        ref: 'DAR 54.3',
        names: 'Alexander',
        text: 'Alexander pursued him on the wings of the wind.',
      },
      {
        ref: 'DAR 55.1',
        names: 'Alexander',
        text: 'When Alexander came up, he beheld only the lifeless form of the Persian king.',
      },
      {
        ref: 'DAR 55.2',
        names: 'Alexander',
        text: 'When Darius fell, Alexander saw the field cleared of his last formidable foe.',
      },
      {
        ref: 'DAR 58.2',
        names: 'Alexander',
        text: 'That the third kingdom was Grecia during the lifetime of Alexander only; (2) That the fourth kingdom was Alexander’s successors; (3) That the latest',
      },
      {
        ref: 'DAR 58.4',
        names: 'Alexander',
        text: 'to confine the third kingdom, Grecia, to the reign of Alexander.',
      },
      {
        ref: 'DAR 58.5',
        names: 'Alexander',
        text: 'Alexander’s successors did not constitute another kingdom, but a continuation of the same, the Grecian division of the image; for in this line of',
      },
      {
        ref: 'DAR 59.1',
        names: 'Alexander',
        text: '“Chronologically,” says Professor C., “the fourth empire must immediately succeed Alexander, and lie entirely between him and the birth of Christ.”',
      },
      {
        ref: 'DAR 59.3',
        names: 'Alexander',
        text: '“Politically,” he adds, “it should be the immediate successor of Alexander’s empire',
      },
      {
        ref: 'DAR 116.2',
        names: 'Alexander',
        text: 'The conquests of Grecia under 117 Alexander have no parallel in historic annals for suddenness and rapidity.',
      },
      {
        ref: 'DAR 117.1',
        names: 'Alexander',
        text: '2, gives the following brief synopsis of Alexander’s marches: —',
      },
      {
        ref: 'DAR 117.2',
        names: 'Alexander',
        text: '“From Macedonia to the Ganges, which river Alexander nearly approached, is computed at least eleven hundred leagues.',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 117.3',
        names: 'Alexander',
        text: 'The Grecian empire maintained its unity but little longer than the lifetime of Alexander.',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 117.4',
        names: 'Alexander',
        text: 'As Alexander left no available successor, why did not the huge empire break up info countless petty fragments?',
      },
      {
        ref: 'DAR 147.3',
        names: 'Alexander',
        text: 'AEgus, or the son of the goat; and some of Alexander’s successors are represented in their coins with goats’ horns.” — Dissertation on the',
      },
      {
        ref: 'DAR 148.4',
        names: 'Alexander',
        text: 'This king was Alexander the Great.',
      },
      {
        ref: 'DAR 149.1',
        names: 'Alexander',
        text: 'Ptolemy begins the reign of Alexander B. C. 332; but it was not till the battle of Arbela, the year following, that he became',
        dated: {
          words: 'B. C. 332',
          year: {
            year: 332,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 149.2',
        names: 'Alexander',
        text: 'The language of verse 7 sets forth the completeness of the subjection of Medo-Persia to Alexander.',
      },
      {
        ref: 'DAR 150.1',
        names: 'Alexander',
        text: 'Alexander fell in the prime of life.',
      },
      {
        ref: 'DAR 151.4',
        names: 'Alexander',
        text: 'that Seleucus made himself king over the Syrian portion of Alexander’s empire, thus constituting the Syrian horn of the goat, until that country was',
      },
      {
        ref: 'DAR 180.3',
        names: 'Alexander',
        text: 'Grecia attained its greatest glory as a unit under the leadership of Alexander the Great, a general as famous as the world has ever seen.',
      },
      {
        ref: 'DAR 223.2',
        names: 'Alexander',
        text: 'The facts stated in these verses plainly point to Alexander, and the division of his empire.',
      },
      {
        ref: 'DAR 224.2',
        names: 'Alexander',
        text: 'When Alexander’s empire was divided, the different portions lay toward the four winds of heaven, west, north, east, and south; these divisions of course',
      },
      {
        ref: 'DAR 224.3',
        names: 'Alexander',
        text: 'the prophecy, and because, in fact, almost the whole of Alexander’s empire finally resolved itself into these two divisions.',
      },
      {
        ref: 'DAR 225.2',
        names: 'Alexander',
        text: 'But another of Alexander’s princes is introduced in the expression, “one of his princes.”',
      },
      {
        ref: 'DAR 229.3',
        names: 'Alexander',
        text: 'In Alexandria, where Jews had resided since the days of Alexander, and enjoyed the privileges of the most favored citizens, forty thousand, according to',
      },
      {
        ref: 'DAR 235.3',
        names: 'Alexander',
        text: 'was now all that remained of the “whole kingdom” of Alexander, not brought into subjection to the Roman power, which power now set its',
      },
      {
        ref: 'DAR 237.2',
        names: 'Alexander',
        text: 'Rome had now entered into and absorbed the whole of the original kingdom of Alexander.',
      },
      {
        ref: 'DAR 277.1',
        names: 'Alexander',
        text: 'now occupying the territory which constituted the northern division of Alexander’s empire, is not the king of the north of this prophecy, then we',
      },
      {
        ref: 'SDP 75.4',
        names: 'Alexander',
        text: 'and showed to him, as the high priest did to Alexander on a certain occasion, the prophecy that pertained to himself, and also revealed',
      },
      {
        ref: 'SDP 92.1',
        names: 'Alexander',
        text: 'This not being sufficient to represent the rapidity of the conquest of Alexander, the first king, the leopard had on its back four wings of a fowl.',
      },
      {
        ref: 'SDP 107.1',
        names: 'Alexander',
        text: 'No historian has ever given a more graphic account of the contest between the Greeks under Alexander the Great and the Persians under Darius.',
      },
      {
        ref: 'SDP 107.2',
        names: 'Alexander',
        text: 'None could deliver the sinking cause of the Medo-Persian empire from the hands of the victorious Alexander.',
      },
      {
        ref: 'SDP 108.4',
        names: 'Alexander',
        text: 'Alexander left no heir capable of ruling the kingdom, and in less than twenty years of strife, his four leading generals succeeded in dividing the empire among themselves.',
      },
      {
        ref: 'SDP 109.1',
        names: 'Alexander',
        text: 'These four had not the power of Alexander.',
      },
      {
        ref: 'SDP 184.2',
        names: 'Alexander',
        text: 'It is in this language that Alexander is introduced in the divine records.',
      },
      {
        ref: 'SDP 184.3',
        names: 'Alexander',
        text: 'This was the year 336 B. C. Alexander united the independent states of Greece, and placed himself at the head of their amphictyonic council.',
        dated: {
          words: '336 B. C.',
          year: {
            year: 336,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 185.1',
        names: 'Alexander',
        text: 'This symbol covered the time not only when Alexander was king, but during its divided state, as well.',
      },
      {
        ref: 'SDP 185.2',
        names: 'Alexander',
        text: 'This marks the rapidity of the conquests carried on by Alexander.',
      },
      {
        ref: 'SDP 186.1',
        names: 'Alexander',
        text: 'In following the rapid conquests of Alexander,-symbolized by the goat which touched not the ground,-no mention has yet been made of the Jews.',
      },
      {
        ref: 'SDP 186.2',
        names: 'Alexander',
        text: 'When Alexander met this company, much to the surprise of his army and generals, he bowed to the ground to worship the God whose',
      },
      {
        ref: 'SDP 187.1',
        names: 'Alexander',
        text: 'Alexander acknowledged God, but left Jerusalem and pushed forward in battle.',
      },
      {
        ref: 'SDP 188.1',
        names: 'Alexander',
        text: 'Alexander left no heirs to the throne who could hold the reins of government.',
      },
      {
        ref: 'SDP 188.2',
        names: 'Alexander',
        text: 'shall the king of the south, even one of his [Alexander’s] princes be strong; yet shall another exceed him in strength and have dominion',
      },
      {
        ref: 'SDP 189.2',
        names: 'Alexander',
        text: 'Greek intellect in an abstract way, we may say that Alexander was the tool in its hand for building up a kingdom where it',
      },
      {
        ref: 'SDP 193.1',
        names: 'Alexander',
        text: 'The kingdom of Alexander resolved itself into two divisions, a northern and a southern.',
      },
      {
        ref: 'SDP 197.1',
        names: 'Alexander',
        text: 'Alexander’s act of reverence when he met the company of priests at Jerusalem should have been an object lesson to all Judea of what',
      },
      {
        ref: 'SDP 198.1',
        names: 'Alexander',
        text: 'As the Jews during the days of Alexander and his successors were without excuse, so the Israel of to-day has set before it the',
      },
      {
        ref: 'SDP 200.1',
        names: 'Alexander',
        text: 'From a political point of view a general weakness prevailed in the once mighty empire of Alexander.',
      },
      {
        ref: 'SDP 201.1',
        names: 'Alexander',
        text: 'In his next vision the fourth kingdom was again shown under the symbol of a little horn, which sprang from one of the divisions of Alexander’s kingdom.',
      },
      {
        ref: 'SDP 210.2',
        names: 'Alexander',
        text: 'Pompey, however, acted very differently from Alexander.',
      },
      {
        ref: 'SDP 212.1',
        names: 'Alexander',
        text: 'to accomplish for the fourth kingdom what Nebuchadnezzar, Cyrus, and Alexander had done for the former three, but we have no record that he',
      },
      {
        ref: 'SDP 235.2',
        names: 'Alexander',
        text: 'The work of Constantine and Justinian in gaining power for this new organization was parallel to the conquests of Cyrus, Alexander, and Cæsar in their conquests for their respective nations.',
        cites: 'Justin',
      },
      {
        ref: 'SDP 250.2',
        names: 'Alexander',
        text: 'Persia; he spread out before his vision the conquests of Alexander, and the division of his empire; he saw the workings of Greek literature',
      },
      {
        ref: 'SOT1 238.3',
        names: 'Alexander',
        text: 'of the Tiber, indeed surpassed the fleets of Xerxes and Alexander, if all the vessels, including the royal galley and the smallest boat, did',
        cites: 'Gibbon',
      },
      {
        ref: 'SOT1 315.2',
        names: 'Alexander',
        text: 'Less potent than Alexander, they were pressed like the Macedonian, both in Europe and Asia, by the shepherds of Scythia; and, had the Tartars',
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
        ref: 'DAR 53.2',
        names: 'Darius Codomannus',
        text: 'The year 335 is set down as the first of Darius Codomannus, the last of the line of the old Persian kings.',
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
        ref: 'DAR 45.2',
        names: 'Grecia',
        text: 'Thus Babylon never conquered Grecia or Rome; but Rome was founded before Babylon had risen to the zenith of its power.',
      },
      {
        ref: 'DAR 51.2',
        names: 'Greece',
        text: 'Xerxes, on his return from Greece, plundered the temple of Belus of its immense wealth, and then laid the lofty structure in ruins.',
      },
      {
        ref: 'DAR 53.2',
        names: 'Greek',
        text: 'found his formidable enemy, Alexander, at the head of the Greek soldiers, preparing to dismount him from it.',
      },
      {
        ref: 'DAR 54.1',
        names: 'Grecians',
        text: 'the field of Arbela, B. C. 331, in which the Grecians, though only one to twenty in number as compared with the Persians, were',
        dated: {
          words: 'B. C. 331',
          year: {
            year: 331,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 54.2',
        names: 'Grecia',
        text: 'In the ever-changing political kaleidoscope, Grecia now comes into the field of vision, to be, for a time, the all-absorbing object of attention, as',
        cites: 'Prideaux',
      },
      {
        ref: 'DAR 54.3',
        names: 'Grecians',
        text: 'deemed it prudent to hazard another engagement with the victorious Grecians.',
      },
      {
        ref: 'DAR 55.2',
        names: 'Grecian',
        text: 'entered upon a pompous campaign into India, because, according to Grecian fable, Bacchus and Hercules, two sons of Jupiter, whose son he also claimed',
      },
      {
        ref: 'DAR 56.1',
        names: 'Grecian',
        text: 'The progress of the Grecian empire we need not stop to trace here, since its distinguishing features will claim more particular notice under other prophecies.',
      },
      {
        ref: 'DAR 56.3',
        names: 'Grecia',
        text: 'That Babylon, Medo-Persia, and Grecia are represented respectively by the head of gold, the breast and arms of silver, and the sides of brass, is acknowledged by all.',
      },
      {
        ref: 'DAR 57.1',
        names: 'Greece',
        text: 'Netherlands, Switzerland, and the south of Germany, Hungary, Turkey, and Greece, not to speak of its possessions in Asia and Africa.',
      },
      {
        ref: 'DAR 58.2',
        names: 'Grecia',
        text: 'They are, (1) That the third kingdom was Grecia during the lifetime of Alexander only; (2) That the fourth kingdom was Alexander’s successors; (3)',
      },
      {
        ref: 'DAR 58.4',
        names: 'Grecia',
        text: 'the reign of Cyrus, as to confine the third kingdom, Grecia, to the reign of Alexander.',
      },
      {
        ref: 'DAR 58.5',
        names: 'Grecian',
        text: 'constitute another kingdom, but a continuation of the same, the Grecian division of the image; for in this line of prophecy the succession of',
      },
      {
        ref: 'DAR 59.1',
        names: 'Grecian',
        text: 'and giving no room for the divided state of the Grecian empire as symbolized by the four heads of the leopard of chapter 7',
      },
      {
        ref: 'DAR 59.2',
        names: 'Grecia',
        text: 'And how did Grecia ever occupy the territory of the first and second kingdoms? — Only by conquest.',
      },
      {
        ref: 'DAR 59.3',
        names: 'Grecian',
        text: 'The Persian was not the same as the Babylonian, nor the Grecian the same as either of the two that preceded it.',
      },
      {
        ref: 'DAR 61.2',
        names: 'Greece',
        text: 'When Persia conquered Babylon, and Greece Persia, neither of the conquered empires is said to have been broken in pieces, though crushed beneath the overwhelming power of a hostile nation.',
      },
      {
        ref: 'DAR 64.2',
        names: 'Grecian',
        text: 'The division of the Grecian kingdom, denoted by the four horns of the goat and the four heads of the leopard, dates back to',
      },
      {
        ref: 'DAR 65.1',
        names: 'Grecia',
        text: 'in the territory formerly occupied by Babylon, or Persia, or Grecia, but in the territory proper of the Roman kingdom, which was what was',
      },
      {
        ref: 'DAR 72.2',
        names: 'Macedonia',
        text: 'Chaldea and Assyria are still the first divisions of the image; Media and Persia, the second; Macedonia, Greece, Thrace, Asia Minor, and Egypt, the third.',
      },
      {
        ref: 'DAR 116.2',
        names: 'Grecia',
        text: 'The third kingdom, Grecia, is represented by this symbol.',
      },
      {
        ref: 'DAR 117.2',
        names: 'Macedonia',
        text: '“From Macedonia to the Ganges, which river Alexander nearly approached, is computed at least eleven hundred leagues.',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 117.3',
        names: 'Grecian',
        text: 'The Grecian empire maintained its unity but little longer than the lifetime of Alexander.',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 121.5',
        names: 'Grecia',
        text: 'So of the Persian kingdom in respect to Grecia, and of Grecia in respect to Rome.',
      },
      {
        ref: 'DAR 124.2',
        names: 'Grecia',
        text: 'So the leopard is a beast of nature; but fitly to represent Grecia there is a departure from nature in respect to wings, and the number of heads.',
      },
      {
        ref: 'DAR 128.3',
        names: 'Greeks',
        text: 'supposes the three kingdoms plucked up to have been the Greeks, the Lombards, and the Franks; and Sir Isaac Newton supposes they were the',
        cites: 'Newton',
      },
      {
        ref: 'DAR 135.3',
        names: 'Greeks',
        text: 'Listen again to Mosheim: “It is true that the Greeks who had received the decrees of the Council of Nicaea [that is, the Catholics]',
        cites: 'Mosheim',
      },
      {
        ref: 'DAR 147.3',
        names: 'Grecia',
        text: 'Verse 21: “And the rough goat is the king [or kingdom] of Grecia.”',
      },
      {
        ref: 'DAR 148.1',
        names: 'Grecia',
        text: 'Grecia lay west of Persia.',
      },
      {
        ref: 'DAR 148.4',
        names: 'Macedonian',
        text: 'This is explained in verse 21 to be the first king of the Macedonian empire.',
      },
      {
        ref: 'DAR 149.4',
        names: 'Grecia',
        text: 'The ram, Medo-Persia, became great; the goat, Grecia, became very great.',
      },
      {
        ref: 'DAR 150.1',
        names: 'Macedonian',
        text: 'Alexander AEgus and Hercules, the name and show of the Macedonian empire were for a time sustained; but all these persons were soon murdered',
      },
      {
        ref: 'DAR 151.1',
        names: 'Grecia',
        text: 'In the explanation which the angel gave to Daniel of these symbols, this one is not described in language so definite as that concerning Medo-Persia and Grecia.',
      },
      {
        ref: 'DAR 152.4',
        names: 'Grecia',
        text: 'Grecia, being more extensive still, is called very great.',
      },
      {
        ref: 'DAR 153.3',
        names: 'Grecia',
        text: 'And in both those prophetic delineations we have found that the power which succeeded Grecia as the fourth great power, was Rome.',
      },
      {
        ref: 'DAR 153.4',
        names: 'Macedonian',
        text: 'Rome is therefore introduced into prophecy just as, from the conquered Macedonian horn of the goat, it is going forth to new conquests in other directions.',
      },
      {
        ref: 'DAR 158.1',
        names: 'Grecia',
        text: 'Medo-Persia was pagan; Grecia was pagan; Rome in its first phase was pagan; these all were embraced in the “daily.”',
      },
      {
        ref: 'DAR 180.1',
        names: 'Grecians',
        text: 'It was overturned again by the Medes and Persians, again by the Grecians, again by the Romans, corresponding to the three times the word is repeated by the prophet.',
      },
      {
        ref: 'DAR 180.3',
        names: 'Grecia',
        text: 'Grecia attained its greatest glory as a unit under the leadership of Alexander the Great, a general as famous as the world has ever seen.',
      },
      {
        ref: 'DAR 181.3',
        names: 'Greeks',
        text: 'This could not be said of the Babylonians, Persians, or Greeks, in reference to the Jews; for the Chaldean and Greek languages were used',
      },
      {
        ref: 'DAR 189.1',
        names: 'Greece',
        text: 'But Daniel had no difficulty in understanding what the angel told him about the ram, he-goat, and little horn, the kingdoms of Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'DAR 194.3',
        names: 'Greeks',
        text: 'the fourth kingdom of Daniel was ‘the kingdom of the Greeks.’',
        cites: 'Josephus',
      },
      {
        ref: 'DAR 212.3',
        names: 'Greek',
        text: 'as Hengstenberg (Christology, II, 321, 322) has shown, that the Greek translators thus understood it, but it is a sufficient objection to this that',
        dated: {
          words: '322',
          year: {
            year: 322,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 215.1',
        names: 'Greek',
        text: 'the River Hiddekel the Syriac understands the Euphrates; the Vulgate, Greek, and Arabic, the Tigris; hence Wintle concludes that the prophet had this vision',
      },
      {
        ref: 'DAR 220.4',
        names: 'Grecia',
        text: '“But when I am gone forth,” continues Gabriel, “lo, the prince of Grecia shall come.”',
      },
      {
        ref: 'DAR 222.4',
        names: 'Grecia',
        text: 'He was to stir up all against the realm of Grecia.',
        cites: 'Newton',
      },
      {
        ref: 'DAR 223.2',
        names: 'Grecia',
        text: 'Xerxes was the last Persian king who invaded Grecia; and the prophecy therefore passes over the nine successors of Xerxes in the Persian empire, and next introduces Alexander the Great.',
        shares: ['xerxes-invades-greece'],
      },
      {
        ref: 'DAR 224.2',
        names: 'Greece',
        text: 'with respect to Palestine were situated as follows: Cassander had Greece and the adjacent countries, which lay to the west; Lysimachus had Thrace, which',
      },
      {
        ref: 'DAR 225.1',
        names: 'Greece',
        text: 'Cassander was very soon conquered by Lysimachus, and his kingdom, Greece and Macedon, annexed to Thrace.',
      },
      {
        ref: 'DAR 225.2',
        names: 'Macedon',
        text: 'must refer to Seleucus, who, as already stated, having annexed Macedon and Thrace to Syria, thus became possessor of three parts out of four',
      },
      {
        ref: 'DAR 231.2',
        names: 'Macedonia',
        text: 'Rome spoke; and Syria and Macedonia soon found a change coming over the aspect of their dream.',
      },
      {
        ref: 'DAR 231.3',
        names: 'Macedonia',
        text: '“Antiochus, king of Syria, and Philip, king of Macedonia, during the reign of Ptolemy Philopater, had discovered the strongest zeal for the interests of',
        cites: 'Rollin',
      },
      {
        ref: 'DAR 235.3',
        names: 'Macedon',
        text: 'Rome had previously conquered Macedon and Thrace.',
        shares: ['pydna-168'],
      },
      {
        ref: 'DAR 248.2',
        names: 'Macedonia',
        text: 'back to Egypt, and hasten at once into Thrace or Macedonia, and trust the issue to his land forces, who were composed of veteran',
      },
      {
        ref: 'DAR 286.2',
        names: 'Greece',
        text: '“In the course of a few years, Russia will have Constantinople, part of Turkey, and all of Greece.',
      },
      {
        ref: 'DAR 289.3',
        names: 'Greece',
        text: 'That map embraced also what is now the kingdom of Greece.',
      },
      {
        ref: 'DAR 532.2',
        names: 'Greece',
        text: 'The four parts of the great image of Daniel 2 represent four kingdoms, — Babylon, or Chaldea, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'DAR 533.2',
        names: 'Greece',
        text: 'Greece covered Eastern Europe, including Russia.',
      },
      {
        ref: 'SDP 35.2',
        names: 'Grecia',
        text: 'Medo-Persia took the place of Babylon; Grecia followed the Medo-Persian kingdom, while Rome, the fourth kingdom, was to be broken into ten parts, which',
      },
      {
        ref: 'SDP 54.2',
        names: 'Greece',
        text: 'The mysteries of Greece in a later day were but a repetition of the Babylonian mysteries.',
      },
      {
        ref: 'SDP 55.2',
        names: 'Greece',
        text: 'We are in the habit of tracing the educational system of the world to Greece or Egypt; its principles are older than Greece.',
      },
      {
        ref: 'SDP 92.1',
        names: 'Grecian',
        text: 'The Grecian kingdom, which followed the Medo-Persian, is compared to the sprightliness of a leopard in its natural state.',
      },
      {
        ref: 'SDP 93.1',
        names: 'Greece',
        text: 'Greece did likewise, and with each succeeding empire, those foundation principles which were so clearly portrayed in Babylon, which were placed there by the',
      },
      {
        ref: 'SDP 93.2',
        names: 'Greece',
        text: 'The fourth beast, Rome, which succeeded Greece in 161 B. C., had ten horns, which, said the angel, “are ten kings that shall arise.”',
        shares: ['roman-jewish-league'],
        dated: {
          words: '161 B. C.',
          year: {
            year: 161,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 94.1',
        names: 'Greece',
        text: 'received the gospel from this same people, and representatives from Greece came to Jerusalem, into the very temple, in touch with the priests, in',
      },
      {
        ref: 'SDP 105.2',
        names: 'Greece',
        text: 'Cyrus, stirs up all the Eastern nations to war with Greece: “He did according to his will, and became great.”',
      },
      {
        ref: 'SDP 106.1',
        names: 'Grecia',
        text: 'goat is the king [or kingdom] of  Grecia, and the great horn',
      },
      {
        ref: 'SDP 106.2',
        names: 'Greece',
        text: 'Later, the he goat, Greece, came toward the ram, Medo-Persia, “and rushed upon him in the heat of his strength.',
      },
      {
        ref: 'SDP 107.1',
        names: 'Greeks',
        text: 'No historian has ever given a more graphic account of the contest between the Greeks under Alexander the Great and the Persians under Darius.',
      },
      {
        ref: 'SDP 107.2',
        names: 'Greece',
        text: 'This was in the year 334 B. C. Already the victory of Greece was recorded in the books of heaven.',
        dated: {
          words: '334 B. C.',
          year: {
            year: 334,
            era: 'BC',
          },
        },
      },
      {
        ref: 'SDP 109.1',
        names: 'Greece',
        text: 'Ptolemy had Egypt to the south; Seleucus took Syria and the eastern division; Lysimachus had Asia Minor and territory to the north; while Cassander had Greece or the western division.',
      },
      {
        ref: 'SDP 116.2',
        names: 'Greeks',
        text: '117 between the ram and the goat; between the Medo-Persian empire and the Greeks.',
      },
      {
        ref: 'SDP 128.1',
        names: 'Greek',
        text: 'Messiah, in the Hebrew, and Christ, in the Greek, are the same as “anointed” in English.',
      },
      {
        ref: 'SDP 156.3',
        names: 'Greeks',
        text: 'The Jews at the time that the Greeks came to Christ had a similar experience to that of the companions of Daniel.',
      },
      {
        ref: 'SDP 161.1',
        names: 'Greece',
        text: 'Likewise Assyria, Babylon, Greece, and Rome; whatever the nation and whatever its place in time, its history is noted by the divine historian only',
      },
      {
        ref: 'SDP 162.1',
        names: 'Grecia',
        text: 'and when I am gone forth, lo, the prince of Grecia shall come.”',
      },
      {
        ref: 'SDP 170.3',
        names: 'Greeks',
        text: 'The fourth king of Persia after Cyrus the Great was noted for his wealth, and the great army he raised against the Greeks.',
      },
      {
        ref: 'SDP 176.1',
        names: 'Grecia',
        text: 'Not content with the extent of territory under his control, he mustered an immense army-over five million, historians state-and crossed the Hellespont to subdue Grecia.',
      },
      {
        ref: 'SDP 177.2',
        names: 'Grecia',
        text: 'Daniel’s mind turned to the rising power of the kingdom of Grecia, and Gabriel next spoke of the mighty one who should rule with great dominion.',
      },
      {
        ref: 'SDP 179.1',
        names: 'Greece',
        text: 'That portion of the chapter included in verses three to thirteen records the history of the third kingdom, Greece.',
      },
      {
        ref: 'SDP 179.3',
        names: 'Greece',
        text: '180 of the four kingdoms, Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SDP 180.2',
        names: 'Greek',
        text: 'the dealings of Babylon with that same people, so the Greek nation was called of God to do a work-a specific work.',
      },
      {
        ref: 'SDP 181.1',
        names: 'Greece',
        text: 'Greece spans the gulf between the Old and the New Testament.',
      },
      {
        ref: 'SDP 181.2',
        names: 'Greece',
        text: 'the sons of Noah, were carried into the isles of Greece, for throughout the entire system is traceable a close resemblance to the ceremonial',
      },
      {
        ref: 'SDP 182.2',
        names: 'Greeks',
        text: 'The Greeks offered sacrifices, but of what value were they when they accepted not the sacrifice of the slain Lamb of God?',
      },
      {
        ref: 'SDP 183.1',
        names: 'Greeks',
        text: 'The sacred feasts of Jehovah’s people were replaced by the national games of the Greeks.',
      },
      {
        ref: 'SDP 183.2',
        names: 'Greece',
        text: 'The history of Greece is the history of physical and intellectual culture.',
      },
      {
        ref: 'SDP 184.1',
        names: 'Greek',
        text: 'Here, in Greek religion and Greek learning, was the most subtile form of that mixture of truth and error which Satan offered at the',
      },
      {
        ref: 'SDP 184.2',
        names: 'Grecia',
        text: 'The angel had said, “When I am gone forth [from Persia], lo, the prince of Grecia shall come.”',
      },
      {
        ref: 'SDP 184.3',
        names: 'Greeks',
        text: 'He was educated by Aristotle, the illustrious pupil of Plato, in the wisdom of the Greeks.',
      },
      {
        ref: 'SDP 185.1',
        names: 'Greece',
        text: 'No more could Greece give truth without a portion of the false; no more can truth and error be separated in that system of',
      },
      {
        ref: 'SDP 186.1',
        names: 'Greek',
        text: 'Josephus states that great consternation filled the city when it was known that the Greek warrior was coming.',
        cites: 'Josephus',
      },
      {
        ref: 'SDP 187.1',
        names: 'Greek',
        text: 'The result of Greek education and learning is fully exemplified in this one act.',
      },
      {
        ref: 'SDP 188.1',
        names: 'Greece',
        text: 'had Thrace and Asia Minor, and Cassander was located in Greece.',
      },
      {
        ref: 'SDP 189.1',
        names: 'Greece',
        text: 'Gabriel gave Daniel the framework of the history of Greece.',
      },
      {
        ref: 'SDP 189.2',
        names: 'Greece',
        text: 'It might seem to the casual observer that Greece was not in reality a ruling power in the sense that Babylon and Medo-Persia were universal monarchies.',
      },
      {
        ref: 'SDP 190.1',
        names: 'Greeks',
        text: 'They may have escaped the bondage of those earlier times, but they were captured by the learning of the Greeks.',
      },
      {
        ref: 'SDP 190.2',
        names: 'Greece',
        text: 'It has been stated that the history of Greece fills the time between the prophecy of Malachi and John the Baptist.',
      },
      {
        ref: 'SDP 191.1',
        names: 'Greek',
        text: 'The Greek games were performed in Jerusalem itself, and Jewish youth, dressed only in the scarf and broad hat in imitation of the god Hermes, wrestled like the Athenian athletes.',
      },
      {
        ref: 'SDP 191.2',
        names: 'Greek',
        text: 'Greek teaching exalted nature; but the Son of God could not hear the voice of the Father in',
      },
      {
        ref: 'SDP 192.1',
        names: 'Greek',
        text: 'Ptolemy Philadelphus founded the Alexandrian Library, and it was he who encouraged the translation of the Old Testament into Greek.',
      },
      {
        ref: 'SDP 192.2',
        names: 'Greece',
        text: 'The first verses in the history of Greece (Daniel 11:3-5) bring the student face to face with that country as an intellectual power, and',
      },
      {
        ref: 'SDP 193.1',
        names: 'Greek',
        text: 'Both were Hellenized, but the northern represented more truly Greek principles, while the southern division was strongly tinctured with the old Egyptian ideas both of government and religion.',
      },
      {
        ref: 'SDP 196.1',
        names: 'Greek',
        text: 'It was so in the days of Solomon; it might have been repeated in the days of Greek history.',
      },
      {
        ref: 'SDP 197.1',
        names: 'Greek',
        text: 'But so blinded by Greek teaching were those Jewish leaders, even at that time, that they failed to see this.',
      },
      {
        ref: 'SDP 197.3',
        names: 'Greek',
        text: 'The life of the Greek kingdom is spent.',
      },
      {
        ref: 'SDP 198.1',
        names: 'Greece',
        text: 'wisdom of the Eternal in contrast with the wisdom of Greece.',
      },
      {
        ref: 'SDP 200.1',
        names: 'Greece',
        text: 'Gabriel, in narrating the events connected with the history of Greece, brought that empire down to the time when the southern division was in',
      },
      {
        ref: 'SDP 201.2',
        names: 'Greece',
        text: 'Putting all these thoughts together, it will be seen that Rome, the fourth kingdom, the successor of Greece, would be noted for the decisive policy which it maintained.',
      },
      {
        ref: 'SDP 202.1',
        names: 'Greece',
        text: 'Greece was altogether different from the preceding two, and instead of gaining recognition because of the form of religion or government, she gained control',
      },
      {
        ref: 'SDP 202.2',
        names: 'Greece',
        text: 'mixture of good and evil in the intellectual culture of Greece.',
      },
      {
        ref: 'SDP 203.1',
        names: 'Greece',
        text: 'failed to carry in the history of Babylon, Medo-Persia, and Greece, he now attempted with redoubled vigor to thwart the plans of God.',
      },
      {
        ref: 'SDP 204.1',
        names: 'Greek',
        text: 'Greek governments spanned the gulf between early despotism and the liberality of more modern Western nations.',
      },
      {
        ref: 'SDP 205.2',
        names: 'Macedonia',
        text: 'Macedonia and Greece were in a state of turmoil, and Rome interfered.',
      },
      {
        ref: 'SDP 206.1',
        names: 'Macedon',
        text: 'It was Antiochus IV who proposed to unite with Philip V of Macedon against the young king of Egypt when Rome interfered.',
      },
      {
        ref: 'SDP 208.2',
        names: 'Greeks',
        text: 'There were no sweet singers as David the Bethlehemite; the nature study of the Greeks was also lacking.',
      },
      {
        ref: 'SDP 209.1',
        names: 'Greece',
        text: 'In literature and education Rome borrowed largely from Greece, so that the intellectual supremacy of that nation must be traced to Greece, although the',
      },
      {
        ref: 'SDP 209.2',
        names: 'Greece',
        text: 'It was, however, the education which prevailed in Greece, and which was copied by Rome, that trained a class of citizens for warfare, from tyranny, and for the papacy.',
      },
      {
        ref: 'SDP 209.3',
        names: 'Greek',
        text: 'The Greek worship of mind or reason, applied to Roman love of law, made the lawyer of Rome the forefather of that class of',
      },
      {
        ref: 'SDP 216.2',
        names: 'Greece',
        text: 'who were faithful to their God; through the teachings of Greece he had so fascinated man with the powers of his own mind that',
      },
      {
        ref: 'SDP 217.1',
        names: 'Greeks',
        text: 'The Greeks met him at the temple at the last great day of the feast; the thief hung beside him on Calvary; Simon of',
      },
      {
        ref: 'SDP 218.2',
        names: 'Greek',
        text: 'Him, for with him and his followers there was neither “Greek nor Jew, circumcision nor uncircumcision, barbarian, Scythian, bond nor free, but Christ was',
      },
      {
        ref: 'SDP 221.1',
        names: 'Greece',
        text: 'Babylon, Persia, Greece, and Rome had attempted the overthrow of truth, but there had been a constantly increasing grandeur in place of defeat.',
      },
      {
        ref: 'SDP 226.1',
        names: 'Greeks',
        text: 'Christianity on the throne of the Roman world; and the Greeks, who celebrate the festival of the imperial saint, seldom mention the name of',
      },
      {
        ref: 'SDP 228.1',
        names: 'Greece',
        text: 'That is, future history must deal with church and state, not with kingdoms such as Babylon, Medo-Persia, and Greece.',
      },
      {
        ref: 'SDP 229.1',
        names: 'Greek',
        text: 'Here is where the Greek influence was most forcibly felt.',
      },
      {
        ref: 'SDP 229.2',
        names: 'Greek',
        text: 'which were common in the study of Homer and other Greek writers.',
      },
      {
        ref: 'SDP 235.2',
        names: 'Greece',
        text: 'The fully developed papacy was not the work of one nor of two years any more than the universal power of Babylon, Medo-Persia, or Greece was an immediate acquisition.',
      },
      {
        ref: 'SDP 241.3',
        names: 'Greece',
        text: 'Perhaps it was hard to understand, when noting the policy of Greece in elevating human reason, what the result of such a course would be.',
      },
      {
        ref: 'SDP 242.1',
        names: 'Greek',
        text: '“thus saith the Lord,” and even professed Christians follow the Greek intellect, studying the philosophy themselves, and teaching it to their children, apparently unconscious',
      },
      {
        ref: 'SDP 246.1',
        names: 'Greek',
        text: 'One of the greatest checks received by the papacy was due to the influx into Italy of Greek scholars, driven from Constantinople by the incoming Mohammedans.',
      },
      {
        ref: 'SDP 248.2',
        names: 'Greece',
        text: 'The fate of Babylon, Medo-Persia, Greece, and Rome is recorded for the edification',
      },
      {
        ref: 'SDP 250.2',
        names: 'Greek',
        text: 'the division of his empire; he saw the workings of Greek literature and art, and watched this influence spread into Italy, there molding the',
      },
      {
        ref: 'SDP 261.4',
        names: 'Greece',
        text: 'separates every family from the culture of Egypt, Babylon, and Greece, and instead turns the hearts of parents to their children, binding them all',
      },
      {
        ref: 'SSP 40.1',
        names: 'Greek',
        text: 'It was strongly under Greek influence, and in position, corresponded to Corinth in Greece, and Alexandria in Egypt.',
      },
      {
        ref: 'SSP 42.2',
        names: 'Greek',
        text: 'By the side of pagan temples, were erected Christian churches; Christian schools sprang up in the very shadow of the Greek institutions of learning.',
      },
      {
        ref: 'SSP 43.1',
        names: 'Greeks',
        text: 'worst forms of heathenism, the religion and culture of the Greeks, backed by the government of Rome,-Christianity walked as a spotless virgin clothed in',
      },
      {
        ref: 'SSP 46.1',
        names: 'Greek',
        text: 'There were many among the pagans who listening to Paul, were convinced of the truth in their minds, but retained their Greek manner of reasoning.',
      },
      {
        ref: 'SSP 46.2',
        names: 'Greek',
        text: 'Still other beliefs, contrary to the teachings of Christ, the result of a mixture of Greek and Oriental philosophy, led to practices which the church of Christ could not tolerate.',
      },
      {
        ref: 'SSP 151.1',
        names: 'Greece',
        text: 'Liguria, Tuscany, Campania, Lucania, Bruttium, Apulia, Calabria, Venetia, Dalmatia, Epirus, Greece, and Sicily',
        cites: 'Appian',
      },
      {
        ref: 'SSP 163.2',
        names: 'Greek',
        text: 'all outward appearances, a reform over the apostasy of the Greek Catholics; but in the rejection of Christ, the Mohammedan had nothing in which',
      },
      {
        ref: 'SSP 168.1',
        names: 'Grecian',
        text: 'But they had underestimated the strength of the fortress, and were dismayed by the use of fire, recently introduced into Grecian warfare.',
      },
      {
        ref: 'SSP 169.1',
        names: 'Greeks',
        text: 'unusually severe, and this, together with the aid rendered the Greeks by an army of Bulgarians, and the report of still stronger forces who',
        shares: ['byzantine-empire'],
      },
      {
        ref: 'SSP 171.2',
        names: 'Greek',
        text: 'Constantinople had numerous emperors, but the Greek government grew weaker, and the time of its destruction was stealthily approaching.',
        cites: 'Gibbon',
      },
      {
        ref: 'SSP 225.1',
        names: 'Greece',
        text: '226 of them in the order of their existence, were Babylon, Medo-Persia, Greece, and Rome.',
      },
      {
        ref: 'SSP 227.1',
        names: 'Greece',
        text: 'Through Greece, “the prince of the power of the air,” the “old dragon,” who was cast into the earth, attempted a new scheme for enslaving the truth.',
      },
      {
        ref: 'SSP 227.2',
        names: 'Greece',
        text: 'The successor of Greece was Rome, and profiting by past failures, the devil combined the strength of all preceding kingdoms in this fourth.',
      },
      {
        ref: 'SSP 239.2',
        names: 'Greece',
        text: 'Gradually, however, the philosophy of Greece has, in the education of children and youth, almost wholly supplanted the truths of God.',
      },
      {
        ref: 'SSP 240.1',
        names: 'Greece',
        text: '241 of Babylon, Persia and Greece, in the once free and liberty loving America, will be the complete healing of the deadly wound.',
      },
      {
        ref: 'SSP 244.3',
        names: 'Greece',
        text: 'on all sides by the concentrated iniquity of Babylon, Persia, Greece, and Rome.',
      },
      {
        ref: 'SSP 284.1',
        names: 'Greek',
        text: 'and Assyria, known in the Hebrew as Megiddo, and in Greek as Armageddon.',
      },
      {
        ref: 'SSP 291.1',
        names: 'Greece',
        text: 'The picture is that of the orgies of ancient Babylon or the mysteries of Greece.',
      },
      {
        ref: 'SSP 295.1',
        names: 'Greece',
        text: 'This was true in all the heathen kingdoms, Babylon, Persia, Greece, and Rome, until after the birth of Christ.',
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
        ref: 'SDP 107.2',
        names: 'Granicus',
        text: 'The first successful battle fought by the Grecians against the Medes was on the banks of the Granicus, a stream of Asia Minor.',
      },
      {
        ref: 'SDP 162.1',
        names: 'Granicus',
        text: 'This thought was made emphatic when the rough goat was seen to meet the ram on the banks of the River Granicus.',
      },
      {
        ref: 'SDP 185.2',
        names: 'Granicus',
        text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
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
        ref: 'DAR 117.2',
        names: 'Issus',
        text: 'first, from the extremity of Cilicia, where the battle of Issus was fought, to the temple of Jupiter Ammon in Libya; and his returning',
        cites: 'Rollin',
      },
      {
        ref: 'SDP 107.2',
        names: 'Issus',
        text: 'the defeat of the Medo-Persian force at the pass of Issus, and the third and overwhelming defeat was on the plains of Arbela.',
      },
      {
        ref: 'SDP 185.2',
        names: 'Issus',
        text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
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
        ref: 'DAR 117.2',
        names: 'returning from thence to Tyre',
        text: 'to the temple of Jupiter Ammon in Libya; and his returning from thence to Tyre, a journey of three hundred leagues at least, and',
        cites: 'Rollin',
      },
      {
        ref: 'SDP 185.2',
        names: 'Tyre',
        text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
      },
      {
        ref: 'SDP 186.1',
        names: 'Tyre',
        text: 'While that conqueror was passing from Tyre, after its surrender, toward Gaza, which guards the entrance into Egypt, he stopped at Jerusalem.',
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
        title: 'Wars_of_Alexander_the_Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Wars_of_Alexander_the_Great',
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
        ref: 'DAR 54.1',
        names: 'Arbela',
        text: 'that the deciding point was reached on the field of Arbela, B. C. 331, in which the Grecians, though only one to twenty in',
        dated: {
          words: 'B. C. 331',
          year: {
            year: 331,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 115.3',
        names: 'Arbela',
        text: 'Cyrus, B. C. 538, and continued to the battle of Arbela, B. C. 331, a period of 207 years.',
        dated: {
          words: 'B. C. 331',
          year: {
            year: 331,
            era: 'BC',
          },
        },
      },
      {
        ref: 'DAR 149.1',
        names: 'Arbela',
        text: 'C. 332; but it was not till the battle of Arbela, the year following, that he became, according to Prideaux (Vol. I, p. 378)',
        cites: 'Prideaux',
      },
      {
        ref: 'SDP 106.2',
        names: 'rushed upon him in the',
        text: 'Later, the he goat, Greece, came toward the ram, Medo-Persia, “and rushed upon him in the heat of his strength.',
      },
      {
        ref: 'SDP 107.2',
        names: 'Arbela',
        text: 'the third and overwhelming defeat was on the plains of Arbela.',
      },
      {
        ref: 'SDP 185.2',
        names: 'Arbela',
        text: 'It was Granicus, Asia Minor, Issus, Tyre, Gaza, with the surrender of all Egypt; Arbela, Babylon, Susa, Bactria, and India-all in the space of eight short years.',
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
    ],
    differs: [],
    landmark: 'arbela',
  },
];
