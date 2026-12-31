"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDownUp, ArrowRight, BookOpen, ChevronLeft, ChevronRight, Clock3, Filter, Info, Search, TrendingUp, X } from "lucide-react";
import { ImageBaseUrl } from "@/services/axiosInstance";
import CountryFeeEnquiry from "@/components/country-fee-enquiry";
import { testCategoryPath } from "./test-category-path";
import TestStartLogin from "./test-start-login";

export type TestCategory = { _id: string; name: string; slug?: string; parent?: string | null };
export type TestExam = { _id: string; name: string };
export type PublicTest = {
  id: string; title: string; description?: string; exam: string; type: string;
  difficulty?: string; minutes?: number; questions?: number; free: boolean;
  seriesOnly: boolean; sellable?: boolean; thumbnail?: string; language?: string;
};

const typeLabels: Record<string, string> = { full_length: "Full length", sectional: "Sectional", quiz: "Quiz" };
const sorts = [
  ["newest", "Newest first"], ["oldest", "Oldest first"],
  ["title", "Title A–Z"], ["title-desc", "Title Z–A"],
];

function TestCard({ test, onDetails }: { test: PublicTest; onDetails: () => void }) {
  const [imageFailed, setImageFailed] = useState(false);
  const image = test.thumbnail && (/^https?:\/\//i.test(test.thumbnail)
    ? test.thumbnail : ImageBaseUrl + "/" + test.thumbnail.replace(/^\//, ""));
  const formats: Record<string, string> = {
    full_length: "Full Mock Test", sectional: "Sectional Test", quiz: "Quiz Test",
  };
  return <article className="w-full min-w-0 rounded-[22px] bg-gradient-to-b from-[#686868]/20 via-[#686868]/60 to-[#686868] p-[2px] [container-type:inline-size]">
    <div className="relative flex h-full flex-col overflow-hidden rounded-[20px] bg-[#fafafa]">
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-[40%] w-full bg-gradient-to-b from-[#ADADAC] to-[#ADADAC]/0" />
      <div className="relative z-10 px-2 pt-2">
        <button type="button" data-card-surface="banner" onClick={onDetails} aria-label={"View details for " + test.title}
          style={{
            borderRadius: "15px 15px 0 0",
            backgroundImage: "url(" + JSON.stringify(image && !imageFailed ? image : "/test-bg.jpg") + ")",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="relative flex aspect-[2.04] min-h-[112px] max-h-[164px] w-full flex-col items-center justify-center overflow-hidden text-white">
          {image && !imageFailed && <img src={image} alt="" aria-hidden="true" className="hidden" onError={() => setImageFailed(true)} />}
          <span className="block text-[clamp(2.25rem,20cqw,4.5rem)] font-bold leading-none">{test.exam.split(" ")[0] || "Practice"}</span>
          <span className="mt-1 block pl-[10cqw] text-[clamp(0.875rem,6.8cqw,1.5rem)] font-semibold leading-tight">{formats[test.type] || "Test"}</span>
        </button>
      </div>
      <div className="relative flex flex-1 flex-col px-3 pt-2">
        <h3 className="text-[clamp(0.875rem,5.6cqw,1.25rem)] font-semibold leading-snug text-[#111111]">
          <span className="break-words">{test.title}</span>
          <span title={test.description || "No description available."} className="ml-1 inline-block align-middle">
            <Info className="inline h-4 w-4 cursor-help text-[#999999]" />
          </span>
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(0.8rem,5cqw,1.125rem)] leading-snug text-[#202020]">
          {test.minutes != null && <div className="flex items-center gap-2"><Clock3 className="h-[18px] w-[18px] shrink-0 text-[#FF5A3C]" /><span>Duration: {test.minutes}</span></div>}
          {test.questions != null && <div className="flex items-center gap-2"><BookOpen className="h-[18px] w-[18px] shrink-0 text-[#FF5A3C]" /><span>Questions: {test.questions}</span></div>}
        </div>
        <div className="mt-2 flex items-center gap-2 text-[clamp(0.8rem,5cqw,1.125rem)] leading-snug text-[#202020]">
          <TrendingUp className="h-[18px] w-[18px] shrink-0 text-[#FF5A3C]" /><span>Language : {test.language || "English"}</span>
        </div>
        <div className="mt-auto pt-4">
          <div className="-mx-1.5 mb-1.5 flex items-start">
            <div style={{ borderRadius: "0 0 12px 15px" }}
              className="flex min-h-[min(18.3cqw,65px)] flex-1 items-center justify-center bg-[#FF6A3D] px-2 text-center text-[clamp(1rem,8cqw,1.75rem)] font-bold leading-tight text-white">
              {test.seriesOnly ? "Test series" : test.free ? "Free" : "Paid"}
            </div>
            <button type="button" data-card-surface="action" onClick={onDetails} style={{ borderRadius: "0 0 15px 0" }}
              className="flex h-[min(13.5cqw,48px)] min-h-9 min-w-0 flex-1 items-center justify-center bg-[#3B3B3B] bg-gradient-to-b from-[#545454] via-[#ffffff]/30 to-[#545454] px-1 text-[clamp(0.75rem,5cqw,1.125rem)] font-semibold text-white transition hover:bg-black">
              {test.seriesOnly ? "View details" : test.free ? "Start Test" : "Buy Test"}
            </button>
          </div>
        </div>
      </div>
    </div>
  </article>;
}

function TestDetails({ test, close }: { test: PublicTest; close: () => void }) {
  const dialog = useRef<HTMLElement>(null);
  const closeRef = useRef(close);
  useEffect(() => { closeRef.current = close; }, [close]);
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (dialog.current?.querySelector('[aria-expanded="true"]')) return;
        event.preventDefault();
        closeRef.current();
      }
      if (event.key !== "Tab" || !dialog.current) return;
      const controls = Array.from(dialog.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
      )).filter(el => el.getClientRects().length > 0);
      if (!controls.length) { event.preventDefault(); dialog.current.focus(); return; }
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog.current)) {
        event.preventDefault(); first.focus();
      }
    };
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("keydown", key, true);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);
  const name = test.exam.toLowerCase();
  const route = name.includes("gmat") ? "gmat" : name.includes("pte") ? "pte" : name.includes("gre") ? "gre" : "mcq";
  const dashboardUrl = (process.env.NEXT_PUBLIC_DASHBOARD_URL ||
    (process.env.NODE_ENV === "development" ? "http://localhost:5173" : "https://dashboard.ooshasprep.com")).replace(/\/$/, "");
  const destination = test.free
    ? dashboardUrl + "/" + route + "/tests/" + encodeURIComponent(test.id)
    : "https://dashboard.ooshasprep.com/checkout/" + encodeURIComponent(test.id) + "?type=test";
  const seriesOnly = test.seriesOnly || (!test.free && test.sellable === false);
  return createPortal(
    <div className="fixed inset-0 z-[100000] flex items-center justify-center bg-black/30 p-4"
      onMouseDown={event => { if (event.target === event.currentTarget) close(); }}>
      <section ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="test-detail-title"
        aria-describedby={test.free && !seriesOnly ? undefined : "test-detail-description"}
        className="relative max-h-[90dvh] w-full max-w-[480px] overflow-y-auto rounded-[24px] border border-[#ece4df] bg-white p-5 text-[#1c3058] shadow-[0_16px_48px_rgba(36,32,28,0.18)] outline-none sm:p-7">
        {test.free && !seriesOnly ? <>
          <div className="mb-5 flex flex-col items-start pr-8 text-left">
            <h2 id="test-detail-title" className="text-2xl font-bold leading-tight text-[#e86c47]">Start Test</h2>
            <p className="mt-1 text-sm text-[#526276]">A few details are needed to continue.</p>
          </div>
          <button type="button" data-dialog-control onClick={close} aria-label="Close test dialog"
            className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-gray-500 hover:bg-gray-100">
            <X size={18} />
          </button>
        </> : <div className="flex items-start justify-between gap-3">
          <h2 id="test-detail-title" className="text-xl font-bold">{seriesOnly ? "Test series" : "Unlock test?"}</h2>
          <button type="button" data-dialog-control onClick={close} aria-label="Close test dialog"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-gray-500 hover:bg-gray-100"><X size={18} /></button>
        </div>}
        {!(test.free && !seriesOnly) && <p className="mt-2 break-words font-semibold text-[#202a3b]">{test.title}</p>}
        {test.free && !seriesOnly ? <div id="test-detail-description">
          <TestStartLogin destination={destination} testId={test.id} />
        </div> : <>
        <p id="test-detail-description" className="mt-1 text-sm leading-relaxed text-gray-600">
          {seriesOnly ? "This test is available through a test series." : "Sign in to continue to your test."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
          {test.minutes != null && <span className="flex items-center gap-1.5"><Clock3 size={16} className="text-[#e65e39]" />{test.minutes} min</span>}
          {test.questions != null && <span className="flex items-center gap-1.5"><BookOpen size={16} className="text-[#e65e39]" />{test.questions} questions</span>}
          <span className="rounded-md bg-[#fff1e9] px-2 py-1 text-xs font-medium text-[#a64c30]">{typeLabels[test.type] || "Test"}</span>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" data-dialog-control onClick={close}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
          <Link data-dialog-control href={seriesOnly ? "/test-series" : "/auth?redirect=" + encodeURIComponent(destination)}
            className="rounded-lg bg-[#f36d45] px-4 py-2 text-sm font-semibold text-white hover:bg-[#dc5833]">
            {seriesOnly ? "Explore series" : test.free ? "Start Test" : "Unlock Test"}
          </Link>
        </div>
        </>}
      </section>
    </div>, document.body
  );
}

