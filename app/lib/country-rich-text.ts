import DOMPurify from "isomorphic-dompurify";

// Older country pages may still contain plain text in fields now edited with CKEditor.
export function countryDescriptionHtml(value?: string): string | undefined {
  if (!value || !/<\/?[a-z][\s\S]*?>/i.test(value)) return undefined;
  return DOMPurify.sanitize(value);
}
