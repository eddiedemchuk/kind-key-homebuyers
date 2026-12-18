import Link from 'next/link';
import { parseInline } from '@/lib/inline-text';

const linkClass = 'font-semibold text-divider hover:underline';

export default function InlineText({ text }: { text: string }) {
  const parts = parseInline(text);
  return (
    <>
      {parts.map((part, index) => {
        if (part.type === 'text') {
          return <span key={index}>{part.text}</span>;
        }
        if (part.external) {
          return (
            <a
              key={index}
              href={part.href}
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              {part.label}
            </a>
          );
        }
        return (
          <Link key={index} href={part.href} className={linkClass}>
            {part.label}
          </Link>
        );
      })}
    </>
  );
}
