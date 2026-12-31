import GreEssentialsActions from "./gre-essentials-actions";
import SatCountryPlans from "./sat-country-plans";
import RecentBlogsSlider from "@/app/(main)/events/recent-blogs-slider";
import GreResultWallData from "./gre-result-wall-data";
import CourseCountryHero from "./course-country-hero";
import CountryFeeEnquiry from "./country-fee-enquiry";
import CountryStudentStories from "./country-student-stories-data";
import { Consultants } from "./destinations-consultants";
import GreExamFormat from "./gre-exam-format";
import GreGraduatePaths from "./gre-graduate-paths";
import CountryDescription from "./country-description";
import { countryDescriptionHtml } from "@/app/lib/country-rich-text";

const wrap="mx-auto w-full max-w-7xl px-4 lg:px-2";
const safe=(v:unknown)=>typeof v==="string" && /^(\/(?!\/)|https?:\/\/|#)/i.test(v)?v:"";
function Heading({data,eyebrow}:{data:any;eyebrow:string}) {
 return <header className="mb-7"><p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-[#82449b]">{eyebrow}</p><h2 className="text-2xl font-bold leading-tight text-[#242033] sm:text-3xl lg:text-4xl">{data.title}</h2>{data.description && <p className="mt-3 text-base leading-relaxed text-[#60596a]">{data.description}</p>}</header>;
}
export default function GreCountryPage({page}:{page:any}) {
 const f=(name:string)=>page.sections?.["gre-"+name]?.fields;
 const info=page.sections?.["country-info"]?.fields||{};
 const essentials=f("essentials"), paths=f("paths"), benefits=f("benefits"), format=f("format"), results=f("results"), plans=f("plans"), settings=f("settings");
 const stories=page.sections?.["student-stories"]?.fields, fee=page.sections?.["fee-enquiry"]?.fields, faq=page.sections?.["country-faq"]?.fields;
 return <main>
 <CourseCountryHero course="GRE" country={info.country||""} flag={String(info.flag||"").split(" ")[0]} descriptionHtml={countryDescriptionHtml(page.sections?.hero?.fields?.description)} content={{
   title: page.sections?.hero?.fields?.title,
   description: page.sections?.hero?.fields?.description,
   buttonText: page.sections?.hero?.fields?.buttonText,
   buttonAction: page.sections?.hero?.fields?.buttonAction,
   buttonUrl: page.sections?.hero?.fields?.buttonUrl,
   mockButtonText: page.sections?.hero?.fields?.mockButtonText,
   mockButtonAction: page.sections?.hero?.fields?.mockButtonAction,
   mockButtonUrl: page.sections?.hero?.fields?.mockButtonUrl,
 }} variant="gre" mockUrl="https://dashboard.ooshasprep.com/practice-tests"/>
 <div className="bg-[linear-gradient(110deg,#363039,#18131b)] text-white">
   <div className={wrap}>
     <div className="grid grid-cols-2 py-3 sm:grid-cols-5">
       {(page.sections?.highlights?.fields?.items||[]).map((x:any,i:number)=><div key={i} className="flex flex-col items-center justify-center px-3 py-3 text-center sm:[&:not(:last-child)]:border-r sm:[&:not(:last-child)]:border-white/45">
         <strong className="block text-sm font-semibold text-white">{x.title}</strong>
         <CountryDescription value={x.description} className="mt-1 text-sm text-white" />
       </div>)}
     </div>
   </div>
 </div>
 {essentials && <section className="bg-[#fcfbfd] py-10 sm:py-14 lg:py-16" aria-labelledby="gre-essentials-heading">
   <div className={wrap}>
     <header className="mb-7 sm:mb-9">
       <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#82449b]">GRE essentials</p>
       <h2 id="gre-essentials-heading" className="text-2xl font-bold leading-[1.18] tracking-[-0.035em] text-[#292532] sm:text-3xl lg:text-4xl xl:text-[42px]">
         {String(essentials.title || "").includes("GRE coaching")
           ? <>{String(essentials.title).split("GRE coaching")[0]}<span className="text-[#621052]">GRE coaching</span>{String(essentials.title).split("GRE coaching").slice(1).join("GRE coaching")}</>
           : essentials.title}
       </h2>
       <CountryDescription value={essentials.description} className="mt-3 max-w-[900px] text-base leading-[1.6] text-[#5e5965] sm:text-lg" />
     </header>
     <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
       {(essentials.items||[]).map((x:any,i:number)=><article key={i} className="rounded-[20px] border border-[#dfcce8] border-l-[5px] border-l-[#82449b] bg-[#f2edf6] p-5 sm:p-6 lg:p-7">
         <h3 className="text-3xl font-bold leading-tight text-[#621052] xl:text-4xl">{x.title}</h3>
         <CountryDescription value={x.description} className="mt-3 text-base leading-[1.55] text-[#292532]" />
       </article>)}
     </div>
     <GreEssentialsActions content={essentials}/>
   </div>
 </section>}
 {paths && <GreGraduatePaths content={paths}/>}
 {benefits && <section className="bg-[#ef6744] py-10 text-white sm:py-14 lg:py-16" aria-labelledby="gre-coaching-heading">
   <div className={wrap}>
     <h2 id="gre-coaching-heading" className="mb-5 text-2xl font-bold leading-[1.18] tracking-[-0.035em] sm:text-3xl lg:text-4xl xl:text-[42px]">{benefits.title}</h2>
     <div className="grid overflow-hidden rounded-[24px] bg-white p-4 text-[#292532] sm:grid-cols-2 sm:p-5 lg:grid-cols-4 lg:px-1 lg:py-6">
       {(benefits.items||[]).map((x:any,i:number)=><article key={i} className="px-3 py-4 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-[#faede6] sm:px-5 sm:[&:not(:last-child)]:border-b-0 sm:even:border-l sm:even:border-[#e8d5cd] lg:px-7 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-[#e8d5cd] lg:py-1">
         <h3 className="text-lg font-bold leading-tight text-[#621052] sm:text-xl">{x.title}</h3>
         <CountryDescription value={x.description} className="mt-3 text-base leading-[1.6] text-[#5e5965]" />
       </article>)}
     </div>
   </div>
 </section>}
 {format && <GreExamFormat content={format}/>}
 {stories && <CountryStudentStories richText content={{...stories,buttonUrl:safe(settings?.storyButtonUrl)||"#course-inquiry",buttonText:"Start Your GRE Journey"}}/>}
 {results && <GreResultWallData content={results}/>}
 {fee && <div id="fee-enquiry" className="scroll-mt-24"><CountryFeeEnquiry content={fee} flag={String(info.flag||"").split(" ")[0]} course="GRE" theme="gre" richText/></div>}
 {plans && <SatCountryPlans content={{title:plans.title,description:plans.description}} exam="GRE"/>}
 <RecentBlogsSlider category="GRE" heading="GRE blogs and preparation guides" countryLayout />
 {faq?.items?.length>0 && <Consultants countryLayout richAnswers data={{fields:{title:[faq.title,faq.accentTitle].filter(Boolean).join("||"),items:faq.items}}}/>}
 </main>;
}
