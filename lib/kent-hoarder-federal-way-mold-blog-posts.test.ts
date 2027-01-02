import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import LongformPage from '../components/LongformPage';
import { getBlogPost } from '../data/blogPosts';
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

const kentHoarder = getBlogPost('sell-hoarder-house-kent-wa');
const federalWayMold = getBlogPost('sell-house-with-mold-or-water-damage-federal-way-wa');

describe('December 29 Kent and Federal Way posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(getBlogPost('sell-hoarder-house-kent-wa')?.slug, 'sell-hoarder-house-kent-wa');
    assert.equal(
      getBlogPost('sell-house-with-mold-or-water-damage-federal-way-wa')?.slug,
      'sell-house-with-mold-or-water-damage-federal-way-wa'
    );
    assert.ok(kentHoarder);
    assert.ok(federalWayMold);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [kentHoarder, federalWayMold]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-29');
      assert.equal(post.updatedAt, '2026-12-29');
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
      assert.match(visible, /Last updated December 29, 2026/);
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(kentHoarder?.title, 'Selling a Hoarder or Heavy-Repair House in Kent, WA');
    assert.equal(
      federalWayMold?.title,
      'Selling a House with Mold or Water Damage in Federal Way, WA'
    );
  });

  it('links the required pages and official sources', () => {
    assert.ok(kentHoarder);
    assert.ok(federalWayMold);
    const kentHrefs = new Set([
      ...(kentHoarder.related ?? []).map((link) => link.href),
      ...visibleHrefs(kentHoarder),
    ]);
    for (const href of [
      '/areas/kent',
      '/areas/kent/sell-hoarder-house',
      '/sell-hoarder-house',
      '/cash-offer',
      '/success',
      'https://www.kentwa.gov/departments/police-department/code-enforcement',
      'https://www.codepublishing.com/WA/Kent/html/Kent08/Kent0801.html',
      'https://www.codepublishing.com/WA/Kent/html/Kent08/Kent0808.html',
      'https://www.codepublishing.com/WA/Kent/html/Kent14/Kent1402.html',
      'https://kingcounty.gov/en/dept/local-services/buildings-property/codes-complaints/code-enforcement',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://kingcounty.gov/en/dept/kcit/data-information-services/gis-center/maps-apps/parcel-viewer',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80.030',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(kentHrefs.has(href), href);
    }

    const federalWayHrefs = new Set([
      ...(federalWayMold.related ?? []).map((link) => link.href),
      ...visibleHrefs(federalWayMold),
    ]);
    assert.equal(federalWayHrefs.has('/success'), false);
    for (const href of [
      '/areas/federal-way',
      '/areas/federal-way/sell-house-as-is',
      '/sell-house-as-is',
      '/cash-offer',
      'https://www.federalwaywa.gov/page/code-compliance',
      'https://www.federalwaywa.gov/page/permit-center',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay13/FederalWay1343.html',
      'https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/healthy-water-air-soil/indoor-air-quality-mold/mold',
      'https://kingcounty.gov/en/dept/dph/about-king-county/about-public-health/administration/complaints',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.060',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(federalWayHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(kentHoarder);
    assert.ok(federalWayMold);
    const kentSchema = faqJsonLd(kentHoarder.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(kentSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(kentSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Chapter 1\.04/);
    const kentArticle = articleJsonLd(kentHoarder) as { headline: string; dateModified: string };
    assert.equal(kentArticle.headline, kentHoarder.h1);
    assert.equal(kentArticle.dateModified, '2026-12-29');

    const kentHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: kentHoarder, article: kentHoarder })
    );
    assert.match(kentHtml, /Chapter 8\.01/);
    assert.match(
      kentHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/Kent\/html\/Kent08\/Kent0801\.html"/
    );
    assert.match(kentHtml, /href="\/success"/);
    assert.match(kentHtml, /December 29, 2026/);
    assert.match(kentHtml, /KindKey Home Buyers LLC/);
    assert.match(kentHtml, /Last updated December 29, 2026/);

    const moldSchema = faqJsonLd(federalWayMold.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(moldSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(moldSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /mold assessments/);
    const moldArticle = articleJsonLd(federalWayMold) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(moldArticle.headline, federalWayMold.h1);
    assert.equal(moldArticle.dateModified, '2026-12-29');

    const moldHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: federalWayMold, article: federalWayMold })
    );
    assert.match(moldHtml, /Chapter 13\.43/);
    assert.match(
      moldHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/FederalWay\/html\/FederalWay13\/FederalWay1343\.html"/
    );
    assert.match(moldHtml, /December 29, 2026/);
    assert.match(moldHtml, /KindKey Home Buyers LLC/);
    assert.match(moldHtml, /Last updated December 29, 2026/);
  });
});
