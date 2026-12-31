"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AudioLines, BookOpen, Calculator, ChartColumn, ChevronRight, ClipboardList,
  GraduationCap, Headphones, Laptop, PencilRuler,
} from "lucide-react";

type Resource = { name?: string; slug?: string; description?: string; img?: string | null };

const tools = [
  { key: "ielts", icon: Headphones, description: "Estimate your IELTS band score quickly." },
  { key: "pte", icon: AudioLines, description: "Check your expected PTE score in seconds." },
  { key: "det", icon: Laptop, description: "Get your estimated Duolingo score instantly." },
  { key: "toefl", icon: GraduationCap, description: "Convert your performance to a TOEFL score." },
  { key: "gmat", icon: ChartColumn, description: "Estimate your GMAT score from your results." },
  { key: "gre", icon: ClipboardList, description: "See your estimated GRE score right away." },
  { key: "sat", icon: PencilRuler, description: "Estimate your SAT score with ease." },
  { key: "guide", icon: BookOpen, description: "Articles, study plans and exam tips." },
];

function toolIndex(resource: Resource) {
  const name = `${resource.name || ""} ${resource.slug || ""}`.toLowerCase();
  if (/duolingo/.test(name)) return 2;
  const index = tools.findIndex(({ key }) => name.includes(key));
  return index;
}

export default function ResourcesDropdown({ resources, href, isActive, onNavigate }: {
  resources: Resource[];
  href: (slug: string) => string;
  isActive: (slug: string) => boolean;
  onNavigate: () => void;
}) {
  const sorted = [...resources].sort((a, b) => (toolIndex(a) < 0 ? 99 : toolIndex(a)) - (toolIndex(b) < 0 ? 99 : toolIndex(b)));
  return (
    <div className="grid w-full gap-4 p-4 lg:grid-cols-[minmax(200px,24%)_minmax(0,1fr)] lg:gap-5">
      <div className="relative flex min-h-[230px] flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-[#f07858] via-[#cf553c] to-[#ab402d] px-5 pb-3 pt-6 text-white lg:min-h-[310px]">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-80 rounded-[50%] bg-white/10" />
        <h2 className="relative max-w-[240px] text-[clamp(22px,2.1vw,34px)] font-extrabold leading-[1.08] tracking-tight">Find the right study tool</h2>
        <p className="relative mt-3 max-w-[240px] text-sm font-medium leading-relaxed text-white/95 lg:text-base">Calculators, guides and practical help for your next exam.</p>
        <div className="relative mt-auto flex min-h-0 items-end justify-center pt-3">
          <Image src="/images/study-tools-illustration.webp" alt="" width={640} height={427} sizes="(min-width: 1024px) 260px, 220px" className="h-auto w-full max-w-[260px] object-contain" />
        </div>
      </div>
      <div className="grid content-center gap-2.5 sm:grid-cols-2 lg:gap-3">
        {sorted.map((resource, index) => {
          const tool = tools[toolIndex(resource)];
          const Icon = tool?.icon || Calculator;
          const slug = resource.slug || "";
          if (!slug || !resource.name) return null;
          const active = isActive(slug);
          return (
            <Link key={`${slug}-${index}`} href={href(slug)} onClick={onNavigate}
              className={`group flex min-h-[68px] items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef6544] ${active ? "border-[#ef6544] bg-[#fbe9e2]" : "border-slate-200 bg-white hover:border-[#ef6544] hover:bg-[#fdf0eb]"}`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fbe8dd] text-[#df5635]">
                {resource.img ? <Image src={resource.img} alt="" width={26} height={26} className="object-contain" /> : <Icon size={25} strokeWidth={2} aria-hidden="true" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-bold leading-5 text-[#111a32]">{resource.name}</span>
                <span className="mt-0.5 block text-[13px] leading-[1.35] text-slate-600">{resource.description || tool?.description || "Explore this study resource."}</span>
              </span>
              <ChevronRight size={19} aria-hidden="true" className="shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-[#df5635]" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
