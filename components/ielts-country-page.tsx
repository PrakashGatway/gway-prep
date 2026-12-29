import CourseCountryHero from "./course-country-hero";
import CountryStudentStories from "./country-student-stories-data";
import CountryStudentResults from "./country-student-results";
import CountryAchieversTicker from "./country-achievers-ticker";
import CountryFeeEnquiry from "./country-fee-enquiry";
import SatCountryPlans from "./sat-country-plans";
import IeltsCountryScoreCalculator from "./ielts-country-score-calculator";
import { Consultants } from "./destinations-consultants";
import RecentBlogsSlider from "@/app/(main)/events/recent-blogs-slider";

function PathwayIcon({ index }: { index: number }) {
  const shapes = [
    <g key="passport">
      <rect x="11" y="7" width="23" height="32" rx="3" />
      <circle cx="22.5" cy="19" r="6" />
      <path d="M16.5 19h12m-6-6c-5 5-5 8 0 12m0-12c5 5 5 8 0 12M16 31h11" />
      <path d="m32 31 8-5 2 1-5 6 4 3-2 1-6-2-4 4-2-1 3-6" stroke="#f36b43" />
    </g>,
    <g key="case">
      <rect x="5" y="15" width="38" height="23" rx="3" />
      <path d="M17 15V9h14v6M5 24q19 7 38 0" />
      <rect x="21" y="23" width="6" height="6" rx="1" stroke="#f36b43" />
    </g>,
    <g key="tools">
      <path d="m10 38 17-18 4 4-18 17z" stroke="#f36b43" />
      <path d="M28 20c-3-7 0-13 7-15l-4 8 5 4 7-5c-1 8-7 12-14 10M11 7l6 3 2 7 19 19-4 4-20-20-6-3-3-6z" />
    </g>,
    <g key="pin">
      <path d="M24 35s-13-12-13-21a13 13 0 0 1 26 0c0 9-13 21-13 21z" />
      <path
        d="m24 9 2 5 5-1-3 4 2 4-5-1-1 5-1-5-5 1 2-4-3-4 5 1z"
        fill="#f36b43"
        stroke="#f36b43"
      />
      <path d="M14 33c-12 5-5 10 10 10s22-5 10-10" stroke="#f36b43" />
    </g>,
  ];
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="h-11 w-11"
      fill="none"
      stroke="#424b50"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes[index % shapes.length]}
    </svg>
  );
}
const validLink = (url: unknown) =>
  typeof url === "string" && /^(\/(?!\/)|https?:\/\/|#[\w-]+)/i.test(url)
    ? url
    : "";
const pathwayCards = [
  {
    title: "Express Entry: Federal Skilled Worker",
    label: "Minimum CLB 7",
    description:
      "6.0 in each IELTS General Training skill. Aim for CLB 9 to rank higher in the pool.",
  },
  {
    title: "Canadian Experience Class",
    label: "Minimum CLB 7",
    description:
      "CLB 7 for TEER 0 or 1 jobs and CLB 5 for TEER 2 or 3 jobs. For work permit holders with Canadian experience.",
  },
  {
    title: "Federal Skilled Trades",
    label: "Minimum CLB 5 / 4",
    description:
      "CLB 5 in listening and speaking, and CLB 4 in reading and writing.",
  },
  {
    title: "Provincial Nominee Program",
    label: "Requirements vary",
    description:
      "Language requirements depend on the province and stream. Check the rules for your chosen pathway.",
  },
];

export default function IeltsCountryPage({ page, achievers }: { page: any; achievers?: { data: any[] } }) {
  const sections = page.sections || {};
  const info = sections["country-info"]?.fields || {};
  const hero = sections.hero?.fields || {};
  const highlights = sections.highlights?.fields?.items || [];
  const why = sections["ielts-why"]?.fields;
  const routes = sections["ielts-routes"]?.fields;
  const clb = sections["ielts-clb"]?.fields;
  const stories = sections["student-stories"]?.fields;
  const scorecards = sections["ielts-scorecards"]?.fields;
  const fee = sections["fee-enquiry"]?.fields;
  const faq = sections["country-faq"]?.fields;
  return (
    <div className="ielts-country-page">
      <CourseCountryHero
        course="IELTS"
        country={info.country || ""}
        flag={String(info.flag || "").split(" ")[0]}
        content={hero}
        variant="ielts"
        mockUrl={validLink(clb?.mockUrl)}
      />
      {highlights.length > 0 && (
        <section className="bg-gradient-to-r from-[#343434] to-[#101010] text-white">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-2 px-4 lg:px-2 md:grid-cols-5">
            {highlights.map((item: any, i: number) => (
              <div
                key={i}
                className="my-3 flex items-center justify-center border-r border-white/50 px-3 py-3 text-center text-sm last:border-0"
              >
                {item.title}
              </div>
            ))}
          </div>
        </section>
      )}
      {why && (
        <section className="bg-[#f8f8f8] py-10 sm:py-14 lg:py-[72px]">
          <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
            <h2 className="max-w-3xl text-2xl font-bold leading-tight text-black sm:text-4xl">
              {why.title}{" "}
              <span className="text-[#dc0000]">{why.accentTitle}</span>{" "}
              {why.titleAfter}
            </h2>
            <p className="mt-5 max-w-5xl text-base leading-[1.65] text-[#171717] sm:text-lg">
              {why.description}
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
              {(why.items || []).map((item: any, i: number) => (
                <article
                  key={i}
                  className="rounded-[20px] border border-[#f4cccc] border-l-[6px] border-l-[#dc0000] bg-[#faeeee] px-6 py-5 sm:px-7 sm:py-6"
                >
                  <h3 className="text-2xl font-bold leading-tight text-[#dc0000] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#171717]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4 sm:gap-8">
                <a
                href="#ielts-score-calculator"
                  className="rounded-full bg-[#dc0000] px-5 py-2 text-sm font-semibold text-white"
                >
                  View IELTS Band Levels
                </a>
              <a
                href="#course-inquiry"
                className="rounded-full border border-gray-500 px-5 py-2 text-sm font-semibold text-gray-800"
              >
                Get a Free Score Review
              </a>
            </div>
          </div>
        </section>
      )}
      {routes && (
        <section className="bg-[#f8eee8] py-10 sm:py-12">
          <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
            <h2 className="text-2xl font-bold leading-tight text-[#101010] sm:text-[32px]">
              {routes.title}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-[#171717]">
              {routes.description}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {(Array.isArray(routes.items) && routes.items.length >= 4
                ? routes.items
                : pathwayCards.map((item, i) =>
                    routes.items?.[i] ? { ...item, ...routes.items[i] } : item,
                  )
              ).map((item: any, i: number) => {
                return (
                  <article
                    key={i}
                    style={{
                      border: "1.6px solid #f36b43",
                      backgroundColor: "#fafafa",
                    }}
                    className="flex flex-col items-center rounded-3xl px-4 py-5 text-center sm:px-5"
                  >
                    <PathwayIcon index={i} />
                    <h3 className="mt-3 text-lg font-bold leading-[1.3] text-[#101010]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base font-medium text-[#f36b43]">
                      {item.label}
                    </p>
                    <p className="mb-4 mt-2 text-base leading-[1.5] text-[#333333]">
                      {item.description}
                    </p>
                    <a
                      href="#course-inquiry"
                      className={`mt-auto rounded-[999px] px-5 py-2 text-sm font-medium leading-tight text-white ${i === 0 ? "bg-[#f36b43]" : "bg-[#404040]"}`}
                    >
                      Plan My Score
                    </a>
                  </article>
                );
              })}
            </div>
            {routes.note && (
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-800">
                {routes.note}
              </p>
            )}
          </div>
        </section>
      )}
      <IeltsCountryScoreCalculator mockUrl={clb?.mockUrl} />
      {stories && <CountryStudentStories content={stories} />}
      {scorecards && (
          <CountryStudentResults
            content={{
              title: scorecards.title || `IELTS results from students in ${info.country || ""}`.trim(),
            }}
          />
        )}
      <CountryAchieversTicker data={achievers} exam="IELTS" />
      {fee && (
        <CountryFeeEnquiry
          content={fee}
          course="IELTS"
          flag={String(info.flag || "").split(" ")[0]}
        />
      )}
      <SatCountryPlans
        exam="IELTS"
        content={{ title: "Explore our", accentTitle: "IELTS courses" }}
      />
      <RecentBlogsSlider category="IELTS" countryLayout />
      {faq && Array.isArray(faq.items) && faq.items.length > 0 && (
        <Consultants countryLayout
          data={{
            fields: {
              title: [faq.title, faq.accentTitle].filter(Boolean).join("||"),
              items: faq.items,
            },
          }}
        />
      )}
      <style>{`.ielts-country-page a.rounded-full, .ielts-country-page button.rounded-full { border-radius: 0.5rem; }`}</style>
    </div>
  );
}
