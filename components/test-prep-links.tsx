"use client";

import Link from "next/link";
import { Globe, MapPin } from "lucide-react";
import "flag-icons/css/flag-icons.min.css";

export type NavbarCountry = { exam: string; country: string; slug: string; flag: string };
type CourseLink = { name?: string; slug?: string; img?: string };

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const regions = new Map<string, string>();
for (let a = 65; a <= 90; a++) for (let b = 65; b <= 90; b++) {
  const code = String.fromCharCode(a, b);
  const name = regionNames.of(code);
  if (name && name !== code && !name.startsWith("Unknown")) regions.set(name.toLowerCase(), code.toLowerCase());
}
for (const [name, code] of Object.entries({ uk: "gb", "united kingdom": "gb", usa: "us", "united states": "us", uae: "ae", "united arab emirates": "ae" })) regions.set(name, code);
const normalize = (value = "") => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const path = (value = "") => value.replace(/^https?:\/\/[^/]+/i, "").replace(/^\/+|\/+$/g, "").toLowerCase();
const examKey = (value = "") => path(value).split("/")[0].replace(/-coaching(?:-class)?$/, "");

function regionCode(name: string, flag = "") {
  const chars = Array.from(flag);
  if (chars.length >= 2 && chars[0].codePointAt(0)! >= 127462 && chars[0].codePointAt(0)! <= 127487 && chars[1].codePointAt(0)! >= 127462 && chars[1].codePointAt(0)! <= 127487) {
    return String.fromCharCode(chars[0].codePointAt(0)! - 127397, chars[1].codePointAt(0)! - 127397).toLowerCase();
  }
  return regions.get(name.toLowerCase()) || "";
}

