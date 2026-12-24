import { Fragment } from "react";

export default function RedactedMessage({ text }: { text: string }) {
  return text.split(/(█+)/u).map((part, index) =>
    part.startsWith("█") ? (
      <span key={index} role="img" aria-label="Redacted" className="inline-block h-[0.85em] w-[3.25em] rounded-[1px] bg-black align-baseline" />
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
