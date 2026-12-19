import InlineText from '@/components/InlineText';
import type { FaqItem } from '@/lib/content';

/**
 * Blog FAQs stay in the server HTML and start open.
 * The visible answer is the same text as the FAQPage schema.
 */
export default function ArticleFaq({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details
          key={item.question}
          open
          className="rounded-lg border border-divider bg-white shadow-sm"
        >
          <summary className="cursor-pointer list-none px-6 py-4 font-semibold text-text-primary [&::-webkit-details-marker]:hidden">
            <span className="flex items-center justify-between gap-4">
              <span>{item.question}</span>
              <svg
                className="h-5 w-5 flex-shrink-0 text-text-secondary"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </summary>
          <div className="px-6 pb-4 text-text-secondary">
            <InlineText text={item.answer} />
          </div>
        </details>
      ))}
    </div>
  );
}
