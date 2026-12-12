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
    expect(styleTeachingLines(html)).toContain('↗ one: Judg 2:10 (knew not)</p><p>⇄ Two schools');
  });
});
