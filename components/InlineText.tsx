import { parseInline } from '@/lib/inlineText';

export default function InlineText({ text }: { text: string }) {
  const parts = parseInline(text);

  return (
    <>
      {parts.map((part, index) =>
        part.type === 'text' ? (
          part.text
        ) : (
          <a
            key={`${part.href}-${index}`}
            href={part.href}
            className="font-semibold text-divider hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            {part.label}
          </a>
        )
      )}
    </>
  );
}
