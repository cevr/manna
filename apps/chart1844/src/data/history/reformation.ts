import type { HistoryRecord } from './schema.ts';

/** The records of history from the Reformation to the eve of the French Revolution. */
export const reformation: ReadonlyArray<HistoryRecord> = [
  {
    id: 'reformation',
    name: 'The Protestant Reformation',
    kind: 'other',
    when: {
      from: {
        year: 1517,
        era: 'AD',
      },
      to: {
        year: 1648,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 4.1',
          by: 'Uriah Smith',
          text: 'used by such men as Tyndale, Luther, and all the Reformers, and furnishing the basis for every advance step which has thus far been',
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 127.1',
          by: 'Uriah Smith',
          text: 'It was easy,” says D’Aubigné, from whom we quote these words (History of the Reformation, Vol. I, chap. 1), “for the ambitious heart of man to reason thus.',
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
          ref: 'DAR 263.5',
          by: 'Uriah Smith',
          text: 'The great Reformation by Luther and his co-workers furnished the help here foretold.',
        },
        prophecy: {
          verse: 'Daniel 11:34',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 308.8',
          by: 'Uriah Smith',
          text: 'It is in Christian lands, among Christian men, since the great Reformation.',
        },
        prophecy: {
          verse: 'Daniel 12:4',
          symbol: 'Knowledge increased at the time of the end',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 408.2',
          by: 'Uriah Smith',
          text: 'A. D. 538, and extending to the time when the Reformers commenced their work of exposing the corruptions of the papal system.',
        },
        prophecy: {
          verse: 'Revelation 6:7',
          symbol: 'The fourth seal: the pale horse',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 409.3',
          by: 'Uriah Smith',
          text: 'the time covered by this seal would commence when the Reformation began to undermine the antichristian papal fabric, and restrain the persecuting power of',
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
          ref: 'DAR 425.2',
          by: 'Uriah Smith',
          text: 'ended, the spirit of persecution had been restrained by the Reformation, and that tribulation of the church had ceased.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 518.2',
          by: 'Uriah Smith',
          text: 'The Reformation of the sixteenth century began its work.',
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
          ref: 'DAR 535.4',
          by: 'Uriah Smith',
          text: 'In Martyn’s History of the Great Reformation, Vol. IV, p. 238, is an extract from an oration delivered by Edward Everett on the English',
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
          ref: 'DAR 588.1',
          by: 'Uriah Smith',
          text: 'of the apostles; or, secondly, in the days of the Reformers; (2) that it is to be given in a future age; or (3)',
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
          ref: 'DAR 664.1',
          by: 'Uriah Smith',
          text: 'the church from which they first withdrew as dissenters, or reformers.',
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
          ref: 'DAR 730.4',
          by: 'Uriah Smith',
          text: 'J. H. Merle D’Aubigné, author of the History of the Reformation, who, just previous to his death, prepared a paper for the Evangelical Alliance',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 26.2',
          by: 'S. N. Haskell',
          text: 'There were consecrated youth among the Waldenses who entered worldly universities, and, while gaining their education, scattered the seeds of the Reformation.',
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
          ref: 'SDP 172.2',
          by: 'S. N. Haskell',
          text: 'destruction of Jerusalem; forty years sealed the fate of the Reformation in Germany; and it was forty years from the preaching of the sealing',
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
          ref: 'SDP 239.1',
          by: 'S. N. Haskell',
          text: 'Wycliffe, called “the Morning Star of the Reformation,” in the fourteenth century, translated the Bible into English.',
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
          text: 'the darkness scattered before the truth as proclaimed by the Reformers.',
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
          ref: 'SSP 67.1',
          by: 'S. N. Haskell',
          text: 'Many other truths, long hidden by the darkness, or buried under the traditions of the church, were brought forward in the early days of the Reformation.',
        },
        prophecy: {
          verse: 'Revelation 2:24',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 70.1',
          by: 'S. N. Haskell',
          text: 'The darkness was first broken when Wycliffe, “the morning star of the Reformation,” translated the Bible into the English language.',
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
          ref: 'SSP 120.1',
          by: 'S. N. Haskell',
          text: 'themselves endured imprisonment or persecution, when the light of the Reformation scattered the darkness, were bidden to look forward; for the morning star was',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 128.2',
          by: 'S. N. Haskell',
          text: 'from the Dark Ages, two great principles born of the Reformation, and cutting short the persecuting power, finally made martyrdom impossible.',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 132.1',
          by: 'S. N. Haskell',
          text: 'There was now an opportunity for the ripening of the principles of the Reformation.',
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
          ref: 'SSP 167.1',
          by: 'S. N. Haskell',
          text: 'the strength of the papacy at the dawn of the Reformation.',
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
          text: 'the convulsions had not passed, before the light of the Reformation broke the MarginSo I returned, and considered all the oppressions that are done',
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
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'The Reformation removed the sackcloth from the two witnesses.',
        },
        prophecy: {
          verse: 'Revelation 11:4',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 201.1',
          by: 'S. N. Haskell',
          text: 'The Counter-Reformation, known as such by all historians, was felt throughout Europe; but France was unfortunate enough to have sown an abundance of seed',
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
          ref: 'SSP 201.2',
          by: 'S. N. Haskell',
          text: 'terrible example of the rejection of the principles of the Reformation.',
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
          ref: 'SSP 222.1',
          by: 'S. N. Haskell',
          text: 'He raised up rulers who opposed the power of the papacy, and who espoused the cause of the reformers, and sheltered them from the anathemas hurled after them.',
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
          ref: 'SSP 222.2',
          by: 'S. N. Haskell',
          text: 'The power of the Reformation is still felt in the earth; and the nations of Western Europe, together with the people of the United',
        },
        prophecy: {
          verse: 'Revelation 12:16',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 232.1',
          by: 'S. N. Haskell',
          text: 'The light of the Reformation shone forth in the sixteenth century; the last public execution for conscience sake was in Seville, Spain, in 1776',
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
          ref: 'SSP 254.1',
          by: 'S. N. Haskell',
          text: 'The sixteenth century Reformation was a revival of truth.',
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
          ref: 'SSP 298.2',
          by: 'S. N. Haskell',
          text: 'Following the Reformation, when the whore was hated by the horns, the papacy was crushed; but in the last days the principles of paganism',
        },
        prophecy: {
          verse: 'Revelation 17:11',
          symbol: 'The woman on the scarlet beast',
          links: ['harlot'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 307.1',
          by: 'S. N. Haskell',
          text: 'To each of the kingdoms of Europe, the Reformation came as a light and deliverance; but to-day, without exception, those nations are returning their',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 355.2',
          by: 'Alexander Keith',
          text: 'from the taking of Constantinople to the beginning of the Reformation ; and how lamentable is it still, notwithstanding the light of the nineteenth',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'The Reformation began when Martin Luther challenged the sale of indulgences in 1517 and spread through Germany, Switzerland under Zwingli and Calvin, Scandinavia, England and Scotland. It taught salvation by faith and the authority of Scripture over the pope, and broke the unity of western Christendom. Rome answered with the Council of Trent and the Counter-Reformation, and the wars of religion that followed ended with the Peace of Westphalia in 1648.',
    references: [
      {
        title: 'Reformation',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Reformation',
        read: '2026-12-21',
        note: 'Backs the context of The Protestant Reformation, 1517 AD–1648 AD.',
      },
      {
        title: 'Reformation',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Reformation',
        read: '2026-12-21',
        note: 'Backs the context of The Protestant Reformation, 1517 AD–1648 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'tetzel-1517',
    name: "Tetzel's indulgences and Luther's theses",
    kind: 'other',
    when: {
      from: {
        year: 1517,
        era: 'AD',
        date: '10-31',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 136.3',
          by: 'Uriah Smith',
          text: 'And they go against God when they give indulgences for sin.',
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
          ref: 'DAR 229.2',
          by: 'Uriah Smith',
          text: 'able to give himself up to the uninterrupted and uncontrolled indulgence of his brutish passions.',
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
          ref: 'DAR 518.2',
          by: 'Uriah Smith',
          text: 'nailed his theses to the door of the church at Wittenberg; and the pen with which he wrote them, according to the symbolic dream',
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
          ref: 'DAR 616.1',
          by: 'Uriah Smith',
          text: 'What indulgence is there in the whole catalogue of worldly pleasures which is not openly tolerated in the church — nay, which is not largely fostered by the church?',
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
          ref: 'DAR 740.4',
          by: 'Uriah Smith',
          text: 'Removing to Wittenberg, he became pastor of a Dutch congregation; but when 741 Edward VI came to the throne, he was invited home, and',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 25.2',
          by: 'S. N. Haskell',
          text: 'These youth respected their own manhood, and their intrusted talents had not been enfeebled or perverted by indulgence of appetite.',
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
          ref: 'SDP 26.1',
          by: 'S. N. Haskell',
          text: 'Every form of indulgence is made easy and inviting, especially in our large cities.',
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
          text: 'things which are sacred were defiled with drinking and passionate indulgence.',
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
          ref: 'SDP 239.3',
          by: 'S. N. Haskell',
          text: 'And that from a child thou hast known the holy scriptures, which are able to make thee wise unto 240 work of reform by Melanchthon, the noted teacher in Wittenberg.',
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
          ref: 'SSP 62.1',
          by: 'S. N. Haskell',
          text: 'Penance and indulgences took bread from many a hungry mouth.',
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
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'In Germany, the University of Wittenberg made the study of the Word its most prominent feature, and at the educational centers in England, Germany',
        },
        prophecy: {
          verse: 'Revelation 11:4',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 305.2',
          by: 'S. N. Haskell',
          text: 'The poor were robbed by the payment of penance and the buying of indulgences.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 311.2',
          by: 'Alexander Keith',
          text: 'of union and subordination were relaxed and finally dissolved; the indulgence of the house of Seljuk invested their slaves with the inheritance of kingdoms',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "In 1517 the Dominican friar Johann Tetzel was preaching an indulgence near Saxony to raise money for rebuilding St Peter's in Rome. On 31 October Martin Luther, professor at Wittenberg, sent his Ninety-five Theses against the abuse of indulgences to the archbishop of Mainz, and by tradition posted them on the church door. Printed and spread across Germany within weeks, they began the Reformation; Luther's prince, Elector Frederick the Wise of Saxony, protected him.",
    references: [
      {
        title: 'Ninety-five Theses',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ninety-five_Theses',
        read: '2026-12-21',
        note: "Backs the context of Tetzel's indulgences and Luther's theses, 1517 AD.",
      },
      {
        title: 'Johann Tetzel',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Johann_Tetzel',
        read: '2026-12-21',
        note: "Backs the context of Tetzel's indulgences and Luther's theses, 1517 AD.",
      },
      {
        title: 'Ninety five Theses',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Ninety-five-Theses',
        read: '2026-12-21',
        note: "Backs the context of Tetzel's indulgences and Luther's theses, 1517 AD.",
      },
    ],
    differs: [],
    landmark: 'luther-theses-1517',
  },
  {
    id: 'charles-v',
    name: 'Charles V',
    kind: 'reign',
    when: {
      from: {
        year: 1519,
        era: 'AD',
      },
      to: {
        year: 1556,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 66.2',
          by: 'Uriah Smith',
          text: 'Charles V tried it.',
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
          ref: 'DAR 137.3',
          by: 'Uriah Smith',
          text: 'within the space of thirty-eight years from the edict of Charles V against the Protestants to the peace of Chateau Cambresis in 1559.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
    ],
    context:
      'Charles V of Habsburg inherited Spain with its American empire, the Netherlands, Austria and much of Italy, and was elected Holy Roman Emperor in 1519. He sought to hold all of this as one Catholic empire, fighting France for Italy and the Turks in the east, and faced Luther at the Diet of Worms in 1521. Unable to crush the Protestant princes, he accepted the Peace of Augsburg in 1555 and abdicated in 1556, dividing his lands between his son Philip II and his brother Ferdinand.',
    references: [
      {
        title: 'Charles V, Holy Roman Emperor',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Charles_V,_Holy_Roman_Emperor',
        read: '2026-12-21',
        note: 'Backs the context of Charles V, 1519 AD–1556 AD.',
      },
      {
        title: 'Charles V Holy Roman emperor',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Charles-V-Holy-Roman-emperor',
        read: '2026-12-21',
        note: 'Backs the context of Charles V, 1519 AD–1556 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'suleiman',
    name: 'Suleiman the Magnificent',
    kind: 'reign',
    when: {
      from: {
        year: 1520,
        era: 'AD',
      },
      to: {
        year: 1566,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 318.4',
          by: 'Alexander Keith',
          text: 'years, is occupied from the elevation of Othman to the death of Soliman, by a race of warlike and active princes, who impressed their',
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
      "Suleiman I, called in the West the Magnificent and by the Turks the Lawgiver, was the tenth Ottoman sultan and ruled from 1520 to 1566, the longest reign of the dynasty. He took Belgrade in 1521 and Rhodes in 1522, broke the Hungarian kingdom at Mohács in 1526 and besieged Vienna in 1529, and his fleets under Barbarossa held much of the Mediterranean. He also took Baghdad and Iraq from Persia and gave the empire a body of law. Gibbon, whom Keith quotes, counts the line of able sultans from Othman down to his death in 1566, after which the empire's slow decline was usually dated.",
    references: [
      {
        title: 'Suleiman the Magnificent',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Suleiman_the_Magnificent',
        read: '2026-12-21',
        note: 'Backs the context of Suleiman the Magnificent, 1520 AD–1566 AD.',
      },
      {
        title: 'Suleyman the Magnificent',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Suleyman-the-Magnificent',
        read: '2026-12-21',
        note: 'Backs the context of Suleiman the Magnificent, 1520 AD–1566 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'worms-1521',
    name: 'Diet and Edict of Worms',
    kind: 'decree',
    when: {
      from: {
        year: 1521,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.3',
          by: 'Uriah Smith',
          text: 'of heresy, within the space of thirty-eight years from the edict of Charles V against the Protestants to the peace of Chateau Cambresis in',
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
          ref: 'DAR 741.3',
          by: 'Uriah Smith',
          text: 'At the Diet of Worms he refused to retract, and soon spread his views throughout the kingdom by his writings.',
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 8.1',
          by: 'James White',
          text: 'Worms perished, after a long and obstinate siege; Strasburgh, Spires, Rheims, Tournay, Arras, Amiens, experienced the cruel oppression of the German yoke; and the',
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
          ref: 'PREX2 139.1',
          by: 'Josiah Litch',
          text: 'Worms perished, after a long and obstinate siege; Strasburgh, Spires, Rheims, Tournay, Arras, Amiens, experienced the cruel oppression of the German yoke; and the',
        },
        prophecy: {
          verse: 'Revelation 8:6',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 232.2',
          by: 'Alexander Keith',
          text: 'Worms perished after a long and obstinate siege; Strasburgh, Spires, Rheims, Tournay, Arras, Amiens, experienced the cruel oppression of the German yoke; and the',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      "At the imperial diet held at Worms in April 1521 Luther, summoned before the young emperor Charles V, refused to recant his writings unless convinced by Scripture and plain reason. The emperor's Edict of Worms, issued in May, declared him an outlaw and banned his books, but it could not be enforced in most of Germany. In the Netherlands, Charles's own lands, a series of edicts against heresy followed, under which many Protestants were executed.",
    references: [
      {
        title: 'Diet of Worms',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Diet_of_Worms',
        read: '2026-12-21',
        note: 'Backs the context of Diet and Edict of Worms, 1521 AD.',
      },
      {
        title: 'Edict of Worms',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Edict_of_Worms',
        read: '2026-12-21',
        note: 'Backs the context of Diet and Edict of Worms, 1521 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'protest-of-speyer',
    name: 'The Protest of Speyer',
    kind: 'other',
    when: {
      from: {
        year: 1529,
        era: 'AD',
        date: '04-19',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 222.1',
          by: 'S. N. Haskell',
          text: 'This was especially true among the German princes at the Diet of Spires, and the same spirit characterized William of Orange in the Netherlands',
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
          ref: 'SSP 234.1',
          by: 'S. N. Haskell',
          text: 'The protest of the princes of Germany at the Diet of Spires, was like a pebble thrown into a lake; a wave was started',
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
          ref: 'SOT1 232.2',
          by: 'Alexander Keith',
          text: 'Worms perished after a long and obstinate siege; Strasburgh, Spires, Rheims, Tournay, Arras, Amiens, experienced the cruel oppression of the German yoke; and the',
        },
        prophecy: {
          verse: 'Revelation 11',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
    ],
    context:
      'At the imperial diet held at Speyer in 1526 the German princes were left to order religion in their own lands as each answered to God and the emperor. When the Catholic majority at the second diet of Speyer in 1529 revoked that freedom and forbade further reform, six Lutheran princes, among them Elector John of Saxony and Philip of Hesse, and fourteen imperial cities presented a formal protest on 19 April 1529. From it the followers of the Reformation came to be called Protestants.',
    references: [
      {
        title: 'Protestation at Speyer',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Protestation_at_Speyer',
        read: '2026-12-21',
        note: 'Backs the context of The Protest of Speyer, 1529 AD.',
      },
      {
        title: 'Diet of Speyer (1529)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Diet_of_Speyer_(1529)',
        read: '2026-12-21',
        note: 'Backs the context of The Protest of Speyer, 1529 AD.',
      },
      {
        title: 'Diet of Speyer',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Diet-of-Speyer',
        read: '2026-12-21',
        note: 'Backs the context of The Protest of Speyer, 1529 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'protestantism',
    name: 'Protestantism',
    kind: 'power',
    when: {
      from: {
        year: 1529,
        era: 'AD',
      },
      to: {
        year: 1890,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 57.6',
          by: 'Uriah Smith',
          text: 'Yet such an effort is made by some — by Romanists universally, and by such Protestants as still cling to Romish errors.',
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
          ref: 'DAR 125.3',
          by: 'Uriah Smith',
          text: 'Witness the cruel persecutions of the Waldenses, the Albigenses, and Protestants in general, by the papal power.',
        },
        prophecy: {
          verse: 'Daniel 7:21',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.3',
          by: 'Uriah Smith',
          text: 'thirty-eight years from the edict of Charles V against the Protestants to the peace of Chateau Cambresis in 1559.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: '1559',
          year: {
            year: 1559,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 153.1',
          by: 'Uriah Smith',
          text: 'avoid the application of the prophecy to themselves; and many Protestants follow them, in order to oppose the doctrine that the second advent of',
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
          ref: 'DAR 263.5',
          by: 'Uriah Smith',
          text: 'The German states espoused the Protestant cause, protected the reformers, and restrained the work of persecution so furiously carried on by the papal church.',
        },
        prophecy: {
          verse: 'Daniel 11:34',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 264.2',
          by: 'Uriah Smith',
          text: 'The religious state of that kingdom was fluctuating, it being sometimes under Protestant, and sometimes papal jurisdiction, according to the religion of the ruling house.',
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
          ref: 'DAR 511.3',
          by: 'Uriah Smith',
          text: 'It is not, therefore, without the most conclusive reason that the Roman empire is considered by Protestant commentators generally to be the power indicated by the great red dragon.',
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
          ref: 'DAR 518.2',
          by: 'Uriah Smith',
          text: 'And soon there was enough Protestant soil found in Switzerland, Germany, Holland, England, Norway, and Sweden, to swallow 519 up the flood of papal',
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
          ref: 'DAR 527.3',
          by: 'Uriah Smith',
          text: 'But the only remaining system which is exercising a controlling influence in the world to-day is Protestantism.',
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
          ref: 'DAR 601.3',
          by: 'Uriah Smith',
          text: 'But this conclusion, no Protestant, at least, will be willing to adopt.',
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
          ref: 'DAR 650.2',
          by: 'Uriah Smith',
          text: 'the beast, and the false prophet, or Paganism, Catholicism, and Protestantism.',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 653.4',
          by: 'Uriah Smith',
          text: 'of the world (the great city), Paganism, Catholicism, and relapsed Protestantism, seem to be set apart each to receive its appropriate doom.',
        },
        prophecy: {
          verse: 'Revelation 16:17',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 657.2',
          by: 'Uriah Smith',
          text: 'That this apostate woman, as presented in this chapter, is a symbol of the Roman Catholic Church, is generally believed by Protestants.',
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
          ref: 'DAR 665.1',
          by: 'Uriah Smith',
          text: 'It ended in a Protestant hierarchy, and swarms of dissenters.',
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
          ref: 'DAR 731.1',
          by: 'Uriah Smith',
          text: 'Pastors belonging to Protestant churches in France, Switzerland, Germany, and other continental countries, not only reject the fundamental doctrines of the faith, but also',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 26.2',
          by: 'S. N. Haskell',
          text: 'conversion of many who became leaders in the cause of Protestantism.',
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
          ref: 'SDP 46.1',
          by: 'S. N. Haskell',
          text: 'the heat of the furnace, the principles of God’s government-true Protestantism, as it would be called to-day,-were proclaimed before the nations of the earth.',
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
          ref: 'SDP 209.5',
          by: 'S. N. Haskell',
          text: 'remembered that when principles are referred to, such as republicanism, Protestantism, monarchy, papacy, liberty, or oppression, each has an application in man dealing with',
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
          ref: 'SDP 238.2',
          by: 'S. N. Haskell',
          text: 'in the eyes of the world; but the birth of Protestantism-the deliverance from the darkness of the Middle Ages-surpassed all others.',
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
          text: 'France, that nation of Europe which was a battlefield where Protestantism contended with the papacy, almost ceased to exist, so bitter was the struggle',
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
          ref: 'SSP 57.2',
          by: 'S. N. Haskell',
          text: 'centuries; it has also been the experience of each separate Protestant denomination, and it is a warning to all churches to the end of',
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
          ref: 'SSP 70.1',
          by: 'S. N. Haskell',
          text: 'The message to Sardis is addressed to Protestantism.',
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
          text: 'Protestantism thought itself free from the principles of the Dark Ages; but the plant was sturdy and long lived, and although Protestantism reared itself',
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
          ref: 'SSP 82.2',
          by: 'S. N. Haskell',
          text: 'Hitherto, all the Protestant churches opened their doors to receive the message; but when the Sabbath truth was proclaimed, the churches closed their doors',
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
          ref: 'SSP 128.2',
          by: 'S. N. Haskell',
          text: 'These two principles then came into existence under the names of Protestantism and democracy.',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'to the Mediterranean, and Germany sat at the feet of Protestant teachers.',
        },
        prophecy: {
          verse: 'Revelation 11:4',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 232.2',
          by: 'S. N. Haskell',
          text: 'it was believed that the nations of Europe would accept Protestantism instead of the papacy; notwithstanding bloody battles were fought for the cause of',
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
          ref: 'SSP 235.1',
          by: 'S. N. Haskell',
          text: 'When Germany refused full liberty, and clung to some forms of papal tyranny, Protestantism passed on to England.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 240.1',
          by: 'S. N. Haskell',
          text: 'The life of Protestantism is gone; the life of democracy is lost.',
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
          ref: 'SSP 254.1',
          by: 'S. N. Haskell',
          text: 'Again the living seed was sown, and Protestantism, was seen to be trees of the Lord’s own planting.',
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
          text: 'Paganism (the dragon), the papacy (the beast), and fallen Protestantism (the false prophet), join hands.',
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
          ref: 'SSP 308.1',
          by: 'S. N. Haskell',
          text: 'Protestantism repudiates its fundamental principles, the complete separation of church and state, and performs the works of the beast.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
    ],
    context:
      'The name Protestant comes from the protest of the Lutheran princes at the Diet of Speyer in 1529 against the order to enforce the Edict of Worms. Protestant churches, Lutheran, Reformed, Anglican and later Baptist, Methodist and others, prevailed in northern Germany, Scandinavia, the Netherlands, Britain and North America. In the nineteenth century the United States was overwhelmingly Protestant, and Protestant missions spread worldwide.',
    references: [
      {
        title: 'Protestantism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Protestantism',
        read: '2026-12-21',
        note: 'Backs the context of Protestantism, 1529 AD–1890 AD.',
      },
      {
        title: 'Protestantism',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Protestantism',
        read: '2026-12-21',
        note: 'Backs the context of Protestantism, 1529 AD–1890 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'english-martyrs',
    name: 'The English Protestant martyrs',
    kind: 'other',
    when: {
      from: {
        year: 1531,
        era: 'AD',
      },
      to: {
        year: 1556,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 739.2',
          by: 'Uriah Smith',
          text: 'Thomas Cranmer, the first Protestant archbishop of Canterbury, was born in 1489.',
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 117.1',
          by: 'S. N. Haskell',
          text: 'Such men as Huss and Jerome, Ridley, Cranmer, and Latimer, suffered for the Word of God.',
        },
        prophecy: {
          verse: 'Revelation 6',
          symbol: 'The seven seals',
          links: ['seven-seals'],
        },
        cites: 'Jerome',
      },
    ],
    context:
      "Thomas Bilney, an early Cambridge reformer, was burned in 1531 under Henry VIII. Under Mary I the leaders of the English Reformation died at the stake: John Rogers, editor of the Matthew Bible, was the first in February 1555; Bishop John Hooper at Gloucester; the preacher John Bradford at Smithfield; Bishops Hugh Latimer and Nicholas Ridley together at Oxford in October 1555; and Archbishop Thomas Cranmer, author of the Prayer Book, at Oxford in March 1556. John Foxe's Acts and Monuments of 1563, the Book of Martyrs, told their stories for generations of English readers.",
    references: [
      {
        title: 'Thomas Cranmer',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Thomas_Cranmer',
        read: '2026-12-21',
        note: 'Backs the context of The English Protestant martyrs, 1531 AD–1556 AD.',
      },
      {
        title: 'Oxford Martyrs',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Oxford_Martyrs',
        read: '2026-12-21',
        note: 'Backs the context of The English Protestant martyrs, 1531 AD–1556 AD.',
      },
      {
        title: 'John Rogers (Bible editor and martyr)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_Rogers_(Bible_editor_and_martyr)',
        read: '2026-12-21',
        note: 'Backs the context of The English Protestant martyrs, 1531 AD–1556 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'william-of-orange',
    name: 'William of Orange and the Dutch revolt',
    kind: 'person',
    when: {
      from: {
        year: 1533,
        era: 'AD',
      },
      to: {
        year: 1584,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 222.1',
          by: 'S. N. Haskell',
          text: 'at the Diet of Spires, and the same spirit characterized William of Orange in the Netherlands, and some of the English rulers; and the',
        },
        prophecy: {
          verse: 'Revelation 12',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
    ],
    context:
      'William of Orange, called the Silent, a great noble of the Netherlands under Philip II of Spain, led the revolt of the Dutch provinces against Spanish rule and the persecution of Protestants from 1568. He became a Calvinist and championed toleration. The northern provinces declared their independence of Philip in 1581, and William was assassinated at Delft in 1584 by a Catholic who sought the reward Philip had offered. The Dutch Republic became a refuge for persecuted believers, among them the English Pilgrims.',
    references: [
      {
        title: 'William the Silent',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/William_the_Silent',
        read: '2026-12-21',
        note: 'Backs the context of William of Orange and the Dutch revolt, 1533 AD–1584 AD.',
      },
      {
        title: "Eighty Years' War",
        source: "Wikipedia, https://en.wikipedia.org/wiki/Eighty_Years'_War",
        read: '2026-12-21',
        note: 'Backs the context of William of Orange and the Dutch revolt, 1533 AD–1584 AD.',
      },
      {
        title: 'William I prince of Orange',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/William-I-prince-of-Orange',
        read: '2026-12-21',
        note: 'Backs the context of William of Orange and the Dutch revolt, 1533 AD–1584 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'lady-jane-grey',
    name: 'Lady Jane Grey',
    kind: 'person',
    when: {
      from: {
        year: 1537,
        era: 'AD',
      },
      to: {
        year: 1554,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 739.2',
          by: 'Uriah Smith',
          text: 'the death of the latter, he joined the upholders of Lady Jane Grey, who was also a Protestant, and was accordingly sent to the',
        },
      },
    ],
    context:
      "Lady Jane Grey, a learned young Protestant and cousin of Edward VI, was proclaimed queen in July 1553 under Edward's will, but Mary Tudor's supporters prevailed within nine days. Jane was imprisoned and, after a rebellion in her favor, beheaded in February 1554 at sixteen. Her story was told by Protestant writers such as John Foxe as that of an innocent martyr.",
    references: [
      {
        title: 'Lady Jane Grey',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Lady_Jane_Grey',
        read: '2026-12-21',
        note: 'Backs the context of Lady Jane Grey, 1537 AD–1554 AD.',
      },
      {
        title: 'Lady Jane Grey',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Lady-Jane-Grey',
        read: '2026-12-21',
        note: 'Backs the context of Lady Jane Grey, 1537 AD–1554 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'jesuits',
    name: 'Jesuits',
    kind: 'founding',
    when: {
      from: {
        year: 1540,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.2',
          by: 'Uriah Smith',
          text: 'A million of poor Waldenses perished in France; nine hundred thousand orthodox Christians were slain in less than thirty years after the institution of the order of the Jesuits.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 71.1',
          by: 'S. N. Haskell',
          text: 'The return was largely due to the educational work of the Jesuits, who arose to counteract the teachings of the Reformers.',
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
          ref: 'SSP 197.2',
          by: 'S. N. Haskell',
          text: 'The organization of the order of Jesuits, in reality a papacy of the papacy, sent into the world a body of active workers, shrewd',
        },
        prophecy: {
          verse: 'Revelation 11:4',
          symbol: 'The two witnesses',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 200.1',
          by: 'S. N. Haskell',
          text: 'One cannot condemn the Jesuit teaching as wholly evil.',
        },
        prophecy: {
          verse: 'Revelation 11:7',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 203.1',
          by: 'S. N. Haskell',
          text: 'The Jesuits may not be responsible to-day for the trend which many public institutions are taking, but, MarginCome up hither.',
        },
        prophecy: {
          verse: 'Revelation 11:9',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
    ],
    context:
      'The Society of Jesus was founded by the Spanish soldier Ignatius of Loyola and approved by Pope Paul III in 1540. Bound by a vow of obedience to the pope, the Jesuits became the chief agents of the Counter-Reformation, through their colleges, missions in Asia and the Americas, and work as confessors to Catholic rulers. Accused of political intrigue, they were expelled from Portugal, France and Spain and suppressed by the pope in 1773, then restored in 1814.',
    references: [
      {
        title: 'Society of Jesus',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Society_of_Jesus',
        read: '2026-12-21',
        note: 'Backs the context of Jesuits, 1540 AD.',
      },
      {
        title: 'Ignatius of Loyola',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Ignatius_of_Loyola',
        read: '2026-12-21',
        note: 'Backs the context of Jesuits, 1540 AD.',
      },
      {
        title: 'Society of Jesus',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Society-of-Jesus',
        read: '2026-12-21',
        note: 'Backs the context of Jesuits, 1540 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'edward-vi',
    name: 'Edward VI',
    kind: 'reign',
    when: {
      from: {
        year: 1547,
        era: 'AD',
      },
      to: {
        year: 1553,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 739.2',
          by: 'Uriah Smith',
          text: 'churches, and so used his influence as a regent of Edward VI that the Reformation greatly prospered during the young monarch’s reign.',
        },
      },
    ],
    context:
      'Edward VI, son of Henry VIII, came to the throne at nine in 1547. Under his regents, and with Archbishop Cranmer, England became Protestant: the Book of Common Prayer was issued in 1549 and 1552 and images removed from churches. He died of illness at fifteen in 1553, and his attempt to leave the crown to Lady Jane Grey failed.',
    references: [
      {
        title: 'Edward VI of England',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Edward_VI_of_England',
        read: '2026-12-21',
        note: 'Backs the context of Edward VI, 1547 AD–1553 AD.',
      },
      {
        title: 'Edward VI',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Edward-VI',
        read: '2026-12-21',
        note: 'Backs the context of Edward VI, 1547 AD–1553 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'russia',
    name: 'Russia',
    kind: 'power',
    when: {
      from: {
        year: 1547,
        era: 'AD',
      },
      to: {
        year: 1917,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 276.1',
          by: 'Uriah Smith',
          text: 'A Turkish fleet soon appeared in the offing, which, with the Russian and English vessels then co-operating with them, constituted the “many ships” of the king of the north.',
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
          text: 'may mean that the Persians on the east, and the Russians on the north, will at some time greatly embarrass the Ottoman government.”',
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
          ref: 'DAR 282.2',
          by: 'Uriah Smith',
          text: 'And what are the facts? — In the war against France in 1798-1801, England and Russia assisted the sultan.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 444.2',
          by: 'Uriah Smith',
          text: 'The sudden conclusion of the Franco-German war of 1870 and the recent war between Turkey and Russia, may be cited as still later examples.',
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
          ref: 'DAR 485.3',
          by: 'Uriah Smith',
          text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria, and Prussia interposed, and determined on a settlement of the difficulty; for it',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 530.2',
          by: 'Uriah Smith',
          text: 'Russia has annexed 567,364 square miles; the United States, 1,968,009; France, 4,620; Prussia, 29,781; Sardinia, expanding into Italy, has increased by 83,041; the Indian',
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
          ref: 'DAR 595.2',
          by: 'Uriah Smith',
          text: 'Caspian; the Molokaners, a large body of Dissenters from the Russian Greek Church, residing on the shores of the Baltic — a very pious',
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
          ref: 'DAR 677.1',
          by: 'Uriah Smith',
          text: 'lost their lives, and the panic in which thousands of Russian peasants perished at the coronation of the czar, in the same year.',
        },
        prophecy: {
          verse: 'Revelation 18:14',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 735.3',
          by: 'Uriah Smith',
          text: 'body may now go by different names, as Nihilists in Russia, Communists in Germany, Anarchists and Monarchists in France, Fenians and Land-Leaguers in Ireland',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 247.2',
          by: 'S. N. Haskell',
          text: 'Even in his day Russia and France made friends, but the time had not yet come for the Turk to take his departure from',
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
          ref: 'SDP 247.3',
          by: 'S. N. Haskell',
          text: 'be precipitated, England and France came to the rescue, and Russia was bidden to stand back.',
        },
        prophecy: {
          verse: 'Daniel 11:41',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 8.1',
          by: 'S. N. Haskell',
          text: 'We speak of the British lion, the Russian bear, the American eagle; and every intelligent person understands what is meant, because nations themselves have',
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 177.1',
          by: 'S. N. Haskell',
          text: 'At this juncture, England, Austria, Prussia and Russia, combined in the demand that the pasha should confine himself to Syria and Egypt.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 60.2',
          by: 'James White',
          text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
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
          ref: 'PREX2 192.1',
          by: 'Josiah Litch',
          text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 118.3',
          by: 'Josiah Litch',
          text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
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
          ref: 'SOT1 315.2',
          by: 'Alexander Keith',
          text: 'the great dukes of Russia, the kings of Georgia and Armenia, the sultans of Iconium, and the emirs of Persia, were decided by the',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      'Russia grew from the principality of Moscow, whose rulers took the title of tsar in 1547, into the largest state in the world, stretching to the Pacific. From Peter the Great it was a European power, and from Catherine the Great it pushed south against the Ottoman empire toward the Black Sea, the Balkans and Constantinople, claiming to protect the Orthodox Christians of Turkey. The other powers, chiefly Britain, resisted this drive, the Eastern Question of the nineteenth century.',
    references: [
      {
        title: 'Russian Empire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Russian_Empire',
        read: '2026-12-21',
        note: 'Backs the context of Russia, 1547 AD–1917 AD.',
      },
      {
        title: 'Russia',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Russia',
        read: '2026-12-21',
        note: 'Backs the context of Russia, 1547 AD–1917 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'smithfield',
    name: 'Smithfield fires (Marian persecutions)',
    kind: 'other',
    when: {
      from: {
        year: 1555,
        era: 'AD',
      },
      to: {
        year: 1558,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.3',
          by: 'Uriah Smith',
          text: 'the ravages of the Duke of Alva, the fires of Smithfield, the tortures at Goa, — indeed, the whole history of the papacy may',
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
          ref: 'DAR 264.2',
          by: 'Uriah Smith',
          text: 'The bloody Queen Mary was a mortal enemy to the Protestant cause, and multitudes fell victims to her relentless persecutions.',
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
          ref: 'DAR 740.2',
          by: 'Uriah Smith',
          text: 'his zeal in aiding the Reformation, he was seized by Queen Mary, sent to Oxford to dispute with some of the popish bishops, and',
        },
      },
    ],
    context:
      "Under Mary I, who restored Catholicism in England after 1553, about 280 Protestants were burned for heresy between 1555 and 1558, many at Smithfield in London. Among them were the bishops Latimer and Ridley and Archbishop Cranmer, burned at Oxford. John Foxe's Book of Martyrs, published in 1563, made their stories known to generations of English readers, and the burnings shaped English Protestant feeling for centuries.",
    references: [
      {
        title: 'Marian persecutions',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Marian_persecutions',
        read: '2026-12-21',
        note: 'Backs the context of Smithfield fires (Marian persecutions), 1555 AD–1558 AD.',
      },
      {
        title: 'Smithfield, London',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Smithfield,_London',
        read: '2026-12-21',
        note: 'Backs the context of Smithfield fires (Marian persecutions), 1555 AD–1558 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'cateau-cambresis',
    name: 'Peace of Cateau-Cambrésis',
    kind: 'decree',
    when: {
      from: {
        year: 1559,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.3',
          by: 'Uriah Smith',
          text: 'of Charles V against the Protestants to the peace of Chateau Cambresis in 1559.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
        dated: {
          words: '1559',
          year: {
            year: 1559,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'The treaties signed at Cateau-Cambrésis in April 1559 ended the long wars between France and Spain over Italy, leaving Spain dominant there. Both kings, Henry II and Philip II, were then free to turn against Protestantism at home, and the treaty was followed by harsher persecution in France and the Netherlands and soon by the French Wars of Religion. Henry II died that July of a wound taken at a tournament held to celebrate the peace.',
    references: [
      {
        title: 'Peace of Cateau-Cambrésis',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Peace_of_Cateau-Cambr%C3%A9sis',
        read: '2026-12-21',
        note: 'Backs the context of Peace of Cateau-Cambrésis, 1559 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'goa-inquisition',
    name: 'Goa Inquisition',
    kind: 'other',
    when: {
      from: {
        year: 1560,
        era: 'AD',
      },
      to: {
        year: 1812,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.3',
          by: 'Uriah Smith',
          text: 'Duke of Alva, the fires of Smithfield, the tortures at Goa, — indeed, the whole history of the papacy may be appealed to in',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
    ],
    context:
      'The Portuguese set up an Inquisition at Goa, their capital in India, in 1560, chiefly against converted Hindus and Jews suspected of keeping their old faith and against Syrian Christians. It held autos-da-fé and was notorious for its prisons; the French physician Charles Dellon described his own imprisonment there in 1687. It was suppressed in 1774, restored, and finally abolished in 1812.',
    references: [
      {
        title: 'Goa Inquisition',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Goa_Inquisition',
        read: '2026-12-21',
        note: 'Backs the context of Goa Inquisition, 1560 AD–1812 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'huguenots',
    name: 'Huguenots',
    kind: 'power',
    when: {
      from: {
        year: 1560,
        era: 'AD',
      },
      to: {
        year: 1685,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.3',
          by: 'Uriah Smith',
          text: 'of Romanism; Fox’s Book of Martyrs; Charlotte Elizabeth’s Martyrology; The Wars of the Huguenots; The Great Red Dragon, by Anthony Gavin, formerly one of',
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
          ref: 'DAR 263.1',
          by: 'Uriah Smith',
          text: 'Prominent among these stand the Waldenses, Albigenses, Huguenots, etc.',
        },
        prophecy: {
          verse: 'Daniel 11:32',
          symbol: 'They that understand shall fall by the sword',
          links: ['little-horn-papal', '1260'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 501.1',
          by: 'Uriah Smith',
          text: 'A plot was laid in France to destroy all the pious Huguenots; and in one night (Aug.',
        },
        prophecy: {
          verse: 'Revelation 11:7',
          symbol: 'The beast from the bottomless pit and the witnesses slain',
          links: ['1260'],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 168.2',
          by: 'Josiah Litch',
          text: 'Witness the bloody transactions of St. Bartholomew’s eve, when in one night thirty thousand Huguenots were put to death.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
    ],
    context:
      "The Huguenots were the Protestants of France, Calvinists whose churches grew quickly in the 1550s among nobles and townsmen. From 1562 to 1598 France was torn by the Wars of Religion between them and the Catholic party, with the Massacre of St Bartholomew's Day in 1572 the worst slaughter. The Edict of Nantes in 1598 gave them toleration, but Louis XIV revoked it in 1685, and hundreds of thousands fled abroad.",
    references: [
      {
        title: 'Huguenots',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Huguenots',
        read: '2026-12-21',
        note: 'Backs the context of Huguenots, c. 1560 AD–1685 AD.',
      },
      {
        title: 'French Wars of Religion',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/French_Wars_of_Religion',
        read: '2026-12-21',
        note: 'Backs the context of Huguenots, c. 1560 AD–1685 AD.',
      },
      {
        title: 'Huguenot',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Huguenot',
        read: '2026-12-21',
        note: 'Backs the context of Huguenots, c. 1560 AD–1685 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'galileo',
    name: 'Galileo',
    kind: 'person',
    when: {
      from: {
        year: 1564,
        era: 'AD',
      },
      to: {
        year: 1642,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 117.1',
          by: 'S. N. Haskell',
          text: 'But there were others, such as Galileo, who were persecuted because they advocated principles, which, when weighed in the balances of him who sat',
        },
        prophecy: {
          verse: 'Revelation 6',
          symbol: 'The seven seals',
          links: ['seven-seals'],
        },
        cites: 'Jerome',
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 306.1',
          by: 'S. N. Haskell',
          text: 'Gallileo, who introduced the truth of astronomical discoveries into Italy, incurred the displeasure of Rome, and was pursued by the Inquisition.',
        },
        prophecy: {
          verse: 'Revelation 18',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
    ],
    context:
      "Galileo Galilei, professor at Padua, turned the new telescope to the sky in 1609-1610 and found the moons of Jupiter and the phases of Venus, evidence he used for Copernicus's teaching that the earth moves round the sun. In 1616 the church forbade that teaching, and after his Dialogue of 1632 the Roman Inquisition tried him in 1633, forced him to recant and kept him under house arrest at his villa near Florence until his death in 1642. The church lifted its ban on books teaching the earth's motion in 1758 and acknowledged its error over Galileo in 1992.",
    references: [
      {
        title: 'Galileo Galilei',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Galileo_Galilei',
        read: '2026-12-21',
        note: 'Backs the context of Galileo, 1564 AD–1642 AD.',
      },
      {
        title: 'Galileo affair',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Galileo_affair',
        read: '2026-12-21',
        note: 'Backs the context of Galileo, 1564 AD–1642 AD.',
      },
      {
        title: 'Galileo Galilei',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Galileo-Galilei',
        read: '2026-12-21',
        note: 'Backs the context of Galileo, 1564 AD–1642 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'duke-of-alva',
    name: 'Duke of Alba in the Netherlands',
    kind: 'other',
    when: {
      from: {
        year: 1567,
        era: 'AD',
      },
      to: {
        year: 1573,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 137.2',
          by: 'Uriah Smith',
          text: 'The Duke of Alva boasted of having put to death in the Netherlands thirty-six thousand by the hand of the common executioner during the space of a few years.',
        },
        prophecy: {
          verse: 'Daniel 7:23',
          symbol: 'The fourth beast and its horns',
          links: ['beast-fourth', 'ten-kingdoms', 'little-horn-papal'],
        },
      },
    ],
    context:
      'Fernando Álvarez de Toledo, Duke of Alba, was sent by Philip II of Spain in 1567 to put down unrest and Protestantism in the Netherlands. His Council of Troubles, called the Council of Blood, condemned over a thousand people to death and confiscated many estates, and he executed the counts Egmont and Horn. His severity and taxes drove the Dutch into open revolt, and he was recalled in 1573.',
    references: [
      {
        title: 'Fernando Álvarez de Toledo, 3rd Duke of Alba',
        source:
          'Wikipedia, https://en.wikipedia.org/wiki/Fernando_%C3%81lvarez_de_Toledo,_3rd_Duke_of_Alba',
        read: '2026-12-21',
        note: 'Backs the context of Duke of Alba in the Netherlands, 1567 AD–1573 AD.',
      },
      {
        title: 'Council of Troubles',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Council_of_Troubles',
        read: '2026-12-21',
        note: 'Backs the context of Duke of Alba in the Netherlands, 1567 AD–1573 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'st-bartholomew-1572',
    name: 'The massacre of St Bartholomew',
    kind: 'other',
    when: {
      from: {
        year: 1572,
        era: 'AD',
        date: '08-24',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 242.3',
          by: 'S. N. Haskell',
          text: 'The French Revolution of 1798, the Massacre of St. Bartholomew, and the Reign of Terror tell the dreadful story of destruction.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 168.2',
          by: 'Josiah Litch',
          text: 'Witness the bloody transactions of St. Bartholomew’s eve, when in one night thirty thousand Huguenots were put to death.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
    ],
    context:
      "On the night of 23-24 August 1572, during the celebrations in Paris for the marriage of the Protestant Henry of Navarre to the king's sister, the Huguenot leader Admiral Coligny and thousands of Protestants were killed by order of the court of Charles IX and his mother Catherine de' Medici. The killings spread to other cities, with perhaps ten thousand or more dead in France. Pope Gregory XIII had a Te Deum sung and a medal struck in thanks, and the massacre became for Protestants the symbol of papal persecution.",
    references: [
      {
        title: "St. Bartholomew's Day massacre",
        source: "Wikipedia, https://en.wikipedia.org/wiki/St._Bartholomew's_Day_massacre",
        read: '2026-12-21',
        note: 'Backs the context of The massacre of St Bartholomew, 1572 AD.',
      },
      {
        title: 'Massacre of Saint Bartholomews Day',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/event/Massacre-of-Saint-Bartholomews-Day',
        read: '2026-12-21',
        note: 'Backs the context of The massacre of St Bartholomew, 1572 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'jamestown-1607',
    name: 'Jamestown',
    kind: 'founding',
    when: {
      from: {
        year: 1607,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 536.4',
          by: 'Uriah Smith',
          text: 'Another permanent English settlement was made at Jamestown, Va., in 1607.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
        dated: {
          words: '1607',
          year: {
            year: 1607,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'Jamestown in Virginia, founded in May 1607 by the Virginia Company of London, was the first permanent English settlement in North America. After years of starvation and conflict with the Powhatan peoples, it survived through tobacco growing. The first elected assembly in English America met there in 1619, the year the first enslaved Africans were brought to Virginia.',
    references: [
      {
        title: 'Jamestown, Virginia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Jamestown,_Virginia',
        read: '2026-12-21',
        note: 'Backs the context of Jamestown, 1607 AD.',
      },
      {
        title: 'Jamestown Virginia',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Jamestown-Virginia',
        read: '2026-12-21',
        note: 'Backs the context of Jamestown, 1607 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'pilgrims-1620',
    name: 'The Pilgrims and the Mayflower',
    kind: 'founding',
    when: {
      from: {
        year: 1620,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 535.4',
          by: 'Uriah Smith',
          text: 'extract from an oration delivered by Edward Everett on the English exiles who founded this government, in which he says: —',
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
          ref: 'DAR 742.3',
          by: 'Uriah Smith',
          text: 'On Mary’s accession, he went to Frankfort and preached to the English exiles.',
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 235.1',
          by: 'S. N. Haskell',
          text: 'These were the things sought by the Pilgrim Fathers.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
    ],
    context:
      'The Pilgrims were English Separatists who, persecuted at home, fled to Leiden in Holland in 1609 and in 1620 sailed in the Mayflower to found Plymouth Colony in Massachusetts. They governed themselves under the Mayflower Compact. The Puritans who founded Massachusetts Bay from 1630 followed, seeking to build a commonwealth by their own church order, and in time New England became a byword for religious liberty, though its own laws punished dissenters.',
    references: [
      {
        title: 'Pilgrims (Plymouth Colony)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Pilgrims_(Plymouth_Colony)',
        read: '2026-12-21',
        note: 'Backs the context of The Pilgrims and the Mayflower, 1620 AD.',
      },
      {
        title: 'Mayflower',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Mayflower',
        read: '2026-12-21',
        note: 'Backs the context of The Pilgrims and the Mayflower, 1620 AD.',
      },
      {
        title: 'Pilgrim Fathers',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/topic/Pilgrim-Fathers',
        read: '2026-12-21',
        note: 'Backs the context of The Pilgrims and the Mayflower, 1620 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'bunyan',
    name: 'John Bunyan',
    kind: 'person',
    when: {
      from: {
        year: 1628,
        era: 'AD',
      },
      to: {
        year: 1688,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 337.1',
          by: 'Uriah Smith',
          text: 'So, doubtless, thought the persecutors of John Bunyan when they had shut him up in Bedford jail.',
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
          ref: 'DAR 742.4',
          by: 'Uriah Smith',
          text: 'John Bunyan, the most popular religious writer in the English language, was born in 1628.',
        },
      },
    ],
    context:
      "John Bunyan was a tinker and Baptist preacher of Bedford in England who, after the restoration of Charles II, was jailed for twelve years from 1660 for preaching without the Church of England's license. In prison and after he wrote Grace Abounding and The Pilgrim's Progress, published in 1678, which became one of the most read books in English. The Pilgrim's Progress was translated into many languages and was for centuries the most widely read English book after the Bible.",
    references: [
      {
        title: 'John Bunyan',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_Bunyan',
        read: '2026-12-21',
        note: 'Backs the context of John Bunyan, 1628 AD–1688 AD.',
      },
      {
        title: 'John Bunyan',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/John-Bunyan',
        read: '2026-12-21',
        note: 'Backs the context of John Bunyan, 1628 AD–1688 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'connecticut-1636',
    name: 'Thomas Hooker and Connecticut',
    kind: 'founding',
    when: {
      from: {
        year: 1636,
        era: 'AD',
      },
      to: {
        year: 1639,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 236.1',
          by: 'S. N. Haskell',
          text: 'Thomas Hooker, with his whole congregation, emigrated to the wilds of Connecticut for greater liberty; and as a result, the first written constitution ever',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
    ],
    context:
      'In 1636 the Puritan minister Thomas Hooker led his congregation from Newtown (Cambridge) in Massachusetts through the wilderness to found Hartford on the Connecticut River, wanting a broader suffrage than Massachusetts allowed. In a sermon of 1638 he taught that the foundation of authority is in the free consent of the people, and the Fundamental Orders adopted by the Connecticut towns in 1639 have been called the first written constitution of a self-governing people. Connecticut was later joined with the New Haven colony under a royal charter of 1662.',
    references: [
      {
        title: 'Thomas Hooker',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Thomas_Hooker',
        read: '2026-12-21',
        note: 'Backs the context of Thomas Hooker and Connecticut, 1636 AD–1639 AD.',
      },
      {
        title: 'Fundamental Orders of Connecticut',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Fundamental_Orders_of_Connecticut',
        read: '2026-12-21',
        note: 'Backs the context of Thomas Hooker and Connecticut, 1636 AD–1639 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'english-commonwealth',
    name: 'Puritans and the English Commonwealth',
    kind: 'power',
    when: {
      from: {
        year: 1642,
        era: 'AD',
      },
      to: {
        year: 1660,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 72.1',
          by: 'S. N. Haskell',
          text: 'The history of England was, for a time, a struggle between the papacy, and Protestantism under the name of Puritanism.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
      },
    ],
    context:
      "In England the Puritans sought to purify the Church of England of what they saw as the remnants of popery, and many suffered under Archbishop Laud in the 1630s. The civil war between Charles I and Parliament, beginning in 1642, ended in the king's execution in 1649 and a Commonwealth without a king, ruled from 1653 by Oliver Cromwell as Lord Protector, under which Protestant sects had wide toleration though Catholics and the Prayer Book were suppressed. After Cromwell's death the monarchy was restored in 1660 and the Church of England with it, and dissenters were again persecuted.",
    references: [
      {
        title: 'Commonwealth of England',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Commonwealth_of_England',
        read: '2026-12-21',
        note: 'Backs the context of Puritans and the English Commonwealth, 1642 AD–1660 AD.',
      },
      {
        title: 'Oliver Cromwell',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Oliver_Cromwell',
        read: '2026-12-21',
        note: 'Backs the context of Puritans and the English Commonwealth, 1642 AD–1660 AD.',
      },
      {
        title: 'Puritans',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Puritans',
        read: '2026-12-21',
        note: 'Backs the context of Puritans and the English Commonwealth, 1642 AD–1660 AD.',
      },
      {
        title: 'Oliver Cromwell',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Oliver-Cromwell',
        read: '2026-12-21',
        note: 'Backs the context of Puritans and the English Commonwealth, 1642 AD–1660 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'louis-xiv',
    name: 'Louis XIV',
    kind: 'reign',
    when: {
      from: {
        year: 1643,
        era: 'AD',
      },
      to: {
        year: 1715,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 66.2',
          by: 'Uriah Smith',
          text: 'Louis XVI tried it.',
        },
        prophecy: {
          verse: 'Daniel 2:43',
          symbol: 'The feet and toes of iron and clay',
          links: ['ten-kingdoms'],
        },
      },
    ],
    context:
      "Louis XIV, king of France for seventy-two years, made his court at Versailles the model of absolute monarchy. His wars to extend France's borders and to put his grandson on the throne of Spain led the other powers of Europe to unite against him, and they held him back. The France he left was the greatest power in Europe but deep in debt.",
    references: [
      {
        title: 'Louis XIV',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Louis_XIV',
        read: '2026-12-21',
        note: 'Backs the context of Louis XIV, 1643 AD–1715 AD.',
      },
      {
        title: 'Louis XIV king of France',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Louis-XIV-king-of-France',
        read: '2026-12-21',
        note: 'Backs the context of Louis XIV, 1643 AD–1715 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'quakers-puritans',
    name: 'Puritan persecution of Quakers and Baptists',
    kind: 'other',
    when: {
      from: {
        year: 1651,
        era: 'AD',
      },
      to: {
        year: 1661,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 555.1',
          by: 'Uriah Smith',
          text: 'Divers English Puritans oppose, against this point, that the observation of the first day is proved out of Scripture, where it is said, the first day of the week.',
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
          ref: 'DAR 605.1',
          by: 'Uriah Smith',
          text: 'Witness the hanging of Quakers and whipping of Baptists even by the Puritan fathers of New England, themselves fugitives from like oppression by the Church of England.',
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
          ref: 'SDP 239.1',
          by: 'S. N. Haskell',
          text: 'His followers, known as Lollards, were bitterly persecuted, but never wholly exterminated; and it is their descendants, who, as Puritans, brought Protestantism to America.',
        },
        prophecy: {
          verse: 'Daniel 11',
          symbol: 'The kings of the north and south',
          links: [],
        },
      },
    ],
    context:
      'The Puritan colony of Massachusetts Bay allowed no rival churches. In 1651 the Baptist Obadiah Holmes was publicly whipped in Boston for holding a meeting, and between 1659 and 1661 four Quakers, among them Mary Dyer, were hanged on Boston Common for returning after banishment. King Charles II stopped the executions in 1661.',
    references: [
      {
        title: 'Boston martyrs',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Boston_martyrs',
        read: '2026-12-21',
        note: 'Backs the context of Puritan persecution of Quakers and Baptists, 1651 AD–1661 AD.',
      },
      {
        title: 'Obadiah Holmes',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Obadiah_Holmes',
        read: '2026-12-21',
        note: 'Backs the context of Puritan persecution of Quakers and Baptists, 1651 AD–1661 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'south-african-colonies',
    name: 'The South African colonies',
    kind: 'founding',
    when: {
      from: {
        year: 1652,
        era: 'AD',
      },
      to: {
        year: 1897,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 128.2',
          by: 'S. N. Haskell',
          text: 'For this purpose God had already opened America and Southern Africa.',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
    ],
    context:
      'The Dutch East India Company planted a station at the Cape of Good Hope in 1652, and Dutch and French Huguenot settlers spread inland. Britain took the Cape in 1795 and again in 1806. Many of the Dutch-speaking Boers, resenting British rule and the end of slavery, went north in the Great Trek of the 1830s and founded their own republics, the Transvaal and the Orange Free State. The discovery of diamonds and gold from the 1860s drew in more settlers and sharpened the conflict with Britain.',
    references: [
      {
        title: 'Dutch Cape Colony',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Dutch_Cape_Colony',
        read: '2026-12-21',
        note: 'Backs the context of The South African colonies, 1652 AD–1897 AD.',
      },
      {
        title: 'Cape Colony',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Cape_Colony',
        read: '2026-12-21',
        note: 'Backs the context of The South African colonies, 1652 AD–1897 AD.',
      },
      {
        title: 'Great Trek',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Great_Trek',
        read: '2026-12-21',
        note: 'Backs the context of The South African colonies, 1652 AD–1897 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'peter-the-great',
    name: 'Peter the Great and the "will" ascribed to him',
    kind: 'reign',
    when: {
      from: {
        year: 1682,
        era: 'AD',
      },
      to: {
        year: 1725,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 285.1',
          by: 'Uriah Smith',
          text: 'This desire on the part of Russia has been cherished as a sacred legacy since the days of Peter the Great.',
        },
        prophecy: {
          verse: 'Daniel 11:45',
          symbol: 'The time of the end: the kings of the south and north',
          links: [],
        },
      },
    ],
    context:
      'Peter I of Russia became tsar as a boy in 1682, at first sharing the throne with his half-brother Ivan V under the regency of their sister Sophia; he took power himself in 1689 and ruled alone from Ivan\'s death in 1696 until his own death in 1725. He built a navy, won the Baltic coast from Sweden in the Great Northern War, founded St. Petersburg, took Azov from the Turks for a time, and turned Russia toward the sea and the West. The "last will and testament" that Smith quotes, with its articles telling his heirs to take Constantinople and the Indies and to set the powers of Europe against one another, is a forgery: it first appeared in print in France in 1812, in a book written to support Napoleon\'s war on Russia, and was reprinted through the 1800s whenever Russia moved toward Constantinople. Historians agree Peter left no such plan, though Russian rulers from Catherine the Great onward did press south against the Ottoman empire.',
    references: [
      {
        title: 'Peter the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Peter_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Peter the Great and the "will" ascribed to him, 1682 AD–1725 AD.',
      },
      {
        title: 'Testament of Peter the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Testament_of_Peter_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Peter the Great and the "will" ascribed to him, 1682 AD–1725 AD.',
      },
      {
        title: 'Peter I',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Peter-I',
        read: '2026-12-21',
        note: 'Backs the context of Peter the Great and the "will" ascribed to him, 1682 AD–1725 AD.',
      },
    ],
    differs: [
      {
        pioneer:
          'Smith has Peter become sole emperor of Russia in 1688, at sixteen, and reign thirty-seven years, to 1725, and he quotes the "will" as Peter\'s own.',
        reference:
          'Peter was crowned co-tsar in 1682, took power in 1689 and ruled alone from 1696; the "will" is a forgery first printed in France in 1812.',
      },
    ],
  },
  {
    id: 'prussia',
    name: 'Prussia',
    kind: 'power',
    when: {
      from: {
        year: 1701,
        era: 'AD',
      },
      to: {
        year: 1871,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 144.1',
          by: 'Uriah Smith',
          text: 'In the same year, France, by whose bayonets the pope was kept upon his throne, was crushed by Prussia, and the last prop was taken from under the papacy.',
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
          ref: 'DAR 282.2',
          by: 'Uriah Smith',
          text: 'In the war between Turkey and Egypt in 1838-1840, England, Russia, Austria, and Prussia intervened in behalf of Turkey.',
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
          ref: 'DAR 485.3',
          by: 'Uriah Smith',
          text: 'posture affairs stood, when, in 1840, England, Russia, Austria, and Prussia interposed, and determined on a settlement of the difficulty; for it was evident',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 530.2',
          by: 'Uriah Smith',
          text: 'annexed 567,364 square miles; the United States, 1,968,009; France, 4,620; Prussia, 29,781; Sardinia, expanding into Italy, has increased by 83,041; the Indian empire has',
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
          ref: 'DAR 603.4',
          by: 'Uriah Smith',
          text: 'and Greece; the Lutheran Church is the established church of Prussia, Holland, Sweden, Norway, and a part of the smaller German states; England has',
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
          ref: 'DAR 733.1',
          by: 'Uriah Smith',
          text: 'Count Cagliostro enabled Cardinal Rohan to sup with the deceased D’Alembert, with the king of Prussia, and with Voltaire, all dead some years before.',
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 131.1',
          by: 'S. N. Haskell',
          text: '“Prussia MarginRighteousness exalteth a nation: but sin is a reproach to any people.',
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
          ref: 'SSP 177.1',
          by: 'S. N. Haskell',
          text: 'At this juncture, England, Austria, Prussia and Russia, combined in the demand that the pasha should confine himself to Syria and Egypt.',
        },
        prophecy: {
          verse: 'Revelation 9',
          symbol: 'The fifth and sixth trumpets',
          links: ['trumpet-5', 'trumpet-6'],
        },
      },
      {
        quote: {
          work: 'sstr',
          ref: 'SSTR 61.2',
          by: 'James White',
          text: 'posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty, for it was evident',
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
          ref: 'PREX2 193.2',
          by: 'Josiah Litch',
          text: 'posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty; for it was evident',
        },
        prophecy: {
          verse: 'Revelation 9:18',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
      {
        quote: {
          work: 'apec',
          ref: 'APEC 121.3',
          by: 'Josiah Litch',
          text: 'The conference was composed of England, Russia, Austria, and Prussia, together with the Sultan’s ambassador.',
        },
        prophecy: {
          verse: 'Revelation 9:13',
          symbol: 'The sixth trumpet, the second woe',
          links: ['trumpet-6', 'woe-2', 'sixth-trumpet'],
        },
      },
    ],
    context:
      'Prussia, ruled by the Hohenzollern family from Berlin, became a kingdom in 1701 and a great power under Frederick the Great in the eighteenth century. Defeated by Napoleon in 1806, it rebuilt its army and helped win at Waterloo. Under Bismarck it beat Austria in 1866 and France in 1870-1871 and united Germany into an empire with the Prussian king as emperor.',
    references: [
      {
        title: 'Kingdom of Prussia',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Kingdom_of_Prussia',
        read: '2026-12-21',
        note: 'Backs the context of Prussia, 1701 AD–1871 AD.',
      },
      {
        title: 'Prussia',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Prussia',
        read: '2026-12-21',
        note: 'Backs the context of Prussia, 1701 AD–1871 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'wesley',
    name: 'John Wesley and Methodism',
    kind: 'person',
    when: {
      from: {
        year: 1703,
        era: 'AD',
      },
      to: {
        year: 1791,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 341.3',
          by: 'Uriah Smith',
          text: '(See translations of Whiting, Wesley, American Bible Union, and others.',
        },
        prophecy: {
          verse: 'Revelation 1:11',
          symbol: "John's vision on Patmos",
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 358.2',
          by: 'Uriah Smith',
          text: 'On the new name, Wesley very appropriately says: —',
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
          ref: 'DAR 387.1',
          by: 'Uriah Smith',
          text: 'Wesley speaks as follows concerning the four and twenty elders: “Clothed in white raiment.] This, and their golden crowns, show that they had already',
        },
        prophecy: {
          verse: 'Revelation 4:2',
          symbol: 'The throne in heaven',
          links: ['holy-place'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 389.2',
          by: 'Uriah Smith',
          text: 'They Rest Not. — “Oh! happy unrest!” beautifully exclaims John Wesley; and the theme of their constant worship is, “Holy, holy, holy, Lord God',
        },
        prophecy: {
          verse: 'Revelation 4:6',
          symbol: 'The throne in heaven',
          links: ['holy-place'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 391.3',
          by: 'Uriah Smith',
          text: 'On this point, Wesley remarks: —',
        },
        prophecy: {
          verse: 'Revelation 5:1',
          symbol: 'The sealed book and the Lamb',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 392.4',
          by: 'Uriah Smith',
          text: '“How far are they,” says Wesley, “from the temper of St. John, who inquire after anything rather than the contents of this book!”',
        },
        prophecy: {
          verse: 'Revelation 5:2',
          symbol: 'The sealed book and the Lamb',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 531.1',
          by: 'Uriah Smith',
          text: 'Mr. Wesley, in his notes on Revelation 14, written in 1754, says of the two-horned beast: —',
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
          ref: 'DAR 615.3',
          by: 'Uriah Smith',
          text: 'When the “Centenary Methodist Episcopal Church” was erected in Chicago, the Tribune, of that city, in its description of the building, made particular mention of the following features: —',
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
          ref: 'DAR 652.2',
          by: 'Uriah Smith',
          text: 'Mr. Wesley’s version of the New Testament reads: “And they gathered them together to the place which is called in the Hebrew Armageddon.”',
        },
        prophecy: {
          verse: 'Revelation 16:12',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 665.1',
          by: 'Uriah Smith',
          text: 'Methodism has attempted to reform all, but has reformed itself into many forms of Wesleyanism.',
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
          ref: 'DAR 743.1',
          by: 'Uriah Smith',
          text: 'John Wesley, the founder of Methodism, was born in 1703, and was educated at Oxford, becoming an eminent tutor in Lincoln College.',
        },
      },
    ],
    context:
      'John Wesley, an Anglican priest, after a conversion experience in 1738 began field preaching across Britain with his brother Charles and George Whitefield, organizing converts into societies. The Methodist movement grew into separate churches, especially in America, where by the 1840s the Methodists were the largest denomination. Wesley also made his own translation of the New Testament with notes in 1755.',
    references: [
      {
        title: 'John Wesley',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_Wesley',
        read: '2026-12-21',
        note: 'Backs the context of John Wesley and Methodism, 1703 AD–1791 AD.',
      },
      {
        title: 'Methodism',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Methodism',
        read: '2026-12-21',
        note: 'Backs the context of John Wesley and Methodism, 1703 AD–1791 AD.',
      },
      {
        title: 'John Wesley',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/John-Wesley',
        read: '2026-12-21',
        note: 'Backs the context of John Wesley and Methodism, 1703 AD–1791 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'whitefield',
    name: 'George Whitefield and John Fletcher',
    kind: 'person',
    when: {
      from: {
        year: 1714,
        era: 'AD',
      },
      to: {
        year: 1785,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 560.1',
          by: 'Uriah Smith',
          text: 'this day had the mark of the beast; then Luther, Whitefield, the Wesleys, and all who have done a good and noble work of',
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
          ref: 'DAR 743.2',
          by: 'Uriah Smith',
          text: 'George Whitefield, an English clergyman, born in 1714, was educated at Oxford, where he received the degree of B. A., and where he became',
        },
      },
    ],
    context:
      "George Whitefield, a friend of the Wesleys at Oxford, was the great open-air preacher of the eighteenth-century revival in Britain and in the American Great Awakening, crossing the Atlantic many times; he died at Newburyport, Massachusetts, in 1770. John Fletcher, a Swiss-born vicar of Madeley in Shropshire, was Wesley's saintly colleague and defender of his teaching, who died in 1785. Whitefield parted from Wesley over predestination but stayed his friend.",
    references: [
      {
        title: 'George Whitefield',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/George_Whitefield',
        read: '2026-12-21',
        note: 'Backs the context of George Whitefield and John Fletcher, 1714 AD–1785 AD.',
      },
      {
        title: 'John William Fletcher',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/John_William_Fletcher',
        read: '2026-12-21',
        note: 'Backs the context of George Whitefield and John Fletcher, 1714 AD–1785 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'paine-ingersoll',
    name: 'Thomas Paine and Robert Ingersoll',
    kind: 'person',
    when: {
      from: {
        year: 1737,
        era: 'AD',
      },
      to: {
        year: 1899,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 669.2',
          by: 'Uriah Smith',
          text: 'doing more for the cause of infidelity than all the Voltaires and Paines of a past age have done, or all the Ingersolls of',
        },
        prophecy: {
          verse: 'Revelation 18:1',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
    ],
    context:
      'Thomas Paine, the pamphleteer of the American Revolution, wrote The Age of Reason in 1794-1795 in France, a deist attack on the Bible that was widely read and denounced. A century later Robert Ingersoll, a lawyer and Republican orator, toured America lecturing against the Bible and Christianity, drawing great crowds as "the great agnostic" until his death in 1899. Both were read by Christian writers as signs of the spread of infidelity.',
    references: [
      {
        title: 'Thomas Paine',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Thomas_Paine',
        read: '2026-12-21',
        note: 'Backs the context of Thomas Paine and Robert Ingersoll, 1737 AD–1899 AD.',
      },
      {
        title: 'Robert G. Ingersoll',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Robert_G._Ingersoll',
        read: '2026-12-21',
        note: 'Backs the context of Thomas Paine and Robert Ingersoll, 1737 AD–1899 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'philosophes',
    name: 'Voltaire and the philosophers of France',
    kind: 'other',
    when: {
      from: {
        year: 1750,
        era: 'AD',
      },
      to: {
        year: 1789,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 265.1',
          by: 'Uriah Smith',
          text: 'Voltaire had sowed the seeds which bore their legitimate and baleful fruit.',
        },
        prophecy: {
          verse: 'Daniel 11:36',
          symbol: 'The king that does according to his will',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 730.5',
          by: 'Uriah Smith',
          text: 'Until now, the eighteenth century — the age of Voltaire — was regarded as the epoch of most decided infidelity; but how far does the present time surpass it in this respect!',
        },
      },
    ],
    context:
      "In eighteenth-century France a circle of writers, the philosophes, attacked the church and the privileges of the old order in the name of reason. Voltaire mocked revealed religion and campaigned against intolerance; Diderot and d'Alembert edited the Encyclopédie from 1751; Rousseau taught the sovereignty of the people and natural religion. Their ideas prepared the minds of the generation that made the Revolution.",
    references: [
      {
        title: 'Voltaire',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Voltaire',
        read: '2026-12-21',
        note: 'Backs the context of Voltaire and the philosophers of France, 1750 AD–1789 AD.',
      },
      {
        title: 'Encyclopédie',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Encyclop%C3%A9die',
        read: '2026-12-21',
        note: 'Backs the context of Voltaire and the philosophers of France, 1750 AD–1789 AD.',
      },
      {
        title: 'Jean-Jacques Rousseau',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Jean-Jacques_Rousseau',
        read: '2026-12-21',
        note: 'Backs the context of Voltaire and the philosophers of France, 1750 AD–1789 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'lisbon-1755',
    name: 'The Lisbon earthquake',
    kind: 'natural-sign',
    when: {
      from: {
        year: 1755,
        era: 'AD',
        date: '11-01',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 413.3',
          by: 'Uriah Smith',
          text: 'had opened the sixth seal, and, lo, there was a great earthquake; and the sun became black as sackcloth of hair, and the moon',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 504.1',
          by: 'Uriah Smith',
          text: 'And the same hour was there a great earthquake, and the tenth part of the city fell, and in the earthquake were slain of',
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
          ref: 'DAR 652.7',
          by: 'Uriah Smith',
          text: 'were voices, and thunders, and lightnings; and there was a great earthquake, such as was not since men were upon the earth, so mighty',
        },
        prophecy: {
          verse: 'Revelation 16:17',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 690.3',
          by: 'Uriah Smith',
          text: 'and mountains have been moved out of their places; the great earthquake has leveled to the earth the mightiest works of man; the seven',
        },
        prophecy: {
          verse: 'Revelation 20:1',
          symbol: 'The thousand years',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 120.1',
          by: 'S. N. Haskell',
          text: 'This doubtless refers to the earthquake of 1755, felt with greatest severity at Lisbon, Portugal, and known in history as the Lisbon earthquake.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 125.1',
          by: 'S. N. Haskell',
          text: 'Since 1755 the inhabitants of the earth have been living under the sixth seal.',
        },
        prophecy: {
          verse: 'Revelation 6:14',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
        dated: {
          words: '1755',
          year: {
            year: 1755,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 126.1',
          by: 'S. N. Haskell',
          text: 'We cannot lose ourselves; for the dates 1755, 1780, and 1833, are as clearly marked as the close of the twelve hundred and sixty',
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
          ref: 'SSP 286.1',
          by: 'S. N. Haskell',
          text: '“A great earthquake, such as was not since men were upon the earth,” shakes the earth to its very foundation.',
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
          ref: 'SSP 286.3',
          by: 'S. N. Haskell',
          text: 'were voices, and thunders, and lightnings; and there was a great earthquake, such as was not since men were upon the earth, so mighty',
        },
        prophecy: {
          verse: 'Revelation 16:18',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 321.2',
          by: 'S. N. Haskell',
          text: 'There is a great earthquake, the earth opens and reveals a lake of fire.',
        },
        prophecy: {
          verse: 'Revelation 19:13',
          symbol: 'The marriage supper and the rider on the white horse',
          links: [],
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 169.1',
          by: 'Josiah Litch',
          text: 'A tenth part of the city, the papal city, fell in the great earthquake.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
      {
        quote: {
          work: 'keith-signs',
          ref: 'SOT1 240.5',
          by: 'Alexander Keith',
          text: 'rich and fertile territory, which stretched along the coast from Tangier to Tripoli ; but their narrow limits were pressed and confined on either',
        },
        prophecy: {
          verse: 'Revelation 8',
          symbol: 'The seven trumpets',
          links: [],
        },
      },
    ],
    context:
      "On the morning of 1 November 1755, All Saints' Day, a great earthquake centred in the Atlantic southwest of Portugal destroyed most of Lisbon, then one of Europe's richest cities. Fires and a tsunami followed, and between thirty and fifty thousand people died in the city by modern estimates, older accounts giving far more. The shocks and waves were felt from North Africa, where Fez and Meknes suffered, to Madeira, Ireland, the lakes of Scotland and Scandinavia, and the West Indies. The disaster shook Europe's thinking: Voltaire wrote on it, and the Marquis of Pombal rebuilt Lisbon on a new plan.",
    references: [
      {
        title: '1755 Lisbon earthquake',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/1755_Lisbon_earthquake',
        read: '2026-12-21',
        note: 'Backs the context of The Lisbon earthquake, 1755 AD.',
      },
      {
        title: 'Lisbon earthquake of 1755',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/event/Lisbon-earthquake-of-1755',
        read: '2026-12-21',
        note: 'Backs the context of The Lisbon earthquake, 1755 AD.',
      },
    ],
    differs: [],
    landmark: 'lisbon-1755',
  },
  {
    id: 'catherine-crimea',
    name: 'Catherine the Great and the Crimea',
    kind: 'other',
    when: {
      from: {
        year: 1762,
        era: 'AD',
      },
      to: {
        year: 1796,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 285.5',
          by: 'Uriah Smith',
          text: '“In 1696, Peter the Great wrested the Sea of Azov from the Turks, and kept it.',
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
          ref: 'DAR 595.3',
          by: 'Uriah Smith',
          text: 'Egypt, on the shores of the Red Sea, Mesopotamia, the Crimea, Persia, Georgia, throughout the Ottoman empire, in Greece, Arabia, Toorkistan, Bokhara, 596 Afghanistan',
        },
        prophecy: {
          verse: 'Revelation 14:6',
          symbol: 'The first angel',
          links: ['first-angel'],
        },
        cites: 'Scott',
      },
    ],
    context:
      'Catherine II, empress of Russia from 1762 to 1796, fought two wars with the Ottoman empire. The treaty of Küçük Kaynarca in 1774 gave Russia a foothold on the Black Sea and a claim to protect the sultan\'s Orthodox subjects, and in 1783 she annexed the Crimea. Her "Greek project" dreamed of restoring a Christian empire at Constantinople under her grandson.',
    references: [
      {
        title: 'Catherine the Great',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Catherine_the_Great',
        read: '2026-12-21',
        note: 'Backs the context of Catherine the Great and the Crimea, 1762 AD–1796 AD.',
      },
      {
        title: 'Russian annexation of Crimea (1783)',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Russian_annexation_of_Crimea_(1783)',
        read: '2026-12-21',
        note: 'Backs the context of Catherine the Great and the Crimea, 1762 AD–1796 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'detroit-1762',
    name: 'Dark day at Detroit',
    kind: 'natural-sign',
    when: {
      from: {
        year: 1762,
        era: 'AD',
        date: '10-19',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 288.2',
          by: 'Uriah Smith',
          text: 'The Detroit Evening News of Feb 20, 1878, said: —',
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
          ref: 'DAR 421.4',
          by: 'Uriah Smith',
          text: 'The next most notable dark day, compared with that of 1780, was in 1762.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
        dated: {
          words: '1762',
          year: {
            year: 1762,
            era: 'AD',
          },
        },
      },
    ],
    context:
      "On 19 October 1762 an unusual darkness, thought by later writers to have come from forest-fire smoke, was recorded at Detroit and around it, then a British post newly taken from the French. Accounts of the eighteenth century tell of rain like sulphur-coloured water and of candles lit at midday. New England's dark day of 1780 was compared with it in later writings.",
    references: [
      {
        title: "New England's Dark Day",
        source: "Wikipedia, https://en.wikipedia.org/wiki/New_England's_Dark_Day",
        read: '2026-12-21',
        note: 'Backs the context of Dark day at Detroit, 1762 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'american-revolution',
    name: 'American independence',
    kind: 'founding',
    when: {
      from: {
        year: 1775,
        era: 'AD',
      },
      to: {
        year: 1783,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 420.2',
          by: 'Uriah Smith',
          text: 'regions of New England; westward to the farthest parts of Connecticut, and at Albany; to the southward, it was observed all along the seacoast',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 529.1',
          by: 'Uriah Smith',
          text: 'Governor Pownal, an English statesman, in 1780, while our Revolution was in progress, predicted that this country would become independent, and that a civilizing',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 120.1',
          by: 'S. N. Haskell',
          text: 'The persecuting power of the papacy was broken about 1776 a. d.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
        dated: {
          words: '1776 a. d.',
          year: {
            year: 1776,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 232.1',
          by: 'S. N. Haskell',
          text: 'public execution for conscience sake was in Seville, Spain, in 1776; and in 1798, the closing year of the forty and two months, Pope',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
        dated: {
          words: '1776',
          year: {
            year: 1776,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 243.2',
          by: 'S. N. Haskell',
          text: 'power and recognition, and the very principles of its own Declaration of Independence are overridden in dealing with subject provinces.',
        },
        prophecy: {
          verse: 'Revelation 13:16',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
    ],
    context:
      "The thirteen British colonies of North America rose against parliament's taxes, war broke out in 1775, and on 4 July 1776 Congress declared independence. The Articles of Confederation, adopted by Congress in 1777 and ratified in 1781, joined the states in a loose league. With French help the Americans won at Yorktown in 1781, and the Treaty of Paris of 1783 recognized the United States. In 1780 the former governor Thomas Pownall wrote in England that the new nation would grow into a great power.",
    references: [
      {
        title: 'American Revolution',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/American_Revolution',
        read: '2026-12-21',
        note: 'Backs the context of American independence, 1775 AD–1783 AD.',
      },
      {
        title: 'Articles of Confederation',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Articles_of_Confederation',
        read: '2026-12-21',
        note: 'Backs the context of American independence, 1775 AD–1783 AD.',
      },
      {
        title: 'American Revolution',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/American-Revolution',
        read: '2026-12-21',
        note: 'Backs the context of American independence, 1775 AD–1783 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'united-states',
    name: 'The United States',
    kind: 'power',
    when: {
      from: {
        year: 1776,
        era: 'AD',
      },
      to: {
        year: 1890,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 194.3',
          by: 'Uriah Smith',
          text: 'was designed to show the relation of Massachusetts to the United States, referred to nothing but Massachusetts.',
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
          ref: 'DAR 308.2',
          by: 'Uriah Smith',
          text: 'The manufacturers’ estimate for the output in 1896, in the United States alone, is three quarters of a million machines.',
        },
        prophecy: {
          verse: 'Daniel 12:4',
          symbol: 'Knowledge increased at the time of the end',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 424.1',
          by: 'Uriah Smith',
          text: '13th of November, 1833, the whole firmament, over all the United States, being then, for hours, in fiery commotion.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 528.1',
          by: 'Uriah Smith',
          text: 'A careful investigation has led to the conclusion that it does apply to Protestant America, or the government of the United States.',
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
          ref: 'DAR 593.2',
          by: 'Uriah Smith',
          text: 'This was called the “seventh-month movement,” and was more particularly confined to the United States and Canada.',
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
          ref: 'DAR 674.1',
          by: 'Uriah Smith',
          text: 'reference to the religious oppression to be developed in the United States by professed Christians.',
        },
        prophecy: {
          verse: 'Revelation 18:6',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 744.1',
          by: 'Uriah Smith',
          text: 'that invitations came from all the principal cities of the United States, as many as possible of which he answered; and a revival such',
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 81.1',
          by: 'S. N. Haskell',
          text: 'The history of England, the continental countries, and the United States today repeat the same story.',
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
          ref: 'SDP 244.1',
          by: 'S. N. Haskell',
          text: 'France had attempted to copy the Constitution of the United States, but the effect failed.',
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
          ref: 'SSP 70.1',
          by: 'S. N. Haskell',
          text: 'receive the Sardis message, it is particularly applicable in the United States, or at least, the United States becomes the center for the movement',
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
          ref: 'SSP 124.2',
          by: 'S. N. Haskell',
          text: '13th of November, 1833, the whole firmament, over all the United States, being then for hours in fiery commotion.',
        },
        prophecy: {
          verse: 'Revelation 6:13',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 128.2',
          by: 'S. N. Haskell',
          text: 'civil affairs,-blossomed and bore fruit in the Constitution of the United States.',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 222.2',
          by: 'S. N. Haskell',
          text: 'nations of Western Europe, together with the people of the United States, have the privilege of giving the last messages of the Gospel of',
        },
        prophecy: {
          verse: 'Revelation 12:16',
          symbol: 'The woman and the great red dragon',
          links: ['dragon'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 235.1',
          by: 'S. N. Haskell',
          text: 'final settlement; God reserved the territory, afterwards known as the United States of America, for the planting of downtrodden truth.',
        },
        prophecy: {
          verse: 'Revelation 13:11',
          symbol: 'The beast from the earth with two horns like a lamb',
          links: ['two-horned-beast', 'image-of-papacy'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 236.1',
          by: 'S. N. Haskell',
          text: 'the conscience of his fellow man; and it stands in the Union to-day as a monument of the struggle for religious liberty.',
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
          ref: 'SSP 308.1',
          by: 'S. N. Haskell',
          text: 'In the United States, the formation of the image to the beast, will place the unbounded resources of this country in the hands of the same power.',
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
          ref: 'SSP 321.2',
          by: 'S. N. Haskell',
          text: 'The beast in Europe and the false prophet in the United States, having blended their forces for the accomplishment of their one desire,-the destruction',
        },
        prophecy: {
          verse: 'Revelation 19:13',
          symbol: 'The marriage supper and the rider on the white horse',
          links: [],
        },
      },
    ],
    context:
      "The United States declared independence from Britain in 1776 and, under the Constitution of 1789, became a federal republic without a king or an established church. In the nineteenth century it grew from thirteen states on the Atlantic coast to a continental nation, through the Louisiana Purchase, the war with Mexico and settlement of the West, and its population rose from four million in 1790 to over sixty million by 1890. After the Civil War of 1861-1865 ended slavery, it became one of the world's great industrial powers.",
    references: [
      {
        title: 'United States',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/United_States',
        read: '2026-12-21',
        note: 'Backs the context of The United States, 1776 AD–1890 AD.',
      },
      {
        title: 'History of the United States (1789–1849)',
        source:
          'Wikipedia, https://en.wikipedia.org/wiki/History_of_the_United_States_(1789%E2%80%931849)',
        read: '2026-12-21',
        note: 'Backs the context of The United States, 1776 AD–1890 AD.',
      },
      {
        title: 'United States',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/United-States',
        read: '2026-12-21',
        note: 'Backs the context of The United States, 1776 AD–1890 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'cagliostro',
    name: 'Cagliostro and the occultists of Paris',
    kind: 'other',
    when: {
      from: {
        year: 1777,
        era: 'AD',
      },
      to: {
        year: 1789,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 733.1',
          by: 'Uriah Smith',
          text: 'Count Cagliostro enabled Cardinal Rohan to sup with the deceased D’Alembert, with the king of Prussia, and with Voltaire, all dead some years before.',
        },
      },
    ],
    context:
      'In the last years before the Revolution, Paris society was taken with wonder-workers: Franz Mesmer, who claimed to heal by animal magnetism from 1778, the adventurer Count Cagliostro, who held séances and founded an Egyptian freemasonry, and the legendary Count of Saint Germain. Cagliostro was caught up in the Affair of the Diamond Necklace of 1785, a fraud on Cardinal de Rohan that disgraced the queen; he was later imprisoned by the Roman Inquisition and died in 1795. Their success was taken by later writers as a sign of the credulity of an age that scorned the Bible.',
    references: [
      {
        title: 'Alessandro Cagliostro',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Alessandro_Cagliostro',
        read: '2026-12-21',
        note: 'Backs the context of Cagliostro and the occultists of Paris, 1777 AD–1789 AD.',
      },
      {
        title: 'Franz Mesmer',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Franz_Mesmer',
        read: '2026-12-21',
        note: 'Backs the context of Cagliostro and the occultists of Paris, 1777 AD–1789 AD.',
      },
      {
        title: 'Affair of the Diamond Necklace',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Affair_of_the_Diamond_Necklace',
        read: '2026-12-21',
        note: 'Backs the context of Cagliostro and the occultists of Paris, 1777 AD–1789 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'dark-day-1780',
    name: 'The dark day of May 19, 1780',
    kind: 'natural-sign',
    when: {
      from: {
        year: 1780,
        era: 'AD',
        date: '05-19',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 361.2',
          by: 'Uriah Smith',
          text: 'In 1780, eighteen years before the close of this period, the predicted signs in the sun and moon were fulfilled.',
        },
        prophecy: {
          verse: 'Revelation 2:18',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 413.3',
          by: 'Uriah Smith',
          text: 'the sun became black as sackcloth of hair, and the moon became as blood; 13.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'dar',
          ref: 'DAR 467.1',
          by: 'Uriah Smith',
          text: '‘She saw her glories star by star expire,’  till not even a single star remained, to glimmer on the vacant and dark night.”',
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
          ref: 'SSP 67.1',
          by: 'S. N. Haskell',
          text: 'In 1780 the sun was darkened.',
        },
        prophecy: {
          verse: 'Revelation 2:24',
          symbol: 'The church of Thyatira',
          links: ['seven-churches'],
        },
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 73.3',
          by: 'S. N. Haskell',
          text: 'The Constitution was adopted in 1789; the sun was darkened in 1780.',
        },
        prophecy: {
          verse: 'Revelation 3',
          symbol: 'The seven churches',
          links: ['seven-churches'],
        },
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 120.1',
          by: 'S. N. Haskell',
          text: 'This was to be followed by the darkening of the sun, and the moon, and the falling of the stars of heaven.',
        },
        prophecy: {
          verse: 'Revelation 6:12',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 123.1',
          by: 'S. N. Haskell',
          text: 'Amos witnesses to the fact that the night following the darkening of the sun, would be dark also.',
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
          ref: 'SSP 124.2',
          by: 'S. N. Haskell',
          text: '“The dark day of Northern America was one of those wonderful phenomena of nature which will always be read of with interest, but which',
        },
        prophecy: {
          verse: 'Revelation 6:13',
          symbol: 'The sixth seal: the signs in the sun, moon and stars',
          links: ['seven-seals'],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 128.1',
          by: 'S. N. Haskell',
          text: 'war in the past, as well as more than one dark day; but at a certain period of time, there should be a distress',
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
          ref: 'SSP 281.3',
          by: 'S. N. Haskell',
          text: 'Men scoffed when they heard that the darkening of the sun in 1780 was a token of the approaching day of God.',
        },
        prophecy: {
          verse: 'Revelation 16',
          symbol: 'The seven last plagues',
          links: ['woe-3'],
        },
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        quote: {
          work: 'psc',
          ref: 'PSC 161.1',
          by: 'Josiah Litch',
          text: 'Sackcloth signifies darkness, and is a fit emblem, 162 to represent the state of the Bible during the dark night of papal rule.',
        },
        prophecy: {
          verse: 'Revelation 11:15',
          symbol: 'The seventh trumpet',
          links: ['trumpet-7', 'woe-3'],
        },
      },
    ],
    context:
      'On 19 May 1780 an unusual darkness covered New England and parts of New York and Canada from mid-morning, so that candles were lit at noon, birds went to roost and many feared the day of judgment had come; the following night was also unusually dark, and the moon when seen looked red. In the Connecticut legislature Abraham Davenport refused to adjourn, a scene Whittier later put in verse. Modern study of tree rings traces the darkness chiefly to smoke from great forest fires in Ontario, combined with fog and cloud. A similar darkness was reported at Detroit on 19 October 1762.',
    references: [
      {
        title: "New England's Dark Day",
        source: "Wikipedia, https://en.wikipedia.org/wiki/New_England's_Dark_Day",
        read: '2026-12-21',
        note: 'Backs the context of The dark day of May 19, 1780, 1780 AD.',
      },
      {
        title: 'Dark Day',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/event/Dark-Day',
        read: '2026-12-21',
        note: 'Backs the context of The dark day of May 19, 1780, 1780 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'us-constitution',
    name: 'The Constitution and the Bill of Rights',
    kind: 'decree',
    when: {
      from: {
        year: 1787,
        era: 'AD',
      },
      to: {
        year: 1791,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        quote: {
          work: 'dar',
          ref: 'DAR 537.1',
          by: 'Uriah Smith',
          text: 'In 1787, the Constitution was framed, and ratified by the foregoing thirteen States; and on the 1st of March, 1789, it went into effect.',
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
          ref: 'DAR 673.2',
          by: 'Uriah Smith',
          text: 'queen; I shall see no sorrow; God is in the Constitution; the church is enthroned, and shall henceforth bear sway.',
        },
        prophecy: {
          verse: 'Revelation 18:6',
          symbol: 'Babylon fallen',
          links: [],
        },
      },
      {
        quote: {
          work: 'sdp',
          ref: 'SDP 244.1',
          by: 'S. N. Haskell',
          text: 'France had attempted to copy the Constitution of the United States, but the effect failed.',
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
          ref: 'SSP 73.3',
          by: 'S. N. Haskell',
          text: 'The Constitution of the United States was the first document ever granting complete freedom of worship, and placing in the hands of the people the sole power of the government.',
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
          ref: 'SSP 128.2',
          by: 'S. N. Haskell',
          text: 'of men in civil affairs,-blossomed and bore fruit in the Constitution of the United States.',
        },
        prophecy: {
          verse: 'Revelation 7:1',
          symbol: 'The sealing',
          links: [],
        },
      },
      {
        quote: {
          work: 'ssp',
          ref: 'SSP 237.1',
          by: 'S. N. Haskell',
          text: 'The Federal Convention, which convened in Philadelphia in the year 1787, was no common meeting; for from the work done by the men who',
        },
        prophecy: {
          verse: 'Revelation 13',
          symbol: 'The beast from the sea and the beast from the earth',
          links: [],
        },
      },
    ],
    context:
      'The Constitution of the United States was drawn up at Philadelphia in 1787 and took effect in 1789, setting up a federal republic with divided powers. Article VI forbade any religious test for federal office, and the First Amendment, ratified in 1791 with the rest of the Bill of Rights, forbade Congress to make any law respecting an establishment of religion or prohibiting its free exercise. It was the first national charter to separate church and state.',
    references: [
      {
        title: 'United States Constitution',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/United_States_Constitution',
        read: '2026-12-21',
        note: 'Backs the context of The Constitution and the Bill of Rights, 1787 AD–1791 AD.',
      },
      {
        title: 'First Amendment to the United States Constitution',
        source:
          'Wikipedia, https://en.wikipedia.org/wiki/First_Amendment_to_the_United_States_Constitution',
        read: '2026-12-21',
        note: 'Backs the context of The Constitution and the Bill of Rights, 1787 AD–1791 AD.',
      },
      {
        title: 'Constitution of the United States of America',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/topic/Constitution-of-the-United-States-of-America',
        read: '2026-12-21',
        note: 'Backs the context of The Constitution and the Bill of Rights, 1787 AD–1791 AD.',
      },
    ],
    differs: [],
  },
];
