import { countryDescriptionHtml } from "@/app/lib/country-rich-text";

/** Render editor content safely while keeping older plain-text descriptions readable. */
export default function CountryDescription({ value, className }: { value?: string; className?: string }) {
  if (!value) return null;
  const html = countryDescriptionHtml(value);
  return html !== undefined ? (
    <div className={`${className || ""} [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:underline`}
      dangerouslySetInnerHTML={{ __html: html }} />
  ) : <div className={`${className || ""} whitespace-pre-line`}>{value}</div>;
}
