"use client";

import { useState } from "react";

const skills = ["Reading", "Listening", "Speaking", "Writing"];

export default function ToeflScorePlanner({ title, description }: { title: string; description: string }) {
  const [scores, setScores] = useState([4, 4, 4, 4]);
  const [target, setTarget] = useState(5);
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return <section className="bg-[#fafafa] py-10 lg:py-14">
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#6040a0]">Interactive score planner</p>
      <h2 className="text-2xl font-bold text-[#202c3b] sm:text-3xl lg:text-4xl">{title}</h2>
      <p className="mt-2 text-[#536170]">{description}</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#d7d5e0] bg-white p-5 sm:p-7">
          {skills.map((skill, index) => <label key={skill} className="mb-4 block font-semibold text-[#202c3b]">
            {skill}<span className="float-right text-[#6040a0]">{scores[index].toFixed(1)}</span>
            <input className="mt-2 w-full accent-[#6040a0]" type="range" min="1" max="6" step=".5" value={scores[index]}
              onChange={event => setScores(values => values.map((value, i) => i === index ? Number(event.target.value) : value))} />
          </label>)}
        </div>
        <div className="rounded-2xl bg-[#40266f] p-6 text-white">
          <p>Practice average</p><strong className="text-4xl">{average.toFixed(2)}</strong>
          <div className="my-4 h-3 overflow-hidden rounded-full bg-white/25"><div className="h-full rounded-full bg-[#c5aff1] transition-all" style={{ width: `${average / 6 * 100}%` }}/></div>
          <label className="block font-semibold">Target score <span className="float-right">{target.toFixed(1)}</span>
            <input type="range" min="1" max="6" step=".5" value={target} onChange={event => setTarget(Number(event.target.value))} className="mt-2 w-full accent-[#c5aff1]" />
          </label>
          <p className="mt-4" aria-live="polite">{target > average ? `Gap to target: ${(target - average).toFixed(2)}` : "Practice average meets your target."}</p>
          <p className="mt-3 text-sm text-white/75">Planning estimate only. Official scoring uses ETS procedures.</p>
        </div>
      </div>
    </div>
  </section>;
}
