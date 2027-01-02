import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import LongformPage from '../components/LongformPage';
import { blogPosts, getBlogPost } from '../data/blogPosts';
import type { BlogPost } from './content';
import { visibleInlineText } from './inline-text';
import { articleJsonLd, faqJsonLd } from './seo';

function articleWords(post: BlogPost) {
  const chunks = [
    ...post.intro,
    post.callout ?? '',
    ...post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ];
  return visibleInlineText(chunks.join(' ')).split(/\s+/).filter(Boolean).length;
}

function visibleHrefs(post: BlogPost) {
  const chunks = [
    ...post.intro,
    ...post.sections.flatMap((section) => section.paragraphs),
    ...post.faqs.map((faq) => faq.answer),
  ];
  return [...chunks.join('\n').matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map(
    (match) => match[2] ?? ''
  );
}

const auburn = getBlogPost('sell-hoarder-house-auburn-wa');
const kent = getBlogPost('sell-house-with-mold-or-water-damage-kent-wa');

describe('December 28 Auburn hoarder and Kent mold posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-hoarder-house-auburn-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-mold-or-water-damage-kent-wa')
        .length,
      1
    );
    assert.ok(auburn);
    assert.ok(kent);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [auburn, kent]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-28');
      assert.equal(post.updatedAt, '2026-12-28');
      assert.equal(post.h1, post.title);
      const words = articleWords(post);
      assert.ok(words >= 1000 && words <= 1500, `${post.slug} has ${words} words`);
      const visible = visibleInlineText(
        [...post.intro, ...post.sections.flatMap((section) => section.paragraphs)].join(' ')
      );
      assert.match(visible, /KindKey Home Buyers LLC|KindKey buys/);
      assert.match(visible, /640 1st St SW, Auburn, WA 98001/);
      assert.match(visible, /\(206\) 519-5463/);
      assert.match(visible, /not a real estate agent or broker/);
      assert.match(visible, /Last updated December 28, 2026/);
      assert.match(visible, /Snohomish County/);
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(auburn?.title, 'Selling a Hoarder or Heavy-Repair House in Auburn, WA');
    assert.equal(kent?.title, 'Selling a House with Mold or Water Damage in Kent, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(auburn);
    assert.ok(kent);
    const auburnHrefs = new Set([
      ...(auburn.related ?? []).map((link) => link.href),
      ...visibleHrefs(auburn),
    ]);
    assert.equal(auburnHrefs.has('/success'), false);
    for (const href of [
      '/areas/auburn',
      '/areas/auburn/sell-hoarder-house',
      '/sell-hoarder-house',
      '/cash-offer',
      'https://www.auburnwa.gov/city_hall/community_development/code_compliance',
      'https://www.auburnwa.gov/city_hall/community_development/code_compliance/frequently_asked_questions',
      'https://auburn.municipal.codes/ACC/8.12.020',
      'https://auburn.municipal.codes/ACC/8.12.060',
      'https://auburn.municipal.codes/ACC/8.12.080',
      'https://auburn.municipal.codes/ACC/15.07.010',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://www.piercecountywa.gov/93/Auditor',
      'https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/healthy-water-air-soil/indoor-air-quality-mold/mold',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(auburnHrefs.has(href), href);
    }

    const kentHrefs = new Set([
      ...(kent.related ?? []).map((link) => link.href),
      ...visibleHrefs(kent),
    ]);
    assert.equal(kentHrefs.has('/success'), false);
    for (const href of [
      '/areas/kent',
      '/areas/kent/sell-house-as-is',
      '/sell-house-as-is',
      '/cash-offer',
      'https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/healthy-water-air-soil/indoor-air-quality-mold/mold',
      'https://kingcounty.gov/en/dept/dph/about-king-county/about-public-health/administration/complaints',
      'https://www.kentwa.gov/departments/police-department/code-enforcement',
      'https://www.codepublishing.com/WA/Kent/html/Kent14/Kent1402.html',
      'https://www.kentwa.gov/pay-and-apply/apply-for-a-permit/residential-building-permits',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.060',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(kentHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(auburn);
    assert.ok(kent);
    const auburnSchema = faqJsonLd(auburn.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(auburnSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(auburnSchema.mainEntity[2]?.acceptedAnswer.text ?? '', /ACC 8\.12\.020/);
    const auburnArticle = articleJsonLd(auburn) as { headline: string; dateModified: string };
    assert.equal(auburnArticle.headline, auburn.h1);
    assert.equal(auburnArticle.dateModified, '2026-12-28');

    const auburnHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: auburn, article: auburn })
    );
    assert.match(auburnHtml, /ACC 8\.12\.020/);
    assert.match(auburnHtml, /href="https:\/\/auburn\.municipal\.codes\/ACC\/8\.12\.020"/);
    assert.match(auburnHtml, /December 28, 2026/);
    assert.match(auburnHtml, /KindKey Home Buyers LLC/);
    assert.match(auburnHtml, /Last updated December 28, 2026/);

    const kentSchema = faqJsonLd(kent.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(kentSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(kentSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Public Health/);
    const kentArticle = articleJsonLd(kent) as { headline: string; dateModified: string };
    assert.equal(kentArticle.headline, kent.h1);
    assert.equal(kentArticle.dateModified, '2026-12-28');

    const kentHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: kent, article: kent })
    );
    assert.match(kentHtml, /KCC 14\.02\.080/);
    assert.match(
      kentHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/Kent\/html\/Kent14\/Kent1402\.html"/
    );
    assert.match(kentHtml, /December 28, 2026/);
    assert.match(kentHtml, /KindKey Home Buyers LLC/);
    assert.match(kentHtml, /Last updated December 28, 2026/);
  });
});
