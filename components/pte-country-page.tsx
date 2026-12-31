import { PteStepIllustration } from "./pte-illustrations";
import CourseCountryHero from "./course-country-hero";
import CountryStudentStories from "./country-student-stories-data";
import PteBookingForm from "./pte-booking-form";
import { Consultants } from "./destinations-consultants";
import DOMPurify from "isomorphic-dompurify";
import SatCountryPlans from "./sat-country-plans";
import PteTestimonialCard from "./pte-testimonial-card";
import { legacyPteTimetableHtml, legacyPteScoresHtml } from "@/app/lib/pte-timetable";
import RecentBlogsSlider from "@/app/(main)/events/recent-blogs-slider";
import CountryDescription from "./country-description";
import { countryDescriptionHtml } from "@/app/lib/country-rich-text";

const container = "mx-auto w-full max-w-7xl px-4 lg:px-2";
const heading = "text-2xl font-bold leading-tight text-[#17243a] sm:text-3xl lg:text-4xl";
function GoalIllustration({ index }: { index: number }) {
  return <svg viewBox="0 0 64 64" aria-hidden="true" className="mx-auto mb-4 h-16 w-16 lg:h-20 lg:w-20">
    {index === 0 ? <><path d="M10 62v-9q0-12 22-15 22 3 22 15v9" fill="#376987"/><path d="m23 40 9 17 9-17-9-5z" fill="#e8c4a7"/><path d="m22 40 10 17-5 5-10-17zm20 0L32 57l5 5 10-17z" fill="#5686a4"/><ellipse cx="32" cy="25" rx="12" ry="17" fill="#f2cdb0"/><path d="M20 23q-2-14 12-16 15 0 13 16l-5-7-17 5z" fill="#654e41"/><path d="M5 15L32 5l27 10-27 10z" fill="#345d79"/><path d="M18 21v6q14 8 28 0v-6" fill="#477c9e"/><path d="M9 17v16" stroke="#e8ad3d" strokeWidth="3"/><circle cx="9" cy="34" r="2.5" fill="#e8ad3d"/></> :
    index === 1 ? <><path d="M9 19L36 7l25 12-27 12z" fill="#52738a"/><path d="M20 26v10q14 10 29 0V25l-15 7z" fill="#365b75"/><path d="M12 21v22" stroke="#f2b83d" strokeWidth="3"/><circle cx="12" cy="44" r="4" fill="#efb13b"/><path d="M29 49l20-18 7 8-20 19z" fill="#d7d4c3"/><path d="M39 39l8 9" stroke="#db5660" strokeWidth="5"/></> :
    <><path d="M15 12H5v7q0 14 16 16m28-23h10v7q0 14-16 16" fill="none" stroke="#e7a83c" strokeWidth="4"/><path d="M15 9h34l-3 19q-3 13-14 15-11-2-14-15z" fill="#f4bc45"/><path d="M29 40h6v12h10v6H19v-6h10z" fill="#42647d"/><path d="M32 16l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff1be"/></>}
  </svg>;
}
const safeLink = (value: unknown) => typeof value === "string" && /^(\/(?!\/)|https?:\/\/|#)/i.test(value) ? value : "";

function PtePoints({ value }: { value?: string }) {
  if (!value) return null;
  if (countryDescriptionHtml(value) !== undefined) {
    return <CountryDescription value={value} className="mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5" />;
  }
  return <ul className="mt-4 list-disc space-y-1 pl-5 text-base">{value.split("\n").filter(Boolean).map((point, i) => <li key={i}>{point}</li>)}</ul>;
}

export default function PteCountryPage({ page, achievers }: { page: any; achievers?: { data: any[] } }) {
  const sections = page.sections || {};
  const fields = (key: string) => sections[key]?.fields;
  const info = fields("country-info") || {};
  const settings = fields("pte-settings") || {};
  const hero = fields("hero") || {};
  const highlights = fields("highlights")?.items || [];
  const goals = fields("pte-goals");
  const scores = fields("pte-scores");
  const benefits = fields("pte-benefits");
  const plans = fields("pte-plans");
  const timetable = fields("pte-timetable");
  const steps = fields("pte-steps");
  const stories = fields("student-stories");
  const testimonials = fields("pte-testimonials");
  const testimonialCards = (achievers?.data || []).filter((item: any) =>
    /(^|[^a-z0-9])pte([^a-z0-9]|$)/i.test(String(item.course || "")) &&
    typeof item.message === "string" && item.message.trim() && item.name
  );
  const testimonialLoop = testimonialCards.length
    ? Array.from({ length: Math.ceil(6 / testimonialCards.length) * testimonialCards.length }, (_, i) => testimonialCards[i % testimonialCards.length])
    : [];
  const comparison = fields("pte-compare");
  const booking = fields("pte-booking");
  const faq = fields("country-faq");
  return (
    <div className="font-[family-name:var(--font-plus-jakarta)]">
      <CourseCountryHero course="PTE" country={info.country || ""} flag={String(info.flag || "").split(" ")[0]} content={hero} descriptionHtml={countryDescriptionHtml(hero.description)} variant="pte" pteSettings={settings} mockUrl={safeLink(settings.mockUrl)} />
      {!!highlights.length && <section className="bg-gradient-to-r from-[#363636] to-[#101010] text-white"><div className={`${container} grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`}>{highlights.map((item: any, i: number) => <div key={i} className="flex flex-col items-center justify-center px-3 py-4 text-center text-sm font-medium lg:min-h-16 sm:my-4 sm:border-r sm:border-white/60 last:border-0"><span>{item.title}</span><CountryDescription value={item.description} className="mt-1 text-xs text-white/90" /></div>)}</div></section>}
      {goals && <section className="bg-[#fafafa] py-8 sm:py-12"><div className="mx-auto w-full max-w-7xl px-4 lg:px-2"><div className="rounded-3xl border border-[#d0cbc5] px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
        <h2 className={heading}><span className="text-[#0087a1]">{goals.accentTitle}</span> {goals.title}</h2>
        <CountryDescription value={goals.description} className="mt-3 text-base leading-relaxed text-[#141414]" />
        <div className="mx-auto mt-6 grid w-full gap-4 md:grid-cols-3 lg:gap-6">{(goals.items || []).map((item: any, i: number) => { return <article key={i} className={`rounded-3xl border px-5 py-5 lg:px-6 ${i % 2 ? "border-[#ffc7ae] bg-[#faeee8]" : "border-[#b2edf0] bg-[#e8f7f8]"}`}>
          <GoalIllustration index={i % 3} />
          <h3 className={i % 2 ? "mt-3 text-xl font-bold leading-snug text-[#f36b43]" : "mt-3 text-xl font-bold leading-snug text-[#426e89]"}>{item.title}</h3><CountryDescription value={item.description} className="mt-2 text-base leading-relaxed text-[#111111]" />
        </article>; })}</div>
        {goals.note && <div className="mx-auto mt-5 w-full rounded-2xl border border-[#ffc7ae] bg-[#faeee8] px-5 py-5"><h3 className="text-xl font-bold text-[#f36b43]">{goals.noteTitle}</h3><CountryDescription value={goals.note} className="mt-2 text-base leading-relaxed text-[#111111]" /></div>}
      </div></div></section>}
      {scores && <section className="bg-[#faf9f4] py-10 sm:py-14"><div className={container}>
        <h2 className={`max-w-4xl ${heading} text-[#101010]`}><span className="text-[#0087a1]">{scores.accentTitle}</span> {scores.title}</h2><CountryDescription value={scores.description} className="mt-3 text-base leading-relaxed text-[#141414]" />
        <div className="mt-5 w-full overflow-x-auto rounded-[18px] [&_figure]:m-0! [&_figure]:w-full! [&_table]:w-full! [&_table]:border-collapse [&_table]:bg-white [&_th]:bg-[#14243b] [&_th]:text-left [&_th]:text-white [&_th]:px-4 [&_th]:py-3 [&_td]:border-b [&_td]:border-[#e4e0da] [&_td]:px-4 [&_td]:py-3 [&_td]:text-[#17243a]"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(scores.tableContent || legacyPteScoresHtml(scores.items)) }} />
        <div className="mt-6 grid gap-5 md:grid-cols-[1.6fr_1fr]"><div className="rounded-2xl bg-[#f7e6da] p-5"><h3 className="font-bold text-[#17243a]">{scores.noteTitle}</h3><CountryDescription value={scores.note} className="mt-2 text-base leading-relaxed" /></div>
          <div className="rounded-2xl bg-white p-5"><CountryDescription value={scores.disclaimer} className="text-base leading-relaxed text-[#526171]" />{safeLink(scores.sourceUrl) && <a className="mt-2 inline-block text-sm font-semibold text-[#bd4c2b] underline" href={safeLink(scores.sourceUrl)} target="_blank" rel="noopener noreferrer">{scores.sourceLabel || "Check Home Affairs guidance"}</a>}</div></div>
      </div></section>}
      {benefits && <section className="bg-[#f16b45] py-10 sm:py-12"><div className={container}><h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">{benefits.title}</h2><div className="mt-6 grid gap-0 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">{(benefits.items || []).map((item: any, i: number) => <article key={i} className="py-2 lg:border-r lg:border-[#d0cbc5] lg:px-5 lg:first:pl-0 lg:last:pr-0 last:border-0"><h3 className="text-lg font-bold leading-snug text-[#141414]">{item.title}</h3><CountryDescription value={item.description} className="mt-2 text-base leading-relaxed" /></article>)}</div></div></section>}
      {plans && <SatCountryPlans exam="PTE" content={{
        title: plans.title || "Explore our",
        accentTitle: plans.accentTitle || (plans.title ? "" : "PTE courses"),
        description: plans.description,
      }} />}
      {timetable && <section className="bg-[#f7e6d9] py-10 sm:py-14"><div className={container}>
        <h2 className={heading}>{timetable.title}</h2>
        {timetable.description && <div className="mt-2 text-base text-[#151515] [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(timetable.description) }} />}
        <div className="mt-4 w-full overflow-x-auto [&_figure]:m-0! [&_figure]:w-full! [&_table]:w-full! [&_table]:border-collapse [&_table]:bg-white [&_th]:bg-[#d1f1f3] [&_th]:text-left [&_th]:font-bold [&_th]:text-[#17243a] [&_th]:px-4 [&_th]:py-3 [&_td]:border-b [&_td]:border-[#e5ded6] [&_td]:px-4 [&_td]:py-3"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(timetable.tableContent || legacyPteTimetableHtml(timetable.items)) }} />
      </div></section>}
      {steps && <section className="bg-[#fafafa] py-10 sm:py-14"><div className={container}><h2 className={heading}>{steps.title}</h2><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{(steps.items || []).map((item: any, i: number) => { return <article key={i} className={`p-5 ${i % 2 ? "bg-[#faeee8]" : "bg-[#e8f7f8]"}`}><div className="flex items-center justify-between"><span className={`rounded px-2 py-1 text-xs font-bold ${i % 2 ? "bg-[#f16b45]" : "bg-[#80d8df]"}`}>STEP - {i + 1}</span><PteStepIllustration index={i} /></div><h3 className={`mt-2 text-lg font-bold ${i % 2 ? "text-[#f16b45]" : "text-[#426e89]"}`}>{item.title}</h3><CountryDescription value={item.description} className="mt-1 text-base leading-relaxed" /></article>; })}</div></div></section>}
      {stories && <CountryStudentStories content={stories} layout="pte" richText />}
      {testimonialCards.length > 0 && <section className="overflow-hidden bg-[#fafafa] py-10 lg:py-12">
        <div className={container}>
          <h2 className={heading}>{testimonials?.title || "What our PTE students say"}</h2>
          <div className="group mt-5 overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:overflow-x-auto">
            <div className="flex w-max gap-3 will-change-transform animate-[test-prep-slide-left_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ "--marquee-duration": `${testimonialLoop.length * 7}s` } as React.CSSProperties}>
              {[0, 1].map(copy => <div key={copy} className="flex shrink-0 gap-3" aria-hidden={copy === 1 || undefined}>
                {testimonialLoop.map((item: any, i: number) => <div key={i} aria-hidden={i >= testimonialCards.length || undefined} className="flex shrink-0">
                  <PteTestimonialCard name={item.name} score={item.score} duplicate={copy === 1 || i >= testimonialCards.length}
                    message={DOMPurify.sanitize(item.message, { ALLOWED_TAGS: ["p", "br", "strong", "em", "b", "i"], ALLOWED_ATTR: [] })} />
                </div>)}
              </div>)}
            </div>
          </div>
        </div>
      </section>}
      {comparison && <section className="bg-[#faf9f4] py-10 sm:py-14"><div className={container}><p className="text-xs font-bold uppercase tracking-widest text-[#008c85]">{comparison.eyebrow || "Choosing a test"}</p><h2 className={`mt-2 ${heading}`}>{comparison.title}</h2><CountryDescription value={comparison.description} className="mt-2 max-w-3xl text-base leading-relaxed text-[#526171]" /><div className="mt-7 grid gap-5 md:grid-cols-2">{(comparison.items || []).map((item: any, i: number) => <article key={i} className={`rounded-2xl p-5 ${i ? "bg-white" : "bg-[#deeeeb]"}`}><h3 className="font-bold text-[#17243a]">{item.title}</h3><PtePoints value={item.points} /></article>)}</div></div></section>}
      {booking && <section id="pte-booking" className="scroll-mt-20 bg-[#f16b45] py-10 sm:py-12"><div className={`${container} grid gap-8 text-white lg:grid-cols-[1.3fr_1fr] lg:items-center`}><div><h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">{booking.title}</h2><CountryDescription value={booking.description} className="mt-3 max-w-xl text-base leading-relaxed" /><PtePoints value={booking.points} /><a href={/^https?:\/\//i.test(settings.whatsappUrl || "") ? settings.whatsappUrl : "https://wa.me/919166146538"} className="mt-5 inline-block bg-white px-4 py-2 font-semibold text-[#17243a]">Chat on WhatsApp</a><p className="mt-4">Or email <a href={`mailto:${settings.email || "info@ooshasprep.com"}`} className="underline">{settings.email || "info@ooshasprep.com"}</a></p></div><PteBookingForm settings={settings} /></div></section>}
      <RecentBlogsSlider category="PTE" countryLayout />
      {faq?.items?.length > 0 && <Consultants countryLayout richAnswers data={{ fields: { title: [faq.title, faq.accentTitle].filter(Boolean).join("||"), items: faq.items } }} />}
    </div>
  );
}

