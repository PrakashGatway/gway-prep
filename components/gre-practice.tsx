"use client";
import { useState } from "react";
export default function GrePractice() {
 const [choice,setChoice]=useState<number|null>(null);
 const [checked,setChecked]=useState(false);
 return <div id="gre-practice" className="scroll-mt-24">
  <details className="rounded-xl bg-white p-4 text-[#242033]">
   <summary className="cursor-pointer font-bold text-[#621052]">Try GRE Practice</summary>
   <p className="mt-3">Quantitative practice · If 3x + 5 = 20, what is x?</p>
   <div className="mt-3 flex gap-3">{[4,5,6].map(n=><button key={n} type="button" onClick={()=>{setChoice(n);setChecked(false)}} className={`rounded-lg border px-4 py-2 ${choice===n?"border-[#621052] bg-[#eee0f5]":"border-[#dfcce8]"}`}>{n}</button>)}</div>
   <button type="button" disabled={choice===null} onClick={()=>setChecked(true)} className="mt-3 rounded-lg bg-[#621052] px-4 py-2 font-bold text-white disabled:opacity-50">Check answer</button>
   {checked && <p role="status" className="mt-2">{choice===5?"Correct! 3x = 15, so x = 5.":"Try again. Subtract 5 from both sides, then divide by 3."}</p>}
  </details>
 </div>;
}
