import { describe, expect, it } from 'bun:test';

import { styleTeachingLines } from '../../src/lib/apple-notes-utils.js';

describe('a teaching styled for Apple Notes', () => {
  it("makes a verse bullet's reference bold and its gloss muted italic", () => {
    const html = Bun.markdown.html('- _Dan 1:6._ "Now among these" — "among these": four named\n');
    expect(styleTeachingLines(html)).toContain(
      '<li><b>Dan 1:6.</b> &quot;Now among these&quot; <font color="#8a8a8e"><i>— &quot;among these&quot;: four named</i></font></li>',
    );
  });

  it('leaves a bullet that is not a verse as it was', () => {
    const html = Bun.markdown.html('- Then take the household out — Rev 18:4\n');
    expect(styleTeachingLines(html)).toBe(html);
  });

  it('keeps each line of a paragraph on its own line', () => {
    const html = Bun.markdown.html('↗ one: Judg 2:10 (knew not)\n⇄ Two schools\n');
    expect(styleTeachingLines(html)).toContain(
      '(knew not)</b></font></p><p><font color="#8a74b8"><b>⇄</b></font> Two schools',
    );
  });

  it("colours a thread's name and styles the verses under it like any verse", () => {
    const html = Bun.markdown.html(
      '- ↗ whose servant\n  - _John 8:36._ "free indeed" — the Son breaks the mastery\n',
    );
    const styled = styleTeachingLines(html);
    expect(styled).toContain('<li><font color="#2f8f8f"><b>↗ whose servant</b></font>');
    expect(styled).toContain(
      '<li><b>John 8:36.</b> &quot;free indeed&quot; <font color="#8a8a8e"><i>— the Son breaks the mastery</i></font></li>',
    );
  });

  it('colours the mark of an objection and of a question to the audience', () => {
    const styled = styleTeachingLines(
      Bun.markdown.html('Ask: What do I love?\n\n? Is it literal? → No — Isa 58:12\n'),
    );
    expect(styled).toContain('<p><font color="#5c8f4e"><b>Ask:</b></font> What do I love?</p>');
    expect(styled).toContain(
      '<p><font color="#b5762a"><b>?</b></font> Is it literal? → No — Isa 58:12</p>',
    );
  });

  it('styles a verse the same when a blank line parts it from the threads in one list', () => {
    const styled = styleTeachingLines(
      Bun.markdown.html(
        '- _Dan 1:8._ "But Daniel purposed" — the first But\n\n- ↗ the few\n  - _Matt 7:14._ "few there be" — the rule\n',
      ),
    );
    expect(styled).toContain(
      '<li><b>Dan 1:8.</b> &quot;But Daniel purposed&quot; <font color="#8a8a8e"><i>— the first But</i></font>',
    );
    expect(styled).toContain('<li><font color="#2f8f8f"><b>↗ the few</b></font>');
    expect(styled).not.toContain('<li><p>');
  });
});
