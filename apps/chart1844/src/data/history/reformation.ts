import type { NamedRecord } from './schema.ts';

/** The records of history from the Reformation to the eve of the French Revolution. */
export const reformation: ReadonlyArray<NamedRecord> = [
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
        ref: 'DAR 518.2',
        names: 'Wittenberg',
        text: 'nailed his theses to the door of the church at Wittenberg; and the pen with which he wrote them, according to the symbolic dream',
      },
      {
        ref: 'DAR 741.3',
        names: 'indulgences',
        text: 'the pope issued his famous bull granting the sale of indulgences, Luther, who was then professor of divinity in the University of Wittenberg, was',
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
        ref: 'DAR 4.1',
        names: 'Reformers',
        text: 'used by such men as Tyndale, Luther, and all the Reformers, and furnishing the basis for every advance step which has thus far been',
      },
      {
        ref: 'DAR 263.5',
        names: 'Reformation',
        text: 'The great Reformation by Luther and his co-workers furnished the help here foretold.',
      },
      {
        ref: 'DAR 308.8',
        names: 'Reformation',
        text: 'It is in Christian lands, among Christian men, since the great Reformation.',
      },
      {
        ref: 'DAR 408.2',
        names: 'Reformers',
        text: 'A. D. 538, and extending to the time when the Reformers commenced their work of exposing the corruptions of the papal system.',
      },
      {
        ref: 'DAR 409.3',
        names: 'Reformation',
        text: 'the time covered by this seal would commence when the Reformation began to undermine the antichristian papal fabric, and restrain the persecuting power of',
      },
      {
        ref: 'DAR 413.1',
        names: 'Reformation',
        text: 'But the Reformation began its work.',
      },
      {
        ref: 'DAR 413.2',
        names: 'Reformation',
        text: 'The Little Season. — The cruel work of Romanism did not altogether cease, even after the work of the Reformation had become wide-spread and well established.',
      },
      {
        ref: 'DAR 425.2',
        names: 'Reformation',
        text: 'ended, the spirit of persecution had been restrained by the Reformation, and that tribulation of the church had ceased.',
      },
      {
        ref: 'DAR 428.3',
        names: 'Reformation',
        text: 'the Catholic power till restrained by the work of the Reformation.',
      },
      {
        ref: 'DAR 490.1',
        names: 'Luther and his coadjutors',
        text: 'Luther and his coadjutors did not preach it.',
      },
      {
        ref: 'DAR 518.2',
        names: 'The Reformation of the sixteenth century',
        text: 'The Reformation of the sixteenth century began its work.',
      },
      {
        ref: 'DAR 536.3',
        names: 'Reformation',
        text: 'A short time before the great Reformation in the days of Martin Luther, not four hundred years ago, this Western Hemisphere was discovered.',
      },
      {
        ref: 'DAR 588.1',
        names: 'Reformers',
        text: 'of the apostles; or, secondly, in the days of the Reformers; (2) that it is to be given in a future age; or (3)',
      },
      {
        ref: 'DAR 589.1',
        names: 'Reformation',
        text: 'the fulfillment of the message, till we come to the Reformation of the sixteenth century.',
      },
      {
        ref: 'DAR 593.2',
        names: 'Reformation',
        text: 'A religious wave swept over this country, and the nation was stirred as no people have been stirred since the opening of the great Reformation of the sixteenth century.',
      },
      {
        ref: 'DAR 664.1',
        names: 'reformers',
        text: 'the church from which they first withdrew as dissenters, or reformers.',
      },
      {
        ref: 'DAR 738.4',
        names: 'Reformation',
        text: 'Wycliffe, born about 1324, styled the “Morning Star of the Reformation,” was an English divine, whose piety and talents procured him one of the',
      },
      {
        ref: 'DAR 738.6',
        names: 'Reformation',
        text: 'On his return to Prague, he openly professed Wycliffe’s doctrines, and assisted Huss in the work of the Reformation.',
      },
      {
        ref: 'DAR 739.1',
        names: 'Reformation',
        text: 'Embracing the doctrines of the Reformation, he excited so much enmity among Romanists by his zeal and ability in expounding them, that he was compelled to seek refuge in Germany.',
      },
      {
        ref: 'DAR 739.2',
        names: 'Reformation',
        text: 'his influence as a regent of Edward VI that the Reformation greatly prospered during the young monarch’s reign.',
      },
      {
        ref: 'DAR 739.3',
        names: 'Reformation',
        text: 'Hugh Latimer, born about 1490, one of the chief promoters of the Reformation in England, was educated at Cambridge, receiving the degree -of master of arts.',
      },
      {
        ref: 'DAR 740.2',
        names: 'Reformation',
        text: 'For this, and for his zeal in aiding the Reformation, he was seized by Queen Mary, sent to Oxford to dispute with some of',
      },
      {
        ref: 'DAR 740.3',
        names: 'Reformation',
        text: 'of the Scriptures, he became a zealous advocate of the Reformation.',
      },
      {
        ref: 'DAR 741.1',
        names: 'Reformers',
        text: 'Eminent Reformers.',
      },
      {
        ref: 'DAR 741.3',
        names: 'reformers',
        text: 'Martin Luther, the greatest of reformers, was born in Saxony, in 1483.',
      },
      {
        ref: 'DAR 742.1',
        names: 'reformers',
        text: 'Ulric Zwingli, whose name in the annals of Protestant reformers ranks second only to that of Luther, was born in 1484.',
      },
      {
        ref: 'DAR 742.2',
        names: 'Reformation',
        text: 'He returned to Geneva after repeated solicitation, and was actively engaged as speaker and writer in the interests of the Reformation, until his death in 1564.',
        dated: {
          words: '1564',
          year: {
            year: 1564,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 742.3',
        names: 'Reformation',
        text: 'He returned to Scotland, where he died in 1572, after rendering the Reformation triumphant in his native land.',
      },
      {
        ref: 'SDP 26.2',
        names: 'Reformation',
        text: 'There were consecrated youth among the Waldenses who entered worldly universities, and, while gaining their education, scattered the seeds of the Reformation.',
      },
      {
        ref: 'SDP 172.2',
        names: 'Reformation',
        text: 'destruction of Jerusalem; forty years sealed the fate of the Reformation in Germany; and it was forty years from the preaching of the sealing',
      },
      {
        ref: 'SDP 239.1',
        names: 'Reformation',
        text: 'Wycliffe, called “the Morning Star of the Reformation,” in the fourteenth century, translated the Bible into English.',
      },
      {
        ref: 'SDP 239.3',
        names: 'Reformation',
        text: 'The Reformation marched on to victory.',
      },
      {
        ref: 'SDP 240.1',
        names: 'Reformation',
        text: 'quivered before the blow; and had each nation accepted the Reformation as it came to it, it would have been but a short time',
      },
      {
        ref: 'SDP 243.1',
        names: 'Reformation',
        text: 'The Reformation in Germany in the sixteenth century struck a deathblow to feudalism and the monarchy.',
      },
      {
        ref: 'SDP 243.2',
        names: 'Reformation',
        text: 'When the Reformation was rejected by France, the tyranny of the monarchy knew no bounds.',
      },
      {
        ref: 'SDP 243.3',
        names: 'Reformation',
        text: 'In America the principles of the Reformation',
      },
      {
        ref: 'SDP 245.2',
        names: 'Reformation',
        text: 'The establishment of the principles of the Reformation, as seen in the adoption of the Constitution of the United States, was the result of',
      },
      {
        ref: 'SDP 250.2',
        names: 'Reformers',
        text: 'the darkness scattered before the truth as proclaimed by the Reformers.',
      },
      {
        ref: 'SDP 252.1',
        names: 'Reformers',
        text: 'In the days of Luther and the Reformers the stream widened, and again the light flashed like streaks of lightning, piercing the darkness.',
      },
      {
        ref: 'SSP 67.1',
        names: 'Reformation',
        text: 'Many other truths, long hidden by the darkness, or buried under the traditions of the church, were brought forward in the early days of the Reformation.',
      },
      {
        ref: 'SSP 70.1',
        names: 'Reformation',
        text: 'The darkness was first broken when Wycliffe, “the morning star of the Reformation,” translated the Bible into the English language.',
      },
      {
        ref: 'SSP 71.1',
        names: 'Reformers',
        text: 'The return was largely due to the educational work of the Jesuits, who arose to counteract the teachings of the Reformers.',
      },
      {
        ref: 'SSP 73.3',
        names: 'sixteenth century',
        text: 'It was a world-wide wonder, not the work of any man, but the culmination of those principles born in Germany in the sixteenth century.',
      },
      {
        ref: 'SSP 86.2',
        names: 'sixteenth century',
        text: 'The light of the sixteenth century came from an opened Bible.',
      },
      {
        ref: 'SSP 120.1',
        names: 'Reformation',
        text: 'themselves endured imprisonment or persecution, when the light of the Reformation scattered the darkness, were bidden to look forward; for the morning star was',
      },
      {
        ref: 'SSP 128.2',
        names: 'Reformation',
        text: 'from the Dark Ages, two great principles born of the Reformation, and cutting short the persecuting power, finally made martyrdom impossible.',
      },
      {
        ref: 'SSP 132.1',
        names: 'Reformation',
        text: 'There was now an opportunity for the ripening of the principles of the Reformation.',
      },
      {
        ref: 'SSP 167.1',
        names: 'Reformation',
        text: 'the strength of the papacy at the dawn of the Reformation.',
      },
      {
        ref: 'SSP 172.2',
        names: 'Reformation',
        text: 'The fall shocked Europe; and the convulsions had not passed, before the light of the Reformation broke the',
      },
      {
        ref: 'SSP 197.2',
        names: 'Reformation',
        text: 'The Reformation removed the sackcloth from the two witnesses.',
      },
      {
        ref: 'SSP 201.1',
        names: 'Reformation',
        text: 'The Counter-Reformation, known as such by all historians, was felt throughout Europe; but France was unfortunate enough to have sown an abundance of seed',
      },
      {
        ref: 'SSP 201.2',
        names: 'Reformation',
        text: 'terrible example of the rejection of the principles of the Reformation.',
      },
      {
        ref: 'SSP 222.1',
        names: 'reformers',
        text: 'He raised up rulers who opposed the power of the papacy, and who espoused the cause of the reformers, and sheltered them from the anathemas hurled after them.',
      },
      {
        ref: 'SSP 222.2',
        names: 'Reformation',
        text: 'The power of the Reformation is still felt in the earth; and the nations of Western Europe, together with the people of the United',
      },
      {
        ref: 'SSP 232.1',
        names: 'Reformation',
        text: 'The light of the Reformation shone forth in the sixteenth century; the last public execution for conscience sake was in Seville, Spain, in 1776',
      },
      {
        ref: 'SSP 232.2',
        names: 'Reformation',
        text: 'deathblow had been dealt in the early days of the Reformation; although for a time it was believed that the nations of Europe would',
      },
      {
        ref: 'SSP 233.3',
        names: 'sixteenth century',
        text: 'The last half of the thirteenth chapter deals with the history from the sixteenth century to the end of time.',
      },
      {
        ref: 'SSP 234.1',
        names: 'Reformation',
        text: 'The Reformation, in which Luther played such an important part, was more far reaching in its results than its most sanguine advocates could imagine',
      },
      {
        ref: 'SSP 236.2',
        names: 'Reformation',
        text: 'of those who sought to follow the light of the Reformation.',
      },
      {
        ref: 'SSP 237.1',
        names: 'Reformation',
        text: 'The seed of the Reformation, having been planted in congenial soil, soon grew into a mighty tree, sheltering the oppressed of all nations.',
      },
      {
        ref: 'SSP 254.1',
        names: 'Reformation',
        text: 'The sixteenth century Reformation was a revival of truth.',
      },
      {
        ref: 'SSP 298.2',
        names: 'Reformation',
        text: 'Following the Reformation, when the whore was hated by the horns, the papacy was crushed; but in the last days the principles of paganism',
      },
      {
        ref: 'SSP 307.1',
        names: 'Reformation',
        text: 'To each of the kingdoms of Europe, the Reformation came as a light and deliverance; but to-day, without exception, those nations are returning their',
      },
      {
        ref: 'SOT1 324.2',
        names: 'sixteenth century',
        text: 'council of Nice, A D. 325; and afterwards in the sixteenth century, as is still denoted by the difference between old and new style.',
      },
      {
        ref: 'SOT1 355.2',
        names: 'Reformation',
        text: 'from the taking of Constantinople to the beginning of the Reformation ; and how lamentable is it still, notwithstanding the light of the nineteenth',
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
        ref: 'DAR 66.2',
        names: 'Charles V',
        text: 'Charles V tried it.',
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
        title: 'Charles V',
        source:
          'Encyclopaedia Britannica, https://www.britannica.com/biography/Charles-V-Holy-Roman-emperor',
        read: '2026-12-21',
        note: 'Backs the context of Charles V, 1519 AD–1556 AD, but for what it says of 1555, which the part read does not give.',
      },
    ],
    differs: [],
  },
  {
    id: 'cortez',
    name: 'Hernán Cortés conquers Mexico',
    kind: 'person',
    when: {
      from: {
        year: 1519,
        era: 'AD',
      },
      to: {
        year: 1547,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 535.2',
        names: 'Cortez',
        text: 'there Spain began her baneful and brilliant Western empire; thence Cortez departed for Mexico, De Soto for the Mississippi, Balboa for the Pacific, and',
      },
    ],
    context:
      'Hernán Cortés was the Spanish conquistador whose expedition brought down the Aztec Empire. He had gone from Spain to Hispaniola and then to Cuba, and in 1519 was chosen captain of the third expedition to the mainland, which he partly paid for himself. Through him large parts of what is now Mexico came under the king of Castile.',
    references: [
      {
        title: 'Hernán Cortés',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Hern%C3%A1n_Cort%C3%A9s',
        read: '2026-12-21',
        note: 'Backs the context of Hernán Cortés conquers Mexico, 1519 AD–1547 AD.',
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
        ref: 'SOT1 318.4',
        names: 'death of Soliman',
        text: 'years, is occupied from the elevation of Othman to the death of Soliman, by a race of warlike and active princes, who impressed their',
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
        ref: 'DAR 137.3',
        names: 'edict of Charles V',
        text: 'of heresy, within the space of thirty-eight years from the edict of Charles V against the Protestants to the peace of Chateau Cambresis in',
      },
      {
        ref: 'DAR 741.3',
        names: 'Diet of Worms',
        text: 'At the Diet of Worms he refused to retract, and soon spread his views throughout the kingdom by his writings.',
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
    id: 'pizarro',
    name: 'Francisco Pizarro conquers Peru',
    kind: 'person',
    when: {
      from: {
        year: 1529,
        era: 'AD',
      },
      to: {
        year: 1541,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 535.2',
        names: 'Pizarro',
        text: 'De Soto for the Mississippi, Balboa for the Pacific, and Pizarro for Peru.',
      },
    ],
    context:
      'Francisco Pizarro was the Spanish conquistador who brought down the Inca Empire. He had crossed the Isthmus of Panama with Balboa, and after two failed voyages to Peru he won leave from the crown of Castile in 1529 to conquer it. He found Peru in civil war, founded San Miguel de Piura and captured the emperor Atahualpa at Cajamarca.',
    references: [
      {
        title: 'Francisco Pizarro',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Francisco_Pizarro',
        read: '2026-12-21',
        note: 'Backs the context of Francisco Pizarro conquers Peru, 1529 AD–1541 AD.',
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
        ref: 'DAR 57.6',
        names: 'Protestants',
        text: 'Yet such an effort is made by some — by Romanists universally, and by such Protestants as still cling to Romish errors.',
      },
      {
        ref: 'DAR 125.3',
        names: 'Protestants',
        text: 'Witness the cruel persecutions of the Waldenses, the Albigenses, and Protestants in general, by the papal power.',
      },
      {
        ref: 'DAR 137.3',
        names: 'Protestants',
        text: 'thirty-eight years from the edict of Charles V against the Protestants to the peace of Chateau Cambresis in 1559.',
        dated: {
          words: '1559',
          year: {
            year: 1559,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 153.1',
        names: 'Protestants',
        text: 'avoid the application of the prophecy to themselves; and many Protestants follow them, in order to oppose the doctrine that the second advent of',
      },
      {
        ref: 'DAR 263.5',
        names: 'Protestant',
        text: 'The German states espoused the Protestant cause, protected the reformers, and restrained the work of persecution so furiously carried on by the papal church.',
      },
      {
        ref: 'DAR 264.2',
        names: 'Protestant',
        text: 'The religious state of that kingdom was fluctuating, it being sometimes under Protestant, and sometimes papal jurisdiction, according to the religion of the ruling house.',
      },
      {
        ref: 'DAR 511.3',
        names: 'Protestant',
        text: 'It is not, therefore, without the most conclusive reason that the Roman empire is considered by Protestant commentators generally to be the power indicated by the great red dragon.',
      },
      {
        ref: 'DAR 518.2',
        names: 'Protestant',
        text: 'And soon there was enough Protestant soil found in Switzerland, Germany, Holland, England, Norway, and Sweden, to swallow 519 up the flood of papal',
      },
      {
        ref: 'DAR 519.3',
        names: 'Protestantism',
        text: 'two-horned beast, our own government under the control of apostate Protestantism, which is the chief agent, as will hereafter appear, in making war upon',
      },
      {
        ref: 'DAR 527.3',
        names: 'Protestantism',
        text: 'But the only remaining system which is exercising a controlling influence in the world to-day is Protestantism.',
      },
      {
        ref: 'DAR 527.4',
        names: 'Protestantism',
        text: 'But Protestantism is the religion of nations which constitute the vanguard of the world in liberty, enlightenment, progress, and power.',
      },
      {
        ref: 'DAR 528.1',
        names: 'Protestantism',
        text: 'If, then, Protestantism is the religion to which we are to look, to what nationality, as the representative of that religion, does the prophecy have application?',
      },
      {
        ref: 'DAR 539.2',
        names: 'Protestant',
        text: 'A Protestant Nation. — The two-horned beast also symbolizes a government which is Protestant in religion, or which, at least, is a non-Catholic power.',
      },
      {
        ref: 'DAR 540.7',
        names: 'Protestant',
        text: 'That it must be Protestant in its religion.',
      },
      {
        ref: 'DAR 541.3',
        names: 'Protestant',
        text: 'And in the Protestant churches there is that which threatens to lead to equally serious evils.',
      },
      {
        ref: 'DAR 542.1',
        names: 'Protestant',
        text: 'The Protestant evangelical denominations have so tied up one another’s hands, and their own, that, between them all, a man cannot become a preacher',
      },
      {
        ref: 'DAR 545.2',
        names: 'Protestant',
        text: 'them, — doctors, lawyers, and clergymen in great numbers, a Protestant bishop, the learned and reverend president of a college, judges of our higher',
      },
      {
        ref: 'DAR 546.3',
        names: 'Protestant',
        text: 'Let the Protestant churches be clothed with power to define and punish heresy, to enforce their dogmas under the pains and penalties of the',
      },
      {
        ref: 'DAR 546.4',
        names: 'Protestant',
        text: 'harmony in all its departments in enforcing its dogmas, the Protestant church is so divided as to be unable to agree in regard to',
      },
      {
        ref: 'DAR 547.4',
        names: 'Protestant',
        text: '“Thus are the ministry of the evangelical Protestant denominations not only formed all the way up under a tremendous pressure of merely human fear',
      },
      {
        ref: 'DAR 555.1',
        names: 'Protestants',
        text: 'Sabbath of our Lord, and to be kept holy; you [Protestants], without any precept of Scripture, change it to the first day of the',
      },
      {
        ref: 'DAR 556.11',
        names: 'Protestants',
        text: 'the very act of changing the Sabbath into Sunday, which Protestants allow of; and therefore they fondly contradict themselves by keeping Sunday strictly, and',
      },
      {
        ref: 'DAR 556.14',
        names: 'Protestants',
        text: '(Catholic) Mirror, offered the following “challenge” 557 to all the Protestants of Ireland, — a challenge as well calculated for this latitude as that.',
      },
      {
        ref: 'DAR 557.1',
        names: 'Protestants',
        text: '“I do therefore solemnly challenge the Protestants of Ireland to prove, by plain texts of Scripture, these questions concerning the obligations of the Christian',
      },
      {
        ref: 'DAR 558.1',
        names: 'Protestant',
        text: 'And no truly enlightened Protestant will thank him; for if he succeeds, he only shows that the papacy has not done the work which',
      },
      {
        ref: 'DAR 564.6',
        names: 'Protestant',
        text: 'is neither ambiguous nor doubtful; it is simply that the Protestant Church shall become really established, as the Roman Catholic now is practically.',
      },
      {
        ref: 'DAR 572.1',
        names: 'Protestantism',
        text: 'would say to-day had she the power; and so apostatized Protestantism will say when it gets the power!',
      },
      {
        ref: 'DAR 601.3',
        names: 'Protestant',
        text: 'But this conclusion, no Protestant, at least, will be willing to adopt.',
      },
      {
        ref: 'DAR 604.1',
        names: 'Protestant',
        text: 'sad and faithful accuracy, 605 the great body of the Protestant churches as an important constituent part of this great Babylon.',
      },
      {
        ref: 'DAR 605.1',
        names: 'Protestant',
        text: 'A glance at some of the ways in which the Protestant church has deported herself will still further show this.',
      },
      {
        ref: 'DAR 605.2',
        names: 'Protestant',
        text: 'Yet how many in the Protestant church, in imitation of the Romish, adopt the title of “Reverend,” which in our version of the Scriptures',
      },
      {
        ref: 'DAR 606.2',
        names: 'Protestant',
        text: 'of this, look at the confusion that exists in the Protestant world, the many sectional walls that divide it up into a network of',
      },
      {
        ref: 'DAR 610.3',
        names: 'Protestant',
        text: 'Not so, however, with the Protestant branch of this great city.',
      },
      {
        ref: 'DAR 611.1',
        names: 'Protestant',
        text: 'therefore, till a change for the worse came over the Protestant world, and the truth, through which alone the path of progress lay, had',
      },
      {
        ref: 'DAR 611.2',
        names: 'Protestant',
        text: 'of the wrath of her fornication, would apply to the Protestant churches at the time in question.',
      },
      {
        ref: 'DAR 613.4',
        names: 'Protestant',
        text: 'had the facts before our minds, that, in general, the Protestant churches of our country, as such, were either apathetic or hostile to nearly',
      },
      {
        ref: 'DAR 619.1',
        names: 'Protestant',
        text: 'The message applies to the present generation; and now God’s people are to be looked for, certainly, in the Protestant organizations of Christendom.',
      },
      {
        ref: 'DAR 620.1',
        names: 'Protestant',
        text: 'Taking our stand just before the first message was introduced, we see the Protestant religious world sadly in need of reformation.',
      },
      {
        ref: 'DAR 650.2',
        names: 'Protestantism',
        text: 'the beast, and the false prophet, or Paganism, Catholicism, and Protestantism.',
      },
      {
        ref: 'DAR 653.4',
        names: 'Protestantism',
        text: 'of the world (the great city), Paganism, Catholicism, and relapsed Protestantism, seem to be set apart each to receive its appropriate doom.',
      },
      {
        ref: 'DAR 657.2',
        names: 'Protestants',
        text: 'That this apostate woman, as presented in this chapter, is a symbol of the Roman Catholic Church, is generally believed by Protestants.',
      },
      {
        ref: 'DAR 665.1',
        names: 'Protestant',
        text: 'It ended in a Protestant hierarchy, and swarms of dissenters.',
      },
      {
        ref: 'DAR 665.6',
        names: 'Protestants',
        text: 'Says the Golden Rule: “The Protestants are out-doing the popes in splendid, extravagant folly in church-building.',
      },
      {
        ref: 'DAR 731.1',
        names: 'Protestant',
        text: 'Pastors belonging to Protestant churches in France, Switzerland, Germany, and other continental countries, not only reject the fundamental doctrines of the faith, but also',
      },
      {
        ref: 'DAR 731.2',
        names: 'Protestant',
        text: 'Positivism; the masses becoming pervaded with these ideas, and even Protestant ministers denying the fundamental facts of the gospel, — these are the prominent',
      },
      {
        ref: 'DAR 732.2',
        names: 'Protestants',
        text: 'Besides these 800,000,000 heathen, there are 110,000,000 Mohammedans and 240,000,000 of other false systems of religion, leaving only 100,000,000 nominal Protestants.',
      },
      {
        ref: 'DAR 739.2',
        names: 'Protestant',
        text: 'Thomas Cranmer, the first Protestant archbishop of Canterbury, was born in 1489.',
      },
      {
        ref: 'DAR 740.1',
        names: 'Protestantism',
        text: 'Soon after, he was made chaplain to Edward VI, and became one of the most popular preachers of Protestantism in the kingdom.',
      },
      {
        ref: 'DAR 740.2',
        names: 'Protestantism',
        text: 'sermon warned the people of the evil that would befall Protestantism if Mary should come to the throne.',
      },
      {
        ref: 'DAR 741.3',
        names: 'Protestants',
        text: 'A decree being passed that the mass should be universally observed, a protest was issued by the reformed party, from which they received the name of Protestants.',
      },
      {
        ref: 'DAR 741.4',
        names: 'Protestant',
        text: 'His prudence aided the promulgation of Protestant doctrines greatly, as it guarded them from the abuses of intemperate zeal.',
      },
      {
        ref: 'DAR 742.1',
        names: 'Protestant',
        text: 'Ulric Zwingli, whose name in the annals of Protestant reformers ranks second only to that of Luther, was born in 1484.',
      },
      {
        ref: 'SDP 26.2',
        names: 'Protestantism',
        text: 'conversion of many who became leaders in the cause of Protestantism.',
      },
      {
        ref: 'SDP 46.1',
        names: 'Protestantism',
        text: 'the heat of the furnace, the principles of God’s government-true Protestantism, as it would be called to-day,-were proclaimed before the nations of the earth.',
      },
      {
        ref: 'SDP 209.5',
        names: 'Protestantism',
        text: 'remembered that when principles are referred to, such as republicanism, Protestantism, monarchy, papacy, liberty, or oppression, each has an application in man dealing with',
      },
      {
        ref: 'SDP 238.2',
        names: 'Protestantism',
        text: 'in the eyes of the world; but the birth of Protestantism-the deliverance from the darkness of the Middle Ages-surpassed all others.',
      },
      {
        ref: 'SDP 239.1',
        names: 'Protestantism',
        text: 'His followers, known as Lollards, were bitterly persecuted, but never wholly exterminated; and it is their descendants, who, as Puritans, brought Protestantism to America.',
      },
      {
        ref: 'SDP 239.3',
        names: 'Protestant',
        text: 'of Luther the German nation sat at the feet of Protestant teachers; so rapid was the work when the Word of God was opened',
      },
      {
        ref: 'SDP 243.1',
        names: 'Protestantism',
        text: 'France was the battle ground where papal tyranny wrestled with Protestantism and republicanism.',
      },
      {
        ref: 'SDP 250.2',
        names: 'Protestantism',
        text: 'France, that nation of Europe which was a battlefield where Protestantism contended with the papacy, almost ceased to exist, so bitter was the struggle',
      },
      {
        ref: 'SSP 57.2',
        names: 'Protestant',
        text: 'centuries; it has also been the experience of each separate Protestant denomination, and it is a warning to all churches to the end of',
      },
      {
        ref: 'SSP 70.1',
        names: 'Protestantism',
        text: 'The message to Sardis is addressed to Protestantism.',
      },
      {
        ref: 'SSP 71.1',
        names: 'Protestantism',
        text: 'Protestantism',
      },
      {
        ref: 'SSP 72.1',
        names: 'Protestantism',
        text: 'Upon these God placed “none other burden”; but as the light increased, Protestantism in its broadest sense, was offered to England.',
      },
      {
        ref: 'SSP 73.3',
        names: 'Protestantism',
        text: 'Nevertheless, America was destined to be the home of Protestantism; and gradually, the shackles of the Dark Ages were dropped off, and the equal rights of mankind were acknowledged.',
      },
      {
        ref: 'SSP 75.1',
        names: 'Protestantism',
        text: 'priding itself upon what great things had been done by Protestantism, this church had allowed the very principles of the papacy to twine about',
      },
      {
        ref: 'SSP 75.2',
        names: 'Protestantism',
        text: 'Protestantism thought itself free from the principles of the Dark Ages; but the plant was sturdy and long lived, and although Protestantism reared itself',
      },
      {
        ref: 'SSP 82.2',
        names: 'Protestant',
        text: 'Hitherto, all the Protestant churches opened their doors to receive the message; but when the Sabbath truth was proclaimed, the churches closed their doors',
      },
      {
        ref: 'SSP 86.2',
        names: 'Protestantism',
        text: 'the light; so in the days when the principles of Protestantism are again disregarded, this time by the daughters of Babylon, a separation is',
      },
      {
        ref: 'SSP 128.2',
        names: 'Protestantism',
        text: 'These two principles then came into existence under the names of Protestantism and democracy.',
      },
      {
        ref: 'SSP 197.2',
        names: 'Protestant',
        text: 'to the Mediterranean, and Germany sat at the feet of Protestant teachers.',
      },
      {
        ref: 'SSP 232.2',
        names: 'Protestantism',
        text: 'it was believed that the nations of Europe would accept Protestantism instead of the papacy; notwithstanding bloody battles were fought for the cause of',
      },
      {
        ref: 'SSP 235.1',
        names: 'Protestantism',
        text: 'When Germany refused full liberty, and clung to some forms of papal tyranny, Protestantism passed on to England.',
      },
      {
        ref: 'SSP 236.1',
        names: 'Protestantism',
        text: 'On the bleak New England shores, principles of Protestantism and republicanism struggled for existence.',
      },
      {
        ref: 'SSP 237.1',
        names: 'Protestantism',
        text: 'two horns represent the two foundation principles of the government, Protestantism and republicanism.',
      },
      {
        ref: 'SSP 239.1',
        names: 'Protestantism',
        text: 'A government by the people, for successful management requires a constituency educated in the principles of both Protestantism and republicanism.',
      },
      {
        ref: 'SSP 240.1',
        names: 'Protestantism',
        text: 'The life of Protestantism is gone; the life of democracy is lost.',
      },
      {
        ref: 'SSP 241.1',
        names: 'Protestantism',
        text: 'America is the home of Protestantism, but her churches to-day are Protestant only in name.',
      },
      {
        ref: 'SSP 241.2',
        names: 'Protestants',
        text: 'These two characteristics belong to all true Protestants, and are presented to Protestant denominations for their acceptance or rejection.',
      },
      {
        ref: 'SSP 254.1',
        names: 'Protestantism',
        text: 'Again the living seed was sown, and Protestantism, was seen to be trees of the Lord’s own planting.',
      },
      {
        ref: 'SSP 283.2',
        names: 'Protestantism',
        text: 'Paganism (the dragon), the papacy (the beast), and fallen Protestantism (the false prophet), join hands.',
      },
      {
        ref: 'SSP 288.3',
        names: 'Protestantism',
        text: 'God in her threefold nature, as paganism, papacy, and apostate Protestantism, and is made to drink of the wine of the wrath of God.',
      },
      {
        ref: 'SSP 308.1',
        names: 'Protestantism',
        text: 'Protestantism repudiates its fundamental principles, the complete separation of church and state, and performs the works of the beast.',
      },
      {
        ref: 'SSP 308.2',
        names: 'Protestant',
        text: 'The Protestant churches, once simple in habits and customs, now bid for the most popular minister, pay high prices for pews, listen to paid',
      },
    ],
    context:
      'The name Protestant comes from the protest of the Lutheran princes at the Diet of Speyer in 1529 against the order to enforce the Edict of Worms. Protestant churches, Lutheran, Reformed, Anglican and later Baptist, Methodist and others, prevailed in northern Germany, Denmark, Norway, Sweden, the Netherlands, Britain and North America. In the nineteenth century the United States was overwhelmingly Protestant, and Protestant missions spread worldwide.',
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
        ref: 'SSP 222.1',
        names: 'Diet of Spires',
        text: 'This was especially true among the German princes at the Diet of Spires, and the same spirit characterized William of Orange in the Netherlands',
      },
      {
        ref: 'SSP 234.1',
        names: 'Diet of Spires',
        text: 'The protest of the princes of Germany at the Diet of Spires, was like a pebble thrown into a lake; a wave was started',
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
        ref: 'DAR 605.1',
        names: 'burning',
        text: 'Witness the burning of Michael Servetus by the Protestants of Geneva with John Calvin at their head.',
      },
      {
        ref: 'DAR 739.2',
        names: 'Cranmer',
        text: 'Thomas Cranmer, the first Protestant archbishop of Canterbury, was born in 1489.',
      },
      {
        ref: 'DAR 739.3',
        names: 'Ridley',
        text: 'Here he argued with unusual clearness and simplicity, but was condemned and burned at the same stake with Ridley, 1555.',
        dated: {
          words: '1555',
          year: {
            year: 1555,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 740.1',
        names: 'John Bradford',
        text: 'John Bradford was born in the first part of the reign of Henry VIII.',
      },
      {
        ref: 'DAR 740.2',
        names: 'Latimer',
        text: 'bishops, and on his refusing to recant, was burned with Latimer, 1555.',
        dated: {
          words: '1555',
          year: {
            year: 1555,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 740.3',
        names: 'Hooper',
        text: 'John Hooper was born about 1495, and was educated at Oxford.',
      },
      {
        ref: 'DAR 740.4',
        names: 'John Rogers',
        text: 'John Rogers, the first of the many who were martyred during Queen Mary’s reign, was born about 1500.',
      },
      {
        ref: 'SSP 117.1',
        names: 'Ridley',
        text: 'Such men as Huss and Jerome, Ridley, Cranmer, and Latimer, suffered for the Word of God.',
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
      {
        title: 'Thomas_Bilney',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Thomas_Bilney',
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
        ref: 'SSP 222.1',
        names: 'William of Orange',
        text: 'at the Diet of Spires, and the same spirit characterized William of Orange in the Netherlands, and some of the English rulers; and the',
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
        ref: 'DAR 739.2',
        names: 'Lady Jane Grey',
        text: 'the death of the latter, he joined the upholders of Lady Jane Grey, who was also a Protestant, and was accordingly sent to the',
      },
      {
        ref: 'DAR 740.2',
        names: 'Lady Jane Grey',
        text: 'On the decease of Edward, he embraced the cause of Lady Jane Grey, and in a sermon warned the people of the evil that',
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
    id: 'de-soto',
    name: 'Hernando de Soto reaches the Mississippi',
    kind: 'person',
    when: {
      from: {
        year: 1539,
        era: 'AD',
      },
      to: {
        year: 1542,
        era: 'AD',
      },
      circa: true,
    },
    mentions: [
      {
        ref: 'DAR 535.2',
        names: 'De Soto',
        text: 'baneful and brilliant Western empire; thence Cortez departed for Mexico, De Soto for the Mississippi, Balboa for the Pacific, and Pizarro for Peru.',
      },
    ],
    context:
      'Hernando de Soto was a Spanish explorer who had taken part in the conquest of Peru. From 1539 he led an expedition through what is now the southeastern United States. His company reached and crossed the Mississippi, and he died beside that river in 1542.',
    references: [
      {
        title: 'Hernando de Soto',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Hernando_de_Soto',
        read: '2026-12-21',
        note: 'Backs the context of Hernando de Soto reaches the Mississippi, c. 1539 AD–1542 AD.',
      },
      {
        title: 'Hernando de Soto',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/biography/Hernando-de-Soto',
        read: '2026-12-21',
        note: 'Backs the context of Hernando de Soto reaches the Mississippi, c. 1539 AD–1542 AD.',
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
        ref: 'DAR 137.2',
        names: 'Jesuits',
        text: 'A million of poor Waldenses perished in France; nine hundred thousand orthodox Christians were slain in less than thirty years after the institution of the order of the Jesuits.',
      },
      {
        ref: 'DAR 137.3',
        names: 'Jesuits',
        text: 'From the beginning of the order of Jesuits in the year 1540 to 1580, nine hundred thousand were destroyed.',
        dated: {
          words: '1540',
          year: {
            year: 1540,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 71.1',
        names: 'Jesuits',
        text: 'The return was largely due to the educational work of the Jesuits, who arose to counteract the teachings of the Reformers.',
      },
      {
        ref: 'SSP 78.1',
        names: 'Jesuit',
        text: 'South America heard of Christ’s soon coming from the pen of Lacunza, formerly a Spanish Jesuit.',
      },
      {
        ref: 'SSP 197.2',
        names: 'Jesuits',
        text: 'The organization of the order of Jesuits, in reality a papacy of the papacy, sent into the world a body of active workers, shrewd, well educated, and armed with',
      },
      {
        ref: 'SSP 200.1',
        names: 'Jesuit',
        text: 'One cannot condemn the Jesuit teaching as wholly evil.',
      },
      {
        ref: 'SSP 203.1',
        names: 'Jesuits',
        text: 'The Jesuits may not be responsible to-day for the trend which many public institutions are taking, but',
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
        ref: 'DAR 739.2',
        names: 'Edward VI',
        text: 'churches, and so used his influence as a regent of Edward VI that the Reformation greatly prospered during the young monarch’s reign.',
      },
      {
        ref: 'DAR 739.3',
        names: 'Edward VI',
        text: 'He was released by Edward VI, but refused to be restored to his diocese, and remained with Cranmer, assisting in the Reformation.',
      },
      {
        ref: 'DAR 740.1',
        names: 'Edward VI',
        text: 'Soon after, he was made chaplain to Edward VI, and became one of the most popular preachers of Protestantism in the kingdom.',
      },
      {
        ref: 'DAR 740.2',
        names: 'Edward VI',
        text: 'In the reign of Edward VI, he was nominated to the see of Rochester, and finally to the bishopric of London.',
      },
      {
        ref: 'DAR 740.3',
        names: 'Edward VI',
        text: 'to instruct the masses, laboring so successfully that the king, Edward VI, requested him to remain in London to further the Reformation, and created',
      },
      {
        ref: 'DAR 740.4',
        names: 'Edward VI',
        text: 'he became pastor of a Dutch congregation; but when 741 Edward VI came to the throne, he was invited home, and made prebendary and',
      },
      {
        ref: 'DAR 742.3',
        names: 'Edward VI',
        text: 'After his liberation, he went to England, and was made chaplain to Edward VI, having refused a bishopric.',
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
        ref: 'DAR 276.1',
        names: 'Russian',
        text: 'A Turkish fleet soon appeared in the offing, which, with the Russian and English vessels then co-operating with them, constituted the “many ships” of the king of the north.',
      },
      {
        ref: 'DAR 281.1',
        names: 'Russians',
        text: 'may mean that the Persians on the east, and the Russians on the north, will at some time greatly embarrass the Ottoman government.”',
      },
      {
        ref: 'DAR 281.2',
        names: 'Russians',
        text: 'powers he mentions, the Persians on the east and the Russians on the north, were the ones which instigated that conflict.',
      },
      {
        ref: 'DAR 282.2',
        names: 'Russia',
        text: 'And what are the facts? — In the war against France in 1798-1801, England and Russia assisted the sultan.',
        dated: {
          words: '1798',
          year: {
            year: 1798,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 283.2',
        names: 'Russia',
        text: 'Some years since, a correspondent of the New York Tribune, writing from the East, said: “Russia is arming to the teeth',
      },
      {
        ref: 'DAR 283.3',
        names: 'Russia',
        text: 'What is Russia going to do?',
      },
      {
        ref: 'DAR 284.1',
        names: 'Russia',
        text: 'Prussia, another party, was too much in sympathy with Russia to interfere with her movements against the Turk.',
      },
      {
        ref: 'DAR 284.2',
        names: 'Russia',
        text: 'Russia then saw that her opportunity had come.',
      },
      {
        ref: 'DAR 284.3',
        names: 'Russia',
        text: 'The ostensible reason urged by Russia for her movements in this direction, was, that she might have a sea front and harbors in a',
      },
      {
        ref: 'DAR 285.1',
        names: 'Russia',
        text: 'This desire on the part of Russia has been cherished as a sacred legacy since the days of Peter the Great.',
      },
      {
        ref: 'DAR 285.4',
        names: 'Russian',
        text: 'The following facts in Russian history will show how persistently this line of policy has been followed: —',
      },
      {
        ref: 'DAR 285.5',
        names: 'Russia',
        text: 'This was no doubt a severe repulse to Russia, but it did not extinguish the designs upon the Ottoman power, nor did it contribute',
      },
      {
        ref: 'DAR 286.1',
        names: 'Russia',
        text: 'Napoleon Bonaparte well understood the designs of Russia, and the importance of her contemplated movements.',
      },
      {
        ref: 'DAR 286.2',
        names: 'Russia',
        text: '“In the course of a few years, Russia will have Constantinople, part of Turkey, and all of Greece.',
      },
      {
        ref: 'DAR 287.1',
        names: 'Russia',
        text: 'the European powers gains permanent possession of that point, as Russia desires to do, that power will be able to dictate terms to the',
      },
      {
        ref: 'DAR 287.2',
        names: 'Russia',
        text: 'When Russia, in 1870, announced her intention to disregard the treaty of 1856, the other powers, though incapable of doing anything, nevertheless, as was',
      },
      {
        ref: 'DAR 287.3',
        names: 'Muscovite',
        text: '“It is quite evident that, as far as directing or controlling the action of the Muscovite government is concerned, the congress is little better than a farce.',
      },
      {
        ref: 'DAR 288.1',
        names: 'Russia',
        text: 'On the 24th of April in that year, Russia declared war against Turkey, ostensibly to defend the Christians against the inhuman barbarity of the',
      },
      {
        ref: 'DAR 288.3',
        names: 'Russian',
        text: 'repairs of the month of the Danube, the reimbursement of Russian capital invested in Turkish securities, the indemnity to Russian subjects in Constantinople for',
      },
      {
        ref: 'DAR 289.1',
        names: 'Russia',
        text: 'It makes Russia a preferred creditor of the bankrupt Porte, with the additional advantage of being assignee in possession, leaving creditors with prior claims out in the cold.”',
      },
      {
        ref: 'DAR 289.3',
        names: 'Russia',
        text: 'Bosnia has gone under the protection of Austria, as Roumania did under that of Russia in 1829.',
        dated: {
          words: '1829',
          year: {
            year: 1829,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 444.2',
        names: 'Russia',
        text: 'The sudden conclusion of the Franco-German war of 1870 and the recent war between Turkey and Russia, may be cited as still later examples.',
        shares: ['russo-turkish-war'],
      },
      {
        ref: 'DAR 483.2',
        names: 'Russians',
        text: 'In the course of them, Goths, Huns, Avars, Persians, Bulgarians, Saracens, Russians, and indeed the Ottoman Turks themselves, had made their hostile assaults, or laid siege against it.',
        cites: 'Elliott',
      },
      {
        ref: 'DAR 485.3',
        names: 'Russia',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria, and Prussia interposed, and determined on a settlement of the difficulty; for it',
      },
      {
        ref: 'DAR 530.2',
        names: 'Russia',
        text: 'Russia has annexed 567,364 square miles; the United States, 1,968,009; France, 4,620; Prussia, 29,781; Sardinia, expanding into Italy, has increased by 83,041; the Indian',
      },
      {
        ref: 'DAR 531.4',
        names: 'Russia',
        text: 'England was not, nor was France, nor Russia, nor any European power.',
      },
      {
        ref: 'DAR 533.2',
        names: 'Russia',
        text: 'Greece covered Eastern Europe, including Russia.',
      },
      {
        ref: 'DAR 595.2',
        names: 'Russian',
        text: 'Caspian; the Molokaners, a large body of Dissenters from the Russian Greek Church, residing on the shores of the Baltic — a very pious',
      },
      {
        ref: 'DAR 603.4',
        names: 'Russia',
        text: 'The Greek Church is the established church of Russia and Greece; the Lutheran Church is the established church of Prussia, Holland, Sweden, Norway, and',
      },
      {
        ref: 'DAR 735.3',
        names: 'Russia',
        text: 'body may now go by different names, as Nihilists in Russia, Communists in Germany, Anarchists and Monarchists in France, Fenians and Land-Leaguers in Ireland',
      },
      {
        ref: 'SDP 247.2',
        names: 'Russia',
        text: 'Even in his day Russia and France made friends, but the time had not yet come for the Turk to take his departure from',
      },
      {
        ref: 'SDP 247.3',
        names: 'Russia',
        text: 'be precipitated, England and France came to the rescue, and Russia was bidden to stand back.',
      },
      {
        ref: 'SSP 8.1',
        names: 'Russian',
        text: 'We speak of the British lion, the Russian bear, the American eagle; and every intelligent person understands what is meant, because nations themselves have',
      },
      {
        ref: 'SSP 177.1',
        names: 'Russia',
        text: 'At this juncture, England, Austria, Prussia and Russia, combined in the demand that the pasha should confine himself to Syria and Egypt.',
      },
      {
        ref: 'SSTR 60.2',
        names: 'Russia',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'SSTR 61.2',
        names: 'Russia',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty, for it',
      },
      {
        ref: 'PREX2 192.1',
        names: 'Russia',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'PREX2 193.2',
        names: 'Russia',
        text: 'In this posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty; for it',
      },
      {
        ref: 'APEC 118.3',
        names: 'Russia',
        text: '“If the supremacy of the Sultan is hereafter to be maintained in Egypt, it must be maintained, we fear, by the unceasing intervention of England and Russia.”',
      },
      {
        ref: 'APEC 121.3',
        names: 'Russia',
        text: 'The conference was composed of England, Russia, Austria, and Prussia, together with the Sultan’s ambassador.',
      },
      {
        ref: 'SOT1 315.2',
        names: 'Russia',
        text: 'the great dukes of Russia, the kings of Georgia and Armenia, the sultans of Iconium, and the emirs of Persia, were decided by the',
      },
    ],
    context:
      'Russia grew from the principality of Moscow, whose rulers took the title of tsar in 1547, into the largest state in the world, stretching to the Pacific. From Peter the Great it was a European power, and from Catherine the Great it pushed south against the Ottoman empire toward the Black Sea, the Balkans and Constantinople, claiming to protect the Orthodox Christians under the sultan. The other powers, chiefly Britain, resisted this drive, the Eastern Question of the nineteenth century.',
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
        note: 'Backs the context of Russia, 1547 AD–1917 AD, but for what it says of 1547, which the part read does not give.',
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
        ref: 'DAR 137.3',
        names: 'Smithfield',
        text: 'the ravages of the Duke of Alva, the fires of Smithfield, the tortures at Goa, — indeed, the whole history of the papacy may',
      },
      {
        ref: 'DAR 264.2',
        names: 'Queen Mary',
        text: 'The bloody Queen Mary was a mortal enemy to the Protestant cause, and multitudes fell victims to her relentless persecutions.',
      },
      {
        ref: 'DAR 739.2',
        names: 'accession of Mary',
        text: 'also a Protestant, and was accordingly sent to the Tower on the accession of Mary; and being accused of heresy by the papal party, was burned at Oxford,',
      },
      {
        ref: 'DAR 740.2',
        names: 'Queen Mary',
        text: 'his zeal in aiding the Reformation, he was seized by Queen Mary, sent to Oxford to dispute with some of the popish bishops, and',
      },
      {
        ref: 'DAR 740.4',
        names: 'Queen Mary',
        text: 'John Rogers, the first of the many who were martyred during Queen Mary’s reign, was born about 1500.',
      },
      {
        ref: 'DAR 742.3',
        names: 'Mary’s accession',
        text: 'On Mary’s accession, he went to Frankfort and preached to the English exiles.',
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
        ref: 'DAR 137.3',
        names: 'Chateau Cambresis',
        text: 'of Charles V against the Protestants to the peace of Chateau Cambresis in 1559.',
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
        ref: 'DAR 137.3',
        names: 'Goa',
        text: 'Duke of Alva, the fires of Smithfield, the tortures at Goa, — indeed, the whole history of the papacy may be appealed to in',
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
        ref: 'DAR 263.1',
        names: 'Huguenots',
        text: 'Prominent among these stand the Waldenses, Albigenses, Huguenots, etc.',
      },
      {
        ref: 'DAR 501.1',
        names: 'Huguenots',
        text: 'A plot was laid in France to destroy all the pious Huguenots; and in one night (Aug.',
      },
      {
        ref: 'PSC 168.2',
        names: 'Huguenots',
        text: 'Witness the bloody transactions of St. Bartholomew’s eve, when in one night thirty thousand Huguenots were put to death.',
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
        ref: 'SSP 117.1',
        names: 'Galileo',
        text: 'But there were others, such as Galileo, who were persecuted because they advocated principles, which, when weighed in the balances of him who sat',
        cites: 'Jerome',
      },
      {
        ref: 'SSP 306.1',
        names: 'Gallileo',
        text: 'Gallileo, who introduced the truth of astronomical discoveries into Italy, incurred the displeasure of Rome, and was pursued by the Inquisition.',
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
        ref: 'DAR 137.2',
        names: 'Duke of Alva',
        text: 'The Duke of Alva boasted of having put to death in the Netherlands thirty-six thousand by the hand of the common executioner during the space of a few years.',
      },
      {
        ref: 'DAR 137.3',
        names: 'Duke of Alva',
        text: 'Inquisition, the persecutions of the Waldenses, the ravages of the Duke of Alva, the fires of Smithfield, the tortures at Goa, — indeed, the',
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
        ref: 'DAR 501.1',
        names: 'in one night (Aug. 24, 25, 1572)',
        text: 'to destroy all the pious Huguenots; and  in one night (Aug. 24, 25, 1572) fifty thousand of them were murdered in',
        dated: {
          words: '1572',
          year: {
            year: 1572,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SDP 242.3',
        names: 'St. Bartholomew',
        text: 'The French Revolution of 1798, the Massacre of St. Bartholomew, and the Reign of Terror tell the dreadful story of destruction.',
      },
      {
        ref: 'PSC 168.2',
        names: 'St. Bartholomew',
        text: 'Witness the bloody transactions of St. Bartholomew’s eve, when in one night thirty thousand Huguenots were put to death.',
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
        title: 'Massacre of Saint Bartholomew’s Day',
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
        ref: 'DAR 536.4',
        names: 'Jamestown',
        text: 'Another permanent English settlement was made at Jamestown, Va., in 1607.',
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
        title: 'Jamestown',
        source: 'Encyclopaedia Britannica, https://www.britannica.com/place/Jamestown-Virginia',
        read: '2026-12-21',
        note: 'Backs the context of Jamestown, 1607 AD, but for what it says of 1619, which the part read does not give.',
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
        ref: 'DAR 535.4',
        names: 'English exiles',
        text: 'extract from an oration delivered by Edward Everett on the English exiles who founded this government, in which he says: —',
      },
      {
        ref: 'DAR 536.1',
        names: 'Leyden',
        text: 'from the haunts of despots where the little church of Leyden might enjoy freedom of conscience?',
      },
      {
        ref: 'DAR 536.3',
        names: 'Mayflower',
        text: 'In pursuance of their noble purpose, one hundred of these voluntary exiles landed from the Mayflower, on the coast of New England, Dec.',
      },
      {
        ref: 'SSP 235.1',
        names: 'Pilgrim Fathers',
        text: 'These were the things sought by the Pilgrim Fathers.',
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
        ref: 'DAR 337.1',
        names: 'Bunyan',
        text: 'So, doubtless, thought the persecutors of John Bunyan when they had shut him up in Bedford jail.',
      },
      {
        ref: 'DAR 742.4',
        names: 'Bunyan',
        text: 'John Bunyan, the most popular religious writer in the English language, was born in 1628.',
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
    id: 'rhode-island-1636',
    name: 'Roger Williams founds Rhode Island',
    kind: 'founding',
    when: {
      from: {
        year: 1636,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'DAR 537.1',
        names: 'Rhode Island',
        text: 'delegates from the thirteen original States, — New Hampshire, Massachusetts, Rhode Island, Connecticut, New York, New Jersey, Pennsylvania, Delaware, Maryland, Virginia, North Carolina, South',
      },
      {
        ref: 'SSP 236.1',
        names: 'Rhode Island',
        text: 'Rhode Island had an existence solely, because of the attempt of man to oppress the conscience of his fellow man; and it stands in',
      },
    ],
    context:
      'Roger Williams was expelled from the Massachusetts Bay Colony by its Puritan leaders for teaching against enforced conformity in religion. In January 1636 he slipped away in a blizzard and went on foot through deep snow. That year he founded Providence Plantations as a refuge for liberty of conscience, and it became the colony of Rhode Island.',
    references: [
      {
        title: 'Roger Williams',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Roger_Williams',
        read: '2026-12-21',
        note: 'Backs the context of Roger Williams founds Rhode Island, 1636 AD.',
      },
      {
        title: 'Rhode Island',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Rhode_Island',
        read: '2026-12-21',
        note: 'Backs the context of Roger Williams founds Rhode Island, 1636 AD.',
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
        ref: 'SSP 236.1',
        names: 'Thomas Hooker',
        text: 'Thomas Hooker, with his whole congregation, emigrated to the wilds of Connecticut for greater liberty; and as a result, the first written constitution ever',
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
        ref: 'SSP 72.1',
        names: 'Puritanism',
        text: 'The history of England was, for a time, a struggle between the papacy, and Protestantism under the name of Puritanism.',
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
        ref: 'DAR 66.2',
        names: 'Louis XVI tried it',
        text: 'Louis XVI tried it.',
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
        title: 'Louis XIV',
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
        ref: 'DAR 555.1',
        names: 'Puritans',
        text: 'Divers English Puritans oppose, against this point, that the observation of the first day is proved out of Scripture, where it is said, the first day of the week.',
      },
      {
        ref: 'DAR 605.1',
        names: 'Quakers',
        text: 'Witness the hanging of Quakers and whipping of Baptists even by the Puritan fathers of New England, themselves fugitives from like oppression by the Church of England.',
      },
      {
        ref: 'SDP 239.1',
        names: 'Puritans',
        text: 'His followers, known as Lollards, were bitterly persecuted, but never wholly exterminated; and it is their descendants, who, as Puritans, brought Protestantism to America.',
      },
      {
        ref: 'SDP 245.2',
        names: 'Puritan',
        text: 'the Constitution of the United States, was the result of Puritan faith and courage to follow in that light which led away from the',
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
        ref: 'SSP 128.2',
        names: 'Southern Africa',
        text: 'For this purpose God had already opened America and Southern Africa.',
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
        ref: 'DAR 285.1',
        names: 'Peter the Great',
        text: 'This desire on the part of Russia has been cherished as a sacred legacy since the days of Peter the Great.',
      },
      {
        ref: 'DAR 285.3',
        names: 'eleventh article',
        text: 'The eleventh article reads: “Interest the House of Austria in the expulsion of the Turks from Europe, and quiet their dissensions at the moment',
      },
      {
        ref: 'DAR 285.5',
        names: 'Peter the Great',
        text: '“In 1696, Peter the Great wrested the Sea of Azov from the Turks, and kept it.',
      },
      {
        ref: 'DAR 287.3',
        names: 'Peter the Great',
        text: 'requires, another step will be taken toward the realization of Peter the Great’s will, and the sultan will receive a foretaste of his apparently',
      },
    ],
    context:
      'Peter I of Russia became tsar as a boy in 1682, at first sharing the throne with his half-brother Ivan V under the regency of their sister Sophia; he took power himself in 1689 and ruled alone from Ivan\'s death in 1696 until his own death in 1725. He built a navy, won the Baltic coast from Sweden in the Great Northern War, founded St. Petersburg, took Azov from the Turks for a time, and turned Russia toward the sea and the West. The "last will and testament" that Smith quotes, with its articles telling his heirs to take Constantinople and the Indies and to set the powers of Europe against one another, is a forgery: it first appeared in print in France in 1812, in a book written to support Napoleon\'s war on Russia, and was reprinted through the nineteenth century whenever Russia moved toward Constantinople. Historians agree Peter left no such plan, though Russian rulers from Catherine the Great onward did press south against the Ottoman empire.',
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
    id: 'vienna-1683',
    name: 'The Poles relieve Vienna',
    kind: 'battle',
    when: {
      from: {
        year: 1683,
        era: 'AD',
        date: '09-12',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'SOT1 354.3',
        names: 'Vienna and Europe were saved',
        text: 'Italy, though threatened by Bajazet, yet escaped ; and the emperor of Germany was not always ignorant that Vienna and Europe were saved by the instrumentality of the Poles.',
      },
    ],
    context:
      'An Ottoman army under the grand vizier Kara Mustafa besieged Vienna for two months in 1683. On 12 September a German and Polish army under John III Sobieski, king of Poland, beat it near the city. The war that followed lasted until 1699 and lost the Ottomans most of Hungary, and some historians count the battle as the turning point of their long struggle with the Habsburgs.',
    references: [
      {
        title: 'Battle of Vienna',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Battle_of_Vienna',
        read: '2026-12-21',
        note: 'Backs the context of The Poles relieve Vienna, 1683 AD.',
      },
    ],
    differs: [],
  },
  {
    id: 'oglethorpe',
    name: 'James Oglethorpe founds Georgia',
    kind: 'person',
    when: {
      from: {
        year: 1696,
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
        ref: 'DAR 743.1',
        names: 'Oglethorpe',
        text: 'At the solicitation of General Oglethorpe, Wesley accompanied him to Georgia with a view of converting the Indians.',
      },
    ],
    context:
      "James Oglethorpe was a British soldier and member of parliament who founded the colony of Georgia. He had led a parliamentary inquiry into the debtors' prisons, and he hoped to resettle Britain's worthy poor in the New World. The colony was also to stand as a buffer between the Carolinas and Spanish Florida.",
    references: [
      {
        title: 'James Oglethorpe',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/James_Oglethorpe',
        read: '2026-12-21',
        note: 'Backs the context of James Oglethorpe founds Georgia, 1696 AD–1785 AD.',
      },
    ],
    differs: [],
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
        ref: 'DAR 282.2',
        names: 'Prussia',
        text: 'In the war between Turkey and Egypt in 1838-1840, England, Russia, Austria, and Prussia intervened in behalf of Turkey.',
      },
      {
        ref: 'DAR 284.1',
        names: 'Prussia',
        text: 'Prussia, another party, was too much in sympathy with Russia to interfere with her movements against the Turk.',
      },
      {
        ref: 'DAR 485.3',
        names: 'Prussia',
        text: 'posture affairs stood, when, in 1840, England, Russia, Austria, and Prussia interposed, and determined on a settlement of the difficulty; for it was evident',
      },
      {
        ref: 'DAR 530.2',
        names: 'Prussia',
        text: 'annexed 567,364 square miles; the United States, 1,968,009; France, 4,620; Prussia, 29,781; Sardinia, expanding into Italy, has increased by 83,041; the Indian empire has',
      },
      {
        ref: 'DAR 603.4',
        names: 'Prussia',
        text: 'and Greece; the Lutheran Church is the established church of Prussia, Holland, Sweden, Norway, and a part of the smaller German states; England has',
      },
      {
        ref: 'DAR 733.1',
        names: 'Prussia',
        text: 'Count Cagliostro enabled Cardinal Rohan to sup with the deceased D’Alembert, with the king of Prussia, and with Voltaire, all dead some years before.',
      },
      {
        ref: 'SSP 131.1',
        names: 'Prussia',
        text: '“Prussia',
      },
      {
        ref: 'SSP 177.1',
        names: 'Prussia',
        text: 'At this juncture, England, Austria, Prussia and Russia, combined in the demand that the pasha should confine himself to Syria and Egypt.',
      },
      {
        ref: 'SSTR 61.2',
        names: 'Prussia',
        text: 'posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty, for it was evident',
      },
      {
        ref: 'PREX2 193.2',
        names: 'Prussia',
        text: 'posture affairs stood, when, in 1840, England, Russia, Austria and Prussia interposed, and determined on a settlement of the difficulty; for it was evident',
      },
      {
        ref: 'APEC 121.3',
        names: 'Prussia',
        text: 'The conference was composed of England, Russia, Austria, and Prussia, together with the Sultan’s ambassador.',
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
        ref: 'DAR 341.3',
        names: 'Wesley',
        text: '(See translations of Whiting, Wesley, American Bible Union, and others.',
      },
      {
        ref: 'DAR 560.1',
        names: 'Wesleys',
        text: 'had the mark of the beast; then Luther, Whitefield, the Wesleys, and all who have done a good and noble work of reformation, had',
      },
      {
        ref: 'DAR 615.3',
        names: 'Methodist',
        text: 'When the “Centenary Methodist Episcopal Church” was erected in Chicago, the Tribune, of that city, in its description of the building, made particular mention of the following features: —',
      },
      {
        ref: 'DAR 617.7',
        names: 'Methodist',
        text: 'The leading Methodist paper, the Christian Advocate, of Aug.',
      },
      {
        ref: 'DAR 665.1',
        names: 'Methodism',
        text: 'Methodism has attempted to reform all, but has reformed itself into many forms of Wesleyanism.',
      },
      {
        ref: 'DAR 665.2',
        names: 'Wesleyan',
        text: 'Mr. O. Scott (Wesleyan Methodist) says: “The church is as deeply infected with a desire for worldly gain as the world.',
        cites: 'Scott',
      },
      {
        ref: 'DAR 665.8',
        names: 'Wesleyan',
        text: 'The report of the Michigan Yearly Conference, published in the True Wesleyan of Nov.',
      },
      {
        ref: 'DAR 743.1',
        names: 'Wesley',
        text: 'John Wesley, the founder of Methodism, was born in 1703, and was educated at Oxford, becoming an eminent tutor in Lincoln College.',
      },
      {
        ref: 'DAR 743.2',
        names: 'Wesley',
        text: 'of B. A., and where he became acquainted with Charles Wesley, and was an enthusiastic member of the club which gave rise to Methodism.',
      },
      {
        ref: 'DAR 743.3',
        names: 'Methodist',
        text: 'He joined the Methodist society, and received 744 orders from the Church of England.',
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
        ref: 'DAR 560.1',
        names: 'Whitefield',
        text: 'this day had the mark of the beast; then Luther, Whitefield, the Wesleys, and all who have done a good and noble work of',
      },
      {
        ref: 'DAR 743.2',
        names: 'Whitefield',
        text: 'George Whitefield, an English clergyman, born in 1714, was educated at Oxford, where he received the degree of B. A., and where he became',
      },
      {
        ref: 'DAR 743.3',
        names: 'John Fletcher',
        text: 'John Fletcher was born in Switzerland, in 1729.',
        dated: {
          words: '1729',
          year: {
            year: 1729,
            era: 'AD',
          },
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
    id: 'lacunza',
    name: "Manuel Lacunza's Coming of the Messiah",
    kind: 'person',
    when: {
      from: {
        year: 1731,
        era: 'AD',
      },
      to: {
        year: 1801,
        era: 'AD',
      },
      circa: false,
    },
    mentions: [
      {
        ref: 'SSP 78.1',
        names: 'Lacunza',
        text: 'South America heard of Christ’s soon coming from the pen of Lacunza, formerly a Spanish Jesuit.',
      },
    ],
    context:
      'Manuel Lacunza was a Jesuit priest who wrote The Coming of the Messiah in Majesty and Glory under the name Juan Josafat Ben-Ezra. The Spanish Inquisition ordered the book out of circulation in 1819, and Pope Leo XII put it on the Index of Prohibited Books in 1824. It was printed again in London in 1826. Edward Irving came across it there.',
    references: [
      {
        title: 'Manuel Lacunza',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Manuel_Lacunza',
        read: '2026-12-21',
        note: "Backs the context of Manuel Lacunza's Coming of the Messiah, 1731 AD–1801 AD.",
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
        ref: 'DAR 669.2',
        names: 'Voltaires',
        text: 'doing more for the cause of infidelity than all the Voltaires and Paines of a past age have done, or all the Ingersolls of',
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
        ref: 'DAR 265.1',
        names: 'Voltaire',
        text: 'Voltaire had sowed the seeds which bore their legitimate and baleful fruit.',
      },
      {
        ref: 'DAR 730.5',
        names: 'Voltaire',
        text: 'Until now, the eighteenth century — the age of Voltaire — was regarded as the epoch of most decided infidelity; but how far does the present time surpass it in this respect!',
      },
      {
        ref: 'DAR 731.2',
        names: 'Voltaire',
        text: 'and unbelief increasing, the present age far surpassing that of Voltaire in infidelity, atheism taking the 732 place of God, science becoming atheistic, eminent',
      },
      {
        ref: 'DAR 733.1',
        names: 'D’Alembert',
        text: 'Count Cagliostro enabled Cardinal Rohan to sup with the deceased D’Alembert, with the king of Prussia, and with Voltaire, all dead some years before.',
      },
      {
        ref: 'DAR 734.1',
        names: 'Voltaire',
        text: 'for such a revolution was prepared by the writings of Voltaire, Mirabeau, Diderot, Helvetius, D’Alembert, Condorcet, Rousseau, and others of the same stamp, in',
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
        ref: 'DAR 414.3',
        names: 'great earthquake',
        text: 'The Great Earthquake. — The first event under this seal, perhaps the one which marks its opening, is a great earthquake.',
      },
      {
        ref: 'DAR 414.4',
        names: 'great earthquake',
        text: '“The great earthquake of Nov.',
      },
      {
        ref: 'DAR 415.2',
        names: 'Lisbon',
        text: 'The Encyclopedia Americana states that this earthquake extended also to Greenland, and of its effects upon the city of Lisbon further says: “The city then contained about 150,000 inhabitants.',
      },
      {
        ref: 'DAR 416.2',
        names: '1755',
        text: 'times as that which began on the 1st of November, 1755, at Lisbon.',
      },
      {
        ref: 'DAR 416.3',
        names: 'Lisbon',
        text: '“The most extraordinary circumstance which occurred at Lisbon during the catastrophe, was the subsidence of the new quay, built entirely of marble, at an immense expense.',
      },
      {
        ref: 'DAR 416.4',
        names: 'Lisbon',
        text: 'According to the observations made at Lisbon in 1837 by Mr. Sharpe, the destroying effects of this earthquake were confined to the tertiary strata',
      },
      {
        ref: 'DAR 417.1',
        names: 'Lisbon',
        text: '“The great area over which this Lisbon earthquake extended is very remarkable.',
      },
      {
        ref: 'DAR 417.2',
        names: 'Lisbon',
        text: '“The shock was felt at sea, on the deck of a ship to the west of Lisbon, and produced very much the same sensation as on dry land.',
      },
      {
        ref: 'DAR 417.3',
        names: 'Loch Lomond',
        text: 'At Loch Lomond, in Scotland, for example, the water, without the least apparent cause, rose against its banks, and then subsided below its usual level.',
      },
      {
        ref: 'DAR 418.1',
        names: 'Lisbon',
        text: '“It was before stated that the sea first retired at Lisbon; and this retreat of the ocean from the shore at the commencement of',
      },
      {
        ref: 'DAR 418.2',
        names: 'this awful convulsion',
        text: 'If the reader will look on his atlas at the countries above mentioned, he will see how large a portion of the earth’s surface was agitated by this awful convulsion.',
      },
      {
        ref: 'DAR 418.3',
        names: 'the earthquake',
        text: 'The Darkening of the Sun. — Following the earthquake, it is announced that “the sun became black as sackcloth of hair.”',
      },
      {
        ref: 'DAR 429.1',
        names: '1755',
        text: '1, 1755.',
        dated: {
          words: '1755',
          year: {
            year: 1755,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 120.1',
        names: 'earthquake of 1755',
        text: 'This doubtless refers to the earthquake of 1755, felt with greatest severity at Lisbon, Portugal, and known in history as the Lisbon earthquake.',
      },
      {
        ref: 'SSP 125.1',
        names: '1755',
        text: 'Since 1755 the inhabitants of the earth have been living under the sixth seal.',
        dated: {
          words: '1755',
          year: {
            year: 1755,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 126.1',
        names: '1755',
        text: 'We cannot lose ourselves; for the dates 1755, 1780, and 1833, are as clearly marked as the close of the twelve hundred and sixty',
      },
    ],
    context:
      "On the morning of 1 November 1755, All Saints' Day, a great earthquake centred in the Atlantic southwest of Portugal destroyed most of Lisbon, then one of Europe's richest cities. Fires and a tsunami followed, and between thirty and fifty thousand people died in the city by modern estimates, older accounts giving far more. The shocks and waves were felt through Europe as far as Finland and in North Africa, where thousands died in Morocco, and some sources add Greenland and the Caribbean. The disaster shook Europe's thinking: Voltaire wrote on it, and the Marquis of Pombal rebuilt Lisbon on a new plan.",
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
        ref: 'DAR 285.5',
        names: 'Sea of Azov',
        text: '“In 1696, Peter the Great wrested the Sea of Azov from the Turks, and kept it.',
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
        ref: 'DAR 421.4',
        names: 'in 1762',
        text: 'The next most notable dark day, compared with that of 1780, was in 1762.',
        dated: {
          words: '1762',
          year: {
            year: 1762,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 421.5',
        names: '1762',
        text: '19, 1762, being almost total for the greater part of the day.',
      },
      {
        ref: 'DAR 426.7',
        names: '1762',
        text: 'These so-called dark days have not been uncommon, being known in 366 B. C., 295 B. C., 252 A. D., 746, 775, 1732, 1762, 1780, 1783, 1807, 1816.',
      },
    ],
    context:
      'On 19 October 1762 a strange darkness fell over Detroit. The merchant James Stirling wrote that the sun looked red as blood and more than three times as large as usual, that candles had to be lit in the day, and that a dark rain with a sulphurous smell turned a piece of paper black. Another merchant, John Porteous, reported it so dark that a man could not often be told from a woman at ten yards on the street.',
    references: [
      {
        title: '8 Strange Dark Days Throughout History (Mental Floss)',
        source: 'https://www.mentalfloss.com/history/strange-dark-days-in-history',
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
        ref: 'DAR 529.1',
        names: 'Pownal',
        text: 'Governor Pownal, an English statesman, in 1780, while our Revolution was in progress, predicted that this country would become independent, and that a civilizing',
      },
      {
        ref: 'DAR 536.4',
        names: 'Declaration of Independence',
        text: 'In process of time, other settlements were made and colonies organized, which were all subject to 537 the English crown till the Declaration of Independence, July 4, 1776.',
        dated: {
          words: '1776',
          year: {
            year: 1776,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 537.1',
        names: '1776',
        text: 'In 1776, they declared themselves a free and independent nation.',
      },
      {
        ref: 'SSP 236.2',
        names: '1776',
        text: 'Finally, in 1776, the Declaration of Independence published to the world the purpose of the new and growing states to cut loose from the',
      },
      {
        ref: 'SSP 237.1',
        names: 'Declaration of Independence',
        text: 'The words of the Declaration of Independence state the principles upon',
      },
      {
        ref: 'SSP 243.2',
        names: 'Declaration of Independence',
        text: 'power and recognition, and the very principles of its own Declaration of Independence are overridden in dealing with subject provinces.',
      },
      {
        ref: 'SSP 306.1',
        names: 'taxed her colonies',
        text: 'England had not lost the spirit when she taxed her colonies, and impressed their seamen.',
      },
      {
        ref: 'SSP 308.1',
        names: 'independence once',
        text: 'The independence once gained by war, is lost in America, as in Europe, through false methods of education.',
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
        title: 'Thomas_Pownall',
        source: 'Wikipedia, https://en.wikipedia.org/wiki/Thomas_Pownall',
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
        ref: 'DAR 194.3',
        names: 'United States',
        text: 'was designed to show the relation of Massachusetts to the United States, referred to nothing but Massachusetts.',
        cites: 'Josephus',
      },
      {
        ref: 'DAR 308.2',
        names: 'United States',
        text: 'The manufacturers’ estimate for the output in 1896, in the United States alone, is three quarters of a million machines.',
      },
      {
        ref: 'DAR 308.5',
        names: 'United States',
        text: '30, 1890, there were in the United States alone 161,397 miles of track.',
      },
      {
        ref: 'DAR 424.1',
        names: 'United States',
        text: '13th of November, 1833, the whole firmament, over all the United States, being then, for hours, in fiery commotion.',
      },
      {
        ref: 'DAR 444.2',
        names: 'our own land',
        text: 'In our own land the terrible civil war of 1861 to 1865 is a notable instance.',
        dated: {
          words: '1861',
          year: {
            year: 1861,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 519.3',
        names: 'our own government',
        text: '(1) pagan Rome; (2) papal Rome; (3) the two-horned beast, our own government under the control of apostate Protestantism, which is the chief agent',
      },
      {
        ref: 'DAR 521.3',
        names: 'two-horned beast',
        text: 'The symbols of earthly governments embraced in the prophecy are, the dragon of chapter 12, and the leopard beast and two-horned beast of chapter 13.',
      },
      {
        ref: 'DAR 522.1',
        names: 'two-horned beast',
        text: 'But the powers introduced in this prophecy, — the dragon, the leopard beast, and the two-horned beast, — are all persecuting powers.',
      },
      {
        ref: 'DAR 528.1',
        names: 'United States',
        text: 'A careful investigation has led to the conclusion that it does apply to Protestant America, or the government of the United States.',
      },
      {
        ref: 'DAR 528.2',
        names: 'our own government',
        text: 'Probabilities Considered. — Are there any reasons why we should expect that our own government would be mentioned in prophecy?',
      },
      {
        ref: 'DAR 528.3',
        names: 'this nation',
        text: 'And the conviction has fastened itself upon many minds that the hand of Providence has been conspicuously manifest in the rise and progress of this nation.',
      },
      {
        ref: 'DAR 529.3',
        names: 'United States',
        text: 'De Tocqueville, a French writer, speaking of the separation of the United States from England, says: —',
      },
      {
        ref: 'DAR 529.6',
        names: 'United States',
        text: '“The history of the United States was separated by a beneficent Providence far from the wild and cruel history of the rest of the continent.”',
      },
      {
        ref: 'DAR 530.1',
        names: 'United States of America',
        text: 'And in what condition stood the United States of America at that time?',
      },
      {
        ref: 'DAR 530.2',
        names: 'United States',
        text: 'Russia has annexed 567,364 square miles; the United States, 1,968,009; France, 4,620; Prussia, 29,781; Sardinia, expanding into Italy, has increased by 83,041; the Indian',
        shares: ['american-expansion'],
      },
      {
        ref: 'DAR 530.3',
        names: 'United States',
        text: 'Only five besides the United States added to their domain, and the one which did the most in this direction, added only a little',
      },
      {
        ref: 'DAR 531.1',
        names: 'two-horned beast',
        text: 'Mr. Wesley, in his notes on Revelation 14, written in 1754, says of the two-horned beast: —',
      },
      {
        ref: 'DAR 531.3',
        names: 'two-horned beast',
        text: 'good evidence to show that the government symbolized by the two-horned beast is introduced into prophecy in the early part of its career; that',
      },
      {
        ref: 'DAR 531.5',
        names: 'our own government',
        text: 'those, who, to avoid the application of this symbol to our own government, say that it denotes some phase of the papacy; for in',
      },
      {
        ref: 'DAR 532.2',
        names: 'United States',
        text: 'Do any of them symbolize the United States?',
      },
      {
        ref: 'DAR 533.3',
        names: 'United States',
        text: 'why they should be mentioned in prophecy, one alone, the United States government, remains.',
      },
      {
        ref: 'DAR 534.1',
        names: 'United States',
        text: 'located in the Western Hemisphere, and that it symbolizes the United States.',
      },
      {
        ref: 'DAR 534.4',
        names: 'United States',
        text: 'age, and chronology that it is a symbol of the United States.',
      },
      {
        ref: 'DAR 535.2',
        names: 'United States',
        text: 'The history of the United States was separated by a beneficent Providence far from this wild and cruel history of the rest of the',
      },
      {
        ref: 'DAR 535.3',
        names: 'United States',
        text: 'the Dublin Nation, about the year 1850, spoke of the United States as a wonderful empire which was “emerging,” and “amid the silence of',
      },
      {
        ref: 'DAR 536.2',
        names: 'two-horned beast',
        text: 'is from the prophet, stating what would be when the two-horned beast should arise; the others are from political writers, telling what has been',
      },
      {
        ref: 'DAR 536.3',
        names: 'United States',
        text: 'Another inquiry naturally follows: Has the United States “come up” in a manner to meet the specifications of the prophecy?',
      },
      {
        ref: 'DAR 537.1',
        names: 'United States',
        text: 'of peace with Great Britain, whereby the independence of the United States was acknowledged, and territory ceded to the extent of 815,615 square miles.',
      },
      {
        ref: 'DAR 537.2',
        names: 'United States',
        text: 'Character of the Government Symbolized by the Two-horned Beast. — Under this division of the subject we find still further evidence that the symbol represents the United States government.',
      },
      {
        ref: 'DAR 538.1',
        names: 'American government',
        text: 'It needs no argument to show, and even the statement is unnecessary, that this is precisely the profession of the American government.',
      },
      {
        ref: 'DAR 538.2',
        names: 'two-horned beast',
        text: 'A Republican Government. — The two-horned beast symbolizes a nation with a republican form of government.',
      },
      {
        ref: 'DAR 539.1',
        names: 'United States',
        text: 'their hands; and this is emphatically the case in the United States government, but not in any other government to which any one could',
      },
      {
        ref: 'DAR 539.2',
        names: 'United States',
        text: 'The United States is a Protestant nation, and meets the requirements of the prophecy admirably in this respect.',
      },
      {
        ref: 'DAR 540.1',
        names: 'two-horned beast',
        text: 'That the government symbolized by the two-horned beast must be some government distinct from the powers of the Old World, whether civil or ecclesiastical.',
      },
      {
        ref: 'DAR 540.10',
        names: 'United States',
        text: 'they are all perfectly met in the history of the United States thus far; and secondly, that they are not met in the history',
      },
      {
        ref: 'DAR 540.11',
        names: 'United States',
        text: 'And if the United States is the power intended by this symbol which speaks as a dragon, it follows that this government is to',
      },
      {
        ref: 'DAR 541.2',
        names: 'United States',
        text: 'Roman Catholicism which has grown strong through immigration, has fixed its rapacious eyes on the United States, determined to bring this government under its power.',
      },
      {
        ref: 'DAR 542.3',
        names: 'United States',
        text: 'In this specification we have still further proof that the United States is the government represented by the two-horned beast.',
      },
      {
        ref: 'DAR 542.4',
        names: 'two-horned beast',
        text: 'This identifies the two-horned beast with the false prophet of Revelation 19:20; for this false prophet is the power that works miracles before the',
      },
      {
        ref: 'DAR 543.2',
        names: 'two-horned beast',
        text: 'The earthly government with which it was to be especially connected is that represented by the two-horned beast, or false prophet.',
      },
      {
        ref: 'DAR 545.1',
        names: 'United States',
        text: 'Spiritualism answers to the prophecy in that it had its origin in the United States, thus connecting its wonders with the work of the two-horned beast.',
      },
      {
        ref: 'DAR 545.2',
        names: 'United States',
        text: 'courts, members of Congress, foreign ambassadors, and ex-members of the United States Senate.”',
      },
      {
        ref: 'DAR 546.3',
        names: 'United States',
        text: 'How could such an image be formed in the United States?',
      },
      {
        ref: 'DAR 548.4',
        names: 'United States',
        text: 'And inasmuch as the United States is the only country where such a move can be looked for, and as events are here openly',
      },
      {
        ref: 'DAR 548.5',
        names: 'two-horned beast',
        text: 'The Mark of the Beast. — The two-horned beast enforces upon its subjects the mark of the first beast.',
      },
      {
        ref: 'DAR 548.7',
        names: 'two-horned beast',
        text: 'The two-horned beast.',
      },
      {
        ref: 'DAR 562.1',
        names: 'two-horned beast',
        text: 'properly constitute an image to the beast, such as the two-horned beast is to erect, and also the probability that such an image will',
      },
      {
        ref: 'DAR 562.2',
        names: 'United States',
        text: 'When the application of Revelation 13:11-17 to the United States was first made, as early as the year 1850, these positions respecting a union',
      },
      {
        ref: 'DAR 562.3',
        names: 'United States',
        text: 'So the stand was boldly taken; and open proclamation has been made from that day to this, that such a work would be seen in the United States.',
      },
      {
        ref: 'DAR 564.1',
        names: 'government of this country',
        text: 'and ought to have, just as much concern in the government of this country as any other men.',
      },
      {
        ref: 'DAR 566.5',
        names: 'United States',
        text: 'purpose of procuring an amendment to the Constitution of the United States recognizing the Deity, do not fairly state the case when they assert',
      },
      {
        ref: 'DAR 567.1',
        names: 'our government',
        text: 'mind, as this aims to remodel the whole framework of our government, and give to it a strong religious cast, — a thing which',
      },
      {
        ref: 'DAR 567.3',
        names: 'our nation',
        text: 'be regarded by a large minority, perhaps a majority, of our nation as a palpable violation of liberty of conscience.',
      },
      {
        ref: 'DAR 568.1',
        names: 'United States',
        text: 'Among the first bills to be presented to the United States Congress on its assembling in December, 1895, was this same religious amendment of the Constitution.',
      },
      {
        ref: 'DAR 569.1',
        names: 'our government',
        text: 'nation, and place all Christian laws, institutions, and usages in our government on an undeniable legal basis in the fundamental law of the nation',
      },
      {
        ref: 'DAR 569.5',
        names: 'United States',
        text: 'And the Constitution of the United States, with which all State legislation is required to 570 be in harmony, should be of such a',
      },
      {
        ref: 'DAR 570.2',
        names: 'America',
        text: 'No less significant is the fact that the Sunday agitation is appearing in other countries simultaneously with the Sunday movement in America.',
      },
      {
        ref: 'DAR 571.4',
        names: 'United States',
        text: 'Notable among these is the Woman’s Christian Temperance Union, which has great strength in the United States, and many auxiliaries in other lands, as well.',
      },
      {
        ref: 'DAR 572.2',
        names: 'United States',
        text: 'in every State, county, city, village, and hamlet, in the United States, and see to it that only Christian men are put into office.',
      },
      {
        ref: 'DAR 574.2',
        names: 'American Union',
        text: 'On the statute-books of most of the States of the American Union, are found Sunday laws; and as the agitation in behalf of the seventh day increases, religious',
      },
      {
        ref: 'DAR 576.1',
        names: 'United States',
        text: 'It may be said again, In a country like the United States, do not majorities rule? and must not their decisions be obeyed?',
      },
      {
        ref: 'DAR 576.2',
        names: 'American republic',
        text: 'The founders of the American republic never intended that any trouble should arise, through the laws of the land, over any question of conscience',
      },
      {
        ref: 'DAR 577.2',
        names: 'United States',
        text: 'prophecy, the “image” can be looked for only in the United States, the worship of the beast will prevail in other countries also; for',
      },
      {
        ref: 'DAR 577.3',
        names: 'United States',
        text: 'must look for a period of religious persecution in the United States; nay, more, you must take the position that all the saints of',
      },
      {
        ref: 'DAR 579.3',
        names: 'United States',
        text: 'of this portion of the prophecy, see works entitled, The United States in the Light of Prophecy, and The Coming Conflict, published at the',
      },
      {
        ref: 'DAR 593.2',
        names: 'United States',
        text: 'This was called the “seventh-month movement,” and was more particularly confined to the United States and Canada.',
      },
      {
        ref: 'DAR 605.1',
        names: 'this country',
        text: '— a state of things which we look for in this country under a further fulfillment of the closing prophecy of chapter 13.',
      },
      {
        ref: 'DAR 605.2',
        names: 'America',
        text: 'as already explained, church and state shall be united in America, and a religious profession shall become a qualification for political office.',
      },
      {
        ref: 'DAR 606.1',
        names: 'United States',
        text: 'To come to the United States, look at all the arts and devices resorted to, to draw the multitude, not to convert and save',
      },
      {
        ref: 'DAR 618.5',
        names: 'this country',
        text: 'And this country of ours, where will it be in the next ten years, if we don’t awake out of sleep?”',
      },
      {
        ref: 'DAR 624.1',
        names: 'our own country',
        text: 'beast, which erects the image and enforces the mark, is our own country, now in mid career, and hastening forward to perform the very',
      },
      {
        ref: 'DAR 624.5',
        names: 'United States',
        text: 'people, is given power to speak and act, is the United States; and all but the final steps toward the formation of the image',
      },
      {
        ref: 'DAR 624.6',
        names: 'two-horned beast',
        text: 'The two-horned beast enforces the mark of the beast; that is, he establishes by law the observance of the first day of the week, or Sunday Sabbath.',
      },
      {
        ref: 'DAR 625.2',
        names: 'the Union',
        text: 'the present time, circulating in every State and Territory of the Union, and in many foreign countries.',
      },
      {
        ref: 'DAR 627.1',
        names: 'our own government',
        text: 'two-horned beast, which makes the image, showing that it is our own government; that here the image is to be formed; that the prophecy',
      },
      {
        ref: 'DAR 641.3',
        names: 'two-horned beast',
        text: 'If these are past, the two-horned beast, which makes this image, and his work, are in the past.',
      },
      {
        ref: 'DAR 674.1',
        names: 'United States',
        text: 'reference to the religious oppression to be developed in the United States by professed Christians.',
      },
      {
        ref: 'DAR 685.2',
        names: 'two-horned beast',
        text: 'This proves 686 him to be identical with the two-horned beast of chapter 13, to whom the same work, for the very same purpose, is there attributed.',
      },
      {
        ref: 'DAR 686.2',
        names: 'two-horned beast',
        text: 'The other power associated with it, the two-horned beast, we see fast approaching the very climax of the work it has to do before',
      },
      {
        ref: 'DAR 730.4',
        names: 'our own land',
        text: 'While this extract speaks of our own land, there is testimony to show that an equally alarming state of things prevails in Europe.',
      },
      {
        ref: 'DAR 744.1',
        names: 'United States',
        text: 'that invitations came from all the principal cities of the United States, as many as possible of which he answered; and a revival such',
      },
      {
        ref: 'SDP 81.1',
        names: 'United States',
        text: 'The history of England, the continental countries, and the United States today repeat the same story.',
      },
      {
        ref: 'SDP 239.1',
        names: 'America',
        text: 'His followers, known as Lollards, were bitterly persecuted, but never wholly exterminated; and it is their descendants, who, as Puritans, brought Protestantism to America.',
      },
      {
        ref: 'SDP 239.3',
        names: 'America',
        text: 'Into every nation of Europe the light shone, and America was founded upon the principles which had their birth in Germany.',
      },
      {
        ref: 'SDP 243.3',
        names: 'America',
        text: 'In America the principles of the Reformation',
      },
      {
        ref: 'SDP 244.1',
        names: 'United States',
        text: 'France had attempted to copy the Constitution of the United States, but the effect failed.',
      },
      {
        ref: 'SDP 245.2',
        names: 'United States',
        text: 'as seen in the adoption of the Constitution of the United States, was the result of Puritan faith and courage to follow in that',
      },
      {
        ref: 'SSP 70.1',
        names: 'United States',
        text: 'receive the Sardis message, it is particularly applicable in the United States, or at least, the United States becomes the center for the movement',
      },
      {
        ref: 'SSP 72.1',
        names: 'America',
        text: 'country, that separatists from the English church sought homes in America.',
      },
      {
        ref: 'SSP 73.3',
        names: 'United States',
        text: 'The Constitution of the United States was the first document ever granting complete freedom of worship, and placing in the hands of the people the sole power of the government.',
      },
      {
        ref: 'SSP 77.2',
        names: 'United States',
        text: '78 cities, he visited Washington, where, in the presence of all the members of the Congress of the United States, he preached on the personal reign of Christ.',
      },
      {
        ref: 'SSP 124.2',
        names: 'United States',
        text: '13th of November, 1833, the whole firmament, over all the United States, being then for hours in fiery commotion.',
      },
      {
        ref: 'SSP 128.2',
        names: 'United States',
        text: 'civil affairs,-blossomed and bore fruit in the Constitution of the United States.',
      },
      {
        ref: 'SSP 185.1',
        names: 'America',
        text: 'In America the movement was led by William Miller, in England, by Edward Irving; in Asia, by Joseph Wolff, a Christian Jew; in Sweden',
      },
      {
        ref: 'SSP 222.1',
        names: 'America',
        text: 'refuge offered to the persecuted souls on the shores of America.',
      },
      {
        ref: 'SSP 222.2',
        names: 'United States',
        text: 'nations of Western Europe, together with the people of the United States, have the privilege of giving the last messages of the Gospel of',
      },
      {
        ref: 'SSP 235.1',
        names: 'United States of America',
        text: 'final settlement; God reserved the territory, afterwards known as the United States of America, for the planting of downtrodden truth.',
      },
      {
        ref: 'SSP 236.1',
        names: 'the Union',
        text: 'the conscience of his fellow man; and it stands in the Union to-day as a monument of the struggle for religious liberty.',
      },
      {
        ref: 'SSP 236.2',
        names: 'America',
        text: '237 necessary, to bring unity and united effort among the people of America.',
      },
      {
        ref: 'SSP 237.1',
        names: 'United States',
        text: 'the earth in the sight of the prophet, symbolizes the United States; and the two horns represent the two foundation principles of the government',
      },
      {
        ref: 'SSP 239.1',
        names: 'United States',
        text: 'The schools played a most important part in the growth of the constitution, and the educational system of the United States has been the real support of the nation.',
      },
      {
        ref: 'SSP 240.1',
        names: 'America',
        text: 'America, according to prophecy, would repudiate the fundamental principles of the nation, and from the lamblike beast, the voice of the dragon is heard.',
      },
      {
        ref: 'SSP 241.1',
        names: 'America',
        text: 'America is the home of Protestantism, but her churches to-day are Protestant only in name.',
      },
      {
        ref: 'SSP 242.1',
        names: 'United States',
        text: 'For this final scene, the work of Spiritualism, which, in its modern forms, arose in the United States, is now preparing the world.',
      },
      {
        ref: 'SSP 243.2',
        names: 'America',
        text: 'America once took the lead in propagating the principles of religious and civil freedom; to-day that nation leads the world in its strife for',
      },
      {
        ref: 'SSP 247.1',
        names: 'America',
        text: 'In America the image to the beast is formed, and given life within that same period; and it exerciseth all the power of the first beast before it.',
      },
      {
        ref: 'SSP 254.1',
        names: 'America',
        text: 'When this vine of error was steadily growing about Protestantism, especially in America, the angel flew in the midst of heaven, proclaiming the everlasting Gospel.',
      },
      {
        ref: 'SSP 308.1',
        names: 'United States',
        text: 'In the United States, the formation of the image to the beast, will place the unbounded resources of this country in the hands of the same power.',
      },
      {
        ref: 'SSP 321.2',
        names: 'United States',
        text: 'The beast in Europe and the false prophet in the United States, having blended their forces for the accomplishment of their one desire,-the destruction',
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
        ref: 'DAR 733.1',
        names: 'Cagliostro',
        text: 'Count Cagliostro enabled Cardinal Rohan to sup with the deceased D’Alembert, with the king of Prussia, and with Voltaire, all dead some years before.',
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
        ref: 'DAR 361.2',
        names: '1780',
        text: 'In 1780, eighteen years before the close of this period, the predicted signs in the sun and moon were fulfilled.',
      },
      {
        ref: 'DAR 418.3',
        names: 'darkening of the sun',
        text: 'Into a detailed account of the wonderful darkening of the sun, May 19, 1780, we need not here enter.',
      },
      {
        ref: 'DAR 419.1',
        names: 'dark day',
        text: '“The dark day of Northern America was one of those wonderful phenomena of nature which will always be read of with interest, but which',
      },
      {
        ref: 'DAR 419.2',
        names: '1780',
        text: '“In the month of May, 1780, there was a terrific dark day in New England, when ‘all faces seemed to gather blackness,’ and the people were filled with fear.',
      },
      {
        ref: 'DAR 419.3',
        names: 'Dwight',
        text: 'Dwight, in Ct.',
      },
      {
        ref: 'DAR 420.2',
        names: 'dark day',
        text: 'diversified range of events, during the last century, stands the dark day of May 19th, 1780, — a most unaccountable darkening of the whole',
      },
      {
        ref: 'DAR 420.3',
        names: 'Whittier',
        text: 'The poet Whittier thus speaks of this event: —',
      },
      {
        ref: 'DAR 421.4',
        names: 'dark day',
        text: 'The next most notable dark day, compared with that of 1780, was in 1762.',
      },
      {
        ref: 'DAR 421.5',
        names: '1780',
        text: 'degree of mystery attaches to it as to that of 1780, confounding the wisdom even of the most learned philosophers and men of science.”',
      },
      {
        ref: 'DAR 422.1',
        names: 'May 19, 1780',
        text: 'The Moon Became as Blood. — The darkness of the following night, May 19, 1780, was as unnatural as that of the day had been.',
      },
      {
        ref: 'DAR 422.2',
        names: 'Tenney',
        text: 'eyes, was equally invisible with the blackest velvet.” — Mr. Tenney, of Exeter, N. H., quoted by Mr. Gage to the “Historical Society.”',
      },
      {
        ref: 'DAR 422.3',
        names: 'dark day',
        text: 'Dr. Adams, already quoted, wrote concerning the night following the dark day: —',
      },
      {
        ref: 'DAR 422.7',
        names: 'darkening of the sun',
        text: 'Being a much later event than the darkening of the sun, there are multitudes in whose memories it is as fresh as though it were but yesterday.',
      },
      {
        ref: 'DAR 425.2',
        names: 'darkening of the sun',
        text: 'And in this period, exactly at the time specified in the prophecy, the fulfillment of these signs commenced in the darkening of the sun and moon.',
      },
      {
        ref: 'DAR 426.3',
        names: '1780',
        text: 'some ten other periods of remarkable darkness besides that of 1780, and to several occasions when stars or meteoric showers have fallen, he asks',
      },
      {
        ref: 'DAR 426.5',
        names: 'dark day',
        text: '“Will you give the causes (and proof) of the ‘dark day’ in 1780, the 19th of May, I believe?',
      },
      {
        ref: 'DAR 426.7',
        names: 'dark day',
        text: '“The dark day of 1780 was produced by entirely natural causes, and was about as much a sign of the destruction of 427 the',
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 427.1',
        names: 'dark day',
        text: 'Our friend must be careful, or he will make the dark day to be a greater phenomenon than we have ever claimed it to be.',
      },
      {
        ref: 'DAR 427.2',
        names: 'darkening of the sun',
        text: 'and we would like to ask the objector how a darkening of the sun should differ from that of 1780 to answer to the',
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 428.1',
        names: '1780',
        text: 'and seven dark days are mentioned by our writer before 1780, and three since, for which, however, he forgot to give his authority.',
      },
      {
        ref: 'DAR 428.3',
        names: 'darkening of the sun',
        text: '429 ending in 1798, in which to look for that darkening of the sun which was to be a sign of the Lord’s soon',
      },
      {
        ref: 'DAR 429.1',
        names: 'darkening of the sun',
        text: 'Again, the darkening of the sun was to be the second great event to take place under the sixth seal.',
      },
      {
        ref: 'DAR 429.2',
        names: 'darkening of the sun',
        text: 'We find not only the darkening of the sun, as foretold, but we find a dark day so much more notable than all others',
      },
      {
        ref: 'DAR 429.4',
        names: 'dark day',
        text: 'Of the dark day, Webster’s Unabridged Dictionary, edition of 1884, page 1604, says: —',
      },
      {
        ref: 'DAR 429.5',
        names: 'May 19, 1780',
        text: 'May 19, 1780; so called on account of a remarkable darkness on that day, extending over all New England.',
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        ref: 'DAR 431.2',
        names: '1780',
        text: 'The sun and moon were darkened together in 1780, eighteen years before the days ended; the stars fell in 1833, thirty-five years after the end of the days.',
      },
      {
        ref: 'DAR 529.1',
        names: '1780',
        text: 'Governor Pownal, an English statesman, in 1780, while our Revolution was in progress, predicted that this country would become independent, and that a civilizing',
      },
      {
        ref: 'SSP 67.1',
        names: '1780',
        text: 'In 1780 the sun was darkened.',
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 73.3',
        names: '1780',
        text: 'The Constitution was adopted in 1789; the sun was darkened in 1780.',
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 120.1',
        names: 'dark day',
        text: 'The prophesied dark day must then be looked for soon after 1776.',
      },
      {
        ref: 'SSP 123.1',
        names: 'darkening of the sun',
        text: 'Amos witnesses to the fact that the night following the darkening of the sun, would be dark also.',
      },
      {
        ref: 'SSP 123.2',
        names: 'May 19, 1780',
        text: 'in the forenoon on Friday, of the date already named [May 19, 1780].',
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 126.1',
        names: '1780',
        text: 'We cannot lose ourselves; for the dates 1755, 1780, and 1833, are as clearly marked as the close of the twelve hundred and sixty',
      },
      {
        ref: 'SSP 128.1',
        names: 'dark day',
        text: 'war in the past, as well as more than one dark day; but at a certain period of time, there should be a distress',
      },
      {
        ref: 'SSP 281.3',
        names: 'darkening of the sun',
        text: 'Men scoffed when they heard that the darkening of the sun in 1780 was a token of the approaching day of God.',
        dated: {
          words: '1780',
          year: {
            year: 1780,
            era: 'AD',
          },
        },
      },
    ],
    context:
      'On 19 May 1780 an unusual darkness covered New England and parts of New York and Canada from mid-morning, so that candles were lit at noon, birds went to roost and many feared the day of judgment had come; the following night was also unusually dark, and the moon when seen looked red. In the Connecticut legislature Abraham Davenport refused to adjourn, a scene Whittier later put in verse. Modern study of tree rings traces the darkness chiefly to smoke from great forest fires in Ontario, combined with fog and cloud.',
    references: [
      {
        title: "New England's Dark Day",
        source: "Wikipedia, https://en.wikipedia.org/wiki/New_England's_Dark_Day",
        read: '2026-12-21',
        note: 'Backs the context of The dark day of May 19, 1780, 1780 AD.',
      },
    ],
    differs: [],
    landmark: 'dark-day-1780',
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
        ref: 'DAR 537.1',
        names: 'Constitution',
        text: 'In 1787, the Constitution was framed, and ratified by the foregoing thirteen States; and on the 1st of March, 1789, it went into effect.',
      },
      {
        ref: 'DAR 538.1',
        names: 'Article IV',
        text: 'Article IV, sec.',
      },
      {
        ref: 'DAR 564.2',
        names: 'Constitution',
        text: 'institutions, by means of such an amendment to the national Constitution as shall “place all Christian laws, institutions, and usages of the government on',
      },
      {
        ref: 'DAR 565.6',
        names: 'Constitution',
        text: 'The latest politico-theological movement [italics ours] is to insert the name of the Deity in the Constitution.”',
      },
      {
        ref: 'DAR 566.5',
        names: 'Constitution',
        text: 'the somewhat novel purpose of procuring an amendment to the Constitution of the United States recognizing the Deity, do not fairly state the case',
      },
      {
        ref: 'DAR 566.6',
        names: 'Constitution',
        text: 'The Champlain Journal, speaking of incorporating the religious principle into the Constitution, and its effect upon the Jews, said: —',
      },
      {
        ref: 'DAR 566.7',
        names: 'Constitution',
        text: 'the adoption of still further articles of belief, until our Constitution is but a text-book of a sect, beneath whose tyrannical sway all liberty',
      },
      {
        ref: 'DAR 567.1',
        names: 'Constitution',
        text: 'religious cast, — a thing which the framers of our Constitution were careful to exclude from it.',
      },
      {
        ref: 'DAR 567.3',
        names: 'Constitution',
        text: 'The attempt to make any such amendment to the Constitution would be regarded by a large minority, perhaps a majority, of our nation as',
      },
      {
        ref: 'DAR 568.1',
        names: 'Constitution',
        text: 'Among the first bills to be presented to the United States Congress on its assembling in December, 1895, was this same religious amendment of the Constitution.',
      },
      {
        ref: 'DAR 569.1',
        names: 'Constitution',
        text: '“Resolved, That, in view of the controlling power of the Constitution in shaping State as well as national policy, it is of immediate importance',
      },
      {
        ref: 'DAR 569.5',
        names: 'Constitution',
        text: 'because the nation hath not said to them in the Constitution, the supreme rule for our public servants, ‘We charge you to serve us',
      },
      {
        ref: 'DAR 570.1',
        names: 'Constitution',
        text: 'Give us in the national Constitution the simple acknowledgment of the law of God as the supreme law of nations, and all the results',
      },
      {
        ref: 'DAR 573.3',
        names: 'Constitution',
        text: 'the two houses of Congress would stand true to the Constitution which they are sworn to maintain; for this movement means nothing less than',
      },
      {
        ref: 'DAR 574.1',
        names: 'Constitution',
        text: 'This was legislating upon a religious question, which the Constitution expressly forbids.',
      },
      {
        ref: 'DAR 575.1',
        names: 'Bill of Rights',
        text: 'State governments have in their constitutions, or in their adopted “Bill of Rights,” provisions guaranteeing the fullest religious liberty; and the inconsistency of legislating',
      },
      {
        ref: 'SDP 244.1',
        names: 'Constitution',
        text: 'France had attempted to copy the Constitution of the United States, but the effect failed.',
      },
      {
        ref: 'SDP 245.2',
        names: 'Constitution',
        text: 'of the Reformation, as seen in the adoption of the Constitution of the United States, was the result of Puritan faith and courage to',
      },
      {
        ref: 'SSP 73.3',
        names: 'Constitution',
        text: 'The Constitution was adopted in 1789; the sun was darkened in 1780.',
        dated: {
          words: '1789',
          year: {
            year: 1789,
            era: 'AD',
          },
        },
      },
      {
        ref: 'SSP 128.2',
        names: 'Constitution',
        text: 'of men in civil affairs,-blossomed and bore fruit in the Constitution of the United States.',
      },
      {
        ref: 'SSP 237.1',
        names: 'Federal Convention',
        text: 'The Federal Convention, which convened in Philadelphia in the year 1787, was no common meeting; for from the work done by the men who',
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
