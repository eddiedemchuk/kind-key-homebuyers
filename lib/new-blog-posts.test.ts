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

const kentCode = getBlogPost('sell-house-with-code-violations-kent-wa');
const federalWayTenants = getBlogPost('sell-house-with-tenants-federal-way-wa');

describe('December 20 Kent and Federal Way posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-code-violations-kent-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-tenants-federal-way-wa').length,
      1
    );
    assert.ok(kentCode);
    assert.ok(federalWayTenants);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [kentCode, federalWayTenants]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-20');
      assert.equal(post.updatedAt, '2026-12-20');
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
    assert.equal(kentCode?.title, 'Selling a House with Code Violations in Kent, WA');
    assert.equal(federalWayTenants?.title, 'Selling a House with Tenants in Federal Way, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(kentCode);
    assert.ok(federalWayTenants);
    const kentHrefs = new Set([
      ...(kentCode.related ?? []).map((link) => link.href),
      ...visibleHrefs(kentCode),
    ]);
    for (const href of [
      '/areas/kent',
      '/areas/kent/sell-house-with-code-violations',
      '/sell-house-with-code-violations',
      '/cash-offer',
      '/success',
      'https://www.kentwa.gov/departments/police-department/code-enforcement',
      'https://www.codepublishing.com/WA/Kent/html/Kent01/Kent0104.html',
      'https://www.codepublishing.com/WA/Kent/html/Kent08/Kent0801.html',
      'https://www.codepublishing.com/WA/Kent/html/Kent14/Kent1401.html',
      'https://kingcounty.gov/en/dept/local-services/buildings-property/codes-complaints/code-enforcement',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://kingcounty.gov/en/dept/kcit/data-information-services/gis-center/maps-apps/parcel-viewer',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
    ]) {
      assert.ok(kentHrefs.has(href), href);
    }

    const federalWayHrefs = new Set([
      ...(federalWayTenants.related ?? []).map((link) => link.href),
      ...visibleHrefs(federalWayTenants),
    ]);
    for (const href of [
      '/areas/federal-way',
      '/areas/federal-way/sell-house-with-tenants',
      '/sell-house-with-tenants',
      '/cash-offer',
      '/success',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.650',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.270',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.150',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay20/FederalWay2005.html',
      'https://kingcounty.gov/en/court/superior-court/courts-jails-legal-system/court-calendars-locations-operations/superior-court-locations/maleng-regional-justice-center',
    ]) {
      assert.ok(federalWayHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(kentCode);
    assert.ok(federalWayTenants);
    const kentSchema = faqJsonLd(kentCode.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(kentSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(kentSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Chapter 1\.04/);
    const kentArticle = articleJsonLd(kentCode) as { headline: string; dateModified: string };
    assert.equal(kentArticle.headline, kentCode.h1);
    assert.equal(kentArticle.dateModified, '2026-12-20');

    const kentHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: kentCode, article: kentCode })
    );
    assert.match(kentHtml, /Chapter 1\.04/);
    assert.match(
      kentHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/Kent\/html\/Kent01\/Kent0104\.html"/
    );
    assert.match(kentHtml, /href="\/success"/);
    assert.match(kentHtml, /December 20, 2026/);
    assert.match(kentHtml, /KindKey Home Buyers LLC/);

    const federalWaySchema = faqJsonLd(federalWayTenants.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(federalWaySchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(
      federalWaySchema.mainEntity[3]?.acceptedAnswer.text ?? '',
      /Maleng Regional Justice Center/
    );
    const federalWayArticle = articleJsonLd(federalWayTenants) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(federalWayArticle.headline, federalWayTenants.h1);
    assert.equal(federalWayArticle.dateModified, '2026-12-20');

    const federalWayHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: federalWayTenants, article: federalWayTenants })
    );
    assert.match(federalWayHtml, /Maleng Regional Justice Center/);
    assert.match(
      federalWayHtml,
      /href="https:\/\/app\.leg\.wa\.gov\/RCW\/default\.aspx\?cite=59\.18\.150"/
    );
    assert.match(federalWayHtml, /December 20, 2026/);
    assert.match(federalWayHtml, /KindKey Home Buyers LLC/);
  });
});

