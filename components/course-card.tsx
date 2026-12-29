"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, Globe, Languages } from "lucide-react";
import { ImageBaseUrl } from "@/services/axiosInstance";
import type { CatalogCourse } from "./course-catalog";

const imageUrl = (url?: string) => !url ? "" : /^https?:\/\//i.test(url) ? url : `${ImageBaseUrl}/${url.replace(/^\//, "")}`;
const validityInMonths = (days: number) => Math.round((days * 12 / 365) * 10) / 10;
const label = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

function CourseThumbnail({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  const fallback = !src || failed;
  return (
    <img
      src={fallback ? "/image/logo.png" : src}
      alt={fallback ? "Ooshas Prep" : ""}
      onError={() => { if (!fallback) setFailed(true); }}
      className={fallback ? "h-full w-full bg-white object-contain p-6" : "h-full w-full object-cover"}
    />
  );
}

export default function CourseCard({ course, onBook, duplicate = false, compact = false }: { course: CatalogCourse; onBook: (title: string) => void; duplicate?: boolean; compact?: boolean }) {

              const href = `/courses/${encodeURIComponent(course.slug)}`;
              const image = imageUrl(course.thumbnail?.url);
              const [firstWord, ...rest] = course.title.split(" ");
              return <article key={course._id} className="flex min-w-0 flex-col overflow-hidden rounded-[2rem] bg-white shadow-lg">
                <div className={`rounded-[2rem] bg-gradient-to-b from-[#cfcfcf] via-[#ececec] to-white ${compact ? "p-2" : "p-2.5"}`}>
                  <Link tabIndex={duplicate ? -1 : undefined} href={href} className={`relative block overflow-hidden rounded-3xl bg-[#fff0e8] ${compact ? "aspect-[2/1]" : "aspect-[16/9]"}`} aria-label={`View ${course.title}`}>
                    <CourseThumbnail key={image} src={image} />
                  </Link>
                </div>
                <div className={`flex flex-1 flex-col ${compact ? "px-4 pb-4" : "px-6 pb-5"}`}>
                  <Link tabIndex={duplicate ? -1 : undefined} href={href} className="mt-3 text-xl font-bold leading-snug text-gray-900 hover:text-[#d65331]">
                    <span className="text-[#ff6736]">{firstWord}</span>{rest.length > 0 && ` ${rest.join(" ")}`}
                  </Link>
                  {course.shortDescription && <p className="mt-2 line-clamp-2 text-sm font-medium leading-relaxed text-gray-500">{course.shortDescription}</p>}
                  <div className={`grid grid-cols-2 gap-3 text-sm text-gray-600 ${compact ? "mt-3" : "mt-4"}`}>
                    {Boolean(course.validityDays && course.validityDays > 0) && <span className="flex items-center gap-1.5"><Clock3 size={19} className="shrink-0 text-[#ff6736]" />{validityInMonths(course.validityDays!)} {validityInMonths(course.validityDays!) === 1 ? "month" : "months"} validity</span>}
                    {course.language && <span className="flex items-center gap-1.5"><Languages size={19} className="shrink-0 text-[#ff6736]" />{label(course.language)}</span>}
                    {course.level && <span className="flex items-center gap-1.5"><Clock3 size={19} className="shrink-0 text-[#ff6736]" />{label(course.level)}</span>}
                    {course.mode && <span className="flex items-center gap-1.5"><Globe size={19} className="shrink-0 text-[#ff6736]" />{label(course.mode)}</span>}
                  </div>
                  <div className={`mt-auto ${compact ? "pt-3" : "pt-5"}`}>
                   <div className="flex items-center gap-2 rounded-lg bg-gray-100 p-1">
                    <Link tabIndex={duplicate ? -1 : undefined} href={href} className="flex flex-1 items-center justify-center rounded-lg px-3 py-2 text-sm font-semibold text-[#1c3058] hover:bg-white">Explore</Link>
                    <button tabIndex={duplicate ? -1 : undefined} onClick={() => onBook(course.title)} className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#f36d45] px-3 py-2 text-sm font-semibold text-white hover:bg-[#df5933]">
                      Book Now <ArrowRight size={15} />
                    </button>
                   </div>
                  </div>
                </div>
              </article>;

}

