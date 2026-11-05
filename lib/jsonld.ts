/**
 * Serialize a JSON-LD object for embedding in a <script> tag.
 * Escapes "<" so scraped/external strings (product names, specs) cannot
 * break out of the script context ("</script>" injection).
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
