import type { BlogPost } from '@/lib/content';

const home = { name: 'Home', path: '/' };
const blog = { name: 'Blog', path: '/blog' };
const publishedAt = '2026-12-30';

function post(
  slug: string,
  data: Omit<BlogPost, 'slug' | 'path' | 'publishedAt' | 'updatedAt' | 'breadcrumbs'> & {
    breadcrumbName: string;
    publishedAt?: string;
  }
): BlogPost {
  const path = `/blog/${slug}`;
  const { breadcrumbName, publishedAt: date = publishedAt, ...rest } = data;
  return {
    ...rest,
    slug,
    path,
    publishedAt: date,
    updatedAt: date,
    breadcrumbs: [home, blog, { name: breadcrumbName, path }],
  };
}

export const dec30BlogPosts: BlogPost[] = [
  post('sell-hoarder-house-tacoma-wa', {
    breadcrumbName: 'Hoarder houses in Tacoma',
    title: 'Selling a Hoarder or Heavy-Repair House in Tacoma, WA',
    description:
      'How Tacoma owners sell a house packed with belongings, or a house that needs a roof, plumbing, or structural repair, without a clean-out first. KindKey buys as a principal. Not legal advice.',
    h1: 'Selling a Hoarder or Heavy-Repair House in Tacoma, WA',
    intro: [
      'You can sell a hoarder house or a heavy-repair house in Tacoma without emptying the rooms, hauling the yard, or hiring a contractor first. KindKey Home Buyers LLC buys the house as a principal, as it sits.',
      'KindKey buys in King County, Pierce County, Kitsap County, and Snohomish County from 640 1st St SW, Auburn, WA 98001. Call (206) 519-5463 or use the [cash-offer form](/cash-offer). KindKey is not a real estate agent or broker, and KindKey is not code enforcement or a hauling company. This article is not legal or tax advice. Last updated December 30, 2026. Talk with a Washington attorney if a notice, a lien, or who can sign is unclear.',
    ],
    callout:
      'You do not have to clean out the Tacoma house, haul the yard, or finish a repair list before you ask. KindKey buys the house as it sits. You can say no.',
    sections: [
      {
        heading:
          'Can I sell a hoarder or heavy-repair house in Tacoma without cleaning it out first?',
        paragraphs: [
          'Yes. KindKey buys Tacoma houses with belongings still in the rooms, and with roofs, plumbing, or structures that have failed. You do not have to bag the contents, rent a dumpster, or finish a contractor bid before you ask for a number.',
          'North End, Hilltop, Eastside, and South Tacoma are Tacoma neighborhoods. University Place, Fircrest, and Ruston are separate cities. A Tacoma mailing address is not always the city limit. The [Tacoma city page](/areas/tacoma) is the local guide. The [Pierce County parcel and property information](https://www.piercecountywa.gov/969/Parcel-Property-Information) page points to About My Property for jurisdiction. Photos of the rooms, the yard, the roof, and any posting are enough to start. If a floor or a roof is not safe to walk, say so. If someone still lives there, say so. A sale does not, by itself, end a tenancy under [chapter 59.18 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=59.18). If the owner died, a Washington attorney answers who can sign. The [Tacoma probate guide](/blog/selling-an-inherited-or-probate-house-tacoma-wa) is that file.',
        ],
      },
      {
        heading:
          'Is a junk, trash, or failing-structure notice from the City of Tacoma or Pierce County?',
        paragraphs: [
          'Read the letterhead. A notice from the City of Tacoma is a city case. A notice from Pierce County is a county case for unincorporated land. Parkland, Spanaway, Midland, and Summit are unincorporated Pierce County communities, not Tacoma neighborhoods.',
          '[City of Tacoma Regulatory Compliance](https://tacoma.gov/government/departments/planning-and-development-services/regulatory-compliance/) is a division of Planning and Development Services. Code Compliance enforces the Noise Ordinance, the Nuisance Code, and the Minimum Building and Structures Code, phone (253) 591-5049. Permit Compliance handles construction done without a permit, phone (253) 591-5376. Complaints go through [Tacoma FIRST 311](https://tacoma.gov/services/tacoma-first-311-services/): dial 311 inside the city, or (253) 591-5000 from anywhere. The [City Clerk](https://tacoma.gov/government/departments/city-clerks-office/tacoma-municipal-code/) publishes the Tacoma Municipal Code on eCode.',
          'If the parcel is outside the city, [Pierce County Code Enforcement](https://www.piercecountywa.gov/codeenforcement) investigates unincorporated Pierce County. Eligible complaints include junk vehicles, abandoned vehicles, property maintenance, solid waste, and building without permits. The published line is (253) 798-4636, at 2401 S. 35th St., Room 2, Tacoma, WA 98409. The county page says it does not handle mold, wells, or septic. Those go to the health department. A Tacoma letter and a county letter are different files.',
        ],
      },
      {
        heading: 'Which Tacoma nuisance, junk-vehicle, and unfit-building rules usually apply?',
        paragraphs: [
          'Yard and junk letters usually cite Chapter 8.30. Vehicle letters usually cite Chapter 8.23. Unfit-building letters usually cite Chapter 2.01. The section printed on your notice is the one that matters. The city decides whether a notice fits.',
          '[Chapter 8.30](https://ecode360.com/48389383) is public nuisances. [TMC 8.30.040](https://ecode360.com/48389383) lists filthy, littered, trash-covered, or overgrown premises, storing scrap and discarded appliances outside a completely enclosed building, unused refrigerators accessible to children, and an unsightly, abandoned, or deteriorated building. [TMC 8.30.080](https://ecode360.com/48389383) says a Notice of Violation and Abatement can require action within 18 calendar days, and that an appeal must reach the City Clerk within 10 calendar days. [Chapter 8.23](https://ecode360.com/48389127) is public nuisance vehicles. [TMC 8.23.020](https://ecode360.com/48389127) defines a public nuisance vehicle as one that meets three of four tests: extensively damaged, apparently inoperable, three years old or older, and fair market value equal to scrap value. A vehicle completely enclosed in a building is exempt. [TMC 8.23.060](https://ecode360.com/48389127) uses the same 10-day appeal and 18-day abatement windows. The licensed-wrecker exception cites [RCW 46.80.130](https://app.leg.wa.gov/RCW/default.aspx?cite=46.80.130).',
          '[Chapter 2.01](https://ecode360.com/48381745) is the Minimum Building and Structures Code. [TMC 2.01.050](https://ecode360.com/48381745) classifies buildings as non-standard, substandard, derelict, or unfit. Derelict and unfit buildings are posted “MUST NOT BE OCCUPIED.” The owner of a substandard or derelict building is given 21 calendar days to respond with a repair plan. Unfit-building costs can be assessed under [RCW 35.80.030](https://app.leg.wa.gov/RCW/default.aspx?cite=35.80.030). The [IPMC page](https://tacoma.gov/IPMC) says Ordinance No. 29125, passed October 27, 2026, adopts the International Property Maintenance Code effective January 1, 2027, and places the updated rules in TMC 2.24. Until that date, Chapters 2.01, 8.23, and 8.30 are the published chapters. A later roof or plumbing repair can need a city permit. The [residential permits](https://tacoma.gov/government/departments/planning-and-development-services/permits-and-development-services/residential-permits/) page lists alteration permits for roofing, siding, and whole-house repipes. Planning and Development Services is at 747 Market Street, Third Floor, phone (253) 591-5030. You do not need that permit before KindKey looks.',
        ],
      },
      {
        heading: 'What happens to fines, recorded notices, and the seller disclosure form?',
        paragraphs: [
          'An open case does not, by itself, stop a deed. It also does not close because you requested an offer. Amounts the city or the county can collect can reduce proceeds the same way a mortgage payoff can. The settlement statement shows them.',
          '[TMC 8.23.110](https://ecode360.com/48389127) lets the city file a lien for abatement costs against the real property. [TMC 8.30.080](https://ecode360.com/48389383) says unpaid abatement costs may result in a lien. [RCW 35.80.030](https://app.leg.wa.gov/RCW/default.aspx?cite=35.80.030) lets a municipality assess unfit-building abatement costs on the tax rolls, and that assessment is a lien of equal rank with taxes. A Tacoma deed records with the [Pierce County Auditor](https://www.piercecountywa.gov/93/Auditor) at 2401 S. 35th St., Room 200, Tacoma, WA 98409, phone (253) 798-7427. If the notice has a hearing or a fine, talk with a Washington attorney. Do not skip a hearing because a buyer is looking.',
          'Washington’s seller disclosure law is [chapter 64.06 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06). [RCW 64.06.020](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020) is the form, including questions about a roof leak in the last five years, a basement that flooded or leaked, and defects in interior walls, ceilings, foundations, and the plumbing system. [RCW 64.06.010](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.010) lists transfers the chapter does not cover, including a transfer by the personal representative of an estate. Answer with what you actually know. If a foreclosure notice is also in the file, talk with a Washington attorney about [RCW 61.34](https://app.leg.wa.gov/RCW/default.aspx?cite=61.34) before you sign.',
        ],
      },
      {
        heading: 'Should I clean out the Tacoma house and list it, or sell it as it sits?',
        paragraphs: [
          'A clean-out and a listing can fit if you want a retail price and you can host the work. A direct sale is a walkthrough, a written offer, and a closing date you help choose. KindKey buys the Tacoma house as it sits.',
          'Hire a licensed broker if you want the listing. KindKey buys directly. The [Tacoma hoarder-house page](/areas/tacoma/sell-hoarder-house) and the [statewide hoarder-house page](/sell-hoarder-house) are the local and general guides. The [Tacoma as-is page](/areas/tacoma/sell-house-as-is) covers condition. The [Tacoma code-violations guide](/blog/sell-house-with-code-violations-tacoma) is the city letter if one has already arrived. KindKey does not promise a specific number of days.',
          'KindKey does not charge an agent commission or a separate assignment fee. Closing-cost responsibility is stated in the purchase agreement and can vary. A mortgage, a Pierce County tax bill, or a city assessment can reduce what is left. Those amounts appear on the settlement statement before you close. The offer reflects the house as it sits, so it can be less than a retail price for a repaired, empty house. Take the papers, photos, and belongings the family wants before the date you agree to. You can say no.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I have to clean out a Tacoma house before KindKey will look?',
        answer:
          'No. Belongings, yard contents, and vehicles you do not want can stay. You do not need a dumpster, a permit, or a finished repair first. If the house is not safe to enter, say so. Call (206) 519-5463 or use the [cash-offer form](/cash-offer). You can say no.',
      },
      {
        question: 'Who writes a junk or heavy-repair letter for a Tacoma address?',
        answer:
          'Read the letterhead. City of Tacoma notices follow [Chapter 8.30](https://ecode360.com/48389383), [Chapter 8.23](https://ecode360.com/48389127), or [Chapter 2.01](https://ecode360.com/48381745). Unincorporated Pierce County notices follow [Pierce County Code Enforcement](https://www.piercecountywa.gov/codeenforcement). The [parcel information page](https://www.piercecountywa.gov/969/Parcel-Property-Information) and the closing agent confirm the parcel.',
      },
      {
        question: 'Does a city fine or an abatement cost disappear when I sell?',
        answer:
          'KindKey does not promise that. [TMC 8.23.110](https://ecode360.com/48389127) lets the city file a lien for abatement costs. [RCW 35.80.030](https://app.leg.wa.gov/RCW/default.aspx?cite=35.80.030) lets a municipality assess abatement costs on the tax rolls. Amounts that must be paid appear on the settlement statement. Talk with a Washington attorney if the notice has a hearing or a fine.',
      },
      {
        question: 'Does Tacoma’s new property-maintenance code already replace Chapter 2.01?',
        answer:
          'Not yet, as of December 30, 2026. The [IPMC page](https://tacoma.gov/IPMC) says Ordinance No. 29125 takes effect January 1, 2027. Until then, [Chapter 2.01](https://ecode360.com/48381745) is the published minimum building code. Read the notice you received.',
      },
    ],
    related: [
      {
        href: '/areas/tacoma',
        label: 'Sell a house in Tacoma',
        description: 'North End, Hilltop, Eastside, and South Tacoma.',
      },
      {
        href: '/areas/tacoma/sell-hoarder-house',
        label: 'Hoarder or heavy-repair houses in Tacoma',
        description: 'The city page. No clean-out is required before an offer.',
      },
      {
        href: '/sell-hoarder-house',
        label: 'Sell a hoarder or heavy-repair house',
        description: 'The statewide page. Belongings can stay.',
      },
      {
        href: '/areas/tacoma/sell-house-as-is',
        label: 'Sell a Tacoma house as-is',
        description: 'Repairs and a clean-out can wait.',
      },
      {
        href: '/blog/sell-house-with-code-violations-tacoma',
        label: 'Code violations in Tacoma',
        description: 'When the yard or the structure has already drawn a city letter.',
      },
      {
        href: '/blog/selling-an-inherited-or-probate-house-tacoma-wa',
        label: 'Inherited houses in Tacoma',
        description: 'Who can sign when the packed house came from an estate.',
      },
      {
        href: '/how-it-works',
        label: 'How a KindKey sale works',
        description: 'A written offer, and a closing date you help choose.',
      },
      {
        href: '/cash-offer',
        label: 'Request a cash offer',
        description: 'Asking does not obligate you to sell.',
      },
    ],
    ctaTitle: 'Ask for a Tacoma offer on the house as it sits',
    ctaSubtitle:
      'Call (206) 519-5463 or use the cash-offer form. You do not have to clean it out first. You can say no.',
  }),
  post('sell-house-with-mold-or-water-damage-auburn-wa', {
    breadcrumbName: 'Mold or water damage in Auburn',
    title: 'Selling a House with Mold or Water Damage in Auburn, WA',
    description:
      'How Auburn owners sell a house with mold, a leak, or wet drywall without testing or remediating first. KindKey buys as a principal. Not a mold inspection.',
    h1: 'Selling a House with Mold or Water Damage in Auburn, WA',
    intro: [
      'You can sell an Auburn house with visible mold, a musty smell, a roof leak, or wet drywall without testing the air, tearing out the ceiling, or finishing a cleanup first. KindKey Home Buyers LLC buys the house as a principal, as it sits.',
      'KindKey buys in King County, Pierce County, Kitsap County, and Snohomish County from 640 1st St SW, Auburn, WA 98001. Call (206) 519-5463 or use the [cash-offer form](/cash-offer). KindKey is not a real estate agent or broker, and KindKey is not a mold inspector or a remediation contractor. This article is not a mold test, not cleanup instructions, and not legal, tax, or medical advice. Last updated December 30, 2026. Talk with a Washington attorney if a notice, a lien, or who can sign is unclear, and ask a doctor if someone in the house is sick.',
    ],
    callout:
      'You do not have to test the air, patch the leak, or hire a remediation crew before you ask. KindKey buys the Auburn house as it sits. You can say no.',
    sections: [
      {
        heading:
          'Can I sell an Auburn house with mold or water damage without testing or remediating first?',
        paragraphs: [
          'Yes. KindKey buys Auburn houses with a leak, wet drywall, a musty closet, or a crawlspace that has taken water. You do not have to sample the air, open a wall, or pay for a lab before you ask for a number.',
          'Downtown Auburn, Lea Hill, Lakeland Hills, and West Valley can share an Auburn mailing address and still be different parcels. Algona and Pacific are separate cities. The [Auburn city page](/areas/auburn) is the local guide. Most of Auburn is in King County. A southern portion is in Pierce County. The [King County Parcel Viewer](https://kingcounty.gov/en/dept/kcit/data-information-services/gis-center/maps-apps/parcel-viewer) shows a King County parcel. A Pierce County Auburn parcel is looked up with the [Pierce County Assessor-Treasurer](https://www.piercecountywa.gov/91/Assessor---Treasurer). Photos of the ceiling, the closet, the crawlspace access, and any report you already have are enough to start. If the house is not safe to enter, say so. If someone still lives there, say so. A sale does not, by itself, end a tenancy under [chapter 59.18 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=59.18).',
        ],
      },
      {
        heading: 'Who handles a mold complaint or a water leak in Auburn?',
        paragraphs: [
          'The health department named by the parcel publishes mold information. It does not inspect your house. Inside Auburn city limits, a building or property-maintenance complaint goes to City of Auburn Code Compliance. Read the letterhead.',
          'A King County Auburn parcel is in the Public Health – Seattle & King County area. The [mold resources page](https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/healthy-water-air-soil/indoor-air-quality-mold/mold) says mold is a form of fungi found in moist environments, and that King County’s wet seasons can mean more indoor moisture. The same page says Public Health does not conduct mold assessments. The [complaints page](https://kingcounty.gov/en/dept/dph/about-king-county/about-public-health/administration/complaints) says it does not investigate mold complaints.',
          'A Pierce County Auburn parcel is in the [Tacoma-Pierce County Health Department](https://tpchd.org/homes/healthy-homes/mold/) area. That page says the department does not provide mold inspections, testing, cleaning, or repairs. It publishes a mold phone line at (253) 649-1420, option 6, and a main line at (253) 649-1500. [City of Auburn Code Compliance](https://www.auburnwa.gov/city_hall/community_development/code_compliance) enforces public-nuisance ordinances and checks permits. Reports go to (253) 931-3090, option 5. The [code compliance FAQ](https://www.auburnwa.gov/city_hall/community_development/code_compliance/frequently_asked_questions) says some Auburn addresses are in unincorporated King or Pierce County. If a tenant has written about a leak, [RCW 59.18.060](https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.060) is the landlord-duty statute, including weathertightness and Department of Health mold information. Ask a Washington attorney if a tenant dispute is already open.',
        ],
      },
      {
        heading: 'What do Auburn nuisance and property-maintenance rules do after a leak?',
        paragraphs: [
          'A leak does not automatically put a house in a nuisance or unfit-building process. The city decides. You do not have to clear that file before KindKey looks. The city still controls its case.',
          '[ACC 8.12.060](https://auburn.municipal.codes/ACC/8.12.060) treats a building as a public nuisance if it has exterior elements that are defective or decayed and, if those elements are not repaired, the building will become unsafe or uninhabitable in a relatively short time. [ACC 8.12.020](https://auburn.municipal.codes/ACC/8.12.020) lists filthy or trash-covered premises and any unsightly and dangerous building as determined by the building official. [ACC 15.07.010](https://auburn.municipal.codes/ACC/15.07.010) adopts the 2021 International Property Maintenance Code, with amendments in [ACC 15.20.010](https://auburn.municipal.codes/ACC/15.20.010). The [Auburn City Code](https://auburn.municipal.codes/) is current through Ordinance 7042. The city clerk’s office has the official code.',
          '[ACC 8.12.080](https://auburn.municipal.codes/ACC/8.12.080) lets the city order abatement. If the work is not done, or the notice is not appealed, within 10 calendar days after service, the city may abate it. An appeal goes to the hearing examiner within 10 calendar days, by a written request to the city clerk. Unpaid city costs after 30 calendar days can become a special assessment or a lien. A later roof, plumbing, or siding repair can need a city permit. The [Community Development FAQ](https://www.auburnwa.gov/city_hall/community_development/f_a_q) lists reroofing, plumbing, and siding repair among projects that may need a permit. [Building Services](https://www.auburnwa.gov/city_hall/community_development/building_services___permitting) and the [permits page](https://www.auburnwa.gov/city_hall/community_development/permits_licenses_inspections) list the Permit Center at (253) 931-3090, option 2. You do not need that permit before KindKey looks. If the notice has a hearing or an order to vacate, talk with a Washington attorney.',
        ],
      },
      {
        heading:
          'Does the county line change who records an Auburn deed, and what does the disclosure form ask?',
        paragraphs: [
          'Yes. Most of Auburn is in King County. A southern portion is in Pierce County. The parcel decides the recording office. The seller disclosure form asks about leaks and water. It does not use the word mold.',
          'A King County Auburn deed records with the [King County Recorder](https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office) at 201 S. Jackson St., Suite 204, Seattle, WA 98104, phone (206) 477-6620. Recording ends at 3:30 p.m. on weekdays. A Pierce County Auburn deed records with the [Pierce County Auditor](https://www.piercecountywa.gov/93/Auditor) at 2401 S. 35th St., Room 200, Tacoma, WA 98409.',
          'Washington’s seller disclosure law is [chapter 64.06 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06). [RCW 64.06.020](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020) asks whether the roof leaked within the last five years, whether the basement flooded or leaked, whether ceilings, interior walls, or siding have defects, whether the plumbing system has defects, and whether there have been flooding, standing water, or drainage problems. [RCW 64.06.010](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.010) lists transfers the chapter does not cover. Answer with what you actually know. If the owner has died, who can sign is a probate question. The [Auburn probate guide](/blog/selling-an-inherited-or-probate-house-auburn) is that file. If a foreclosure notice is also in the file, talk with a Washington attorney about [RCW 61.34](https://app.leg.wa.gov/RCW/default.aspx?cite=61.34) before you sign. If the water started as a fire, say so. The [Auburn fire-damage guide](/blog/sell-fire-damaged-house-auburn-wa) covers that overlap.',
        ],
      },
      {
        heading: 'Should I repair and list the Auburn house, or sell it as it sits?',
        paragraphs: [
          'A repair and a listing can fit if you want to keep the house or you can fund the work and host showings. A direct sale is a walkthrough when the house is safe to enter, a written offer, and a closing date you help choose. KindKey buys the Auburn house as it sits.',
          'Hire a licensed broker if you want the listing. KindKey buys directly. The [Auburn as-is page](/areas/auburn/sell-house-as-is) and the [statewide as-is page](/sell-house-as-is) are the local and general guides. The [Auburn code-violations guide](/blog/sell-house-with-code-violations-auburn-wa) is the city letter if one has already arrived. KindKey does not promise a specific number of days.',
          'KindKey does not charge an agent commission or a separate assignment fee. Closing-cost responsibility is stated in the purchase agreement and can vary. A mortgage, a county tax bill, or a city assessment can reduce what is left. The offer reflects the house as it sits, so it can be less than a retail price for a dry, repaired house. You can say no.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I have to remove mold in an Auburn house before KindKey will look?',
        answer:
          'No. KindKey buys Auburn houses with visible mold, a musty smell, a leak, or an existing report as they sit. You do not have to test the air, tear out drywall, or finish a cleanup first. Call (206) 519-5463 or use the [cash-offer form](/cash-offer). You can say no.',
      },
      {
        question: 'Does the health department inspect mold in an Auburn house?',
        answer:
          'No. A King County Auburn parcel uses [Public Health – Seattle & King County](https://kingcounty.gov/en/dept/dph/about-king-county/about-public-health/administration/complaints), which says it does not investigate mold complaints or conduct mold assessments. A Pierce County Auburn parcel uses the [Tacoma-Pierce County Health Department](https://tpchd.org/homes/healthy-homes/mold/), which says it does not provide mold inspections or testing. Inside the city, a building complaint goes to [Code Compliance](https://www.auburnwa.gov/city_hall/community_development/code_compliance).',
      },
      {
        question: 'Does an Auburn mailing address mean the house is inside the city?',
        answer:
          'No. The [code compliance FAQ](https://www.auburnwa.gov/city_hall/community_development/code_compliance/frequently_asked_questions) says some Auburn addresses are in unincorporated King or Pierce County. The [Parcel Viewer](https://kingcounty.gov/en/dept/kcit/data-information-services/gis-center/maps-apps/parcel-viewer) and the closing agent confirm the parcel. City permits go to the [Permit Center](https://www.auburnwa.gov/city_hall/community_development/permits_licenses_inspections).',
      },
      {
        question: 'Do I still fill out a seller disclosure if KindKey buys the wet house as-is?',
        answer:
          'Unless an exception in [RCW 64.06.010](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.010) applies, [chapter 64.06 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06) still applies. [RCW 64.06.020](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020) asks about a roof leak, a basement leak, and defects in ceilings, interior walls, and plumbing. Answer with what you actually know.',
      },
    ],
    related: [
      {
        href: '/areas/auburn',
        label: 'Sell a house in Auburn',
        description: 'KindKey’s home city. Downtown, Lea Hill, Lakeland Hills, and West Valley.',
      },
      {
        href: '/areas/auburn/sell-house-as-is',
        label: 'Sell an Auburn house as-is',
        description: 'The leak and the ceiling can stay as they are.',
      },
      {
        href: '/sell-house-as-is',
        label: 'Sell a house as-is',
        description: 'The statewide page. Testing is not a precondition of an offer.',
      },
      {
        href: '/areas/auburn/sell-house-with-code-violations',
        label: 'Code violations in Auburn',
        description: 'A nuisance letter is not a mold test.',
      },
      {
        href: '/blog/sell-house-with-code-violations-auburn-wa',
        label: 'Auburn code-violation guide',
        description: 'When a leak or a wet structure has already drawn a city letter.',
      },
      {
        href: '/blog/sell-fire-damaged-house-auburn-wa',
        label: 'Fire damage in Auburn',
        description: 'When the water started as firefighting.',
      },
      {
        href: '/blog/selling-an-inherited-or-probate-house-auburn',
        label: 'Inherited houses in Auburn',
        description: 'Who can sign is separate from the ceiling.',
      },
      {
        href: '/cash-offer',
        label: 'Request a cash offer',
        description: 'Asking does not obligate you to sell.',
      },
    ],
    ctaTitle: 'Ask for an Auburn offer on the house as it sits',
    ctaSubtitle:
      'Call (206) 519-5463 or use the cash-offer form. You do not have to test or remediate first. You can say no.',
  }),
];
