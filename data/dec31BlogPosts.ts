import type { BlogPost } from '@/lib/content';

const home = { name: 'Home', path: '/' };
const blog = { name: 'Blog', path: '/blog' };

function post(
  slug: string,
  data: Omit<BlogPost, 'slug' | 'path' | 'publishedAt' | 'updatedAt' | 'breadcrumbs'> & {
    breadcrumbName: string;
    publishedAt?: string;
  }
): BlogPost {
  const path = `/blog/${slug}`;
  const { breadcrumbName, publishedAt: date = '2026-12-31', ...rest } = data;
  return {
    ...rest,
    slug,
    path,
    publishedAt: date,
    updatedAt: date,
    breadcrumbs: [home, blog, { name: breadcrumbName, path }],
  };
}

export const dec31BlogPosts: BlogPost[] = [
  post('sell-hoarder-house-federal-way-wa', {
    breadcrumbName: 'Hoarder houses in Federal Way',
    title: 'Selling a Hoarder or Heavy-Repair House in Federal Way, WA',
    description:
      'How Federal Way owners sell a house full of belongings, a failed roof, or a yard of junk without cleaning it out first. KindKey buys as a principal. Not legal advice.',
    h1: 'Selling a Hoarder or Heavy-Repair House in Federal Way, WA',
    intro: [
      'You can sell a hoarder or heavy-repair house in Federal Way without emptying the rooms, hauling the yard, or finishing a city repair list first. KindKey Home Buyers LLC buys the house as a principal, as it sits.',
      'KindKey buys in King County, Pierce County, Kitsap County, and Snohomish County from 640 1st St SW, Auburn, WA 98001. Call (206) 519-5463 or use the [cash-offer form](/cash-offer). KindKey is not a real estate agent or broker, and KindKey is not code enforcement or a hauler. This article is not legal or tax advice. Last updated December 31, 2026. Talk with a Washington attorney if a notice has a hearing, a fine, or an order to vacate.',
    ],
    callout:
      'You do not have to clean the Federal Way house out before you ask. KindKey buys it as it sits. You can say no after you see the offer.',
    sections: [
      {
        heading:
          'Can I sell a Federal Way house that is full of belongings without cleaning it out first?',
        paragraphs: [
          'Yes. KindKey buys Federal Way houses that are packed with belongings, have a failed roof, or have a yard of furniture, appliances, and vehicles, as they sit. You do not need a dumpster, a contractor bid, or a finished clean-out before you ask.',
          'Tell us what is there: furniture in every room, a packed garage, appliances in the yard, an open roof, or vehicles that have not moved. Photos are enough to start. If a floor or roof is not safe, say so. Twin Lakes, Steel Lake, Dash Point, Marine Hills, Lakota, and Star Lake are Federal Way neighborhoods. The [Federal Way city page](/areas/federal-way) and the [Federal Way hoarder page](/areas/federal-way/sell-hoarder-house) are the local guides.',
        ],
      },
      {
        heading:
          'Is a junk, yard, or unfit-building notice from the City of Federal Way or from King County?',
        paragraphs: [
          'The letterhead decides. Inside the city, Federal Way Code Compliance writes the case. Outside the city, King County Code Enforcement is the office. A Federal Way mailing address is not always the city limit.',
          'The [Code Compliance](https://www.federalwaywa.gov/page/code-compliance) page says the division handles private-property cases on a complaint basis and lists accumulated trash, junk, junk vehicles, and other violations of the Federal Way Revised Code, the International Property Maintenance Code, or the building codes. The complaint line is (253) 835-2617. City Hall is at 33325 8th Avenue South, Federal Way, WA 98003, phone (253) 835-7000.',
          'Lakeland, east of I-5, sits in the Potential Annexation Area described in the [Parks PROS Plan](https://www.federalwaywa.gov/page/parks-pros-plan). The [planning division](https://www.federalwaywa.gov/page/planning-division) lists no pending annexations. The [King County Parcel Viewer](https://kingcounty.gov/en/dept/kcit/data-information-services/gis-center/maps-apps/parcel-viewer) shows the jurisdiction. [King County Code Enforcement](https://kingcounty.gov/en/dept/local-services/buildings-property/codes-complaints/code-enforcement) covers unincorporated King County, phone (206) 296-6680. A Federal Way deed records with the [King County Recorder](https://kingcounty.gov/en/dept/executive-services/certificates-permits-licenses/records-licensing/recorders-office) at 201 S. Jackson St., Suite 204, Seattle, WA 98104.',
        ],
      },
      {
        heading:
          'What do Federal Way code rules do with junk, inoperable vehicles, and a house that needs heavy repair?',
        paragraphs: [
          'Inside the city, two published chapters matter. Chapter 13.43 adopts the property-maintenance code. Chapter 1.15 is the civil-enforcement chapter that puts a notice, a penalty, and an appeal on paper. You do not have to finish either file before KindKey looks.',
          '[Chapter 13.43](https://www.codepublishing.com/WA/FederalWay/html/FederalWay13/FederalWay1343.html) is the city property maintenance code. [FWRC 13.43.020](https://www.codepublishing.com/WA/FederalWay/html/FederalWay13/FederalWay1343.html) adopts the 2021 International Property Maintenance Code as amended. [FWRC 13.43.030](https://www.codepublishing.com/WA/FederalWay/html/FederalWay13/FederalWay1343.html) sends a notice of violation to Title 1, and it amends the weed rule so developed property is kept free of weeds over six inches and vacant land over 12 inches, with noxious weeds prohibited. The published code is current through Ordinance 26-1052, passed September 1, 2026.',
          '[Chapter 1.15](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) is the civil-enforcement chapter. [FWRC 1.15.040](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) is the notice of violation and order to correct. Subsection (5) sets a maximum daily penalty of $100, then $200, $300, and $500 for continuing violations, not including fees, costs, and assessments. Paying the penalty does not relieve the duty to correct. [FWRC 1.15.060](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) lets a person appeal to the hearing examiner by filing with the city clerk within 14 calendar days of service. Read the paper you were served. Talk with a Washington attorney if the notice has a hearing or a fine. Do not skip a hearing because a buyer is looking.',
          '[FWRC 1.15.150](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) adopts [chapter 35.80 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=35.80). [FWRC 1.15.170](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) defines dangerous or unfit buildings, including buildings that are so dilapidated, decayed, unsafe, or unsanitary that they are unfit for human habitation. [FWRC 1.15.175](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) defines dangerous or unfit premises, including trash, garbage, junk, appliances, unused and apparently inoperable vehicles, dilapidated sheds, and developed premises with over 50 percent of the area in blackberries or other noxious weeds. [FWRC 1.15.200](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) says a complaint is served, posted, and filed with the King County auditor. Leave a posting where it is. A repair inside the city goes to the [Permit Center](https://www.federalwaywa.gov/page/permit-center), phone (253) 835-2607. You do not need that permit before an offer.',
        ],
      },
      {
        heading: 'What happens to fines, a hearing, or a house that is not safe to walk?',
        paragraphs: [
          'An open case does not, by itself, stop a deed. It also does not close because you requested an offer. Amounts that must be paid can reduce proceeds the same way a mortgage payoff can. The settlement statement is where you see them.',
          '[FWRC 1.15.080](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) lets the city abate a violation after noncompliance with an unappealed notice, a voluntary correction agreement, or a final hearing-examiner order, and recover the cost. After the city council confirms the amount, the city clerk certifies it to the county treasurer, who enters it on the tax rolls. KindKey does not promise that every Federal Way fine disappears when you sign. Until recording, deadlines on the notice are still yours.',
          'If someone still lives in the house, say so. A sale does not, by itself, end a tenancy under [chapter 59.18 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=59.18). The [Federal Way tenants guide](/blog/sell-house-with-tenants-federal-way-wa) is that file. If the owner has died, who can sign is a probate question for a Washington attorney. The [Federal Way probate guide](/blog/selling-an-inherited-or-probate-house-federal-way) is that signature question. If a foreclosure notice is in the same stack, talk with a Washington attorney about [RCW 61.34](https://app.leg.wa.gov/RCW/default.aspx?cite=61.34) before you sign. The [Federal Way foreclosure guide](/blog/avoiding-foreclosure-in-federal-way-wa) is the local page. [Chapter 64.06 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06) is the seller-disclosure chapter. [RCW 64.06.020](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020) asks about roof leaks, basement leaks, and defects in ceilings and walls. Answer with what you actually know.',
        ],
      },
      {
        heading: 'Should I empty the house and list it, or sell the Federal Way house as it sits?',
        paragraphs: [
          'Emptying the house, towing the vehicles, and repairing the roof can fit if you want to keep the house and the work is actually small. A direct sale fits when the contents fill the rooms, the yard is part of the problem, or you already live somewhere else. KindKey buys the Federal Way house as it sits.',
          'A listing still means showings and a buyer who may ask for the house to be emptied first. Hire a licensed broker if you want that path. The [statewide hoarder page](/sell-hoarder-house) and the [Federal Way as-is page](/areas/federal-way/sell-house-as-is) are the general and local guides. The [success page](/success) includes a Federal Way house sold as-is that closed in 8 days. That is one closed file. The [how-it-works](/how-it-works) page says a closing can be as soon as 7 days, or a later date you pick.',
          'KindKey does not charge an agent commission or a separate assignment fee. Closing-cost responsibility is stated in the purchase agreement and can vary. The offer reflects the house as it sits, including what you leave, so it can be less than a retail price for a cleaned and repaired house. Payoffs and credits are on the settlement statement before you close. You can say no.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I have to clean out a Federal Way house before KindKey will look?',
        answer:
          'No. Belongings, yard contents, and vehicles you do not want can stay. You do not need a dumpster, a permit, or a finished repair first. If the house is not safe to enter, say so. Call (206) 519-5463 or use the [cash-offer form](/cash-offer). You can say no.',
      },
      {
        question: 'Who writes a junk or heavy-repair letter in Federal Way?',
        answer:
          'The City of Federal Way, for a house inside the city limits. [Code Compliance](https://www.federalwaywa.gov/page/code-compliance) lists (253) 835-2617. Unincorporated King County is a [county case](https://kingcounty.gov/en/dept/local-services/buildings-property/codes-complaints/code-enforcement). The [Parcel Viewer](https://kingcounty.gov/en/dept/kcit/data-information-services/gis-center/maps-apps/parcel-viewer) and the closing agent confirm the parcel.',
      },
      {
        question: 'Does a city fine or an abatement cost disappear when I sell?',
        answer:
          'KindKey does not promise that. [FWRC 1.15.080](https://www.codepublishing.com/WA/FederalWay/html/FederalWay01/FederalWay0115.html) lets the city recover abatement costs and place an assessment on the tax rolls. Amounts that must be paid can show on the settlement statement. Keep any hearing date. Talk with a Washington attorney if the notice has a fine or a deadline you do not understand.',
      },
      {
        question: 'Are you a real estate agent?',
        answer:
          'No. KindKey Home Buyers LLC buys as a principal. There is no listing and no agent commission. KindKey does not empty the house for you before the sale.',
      },
    ],
    related: [
      {
        href: '/areas/federal-way',
        label: 'Sell a house in Federal Way',
        description: 'Twin Lakes, Dash Point, Steel Lake, and the west side.',
      },
      {
        href: '/areas/federal-way/sell-hoarder-house',
        label: 'Federal Way: sell a hoarder house',
        description: 'The city page for a packed or heavy-repair house.',
      },
      {
        href: '/sell-hoarder-house',
        label: 'Sell a hoarder or heavy-repair house',
        description: 'The statewide guide. You do not have to empty the house first.',
      },
      {
        href: '/areas/federal-way/sell-house-as-is',
        label: 'Sell a Federal Way house as-is',
        description: 'The contents and the repairs can stay as they are.',
      },
      {
        href: '/sell-house-with-code-violations',
        label: 'Sell a house with code violations',
        description: 'An open notice does not have to be cleared before you ask.',
      },
      {
        href: '/blog/sell-house-with-code-violations-federal-way',
        label: 'Code violations in Federal Way',
        description: 'The city letter, if a notice is already on the door.',
      },
      {
        href: '/success',
        label: 'Closed KindKey files',
        description: 'Includes a Federal Way house sold as-is that closed in 8 days.',
      },
      {
        href: '/cash-offer',
        label: 'Request a cash offer',
        description: 'Say what is in the house. Asking does not obligate you to sell.',
      },
    ],
    ctaTitle: 'Ask for a Federal Way offer without cleaning the house out',
    ctaSubtitle:
      'Call (206) 519-5463 or use the cash-offer form. You do not have to empty the rooms or finish the city’s list before you ask. You can say no.',
  }),
  post('sell-house-with-mold-or-water-damage-tacoma-wa', {
    breadcrumbName: 'Mold or water damage in Tacoma',
    title: 'Selling a House with Mold or Water Damage in Tacoma, WA',
    description:
      'How Tacoma owners sell a house with mold, a leak, or wet drywall without testing or remediating first. KindKey buys as a principal. Not a mold inspection.',
    h1: 'Selling a House with Mold or Water Damage in Tacoma, WA',
    intro: [
      'You can sell a Tacoma house with visible mold, a musty smell, a roof leak, or wet drywall without testing the air, tearing out the ceiling, or finishing a cleanup first. KindKey Home Buyers LLC buys the house as a principal, as it sits.',
      'KindKey buys in King County, Pierce County, Kitsap County, and Snohomish County from 640 1st St SW, Auburn, WA 98001. Call (206) 519-5463 or use the [cash-offer form](/cash-offer). KindKey is not a real estate agent or broker, and KindKey is not a mold inspector or the Tacoma-Pierce County Health Department. This article is not a mold test and not legal or medical advice. Last updated December 31, 2026.',
    ],
    callout:
      'You do not have to test the air, patch the leak, or hire a remediation crew before you ask. KindKey is the buyer. You can say no after you see the offer.',
    sections: [
      {
        heading:
          'Can I sell a Tacoma house with mold or water damage without testing or remediating first?',
        paragraphs: [
          'Yes. KindKey buys Tacoma houses with visible mold, a musty smell, a roof leak, wet drywall, or an existing report as they sit. You do not have to sample the air, open a wall, or pay for a lab before you ask.',
          'Tell us what you have seen: a stained ceiling, a musty closet, a wet crawlspace, a dripping roof, or a report you already have. Photos are enough to start. If the house is not safe to walk, say so. The North End, Stadium, Proctor, Hilltop, the Eastside, and South Tacoma are different neighborhoods. The [Tacoma city page](/areas/tacoma) is the local guide. University Place, Fircrest, and Ruston are separate cities.',
        ],
      },
      {
        heading: 'Who handles mold and water damage in Tacoma: the health department or the city?',
        paragraphs: [
          'The health department publishes mold information. It does not inspect, test, clean, or repair a house. The City of Tacoma writes the building and nuisance rules. A mold stain and a city letter are different papers.',
          'The [Tacoma-Pierce County Health Department mold page](https://tpchd.org/homes/healthy-homes/mold/) says molds grow because of too much water, including leaky plumbing or a hole in the roof. The same page says the department does not provide mold inspections, testing, cleaning, or repairs, and it publishes a recorded mold line at (253) 649-1420, option 6. The address is 3629 S. D St., Tacoma, WA 98418-6813, main line (253) 649-1500. The page says testing is not usually needed unless you need documentation for medical or legal reasons. Those are the department’s sentences, not a finding about your house.',
          'The [Washington Department of Health mold page](https://doh.wa.gov/community-and-environment/contaminants/mold) says mold grows best with moisture from a leaky roof, high humidity, or a flood. The [Regulatory Compliance](https://tacoma.gov/government/departments/planning-and-development-services/regulatory-compliance/) page says Code Compliance enforces the Nuisance Code and the Minimum Building and Structures Code, phone (253) 591-5049. Tacoma FIRST 311 is (253) 591-5000. [Planning and Development Services](https://tacoma.gov/government/departments/planning-and-development-services/) is at 747 Market Street, Third Floor, Tacoma, WA 98402, phone (253) 591-5030.',
        ],
      },
      {
        heading:
          'What do Tacoma building and nuisance rules say about a leaking roof, a wet basement, or a side-sewer backup?',
        paragraphs: [
          'As of December 31, 2026, Tacoma’s published chapters are still 2.01 and 8.30. A new property-maintenance chapter takes effect the next day. You do not have to correct a leak before KindKey looks.',
          '[Chapter 2.01](https://ecode360.com/48381745) is the Minimum Building and Structures Code. Its scoring table lists dampness, mold, or mildew, leaking plumbing, missing roof covering, and standing water in crawl spaces or basements. Section 2.01.060 says roofing and siding shall be firmly attached and in good condition. [Chapter 8.30](https://ecode360.com/48389383) is the public-nuisance chapter. [TMC 8.30.080](https://ecode360.com/48389383) gives 18 calendar days to abate and 10 calendar days to request a hearing with the City Clerk. Unpaid abatement costs can become a lien filed with the county auditor. Read the paper you were served. Talk with a Washington attorney if the notice has a hearing or a fine.',
          'On October 27, 2026, the Tacoma City Council passed Ordinance No. 29125. The city’s [IPMC page](https://tacoma.gov/government/departments/planning-and-development-services/regulatory-compliance/international-property-maintenance-code/) says the ordinance adopts the International Property Maintenance Code, places those standards in Tacoma Municipal Code 2.24, and takes effect on January 1, 2027. The [ordinance text](https://ecode360.com/TA6977/laws/LF2887694.pdf) says actions started under the former chapters continue under the procedures in effect when the action began, unless the Director directs otherwise or the law requires otherwise. A notice dated before January 1, 2027, is still that earlier file.',
          'A backup through sinks or toilets can be a side-sewer problem. The city’s [Side Sewers 101](https://www.tacomapermits.org/tip-sheet-index/side-sewers-101) tip sheet says the private side sewer is the owner’s responsibility, and that clay or concrete pipe can crack, shift, or take in roots. You do not need a repair permit or a camera inspection before an offer. A Tacoma deed records with the [Pierce County Auditor](https://www.piercecountywa.gov/93/Auditor) at 2401 S. 35th St., Room 200, Tacoma, WA 98409. The [recorded-documents](https://www.piercecountywa.gov/359/Recorded-Documents) line is (253) 798-7440.',
        ],
      },
      {
        heading: 'Does a tenant, a probate, or a foreclosure notice change a Tacoma mold sale?',
        paragraphs: [
          'Each of those is a separate paper. A tenant can stay. A probate needs a signer with authority. A foreclosure notice is a clock the wall does not pause. You can still ask for an offer while you get advice.',
          'If someone lives in the house, say so. A sale does not, by itself, end a tenancy under [chapter 59.18 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=59.18). [RCW 59.18.060](https://app.leg.wa.gov/RCW/default.aspx?cite=59.18.060) requires a reasonably weathertight dwelling and Department of Health mold information for tenants. The [DOH renters and landlords mold page](https://doh.wa.gov/community-and-environment/contaminants/mold/renters-landlords-and-mold) is that information. The [Tacoma tenants guide](/blog/sell-house-with-tenants-tacoma-wa) is the local rental page. If the owner has died, who can sign is a probate question. Pierce County filings go to the [Clerk of the Superior Court](https://www.piercecountywa.gov/95/Clerk-of-the-Superior-Court) at 930 Tacoma Ave. S., Room 110, Tacoma, WA 98402, phone (253) 798-7455. The [Tacoma probate guide](/blog/selling-an-inherited-or-probate-house-tacoma-wa) is that file. If a foreclosure notice is also in the stack, talk with a Washington attorney about [RCW 61.34](https://app.leg.wa.gov/RCW/default.aspx?cite=61.34) before you sign. The [Tacoma foreclosure guide](/blog/behind-on-payments-tacoma-wa) is the local page. [Chapter 64.06 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06) is the seller-disclosure chapter. [RCW 64.06.020](https://app.leg.wa.gov/RCW/default.aspx?cite=64.06.020) asks about roof leaks in the last five years, basement leaks, and defects in ceilings, interior walls, or plumbing. Answer with what you actually know.',
        ],
      },
      {
        heading: 'Should I repair the water damage and list, or sell the Tacoma house as it sits?',
        paragraphs: [
          'A cleanup can fit if you want to keep the house and you are willing to deal with the water source and a contractor you choose. A direct sale fits when the leak, the ceiling, or the crawlspace is larger than the cash or the time you have. KindKey buys the Tacoma house as it sits.',
          'A listing still means showings and a buyer who may ask for the leak to be fixed first. Hire a licensed broker if you want that path. The [Tacoma as-is page](/areas/tacoma/sell-house-as-is) and the [statewide as-is page](/sell-house-as-is) are the local and general guides. The [how-it-works](/how-it-works) page says a closing can be as soon as 7 days, or a later date you pick. You can keep talking with your insurer if a claim is open.',
          'KindKey does not charge an agent commission or a separate assignment fee. Closing-cost responsibility is stated in the purchase agreement and can vary. The offer reflects the house as it sits, including the ceiling, the crawlspace, and the leak, so it can be less than a retail price for a house where that work has already been done. Payoffs and credits are on the settlement statement before you close. You can say no.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I have to remove mold in a Tacoma house before KindKey will look?',
        answer:
          'No. KindKey buys Tacoma houses with visible mold, a musty smell, a leak, or an existing report as they sit. You do not have to test the air, tear out drywall, or finish a cleanup first. Call (206) 519-5463 or use the [cash-offer form](/cash-offer). You can say no.',
      },
      {
        question: 'Will KindKey test the air or tell me whether the stain is black mold?',
        answer:
          'No. KindKey does not take samples, name a species, or certify that a house is free of mold. The [Tacoma-Pierce County Health Department mold page](https://tpchd.org/homes/healthy-homes/mold/) says the department does not provide inspections or testing, and that testing is not usually needed unless you need documentation for medical or legal reasons. Bring any report you already have.',
      },
      {
        question: 'Which Tacoma code applies to a leak or a mold letter dated December 31, 2026?',
        answer:
          'As of that date, the published chapters are [Chapter 2.01](https://ecode360.com/48381745) and [Chapter 8.30](https://ecode360.com/48389383). Ordinance No. 29125 takes effect January 1, 2027, and adds Chapter 2.24. The [city IPMC page](https://tacoma.gov/government/departments/planning-and-development-services/regulatory-compliance/international-property-maintenance-code/) and the notice itself are the papers to read. Talk with a Washington attorney if a hearing date is on the letter.',
      },
      {
        question: 'A tenant complained, or a foreclosure notice arrived. Can I still ask?',
        answer:
          'Yes. Do not end a tenancy so a contractor can open a wall. A sale does not, by itself, end a tenancy under [chapter 59.18 RCW](https://app.leg.wa.gov/RCW/default.aspx?cite=59.18). If a foreclosure notice is also in the file, talk with a Washington attorney about [RCW 61.34](https://app.leg.wa.gov/RCW/default.aspx?cite=61.34) before you sign. You can say no.',
      },
    ],
    related: [
      {
        href: '/areas/tacoma',
        label: 'Sell a house in Tacoma',
        description: 'North End, Hilltop, Eastside, and South Tacoma.',
      },
      {
        href: '/areas/tacoma/sell-house-as-is',
        label: 'Sell a Tacoma house as-is',
        description: 'The leak and the ceiling can stay as they are.',
      },
      {
        href: '/sell-house-as-is',
        label: 'Sell a house as-is',
        description: 'The statewide guide. No cleanup required before you ask.',
      },
      {
        href: '/areas/tacoma/sell-house-with-code-violations',
        label: 'Code violations in Tacoma',
        description: 'A city letter is a different paper from a mold stain.',
      },
      {
        href: '/sell-house-with-code-violations',
        label: 'Sell a house with code violations',
        description: 'An open notice does not have to be cleared before you ask.',
      },
      {
        href: '/blog/sell-house-with-code-violations-tacoma',
        label: 'Tacoma code-violation guide',
        description: 'If a posting is already on the house.',
      },
      {
        href: '/sell-vacant-house',
        label: 'Sell a vacant house',
        description: 'An empty house is harder to watch while a leak continues.',
      },
      {
        href: '/cash-offer',
        label: 'Request a cash offer',
        description: 'Asking does not obligate you to sell.',
      },
    ],
    ctaTitle: 'Ask for a Tacoma offer on the house as it sits',
    ctaSubtitle:
      'Call (206) 519-5463 or use the cash-offer form. You do not have to test or remediate first. You can say no.',
  }),
];
