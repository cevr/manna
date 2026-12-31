import type { Period } from '../schema.ts';
import { cite, EDSON, herald, MILLER, review, SNOW, trmc } from './cite.ts';

const noPeriod = cite(
  'review-1864',
  review('January 26,  1864', '68.12'),
  'Review and Herald editorial (James White, editor)',
  'So then, there is no prophetic period in Leviticus 26',
);
const edsonMistake = cite(
  'review-1856-vol7',
  review('January 10,  1856', '113.17'),
  EDSON,
  'then I necessarily conclude there must have been a mistake on the chart in the figures 677 B. C.',
);
const smithFour = cite(
  'dar',
  'DAR 736.5',
  'Uriah Smith',
  'then we would have four of them, amounting in all to 10,080 years, which would be rather a long time to keep a nation under chastisement.',
);
const haleObjections = cite(
  'tsam',
  'TSAM 33.2',
  'Apollos Hale',
  'The objections urged against this are, 1. That it should not be considered a prophetic period at all.',
);
const onEdsonsHead = cite(
  'review-1856-vol7',
  review('February 28,  1856', '176.40'),
  'Review and Herald, to correspondents',
  'the only conditions on which we publish said article is that he alone shall be responsible for the sentiments advanced',
);

const leviticus2618 = {
  ref: 'Leviticus 26:18',
  text: 'then I will punish you seven times more for your sins',
};
const isaiah78 = {
  ref: 'Isaiah 7:8',
  text: 'within threescore and five years shall Ephraim be broken, that it be not a people',
};

const dropped = {
  verdict: 'dropped' as const,
  summary:
    "Hale (1843) already answered objections that Leviticus 26 holds no prophetic period. After 1844 Edson (1856) gave up 677 B.C. as a mistake on the 1843 chart, and the Review (1864) denied that Leviticus 26 holds a prophetic period at all; Uriah Smith's Daniel and the Revelation argues the same.",
  quotes: [haleObjections, edsonMistake, noPeriod, smithFour],
};

export const sevenTimesMiller: Period = {
  id: '2520-miller',
  title: 'Seven times, 2520 years: Miller, 677 B.C. to 1843',
  scriptures: [
    leviticus2618,
    { ref: 'Jeremiah 15:4', text: 'because of Manasseh the son of Hezekiah king of Judah' },
    {
      ref: '2 Chronicles 33:11',
      text: 'took Manasseh among the thorns, and bound him with fetters, and carried him to Babylon',
    },
    isaiah78,
  ],
  length: { stated: 'seven times', unit: 'times', count: 7, years: 2520, days: 0 },
  reckoning: 'subtract',
  start: {
    year: 677,
    era: 'BC',
    event:
      'Manasseh, king of Judah, carried captive to Babylon; in the same year the last of the ten tribes carried away',
    why: 'Isaiah 7:8, spoken in 742 B.C., gave Ephraim sixty-five years: 742 - 65 = 677, the 22nd year of Manasseh, so Israel and Judah fell under the Gentiles together.',
  },
  end: {
    year: 1843,
    era: 'AD',
    event: 'The people of God gathered from all nations, and the kingdom given to the saints',
  },
  arithmetic: {
    shown: '2520 - 677 = 1843, a time being 360 years and seven times 2520',
    quote: cite(
      'mwv2',
      'MWV2 262.2',
      MILLER,
      'Then take 677 years, which were before Christ, from 2520 years, which includes the whole "seven times," or "seven years," prophetic, and the remainder will be 1843 after Christ',
    ),
  },
  reckonedBy: MILLER,
  firstPrinted: {
    by: "Signs of the Times, report of Miller's Portland lectures",
    work: 'signs-1840',
    ref: herald('May 15,  1840', '32.3'),
    year: 1840,
    note: "The earliest dated printing in hand; the 1833 Evidences (ESH) has no seven times. Miller's lectures in Miller's Works, vol. 2 carry no year in the corpus copy.",
  },
  quotes: [
    cite(
      'signs-1840',
      herald('May 15,  1840', '32.3'),
      "Signs of the Times, report of Miller's Portland lectures",
      'from the first captivity of the Jews under Manassah, in the year B. C. 677, brings us to 1843.',
    ),
    cite(
      'ltsgj',
      'LTSGJ 16.1',
      MILLER,
      'Seven prophetic years would be seven times 360, equal to 2520 years.',
    ),
    cite(
      'ltsgj',
      'LTSGJ 18.1',
      MILLER,
      'in the year before Christ 677, the last of the ten tribes were carried away, and Israel ceased to be a nation',
    ),
    cite(
      'wmad',
      'WMAD 11.2',
      MILLER,
      'the seven times of Gentile supremacy must commence when the Jews ceased to be an independent nation at the captivity of Manasseh',
    ),
  ],
  leansOn: [],
  standing: dropped,
  depth: {
    line: "Seven times of 360 years, 2520 years, from Manasseh's captivity in 677 B.C. reach 1843.",
    paragraph:
      'Leviticus 26 threatens Israel with punishment "seven times" for disobedience. Miller read it as seven prophetic years of 360 days, 2520 years of Gentile rule over the people of God, beginning when Judah lost its independence at the captivity of Manasseh, 677 B.C. In that same year, by Isaiah 7:8, the last of the ten tribes were carried away. 2520 - 677 = 1843.',
    argument: [
      'A time is a year of 360 days, so seven times are 2520 prophetic days, that is, years (Miller, LTSGJ 16.1).',
      'Jeremiah 15:4 names Manasseh as the cause of the scattering; 2 Chronicles 33:11 tells his captivity to Babylon.',
      'Isaiah prophesied in 742 B.C. that within sixty-five years Ephraim would be broken; in 677 B.C., the 22nd year of Manasseh, "the last of the ten tribes were carried away, and Israel ceased to be a nation" (LTSGJ 18.1). Miller has one 2520 for both kingdoms, not two.',
      '"Then take 677 years, which were before Christ, from 2520 years ... and the remainder will be 1843 after Christ" (MWV2 262.2).',
    ],
  },
};

