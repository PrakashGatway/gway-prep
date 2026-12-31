"use client";

import { useEffect, useRef, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import { useRouter } from "next/navigation";
import { TestimonialCard } from "./home-student";
import "keen-slider/keen-slider.min.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CountryDescription from "./country-description";

type Result = { id: string; name: string; slug?: string; course?: string; university?: string; score?: string; image?: string; imageAlt?: string; message?: string };

export default function GreResultWall({ title, description, items }: { title?: string; description?: string; items: Result[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Result | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const interacting = useRef(false);
  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    loop: items.length > 1,
    mode: "free",
    slides: { perView: 1.15, spacing: 16 },
    breakpoints: {
      "(min-width: 640px)": { slides: { perView: 2, spacing: 20 } },
      "(min-width: 1024px)": { slides: { perView: 4, spacing: 18 } },
    },
    drag: items.length > 1,
  });

  useEffect(() => {
    const instance = slider.current;
    if (!instance || items.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const advance = () => {
      if (selected || interacting.current || reduced.matches || document.hidden) return;
      const details = instance.track.details;
      if (!details) return;
      instance.moveToIdx(details.abs + 1, true, { duration: 4500, easing: t => t });
    };
    const stop = () => instance.animator.stop();
    const visibility = () => { if (document.hidden || reduced.matches) stop(); else advance(); };
    instance.on("animationEnded", advance);
    instance.on("dragStarted", stop);
    instance.on("dragEnded", advance);
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", visibility);
    if (selected) stop(); else advance();
    return () => {
      instance.on("animationEnded", advance, true);
      instance.on("dragStarted", stop, true);
      instance.on("dragEnded", advance, true);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", visibility);
      stop();
    };
  }, [slider, selected, items.length]);

  const move = (direction: number) => {
    const instance = slider.current;
    if (!instance) return;
    instance.animator.stop();
    instance.moveToIdx((instance.track.details?.abs || 0) + direction, true, { duration: 500 });
  };
  const slides = items.length > 1 ? [...items, ...items, ...items, ...items] : items;
  const displayDescription = description?.startsWith("Illustrative examples") ? "" : description;
  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
    if (!selected && dialog?.open) dialog.close();
  }, [selected]);
  if (!items.length) return null;
  return <section className="bg-[#f3f0f4] py-10 sm:py-14 lg:py-16" aria-labelledby="gre-results-heading">
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <div className="mb-6 flex items-end justify-between gap-4">
        <header>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-[#d95727]">Result wall</p>
          <h2 id="gre-results-heading" className="text-2xl font-bold leading-tight tracking-[-0.035em] text-[#292532] sm:text-3xl lg:text-4xl">{title || "GRE student result highlights"}</h2>
          <CountryDescription value={displayDescription} className="mt-2 text-sm text-[#5e5965]" />
        </header>
        {items.length > 1 && <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button type="button" onClick={() => move(-1)} aria-label="Previous GRE result" className="rounded-full border border-[#dfcce8] bg-white p-2 text-[#621052]"><ChevronLeft size={20}/></button>
          <button type="button" onClick={() => move(1)} aria-label="Next GRE result" className="rounded-full border border-[#dfcce8] bg-white p-2 text-[#621052]"><ChevronRight size={20}/></button>
        </div>}
      </div>
      <div ref={sliderRef} className="keen-slider"
        onMouseEnter={() => { interacting.current = true; slider.current?.animator.stop(); }}
        onMouseLeave={() => { interacting.current = false; if (!selected && items.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) slider.current?.moveToIdx((slider.current.track.details?.abs || 0) + 1, true, { duration: 4500, easing: t => t }); }}>
        {slides.map((item, index) => <div key={`${item.id}-${index}`} aria-hidden={index >= items.length ? true : undefined} className="keen-slider__slide flex h-full min-w-0">
          <TestimonialCard student={item} showReadMore={Boolean(item.message)} onReadMore={() => {
            slider.current?.animator.stop();
            if (item.slug) router.push("/case-study/" + encodeURIComponent(item.slug));
            else setSelected(item);
          }}/>
        </div>)}
      </div>
    </div>
    <dialog ref={dialogRef} onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) setSelected(null); }}
      className="fixed inset-0 m-auto max-h-[85vh] w-[min(90vw,480px)] overflow-auto rounded-3xl bg-white p-6 text-[#171717] shadow-xl backdrop:bg-black/50">
      {selected && <div>
        <button type="button" onClick={() => setSelected(null)} className="float-right rounded-full px-3 py-1 text-xl text-[#621052]" aria-label="Close testimonial">×</button>
        <h3 className="text-xl font-bold">{selected.name}</h3>
        <p className="mt-1 text-sm text-[#60596a]">GRE {selected.score}</p>
        <p className="mt-4 whitespace-pre-line leading-relaxed">{selected.message?.replace(/<[^>]*>/g, " ")}</p>
      </div>}
    </dialog>
  </section>;
}
