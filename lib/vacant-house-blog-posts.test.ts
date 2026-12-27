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

const kent = getBlogPost('selling-a-vacant-house-kent-wa');
const federalWay = getBlogPost('selling-a-vacant-house-federal-way-wa');

describe('December 27 Kent and Federal Way vacant-house posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'selling-a-vacant-house-kent-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'selling-a-vacant-house-federal-way-wa').length,
      1
    );
    assert.ok(kent);
    assert.ok(federalWay);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [kent, federalWay]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-27');
      assert.equal(post.updatedAt, '2026-12-27');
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
      assert.match(visible, /Last updated December 27, 2026/);
      assert.match(visible, /Snohomish County/);
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(kent?.title, 'Selling a Vacant House in Kent, WA');
    assert.equal(federalWay?.title, 'Selling a Vacant House in Federal Way, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(kent);
    assert.ok(federalWay);
    const kentHrefs = new Set([
      ...(kent.related ?? []).map((link) => link.href),
      ...visibleHrefs(kent),
    ]);
    assert.equal(kentHrefs.has('/success'), false);
    for (const href of [
      '/areas/kent',
      '/areas/kent/sell-vacant-house',
      '/sell-vacant-house',
      '/cash-offer',
      'https://www.kentwa.gov/departments/police-department/code-enforcement',
      'https://www.codepublishing.com/WA/Kent/html/Kent14/Kent1402.html',
      'https://www.codepublishing.com/WA/Kent/html/Kent07/Kent0701.html',
      'https://www.kentwa.gov/pay-and-apply/utility-services-and-billing',
      'https://kingcounty.gov/en/dept/assessor',
      'https://kingcounty.gov/en/dept/executive-services/buildings-property/treasury-operations',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.67.210',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=9A.52.070',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
    ]) {
      assert.ok(kentHrefs.has(href), href);
    }

    const federalWayHrefs = new Set([
      ...(federalWay.related ?? []).map((link) => link.href),
      ...visibleHrefs(federalWay),
    ]);
    assert.equal(federalWayHrefs.has('/success'), false);
    for (const href of [
      '/areas/federal-way',
      '/areas/federal-way/sell-vacant-house',
      '/sell-vacant-house',
      '/cash-offer',
      'https://www.federalwaywa.gov/page/code-compliance',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay07/FederalWay0703.html',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay13/FederalWay1343.html',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html',
      'https://www.lakehavenwsd.gov/35/My-Account',
      'https://kingcounty.gov/en/dept/assessor',
      'https://kingcounty.gov/en/dept/executive-services/buildings-property/treasury-operations',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=57.08.081',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=9A.52.070',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
    ]) {
      assert.ok(federalWayHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(kent);
    assert.ok(federalWay);
    const kentSchema = faqJsonLd(kent.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(kentSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(kentSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /KCC 14\.02\.100/);
    const kentArticle = articleJsonLd(kent) as { headline: string; dateModified: string };
    assert.equal(kentArticle.headline, kent.h1);
    assert.equal(kentArticle.dateModified, '2026-12-27');

    const kentHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: kent, article: kent })
    );
    assert.match(kentHtml, /KCC 14\.02\.100/);
    assert.match(
      kentHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/Kent\/html\/Kent14\/Kent1402\.html"/
    );
    assert.match(kentHtml, /December 27, 2026/);
    assert.match(kentHtml, /KindKey Home Buyers LLC/);
    assert.match(kentHtml, /Last updated December 27, 2026/);

    const federalWaySchema = faqJsonLd(federalWay.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(federalWaySchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(federalWaySchema.mainEntity[2]?.acceptedAnswer.text ?? '', /Lakehaven|Highline/);
    const federalWayArticle = articleJsonLd(federalWay) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(federalWayArticle.headline, federalWay.h1);
    assert.equal(federalWayArticle.dateModified, '2026-12-27');

    const federalWayHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: federalWay, article: federalWay })
    );
    assert.match(federalWayHtml, /Lakehaven/);
    assert.match(
      federalWayHtml,
      /href="https:\/\/app\.leg\.wa\.gov\/RCW\/default\.aspx\?cite=57\.08\.081"/
    );
    assert.match(federalWayHtml, /December 27, 2026/);
    assert.match(federalWayHtml, /KindKey Home Buyers LLC/);
    assert.match(federalWayHtml, /Last updated December 27, 2026/);
  });
});
