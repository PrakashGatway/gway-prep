import CourseCountryHero from "./course-country-hero";
import StudyPlanGauge from "./study-plan-gauge";
import CountryStudentResults from "./country-student-results";
import CountryAchieversTicker from "./country-achievers-ticker";
import CountryPlansPreview from "./country-plans-preview";
import SatCountryPlans from "./sat-country-plans";
import ParentInsightsSection from "./parent-insights-section";
import CountryStudentStories from "./country-student-stories-data";
import CountryWrittenTestimonials from "./country-written-testimonials";
import CountryFeeEnquiry from "./country-fee-enquiry";
import { Consultants } from "./destinations-consultants";
import IeltsCountryPage from "./ielts-country-page";
import PteCountryPage from "./pte-country-page";
import GmatCountryPage from "./gmat-country-page";
import GreCountryPage from "./gre-country-page";
import ToeflCountryPage from "./toefl-country-page";
import SatCountryIntro from "./sat-country-intro";
import { countryDescriptionHtml } from "@/app/lib/country-rich-text";
import CountryDescription from "./country-description";
import SatFreeMaterials from "./sat-free-materials";
// import SatCountryLinks from "./sat-country-links";
// import { getSatCountryLinks } from "@/app/services/publicContentCache";
import RecentBlogsSlider from "@/app/(main)/events/recent-blogs-slider";

