import DOMPurify from "isomorphic-dompurify";
import { BookOpen, Headphones, Mic, Pencil } from "lucide-react";
import { defaultToeflContent } from "@/app/lib/toefl-country-content";
import { getToeflCountryLinks } from "@/app/services/publicContentCache";
import ToeflCountryHero from "./toefl-country-hero";
import ToeflResourceGuides from "./toefl-resource-guides";
import CountryStudentStories from "./country-student-stories-data";
import CountryWrittenTestimonials from "./country-written-testimonials";
import CountryFeeEnquiry from "./country-fee-enquiry";
import SatCountryPlans from "./sat-country-plans";
import { Consultants } from "./destinations-consultants";
import RecentBlogsSlider from "@/app/(main)/events/recent-blogs-slider";

const wrap = "mx-auto w-full max-w-7xl px-4 lg:px-2";
const heading = "text-2xl font-bold leading-tight text-[#202c3b] sm:text-3xl lg:text-4xl";
const table = "mt-5 overflow-x-auto rounded-xl [&_table]:w-full [&_table]:border-collapse [&_th]:bg-[#6040a0] [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:text-white [&_td]:border-b [&_td]:border-[#ddd7e6] [&_td]:px-4 [&_td]:py-3 [&_td]:text-[#202c3b] [&_tr:nth-child(even)_td]:bg-[#f0eafa]";
const icons = [BookOpen, Headphones, Mic, Pencil];

export default async function ToeflCountryPage({ page, achievers }: { page: any; achievers?: { data: any[] } }) {
  const sections = page.sections || {};
  const fields = (name: string) => sections[name]?.fields;
  const info = fields("country-info") || {};
  const country = info.country || "your country";
  const defaults = defaultToeflContent(country);
  const content = (name: keyof typeof defaults): any => ({
    ...(name === "metrics" ? { items: defaults.metrics } : defaults[name]),
    ...fields("toefl-" + name),
  });
  const requirements = content("requirements");
  const skills = content("skills");
  const roadmap = content("roadmap");
  const dates = content("dates");
  const resources = content("resources");
  const countries = content("countries");
  const courses = content("courses");
  const booking = content("booking");
  const faq = fields("country-faq");
  const flag = String(info.flag || "").split(" ")[0];
  const currentSlug = String(info.countrySlug || "").trim().toLowerCase();
  const destinations = (await getToeflCountryLinks().catch(() => []))
    .filter(item => item.slug !== currentSlug);
  return <div className="font-[family-name:var(--font-plus-jakarta)]">
    <ToeflCountryHero country={country} flag={flag} content={fields("hero") || {}} />
    <section className="bg-gradient-to-r from-[#373b40] to-[#11171d] text-white">
      <div className={`${wrap} grid grid-cols-2 py-4 md:grid-cols-4`}>
        {(content("metrics") as any).items?.map((item: any, index: number) => <div key={index} className="border-r border-white/40 px-3 py-2 text-center last:border-0">
          <strong className="block text-xl font-bold lg:text-3xl">{item.value}</strong><span className="text-sm">{item.title}</span>
        </div>)}
      </div>
    </section>
    <section className="bg-white py-10 lg:py-14"><div className={wrap}>
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#6040a0]">{country} admissions</p>
      <h2 className={heading}>{requirements.title}</h2><p className="mt-2 text-[#536170]">{requirements.description}</p>
      <div className={table} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(requirements.tableContent || "") }} />
      <p className="mt-3 text-sm text-[#536170]">Check the university and official visa guidance for your circumstances. <a className="text-[#6040a0] underline" href="https://www.ets.org/toefl.html">ETS TOEFL guidance</a></p>
    </div></section>
    <section className="bg-[#f0eafa] py-10 lg:py-14"><div className={wrap}>
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#6040a0]">Four academic skills</p>
      <h2 className={heading}>{skills.title}</h2><p className="mt-2 text-[#536170]">{skills.description}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{(skills.items || []).map((item: any, index: number) => {
        const Icon = icons[index % icons.length];
        return <article key={index} className="rounded-2xl border border-[#d7cde7] bg-white p-5">
          <Icon className="mb-3 h-9 w-9 text-[#6040a0]" /><h3 className="text-xl font-bold text-[#202c3b]">{item.title}</h3>
          <p className="mt-2 text-[#536170]">{item.description}</p><span className="mt-3 inline-block rounded-full bg-[#f0eafa] px-3 py-1 text-xs font-bold text-[#40266f]">{item.label}</span>
        </article>;
      })}</div>
    </div></section>
    <section className="bg-[#eeeff2] py-10 lg:py-14"><div className={wrap}>
      <h2 className={heading}>{roadmap.title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{(roadmap.items || []).map((item: any, index: number) => <article key={index} className="rounded-xl border border-[#d7dde2] bg-white p-5">
        <span className="mb-3 inline-grid h-8 w-8 place-items-center rounded-full bg-[#6040a0] font-bold text-white">{index + 1}</span>
        <h3 className="text-lg font-bold">{item.title}</h3><p className="mt-1 text-[#536170]">{item.description}</p>
      </article>)}</div>
    </div></section>
    <section className="bg-white py-10 lg:py-14"><div className={wrap}>
      <h2 className={heading}>{dates.title}</h2><p className="mt-2 text-[#536170]">{dates.description}</p>
      <div className={`w-full [&_figure]:m-0! [&_figure]:w-full! [&_table]:w-full! ${table}`} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(dates.tableContent || "") }} />
      <a className="mt-4 inline-block font-semibold text-[#6040a0] underline" href="https://www.ets.org/toefl.html">Check ETS test dates</a>
    </div></section>
    <ToeflResourceGuides {...resources} />
    {fields("student-stories") && <CountryStudentStories content={fields("student-stories")} />}
    <SatCountryPlans exam="TOEFL" content={courses} />
    <CountryWrittenTestimonials students={achievers?.data || []} exam="TOEFL" title={content("reviews").title} />
    {!!destinations.length && <section className="bg-[#eeeff2] py-10 lg:py-14"><div className={wrap}>
      <h2 className={heading}>{countries.title}</h2><p className="mt-2 text-[#536170]">{countries.description}</p>
      <div className="mt-5 flex flex-wrap gap-3">{destinations.map((item: any) => {
        const slug = item.slug;
        return <a key={slug} href={`/toefl/${slug}`} className="rounded-lg border border-[#d3c6e9] bg-white px-4 py-2 font-semibold text-[#6040a0]">TOEFL coaching in {item.name}</a>;
      })}</div>
    </div></section>}
    <CountryFeeEnquiry content={booking} flag={flag} course="TOEFL" />
    <RecentBlogsSlider category="TOEFL" countryLayout />
    {!!faq?.items?.length && <Consultants countryLayout data={{ fields: { title: [faq.title, faq.accentTitle].filter(Boolean).join("||"), items: faq.items } }} />}
  </div>;
}