export const sevenTimesSnow: Period = {
  id: '2520-snow',
  title: 'Seven times, 2520 full years: Snow, autumn 677 B.C. to autumn 1844',
  scriptures: [
    leviticus2618,
    { ref: 'Revelation 12:14', text: 'for a time, and times, and half a time' },
    { ref: 'Revelation 12:6', text: 'a thousand two hundred [and] threescore days' },
    isaiah78,
  ],
  length: { stated: 'seven times', unit: 'times', count: 7, years: 2520, days: 0 },
  reckoning: 'full-years',
  start: {
    year: 677,
    era: 'BC',
    season: 'autumn',
    event:
      'Jerusalem taken and Manasseh carried to Babylon, after the Assyrians had removed the remnant of the ten tribes that spring and summer',
    why: 'Kings went to war in spring or summer; the removal of the ten tribes took months, so Judah was invaded in the autumn.',
  },
  end: {
    year: 1844,
    era: 'AD',
    season: 'autumn',
    event: 'The times of the Gentiles fulfilled',
  },
  arithmetic: {
    shown:
      '677 full years before the era and 1843 after it make 2520; from autumn 677 B.C. the 2520 years reach autumn 1844',
    quote: cite(
      'trmc',
      trmc('2.1'),
      SNOW,
      'for 677 full years on one hand, and 1843 on the other, make 2520 complete years.',
    ),
  },
  reckonedBy: SNOW,
  firstPrinted: {
    by: SNOW,
    work: 'herald-1844-spring',
    ref: herald('April 3,  1844', '69.2'),
    year: 1844,
    note: 'Letter dated New York, Feb. 16, 1844, reprinted from the Midnight Cry.',
  },
  quotes: [
    cite(
      'herald-1844-spring',
      herald('April 3,  1844', '69.2'),
      SNOW,
      'But there has been an error in supposing them to terminate in 1843, as I shall now show.',
    ),
    cite(
      'trmc',
      trmc('2.1'),
      SNOW,
      'A time therefore consists of 360 solar years, which multiplied by 7, make 2520.',
    ),
    cite(
      'trmc',
      trmc('2.1'),
      SNOW,
      'Kings did not go forth on their warlike expeditions in autumn or winter, but in spring or summer.',
    ),
    cite(
      'trmc',
      trmc('2.1'),
      SNOW,
      'So that in the autumn of B. C. 677 they took the city of Jerusalem, and bound her king with fetters and carried him to Babylon.',
    ),
    cite('trmc', trmc('2.1'), SNOW, 'From that time 2520 years reach to the autumn of A. D. 1844.'),
    cite(
      'herald-1844-autumn',
      herald('October 16,  1844', '88.16'),
      MILLER,
      'Then if we were right in our calculations, respecting the 2520 years, and the 2300 years, it must and will come this fall.',
    ),
  ],
  leansOn: ['2520-miller'],
  standing: dropped,
  depth: {
    line: 'Counted as whole years from the autumn of 677 B.C., the seven times end in the autumn of 1844.',
    paragraph:
      'Snow kept Miller\'s 677 B.C. but asked when in that year Manasseh was taken. The Assyrians first removed the remnant of the ten tribes from Samaria, in the season when kings go to war, and then took Jerusalem in the autumn. Since "677 full years on one hand, and 1843 on the other, make 2520 complete years", a start in the autumn of 677 B.C. ends in the autumn of 1844.',
    argument: [
      'Revelation 12:6 and 14 make three and a half times 1260 days; a time is 360 years, and seven times 2520 (TRMC 2.1).',
      'Hosea 5:5 says Judah falls with Ephraim; so the final carrying away of the ten tribes and the taking of Manasseh fell in the same year, 677 B.C., 65 years after Isaiah 7:8 was spoken in 742 (TRMC 2.1).',
      'The ten tribes were removed in spring or summer, and the work took months; Jerusalem was taken and Manasseh bound in the autumn (TRMC 2.1).',
      'A period begun inside 677 B.C. needs the same part of 1844 to fill its whole years: "From that time 2520 years reach to the autumn of A. D. 1844" (TRMC 2.1).',
    ],
  },
};

