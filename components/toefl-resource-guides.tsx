"use client";

import { useRef, useState } from "react";
import { BOOK_CSS, ReferenceBook } from "./sat-free-materials";

const guides = [
  { name: "Reading", tip: "Skim the passage for its main idea, then locate evidence for each answer.", question: "The campus garden provides a quiet place for students to study. What is one purpose of the garden?", answers: ["A study space", "A sports arena", "A laboratory"], correct: 0 },
  { name: "Listening", tip: "Note the main point and supporting details as you listen.", question: "The seminar will take place in room twenty-four on Monday. Where is the seminar?", answers: ["Room 12", "Room 24", "Room 40"], correct: 1 },
  { name: "Speaking", tip: "Practise a clear answer with a reason and an example.", question: "Which response gives a clear reason?", answers: ["I prefer libraries because they are quiet.", "Libraries, maybe.", "There are places."], correct: 0 },
  { name: "Writing", tip: "Use a clear opening and organise your supporting ideas.", question: "Which opening suits a formal email to a professor?", answers: ["Hey buddy, send it now.", "Dear Professor, I am writing to ask about the seminar.", "Give me the notes."], correct: 1 },
];

export default function ToeflResourceGuides({ title, description }: { title: string; description: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const guide = guides[selected];
  return <section className="toefl-books overflow-visible bg-[#f0eafa] py-10 lg:py-14">
    <style dangerouslySetInnerHTML={{ __html: BOOK_CSS + `
      .toefl-books .satb-title { border-left-color: #6040a0; }
      .toefl-books .satb-title span, .toefl-books .satb-head, .toefl-books .satb-spine span { color: #6040a0; }
    ` }} />
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#6040a0]">Free study resources</p>
      <h2 className="text-2xl font-bold text-[#202c3b] sm:text-3xl lg:text-4xl">{title}</h2>
      <p className="mt-2 text-[#536170]">{description}</p>
      <div className="satb-row mt-6">
        {guides.map((item, index) => <div key={item.name} className="satb-card">
          <div className="satb-stage">
            <ReferenceBook exam="TOEFL" book={{
              name: `Interactive TOEFL ${item.name} guide`, title: [item.name.toUpperCase(), "GUIDE"], note: item.tip,
              left: { head: `${item.name} practice`, items: [["Strategy", item.tip]] },
              right: { head: "Try a question", items: [["Practice", item.question], ["Answer", "Open the guide to check your answer."]] },
            }} />
          </div>
          <button type="button" onClick={() => { setSelected(index); setAnswer(null); dialog.current?.showModal(); }}
            className="satb-btn mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#6040a0] px-3 py-2 text-center text-sm font-bold text-white transition hover:bg-[#493080]">
            Open {item.name} guide
          </button>
        </div>)}
      </div>
      <dialog ref={dialog} className="fixed inset-0 m-auto w-[min(92vw,540px)] rounded-2xl bg-white p-6 text-[#202c3b] shadow-xl backdrop:bg-black/50">
        <div className="flex items-center justify-between gap-4"><h3 className="text-xl font-bold text-[#6040a0]">{guide.name} guide</h3>
          <button type="button" onClick={() => dialog.current?.close()} className="rounded-full px-3 py-1 font-bold" aria-label="Close guide">×</button></div>
        <p className="mt-3">{guide.tip}</p><p className="mt-4 font-semibold">{guide.question}</p>
        <div className="mt-3 grid gap-2">{guide.answers.map((option, index) => <button key={option} type="button" onClick={() => setAnswer(index)}
          className="rounded-lg border border-[#d3c6e9] p-2 text-left hover:bg-[#f0eafa]">{option}</button>)}</div>
        {answer !== null && <p className="mt-3 font-semibold text-[#6040a0]" role="status">{answer === guide.correct ? "Correct." : "Try again."}</p>}
      </dialog>
    </div>
  </section>;
}
