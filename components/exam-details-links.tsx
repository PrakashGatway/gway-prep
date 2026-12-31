"use client";

import Link from "next/link";
import Image from "next/image";
import { BookOpen, CalendarDays, Calculator, ClipboardCheck, FileText, ListChecks, SlidersHorizontal } from "lucide-react";

type ExamLink = { name?: string; slug?: string; img?: string | null; description?: string; sublink?: ExamLink[] };

function resourceIcon(link: ExamLink) {
  const text = `${link.name || ""} ${link.slug || ""}`.toLowerCase();
  if (/calculator|calculate/.test(text)) return Calculator;
  if (/date|schedule|calendar/.test(text)) return CalendarDays;
  if (/eligib|requirement|accept/.test(text)) return ClipboardCheck;
  if (/syllabus|content|topic/.test(text)) return BookOpen;
  if (/pattern|format|section/.test(text)) return ListChecks;
  if (/score|band|result/.test(text)) return SlidersHorizontal;
  return FileText;
}

export default function ExamDetailsLinks({ exam, href, onNavigate }: {
  exam: ExamLink; href: (slug: string) => string; onNavigate: () => void;
}) {
  const links = exam.sublink?.length ? exam.sublink : [exam];
  return <section aria-label="Exam resources" tabIndex={0}
    className="h-full min-h-0 overflow-y-auto overscroll-y-contain p-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-[#f36c45]">
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <ListChecks size={20} className="shrink-0 text-[#ed511d]" />
        <h2 className="text-base font-bold leading-tight text-[#121a32]">{exam.name || "Exam details"}</h2>
      </div>
      {exam.sublink?.length ? <Link href={href(exam.slug || "")} onClick={onNavigate}
        className="shrink-0 text-sm font-semibold text-[#d94716] hover:underline focus-visible:outline-2 focus-visible:outline-[#f36c45]">View overview</Link> : null}
    </div>
    <div className="grid grid-cols-2 gap-2.5">
      {links.map(link => {
        const Icon = resourceIcon(link);
        return <Link key={link.slug} href={href(link.slug || "")} onClick={onNavigate}
          className="group flex min-h-[66px] items-center gap-2.5 rounded-xl border border-slate-200 bg-[#faf9fa] px-3 py-2 transition-colors hover:border-[#f36c45] hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-[#f36c45]">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center text-[#ed511d]">
            {link.img ? <Image src={link.img} alt="" width={28} height={28} className="object-contain" /> : <Icon size={22} strokeWidth={1.7} />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] font-semibold leading-tight text-[#121a32] group-hover:text-[#d94716]">{link.name}</span>
            {link.description && <span className="mt-1 block line-clamp-2 text-xs leading-4 text-slate-600">{link.description}</span>}
          </span>
        </Link>;
      })}
    </div>
  </section>;
}