const kentTenants = getBlogPost('sell-house-with-tenants-kent-wa');
const tacomaFire = getBlogPost('sell-fire-damaged-house-tacoma-wa');

describe('December 21 Kent and Tacoma posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-tenants-kent-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-fire-damaged-house-tacoma-wa').length,
      1
    );
    assert.ok(kentTenants);
    assert.ok(tacomaFire);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [kentTenants, tacomaFire]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-21');
      assert.equal(post.updatedAt, '2026-12-21');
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
    assert.equal(kentTenants?.title, 'Selling a House with Tenants in Kent, WA');
    assert.equal(tacomaFire?.title, 'Selling a Fire-Damaged House in Tacoma, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(kentTenants);
    assert.ok(tacomaFire);
    const kentHrefs = new Set([
      ...(kentTenants.related ?? []).map((link) => link.href),
      ...visibleHrefs(kentTenants),
    ]);
    for (const href of [
      '/areas/kent',
      '/areas/kent/sell-house-with-tenants',
      '/sell-house-with-tenants',
      '/cash-offer',
      '/success',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.650',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.270',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.150',
      'https://www.codepublishing.com/WA/Kent/html/Kent10/Kent1002.html',
      'https://www.kentwa.gov/departments/econ-community-dev/rental-housing-inspection-program',
      'https://kingcounty.gov/en/court/superior-court/courts-jails-legal-system/court-calendars-locations-operations/superior-court-locations/maleng-regional-justice-center',
    ]) {
      assert.ok(kentHrefs.has(href), href);
    }

    const tacomaHrefs = new Set([
      ...(tacomaFire.related ?? []).map((link) => link.href),
      ...visibleHrefs(tacomaFire),
    ]);
    for (const href of [
      '/areas/tacoma',
      '/areas/tacoma/sell-fire-damaged-house',
      '/sell-fire-damaged-house',
      '/cash-offer',
      '/success',
      'https://tacoma.gov/government/departments/fire/request-a-report/',
      'https://tacoma.gov/government/departments/planning-and-development-services/',
      'https://ecode360.com/48381745',
      'https://www.piercecountywa.gov/687/Destroyed-Property',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=84.70.010',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
    ]) {
      assert.ok(tacomaHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(kentTenants);
    assert.ok(tacomaFire);
    const kentSchema = faqJsonLd(kentTenants.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(kentSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(
      kentSchema.mainEntity[3]?.acceptedAnswer.text ?? '',
      /Maleng Regional Justice Center/
    );
    const kentArticle = articleJsonLd(kentTenants) as { headline: string; dateModified: string };
    assert.equal(kentArticle.headline, kentTenants.h1);
    assert.equal(kentArticle.dateModified, '2026-12-21');

    const kentHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: kentTenants, article: kentTenants })
    );
    assert.match(kentHtml, /Maleng Regional Justice Center/);
    assert.match(
      kentHtml,
      /href="https:\/\/app\.leg\.wa\.gov\/RCW\/default\.aspx\?cite=59\.18\.150"/
    );
    assert.match(kentHtml, /href="\/success"/);
    assert.match(kentHtml, /December 21, 2026/);
    assert.match(kentHtml, /KindKey Home Buyers LLC/);

    const fireSchema = faqJsonLd(tacomaFire.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(fireSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(fireSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Public Records/);
    const fireArticle = articleJsonLd(tacomaFire) as { headline: string; dateModified: string };
    assert.equal(fireArticle.headline, tacomaFire.h1);
    assert.equal(fireArticle.dateModified, '2026-12-21');

    const fireHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: tacomaFire, article: tacomaFire })
    );
    assert.match(fireHtml, /Chapter 2\.01/);
    assert.match(fireHtml, /href="https:\/\/ecode360.com\/48381745"/);
    assert.match(fireHtml, /href="\/success"/);
    assert.match(fireHtml, /December 21, 2026/);
    assert.match(fireHtml, /KindKey Home Buyers LLC/);
  });
});

