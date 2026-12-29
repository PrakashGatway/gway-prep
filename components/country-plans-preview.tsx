import { CalendarDays, Calculator, BookOpen, Radio, PencilLine } from "lucide-react";

const samplePlans = [
  { topic: "Math Mastery", icon: Calculator, background: "bg-[#eaf3fb]", color: "text-[#1752a0]" },
  { topic: "Reading & Writing", icon: BookOpen, background: "bg-[#f7efed]", color: "text-[#174b8e]" },
  { topic: "Grammar & Vocabulary", icon: PencilLine, background: "bg-[#fce6db]", color: "text-[#174b8e]" },
];

export default function CountryPlansPreview({ content, exam }: { content: any; exam: string }) {
  const course = exam || "SAT";
  const coursePath = `/${course.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section className="bg-[#f8f8f8] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
          <h2 className="text-2xl font-bold leading-tight text-black sm:text-4xl">
            {content.title} <span className="text-[#f26a40]">{content.accentTitle}</span>
          </h2>
          {content.description && <p className="mt-3 text-base leading-relaxed text-[#171717] sm:text-lg">{content.description}</p>}
        </header>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {samplePlans.map(({ topic, icon: Icon, background, color }) => (
            <article key={topic} className="flex flex-col overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white p-2 shadow-sm">
              <div className={`flex aspect-[2/1] items-center justify-between gap-3 overflow-hidden rounded-xl px-5 ${background} ${color}`}>
                <div className="min-w-0">
                  <div className="text-2xl font-extrabold leading-none text-[#10274e] sm:text-3xl">{course}</div>
                  <div className="mt-1 text-lg font-bold leading-tight sm:text-2xl">{topic}</div>
                </div>
                <Icon className="h-14 w-14 shrink-0 -rotate-12 opacity-80 sm:h-20 sm:w-20" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-2 pt-3">
                <h3 className="text-lg font-bold text-[#101010]">{course} {topic}</h3>
                <div className="mt-2 space-y-1 text-xs text-gray-600">
                  <p className="flex items-center gap-2"><Radio size={14} className="text-[#f26a40]" /> Live Classes</p>
                  <p className="flex items-center gap-2"><CalendarDays size={14} className="text-[#f26a40]" /> Starts on 20th May</p>
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                  <div>
                    <p className="text-xl font-bold text-[#17243c]">₹ 4,999 <span className="text-sm font-normal text-gray-500 line-through">₹6,500</span></p>
                    <p className="mt-1 text-sm font-medium text-green-600">Limited offer</p>
                  </div>
                  <a href={coursePath} className="rounded-lg border border-[#f26a40] px-4 py-2 text-sm font-semibold text-[#d9522e] transition-colors hover:bg-[#f26a40] hover:text-white">Explore</a>
                </div>
                <div className="mt-3 rounded-full bg-[#ffe8d4] px-2 py-1 text-[10px] text-[#34241c]"><span className="mr-2 rounded-full bg-[#f26a40] px-2 py-0.5 text-white">Ooshas Prep</span>Limited Time Offer</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
