/**
 * Structured data (schema.org JSON-LD) for search engines, rendered as a plain script tag
 * as the Next.js docs recommend (node_modules/next/dist/docs/app/guides/json-ld.md).
 * "<" is escaped so no text in the data can close the script tag early.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
