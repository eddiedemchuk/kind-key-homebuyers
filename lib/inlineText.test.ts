import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseInline } from './inlineText';

describe('parseInline', () => {
  it('keeps plain text and turns https markdown links into anchors', () => {
    const parts = parseInline(
      'Read [RCW 61.34](https://app.leg.wa.gov/RCW/default.aspx?cite=61.34) before you sign.'
    );
    assert.deepEqual(parts, [
      { type: 'text', text: 'Read ' },
      {
        type: 'link',
        label: 'RCW 61.34',
        href: 'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
      },
      { type: 'text', text: ' before you sign.' },
    ]);
  });

  it('does not treat a relative path as a link', () => {
    const parts = parseInline('See [the city page](/areas/kent) for the hub.');
    assert.deepEqual(parts, [
      { type: 'text', text: 'See [the city page](/areas/kent) for the hub.' },
    ]);
  });
});
