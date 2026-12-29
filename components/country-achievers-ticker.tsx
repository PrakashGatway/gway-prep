"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import DOMPurify from "isomorphic-dompurify";

export default function CountryAchieversTicker({
  data,
  exam,
}: {
  data?: { data?: any[] };
  exam: string;
}) {
  const [selected, setSelected] = useState<any>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected && dialogRef.current && !dialogRef.current.open)
      dialogRef.current.showModal();
  }, [selected]);
  const examKey = String(exam || "").trim().toLowerCase();
  const items = (data?.data || []).filter((item) => {
    const courseWords = String(item.course || "").toLowerCase().split(/[^a-z0-9]+/);
    return examKey && courseWords.includes(examKey) &&
      item.type === "image" && item.name;
  });
  if (!items.length) return null;
  const cards = Array.from(
    { length: Math.max(16, items.length) },
    (_, index) => items[index % items.length],
  );
  const duration = `${(cards.length * 208) / 32}s`;
  return (
    <section aria-label="Student achievers" className="bg-[#efe8e0] py-8">
      <div className="relative w-full">
      <div className="overflow-hidden">
      <div
        className="flex w-max gap-3 will-change-transform animate-[test-prep-slide-left_var(--marquee-duration)_linear_infinite]"
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex min-w-screen shrink-0 justify-around gap-4 pr-1"
            aria-hidden={copy === 1 || undefined}
          >
            {cards.map((item, index) => {
              const content = (
                <>
                  <div className="flex min-h-16 flex-col justify-center gap-1 border border-[#999999] bg-[#fafafa] px-4 py-2 text-left text-sm text-[#171717]">
                    <span className="font-semibold text-lg">{item.name}</span>

                    <span>
                    <span className="font-medium text-sm border text-white py-px px-1 bg-[#F8693F]">{item.course}</span>

                      {item.score ? <span className="font-bold ml-2">{item.score}</span> : null}
                    </span>
                  </div>
                 
                </>
              );
              return item.message ? (
                <button
                  key={index}
                  type="button"
                  className="w-48 shrink-0"
                  tabIndex={copy ? -1 : undefined}
                  onClick={() => setSelected(item)}
                >
                  {content}
                </button>
              ) : (
                <div key={index} className="w-48 shrink-0">
                  {content}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      </div>
      </div>
      {selected && (
        <dialog
          ref={dialogRef}
          onClose={() => setSelected(null)}
          className="fixed inset-0 z-50 m-auto max-h-[85vh] w-[min(90vw,560px)] overflow-auto rounded-2xl bg-white p-6 shadow-xl backdrop:bg-black/50"
        >
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl font-semibold">{selected.name}</h2>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="text-sm text-[#c64b29]"
            >
              Close
            </button>
          </div>
          <div
            className="mt-4 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(selected.message),
            }}
          />
        </dialog>
      )}
    </section>
  );
}
