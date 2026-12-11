"use client";

import Image from "next/image";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const AUTOPLAY_MS = 4000;
const resultSlides = [
  { image: "/student-results/shubham-duolingo.webp", alt: "Shubham’s Duolingo English Test result, overall score 120" },
  { image: "/student-results/ananya-pareek-pte.webp", alt: "Ananya Pareek’s PTE Academic result, overall score 90" },
  { image: "/student-results/amrit-aryan-pte.webp", alt: "Amrit Aryan’s PTE Academic result, overall score 84" },
];

export default function StudentResultsSlider() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [trackRef, slider] = useKeenSlider<HTMLDivElement>({
    vertical: true,
    loop: true,
    slides: { perView: 1, spacing: 0 },
    dragStarted: () => setDragging(true),
    dragEnded: () => setDragging(false),
    slideChanged: (instance) => setActive(instance.track.details.rel),
  }, [
    (instance) => {
      let timeout: number | undefined;
      const schedule = () => {
        if (timeout) window.clearTimeout(timeout);
        timeout = window.setTimeout(() => {
          if (!document.hidden) instance.next();
        }, AUTOPLAY_MS);
      };
      instance.on("created", schedule);
      instance.on("animationEnded", schedule);
      instance.on("updated", schedule);
      instance.on("destroyed", () => timeout && window.clearTimeout(timeout));
    },
  ]);

  return (
    <div
      role="region"
      aria-label="Student score results"
      className="mx-auto w-full min-w-0 max-w-md lg:max-w-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div ref={trackRef} className="keen-slider aspect-square bg-white">
        {resultSlides.map(({ image, alt }, index) => (
          <div key={image} className="keen-slider__slide relative" aria-hidden={active !== index}>
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(min-width: 1280px) 420px, (min-width: 1024px) 33vw, (min-width: 640px) 448px, calc(100vw - 32px)"
              className="object-contain"
            />
          </div>
        ))}
      </div>
      {/* <div className="mt-3 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous student result"
          onClick={() => slider.current?.prev()}
          className="grid p-2 !rounded-full border border-[#F36C45]/25 bg-white text-[#A94024] transition-colors hover:bg-[#F36C45] hover:text-white"
        >
          <ChevronUp size={18} aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-label="Next student result"
          onClick={() => slider.current?.next()}
          className="grid p-2 !rounded-full border border-[#F36C45]/25 bg-white text-[#A94024] transition-colors hover:bg-[#F36C45] hover:text-white"
        >
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      </div> */}
    </div>
  );
}
