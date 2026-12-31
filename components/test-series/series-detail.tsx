"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, Clock3, FileText, Headphones, Home, ListChecks, LockKeyhole, MessageCircle, Phone } from "lucide-react";
import type { SeriesEntry } from "@/app/services/testSeriesCatalog";
import { ImageBaseUrl } from "@/services/axiosInstance";
import PopupModal from "../popupModel";
import RelatedCourseSlider from "../related-course-slider";

type SeriesTest = { id: string; title: string; description?: string; types: string[]; questions?: number; minutes?: number };
const testTypes = [
  { key: "full_length", label: "Full Length" },
  { key: "sectional", label: "Sectional" },
  { key: "quiz", label: "Quiz" },
];
const faqs = [
  ["What is included in this test series?", "The number and type of tests vary by series. Check the overview and test list for the available details."],
  ["How long will I have access?", "Your access lasts for the validity period shown on this page, subject to the terms of your enrollment."],
  ["How do I start a test?", "Open the series in your Ooshas Prep dashboard. Your dashboard shows which tests you can start or resume."],
  ["Can I review my results?", "Open your completed attempts in the dashboard to see the results and review options available for each test."],
  ["How do I enroll?", "Select Enroll Now to continue to the dashboard checkout. You can also ask our team about this series before enrolling."],
];