export const sevenTimesEdson: Period = {
  id: '2520-edson',
  title: "Seven times from the fall of Samaria: Edson's revision, 723 B.C. to 1798",
  scriptures: [
    leviticus2618,
    isaiah78,
    { ref: '2 Kings 17:4', text: 'the king of Assyria shut him up, and bound him in prison' },
    {
      ref: '2 Kings 17:6',
      text: 'In the ninth year of Hoshea the king of Assyria took Samaria, and carried Israel away into Assyria',
    },
  ],
  length: { stated: 'seven times', unit: 'times', count: 7, years: 2520, days: 0 },
  reckoning: 'full-years',
  start: {
    year: 723,
    era: 'BC',
    event:
      'Hoshea, king of Israel, shut up and bound in prison by the king of Assyria (2 Kings 17:4)',
    why: 'Edson: Isaiah 7:8 names Ephraim, not Judah; Manasseh humbled himself and was restored to his throne, so 677 B.C. cannot begin the seven times.',
  },
  end: {
    year: 1798,
    era: 'AD',
    event: 'The papal yoke broken off, the end of the treading down',
  },
  arithmetic: {
    shown:
      '722 full years and a part before the era, then 1797 years and the same part, = 2520, from a point in 723 B.C. to the same point in 1798',
    quote: cite(
      'review-1856-vol7',
      review('January 10,  1856', '114.1'),
      EDSON,
      'From whatever point in the year 723 B. C. we reckon, the same corresponding point in the year 1798, must be reached to fill up 2520 full years',
    ),
  },
  reckonedBy: EDSON,
  firstPrinted: {
    by: EDSON,
    work: 'review-1856-vol7',
    ref: review('January 10,  1856', '114.1'),
    year: 1856,
    note: "The earliest printing of a 723 B.C. to 1798 seven times found in the sources in hand: twelve years after 1844, and not Miller's or Snow's. Both of them end the ten tribes in 677 B.C. together with Judah (LTSGJ 18.1; TRMC 2.1). Froom reports that William Digby dated the times of the Gentiles from 723 B.C. in 1831 (PFF3 590.1); Digby's own book was not fetched.",
  },
  quotes: [
    cite(
      'review-1856-vol7',
      review('January 10,  1856', '114.1'),
      EDSON,
      'we reckon from the shutting up and binding in prison Hoshea king of Israel, which was 723 B. C.',
    ),
    cite(
      'review-1856-vol7',
      review('January 10,  1856', '114.1'),
      EDSON,
      'The year 723 B. C. is the true beginning, and 1798 is the true terminus of the 2520 years captivity of the people of God.',
    ),
    cite(
      'review-1856-vol7',
      review('January 10,  1856', '114.2'),
      EDSON,
      'It is a truth known and read of all men that in the year 1798 the Papal yoke was broken off',
    ),
    edsonMistake,
    cite(
      'pff3',
      'PFF3 590.1',
      'LeRoy Edwin Froom (1946), on William Digby (1831)',
      'More over, 1260 years is the second half of the times of the Gentiles dated from 723 B.C.',
    ),
  ],
  leansOn: ['2520-miller', '2520-snow', '1260', 'chart-1843'],
  standing: {
    verdict: 'disputed',
    summary:
      "The Review printed Edson's articles on the condition that he alone answer for them; in 1864 a Review editorial held that Leviticus 26 contains no prophetic period at all.",
    quotes: [onEdsonsHead, noPeriod],
  },
  depth: {
    line: 'Twelve years after 1844, Hiram Edson moved the seven times to begin with the fall of Samaria in 723 B.C. and end in 1798.',
    paragraph:
      "Miller and Snow dated one 2520 from 677 B.C., the year they held both Ephraim and Judah fell. In 1856 Hiram Edson argued that no event of 1843-4 answered to the end of the seven times, and that all prophetic time ended in 1844, so the start must be earlier: Isaiah 7:8 names Ephraim, not Judah, and Manasseh was restored. He began the 2520 years with the imprisonment of Hoshea, 723 B.C., and ended them with the papacy's fall in 1798.",
    argument: [
      'The 1843 chart was of God, but God hid a mistake in some of its figures; the 2300, 1260, 1290 and 1335 were right (Edson, RH January 10, 1856, 113.15-113.16).',
      'No event of 1843-4 answers to the end of the seven times, and no prophetic period may pass 1844, so "there must have been a mistake on the chart in the figures 677 B. C." (113.17).',
      'Isaiah 7:8 speaks of Ephraim; Judah was exempt then (Genesis 49:10), and Manasseh humbled himself and was restored (113.20-113.22).',
      "2 Kings 17 records Hoshea bound and Samaria taken: 723 B.C., 19 years after Isaiah's prophecy of 742 (114.1).",
      'From a point in 723 B.C. to the same point in 1798 are 2520 full years, "the same as in the case of the 2300 days, dating from the Fall of 457 B. C., and ending in the Fall of 1844" (114.1); in 1798 the papal yoke was broken (114.2).',
      'The Review published the series on the condition that Edson alone answer for it (RH February 28, 1856, 176.40).',
    ],
  },
};
