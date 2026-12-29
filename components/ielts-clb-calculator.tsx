"use client";

import { useState } from "react";
import { Headphones, BookOpen, PenLine, Mic, Check } from "lucide-react";
import { calculateIeltsOverall } from "./calculator/ielts-score";

const skills = ["Listening", "Reading", "Writing", "Speaking"] as const;
const skillIcons = { Listening: Headphones, Reading: BookOpen, Writing: PenLine, Speaking: Mic };
const skillColors = { Listening: "#8d8b99", Reading: "#649bd1", Writing: "#e9a326", Speaking: "#858390" };
type Skill = typeof skills[number];
// IELTS General Training minimum bands, from IRCC's language-level table.
const thresholds: Record<Skill, number[]> = {
  Listening: [8.5, 8, 7.5, 6, 5.5, 5, 4.5],
  Reading: [8, 7, 6.5, 6, 5, 4, 3.5],
  Writing: [7.5, 7, 6.5, 6, 5.5, 5, 4],
  Speaking: [7.5, 7, 6.5, 6, 5.5, 5, 4],
};
const levels = [10, 9, 8, 7, 6, 5, 4];
const points: Record<number, number> = { 10: 34, 9: 31, 8: 23, 7: 17, 6: 9, 5: 6, 4: 6 };
const chartRows = [10, 9, 8, 7, 6, 5];
const bands = Array.from({ length: 19 }, (_, i) => i / 2);
const source = "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility/language-results.html";
const crsSource = "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html";

function level(skill: Skill, band: number) {
  const index = thresholds[skill].findIndex(minimum => band >= minimum);
  return index < 0 ? 0 : levels[index];
}