export default function SeriesDetail({ series, overview, tests, purchased, related }: {
  series: SeriesEntry; overview: string; tests: SeriesTest[]; purchased: boolean; related: SeriesEntry[];
}) {
  const [booking, setBooking] = useState(false);
  const [failed, setFailed] = useState(false);
  const [type, setType] = useState("all");
  const source = series.thumbnail?.url;
  const image = source && !failed ? (/^https?:\/\//i.test(source) ? source : `${ImageBaseUrl}/${source.replace(/^\//, "")}`) : "/image/logo.png";
  const dashboard = `https://dashboard.ooshasprep.com/test-series/${encodeURIComponent(series.slug)}`;
  const checkout = `https://dashboard.ooshasprep.com/checkout/${encodeURIComponent(series.slug)}?type=test-series`;
  const availableTypes = testTypes.filter(option => tests.some(test => test.types.includes(option.key)));
  const visibleTests = type === "all" ? tests : tests.filter(test => test.types.includes(type));
  const points = (series.description || "").split(/\s+\.\s+/).map(s => s.trim()).filter(Boolean);
  const months = series.validityDays ? Math.round(series.validityDays * 12 / 365) : 0;
  const validity = months > 0 ? `${months} ${months === 1 ? "month" : "months"}` : series.validityDays ? `${series.validityDays} days` : "";
  const examRoute = /gmat/i.test(series.examName || "") ? "gmat" : /gre/i.test(series.examName || "") ? "gre" : /pte/i.test(series.examName || "") ? "pte" : "mcq";
  return <main className="mx-auto min-h-[85vh] w-full max-w-7xl px-4 py-5 text-[#252525] sm:px-6 sm:py-7">
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-gray-500">
      <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#d94f2b]"><Home size={16} /> Home</Link>
      <ChevronRight size={15} aria-hidden="true" />
      <Link href="/test-series" className="hover:text-[#d94f2b]">Test Series</Link>
      <ChevronRight size={15} aria-hidden="true" />
      <span aria-current="page" className="font-semibold text-[#d94f2b]">{series.title}</span>
    </nav>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2.25fr)_minmax(260px,1fr)] lg:gap-8">
      <div className="min-w-0 space-y-5">
        <header>
          {series.examName && <p className="mb-2 text-sm font-bold uppercase tracking-wide text-[#d94f2b]">{series.examName} test series</p>}
          <h1 className="break-words text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">{series.title}</h1>
        </header>
        <section aria-labelledby="series-overview" className="rounded-2xl border border-[#e9e5e1] bg-white p-4 sm:rounded-3xl sm:p-6">
          <h2 id="series-overview" className="text-xl font-bold text-gray-900">Overview</h2>
          {series.totalTests != null && <div className="my-5 rounded-2xl bg-[#fff2eb] px-4 py-4 text-center">
            <p className="text-3xl font-bold text-[#d94f2b]">{series.totalTests}</p>
            <p className="mt-1 text-sm font-semibold text-gray-700">Number of tests</p>
          </div>}
          {overview ? <div className="mt-4 leading-relaxed text-gray-700 [&_h2]:mb-2 [&_h2]:mt-5 [&_h2]:text-xl [&_h2]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_p]:mb-3" dangerouslySetInnerHTML={{ __html: overview }} /> :
            series.description && <p className="mt-4 whitespace-pre-line text-base leading-7 text-gray-700">{series.description}</p>}
          {!overview && points.length > 1 && <div className="mt-5 rounded-2xl bg-[#fff7e8] p-4 sm:p-5">
            <h3 className="font-bold text-[#b94b2b]">What’s included</h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-gray-700 sm:text-base">
              {points.map((point, i) => <li key={i} className="flex gap-2"><CheckCircle2 size={17} className="mt-1 shrink-0 text-[#f36d45]" />{point}</li>)}
            </ul>
          </div>}
        </section>
        <section aria-labelledby="series-tests" className="rounded-2xl border border-[#e9e5e1] bg-white p-4 sm:rounded-3xl sm:p-6">
          <h2 id="series-tests" className="text-xl font-bold text-gray-900">Tests in this series</h2>
          {tests.length ? <>
            {availableTypes.length > 0 && <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter tests by type">
              {[{ key: "all", label: "All tests" }, ...availableTypes].map(option => <button key={option.key} type="button" aria-pressed={type === option.key} onClick={() => setType(option.key)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${type === option.key ? "bg-[#fff0e8] text-[#c44b28]" : "bg-gray-100 text-gray-700 hover:bg-orange-50"}`}>{option.label}</button>)}
            </div>}
            <div className="mt-4 space-y-3">{visibleTests.map(test => <article key={test.id} className="rounded-2xl border border-[#f0d9cd] bg-gradient-to-br from-[#fff8f0] to-white p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#b94b2b]">{test.title}</h3>
                  {test.description && <p className="mt-1 text-sm leading-relaxed text-gray-600">{test.description}</p>}
                  <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium text-gray-600">
                    {test.questions != null && <span className="inline-flex items-center gap-1"><FileText size={15} /> {test.questions} questions</span>}
                    {test.minutes != null && <span className="inline-flex items-center gap-1"><Clock3 size={15} /> {test.minutes} min</span>}
                    {test.types.map(t => <span key={t} className="uppercase text-[#b94b2b]">{t.replace(/_/g, " ")}</span>)}
                  </div>
                </div>
                {purchased || series.isFree ? <a href={`https://dashboard.ooshasprep.com/${examRoute}/tests/${encodeURIComponent(test.id)}?seriesId=${encodeURIComponent(series._id)}`} className="rounded-lg bg-[#f36d45] px-4 py-2 text-sm font-semibold text-white hover:bg-[#df5933]">Open test</a> : <span className="inline-flex items-center gap-1 text-sm text-gray-500"><LockKeyhole size={15} /> Locked</span>}
              </div>
            </article>)}</div>
          </> : <div className="mt-4 rounded-2xl bg-[#fff5ed] p-4 sm:p-5">
            <div className="flex items-start gap-3"><LockKeyhole size={20} className="mt-0.5 shrink-0 text-[#d94f2b]" /><div>
              <p className="font-semibold text-gray-900">View the test list in your dashboard</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">Sign in to see individual tests and your access status for this series.</p>
              <a href={dashboard} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c44b28] underline underline-offset-2">View in dashboard <ArrowRight size={15} /></a>
            </div></div>
          </div>}
        </section>
        <section aria-labelledby="series-faq" className="rounded-2xl border border-[#e9e5e1] bg-white p-4 sm:rounded-3xl sm:p-6">
          <h2 id="series-faq" className="text-xl font-bold text-gray-900">Frequently asked questions</h2>
          <div className="mt-4 divide-y divide-[#ece5df]">{faqs.map(([question, answer]) => <div key={question} className="py-3">
            <h3 className="font-semibold text-gray-800">{question}</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">{answer}</p>
          </div>)}</div>
        </section>
        <aside className="flex items-start gap-3 rounded-2xl border border-[#e5e5e5] bg-white p-4 sm:items-center sm:p-5">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#fff0e8] text-[#d94f2b]"><Headphones size={25} /></div>
          <div><h2 className="font-bold text-[#d94f2b]">Still have some queries?</h2><p className="mt-1 text-sm text-gray-600">Call <a href="tel:+919166146538" className="font-semibold text-[#c44b28]">9166146538</a> or ask our team about this series.</p>
            <a href="https://wa.me/919166146538" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c44b28]"><MessageCircle size={16} /> Chat on WhatsApp</a></div>
        </aside>
      </div>
      <aside className="min-w-0 lg:sticky lg:top-24">
        <div className="rounded-[24px] bg-gradient-to-b from-[#cfcfcf] via-[#ececec] to-[#a8a8a8] p-[2px]">
          <div className="overflow-hidden rounded-[22px] border border-[#d8d8d8] bg-white">
            <div className="rounded-2xl bg-gradient-to-b from-[#cfcfcf] via-[#ececec] to-white p-1.5">
              <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-[#fff0e8]">
                <img src={image} alt={failed || !source ? "Ooshas Prep" : series.title} onError={() => setFailed(true)} className={`h-full w-full ${failed || !source ? "object-contain p-6" : "object-cover"}`} />
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <h2 className="text-xl font-bold leading-tight text-gray-900">{series.title}</h2>
              <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 text-xs text-gray-700 sm:text-sm">
                {validity && <p className="flex items-center gap-1.5"><Clock3 size={16} className="shrink-0 text-[#f36d45]" /> <span>Valid for {validity}</span></p>}
                {series.totalTests != null && <p className="flex items-center gap-1.5"><BookOpen size={16} className="shrink-0 text-[#f36d45]" /> <span>Includes {series.totalTests} tests</span></p>}
                {series.defaultTestType && <p className="col-span-2 flex items-center gap-1.5"><ListChecks size={16} className="shrink-0 text-[#f36d45]" /> <span className="capitalize">{series.defaultTestType} test format</span></p>}
              </div>
              <div className="mt-5 border-t border-gray-200 pt-4">
                <p className="text-sm font-semibold text-gray-600">{purchased ? "Enrolled" : series.isFree ? "Free series" : "Pricing available at checkout"}</p>
                <a href={purchased || series.isFree ? dashboard : checkout} className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#f36d45] px-4 py-2.5 font-semibold text-white hover:bg-[#df5933]">
                  {purchased || series.isFree ? "Open test series" : "Enroll Now"} <ArrowRight size={17} />
                </a>
                <button type="button" onClick={() => setBooking(true)} className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#f36d45] px-4 py-2.5 text-sm font-semibold text-[#c44b28] hover:bg-[#fff3ec]">
                  <Phone size={16} /> Ask about this series
                </button>
              </div>
            </div>
          </div>
        </div>
        <Link href="/test-series" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c44b28]"><MessageCircle size={16} /> Browse all test series</Link>
      </aside>
    </div>
    <RelatedCourseSlider courses={related} kind="test-series" />
    <PopupModal isPopupOpen={booking} setIsPopupOpen={setBooking} courseTitle={series.title} />
  </main>;
}
