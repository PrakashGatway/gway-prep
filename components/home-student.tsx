"use client";

import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Star,
} from "lucide-react";
import { useState } from "react";

const AUTOPLAY_MS = 4000;

export function HomeStudent({ data }: { data: any }) {
  const students = data?.data || [];
  const testimonialPages = students;
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, slider] = useKeenSlider(
    {
      loop: testimonialPages.length > 1,
      slides: { perView: 1, spacing: 18 },
      slideChanged(instance) {
        setCurrentSlide(instance.track.details.rel);
      },
    },
    [
      (instance) => {
        let timeout: ReturnType<typeof setTimeout> | undefined;
        let mouseOver = false;

        const clearNextTimeout = () => clearTimeout(timeout);
        const nextTimeout = () => {
          clearNextTimeout();
          if (mouseOver || testimonialPages.length < 2) return;
          timeout = setTimeout(() => instance.next(), AUTOPLAY_MS);
        };

        instance.on("created", () => {
          instance.container.addEventListener("mouseover", () => {
            mouseOver = true;
            clearNextTimeout();
          });
          instance.container.addEventListener("mouseout", () => {
            mouseOver = false;
            nextTimeout();
          });
          nextTimeout();
        });
        instance.on("dragStarted", clearNextTimeout);
        instance.on("animationEnded", nextTimeout);
        instance.on("updated", nextTimeout);
        instance.on("destroyed", clearNextTimeout);
      },
    ],
  );

  if (!students.length) return null;

  return (
    <section className="relative overflow-hidden bg-[#FDF4EF] py-8 sm:py-10 lg:py-12 mt-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div ref={sliderRef} className="keen-slider">
          {testimonialPages.map((student: any, pageIndex: number) => (
            <div key={student?._id || student?.slug || pageIndex} className="keen-slider__slide">
              <TestimonialCard student={student} />
            </div>
          ))}
        </div>

        {testimonialPages.length > 1 && (
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => slider.current?.prev()}
              aria-label="Previous student stories"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F36C45]/25 bg-white text-[#F36C45] transition hover:bg-[#F36C45] hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-1.5" aria-label="Testimonial slides">
              {testimonialPages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => slider.current?.moveToIdx(index)}
                  aria-label={`Go to testimonial group ${index + 1}`}
                  aria-current={currentSlide === index ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    currentSlide === index
                      ? "w-6 bg-[#F36C45]"
                      : "w-2.5 bg-[#F36C45]/25 hover:bg-[#F36C45]/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => slider.current?.next()}
              aria-label="Next student stories"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F36C45]/25 bg-white text-[#F36C45] transition hover:bg-[#F36C45] hover:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function TestimonialCard({
  student,
}: {
  student: any;
}) {
  console.log(student)
  const ratingValue = Number(student?.rating);
  const hasRating =
    student?.rating !== undefined &&
    student?.rating !== null &&
    String(student.rating).trim() !== "" &&
    Number.isFinite(ratingValue);
  const rating = hasRating ? Math.min(5, Math.max(0, ratingValue)) : 0;
  const quote =
    (typeof student?.message === "string" && student.message.trim() && student.message) ||
    "";
  const studyResult = [student?.course, student?.score].filter(Boolean).join(" ");
  const studentMeta = [studyResult, student?.university].filter(Boolean).join(" · ");

  const portrait = student?.image ? (
    <div className="flex shrink-0 justify-center md:justify-start">
      <div className="h-32 w-32 overflow-hidden rounded-[18px] border-4 border-white bg-[#FDF4EF]  ring-[#F36C45]/15 sm:h-36 sm:w-36 lg:h-74 lg:w-74">
        <img
          src={student.image}
          alt={student?.imageAlt || student?.name || ""}
          className="h-full w-full rounded-[14px] object-cover object-center"
        />
      </div>
    </div>
  ) : null;

  const story = (
    <div className="flex min-w-0 flex-1 flex-col justify-center">
       <div className="mb-3 flex-block items-center gap-2 text-sm font-bold text-[#10213D] sm:text-base">
        <span className="text-[#f26e46] text-xl font-bold">How did ooshas prep help {student.name} —</span>
       {student.help &&<span className="text-base font-light" dangerouslySetInnerHTML={{
        __html : student?.help
       }}></span>}
      </div>


      {quote && (
        <div
          className="text-base font-medium leading-6 tracking-tight text-[#17243C] sm:text-lg sm:leading-7 lg:text-xl"
          dangerouslySetInnerHTML={{ __html: quote }}
        />
      )}

      <div className="mt-3 text-xs leading-5 text-[#344054] sm:text-sm">
        <p className="font-bold text-black text-base">— {student?.name}</p>
        {studentMeta && <p className="font-medium">{studentMeta}</p>}
      </div>
    </div>
  );

  return (
    <article className="rounded-[26px] border border-white/80 bg-white/95 px-5 py-5  sm:px-7 sm:py-6 lg:rounded-[30px] lg:px-10 lg:py-7 ">
      <div className="flex flex-col items-center gap-5 md:flex-row md:gap-8 lg:gap-10">
        {portrait}
        {story}
      </div>
    </article>
  );
}
