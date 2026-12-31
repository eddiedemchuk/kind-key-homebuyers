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

const federalWay = getBlogPost('sell-hoarder-house-federal-way-wa');
const tacoma = getBlogPost('sell-house-with-mold-or-water-damage-tacoma-wa');

describe('December 31 Federal Way and Tacoma posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-hoarder-house-federal-way-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-mold-or-water-damage-tacoma-wa')
        .length,
      1
    );
    assert.ok(federalWay);
    assert.ok(tacoma);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [federalWay, tacoma]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-31');
      assert.equal(post.updatedAt, '2026-12-31');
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
      assert.match(visible, /Last updated December 31, 2026/);
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(federalWay?.title, 'Selling a Hoarder or Heavy-Repair House in Federal Way, WA');
    assert.equal(tacoma?.title, 'Selling a House with Mold or Water Damage in Tacoma, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(federalWay);
    assert.ok(tacoma);
    const federalWayHrefs = new Set([
      ...(federalWay.related ?? []).map((link) => link.href),
      ...visibleHrefs(federalWay),
    ]);
    for (const href of [
      '/areas/federal-way',
      '/areas/federal-way/sell-hoarder-house',
      '/sell-hoarder-house',
      '/cash-offer',
      '/success',
      'https://www.federalwaywa.gov/page/code-compliance',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay13/FederalWay1343.html',
      'https://kingcounty.gov/en/dept/local-services/buildings-property/codes-complaints/code-enforcement',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://kingcounty.gov/en/dept/kcit/data-information-services/gis-center/maps-apps/parcel-viewer',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(federalWayHrefs.has(href), href);
    }

    const tacomaHrefs = new Set([
      ...(tacoma.related ?? []).map((link) => link.href),
      ...visibleHrefs(tacoma),
    ]);
    assert.equal(tacomaHrefs.has('/success'), false);
    for (const href of [
      '/areas/tacoma',
      '/areas/tacoma/sell-house-as-is',
      '/sell-house-as-is',
      '/cash-offer',
      'https://tpchd.org/homes/healthy-homes/mold/',
      'https://tacoma.gov/government/departments/planning-and-development-services/regulatory-compliance/',
      'https://tacoma.gov/government/departments/planning-and-development-services/regulatory-compliance/international-property-maintenance-code/',
      'https://ecode360.com/48381745',
      'https://ecode360.com/48389383',
      'https://www.piercecountywa.gov/93/Auditor',
      'https://www.piercecountywa.gov/95/Clerk-of-the-Superior-Court',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.060',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
      'https://doh.wa.gov/community-and-environment/contaminants/mold',
    ]) {
      assert.ok(tacomaHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(federalWay);
    assert.ok(tacoma);
    const federalWaySchema = faqJsonLd(federalWay.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(federalWaySchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(federalWaySchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Code Compliance/);
    const federalWayArticle = articleJsonLd(federalWay) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(federalWayArticle.headline, federalWay.h1);
    assert.equal(federalWayArticle.dateModified, '2026-12-31');

    const federalWayHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: federalWay, article: federalWay })
    );
    assert.match(federalWayHtml, /Code Compliance/);
    assert.match(
      federalWayHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/FederalWay\/html\/FederalWay01\/FederalWay0115\.html"/
    );
    assert.match(federalWayHtml, /href="\/success"/);
    assert.match(federalWayHtml, /December 31, 2026/);
    assert.match(federalWayHtml, /KindKey Home Buyers LLC/);
    assert.match(federalWayHtml, /Last updated December 31, 2026/);

    const tacomaSchema = faqJsonLd(tacoma.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(tacomaSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(tacomaSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Tacoma-Pierce County/);
    const tacomaArticle = articleJsonLd(tacoma) as { headline: string; dateModified: string };
    assert.equal(tacomaArticle.headline, tacoma.h1);
    assert.equal(tacomaArticle.dateModified, '2026-12-31');

    const tacomaHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: tacoma, article: tacoma })
    );
    assert.match(tacomaHtml, /Tacoma-Pierce County Health Department/);
    assert.match(tacomaHtml, /href="https:\/\/ecode360.com\/48381745"/);
    assert.match(tacomaHtml, /December 31, 2026/);
    assert.match(tacomaHtml, /KindKey Home Buyers LLC/);
    assert.match(tacomaHtml, /Last updated December 31, 2026/);
  });
});
