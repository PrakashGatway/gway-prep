"use client";
import { useState } from "react";
import GrePractice from "./gre-practice";

export default function GreScorePlanner({ content }: { content: any }) {
  const defaults = [155,160,4,320];
  const [scores,setScores] = useState(defaults);
  const labels = ["Verbal","Quantitative","Analytical Writing","Combined target"];
  const ranges = [[130,170,1],[130,170,1],[0,6,0.5],[260,340,1]];
  const total = scores[0]+scores[1], gap = scores[3]-total;
  return <section id="score-planner" className="bg-[#f8f2fb] py-12 lg:py-16">
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <p className="text-xs font-extrabold uppercase tracking-widest text-[#82449b]">Interactive score planner</p>
      <h2 className="mt-2 text-2xl font-bold text-[#242033] sm:text-3xl lg:text-4xl">{content.title || "Check your GRE score and target gap"}</h2>
      <p className="mt-2 text-[#60596a]">{content.description || "Move the sliders to explore your combined Verbal and Quant score. Writing stays on its own 0–6 scale."}</p>
      <div className="mt-6 grid gap-8 rounded-3xl border border-[#dfcce8] bg-white p-5 sm:p-8 lg:grid-cols-[1fr_1.3fr]">
        <div><h3 className="text-xl font-bold text-[#242033]">Enter your practice scores</h3>
          {labels.map((label,i)=><label key={label} className="mt-5 block"><span className="flex justify-between font-semibold">{label}<output className="text-xl text-[#621052]">{i===2?scores[i].toFixed(1):scores[i]}</output></span>
          <input type="range" className="mt-2 w-full accent-[#82449b]" min={ranges[i][0]} max={ranges[i][1]} step={ranges[i][2]} value={scores[i]} onChange={e=>setScores(old=>old.map((v,j)=>j===i?Number(e.target.value):v))}/></label>)}
        </div>
        <div className="rounded-2xl bg-[#f8f2fb] p-5">
          <div className="mx-auto max-w-64">
            <svg viewBox="0 0 220 145" role="img" aria-label={total+" combined score out of 340"}>
              <path d="M20 110 A90 90 0 0 1 200 110" fill="none" stroke="#dfcce8" strokeWidth="18" strokeLinecap="round"/>
              <path d="M20 110 A90 90 0 0 1 200 110" pathLength="100" fill="none" stroke="#82449b" strokeWidth="18" strokeLinecap="round" strokeDasharray={((total-260)/80*100)+" 100"}/>
              <text x="110" y="92" textAnchor="middle" fontSize="36" fontWeight="bold" fill="#621052">{total}</text>
              <text x="110" y="111" textAnchor="middle" fontSize="12" fill="#60596a">V + Q combined</text>
              <text x="14" y="140" fontSize="12" fill="#60596a">260</text><text x="180" y="140" fontSize="12" fill="#60596a">340</text>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3">{[["Target gap",gap>0?gap+" points":"Target reached"],["Writing score",scores[2].toFixed(1)+" / 6"]].map(([a,b])=><div key={a} className="rounded-xl bg-white p-3"><p className="text-sm text-[#60596a]">{a}</p><strong className="text-xl text-[#621052]">{b}</strong></div>)}</div>
          <a href="#course-inquiry" className="mt-4 inline-block rounded-lg bg-[#621052] px-4 py-2 font-semibold text-white">Review My Score</a>
        </div>
        <p className="text-sm text-[#60596a] lg:col-span-2">Planning estimate only. The combined figure is the sum of Verbal and Quantitative scores. ETS reports three separate measures. Admission requirements vary by university.</p>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#30243b] p-6 text-white"><div><h3 className="font-bold">Need help closing your score gap?</h3><p className="text-sm">Try a sample question or discuss your preparation plan.</p></div><a href="#course-inquiry" className="rounded-lg bg-[#ef6744] px-4 py-2 font-bold">Schedule a Call</a></div><div className="mt-4"><GrePractice/></div>
    </div>
  </section>;
}
