"use client";

import { useState, type ReactNode } from "react";

export default function SatBookPreview({ syllabus, cover }: { syllabus: boolean; cover: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  const page = "absolute inset-0 overflow-hidden rounded-sm bg-[#fffdf8] px-[10%] py-[12%] text-left text-[clamp(8px,1vw,12px)] leading-snug text-neutral-900 [backface-visibility:hidden]";
  const motion = "transition-transform duration-[2600ms] ease-[cubic-bezier(.6,.05,.25,1)] motion-reduce:transition-none";

  return (
    <button
      type="button"
      aria-label={syllabus ? "Preview SAT syllabus" : "Preview SAT practice material"}
      aria-expanded={open}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onClick={() => setPinned(value => !value)}
      onBlur={() => setPinned(false)}
      onKeyDown={event => { if (event.key === "Escape") { setHovered(false); setPinned(false); } }}
      className={`relative block aspect-[4/5] w-full max-w-[200px] cursor-pointer rounded-sm [perspective:1800px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f36b43] ${open ? "z-10" : ""}`}
    >
      <span className={`pointer-events-none absolute inset-y-[12%] left-[26%] w-[48%] [transform-style:preserve-3d] ${motion} ${open ? "[transform:translateX(50%)_rotateY(0deg)]" : "[transform:rotateY(28deg)]"}`}>
        <span aria-hidden="true" className="absolute inset-0 rounded-sm bg-neutral-300 shadow-lg [transform:translateZ(-5px)]" />
        <span aria-hidden="true" className="absolute inset-y-0 -left-[5px] w-[10px] bg-gradient-to-r from-neutral-400 via-neutral-100 to-neutral-300 [transform:rotateY(-90deg)]" />
        <span aria-hidden="true" className="absolute inset-y-0 -right-[5px] w-[10px] [background:repeating-linear-gradient(90deg,#fffdf8_0_2px,#d8d3ca_2px_3px)] [transform:rotateY(90deg)]" />
        <span className={`${page} shadow-[inset_10px_0_15px_-12px_#554d44] [transform:translateZ(4px)]`} aria-hidden={!open}>
        <strong className="mb-2 block text-[#a4371d]">{syllabus ? "SAT syllabus" : "Try these"}</strong>
        {syllabus ? <>Reading and Writing<br /><br />Algebra and Advanced Math<br /><br />Data Analysis and Geometry</> : <>Solve 3x + 7 = 22.<br /><br />What is the area of a rectangle 4 units wide and 9 units long?</>}
      </span>
      <span className={`absolute inset-0 origin-left [transform-style:preserve-3d] ${motion} ${open ? "[transform:translateZ(5px)_rotateY(-180deg)]" : "[transform:translateZ(5px)]"}`}>
        <span className="absolute inset-0 flex items-center justify-center rounded-sm bg-[#f5f5f5] [backface-visibility:hidden]" aria-hidden="true">{cover}</span>
        <span className={`${page} shadow-[inset_-10px_0_15px_-12px_#554d44] [transform:rotateY(180deg)]`} aria-hidden={!open}>
          <strong className="mb-2 block text-[#a4371d]">Study guide</strong>
          Start with a diagnostic.<br /><br />Practise in timed sets and review the questions you missed.
        </span>
      </span>
      </span>
    </button>
  );
}
