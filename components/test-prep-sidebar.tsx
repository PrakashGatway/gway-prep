"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, GraduationCap, MessageCircle } from "lucide-react";

type Item = { name?: string; slug?: string; img?: string };

const order = ["pte", "gmat", "ielts", "sat", "gre", "toefl", "duolingo", "spoken-english"];

function keyOf(item: Item) {
  const slug = String(item.slug || "").replace(/^https?:\/\/[^/]+/i, "").replace(/^\/+/, "").split("/")[0].toLowerCase();
  return order.find(key => slug === key || slug.startsWith(`${key}-`)) ||
    order.find(key => String(item.name || "").toLowerCase().includes(key)) || slug;
}

function ExamMark({ item }: { item: Item }) {
  const key = keyOf(item);
  return (
    <span className="flex h-7 w-11 shrink-0 items-center justify-center text-[#F36D45]" aria-hidden="true">
      {item.img ? (
        <Image src={item.img} alt="" width={28} height={28} className="object-contain" />
      ) : key === "spoken-english" ? (
        <MessageCircle size={21} />
      ) : (
        <GraduationCap size={21} />
      )}
    </span>
  );
}

export default function TestPrepSidebar({ items, active, onSelect, onNavigate, href, variant = "test-prep" }: {
  items: Item[]; active: string | null; onSelect: (slug: string) => void;
  onNavigate: () => void; href: (slug: string) => string; variant?: "test-prep" | "exam-details";
}) {
  const sorted = [...items].sort((a, b) => {
    const index = (item: Item) => { const i = order.indexOf(keyOf(item)); return i < 0 ? order.length : i; };
    return index(a) - index(b);
  });
  return (
    <aside aria-label={variant === "exam-details" ? "Exam details categories" : "Test preparation categories"} className={`flex w-[310px] shrink-0 flex-col overflow-y-auto overscroll-y-contain border-r border-slate-200 bg-[#faf9fa] p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${variant === "exam-details" ? "h-auto max-h-[min(76vh,550px)]" : "h-full"}`}>
      <nav className="space-y-0.5" aria-label={variant === "exam-details" ? "Exam details" : "Exam courses"}>
        {sorted.map(item => {
          const key = keyOf(item);
          const selected = active === item.slug;
          const label = key === "spoken-english" ? "Spoken English" : item.name || key.toUpperCase();
          return (
            <Link key={item.slug} href={href(item.slug || "")}
              onMouseEnter={() => onSelect(item.slug || "")}
              onFocus={() => onSelect(item.slug || "")} onClick={onNavigate}
              className={`flex min-h-11 items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-[14px] font-bold leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#ed521e] ${selected ? "bg-[#fbe7df] text-[#e84619]" : "text-[#121a32] hover:bg-orange-50"}`}>
              <ExamMark item={item} />
              <span className="min-w-0 flex-1 whitespace-nowrap">{label}</span>
              <ChevronRight aria-hidden="true" size={16} className={`shrink-0 ${selected ? "text-[#e84619]" : "text-slate-400"}`} />
            </Link>
          );
        })}
      </nav>
      <div className="relative mt-4 min-h-[122px] shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#fce8d3] to-[#fae8d8] px-4 pb-4 pt-5 text-[#111a32]">
        <svg viewBox="0 0 250 125" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <path d="M126 125 C166 125 193 86 250 84 V125Z" fill="#f9c28e" />
          <path d="M170 125 C199 123 217 101 250 100 V125Z" fill="#f7b579" />
          <path d="M100 29 Q139 2 189 24" fill="none" stroke="#efa33b" strokeWidth="1.5" />
          <g transform="translate(186 12) rotate(17 24 20)">
            <path d="M0 14 25 3 50 14 25 26Z" fill="#34414b" />
            <path d="M10 20v9q15 12 30 0v-9l-15 7Z" fill="#1d2934" />
            <path d="M46 16v18" stroke="#e9a226" strokeWidth="2" />
            <path d="m46 32-4 8h8Z" fill="#e9a226" />
          </g>
        </svg>
        <p className="relative mt-4 max-w-[155px] text-[15px] font-extrabold leading-[1.2]">{variant === "exam-details" ? "Explore Exam Details" : "Expert Coaching for Global Success"}</p>
        <p className="relative mt-2 max-w-[185px] text-[12px] leading-[1.4] text-slate-700">{variant === "exam-details" ? "Find test formats, dates and requirements for your exam." : "Prepare with top mentors, real practice & proven strategies."}</p>
      </div>
    </aside>
  );
}
