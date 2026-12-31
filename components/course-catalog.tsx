"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowDownUp, Search, SlidersHorizontal, ChevronLeft, ChevronRight, X } from "lucide-react";
import CourseCard from "./course-card";
import PopupModal from "./popupModel";
import CountryFeeEnquiry from "./country-fee-enquiry";
import RecentBlogsSlider from "@/app/(main)/events/recent-blogs-slider";

export type CatalogCategory = { _id: string; name: string; slug?: string; parent?: string | null };
export type CatalogCourse = {
  _id: string; title: string; slug: string; shortDescription?: string;
  thumbnail?: { url?: string }; level?: string; mode?: string; language?: string;
  status?: string; featured?: boolean; categoryInfo?: CatalogCategory;
  instructors?: string[];
  validityDays?: number;
  totalTests?: number; defaultTestType?: string; isFree?: boolean;
  schedule?: { startDate?: string };
};
export type SeriesFilterOptions = { testTypes: string[]; validityDays: number[]; hasFreeField: boolean };

const options = {
  level: ["beginner", "intermediate", "advanced"],
  mode: ["online", "offline", "hybrid", "recorded", "free", "sessions"],
  language: ["English", "hindi", "bilingual"],
};
const label = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
const categoryValue = (category: CatalogCategory) => category.slug || category._id;
export default function CourseCatalog({ categories, courses, filters, total, page, limit, error, kind = "courses", seriesOptions, testimonials }: {
  categories: CatalogCategory[]; courses: CatalogCourse[]; filters: Record<string, string>;
  total: number; page: number; limit: number; error: boolean; kind?: "courses" | "test-series"; seriesOptions?: SeriesFilterOptions; testimonials?: React.ReactNode;
}) {
  const isSeries = kind === "test-series";
  const noun = isSeries ? "test series" : "courses";
  const selectedCategory = filters.category ? categories.find(category =>
    category._id === filters.category || category.slug === filters.category,
  ) : undefined;
  const router = useRouter();
  const resultsRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState<Record<string, string>>(filters);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [panel, setPanel] = useState<"filters" | "sort" | null>(null);
  const filterButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!panel) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanel(null);
        filterButton.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [panel]);
  const rootCategories = categories.filter(c => !c.parent);
  const update = (key: string, value: string) => setValues(prev => ({
    ...prev, [key]: value, ...(key === "category" ? { subcategory: "" } : {}),
  }));
  const navigate = (next: Record<string, string>) => {
    const query = new URLSearchParams();
    const allowed = new Set(["category", "search", "language", "level", "mode", "featured", "sort", "page", "free", "testType", "validity"]);
    Object.entries(next).forEach(([key, value]) => { if (value && allowed.has(key)) query.set(key, value); });
    router.push(query.size ? `/${kind}?${query}` : `/${kind}`, { scroll: false });
  };
  const apply = (event: React.FormEvent) => {
    event.preventDefault();
    navigate({ ...values, page: "" });
    setPanel(null);
  };
  const select = (key: string, title: string, entries: { value: string; text: string }[]) => (
    <label className="flex min-w-0 flex-col gap-1.5 text-sm font-medium text-slate-700">
      {title}
      <select value={values[key] || ""} onChange={e => update(key, e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#f36d45]">
        <option value="">All {title.toLowerCase() === "level" ? "levels" : title.toLowerCase() === "mode" ? "modes" : "languages"}</option>
        {entries.map(o => <option key={o.value} value={o.value}>{o.text}</option>)}
      </select>
    </label>
  );
  const pages = Math.ceil(total / limit);
  return (
    <main className="min-h-screen bg-white text-[#1c3058]">
      <section className="relative w-full overflow-hidden bg-cover bg-no-repeat" style={{ backgroundImage: "url('/image/hero-course1.webp')" }}>
        <div className="mx-auto flex min-h-[430px] max-w-7xl flex-col items-center justify-between gap-6 px-4 md:min-h-[500px] md:flex-row">
          <div className="w-full py-8 md:w-[55%] md:py-0">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              <span className="block text-[#f36d45]">{isSeries ? "Your test series" : "Your course"}</span>
              <span className="mt-2 block text-[#1c3058]">starts here.</span>
            </h1>
            <p className="mt-6 max-w-[580px] text-base leading-relaxed text-[#333333] sm:text-lg lg:text-[20px]">
              {isSeries ? "Explore realistic mock tests and focused practice to prepare for your exam with confidence, one test at a time." : "Focused courses, expert guidance, and realistic practice to help you prepare with confidence, one lesson at a time."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => resultsRef.current?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-lg bg-[#f36d45] px-7 py-3 font-semibold text-white shadow-md hover:bg-[#e85e37]">
                {isSeries ? "Explore test series" : "Explore courses"}
              </button>
              <Link href={isSeries ? "/courses" : "/test-series"}
                className="rounded-lg border-2 border-[#1c3058] bg-white/70 px-7 py-3 font-semibold text-[#1c3058] transition-colors hover:bg-[#1c3058] hover:text-white">
                {isSeries ? "Explore courses" : "Explore test series"}
              </Link>
            </div>
          </div>
          <img src="/image/hero-course.webp" alt="" className="w-[250px] self-center object-contain md:w-[42%] lg:max-w-[460px]" />
        </div>
      </section>
      <section ref={resultsRef} className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8">
        <header className="mb-5">
          <h2 className="text-[26px] font-bold leading-tight text-[#2d2d2d] md:text-4xl">{isSeries ? "Find test series" : "Find your course"}</h2>
          <p className="mt-2 text-base text-[#333333] md:text-[17px]">Choose your exam and find the right way to prepare.</p>
        </header>
        <div className="mb-5 flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 overflow-x-auto pb-1 lg:flex-1" aria-label="Course categories">
          <div className="flex w-max items-center gap-1 rounded-xl bg-[#fff1e9] p-1">
            {isSeries && <button type="button" aria-pressed={!filters.category}
              onClick={() => navigate({ ...filters, category: "", page: "" })}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${!filters.category ? "bg-[#f36d45] text-white" : "text-[#1c3058] hover:bg-[#ffe4d7]"}`}>
              All test series
            </button>}
            {rootCategories.map(category => {
              const value = categoryValue(category);
              const active = filters.category === value || filters.category === category._id;
              return <button key={category._id} type="button" aria-pressed={active}
                onClick={() => navigate({ ...filters, category: value, page: "" })}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${active ? "bg-[#f36d45] text-white" : "text-[#1c3058] hover:bg-[#ffe4d7]"}`}>
                {category.name}
              </button>;
            })}
          </div>
        </div>
        <form onSubmit={apply} className="relative flex w-full max-w-2xl items-center gap-2 lg:w-[480px] lg:shrink-0 xl:w-[560px]">
          <div className="flex h-12 min-w-0 flex-1 items-center rounded-full border-[3px] border-[#f36d45] bg-[#f36d45] focus-within:ring-2 focus-within:ring-[#f36d45]/30">
            <input value={values.search || ""} onChange={e => update("search", e.target.value)}
              aria-label={`Search ${noun}`} placeholder={`Search ${noun}`}
              className="h-full min-w-0 flex-1 rounded-full bg-white px-4 text-sm text-[#1c3058] outline-none sm:text-base" />
            <button type="submit" aria-label={`Search ${noun}`} className="grid h-full w-12 shrink-0 place-items-center rounded-full text-white hover:bg-[#df5933]">
              <Search size={23} strokeWidth={2.8} />
            </button>
          </div>
          <button type="button" onClick={() => setPanel(panel === "sort" ? null : "sort")} aria-label={`Sort ${noun}`}
            aria-expanded={panel === "sort"} className="flex h-12 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold">
            <ArrowDownUp size={17} /> <span className="hidden sm:inline">Sort</span>
          </button>
          <button type="button" ref={filterButton} aria-label={`Filter ${noun}`} onClick={() => setPanel(panel === "filters" ? null : "filters")}
            aria-expanded={panel === "filters"} className="flex h-12 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold">
            <SlidersHorizontal size={17} /> <span className="hidden sm:inline">Filters</span>
          </button>
          {panel && <>
            <button type="button" aria-label="Close options" onClick={() => setPanel(null)} className="fixed inset-0 z-40 cursor-default" />
            <div className="absolute right-0 top-full z-50 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-bold">{panel === "filters" ? `Filter ${noun}` : `Sort ${noun}`}</h3>
                <button type="button" aria-label="Close" onClick={() => setPanel(null)} className="rounded-lg p-1 hover:bg-slate-100"><X size={17} /></button>
              </div>
              {panel === "filters" ? <div className="space-y-3">
                {!isSeries && (["language", "level", "mode"] as const).map(key => <div key={key}>
                  {select(key, label(key), options[key].map(v => ({ value: v, text: label(v) })))}
                </div>)}
                {!isSeries && <label className="flex items-center gap-2 text-sm font-medium">
                  <input type="checkbox" checked={values.featured === "true"} onChange={e => update("featured", e.target.checked ? "true" : "")} className="accent-[#f36d45]" />
                  Featured only
                </label>}
                {isSeries && Boolean(seriesOptions?.testTypes.length) && <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                  Test type
                  <select value={values.testType || ""} onChange={e => update("testType", e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm">
                    <option value="">All test types</option>
                    {seriesOptions?.testTypes.map(type => <option key={type} value={type}>{label(type)}</option>)}
                  </select>
                </label>}
                {isSeries && Boolean(seriesOptions?.validityDays.length) && <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                  Validity
                  <select value={values.validity || ""} onChange={e => update("validity", e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm">
                    <option value="">All validity periods</option>
                    {seriesOptions?.validityDays.map(days => <option key={days} value={String(days)}>{days} days</option>)}
                  </select>
                </label>}
                {isSeries && seriesOptions?.hasFreeField && <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
                  Access
                  <select value={values.free || ""} onChange={e => update("free", e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm">
                    <option value="">All access types</option>
                    <option value="true">Free</option>
                    <option value="false">Paid</option>
                  </select>
                </label>}
                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={() => {
                    const next = { category: filters.category || "", search: values.search || "", sort: filters.sort || "" };
                    setValues(next); navigate(next); setPanel(null);
                  }} className="flex-1 rounded-lg border px-2 py-2 text-sm">Reset</button>
                  <button type="submit" className="flex-1 rounded-lg bg-[#f36d45] px-2 py-2 text-sm font-semibold text-white">Apply</button>
                </div>
              </div> : <div className="space-y-1">
                {[
                  { value: "-createdAt", text: "Newest first" }, { value: "createdAt", text: "Oldest first" },
                  { value: "title", text: "Title A–Z" }, { value: "-title", text: "Title Z–A" },
                ].map(option => <button key={option.value} type="button"
                  onClick={() => { navigate({ ...filters, sort: option.value, page: "" }); setPanel(null); }}
                  className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${(filters.sort || "-createdAt") === option.value ? "bg-[#fff1e9] text-[#d65331]" : "hover:bg-slate-100"}`}>
                  {option.text}
                </button>)}
              </div>}
            </div>
          </>}
        </form>
        </div>
        <div className="mb-4 text-sm text-slate-600" aria-live="polite">{total} {isSeries ? "test series" : total === 1 ? "course" : "courses"} found</div>
        {error ? <p className="rounded-xl bg-white p-6">{isSeries ? "Test series" : "Courses"} could not be loaded. Please try again later.</p>
          : courses.length === 0 ? <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <h2 className="text-xl font-semibold">{isSeries ? "No matching test series" : "No matching courses"}</h2>
            <p className="mt-2 text-slate-600">Try changing your filters or browse all {noun}.</p>
            <button onClick={() => navigate(isSeries ? {} : { category: filters.category || "" })} className="mt-4 font-semibold text-[#d65331]">Clear filters</button>
          </div> : <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {courses.map(course => <CourseCard key={course._id} course={course} onBook={setSelectedCourse} kind={kind} compact />)}
          </div>}
        {pages > 1 && <nav aria-label={isSeries ? "Test series pages" : "Course pages"} className="mt-8 flex items-center justify-center gap-4">
          <button disabled={page <= 1} onClick={() => navigate({ ...filters, page: String(page - 1) })}
            className="flex items-center gap-1 rounded-lg border bg-white px-3 py-2 disabled:opacity-40"><ChevronLeft size={16} /> Previous</button>
          <span className="text-sm">Page {page} of {pages}</span>
          <button disabled={page >= pages} onClick={() => navigate({ ...filters, page: String(page + 1) })}
            className="flex items-center gap-1 rounded-lg border bg-white px-3 py-2 disabled:opacity-40">Next <ChevronRight size={16} /></button>
        </nav>}
      </section>
      {testimonials}
      <CountryFeeEnquiry flag="" course={isSeries ? "Test Series" : "Courses"} content={{
        title: isSeries ? "Get the fee for your test series" : "Get the fee for your plan",
        description: "Share your details to ask about fees, upcoming batches and a demo slot.",
        buttonText: "Send me the fee details",
      }} />
      <RecentBlogsSlider category={selectedCategory?.name} countryLayout heading="Latest blogs" />
      <PopupModal isPopupOpen={selectedCourse !== null} courseTitle={selectedCourse || undefined}
        setIsPopupOpen={open => { if (!open) setSelectedCourse(null); }} />
    </main>
  );
}