export default function TestCatalog({ categories, exams, tests, filters, page, limit, total, error, categoryPage }: {
  categories: TestCategory[]; exams: TestExam[]; tests: PublicTest[];
  filters: Record<string, string>; page: number; limit: number; total: number; error: boolean; categoryPage?: TestCategory;
}) {
  const router = useRouter();
  const [values, setValues] = useState(filters);
  const [panel, setPanel] = useState<"filters" | "sort" | null>(null);
  const [selected, setSelected] = useState<PublicTest | null>(null);
  const results = useRef<HTMLElement>(null);
  const navigate = (next: Record<string, string>) => {
    const query = new URLSearchParams();
    next = { ...next, category: next.category || filters.category || "" };
    for (const key of ["category", "exam", "search", "type", "difficulty", "access", "sort", "page"]) {
      if (key === "category" && categoryPage) continue;
      if (next[key]) query.set(key, next[key]);
    }
    const path = categoryPage ? testCategoryPath(categoryPage) : "/tests";
    router.push(path + (query.size ? "?" + query.toString() : ""), { scroll: false });
    setPanel(null);
  };
  const update = (key: string, value: string) => setValues(prev => ({ ...prev, [key]: value }));
  useEffect(() => {
    if (!panel) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setPanel(null); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [panel]);
  const pages = Math.ceil(total / limit);
  const activeFilters = ["exam", "type", "difficulty", "access"].filter(key => filters[key]);
  const roots = categories.filter(c => !c.parent);
  return <main className="min-h-screen bg-white text-[#1c3058]">
    <section className="relative w-full overflow-hidden bg-cover bg-no-repeat" style={{ backgroundImage: "url('/image/hero-course1.webp')" }}>
      <div className="mx-auto flex min-h-[430px] max-w-7xl flex-col items-center justify-between gap-6 px-4 md:min-h-[500px] md:flex-row">
        <div className="w-full py-8 md:w-[55%] md:py-0">
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            {categoryPage ? <>
              <span className="block text-[#f36d45]">{categoryPage.name}</span>
              <span className="mt-2 block text-[#1c3058]">Practice Tests</span>
            </> : <>
              <span className="block text-[#f36d45]">Your test practice</span>
              <span className="mt-2 block text-[#1c3058]">starts here.</span>
            </>}
          </h1>
          <p className="mt-6 max-w-[580px] text-base leading-relaxed text-[#333333] sm:text-lg lg:text-[20px]">
            {categoryPage
              ? "Explore " + categoryPage.name + " full mock tests, sectional practice and quizzes. Find a test that fits your goals and level."
              : "Explore mock tests, sectional practice and quizzes for your exam. Find a test that fits your goals and level."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={() => results.current?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-lg bg-[#f36d45] px-7 py-3 font-semibold text-white shadow-md hover:bg-[#e85e37]">Explore tests</button>
            <Link href="/test-series" className="rounded-lg border-2 border-[#1c3058] bg-white/70 px-7 py-3 font-semibold text-[#1c3058] hover:bg-[#1c3058] hover:text-white">Explore test series</Link>
          </div>
        </div>
        <img src="/image/hero-course.webp" alt="" className="w-[250px] self-center object-contain md:w-[42%] lg:max-w-[460px]" />
      </div>
    </section>
    <section ref={results} className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 sm:px-6">
      <header className="mb-5">
        {categoryPage && <Link href="/tests" className="mb-2 inline-block text-sm font-semibold text-[#d65331] hover:underline">All practice tests</Link>}
        <h2 className="text-[26px] font-bold leading-tight text-[#2d2d2d] md:text-4xl">{categoryPage ? categoryPage.name + " tests" : "Find your tests"}</h2>
        <p className="mt-1 text-gray-600">{categoryPage ? "Choose a test format or use the filters to narrow your results." : "Browse by category or use the filters to narrow your results."}</p>
      </header>
      <div className="mb-5 flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 overflow-x-auto pb-1 lg:flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Test categories">
          <div className="flex w-max items-center gap-1 rounded-xl bg-[#fff1e9] p-1">
            {roots.map(c =>
              <Link key={c._id} href={testCategoryPath(c)} aria-current={(filters.category || "") === c._id ? "page" : undefined}
                className={"whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors " + ((filters.category || "") === c._id
                  ? "bg-[#f36d45] text-white" : "text-[#1c3058] hover:bg-[#ffe4d7]")}>{c.name}</Link>)}
          </div>
        </div>
        <form onSubmit={e => { e.preventDefault(); navigate({ ...values, page: "" }); }} className="relative flex w-full max-w-2xl items-center gap-2 lg:w-[480px] lg:shrink-0 xl:w-[560px]">
          <div className="flex h-12 min-w-0 flex-1 items-center rounded-full border-[3px] border-[#f36d45] bg-[#f36d45] focus-within:ring-2 focus-within:ring-[#f36d45]/30">
            <input aria-label="Search tests" value={values.search || ""} onChange={e => update("search", e.target.value)}
              placeholder="Search tests" className="h-full min-w-0 flex-1 rounded-full bg-white px-4 text-sm outline-none sm:text-base" />
            <button type="submit" aria-label="Search" className="grid h-full w-12 shrink-0 place-items-center rounded-full text-white"><Search size={23} strokeWidth={2.8} /></button>
          </div>
          <button type="button" onClick={() => setPanel("sort")} className="flex h-12 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold" aria-label="Sort tests"><ArrowDownUp size={17} /><span className="hidden sm:inline">Sort</span></button>
          <button type="button" onClick={() => setPanel("filters")} className="flex h-12 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold" aria-label="Filter tests"><Filter size={17} /><span className="hidden sm:inline">Filters</span></button>
        </form>
      </div>
      {categoryPage && <div className="mb-5 flex flex-wrap gap-2" aria-label="Test formats">
        {[["", "All formats"], ["full_length", "Full Mock Test"], ["sectional", "Sectional Test"], ["quiz", "Quiz Test"]].map(([value, label]) =>
          <button key={value || "all"} type="button" aria-pressed={(filters.type || "") === value}
            onClick={() => navigate({ ...filters, type: value, page: "" })}
            className={"rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors " + ((filters.type || "") === value
              ? "border-[#f36d45] bg-[#f36d45] text-white" : "border-[#f0d4c9] bg-white text-[#1c3058] hover:bg-[#fff1e9]")}>{label}</button>)}
      </div>}
      {activeFilters.length > 0 && <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        {activeFilters.map(key => <span key={key} className="rounded-full bg-[#fff1e9] px-3 py-1 text-[#a33f25]">
          {key === "exam" ? exams.find(e => e._id === filters.exam)?.name : key === "type" ? typeLabels[filters.type] : filters[key]}
        </span>)}
        <button type="button" className="font-semibold text-[#d65331] underline" onClick={() => navigate({ ...filters, exam: "", type: "", difficulty: "", access: "", page: "" })}>Clear filters</button>
      </div>}
      <div className="mb-4 text-sm text-gray-600" aria-live="polite">{total} tests found</div>
      {error ? <p className="rounded-2xl border p-6 text-gray-700">Tests could not be loaded. Please try again.</p>
        : !tests.length ? <div className="rounded-2xl border border-gray-200 p-8 text-center">
          <h3 className="text-xl font-bold">No matching tests</h3>
          <button type="button" onClick={() => navigate({})} className="mt-3 font-semibold text-[#d65331]">Clear all filters</button>
        </div> : <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tests.map(test => <TestCard key={test.id} test={test} onDetails={() => setSelected(test)} />)}
        </div>}
      {pages > 1 && <nav aria-label="Test pages" className="mt-8 flex items-center justify-center gap-4">
        <button disabled={page <= 1} onClick={() => navigate({ ...filters, page: String(page - 1) })} className="flex items-center gap-1 rounded-lg border px-3 py-2 disabled:opacity-40"><ChevronLeft size={16} /> Previous</button>
        <span className="text-sm">Page {page} of {pages}</span>
        <button disabled={page >= pages} onClick={() => navigate({ ...filters, page: String(page + 1) })} className="flex items-center gap-1 rounded-lg border px-3 py-2 disabled:opacity-40">Next <ChevronRight size={16} /></button>
      </nav>}
    </section>
    <CountryFeeEnquiry flag="" course="Practice Tests" content={{ title: "Need help choosing a test?", description: "Share your details to ask our team about practice tests and preparation options.", buttonText: "Send me the details" }} />
    {panel && <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button type="button" aria-label="Close options" onClick={() => setPanel(null)} className="absolute inset-0 bg-black/35" />
      <section role="dialog" aria-modal="true" aria-label={panel === "sort" ? "Sort tests" : "Filter tests"} className="relative w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold">{panel === "sort" ? "Sort tests" : "Filter tests"}</h2>
          <button type="button" onClick={() => setPanel(null)} aria-label="Close" className="rounded-lg p-1.5"><X size={19} /></button></div>
        {panel === "sort" ? <div className="space-y-1">{sorts.map(([value, label]) =>
          <button key={value} type="button" onClick={() => navigate({ ...filters, sort: value, page: "" })}
            className={"block w-full rounded-lg px-3 py-2 text-left text-sm " + ((filters.sort || "newest") === value ? "bg-[#fff1e9] text-[#a33f25]" : "hover:bg-gray-100")}>{label}</button>)}</div>
          : <div className="space-y-3">
            {[
              ["exam", "Exam", [["", "All exams"], ...exams.map(e => [e._id, e.name])]],
              ["type", "Test format", [["", "All formats"], ...Object.entries(typeLabels)]],
              ["difficulty", "Difficulty", [["", "All levels"], ...["Easy", "Medium", "Hard", "Mixed"].map(v => [v, v])]],
              ["access", "Access", [["", "All access"], ["free", "Free"], ["paid", "Paid"]]],
            ].map(([key, label, options]) => <label key={key as string} className="block text-sm font-semibold">
              {label as string}<select value={values[key as string] || ""} onChange={e => update(key as string, e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 font-normal">
                {(options as string[][]).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
            </label>)}
            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => { const next = { ...filters, exam: "", type: "", difficulty: "", access: "", page: "" }; setValues(next); navigate(next); }} className="flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold">Reset</button>
              <button type="button" onClick={() => navigate({ ...values, page: "" })} className="flex-1 rounded-xl bg-[#f36d45] px-3 py-2.5 text-sm font-semibold text-white">Apply</button>
            </div>
          </div>}
      </section>
    </div>}
    {selected && <TestDetails test={selected} close={() => setSelected(null)} />}
  </main>;
}