export default async function CourseCountryPage({ page, achievers }: { page: any; achievers?: { data: any[] } }) {
  const sections = page.sections || {};
  const info = sections["country-info"]?.fields || {};
  const isSat = String(info.exam || "").toUpperCase() === "SAT";
  const description = (value: string | undefined, className: string) => isSat
    ? <CountryDescription value={value} className={className} />
    : <p className={className}>{value}</p>;
  if (String(info.exam || "").toUpperCase() === "TOEFL") return <ToeflCountryPage page={page} achievers={achievers} />;
  if (String(info.exam || "").toUpperCase() === "IELTS") return <IeltsCountryPage page={page} achievers={achievers} />;
  if (String(info.exam || "").toUpperCase() === "PTE") return <PteCountryPage page={page} achievers={achievers} />;
  if (String(info.exam || "").toUpperCase() === "GRE") return <GreCountryPage page={page} />;
  if (String(info.exam || "").toUpperCase() === "GMAT") return <GmatCountryPage page={page} achievers={achievers} />;
  const hero = sections.hero?.fields || {};
  const highlights = sections.highlights?.fields?.items || [];
  const plan = sections["study-plan"]?.fields;
  const diagnosticCards = sections["diagnostic-cards"]?.fields?.items || [];
  const results = sections["student-results"]?.fields;
  const plansPreview = sections["plans-preview"]?.fields;
  const parentInsights = sections["parent-insights"]?.fields;
  const studentStories = sections["student-stories"]?.fields;
  const feeEnquiry = sections["fee-enquiry"]?.fields;
  const faq = sections["country-faq"]?.fields;
  // const satCountries = String(info.exam || "").toUpperCase() === "SAT"
  //   ? await getSatCountryLinks().catch(() => []) : [];
  return (
    <div className={String(info.exam || "").toUpperCase() === "SAT" ? "sat-country-page" : undefined}>
      <CourseCountryHero
        course={info.exam || ""}
        country={info.country || ""}
        flag={String(info.flag || "").split(" ")[0]}
        content={hero}
        descriptionHtml={String(info.exam || "").toUpperCase() === "SAT" ? countryDescriptionHtml(hero.description) : undefined}
      />
      {highlights.length > 0 && (
        <section aria-label="Course highlights" className="bg-[#f36b43] text-white">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 px-4 lg:px-2 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item: any, index: number) => (
              <div
                key={index}
                className="px-4 py-3 sm:my-2 sm:border-r sm:border-white/70 last:border-r-0 lg:px-6"
              >
                <h2 className="text-base font-semibold leading-tight">{item.title}</h2>
                {description(item.description, "mt-1 text-xs font-medium leading-5 text-white")}
              </div>
            ))}
          </div>
        </section>
      )}
      {String(info.exam || "").toUpperCase() === "SAT" && <SatCountryIntro country={info.country || ""} content={sections["sat-intro"]?.fields} />}
      {plan && (plan.title || plan.accentTitle) && <section className="bg-[#f8f8f8] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 lg:px-2 lg:grid-cols-2 lg:gap-12">
          <StudyPlanGauge />
          <div>
            <h2 className="text-2xl font-bold leading-tight text-[#101010] sm:text-3xl lg:text-4xl"><span className="text-[#f36d45]">{plan.accentTitle}</span> {plan.title}</h2>
            {description(plan.description, "mt-4 text-base leading-7 text-[#171717]")}
            <ul className="mt-4 space-y-2">{(plan.points || []).map((point: any, i: number) => <li key={i} className="flex items-start gap-3 text-sm text-[#171717]"><span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500 text-xs font-bold text-white">✓</span>{point.text}</li>)}</ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#course-inquiry" className="rounded-full bg-[#f36b43] px-4 py-2 text-sm font-semibold text-white">{plan.buttonText || "Book a free demo class"}</a>
              {plan.linkUrl && /^(\/(?!\/)|https?:\/\/)/i.test(plan.linkUrl) && <a href={plan.linkUrl} className="rounded-full border border-[#f36b43] px-4 py-2 text-sm font-semibold text-[#d9522e]">{plan.linkText || "See plans"}</a>}
            </div>
          </div>
        </div>
      </section>}
      {diagnosticCards.length > 0 && (
        <section aria-label="Diagnostic benefits" className="bg-white py-6 sm:py-10">
          <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
            <div className="grid gap-5 rounded-[28px] border border-[#eeeeee] p-4 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
              {diagnosticCards.map((card: any, index: number) => (
                <article key={index} className={`flex items-center gap-5 rounded-[18px] p-4 sm:p-5 ${["bg-[#ffe8cc]", "bg-[#fdf9f6]", "bg-[#ffe5e6]"][index % 3]}`}>
                  <img src="/images/diagnostic-test.svg" alt="" className="h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20" />
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold leading-tight text-[#f26a40] sm:text-lg">{card.title}</h2>
                    {description(card.description, "mt-2 text-sm leading-relaxed text-[#171717]")}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {results && <CountryStudentResults content={results} richText={isSat} />}
      <CountryAchieversTicker data={achievers} exam={info.exam || ""} />
      {plansPreview && (["SAT", "TOEFL"].includes(String(info.exam || "").toUpperCase())
        ? <SatCountryPlans content={plansPreview} exam={String(info.exam).toUpperCase()} />
        : <CountryPlansPreview content={plansPreview} exam={info.exam || "SAT"} />)}
      {parentInsights && <ParentInsightsSection content={parentInsights} richText={isSat} />}
      {/* Temporarily disabled SAT country links.
      {String(info.exam || "").toUpperCase() === "SAT" && <SatCountryLinks country={info.country || ""} content={sections["sat-country-links"]?.fields} countries={satCountries} />}
      */}
      {String(info.exam || "").toUpperCase() === "SAT" && <SatFreeMaterials content={sections["sat-free-materials"]?.fields} />}
      {studentStories && <CountryStudentStories content={studentStories} richText={isSat} />}
      {String(info.exam || "").toUpperCase() === "SAT" && <CountryWrittenTestimonials
        students={achievers?.data || []} exam="SAT" title={sections["sat-testimonials"]?.fields?.title} />}
      {feeEnquiry && <CountryFeeEnquiry content={feeEnquiry} course={info.exam || ""} flag={String(info.flag || "").split(" ")[0]} richText={isSat} />}
      {["SAT", "TOEFL"].includes(String(info.exam || "").toUpperCase()) && <RecentBlogsSlider category={info.exam} countryLayout />}
      {faq && Array.isArray(faq.items) && faq.items.length > 0 && (
        <Consultants countryLayout richAnswers={isSat} data={{ fields: { title: [faq.title, faq.accentTitle].filter(Boolean).join("||"), items: faq.items } }} />
      )}
      <style>{`.sat-country-page a.rounded-full, .sat-country-page button.rounded-full:not(.story-nav) { border-radius: 0.5rem; }`}</style>
    </div>
  );
}
