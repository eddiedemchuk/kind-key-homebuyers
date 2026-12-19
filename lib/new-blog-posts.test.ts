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

const kent = getBlogPost('selling-an-inherited-or-probate-house-kent-wa');
const tacoma = getBlogPost('sell-house-with-tenants-tacoma-wa');

describe('December 18 Kent and Tacoma posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'selling-an-inherited-or-probate-house-kent-wa')
        .length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-tenants-tacoma-wa').length,
      1
    );
    assert.ok(kent);
    assert.ok(tacoma);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [kent, tacoma]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-18');
      assert.equal(post.updatedAt, '2026-12-18');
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
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(kent?.title, 'Selling an Inherited or Probate House in Kent, WA');
    assert.equal(tacoma?.title, 'Selling a House with Tenants in Tacoma, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(kent);
    assert.ok(tacoma);
    const kentHrefs = new Set([
      ...(kent.related ?? []).map((link) => link.href),
      ...visibleHrefs(kent),
    ]);
    for (const href of [
      '/areas/kent',
      '/areas/kent/sell-inherited-probate-house',
      '/sell-inherited-probate-house',
      '/cash-offer',
      '/success',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=11.40',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=11.68',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=11.62.010',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.80',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=82.45.010',
      'https://app.leg.wa.gov/WAC/default.aspx?cite=458-61A-202',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(kentHrefs.has(href), href);
    }

    const tacomaHrefs = new Set([
      ...(tacoma.related ?? []).map((link) => link.href),
      ...visibleHrefs(tacoma),
    ]);
    assert.equal(tacomaHrefs.has('/success'), false);
    for (const href of [
      '/areas/tacoma',
      '/areas/tacoma/sell-house-with-tenants',
      '/sell-house-with-tenants',
      '/cash-offer',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.650',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.280',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.270',
    ]) {
      assert.ok(tacomaHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(kent);
    const schema = faqJsonLd(kent.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(schema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(schema.mainEntity[0]?.acceptedAnswer.text ?? '', /Maleng Regional Justice Center/);
    const article = articleJsonLd(kent) as { headline: string; dateModified: string };
    assert.equal(article.headline, kent.h1);
    assert.equal(article.dateModified, '2026-12-18');

    const html = renderToStaticMarkup(
      createElement(LongformPage, { content: kent, article: kent })
    );
    assert.match(html, /Norm Maleng Regional Justice Center/);
    assert.match(html, /href="https:\/\/app\.leg\.wa\.gov\/RCW\/default\.aspx\?cite=11\.68\.090"/);
    assert.match(html, /href="\/success"/);
    assert.match(html, /December 18, 2026/);
    assert.match(html, /KindKey Home Buyers LLC/);
  });
});

const auburnTenants = getBlogPost('sell-house-with-tenants-auburn-wa');
const tacomaProbate = getBlogPost('selling-an-inherited-or-probate-house-tacoma-wa');

describe('December 19 Auburn and Tacoma posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-tenants-auburn-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'selling-an-inherited-or-probate-house-tacoma-wa')
        .length,
      1
    );
    assert.ok(auburnTenants);
    assert.ok(tacomaProbate);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [auburnTenants, tacomaProbate]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-19');
      assert.equal(post.updatedAt, '2026-12-19');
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
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(auburnTenants?.title, 'Selling a House with Tenants in Auburn, WA');
    assert.equal(tacomaProbate?.title, 'Selling an Inherited or Probate House in Tacoma, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(auburnTenants);
    assert.ok(tacomaProbate);
    const auburnHrefs = new Set([
      ...(auburnTenants.related ?? []).map((link) => link.href),
      ...visibleHrefs(auburnTenants),
    ]);
    assert.equal(auburnHrefs.has('/success'), false);
    for (const href of [
      '/areas/auburn',
      '/areas/auburn/sell-house-with-tenants',
      '/sell-house-with-tenants',
      '/cash-offer',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.650',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.270',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.150',
      'https://auburn.municipal.codes/ACC/5.22',
      'https://www.auburnwa.gov/city_hall/community_development/landlord_tenant_info/landlords/rental_housing',
    ]) {
      assert.ok(auburnHrefs.has(href), href);
    }

    const tacomaHrefs = new Set([
      ...(tacomaProbate.related ?? []).map((link) => link.href),
      ...visibleHrefs(tacomaProbate),
    ]);
    assert.equal(tacomaHrefs.has('/success'), false);
    for (const href of [
      '/areas/tacoma',
      '/areas/tacoma/sell-inherited-probate-house',
      '/sell-inherited-probate-house',
      '/cash-offer',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=11.40',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=11.68',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=11.62.010',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.80',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=82.45.010',
      'https://app.leg.wa.gov/WAC/default.aspx?cite=458-61A-202',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
      'https://www.piercecountywa.gov/95/Clerk-of-the-Superior-Court',
    ]) {
      assert.ok(tacomaHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(auburnTenants);
    assert.ok(tacomaProbate);
    const auburnSchema = faqJsonLd(auburnTenants.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(auburnSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(
      auburnSchema.mainEntity[1]?.acceptedAnswer.text ?? '',
      /Maleng Regional Justice Center/
    );
    const auburnArticle = articleJsonLd(auburnTenants) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(auburnArticle.headline, auburnTenants.h1);
    assert.equal(auburnArticle.dateModified, '2026-12-19');

    const auburnHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: auburnTenants, article: auburnTenants })
    );
    assert.match(auburnHtml, /Maleng Regional Justice Center/);
    assert.match(
      auburnHtml,
      /href="https:\/\/app\.leg\.wa\.gov\/RCW\/default\.aspx\?cite=59\.18\.150"/
    );
    assert.match(auburnHtml, /December 19, 2026/);
    assert.match(auburnHtml, /KindKey Home Buyers LLC/);

    const probateSchema = faqJsonLd(tacomaProbate.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(probateSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(probateSchema.mainEntity[0]?.acceptedAnswer.text ?? '', /County-City Building/);
    const probateArticle = articleJsonLd(tacomaProbate) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(probateArticle.headline, tacomaProbate.h1);
    assert.equal(probateArticle.dateModified, '2026-12-19');

    const probateHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: tacomaProbate, article: tacomaProbate })
    );
    assert.match(probateHtml, /County-City Building/);
    assert.match(
      probateHtml,
      /href="https:\/\/app\.leg\.wa\.gov\/RCW\/default\.aspx\?cite=11\.68\.090"/
    );
    assert.match(probateHtml, /December 19, 2026/);
    assert.match(probateHtml, /KindKey Home Buyers LLC/);
  });
});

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
