import DOMPurify from "isomorphic-dompurify";

export default function GreExamFormat({ content }: { content: any }) {
  const timings = [
    { title: "Analytical Writing", minutes: 30, color: "bg-[#82449b]" },
    { title: "Verbal Reasoning", minutes: 41, color: "bg-[#501045]" },
    { title: "Quantitative Reasoning", minutes: 47, color: "bg-[#d95727]" },
  ];
  const sourceUrl = typeof content.sourceUrl === "string" && /^https?:\/\//i.test(content.sourceUrl) ? content.sourceUrl : "";

  return <section className="bg-[#f5edf8] py-10 sm:py-14 lg:py-16" aria-labelledby="gre-format-heading">
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <header>
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#82449b]">Exam guide</p>
        <h2 id="gre-format-heading" className="text-2xl font-bold leading-[1.18] tracking-[-0.035em] text-[#292532] sm:text-3xl lg:text-4xl xl:text-[42px]">{content.title}</h2>
        {content.description && <p className="mt-4 max-w-[900px] text-base leading-[1.6] text-[#5e5965] sm:text-lg">{content.description}</p>}
      </header>
      <div className="mt-7 flex overflow-hidden rounded-[16px] text-white sm:mt-8" aria-label="GRE section durations">
        {timings.map(({ title, minutes, color }) => <div key={title} className={`min-w-0 px-2 py-4 sm:px-4 sm:py-5 ${color}`} style={{ flex: minutes }}>
          <p className="text-xs font-bold leading-tight sm:text-lg">{title}</p>
          <p className="mt-1 text-xs font-semibold sm:text-base">{minutes} min</p>
        </div>)}
      </div>
      <p className="mt-3 text-sm text-[#5e5965]">Bar widths show each section's share of the testing time.</p>
      {content.tableContent && <div className="mt-6 overflow-x-auto rounded-[16px] bg-white
        [&_table]:w-full [&_table]:min-w-[640px] [&_table]:rounded-none! [&_table]:border-0! [&_table]:border-collapse! [&_table]:text-left
        [&_thead]:rounded-none! [&_thead]:border-0! [&_tr]:border-0! [&_th]:border-0!
        [&_th]:bg-[#45103d]! [&_th]:px-4! [&_th]:py-4! [&_th]:text-sm! [&_th]:font-bold! [&_th]:text-white! sm:[&_th]:px-5! sm:[&_th]:text-base!
        [&_td]:border-0! [&_tbody_tr:not(:last-child)_td]:border-b! [&_tbody_tr:not(:last-child)_td]:border-[#e3d5e8]! [&_td]:px-4! [&_td]:py-4! [&_td]:text-sm! [&_td]:text-[#373440]! sm:[&_td]:px-5! sm:[&_td]:text-base!
        [&_tbody_tr_td:first-child]:font-bold! [&_tbody_tr:last-child_td]:border-b-0! [&_tbody_tr:last-child_td]:bg-[#fae5da]! [&_tbody_tr:last-child_td]:font-bold!
        [&_tfoot_td]:bg-[#fae5da]! [&_tfoot_td]:font-bold!"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content.tableContent) }} />}
      <div className="mt-5 grid gap-4 sm:grid-cols-[1.5fr_1fr]">
        <article className="rounded-[16px] border border-[#e3d5e8] bg-white p-5 sm:p-6">
          <h3 className="text-xl font-bold text-[#621052]">{content.noteTitle || "What this means for your prep"}</h3>
          <p className="mt-2 leading-[1.6] text-[#5e5965]">{content.prepNote || "Practise accuracy and pacing in every section. Review your first-section errors before moving to harder timed sets."}</p>
        </article>
        <article className="rounded-[16px] border border-[#e3d5e8] bg-white p-5 sm:p-6">
          <h3 className="text-xl font-bold text-[#621052]">Registration and fees</h3>
          <p className="mt-2 leading-[1.6] text-[#5e5965]">{content.feeText}</p>
        </article>
      </div>
      {sourceUrl && <p className="mt-4 text-sm text-[#5e5965]">Source · <a className="underline underline-offset-2 hover:text-[#621052]" href={sourceUrl} target="_blank" rel="noopener noreferrer">Official ETS test structure ↗</a></p>}
    </div>
  </section>;
}
