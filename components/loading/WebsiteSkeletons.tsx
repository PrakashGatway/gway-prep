function Block({ className = "" }: { className?: string }) {
  return <div className={`relative overflow-hidden rounded-lg bg-[#ebe7e3] ${className}`}><div className="absolute inset-0 -translate-x-full animate-[skeletonShimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" /></div>;
}

function Lines({ count = 3 }: { count?: number }) {
  return <div className="space-y-3">{Array.from({ length: count }, (_, i) => <Block key={i} className={`h-4 ${i === count - 1 ? "w-2/3" : "w-full"}`} />)}</div>;
}

export function AboutLoading() {
  return <main aria-busy="true" aria-label="Loading about page" className="bg-white"><section className="bg-[#FDF4EF] px-4 py-12 sm:py-20"><div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2"><div><Block className="h-5 w-32 bg-[#f7b79a]" /><Block className="mt-5 h-11 w-[90%]" /><Block className="mt-3 h-11 w-[65%] bg-[#f7b79a]" /><div className="mt-7"><Lines count={4} /></div><Block className="mt-8 h-11 w-40 rounded-full bg-[#f7b79a]" /></div><Block className="h-[300px] w-full rounded-3xl bg-[#f3e3d9] sm:h-[430px]" /></div></section><section className="mx-auto max-w-7xl px-4 py-14"><Block className="mx-auto h-8 w-64" /><div className="mt-8 grid gap-5 md:grid-cols-3">{[0, 1, 2].map(i => <Block key={i} className="h-48 rounded-2xl bg-[#f8f3ef]" />)}</div></section></main>;
}

export function ContactLoading() {
  return <main aria-busy="true" aria-label="Loading contact page" className="bg-white"><section className="bg-[#FDF4EF] px-4 py-12 text-center sm:py-16"><Block className="mx-auto h-5 w-36 bg-[#f7b79a]" /><Block className="mx-auto mt-5 h-11 w-[80%] max-w-xl" /><Block className="mx-auto mt-5 h-4 w-[75%] max-w-lg" /></section><section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-2"><div className="space-y-5"><Block className="h-8 w-52" /><Lines count={3} />{[0, 1, 2].map(i => <Block key={i} className="h-16 w-full rounded-xl bg-[#fff5ee]" />)}</div><div className="rounded-2xl border border-[#eee4dd] bg-white p-5 sm:p-8"><Block className="h-7 w-44" /><div className="mt-6 grid gap-4 sm:grid-cols-2">{[0, 1, 2, 3].map(i => <Block key={i} className="h-12 w-full" />)}</div><Block className="mt-4 h-28 w-full" /><Block className="mt-5 h-11 w-36 rounded-full bg-[#f7b79a]" /></div></section></main>;
}

export function CoursesLoading() {
  return <main aria-busy="true" aria-label="Loading courses" className="bg-white"><section className="bg-[#FFF9F5] px-4 py-12 sm:py-16"><div className="mx-auto max-w-7xl"><Block className="h-10 w-[75%] max-w-xl" /><div className="mt-5 max-w-xl"><Lines count={2} /></div><Block className="mt-7 h-11 w-40 rounded-full bg-[#f7b79a]" /></div></section><section className="mx-auto max-w-7xl px-4 py-10"><div className="flex gap-3 overflow-hidden">{[0, 1, 2, 3].map(i => <Block key={i} className="h-10 w-28 shrink-0 rounded-full" />)}</div><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="overflow-hidden rounded-2xl border border-[#eee4dd]"><Block className="h-44 w-full rounded-none bg-[#f4e4da]" /><div className="space-y-3 p-5"><Block className="h-6 w-[78%]" /><Lines count={2} /><Block className="h-10 w-32 rounded-full bg-[#f7b79a]" /></div></div>)}</div></section></main>;
}

export function TestsLoading() {
  return <main aria-busy="true" aria-label="Loading tests" className="bg-[#fffaf7]"><section className="mx-auto max-w-7xl px-4 py-10"><Block className="h-10 w-56" /><Block className="mt-4 h-4 w-[70%] max-w-lg" /><div className="mt-8 flex gap-3 overflow-hidden">{[0, 1, 2, 3].map(i => <Block key={i} className="h-10 w-32 shrink-0 rounded-lg" />)}</div><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[0, 1, 2, 3].map(i => <div key={i} className="overflow-hidden rounded-2xl border border-[#eee4dd] bg-white"><Block className="h-36 w-full rounded-none bg-[#f7b79a]" /><div className="space-y-4 p-4"><Block className="h-6 w-[85%]" /><Block className="h-4 w-[65%]" /><Block className="h-4 w-[78%]" /><Block className="h-10 w-full bg-[#f7b79a]" /></div></div>)}</div></section></main>;
}

export function TestSeriesLoading() {
  return <main aria-busy="true" aria-label="Loading test series" className="bg-white"><section className="bg-[#FFF9F5] px-4 py-12"><div className="mx-auto max-w-7xl"><Block className="h-10 w-60" /><Block className="mt-5 h-4 w-[70%] max-w-xl" /></div></section><section className="mx-auto max-w-7xl px-4 py-10"><div className="flex gap-3"><Block className="h-10 w-28 rounded-full bg-[#f7b79a]" /><Block className="h-10 w-28 rounded-full" /></div><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map(i => <div key={i} className="rounded-2xl border border-[#eee4dd] p-5"><Block className="h-40 w-full rounded-xl bg-[#f6e5db]" /><Block className="mt-5 h-6 w-[75%]" /><Lines count={2} /><div className="mt-5 flex justify-between"><Block className="h-9 w-20" /><Block className="h-9 w-28 bg-[#f7b79a]" /></div></div>)}</div></section></main>;
}