const federalWayFire = getBlogPost('sell-fire-damaged-house-federal-way-wa');
const tacomaDivorce = getBlogPost('selling-a-house-during-divorce-tacoma-wa');

describe('December 22 Federal Way and Tacoma posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-fire-damaged-house-federal-way-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'selling-a-house-during-divorce-tacoma-wa').length,
      1
    );
    assert.ok(federalWayFire);
    assert.ok(tacomaDivorce);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [federalWayFire, tacomaDivorce]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2026-12-22');
      assert.equal(post.updatedAt, '2026-12-22');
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
      assert.match(visible, /Last updated December 22, 2026/);
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(federalWayFire?.title, 'Selling a Fire-Damaged House in Federal Way, WA');
    assert.equal(tacomaDivorce?.title, 'Selling a House During a Divorce in Tacoma, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(federalWayFire);
    assert.ok(tacomaDivorce);
    const federalWayHrefs = new Set([
      ...(federalWayFire.related ?? []).map((link) => link.href),
      ...visibleHrefs(federalWayFire),
    ]);
    assert.equal(federalWayHrefs.has('/success'), false);
    for (const href of [
      '/areas/federal-way',
      '/areas/federal-way/sell-fire-damaged-house',
      '/sell-fire-damaged-house',
      '/cash-offer',
      'https://www.southkingfire.org/',
      'https://www.southkingfire.org/contact/directory/',
      'https://www.southkingfire.org/community/fire-marshal-office/fire-investigations/',
      'https://www.federalwaywa.gov/page/community-development',
      'https://www.federalwaywa.gov/page/permit-center',
      'https://www.federalwaywa.gov/page/code-compliance',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://kingcounty.gov/en/dept/assessor',
      'https://kingcounty.gov/en/dept/assessor/buildings-and-property/property-taxes/tax-relief/destroyed-property-relief',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=84.70.010',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=35.80',
    ]) {
      assert.ok(federalWayHrefs.has(href), href);
    }

    const tacomaHrefs = new Set([
      ...(tacomaDivorce.related ?? []).map((link) => link.href),
      ...visibleHrefs(tacomaDivorce),
    ]);
    assert.equal(tacomaHrefs.has('/success'), false);
    for (const href of [
      '/areas/tacoma',
      '/blog/sell-house-during-divorce-without-listing-washington',
      '/cash-offer',
      'https://www.piercecountywa.gov/95/Clerk-of-the-Superior-Court',
      'https://www.piercecountywa.gov/7781/Divorce-Legal-Separation-or-Invalidity',
      'https://www.piercecountywa.gov/9109/E-Filing-LINX-Access',
      'https://linxonline.co.pierce.wa.us/linxweb/Search.cfm',
      'https://www.piercecountywa.gov/93/Auditor',
      'https://www.piercecountywa.gov/352/Excise-Tax',
      'https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax/real-estate-excise-tax-exemptions-commonly-used',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=26.09.010',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=26.09.060',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=26.09.080',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=26.16.030',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=26.16.050',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=82.45.010',
      'https://app.leg.wa.gov/WAC/default.aspx?cite=458-61A-203',
    ]) {
      assert.ok(tacomaHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(federalWayFire);
    assert.ok(tacomaDivorce);
    const fireSchema = faqJsonLd(federalWayFire.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(fireSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(fireSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /South King Fire/);
    const fireArticle = articleJsonLd(federalWayFire) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(fireArticle.headline, federalWayFire.h1);
    assert.equal(fireArticle.dateModified, '2026-12-22');

    const fireHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: federalWayFire, article: federalWayFire })
    );
    assert.match(fireHtml, /South King Fire/);
    assert.match(
      fireHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/FederalWay\/html\/FederalWay01\/FederalWay0115\.html"/
    );
    assert.match(fireHtml, /December 22, 2026/);
    assert.match(fireHtml, /KindKey Home Buyers LLC/);
    assert.match(fireHtml, /Last updated December 22, 2026/);

    const divorceSchema = faqJsonLd(tacomaDivorce.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(divorceSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(divorceSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /County-City Building/);
    const divorceArticle = articleJsonLd(tacomaDivorce) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(divorceArticle.headline, tacomaDivorce.h1);
    assert.equal(divorceArticle.dateModified, '2026-12-22');

    const divorceHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: tacomaDivorce, article: tacomaDivorce })
    );
    assert.match(divorceHtml, /County-City Building/);
    assert.match(
      divorceHtml,
      /href="https:\/\/app\.leg\.wa\.gov\/RCW\/default\.aspx\?cite=26\.16\.030"/
    );
    assert.match(divorceHtml, /December 22, 2026/);
    assert.match(divorceHtml, /KindKey Home Buyers LLC/);
    assert.match(divorceHtml, /Last updated December 22, 2026/);
  });
});

