/**
 * Structured data for crawlers (built in lib/seo.ts). Invisible to
 * visitors. `<` is escaped so no string inside can close the script tag.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
