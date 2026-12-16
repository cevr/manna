/**
 * The book's contents (A pp. 5-9), as printed: each title and the page it
 * starts on, in the printed (alphabetical) order. Read from archive.org's
 * ABBYY text of the Toronto copy and the tesseract text of A, each garbled
 * page number settled against the reading's first page in the scan.
 */

export interface ContentsEntry {
  readonly title: string;
  readonly page: number;
}

const PRINTED = `Absent from the Body|163
A Good Conscience|487
A Great Prophetic Period|92
A Happy Home, and How to Make It|567
Answers to Prayer|482
A Remarkable Symbol|29
Attributes of God|468
Backsliding|458
Baptism|265
Bible Sanctification|334
Ceremonial Sabbaths|126
Cheerfulness|510
Christ the Way of Life|135
Comfort in Affliction|445
Confession|430
Consecration|120
Conversion|262
Danger of Covetousness|339
Debts|503
Departing and Being with Christ|162
Diligence|554
Duties of Parents and Children|347
Eight Prominent Lines of Prophecy|429
Elijah the Prophet|365
Envy and Jealousy|523
Eternal Life|571
Everlasting Punishment|141
Evidences of Acceptance with God|439
Exaltation|538
False Shepherds|577
Fate of the Transgressor|138
Forgiving One Another|495
Four Great Monarchies|25
Free-Will Offerings|436
God's Memorial|276
God's Willingness to Forgive|465
Good Health|298
Gossiping|456
Healing|478
Home of the Saved|172
Hope|546
Hospitality|550
Hypocrisy|517
Importance of Obedience|278
Importance of Prayer|324
Importance of Sound Doctrine|188
Increase of Knowledge|223
Institution of the Sabbath|48
Justification by Faith|343
Law and Gospel|272
Length of the Day of the Lord|451
Living Souls|158
Lost Time|318
Magnified by Christ|197
Manner of Christ's Coming|71
Manner of Observing the Sabbath|490
Meditation and Prayer|476
Missionary Work|353
Modern Forms of Intemperance|301
Moral Obligation in the Patriarchal Age|269
National Distinction|453
Nature of God's Law|110
New Testament Sabbath|57
Not Justified by the Law|196
Order of Events Connected with the Millennium|219
Origin, History, and Destiny of Satan|210
Our Lord's Great Prophecy|35
Our Words|508
Patience|548
Penalty for Transgression|199
Perfection of Character|575
Praise and Thanksgiving|442
Present Truth|382
Presumption|515
Pride|493
Promises for the Children|449
Promises to the Overcomer|580
Prophecies Relating to Christ|532
Prophetic History of the World|17
Reconciled to God|471
Regeneration|432
Repentance|113
Results of Disobedience|282
Return of the Jews|361
Reverence for the House of God|473
Riches|500
Sabbath Reform|129
Salvation|529
Saving Faith|329
Searching the Scriptures|11
Selfishness|520
Signs of the Times|65
Sin|526
Sobriety|512
Social Purity|368
Spiritual Gifts|288
Spiritualism|215
Submission|541
Sufferings of Christ|149
Sunday Sacredness|52
Support of the Ministry|292
Temperance|295
The Atonement in the New Testament|88
The Atonement in the Old Testament|81
The Change of the Sabbath|60
The Christian Armor|337
The Lord's Day|123
The Day which the Lord Hath Made|404
The Divinity of Christ|255
The Eastern Question|391
The End of the Law|195
The First Angel's Message|98
The First Symbol of Revelation 13|231
The Gentile Sabbath|201
The Gospel in the Old Testament|310
The Grace of Humility|322
The Grace of Meekness|351
The Intermediate State|144
The Judgment|75
The Just Recompense|536
The Kingdoms of Grace and Glory|177
The Last Nation Noticed in Prophecy|226
The Lord's Supper|379
The Love of God|258
The "Mark" of Apostasy|240
The Marriage Institution|557
The Millennium|43
The Ministration of Good Angels|205
The National Reform Movement|248
The New Birth|117
The New Jerusalem|181
The Ordinance of Humility|375
The Perpetuity of the Law|190
The Poor, and Our Duty toward Them|349
The Resurrection|147
The Rich Man and Lazarus|168
The Sabbath in History|400
The Second Angel's Message|103
The Seven Churches|413
The Seven Last Plagues|251
The Seven Seals|407
The Seventh Part of Time|397
The Seven Trumpets|419
The "Sign" of Loyalty|244
The Spirits in Prison|165
The Sure Word of Prophecy|14
The Thief on the Cross|159
The Third Angel's Message|107
The True Israel of God|357
The Two Covenants|312
The Two Families|569
The Two Laws|184
The Game of Life|585
The World's Curse|305
Trusting in Jesus|505
Unbelief|461
Union of Church and State|235
Unity of Believers|497
Vows|484
Walking in the Light|372
What Is Man?|154
What Was Abolished by Christ?|193
Wisdom|389
Work of the Holy Spirit|285`;

/** Every line of the contents. */
export const CONTENTS: readonly ContentsEntry[] = PRINTED.split('\n').map((line) => {
  const [title = '', page = '0'] = line.split('|');
  return { title, page: Number(page) };
});
