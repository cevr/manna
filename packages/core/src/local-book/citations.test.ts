import { describe, expect, it } from 'bun:test';
import { Option } from 'effect';

import { placeOf, readCitations } from './citations.js';

const verses = (text: string, place = Option.none<{ book: number; chapter: number }>()) =>
  readCitations(text, place).citations.map((citation) => ({
    title: citation.title,
    linked: citation.linked,
    verses: citation.verses.map((at) => `${String(at.chapter)}:${String(at.verse)}`),
  }));

describe('readCitations', () => {
  it('reads a citation with its book, titled with its first verse in full', () => {
    expect(verses('treasures in Egypt." Heb. 11:26. People in that age')).toEqual([
      { title: 'Hebrews 11:26', linked: 'Heb. 11:26', verses: ['11:26'] },
    ]);
  });

  it('reads ranges and lists, old abbreviations and Roman ordinals', () => {
    expect(verses('1 Cor. 10:2-4. And I Peter 1:9, 10; Eze. 18:4; Cant. 2:1')).toEqual([
      { title: '1 Corinthians 10:2', linked: '1 Cor. 10:2-4', verses: ['10:2', '10:3', '10:4'] },
      { title: '1 Peter 1:9', linked: 'I Peter 1:9, 10', verses: ['1:9', '1:10'] },
      { title: 'Ezekiel 18:4', linked: 'Eze. 18:4', verses: ['18:4'] },
      { title: 'Song of Solomon 2:1', linked: 'Cant. 2:1', verses: ['2:1'] },
    ]);
  });

  it('reads a verse of a one-chapter book printed with no chapter as chapter 1, and no other book so', () => {
    expect(verses('Jude 14, 15. 2 John 7. Obad. 21. John 7. Gen. 3 tells it.')).toEqual([
      { title: 'Jude 1:14', linked: 'Jude 14, 15', verses: ['1:14', '1:15'] },
      { title: '2 John 1:7', linked: '2 John 7', verses: ['1:7'] },
      { title: 'Obadiah 1:21', linked: 'Obad. 21', verses: ['1:21'] },
    ]);
  });

  it('keeps a number past 3 before a capitalised word in the list', () => {
    expect(verses('Eze. 23:2-4, 43 Jer. 3:1').map((cited) => cited.verses.length)).toEqual([4, 1]);
  });

  it('leaves a number before the next book to that book', () => {
    expect(verses('Rom. 6:23, 2 Peter 1:21; 3:9').map((cited) => cited.verses)).toEqual([
      ['6:23'],
      ['1:21', '3:9'],
    ]);
  });

  it('reads "Verse n" and "chap. c:v" against the chapter cited before, across paragraphs', () => {
    const first = readCitations('the prophet Esaias." Acts 8:30.', Option.none());
    const second = readCitations(
      '"How can I?" Verse 31. Then Verses 34, 35 and chap. 9:1-2.',
      first.place,
    );
    expect(
      second.citations.map((citation) => [citation.title, citation.linked, citation.verses.length]),
    ).toEqual([
      ['Acts 8:31', '31', 1],
      ['Acts 8:34', '34, 35', 2],
      ['Acts 9:1', '9:1-2', 2],
    ]);
    expect(second.nodes[0]).toEqual({ _tag: 'Text', text: '"How can I?" Verse ' });
  });

  it('reads "chap. c:v" of a book named in words just before it, not the book cited last', () => {
    const reading = readCitations(
      'hated his own flesh. Eph. 5:29); but St. Matthew (chap. 10:37), and Matthew, chap. 10:38, and In chap. 5:3.',
      Option.none(),
    );
    expect(reading.citations.map((citation) => [citation.title, citation.linked])).toEqual([
      ['Ephesians 5:29', 'Eph. 5:29'],
      ['Matthew 10:37', '10:37'],
      ['Matthew 10:38', '10:38'],
      ['Matthew 5:3', '5:3'],
    ]);
  });

  it('keeps a citation the KJV lacks as text and reports it', () => {
    const reading = readCitations('Matt. 24:55 and Verse 3 alone', Option.none());
    expect(reading.citations).toEqual([]);
    expect(reading.unread).toEqual(['Matt. 24:55']);
    expect(reading.nodes).toEqual([{ _tag: 'Text', text: 'Matt. 24:55 and Verse 3 alone' }]);
  });

  it('reads no citation in prose that only looks like one', () => {
    expect(verses('In 1844, at 3:00 the job was done; is 4:5 a time?')).toEqual([]);
  });

  it('reads a place named in full or in short, and none for a chapter the KJV lacks', () => {
    expect(placeOf('Exodus 16')).toEqual(Option.some({ book: 2, chapter: 16 }));
    expect(placeOf('I Cor. 13')).toEqual(Option.some({ book: 46, chapter: 13 }));
    expect(placeOf('Jude 2')).toEqual(Option.none());
    expect(placeOf('Verse 27')).toEqual(Option.none());
  });
});