export function CaseStudyLoading() {
  return <main aria-busy="true" aria-label="Loading case studies" className="bg-white"><section className="bg-[#FFF9F5] px-4 py-12 sm:py-16"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2"><div><Block className="h-5 w-28 bg-[#f7b79a]" /><Block className="mt-5 h-11 w-[85%]" /><Block className="mt-3 h-11 w-[65%]" /><div className="mt-6"><Lines count={3} /></div></div><Block className="h-[250px] w-full rounded-3xl bg-[#f4e5d9] sm:h-[350px]" /></div></section><section className="mx-auto max-w-7xl px-4 py-12"><Block className="h-8 w-48" /><div className="mt-7 grid gap-6 md:grid-cols-3">{[0, 1, 2].map(i => <div key={i} className="rounded-2xl border border-[#eee4dd] p-4"><Block className="h-44 w-full rounded-xl bg-[#f4e5d9]" /><Block className="mt-4 h-6 w-[80%]" /><Block className="mt-3 h-4 w-[60%]" /></div>)}</div></section></main>;
}

export function EventsLoading() {
  return <main aria-busy="true" aria-label="Loading events" className="bg-white"><section className="bg-[#FFF9F5] px-4 py-12 sm:py-16"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2"><div><Block className="h-5 w-32 bg-[#f7b79a]" /><Block className="mt-5 h-11 w-[88%]" /><Block className="mt-3 h-11 w-[60%]" /><div className="mt-6"><Lines count={2} /></div><Block className="mt-7 h-11 w-36 rounded-full bg-[#f7b79a]" /></div><Block className="h-[250px] w-full rounded-2xl bg-[#f4e5d9] sm:h-[360px]" /></div></section><section className="mx-auto max-w-7xl px-4 py-12"><Block className="h-8 w-44" /><div className="mt-7 grid gap-6 md:grid-cols-3">{[0, 1, 2].map(i => <div key={i} className="rounded-xl border border-[#eee4dd] p-4"><Block className="h-36 w-full bg-[#f4e5d9]" /><Block className="mt-4 h-5 w-[78%]" /><Block className="mt-3 h-4 w-[55%]" /></div>)}</div></section></main>;
}

export function CourseDetailLoading() {
  return <main aria-busy="true" aria-label="Loading course details" className="bg-white"><section className="mx-auto max-w-7xl px-4 py-8"><Block className="h-4 w-52" /><div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]"><div><Block className="h-9 w-[88%] max-w-xl" /><Block className="mt-4 h-4 w-[70%]" /><Block className="mt-6 h-[260px] w-full rounded-2xl bg-[#f5e5da] sm:h-[390px]" /><div className="mt-8 flex gap-4"><Block className="h-10 w-28 rounded-full bg-[#f7b79a]" /><Block className="h-10 w-28 rounded-full" /></div><div className="mt-7"><Lines count={4} /></div></div><aside className="rounded-2xl border border-[#eee4dd] p-5"><Block className="h-44 w-full rounded-xl bg-[#f4e5d9]" /><Block className="mt-5 h-7 w-[68%]" /><Block className="mt-4 h-4 w-[80%]" /><Block className="mt-6 h-11 w-full rounded-full bg-[#f7b79a]" /></aside></div></section></main>;
}

export function CaseStudyDetailLoading() {
  return <main aria-busy="true" aria-label="Loading student story" className="bg-white"><section className="bg-[#FFF9F5] px-4 py-12"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2"><div><Block className="h-5 w-36 bg-[#f7b79a]" /><Block className="mt-5 h-11 w-[90%]" /><Block className="mt-3 h-11 w-[75%]" /><div className="mt-6"><Lines count={3} /></div></div><Block className="h-[280px] w-full rounded-2xl bg-[#f4e5d9] sm:h-[390px]" /></div></section><section className="mx-auto max-w-4xl px-4 py-12"><Block className="h-8 w-56" /><div className="mt-6"><Lines count={6} /></div></section></main>;
}

export function EventDetailLoading() {
  return <main aria-busy="true" aria-label="Loading event details" className="bg-white"><section className="mx-auto max-w-7xl px-4 py-8"><Block className="h-4 w-48" /><div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_330px]"><div><Block className="h-[260px] w-full rounded-2xl bg-[#f4e5d9] sm:h-[400px]" /><Block className="mt-7 h-9 w-[80%]" /><Block className="mt-4 h-4 w-[58%]" /><div className="mt-7"><Lines count={5} /></div></div><aside className="rounded-2xl border border-[#eee4dd] p-6"><Block className="h-7 w-40" /><Block className="mt-6 h-4 w-[85%]" /><Block className="mt-4 h-4 w-[70%]" /><Block className="mt-7 h-11 w-full rounded-full bg-[#f7b79a]" /></aside></div></section></main>;
}
