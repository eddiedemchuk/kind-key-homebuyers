import Link from 'next/link';
import { citiesByCounty } from '@/data/cities';
import { APPROVED_TRANSACTION_DISCLOSURE } from '@/data/disclosures';
import TrackingPhoneLink from '@/components/TrackingPhoneLink';
import { BUSINESS } from '@/lib/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-divider bg-secondary">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xl font-bold text-text-primary">
              {process.env.NEXT_PUBLIC_BRAND_NAME || 'KindKey Home Buyers'}
            </h3>
            <p className="mb-4 text-text-secondary">
              {process.env.NEXT_PUBLIC_BRAND_TAGLINE ||
                'Principal cash home buyer in King County, Pierce County, and Kitsap County, based in Auburn'}
            </p>
            <p className="mt-4 text-sm text-text-secondary">{APPROVED_TRANSACTION_DISCLOSURE}</p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-text-primary">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/how-it-works"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/success"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Success Stories
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-text-primary">Situations</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/sell-fire-damaged-house"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Fire-damaged houses
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-house-before-foreclosure"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Before foreclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-inherited-probate-house"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Inherited or probate
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-vacant-house"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Vacant houses
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-house-with-code-violations"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Code violations
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-house-with-tenants"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Houses with tenants
                </Link>
              </li>
              <li>
                <Link
                  href="/sell-hoarder-house"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Hoarder or heavy repair
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-text-primary">Contact</h4>
            <ul className="space-y-2">
              <li className="text-text-secondary">
                <p className="font-semibold text-text-primary">{BUSINESS.legalName}</p>
                <p>{BUSINESS.streetAddress}</p>
                <p>
                  {BUSINESS.addressLocality}, {BUSINESS.addressRegion} {BUSINESS.postalCode}
                </p>
              </li>
              <li>
                <TrackingPhoneLink className="text-text-secondary transition-colors hover:text-divider" />
              </li>
              <li>
                <a
                  href="mailto:info@kindkeyhomebuyers.com"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  info@kindkeyhomebuyers.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-text-primary">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-text-secondary transition-colors hover:text-divider"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-divider pt-8">
          <h4 className="mb-4 font-semibold text-text-primary">Areas we buy</h4>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {citiesByCounty().map((group) => (
              <div key={group.group}>
                <h5 className="mb-2 text-sm font-semibold text-text-primary">{group.label}</h5>
                <ul className="space-y-1">
                  {group.cities.map((city) => (
                    <li key={city.slug}>
                      <Link
                        href={`/areas/${city.slug}`}
                        className="text-sm text-text-secondary transition-colors hover:text-divider"
                      >
                        {city.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm">
            <Link href="/areas" className="text-text-secondary hover:text-divider">
              All areas in King, Pierce, Kitsap, and Snohomish County
            </Link>
          </p>
        </div>

        <div className="mt-8 border-t border-divider pt-8 text-center text-sm text-text-secondary">
          <p>&copy; {currentYear} KindKey Home Buyers LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
