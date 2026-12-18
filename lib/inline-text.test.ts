import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { isAllowedHref, parseInline, visibleInlineText } from './inline-text';

describe('inline text', () => {
  it('keeps plain sentences unchanged', () => {
    const text = 'KindKey buys the house as it sits.';
    assert.equal(visibleInlineText(text), text);
    assert.deepEqual(parseInline(text), [{ type: 'text', text }]);
  });

  it('turns official and internal markdown into links', () => {
    const text =
      'Read [RCW 11.68](https://app.leg.wa.gov/RCW/default.aspx?cite=11.68) and the [Kent page](/areas/kent).';
    assert.equal(visibleInlineText(text), 'Read RCW 11.68 and the Kent page.');
    const parts = parseInline(text);
    assert.equal(parts[1]?.type, 'link');
    if (parts[1]?.type === 'link') {
      assert.equal(parts[1].external, true);
      assert.equal(parts[1].href, 'https://app.leg.wa.gov/RCW/default.aspx?cite=11.68');
    }
    assert.equal(parts[3]?.type, 'link');
    if (parts[3]?.type === 'link') {
      assert.equal(parts[3].external, false);
      assert.equal(parts[3].href, '/areas/kent');
    }
  });

  it('rejects javascript and protocol-relative hrefs', () => {
    assert.equal(isAllowedHref('javascript:alert(1)'), false);
    assert.equal(isAllowedHref('//evil.example'), false);
    assert.equal(visibleInlineText('[x](javascript:alert(1))'), '[x](javascript:alert(1))');
  });
});
