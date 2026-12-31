import { countryDescriptionHtml } from "@/app/lib/country-rich-text";
import CountryDescription from "./country-description";
import { defaultSatAudience, satAudienceContent } from "@/app/lib/sat-audience";

export function defaultSatIntro(country: string) {
  return {
    title: `Why SAT Coaching Matters for Your ${country} Study Journey`,
    description: `The SAT can help you demonstrate college readiness and strengthen your university application. A focused preparation plan helps you build confidence in Reading and Writing and Math, identify gaps and work toward your target score.\n\nStart with a diagnostic to understand where you stand. Regular timed practice, targeted lessons and feedback help you improve before your test date.\n\nOoshas Prep brings live classes, full-length mocks and individual doubt clearing together around your study schedule.`,
    ...defaultSatAudience(),
  };
}

export default function SatCountryIntro({ country, content }: { country: string; content?: any }) {
  const defaults = defaultSatIntro(country || "your country");
  const title = content?.title || defaults.title;
  const description = content?.description || defaults.description;
  const descriptionHtml = countryDescriptionHtml(description);
  const audienceContent = satAudienceContent(content);
  return <section className="bg-white py-10 sm:py-14 lg:py-16" aria-labelledby="sat-intro-heading">
    <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-2">
      <div>
        <h2 id="sat-intro-heading" className="text-2xl font-bold leading-tight tracking-tight text-[#101010] sm:text-3xl lg:text-4xl">{title}</h2>
        {descriptionHtml !== undefined ? (
          <div className="mt-5 space-y-4 text-sm leading-[1.65] text-[#494949] sm:text-base [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:underline" dangerouslySetInnerHTML={{ __html: descriptionHtml }} />
        ) : (
          <div className="mt-5 space-y-4 text-sm leading-[1.65] text-[#494949] sm:text-base">
            {String(description).split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        )}
      </div>
      <aside className="rounded-tl-[28px] rounded-br-[28px] border border-[#f5ab97] bg-[#f7f1ee] p-5 sm:p-7">
        <h3 className="text-xl font-bold text-[#ed6844] sm:text-2xl">{content?.audienceTitle || defaults.audienceTitle}</h3>
        <CountryDescription value={audienceContent} className="mt-4 text-sm leading-relaxed text-[#e85e39] sm:text-base [&_ul]:space-y-2! [&_ul]:pl-0! [&_ul]:list-none! [&_ul>li]:relative [&_ul>li]:pl-6 [&_ul>li]:before:absolute [&_ul>li]:before:left-0 [&_ul>li]:before:content-['✓']" />
      </aside>
    </div>
  </section>;
}
