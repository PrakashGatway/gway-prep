import DOMPurify from "isomorphic-dompurify";
import PteTestimonialCard from "./pte-testimonial-card";

export default function CountryWrittenTestimonials({ students, exam, title }: {
  students: any[]; exam?: string; title?: string;
}) {
  const cards = students.filter(item =>
    (!exam || String(item.course || "").trim().toUpperCase().split(/\s+/)[0] === exam.toUpperCase()) &&
    typeof item.message === "string" && item.message.trim() && item.name
  );
  if (!cards.length) return null;
  const loop = Array.from({ length: Math.ceil(6 / cards.length) * cards.length }, (_, i) => cards[i % cards.length]);
  return <section className="overflow-hidden bg-[#fafafa] py-10 lg:py-12">
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <h2 className="text-2xl font-bold leading-tight text-[#17243a] sm:text-3xl lg:text-4xl">{title || (exam ? `What our ${exam} students say` : "What our students say")}</h2>
      <div className="group mt-5 overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:overflow-x-auto">
        <div className="flex w-max gap-3 will-change-transform animate-[test-prep-slide-left_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none" style={{ "--marquee-duration": `${loop.length * 7}s` } as React.CSSProperties}>
          {[0, 1].map(copy => <div key={copy} className="flex shrink-0 gap-3" aria-hidden={copy === 1 || undefined}>
            {loop.map((item, i) => <div key={i} className="flex shrink-0" aria-hidden={i >= cards.length || undefined}>
              <PteTestimonialCard exam={exam || String(item.course || "").trim().toUpperCase().split(/\s+/)[0]} name={item.name} score={item.score}
                duplicate={copy === 1 || i >= cards.length}
                message={DOMPurify.sanitize(item.message, { ALLOWED_TAGS: ["p", "br", "strong", "em", "b", "i"], ALLOWED_ATTR: [] })} />
            </div>)}
          </div>)}
        </div>
      </div>
    </div>
  </section>;
}
