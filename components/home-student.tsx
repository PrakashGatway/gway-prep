"use client";

import { useKeenSlider } from "keen-slider/react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, GraduationCap, Star } from "lucide-react";
import { useState } from "react";

export function HomeStudent({ data, section }: { data: any; section?: any }) {
  const router = useRouter();
  const students = data?.data || [];
  const testimonialPages = students;
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, slider] = useKeenSlider({
    loop: testimonialPages.length > 1,
    slides: { perView: 1.2, spacing: 18 },
    breakpoints: {
      "(min-width: 640px)": { slides: { perView: 2, spacing: 18 } },
      "(min-width: 768px)": { slides: { perView: 2.3, spacing: 18 } },
    },
    slideChanged(instance) {
      setCurrentSlide(instance.track.details.rel);
    },
  });

  if (!students.length) return null;

  return (
    <section className="relative overflow-hidden bg-[#FDF4EF] py-8 px-4 sm:py-10 lg:py-12 mt-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.3fr] ">
        <div className="">
          <h2 className="text-2xl font-bold leading-tight text-[#111827] sm:text-4xl">
            {section?.fields?.title || "Which TOP B-School / University do you see yourself in?"}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-800 sm:text-lg">
            {section?.fields?.description || section?.fields?.subtitle || <>Harvard, Stanford, Wharton, Booth, Kellogg, MIT-Sloan, LBS, INSEAD,
            ISB... these are the BEST out there. You must target these schools
            exclusively. You may keep a few safe options but these are the real
            deal!!</>}
            <br />
            We have students regularly selected to each of these schools. Across
            the globe, no other institute has better results in terms of scores
            and admits.
          </p>
        </div>
        <div className="min-w-0">
          <div ref={sliderRef} className="keen-slider">
          {testimonialPages.map((student: any, pageIndex: number) => (
            <div
              key={student?._id || student?.slug || pageIndex}
              className="keen-slider__slide flex h-full"
            >
              <TestimonialCard student={student} onReadMore={() => router.push(`/case-study/${student.slug}`)} />
            </div>
          ))}
          </div>
          {testimonialPages.length > 1 && (
            <div className="mt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => slider.current?.prev()}
                aria-label="Previous student stories"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F36C45]/25 bg-[#F36C45] hover:text-[#F36C45] shadow-lg transition hover:bg-white text-white"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => slider.current?.next()}
                aria-label="Next student stories"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F36C45]/25 bg-[#F36C45] hover:text-[#F36C45] shadow-lg transition hover:bg-white text-white"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function TestimonialCard({ student, onReadMore, showReadMore = false }: { student: any; onReadMore?: () => void; showReadMore?: boolean }) {
  const ratingValue = Number(student?.rating);
  const hasRating =
    student?.rating !== undefined &&
    student?.rating !== null &&
    String(student.rating).trim() !== "" &&
    Number.isFinite(ratingValue);
  const rating = hasRating ? Math.min(5, Math.max(0, ratingValue)) : 0;
  const quote =
    (typeof student?.message === "string" &&
      student.message.trim() &&
      student.message) ||
    "";
  const studyResult = [student?.course, student?.score]
    .filter(Boolean)
    .join(" ");
  const studentMeta = [studyResult, student?.university]
    .filter(Boolean)
    .join(" · ");

  const portrait = student?.image ? (
    <div className="relative h-70 w-full shrink-0 overflow-hidden bg-[#e7e7e7]">
      <img
        src={student.image}
        alt={student?.imageAlt || student?.name || ""}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div className="absolute bottom-0 left-0 right-0 h-10 flex items-center justify-center bg-black" >

        <p className=" text-xl text-white/90 font-extrabold uppercase">{student?.name}</p>
      </div>

    </div>
  ) : null;

  return (
    <article className="flex h-[440px] w-full flex-col overflow-hidden bg-[#f36d45] sm:h-[460px]">
      {portrait}
      <div className="min-h-38 flex flex-1 flex-col overflow-hidden px-4 py-3 text-white">
        <p className="text-lg font-bold">
          {studentMeta || "IELTS Success"}
        </p>
        {quote && (
          <div
            className="mt-1 line-clamp-4 text-sm leading-5"
            dangerouslySetInnerHTML={{ __html: quote }}
          />
        )}
          {(student?.slug || showReadMore) && onReadMore && (
            <button type="button" onClick={onReadMore} className="mt-auto pt-3 text-left text-sm font-semibold underline underline-offset-4 hover:text-[#17243C]">
              Read more
            </button>
          )}
      </div>
    </article>
  );
}
