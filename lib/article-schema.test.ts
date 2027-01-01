import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ArticleFaq from '../components/ArticleFaq';
import { blogPosts, blogPostsNewestFirst } from '../data/blogPosts';
import { articleJsonLd } from './seo';

const rewritten = [
  'sell-house-with-unpermitted-work-maple-valley-wa',
  'sell-fire-damaged-house-south-hill-wa',
  'behind-on-payments-kenmore-wa',
  'selling-an-inherited-or-probate-house-orting-wa',
] as const;

function visibleWords(post: (typeof blogPosts)[number]) {
  const parts = [
    post.h1,
    post.description,
    ...post.intro,
    ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
    post.callout ?? '',
  ];
  return parts
    .join(' ')
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, '$1')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

describe('blog article schema and index order', () => {
  it('sorts the blog index newest publishedAt first', () => {
    const sorted = blogPostsNewestFirst();
    const first = sorted[0];
    const second = sorted[1];
    const last = sorted[sorted.length - 1];
    assert.ok(first && second && last);
    assert.equal(first.publishedAt >= second.publishedAt, true);
    assert.equal(first.slug, 'selling-an-inherited-or-probate-house-kent-wa');
    assert.equal(last.publishedAt <= first.publishedAt, true);
    const dates = sorted.map((post) => post.publishedAt);
    const copy = [...dates].sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
    assert.deepEqual(dates, copy);
  });

  it('uses lastUpdated as dateModified and a Person author only when named', () => {
    const post = blogPosts.find((entry) => entry.slug === rewritten[0]);
    assert.ok(post);
    const schema = articleJsonLd(post);
    assert.equal(schema.dateModified, '2026-12-18');
    assert.equal(schema.author['@type'], 'Organization');

    const named = articleJsonLd({ ...post, authorName: 'A Confirmed Author' });
    assert.equal(named.author['@type'], 'Person');
    assert.equal(named.author.name, 'A Confirmed Author');
    assert.equal(JSON.stringify(schema).includes('Eddie Demchuk'), false);
  });

  it('keeps rewritten posts in range, with open FAQ answers in the HTML', () => {
    for (const slug of rewritten) {
      const post = blogPosts.find((entry) => entry.slug === slug);
      assert.ok(post, slug);
      assert.equal(post.lastUpdated, '2026-12-18');
      assert.equal(post.slug, slug);
      const count = visibleWords(post);
      assert.equal(count >= 1000 && count <= 1500, true, `${slug} ${count}`);
      for (const section of post.sections) {
        assert.match(section.heading, /\?$/);
      }
      const html = renderToStaticMarkup(createElement(ArticleFaq, { items: post.faqs }));
      assert.equal(html.includes('<details open'), true, slug);
      assert.equal(html.includes(post.faqs[0].answer), true, slug);
    }
  });
});
