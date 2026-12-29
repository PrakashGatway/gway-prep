type CountryLink = { country: string; slug: string; flag?: string };
const referenceFlags = ["🇺🇸", "🇬🇧", "🇨🇦", "🇦🇺", "🇳🇿", "🇩🇪", "🇫🇷", "🇮🇹", "🇮🇳", "🇦🇪", "🇸🇦", "🇨🇮", "🇳🇱", "🇸🇬", "🇯🇵", "🇰🇷"];
const uaeSummary = "SAT coaching in UAE at a glance. Ooshas Prep offers live online SAT coaching in UAE for students in Dubai, Abu Dhabi, Sharjah and Ajman. Our digital SAT preparation covers Reading and Writing and Math with a free diagnostic test, full-length SAT mock tests, a personalised study plan, 1-on-1 doubt clearing and class recordings. Batches run in UAE time (GST, UTC+4) for CBSE, British, American and IB school students, with SAT Rush, SAT 1500+ Club and SAT Master plans. Book a free SAT demo class, check the next SAT test date and prepare for the SAT from home.";

export default function SatCountryLinks({ country, content, countries }: {
  country: string;
  content?: any;
  countries: CountryLink[];
}) {
  const links: CountryLink[] = Array.isArray(content?.links) && content.links.length
    ? content.links.filter((item: any) => item.country && /^[a-z0-9-]+$/i.test(item.slug || ""))
    : countries;
  if (!links.length) return null;
  return <section className="bg-[#f7eee9] py-10 sm:py-14 lg:py-16" aria-labelledby="sat-country-links-title">
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <h2 id="sat-country-links-title" className="text-2xl font-bold leading-tight text-[#101010] sm:text-3xl lg:text-4xl">
        <span className="text-[#f36b43]">{content?.accentTitle || "SAT"}</span>{" "}{content?.title || "classes in other countries"}
      </h2>
      <p className="mt-2 text-base leading-7 text-[#171717]">{content?.description || "Ooshas Prep teaches the digital SAT live online to students around the world, with batches timed for each country."}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Country flags">
        {referenceFlags.map(flag => <span key={flag} aria-hidden="true" className="text-xl leading-6">{flag}</span>)}
      </div>
      <nav aria-label="SAT country pages" className="mt-5 flex flex-wrap justify-center gap-2">
        {links.map((item, i) => <a key={i} href={`/sat/${item.slug.toLowerCase()}`}
          aria-current={item.slug.toLowerCase() === country.toLowerCase() ? "page" : undefined}
          className={`border px-3 py-2 text-sm font-medium text-[#171717] transition hover:border-[#f36b43] ${item.slug.toLowerCase() === country.toLowerCase() ? "border-[#f36b43] bg-[#fff5ef]" : "border-[#d5d5d5] bg-white"}`}>
          SAT coaching in {item.country}
        </a>)}
      </nav>
      <div className="mt-8 border-l-[6px] border-[#f36b43] pl-5 text-sm leading-7 text-[#171717] sm:pl-6 sm:text-base">
        {content?.summary || (country.toUpperCase() === "UAE" ? uaeSummary : `SAT coaching in ${country} at a glance. Ooshas Prep offers live online SAT coaching in ${country}. Our digital SAT preparation covers Reading and Writing and Math with a free diagnostic test, full-length SAT mock tests, a personalised study plan, 1-on-1 doubt clearing and class recordings. Book a free SAT demo class, check the next SAT test date and prepare for the SAT from home.`)}
      </div>
    </div>
  </section>;
}
