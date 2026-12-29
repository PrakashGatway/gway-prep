export function defaultSatIntro(country: string) {
  return {
    title: `Why SAT Coaching Matters for Your ${country} Study Journey`,
    description: `The SAT can help you demonstrate college readiness and strengthen your university application. A focused preparation plan helps you build confidence in Reading and Writing and Math, identify gaps and work toward your target score.\n\nStart with a diagnostic to understand where you stand. Regular timed practice, targeted lessons and feedback help you improve before your test date.\n\nOoshas Prep brings live classes, full-length mocks and individual doubt clearing together around your study schedule.`,
    audienceTitle: "Who this course is for",
    audienceItems: [
      { text: "Students preparing for SAT-based university applications" },
      { text: "High school students balancing schoolwork and test preparation" },
      { text: "Learners who want a structured Reading and Writing and Math study plan" },
      { text: "Students aiming to improve their score through timed mocks and feedback" },
      { text: "Repeat test takers working toward a higher target score" },
    ],
  };
}

export default function SatCountryIntro({ country, content }: { country: string; content?: any }) {
  const defaults = defaultSatIntro(country || "your country");
  const title = content?.title || defaults.title;
  const description = content?.description || defaults.description;
  const audience = Array.isArray(content?.audienceItems) && content.audienceItems.length
    ? content.audienceItems : defaults.audienceItems;
  return <section className="bg-white py-10 sm:py-14 lg:py-16" aria-labelledby="sat-intro-heading">
    <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-2">
      <div>
        <h2 id="sat-intro-heading" className="text-2xl font-bold leading-tight tracking-tight text-[#101010] sm:text-3xl lg:text-4xl">{title}</h2>
        <div className="mt-5 space-y-4 text-sm leading-[1.65] text-[#494949] sm:text-base">
          {String(description).split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </div>
      <aside className="rounded-tl-[28px] rounded-br-[28px] border border-[#f5ab97] bg-[#f7f1ee] p-5 sm:p-7">
        <h3 className="text-xl font-bold text-[#ed6844] sm:text-2xl">{content?.audienceTitle || defaults.audienceTitle}</h3>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#e85e39] sm:text-base">
          {audience.map((item: any, index: number) => <li key={index} className="flex items-start gap-3">
            <span aria-hidden="true" className="shrink-0">✓</span><span>{item.text}</span>
          </li>)}
        </ul>
      </aside>
    </div>
  </section>;
}