export default function IeltsClbCalculator({ content }: { content: any }) {
  const [scores, setScores] = useState<Record<Skill, number>>({ Listening: 6, Reading: 6, Writing: 6, Speaking: 6 });
  const results = skills.map(skill => ({ skill, clb: level(skill, scores[skill]), points: points[level(skill, scores[skill])] || 0 }));
  const total = results.reduce((sum, item) => sum + item.points, 0);
  const overallBand = calculateIeltsOverall(skills.map(skill => scores[skill]));
  const min = Math.min(...results.map(item => item.clb));
  const mockUrl = /^(\/(?!\/)|https?:\/\/)/i.test(content.mockUrl || "") ? content.mockUrl : "";
  return (
    <section id="clb-calculator" className="bg-[#f8f8f8] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-7xl px-3 md:px-0">
        <h2 className="max-w-3xl text-2xl font-bold leading-tight text-black sm:text-4xl">{content.title}</h2>
        <p className="mt-3 max-w-4xl text-base leading-relaxed text-[#171717]">{content.description}</p>
        <div className="mt-6 grid gap-7 rounded-[24px] border border-[#f36b43] px-5 py-6 sm:p-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <div>
            <h3 className="text-xl font-bold leading-tight text-[#151515] sm:text-2xl">Check Your IELTS Band Score and CLB Level</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5e6268]">Enter your IELTS General Training bands to see your CLB level and first-language CRS points. This is an estimate for an applicant without a spouse.</p>
            <div className="mt-4">
              {skills.map(skill => { const Icon = skillIcons[skill]; return <label key={skill} className="flex items-center justify-between gap-3 border-b border-gray-200 py-3 text-sm font-medium text-[#25334a] last:border-b-0">
                <Icon size={22} className="shrink-0" color={skillColors[skill]} />
                <span className="flex-1">{skill}</span>
                <select value={scores[skill]} onChange={e => setScores(prev => ({ ...prev, [skill]: Number(e.target.value) }))}
                  className="cursor-pointer rounded-md bg-transparent px-1 py-1 text-lg font-semibold text-[#dc0000] outline-offset-2">
                  {bands.map(band => <option key={band} value={band}>{band.toFixed(1)}</option>)}
                </select>
              </label>; })}
            </div>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {results.map(item => <div key={item.skill} className="rounded-xl bg-[#faede7] p-3 text-center">
                <p className="text-xs text-gray-700">{item.skill}</p>
                <p className="mt-1 text-2xl font-bold text-[#ef6045]">{scores[item.skill].toFixed(1)}</p>
                <p className="text-xs font-semibold text-[#17243a]">{item.clb ? `CLB ${item.clb}${item.clb === 10 ? "+" : ""}` : "Below CLB 4"}</p>
                <p className="text-xs text-gray-600">{item.points} points</p>
              </div>)}
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <div className="flex flex-1 items-center justify-between gap-3 rounded-xl bg-[#dc0000] p-4 text-white">
                <span className="text-sm">First-language CRS points</span><strong className="text-2xl">{total} <small className="text-xs">of 136</small></strong>
              </div>
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-[#e5f3e7] p-4 text-xs text-[#28623c]">
                <Check size={18} className="shrink-0 rounded-full bg-green-500 p-0.5 text-white" />
                {min >= 7 ? "All four skills meet CLB 7 or higher." : "One or more skills are below CLB 7."}
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-gray-600">IELTS overall band <strong className="text-[#dc0000]">{overallBand.toFixed(1)}</strong>. CRS language points are calculated separately for each skill using its CLB level, assuming no accompanying spouse. Other CRS factors and eligibility are assessed separately.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#course-inquiry" className="rounded-lg bg-[#f36b43] px-4 py-2 text-xs font-semibold text-white">Get a Free Score Review</a>
              {mockUrl && <a href={mockUrl} className="rounded-lg bg-[#30343a] px-4 py-2 text-xs font-semibold text-white">Start Free Mock Test</a>}
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-5 rounded-2xl border border-[#e7d8cf] bg-[#f7f2ef] p-4 lg:grid-cols-2">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[#263344]">
              <thead className="bg-[#30343a] text-white"><tr>{["CLB", ...skills].map(s => <th key={s} className="p-2">{s}</th>)}</tr></thead>
              <tbody>{chartRows.map(clb => <tr key={clb} className="border-b border-[#e7d8cf]">
                <th className="p-2">CLB {clb}{clb === 10 ? "+" : ""}</th>
                {skills.map(skill => <td key={skill} className="p-2">{thresholds[skill][levels.indexOf(clb)].toFixed(1)}</td>)}
              </tr>)}</tbody>
            </table>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#17243a]">What each CLB level earns you</h3>
            <p className="text-sm text-gray-600">First language, all four skills, without a spouse</p>
            {[7, 8, 9, 10].map(clb => <div key={clb} className="mt-3 flex items-center gap-3 text-sm font-semibold">
              <span className="w-14">CLB {clb}</span><div className="h-3 flex-1 rounded-full bg-[#e8d8cf]"><div className="h-full rounded-full bg-[#f36b43]" style={{ width: `${points[clb] / 34 * 100}%` }} /></div><span className="w-8">{points[clb] * 4}</span>
            </div>)}
          </div>
        </div>
        <h3 className="mt-6 text-xl font-bold text-[#17243a]">Minimum language level by Express Entry program</h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#30343a] text-white"><tr><th className="p-3">Program</th><th className="p-3">Minimum level</th><th className="p-3">IELTS General Training</th></tr></thead>
            <tbody>{[
              ["Federal Skilled Worker", "CLB 7 in all skills", "6.0 in each skill"],
              ["Canadian Experience Class · TEER 0–1", "CLB 7 in all skills", "6.0 in each skill"],
              ["Canadian Experience Class · TEER 2–3", "CLB 5 in all skills", "L 5.0, R 4.0, W 5.0, S 5.0"],
              ["Federal Skilled Trades", "CLB 5 L/S, CLB 4 R/W", "L 5.0, R 3.5, W 4.0, S 5.0"],
            ].map(row => <tr key={row[0]} className="border-b border-gray-200 even:bg-[#f7f2ef]">{row.map(cell => <td key={cell} className="p-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-gray-600">Requirements can change. Check <a className="underline" href={source}>IRCC’s language chart</a> and <a className="underline" href={crsSource}>CRS criteria</a>. This is not immigration advice.</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#30343a] p-5 text-white">
          <div><h3 className="text-xl font-bold">{content.ctaTitle}</h3><p className="mt-1 text-sm">{content.ctaDescription}</p></div>
          <div className="flex flex-wrap gap-2">
            {mockUrl && <a href={mockUrl} className="rounded-full bg-[#f36b43] px-4 py-2 text-sm font-semibold">Start Free Mock Test</a>}
            <a href="#course-inquiry" className="rounded-full border border-white px-4 py-2 text-sm font-semibold">Schedule a Call</a>
          </div>
        </div>
      </div>
    </section>
  );
}
