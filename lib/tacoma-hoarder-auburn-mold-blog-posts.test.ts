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

const tacomaHoarder = getBlogPost('sell-hoarder-house-tacoma-wa');
const auburnMold = getBlogPost('sell-house-with-mold-or-water-damage-auburn-wa');

describe('December 30 Tacoma and Auburn posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-hoarder-house-tacoma-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-mold-or-water-damage-auburn-wa')
        .length,
      1
    );
    assert.ok(tacomaHoarder);
    assert.ok(auburnMold);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [tacomaHoarder, auburnMold]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-30');
      assert.equal(post.updatedAt, '2026-12-30');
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
      assert.match(visible, /Last updated December 30, 2026/);
      assert.match(visible, /Snohomish County/);
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(tacomaHoarder?.title, 'Selling a Hoarder or Heavy-Repair House in Tacoma, WA');
    assert.equal(auburnMold?.title, 'Selling a House with Mold or Water Damage in Auburn, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(tacomaHoarder);
    assert.ok(auburnMold);
    const tacomaHrefs = new Set([
      ...(tacomaHoarder.related ?? []).map((link) => link.href),
      ...visibleHrefs(tacomaHoarder),
    ]);
    assert.equal(tacomaHrefs.has('/success'), false);
    for (const href of [
      '/areas/tacoma',
      '/areas/tacoma/sell-hoarder-house',
      '/sell-hoarder-house',
      '/cash-offer',
      'https://tacoma.gov/government/departments/planning-and-development-services/regulatory-compliance/',
      'https://tacoma.gov/services/tacoma-first-311-services/',
      'https://tacoma.gov/IPMC',
      'https://ecode360.com/48389383',
      'https://ecode360.com/48389127',
      'https://ecode360.com/48381745',
      'https://www.piercecountywa.gov/codeenforcement',
      'https://www.piercecountywa.gov/93/Auditor',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80.030',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(tacomaHrefs.has(href), href);
    }

    const auburnHrefs = new Set([
      ...(auburnMold.related ?? []).map((link) => link.href),
      ...visibleHrefs(auburnMold),
    ]);
    assert.equal(auburnHrefs.has('/success'), false);
    for (const href of [
      '/areas/auburn',
      '/areas/auburn/sell-house-as-is',
      '/sell-house-as-is',
      '/cash-offer',
      'https://www.auburnwa.gov/city_hall/community_development/code_compliance',
      'https://auburn.municipal.codes/ACC/8.12.060',
      'https://auburn.municipal.codes/ACC/8.12.080',
      'https://auburn.municipal.codes/ACC/15.07.010',
      'https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/healthy-water-air-soil/indoor-air-quality-mold/mold',
      'https://kingcounty.gov/en/dept/dph/about-king-county/about-public-health/administration/complaints',
      'https://tpchd.org/homes/healthy-homes/mold/',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://www.piercecountywa.gov/93/Auditor',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.060',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(auburnHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(tacomaHoarder);
    assert.ok(auburnMold);
    const tacomaSchema = faqJsonLd(tacomaHoarder.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(tacomaSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(tacomaSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Chapter 8\.30/);
    const tacomaArticle = articleJsonLd(tacomaHoarder) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(tacomaArticle.headline, tacomaHoarder.h1);
    assert.equal(tacomaArticle.dateModified, '2026-12-30');

    const tacomaHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: tacomaHoarder, article: tacomaHoarder })
    );
    assert.match(tacomaHtml, /Chapter 8\.30/);
    assert.match(tacomaHtml, /href="https:\/\/ecode360.com\/48389383"/);
    assert.match(tacomaHtml, /December 30, 2026/);
    assert.match(tacomaHtml, /KindKey Home Buyers LLC/);
    assert.match(tacomaHtml, /Last updated December 30, 2026/);

    const moldSchema = faqJsonLd(auburnMold.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(moldSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(moldSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Public Health/);
    const moldArticle = articleJsonLd(auburnMold) as { headline: string; dateModified: string };
    assert.equal(moldArticle.headline, auburnMold.h1);
    assert.equal(moldArticle.dateModified, '2026-12-30');

    const moldHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: auburnMold, article: auburnMold })
    );
    assert.match(moldHtml, /ACC 8\.12\.060/);
    assert.match(moldHtml, /href="https:\/\/auburn\.municipal\.codes\/ACC\/8\.12\.060"/);
    assert.match(moldHtml, /December 30, 2026/);
    assert.match(moldHtml, /KindKey Home Buyers LLC/);
    assert.match(moldHtml, /Last updated December 30, 2026/);
  });
});
