const PENDING = /(\[[^\]]+ a definir\])/;

/** Destaca visualmente os campos jurídicos pendentes de preenchimento. */
export function LegalText({ text }: { text: string }) {
  return text.split(PENDING).map((part, index) =>
    PENDING.test(part) ? (
      <mark key={index} className="rounded bg-amber-100 px-1 text-amber-900">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
