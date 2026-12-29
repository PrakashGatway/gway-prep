"use client";

import { useEffect, useRef, useState } from "react";

export default function StudyPlanGauge() {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    const start = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setValue(1);
        return;
      }
      const began = performance.now();
      const tick = (now: number) => {
        const elapsed = Math.min(1, (now - began) / 1500);
        setValue(1 - Math.pow(1 - elapsed, 3));
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          observer?.disconnect();
          start();
        }
      }, { threshold: 0.25 });
      observer.observe(element);
    } else start();
    return () => { observer?.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div ref={ref} className="mx-auto w-full max-w-sm px-5 text-center">
      <div className="relative mx-auto aspect-[300/260] w-full">
        <svg viewBox="0 0 300 260" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="study-plan-gauge" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#d9efc6" />
              <stop offset="0.55" stopColor="#d9efc6" stopOpacity="0.65" />
              <stop offset="1" stopColor="#f8f8f8" />
            </linearGradient>
          </defs>
          <circle cx="150" cy="130" r="125" fill="url(#study-plan-gauge)" />
          <path d="M25 130 A125 125 0 0 1 275 130" fill="none" stroke="#38812b"
            strokeWidth="4" strokeLinecap="round" pathLength="100"
            strokeDasharray="100" strokeDashoffset={100 - 100 * value} />
          <circle cx="150" cy="132" r="85" fill="#f8f8f8" />
        </svg>
        <div className="absolute inset-x-0 top-[33%] flex flex-col items-center">
          <strong className="text-4xl font-bold leading-tight text-black sm:text-5xl">+{Math.round(200 * value)}</strong>
          <span className="mt-1 text-lg font-medium italic text-[#16a34a]">Points</span>
        </div>
        <span className="absolute bottom-[28%] left-0 font-semibold text-gray-400">400</span>
        <span className="absolute bottom-[28%] right-0 font-semibold text-gray-400">1600</span>
      </div>
    </div>
  );
}
