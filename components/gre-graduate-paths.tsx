import { GraduationCap, ChartNoAxesColumnIncreasing, BookOpen, Target, Route } from "lucide-react";
import CountryDescription from "./country-description";

const pathIcons = [GraduationCap, ChartNoAxesColumnIncreasing, BookOpen, Target];
const safeUrl = (value: unknown) => typeof value === "string" && /^(\/(?!\/)|https?:\/\/|#)/i.test(value) ? value : "";

export default function GreGraduatePaths({ content }: { content: any }) {
  return (
    <section className="bg-[#faede6] py-10 sm:py-14 lg:py-16" aria-labelledby="gre-paths-heading">
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
        <h2 id="gre-paths-heading" className="text-2xl font-bold leading-[1.18] tracking-[-0.035em] text-[#292532] sm:text-3xl lg:text-4xl xl:text-[42px]">{content.title}</h2>
        <CountryDescription value={content.description} className="mt-4 text-base leading-[1.6] text-[#5e5965] sm:text-lg" />
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {(content.items || []).map((path: any, index: number) => {
            const Icon = pathIcons[index] || Route;
            return (
              <article key={index} className="flex min-h-72 flex-col items-center rounded-[24px] border border-[#f2a68e] bg-white px-5 py-7 text-center transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_22px_#cc4f2c18] sm:px-6 sm:py-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center">
                  <Icon aria-hidden="true" strokeWidth={1.9} className="h-11 w-11 text-[#cc4f2c]" />
                </div>
                <h3 className="text-xl font-bold leading-tight text-[#292532] sm:text-2xl">{path.title}</h3>
                {path.value && <p className="mt-3 text-sm font-semibold text-[#cc4f2c] sm:text-base">{path.value}</p>}
                <CountryDescription value={path.description} className="mb-4 mt-3 text-base leading-[1.55] text-[#373440]" />
                <a href={safeUrl(path.url) || "#course-inquiry"} className="mt-auto inline-flex min-h-10 items-center justify-center rounded-full bg-[#e96540] px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-[#cc4f2c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc4f2c]">Plan My Score</a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