const auburnUnpermitted = getBlogPost('sell-house-with-unpermitted-work-auburn-wa');
const tacomaUnpermitted = getBlogPost('sell-house-with-unpermitted-work-tacoma-wa');

describe('January 1 Auburn and Tacoma posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-unpermitted-work-auburn-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-unpermitted-work-tacoma-wa').length,
      1
    );
    assert.ok(auburnUnpermitted);
    assert.ok(tacomaUnpermitted);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [auburnUnpermitted, tacomaUnpermitted]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2027-01-01');
      assert.equal(post.updatedAt, '2027-01-01');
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
      assert.match(visible, /Last updated January 1, 2027/);
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(auburnUnpermitted?.title, 'Selling a House with Unpermitted Work in Auburn, WA');
    assert.equal(tacomaUnpermitted?.title, 'Selling a House with Unpermitted Work in Tacoma, WA');
  });

  it('links the required pages and official sources', () => {
    assert.ok(auburnUnpermitted);
    assert.ok(tacomaUnpermitted);
    const auburnHrefs = new Set([
      ...(auburnUnpermitted.related ?? []).map((link) => link.href),
      ...visibleHrefs(auburnUnpermitted),
    ]);
    assert.equal(auburnHrefs.has('/success'), false);
    for (const href of [
      '/areas/auburn',
      '/areas/auburn/sell-house-with-code-violations',
      '/areas/auburn/sell-house-as-is',
      '/sell-house-with-code-violations',
      '/sell-house-as-is',
      '/cash-offer',
      'https://www.auburnwa.gov/city_hall/community_development/permits_licenses_inspections',
      'https://www.auburnwa.gov/city_hall/community_development/code_compliance',
      'https://auburn.municipal.codes/ACC/15.08A.025',
      'https://auburn.municipal.codes/ACC/1.25.030',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=19.27.050',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(auburnHrefs.has(href), href);
    }

    const tacomaHrefs = new Set([
      ...(tacomaUnpermitted.related ?? []).map((link) => link.href),
      ...visibleHrefs(tacomaUnpermitted),
    ]);
    assert.equal(tacomaHrefs.has('/success'), false);
    for (const href of [
      '/areas/tacoma',
      '/areas/tacoma/sell-house-with-code-violations',
      '/areas/tacoma/sell-house-as-is',
      '/sell-house-with-code-violations',
      '/sell-house-as-is',
      '/cash-offer',
      'https://tacoma.gov/government/departments/planning-and-development-services/',
      'https://tacoma.gov/government/departments/planning-and-development-services/regulatory-compliance/',
      'https://ecode360.com/48382084',
      'https://ecode360.com/48359370',
      'https://ecode360.com/48359528',
      'https://www.piercecountywa.gov/93/Auditor',
      'https://www.mytpu.org/construction-development/electrical-permitting-inspections/',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(tacomaHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(auburnUnpermitted);
    assert.ok(tacomaUnpermitted);
    const auburnSchema = faqJsonLd(auburnUnpermitted.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(auburnSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(auburnSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /city limit tool/);
    const auburnArticle = articleJsonLd(auburnUnpermitted) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(auburnArticle.headline, auburnUnpermitted.h1);
    assert.equal(auburnArticle.dateModified, '2027-01-01');

    const auburnHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: auburnUnpermitted, article: auburnUnpermitted })
    );
    assert.match(auburnHtml, /ACC 15.08A.025/);
    assert.match(auburnHtml, /href="https:\/\/auburn\.municipal\.codes\/ACC\/15\.08A\.025"/);
    assert.match(auburnHtml, /January 1, 2027/);
    assert.match(auburnHtml, /KindKey Home Buyers LLC/);
    assert.match(auburnHtml, /Last updated January 1, 2027/);

    const tacomaSchema = faqJsonLd(tacomaUnpermitted.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(tacomaSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(tacomaSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Development Center/);
    const tacomaArticle = articleJsonLd(tacomaUnpermitted) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(tacomaArticle.headline, tacomaUnpermitted.h1);
    assert.equal(tacomaArticle.dateModified, '2027-01-01');

    const tacomaHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: tacomaUnpermitted, article: tacomaUnpermitted })
    );
    assert.match(tacomaHtml, /TMC 2.02.090/);
    assert.match(tacomaHtml, /href="https:\/\/ecode360.com\/48382084"/);
    assert.match(tacomaHtml, /January 1, 2027/);
    assert.match(tacomaHtml, /KindKey Home Buyers LLC/);
    assert.match(tacomaHtml, /Last updated January 1, 2027/);
  });
});

