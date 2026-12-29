"use client";

import { useEffect, useRef, useState } from "react";

export default function PteTestimonialCard({ name, score, message, duplicate = false, exam = "PTE" }: {
  name: string; score?: string; message: string; duplicate?: boolean; exam?: string;
}) {
  const preview = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const animation = useRef<Animation | null>(null);
  const [truncated, setTruncated] = useState(false);

  useEffect(() => {
    const element = preview.current;
    if (!element) return;
    const measure = () => setTruncated(element.scrollHeight > element.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [message]);

  useEffect(() => () => animation.current?.cancel(), []);

  const openTestimonial = () => {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animation.current?.cancel();
    animation.current = element.animate([
      { opacity: 0, transform: "perspective(1000px) translateY(24px) rotateX(12deg) scale(.94)" },
      { opacity: 1, transform: "perspective(1000px) translateY(-3px) rotateX(-2deg) scale(1.01)", offset: 0.75 },
      { opacity: 1, transform: "perspective(1000px) translateY(0) rotateX(0) scale(1)" },
    ], { duration: 420, easing: "cubic-bezier(.2,.75,.2,1)" });
  };

  const closeTestimonial = () => {
    const element = dialog.current;
    if (!element?.open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.close();
      return;
    }
    animation.current?.cancel();
    const closing = element.animate([
      { opacity: 1, transform: "perspective(1000px) translateY(0) rotateX(0) scale(1)" },
      { opacity: 0, transform: "perspective(1000px) translateY(16px) rotateX(8deg) scale(.96)" },
    ], { duration: 220, easing: "ease-in", fill: "forwards" });
    animation.current = closing;
    closing.onfinish = () => { element.close(); closing.cancel(); };
  };

  return (
    <article className="flex w-[calc(100vw-3rem)] shrink-0 flex-col bg-[#faeee8] p-6 sm:w-80 xl:w-[21rem]">
      {score && <p className="border-b border-[#e2d6ce] pb-2 text-xl font-semibold"><span className="mr-2 text-4xl font-bold text-[#f36b43]">{score}</span> {exam} overall</p>}
      <div ref={preview} className="mt-2 line-clamp-6 text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: message }} />
      <p className="mt-2 text-base font-semibold">{name}</p>
      {truncated && <button type="button" tabIndex={duplicate ? -1 : undefined} onClick={openTestimonial} aria-haspopup="dialog"
        className="mt-2 self-start text-sm font-semibold text-[#bc4827] underline underline-offset-2 hover:text-[#91371c]">Read more</button>}
      <dialog ref={dialog} aria-label={`Testimonial from ${name}`} className="fixed inset-0 m-auto max-h-[85vh] w-[min(90vw,560px)] overflow-y-auto rounded-3xl border border-[#f3c7b8] bg-gradient-to-br from-[#fff7f1] via-white to-white p-6 text-[#17243a] shadow-[0_24px_80px_-16px_rgba(65,31,20,0.45)] [transform-origin:center_top] backdrop:bg-[#24130e]/60 backdrop:backdrop-blur-[1px] sm:p-8"
        onCancel={event => { event.preventDefault(); closeTestimonial(); }}
        onClick={event => { if (event.target === event.currentTarget) closeTestimonial(); }}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold">{name}</h3>
          <button type="button" onClick={closeTestimonial} className="rounded-full border border-[#efc4b5] px-3 py-1 text-sm font-semibold text-[#bc4827] hover:bg-[#faeee8]">Close</button>
        </div>
        {score && <p className="mt-1 text-sm font-semibold text-[#bc4827]">{score} {exam} overall</p>}
        <div className="mt-4 text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: message }} />
      </dialog>
    </article>
  );
}
