"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

type Review = { title?: string; value?: string; label?: string; description?: string; image?: string; rating?: string };

export default function GmatReviewSlider({ items }: { items: Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [canSlide, setCanSlide] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setCanSlide(el.scrollWidth > el.clientWidth + 2);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [items]);
  const move = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 24;
    const end = el.scrollWidth - el.clientWidth;
    const next = direction > 0 && el.scrollLeft >= end - 2 ? 0
      : direction < 0 && el.scrollLeft <= 2 ? end
      : Math.max(0, Math.min(end, el.scrollLeft + direction * step));
    el.scrollTo({ left: next, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  useEffect(() => {
    if (!canSlide || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => move(1), 4500);
    return () => window.clearInterval(timer);
  }, [canSlide, paused]);
  if (!items.length) return null;
  return <section className="bg-[#fafafa] py-8 sm:py-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
    onFocus={() => setPaused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}>
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <div ref={track} className="flex snap-x snap-mandatory gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((r, i) => {
          const rating = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
          const image = r.image && (r.image.startsWith("https://") || r.image.startsWith("http://") || (r.image.startsWith("/") && !r.image.startsWith("//"))) ? r.image : "";
          return <article key={i} className="min-w-0 shrink-0 snap-start basis-full rounded-3xl border border-[#d9d9d9] bg-[#f5f5f5] p-6 sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]">
            <div className="flex items-center gap-4">
              {image ? <img src={image} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover" /> :
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#f4ded3] text-lg font-bold text-[#a64225]">{String(r.title || "S").trim().slice(0, 1).toUpperCase()}</span>}
              <div><h3 className="text-lg font-semibold text-[#253b61]">{r.title}</h3>
                <p className="text-base text-[#64748b]">{r.value || r.label}</p></div>
            </div>
            <div className="my-3 flex gap-0.5 text-[#bd542e]" role="img" aria-label={rating + " out of 5 stars"}>
              {Array.from({ length: 5 }, (_, j) => <Star key={j} size={17} fill={j < rating ? "currentColor" : "none"} />)}
            </div>
            <p className="text-base leading-relaxed text-[#526575]">“{r.description}”</p>
          </article>;
        })}
      </div>
      {canSlide && <div className="mt-4 flex justify-end gap-2">
        {[-1, 1].map(d => <button key={d} type="button" onClick={() => move(d)} aria-label={d < 0 ? "Previous reviews" : "Next reviews"} className="grid h-10 w-10 place-items-center rounded-full bg-[#f36b43] text-white hover:bg-[#d95532]">{d < 0 ? <ChevronLeft size={20}/> : <ChevronRight size={20}/>}</button>)}
      </div>}
    </div>
  </section>;
}