const kentUnpermitted = getBlogPost('sell-house-with-unpermitted-work-kent-wa');
const federalWayUnpermitted = getBlogPost('sell-house-with-unpermitted-work-federal-way-wa');

describe('January 2 Kent and Federal Way posts', () => {
  it('adds each city and topic once', () => {
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-unpermitted-work-kent-wa').length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'sell-house-with-unpermitted-work-federal-way-wa')
        .length,
      1
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'selling-a-house-during-divorce-kent-wa').length,
      0
    );
    assert.equal(
      blogPosts.filter((post) => post.slug === 'selling-a-house-during-divorce-federal-way-wa')
        .length,
      0
    );
    assert.ok(kentUnpermitted);
    assert.ok(federalWayUnpermitted);
  });

  it('keeps titles, dates, length, and the principal-buyer wording', () => {
    for (const post of [kentUnpermitted, federalWayUnpermitted]) {
      assert.ok(post);
      assert.equal(post.publishedAt, '2027-01-02');
      assert.equal(post.updatedAt, '2027-01-02');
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
      assert.match(visible, /Last updated January 2, 2027/);
      assert.equal(visible.toLowerCase().includes('we pay closing'), false);
      assert.equal(visible.toLowerCase().includes('kindkey will not'), false);
      assert.ok(post.sections.every((section) => section.heading.endsWith('?')));
    }
    assert.equal(kentUnpermitted?.title, 'Selling a House with Unpermitted Work in Kent, WA');
    assert.equal(
      federalWayUnpermitted?.title,
      'Selling a House with Unpermitted Work in Federal Way, WA'
    );
  });

  it('links the required pages and official sources', () => {
    assert.ok(kentUnpermitted);
    assert.ok(federalWayUnpermitted);
    const kentHrefs = new Set([
      ...(kentUnpermitted.related ?? []).map((link) => link.href),
      ...visibleHrefs(kentUnpermitted),
    ]);
    for (const href of [
      '/areas/kent',
      '/areas/kent/sell-house-with-code-violations',
      '/areas/kent/sell-house-as-is',
      '/sell-house-with-code-violations',
      '/sell-house-as-is',
      '/cash-offer',
      '/success',
      'https://www.kentwa.gov/pay-and-apply/apply-for-a-permit/',
      'https://www.kentwa.gov/pay-and-apply/apply-for-a-permit/do-i-need-a-permit',
      'https://www.kentwa.gov/government/frequently-asked-questions',
      'https://www.codepublishing.com/WA/Kent/html/Kent14/Kent1401.html',
      'https://www.codepublishing.com/WA/Kent/html/Kent01/Kent0104.html',
      'https://kingcounty.gov/en/dept/local-services/certificates-permits-licenses/permits/permits-inspections-codes-buildings-land-use/do-you-need-a-permit',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=19.27.050',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(kentHrefs.has(href), href);
    }

    const federalWayHrefs = new Set([
      ...(federalWayUnpermitted.related ?? []).map((link) => link.href),
      ...visibleHrefs(federalWayUnpermitted),
    ]);
    assert.equal(federalWayHrefs.has('/success'), false);
    for (const href of [
      '/areas/federal-way',
      '/areas/federal-way/sell-house-with-code-violations',
      '/areas/federal-way/sell-house-as-is',
      '/sell-house-with-code-violations',
      '/sell-house-as-is',
      '/cash-offer',
      'https://www.federalwaywa.gov/page/permit-center',
      'https://www.federalwaywa.gov/page/residential-permit-exemptions',
      'https://www.federalwaywa.gov/page/code-compliance',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay13/FederalWay1316.html',
      'https://www.codepublishing.com/WA/FederalWay/html/FederalWay13/FederalWay1322.html',
      'https://lni.wa.gov/licensing-permits/electrical/electrical-permits-fees-and-inspections/city-electrical-permits-inspections/',
      'https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020',
      'https://app.leg.wa.gov/RCW/default.aspx?cite=61.34',
    ]) {
      assert.ok(federalWayHrefs.has(href), href);
    }
  });

  it('matches FAQ schema text to the visible answer and renders the official links', () => {
    assert.ok(kentUnpermitted);
    assert.ok(federalWayUnpermitted);
    const kentSchema = faqJsonLd(kentUnpermitted.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(kentSchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(kentSchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Parcel Viewer/);
    const kentArticle = articleJsonLd(kentUnpermitted) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(kentArticle.headline, kentUnpermitted.h1);
    assert.equal(kentArticle.dateModified, '2027-01-02');

    const kentHtml = renderToStaticMarkup(
      createElement(LongformPage, { content: kentUnpermitted, article: kentUnpermitted })
    );
    assert.match(kentHtml, /KCC 14.01.010/);
    assert.match(
      kentHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/Kent\/html\/Kent14\/Kent1401\.html"/
    );
    assert.match(kentHtml, /href="\/success"/);
    assert.match(kentHtml, /January 2, 2027/);
    assert.match(kentHtml, /KindKey Home Buyers LLC/);
    assert.match(kentHtml, /Last updated January 2, 2027/);

    const federalWaySchema = faqJsonLd(federalWayUnpermitted.faqs) as {
      mainEntity: { acceptedAnswer: { text: string } }[];
    };
    assert.equal(federalWaySchema.mainEntity[0]?.acceptedAnswer.text.includes(']('), false);
    assert.match(federalWaySchema.mainEntity[1]?.acceptedAnswer.text ?? '', /Parcel Viewer/);
    const federalWayArticle = articleJsonLd(federalWayUnpermitted) as {
      headline: string;
      dateModified: string;
    };
    assert.equal(federalWayArticle.headline, federalWayUnpermitted.h1);
    assert.equal(federalWayArticle.dateModified, '2027-01-02');

    const federalWayHtml = renderToStaticMarkup(
      createElement(LongformPage, {
        content: federalWayUnpermitted,
        article: federalWayUnpermitted,
      })
    );
    assert.match(federalWayHtml, /FWRC 13.22.020/);
    assert.match(
      federalWayHtml,
      /href="https:\/\/www\.codepublishing\.com\/WA\/FederalWay\/html\/FederalWay13\/FederalWay1322\.html"/
    );
    assert.match(federalWayHtml, /January 2, 2027/);
    assert.match(federalWayHtml, /KindKey Home Buyers LLC/);
    assert.match(federalWayHtml, /Last updated January 2, 2027/);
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
