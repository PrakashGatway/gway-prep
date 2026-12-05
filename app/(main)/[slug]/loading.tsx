"use client";

import { usePathname } from "next/navigation";

const Skeleton = ({ className = "" }: { className?: string }) => (
  <div className={`relative overflow-hidden bg-[#e9e7e4] ${className}`}>
    <div className="absolute inset-0 -translate-x-full animate-[skeletonShimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
  </div>
);

function StudentCardSkeleton() {
  return (
    <div className="w-[94px] shrink-0 sm:w-[122px] lg:w-[132px]">
      <Skeleton className="h-[94px] w-full bg-[#f2efed] sm:h-[116px] lg:h-[120px]" />
      <Skeleton className="mt-0.5 h-5 w-full bg-[#b8dfe6] sm:h-6" />
      <Skeleton className="mt-0.5 h-7 w-full bg-[#f8e8dc] sm:h-8" />
    </div>
  );
}

function PreparationLoading() {
  return (
    <main className="bg-[#FFF9F5]" aria-label="Loading test preparation page" aria-busy="true">
      <section className="overflow-hidden px-4">
        <div className="mx-auto grid max-w-7xl items-center gap-5 py-6 sm:gap-4 sm:py-10 lg:min-h-[480px] lg:grid-cols-11 lg:py-8">
          <div className="min-w-0 lg:col-span-5">
            <Skeleton className="h-8 w-[92%] max-w-[480px] rounded-md sm:h-10" />
            <Skeleton className="mt-3 h-8 w-[78%] max-w-[410px] rounded-md bg-[#f7b79a] sm:h-10" />
            <div className="mt-6 space-y-3">
              <Skeleton className="h-4 w-full max-w-[540px] rounded" />
              <Skeleton className="h-4 w-[94%] max-w-[510px] rounded" />
              <Skeleton className="h-4 w-[72%] max-w-[390px] rounded" />
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Skeleton className="h-11 w-full rounded-lg bg-[#f7b79a] sm:w-44" />
              <Skeleton className="h-11 w-full rounded-lg border border-[#f4d3c5] bg-white sm:w-40" />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[700px] px-1 pb-5 pt-9 sm:px-3 sm:pb-8 sm:pt-11">
              <div className="relative border-2 border-[#cfc9c5] bg-white pb-4 pl-2 pr-2 pt-7 sm:pb-7 sm:pl-10 sm:pr-9 sm:pt-9">
                <img src="/test-prep/binder-clip.png" alt="" className="pointer-events-none absolute -top-[41px] left-1/2 z-10 w-[70px] -translate-x-1/2 sm:-top-[65px] sm:w-[90px]" />
                <Skeleton className="absolute -left-1 -top-7 h-9 w-24 -rotate-12 border border-[#eee5dc] bg-white sm:-left-5" />
                <span className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 rotate-180 text-sm font-semibold uppercase tracking-[0.16em] text-[#8b817b]/40 [writing-mode:vertical-rl] sm:block">
                  Top Achievers
                </span>
                <div className="space-y-3 overflow-hidden sm:space-y-5">
                  {[0, 1].map((row) => (
                    <div className="flex gap-3 sm:gap-5" key={row}>
                      {[0, 1, 2, 3].map((card) => <StudentCardSkeleton key={card} />)}
                    </div>
                  ))}
                </div>
              </div>
              <img src="/test-prep/tape.webp" alt="" className="pointer-events-none absolute -bottom-1 -right-1 z-10 w-16 sm:-bottom-4 sm:-right-8 sm:w-30" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <Skeleton className="h-8 w-52 rounded-md" />
        <Skeleton className="mt-4 h-4 w-[85%] max-w-xl rounded" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((card) => (
            <div key={card} className="rounded-xl border border-[#eee5df] bg-white p-5">
              <Skeleton className="h-32 w-full rounded-lg bg-[#f5eee9]" />
              <Skeleton className="mt-5 h-5 w-[70%] rounded" />
              <Skeleton className="mt-3 h-4 w-full rounded" />
              <Skeleton className="mt-2 h-4 w-[82%] rounded" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
function CalculatorLoading() {
  return (
    <main aria-label="Loading score calculator" aria-busy="true" className="bg-white">
      <section className="bg-[#fcf3ed] px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-4">
          <Skeleton className="h-10 w-[85%] max-w-2xl rounded-md sm:h-12" />
          <Skeleton className="h-10 w-[62%] max-w-lg rounded-md bg-[#f7b79a] sm:h-12" />
          <Skeleton className="h-4 w-[90%] max-w-2xl rounded" />
          <Skeleton className="h-4 w-[72%] max-w-xl rounded" />
          <Skeleton className="mt-7 h-11 w-44 rounded-lg bg-[#f7b79a]" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <Skeleton className="h-8 w-56 rounded-md" />
        <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-7 rounded-2xl border border-[#eee5df] bg-white p-5 sm:p-8">
            {[0, 1, 2].map((item) => (
              <div key={item} className="space-y-4">
                <div className="flex justify-between gap-4"><Skeleton className="h-5 w-28 rounded" /><Skeleton className="h-8 w-14 rounded" /></div>
                <Skeleton className="h-2 w-full rounded-full bg-[#f7b79a]" />
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-[#fff9f5] p-6"><Skeleton className="h-5 w-36 rounded" /><Skeleton className="mx-auto mt-8 h-24 w-24 rounded-full bg-[#f7b79a]" /><Skeleton className="mx-auto mt-6 h-5 w-28 rounded" /></div>
        </div>
      </section>
    </main>
  );
}

function ExamDetailsLoading() {
  return (
    <main aria-label="Loading exam details" aria-busy="true" className="bg-white px-4 py-7 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_365px]">
        <div className="min-w-0">
          <div className="rounded-[28px] bg-[#FDF4EF] px-3 pb-5 pt-7 sm:px-6">
            <Skeleton className="h-9 w-[88%] max-w-xl rounded-md bg-[#f7b79a] sm:h-11" />
            <Skeleton className="mt-3 h-9 w-[52%] max-w-sm rounded-md sm:h-11" />
            <Skeleton className="mt-6 h-[220px] w-full rounded-2xl bg-white sm:h-[340px]" />
          </div>
          <div className="mt-5 flex flex-wrap gap-3"><Skeleton className="h-11 w-40 rounded-full bg-[#f7b79a]" /><Skeleton className="h-11 w-36 rounded-full" /></div>
          <Skeleton className="mt-10 h-7 w-48 rounded" />
          <div className="mt-5 space-y-3"><Skeleton className="h-4 w-full rounded" /><Skeleton className="h-4 w-[92%] rounded" /><Skeleton className="h-4 w-[76%] rounded" /></div>
        </div>
        <aside className="rounded-2xl border border-[#f1e3d9] bg-white p-5 sm:p-6">
          <Skeleton className="h-7 w-[75%] rounded bg-[#f7b79a]" />
          <Skeleton className="mt-4 h-4 w-full rounded" />
          {[0, 1, 2, 3].map((item) => <Skeleton key={item} className="mt-5 h-12 w-full rounded-lg" />)}
          <Skeleton className="mt-6 h-11 w-full rounded-full bg-[#f7b79a]" />
        </aside>
      </div>
    </main>
  );
}

function SpokenEnglishLoading() {
  return (
    <main aria-label="Loading spoken English page" aria-busy="true" className="bg-[#fff9f5] px-4 py-10 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
        <div className="space-y-4"><Skeleton className="h-6 w-40 rounded-full bg-[#f7b79a]" /><Skeleton className="h-11 w-[90%] rounded-md" /><Skeleton className="h-11 w-[70%] rounded-md" /><Skeleton className="h-4 w-full rounded" /><Skeleton className="h-4 w-[82%] rounded" /><Skeleton className="mt-6 h-11 w-44 rounded-full bg-[#f7b79a]" /></div>
        <Skeleton className="h-[260px] w-full rounded-3xl bg-[#f7e5d9] sm:h-[390px]" />
      </div>
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-3">{[0, 1, 2].map((item) => <Skeleton key={item} className="h-40 rounded-2xl bg-white" />)}</div>
    </main>
  );
}

export default function Loading() {
  const pathname = usePathname();
  const slug = pathname.split("/").filter(Boolean)[0]?.toLowerCase() || "";

  if (slug.includes("score-calculator")) return <CalculatorLoading />;
  if (slug.includes("spoken-english")) return <SpokenEnglishLoading />;
  if (/^(gre|gmat|sat|pte|ielts|toefl|duolingo)(?:-coaching|-preparation)?$/.test(slug)) return <PreparationLoading />;
  return <ExamDetailsLoading />;
}
