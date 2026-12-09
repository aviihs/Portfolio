/** `json` is already a JSON string from the CMS; only make it safe inside <script>. */
export default function JsonLd({ json }: { json?: string | null }) {
  if (!json) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
