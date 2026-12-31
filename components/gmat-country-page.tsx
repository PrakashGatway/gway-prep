import CourseCountryHero from "./course-country-hero";
import CountryStudentStories from "./country-student-stories-data";
import { Consultants } from "./destinations-consultants";
import CountryWrittenTestimonials from "./country-written-testimonials";
import SatCountryPlans from "./sat-country-plans";
import RecentBlogsSlider from "@/app/(main)/events/recent-blogs-slider";
import DOMPurify from "isomorphic-dompurify";
import { legacyGmatRequirementsHtml, legacyGmatVisaHtml } from "@/app/lib/gmat-table";
import styles from "./gmat-country-page.module.css";
import CountryDescription from "./country-description";

const wrap = "mx-auto w-full max-w-7xl px-4 lg:px-2";
const title = "text-center text-2xl font-bold leading-tight text-[#292929] sm:text-4xl";
const safe = (url: unknown) => typeof url === "string" && /^(\/(?!\/)|https?:\/\/|#)/i.test(url) ? url : "";
function Header({ data, eyebrow, pteTypography = false, richDescription = false }: { data: any; eyebrow: string; pteTypography?: boolean; richDescription?: boolean }) {
  return <header className="mx-auto mb-7 max-w-4xl text-center">
    <p className="mb-2 text-xs font-bold uppercase text-[#f36b43]">{eyebrow}</p>
    <h2 className={pteTypography ? "text-2xl font-bold leading-tight text-[#17243a] sm:text-3xl lg:text-4xl" : title}>{data.title}</h2>
    {richDescription
      ? <CountryDescription value={data.description} className="mt-2 text-base leading-relaxed text-[#647084]" />
      : data.description && <p className={pteTypography ? "mt-2 text-base leading-relaxed text-[#141414]" : "mt-2 text-base text-[#647084]"}>{data.description}</p>}
  </header>;
}
function Table({ data, scholarship = false }: { data: any; scholarship?: boolean }) {
  const columns = String(data.columns || "").split("|").filter(Boolean);
  return <div className={`overflow-x-auto ${scholarship ? "mt-5 border border-[#e5e1df]" : ""}`}><table className={`w-full border-collapse text-left text-sm ${scholarship ? "rounded-none border-0 [&_th]:border-0 [&_td]:border-0 [&_tr]:border-0" : ""}`}>
    <thead className="bg-[#f36b43] text-white"><tr>{columns.map((c,i)=><th key={i} className="p-3 sm:p-4">{c}</th>)}</tr></thead>
    <tbody>{(data.items || []).map((r:any,i:number)=><tr key={i} className={i%2 ? (scholarship ? "bg-[#f7e5d9]" : "bg-[#e8e8e8]") : "bg-[#fafafa]"}>{["a","b","c","d","e"].slice(0,columns.length).map((k,j)=><td key={k} className={`p-3 sm:p-4 ${j===0 ? "font-bold text-[#253b61]" : "text-[#343b46]"}`}>{r[k]}</td>)}</tr>)}</tbody>
  </table></div>;
}
function RequirementsTable({ data, pteTypography = false }: { data: any; pteTypography?: boolean }) {
  return <div className={`w-full overflow-x-auto text-left [&_figure]:m-0! [&_figure]:w-full! [&_table]:w-full! [&_table]:border-collapse ${pteTypography ? "text-base [&_th]:bg-[#14243b] [&_th]:px-4 [&_th]:py-3 [&_th]:text-white [&_td]:border-b [&_td]:border-[#e4e0da] [&_td]:px-4 [&_td]:py-3 [&_td]:text-[#17243a] [&_tbody_tr]:bg-white" : "text-sm [&_th]:bg-[#f36b43] [&_th]:p-3 [&_th]:text-white [&_th]:sm:p-4 [&_td]:p-3 [&_td]:text-[#343b46] [&_td]:sm:p-4 [&_td:first-child]:font-bold [&_td:first-child]:text-[#253b61] [&_tbody_tr]:bg-[#fafafa] [&_tbody_tr:nth-child(even)]:bg-[#e8e8e8]"}`}
    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data.tableContent || legacyGmatRequirementsHtml(data)) }} />;
}
function VisaCosts({ data }: { data: any }) {
  const html = DOMPurify.sanitize(data.tableContent || legacyGmatVisaHtml(data.items));
  const isDataTable = /<th\b/i.test(html) || (html.match(/<tr\b/gi) || []).length > 1;
  return <div className={`${styles.visaContent} ${isDataTable ? styles.visaTable : styles.visaCards} mb-6 w-full`}
    dangerouslySetInnerHTML={{ __html: html }} />;
}
function ExamSkills({ data }: { data: any }) {
  return <div className="mt-8">
    {data.title && <h3 className="text-xl font-bold text-[#253b61] sm:text-2xl">{data.title}</h3>}
    {data.description && <p className="mt-2 text-base text-[#526171]">{data.description}</p>}
    <div className="mt-4 grid gap-4 md:grid-cols-3 lg:gap-5">
      {(data.items || []).map((skill: any, i: number) => {
        return <article key={i} className="rounded-2xl border border-[#ead6c9] bg-[#fffaf6] p-5 sm:p-6">
          <h4 className="text-lg font-bold text-[#253b61]">{skill.title}</h4>
          <p className="mt-2 text-base leading-relaxed text-[#526171]">{skill.description}</p>
        </article>;
      })}
    </div>
  </div>;
}
function Bars({ items, heading, subtitle, currency = false }: { items:any[]; heading:string; subtitle:string; currency?:boolean }) {
  const max = Math.max(1,...items.map(x=>Number(x.value)||0));
  return <article className="rounded-2xl bg-[#fafafa] p-5 sm:p-8">
    <h3 className="text-lg font-bold text-[#253b61]">{heading}</h3><p className="mt-1 text-xs text-[#647084]">{subtitle}</p>
    <div className="mt-8 flex h-64 items-end justify-around gap-2 border-b border-[#ddd] bg-[repeating-linear-gradient(to_top,transparent_0px,transparent_49px,#e2e5e8_50px)]">
      {items.map((x,i)=><div key={i} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end">
        <span className="mb-1 text-xs font-bold text-[#253b61]">{currency ? "£"+Number(x.value).toLocaleString("en-GB") : x.value}</span>
        <div className={`w-3/5 ${i===0 ? "bg-[#f36b43]" : "bg-[#393939]"}`} style={{height:Math.max(0,Number(x.value)||0)/max*82+"%"}} />
      </div>)}
    </div><div className="flex justify-around gap-1">{items.map((x,i)=><span key={i} className="flex-1 text-center text-xs text-[#526171]">{x.label}</span>)}</div>
  </article>;
}
function TargetChart({ data }: { data:any }) {
  const points = (data.items || []).filter((x:any)=>Number.isFinite(Number(x.score)) && Number.isFinite(Number(x.percentile)));
  const min=Math.min(...points.map((x:any)=>Number(x.score))), max=Math.max(...points.map((x:any)=>Number(x.score)));
  const coords=points.map((x:any)=>({x:45+(Number(x.score)-min)/(max-min||1)*510,y:230-Number(x.percentile)*2}));
  return <section className="bg-[#fafafa] py-10 sm:py-16"><div className={wrap}>
    <Header data={data} eyebrow="Set your target" richDescription />
    <div className="grid gap-5 lg:grid-cols-[2fr_0.9fr]">
      <div className="rounded-xl border border-[#ddd] p-3"><svg viewBox="0 0 590 265" role="img" aria-label={data.title} className="w-full">
        {[0,25,50,75,100].map(n=><g key={n}><line x1="38" x2="575" y1={230-n*2} y2={230-n*2} stroke="#e0e4e8"/><text x="2" y={234-n*2} fontSize="10" fill="#647084">{n}%</text></g>)}
        <polyline points={coords.map((p:any)=>p.x+","+p.y).join(" ")} fill="none" stroke="#233d70" strokeWidth="2"/>
        {coords.map((p:any,i:number)=><g key={i}><circle cx={p.x} cy={p.y} r="4" fill="#f36b43"/><text x={p.x} y={p.y-9} textAnchor="middle" fontSize="11" fill="#253b61">{points[i].percentile}%</text><text x={p.x} y="252" textAnchor="middle" fontSize="10" fill="#526171">{points[i].score}</text></g>)}
      </svg></div>
      <div className="grid gap-3">{(data.bands||[]).map((b:any,i:number)=><article key={i} className={`rounded-xl p-5 ${i===0?"bg-[#f8e6da]":"bg-[#ebedef]"}`}><div className="flex items-center justify-between gap-2"><strong className={`text-2xl ${i===0?"text-[#f36b43]":"text-[#333]"}`}>{b.title}</strong><span className="text-xs font-bold uppercase text-[#526171]">{b.label}</span></div><p className="mt-2 text-sm text-[#526171]">{b.description}</p></article>)}</div>
    </div></div></section>;
}
export default function GmatCountryPage({ page, achievers }: { page:any; achievers?: { data: any[] } }) {
  const f=(name:string)=>page.sections?.["gmat-"+name]?.fields;
  const info=page.sections?.["country-info"]?.fields || {};
  const metrics=f("metrics"), req=f("requirements"), mba=f("mba"), target=f("target"), format=f("format"), skills=f("skills"), visa=f("visa"), scholarships=f("scholarships"), timeline=f("timeline"), plans=f("plans"), settings=f("settings");
  const stories=page.sections?.["student-stories"]?.fields;
  const faq=page.sections?.["country-faq"]?.fields;
  return <main>
    <CourseCountryHero course="GMAT" country={info.country || ""} flag={String(info.flag||"").split(" ")[0]} content={page.sections?.hero?.fields} variant="gmat" mockUrl={safe(settings?.mockUrl)} />
    {metrics && <section className="bg-gradient-to-r from-[#353535] to-[#101010] text-white"><div className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>{(metrics.items||[]).map((m:any,i:number)=><div key={i} className="my-4 flex flex-col items-center justify-center border-white/40 px-3 py-2 text-center odd:border-r lg:border-r last:border-0"><strong className="text-2xl font-bold sm:text-3xl">{m.title}</strong><span className="mt-1 text-sm">{m.description}</span></div>)}</div></section>}
    {req && <section className="bg-[#fafafa] py-10 sm:py-16"><div className={wrap}><Header data={req} eyebrow="Country requirements"/><RequirementsTable data={req}/></div></section>}
    {mba && <section className="bg-[#f7e5d9] py-10 sm:py-14"><div className={wrap}><Header data={mba} eyebrow="Data at a glance"/><div className="grid gap-6 lg:grid-cols-2"><Bars items={mba.scores||[]} heading="Class GMAT score (current edition)" subtitle="Average or median; Oxford and LBS are approximate. Scale starts at 0."/><Bars items={mba.tuition||[]} heading="Full-time MBA tuition (GBP)" subtitle="Latest published fee per programme" currency/></div></div></section>}
    {target && <TargetChart data={target}/>}
    {(format || skills) && <section className="bg-[#f7e5d9] py-10 sm:py-14"><div className={wrap}>
      {format && <><Header data={format} eyebrow="Focused GMAT content" pteTypography/><RequirementsTable data={format} pteTypography/></>}
      {skills && <ExamSkills data={skills} />}
    </div></section>}
    {(visa || scholarships) && <section className="bg-[#fafafa] py-10 sm:py-16"><div className={wrap}>
      {visa && <><Header data={visa} eyebrow="Plan beyond the score"/><VisaCosts data={visa}/></>}
      {scholarships && <Table data={scholarships} scholarship/>}
    </div></section>}
    {timeline && <section className="bg-[#ebedef] py-10 sm:py-14"><div className={wrap}><h2 className={title}>{timeline.title}</h2><div className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 before:absolute before:left-[10%] before:right-[10%] before:top-6 before:hidden before:h-0.5 before:bg-[#f36b43] lg:before:block">{(timeline.items||[]).map((s:any,i:number)=><article key={i} className="relative px-3 text-center"><span className={`mx-auto grid h-12 w-12 place-items-center rounded-full font-bold text-white ${i===0?"bg-[#f36b43]":"bg-[#333]"}`}>{i+1}</span><h3 className="mt-4 font-bold text-[#253b61]">{s.title}</h3><p className="mt-1 text-sm">{s.description}</p></article>)}</div></div></section>}
    {stories && <CountryStudentStories richText content={{...stories,buttonUrl:safe(settings?.storyButtonUrl),buttonText:"Start Your GMAT Journey"}} />}
    <CountryWrittenTestimonials students={achievers?.data || []} exam="GMAT" />
    {plans && <SatCountryPlans exam="GMAT" content={{ title: plans.title, description: plans.description }} />}
    <RecentBlogsSlider category="GMAT" countryLayout />
    {faq?.items?.length>0 && <Consultants countryLayout data={{fields:{title:[faq.title,faq.accentTitle].filter(Boolean).join("||"),items:faq.items}}}/>}
  </main>;
}