function CityDrawing({ city }: { city: string }) {
  const tiered = /chennai|hyderabad|jaipur|bangalore/i.test(city);
  const tower = /delhi|lucknow|chandigarh/i.test(city);
  return <svg viewBox="0 0 48 40" className="h-9 w-11 text-[#ed511d]" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {tiered ? <>
      <path d="M3 36h42M7 33h34v3H7zM10 29h28v4H10zM12 24h24v5H12zM15 19h18v5H15zM18 14h12v5H18zM21 10h6v4h-6zM24 4v6M16 36v-5m8 5v-5m8 5v-5M16 27v-2m8 2v-2m8 2v-2" />
    </> : tower ? <>
      <path d="M3 36h42M7 35V15h34v20M5 15l19-8 19 8H5zM24 3v4M12 35V21h6v14m12 0V21h6v14M20 35v-9a4 4 0 0 1 8 0v9M9 18h30" />
    </> : <>
      <path d="M3 36h42M6 35V17h36v18M9 17v-4h30v4M13 13c0-6 7-9 11-10 4 1 11 4 11 10M24 1v3M16 35v-9a8 8 0 0 1 16 0v9M9 22h4v6H9zm26 0h4v6h-4zM4 17h40" />
    </>}
  </svg>;
}
function Skyline({ code }: { code: string }) {
  return <svg viewBox="0 0 180 76" className="pointer-events-none absolute bottom-0 right-0 h-[76%] w-[40%] max-w-40" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">
    <defs><linearGradient id={`sky-${code || "other"}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e5a36e"/><stop offset="1" stopColor="#577c9b"/></linearGradient></defs>
    <g fill={`url(#sky-${code || "other"})`} opacity=".85">
      <path d="M0 72h180v4H0zM9 72V61h8v11m3 0V55h6v17m4 0V62h10v10m4 0V52h7v20m4 0V60h11v12m6 0V56h8v16m5 0V62h12v10m5 0V54h8v18m5 0V60h9v12m6 0V49h8v23m5 0V58h10v14m6 0V52h8v20m4 0V61h12v11m5 0V56h9v16m4 0V61h8v11" />
    </g>
    {code === "au" ? <g stroke="#42566a" strokeWidth="1.2" fill="#f7d0a1">
      <path d="M42 68h116l-9 5H49zM55 66Q57 41 76 31L72 65zM72 65Q76 34 96 20L91 65zM91 65q8-32 27-41l-6 41zM110 65q12-25 27-29l-9 29zM127 65q9-16 21-19l-7 19z"/>
      <path d="M76 31 67 65m29-45L82 65m36-41L101 65" fill="none"/>
    </g> : code === "ca" ? <g fill="#667e91" stroke="#42566a" strokeWidth="1">
      <path d="M112 70l5-45h4l5 45zM116 25l-4-4h14l-4 4zM118 20l1-17 2 17z"/>
    </g> : code === "gb" ? <g fill="#c79a6b" stroke="#65594f" strokeWidth="1">
      <path d="M117 71V26h15v45zM114 26l10-15 11 15zM123 11V4h2v7zM119 31h11v12h-11zM124.5 33v4l3 2" />
    </g> : code === "us" ? <g fill="#528c88" stroke="#3c6868" strokeWidth="1">
      <path d="M112 71l4-25 5-9 8 2 5 32zM120 37l-4-9 4-5 8 1 4 6-4 8zM117 45l-8-13-3-17 4-1 6 16 9 10zM104 13h8l-2-5h-4zM108 8l2-6 2 6zM116 24l-2-5 6 3 3-6 3 6 6-3-3 7z"/>
    </g> : <path d="M108 72V32h12v40m3 0V42h13v30m-26-40 4-9 4 9" fill="#688399" stroke="#455c70"/>}
  </svg>;
}

export default function TestPrepLinks({ course, links, countries, href, onNavigate }: {
  course: string; links: CourseLink[]; countries: NavbarCountry[];
  href: (slug: string) => string; onNavigate: () => void;
}) {
  const exam = examKey(course);
  const countryList = countries.filter(c => c.exam === exam);
  const knownCountries = new Set(countryList.map(c => normalize(c.country)));
  const cities: { name: string; slug: string }[] = [];
  const seen = new Set<string>();
  for (const link of links) {
    const slug = path(link.slug);
    const label = String(link.name || "");
    const city = label.replace(/^.*?\b(?:coaching|classes|class)\s+(?:in\s+)?/i, "").trim();
    if (!slug || !city || city === label || /\b(exam|syllabus|pattern|calculator|dates?|eligibility|score|online|course)\b/i.test(city)) continue;
    const normalized = normalize(city);
    if (knownCountries.has(normalized) || regions.has(normalized) || seen.has(normalized)) continue;
    seen.add(normalized);
    cities.push({ name: city.charAt(0).toUpperCase() + city.slice(1), slug: link.slug || slug });
  }
  return <div className="grid h-full min-h-0 grid-cols-[minmax(0,1fr)_minmax(0,0.94fr)] gap-4 p-5">
    <section aria-label="City coaching pages" tabIndex={0} className="min-h-0 min-w-0 overflow-y-auto overscroll-y-contain pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-[#f36c45]">
      <div className="mb-3 flex items-center gap-2">
        <MapPin className="shrink-0 text-[#ed511d]" size={19} />
        <h2 className="text-base font-bold leading-tight text-[#121a32]">Cities in India</h2>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {cities.map(city => <Link key={city.slug} href={href(city.slug)} onClick={onNavigate}
          className="group flex min-h-[62px] items-center gap-2 rounded-xl border border-slate-200 bg-[#faf9fa] px-2.5 py-2 transition hover:border-[#f36c45] hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-[#f36c45]">
          <CityDrawing city={city.name} />
          <span className="min-w-0 flex-1 text-[13px] font-semibold leading-tight text-[#121a32]">
            {exam.toUpperCase()} Coaching<br />in {city.name}
          </span>
        </Link>)}
      </div>
      {!cities.length && <p className="text-sm text-slate-500">No city pages are listed for this course.</p>}
      <Link href={href(course)} onClick={onNavigate} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#d94716] hover:underline focus-visible:outline-2 focus-visible:outline-[#f36c45]">
        View course overview
      </Link>
    </section>
    <section aria-label="Country coaching pages" tabIndex={0} className="min-h-0 min-w-0 overflow-y-auto overscroll-y-contain rounded-2xl bg-[#f9efeb] p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-[#f36c45]">
      <div className="mb-3 flex items-center gap-2 px-1">
        <Globe className="shrink-0 text-[#ed511d]" size={19}/>
        <h2 className="text-base font-bold leading-tight text-[#121a32]">Countries</h2>
      </div>
      <div className="space-y-2.5">
        {countryList.map(country => {
          const code = regionCode(country.country, country.flag);
          return <Link key={country.slug} href={href(country.slug)} onClick={onNavigate}
            className="group relative flex min-h-[68px] items-center gap-2.5 overflow-hidden rounded-xl border border-[#ead9d0] bg-gradient-to-r from-[#fffaf5] via-[#f8f8fa] to-[#d8eafa] px-2 py-1.5 transition hover:border-[#f36c45] focus-visible:outline-2 focus-visible:outline-[#f36c45]">
            <Skyline code={code}/>
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white">
              {code ? <span className={`fi fi-${code} !h-full !w-full !bg-cover !bg-center`} /> : <Globe size={20} className="text-[#ed511d]"/>}
            </span>
            <span className="relative min-w-0 flex-1">
              <span className="block text-[14px] font-bold leading-tight text-[#121a32]">{exam.toUpperCase()} for {country.country}</span>
              <span className="mt-0.5 block text-[11px] leading-tight text-slate-600">{exam.toUpperCase()} Coaching for {country.country}</span>
            </span>
          </Link>;
        })}
        {!countryList.length && <p className="px-1 text-sm text-slate-500">No country pages are listed for this course.</p>}
      </div>
    </section>
  </div>;
}
