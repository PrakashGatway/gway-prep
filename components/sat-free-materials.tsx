"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import DOMPurify from "isomorphic-dompurify";
import {
  SAT_BOOKS,
  SAT_MATERIAL_CARDS,
  defaultSatBookFields,
  splitSatBookPages,
} from "@/app/lib/sat-book-data";
import { paginateSatBook } from "@/app/lib/sat-book-pagination";

export const BOOK_CSS = `
/* one timing for everything that moves */
.satb-row { --t: 1.4s; --ease: cubic-bezier(.45,.05,.25,1); --bw: min(58vw, 220px); display: grid; grid-template-columns: 1fr; gap: 40px 24px; }
@media (min-width: 640px) { .satb-row { --bw: min(21vw, 200px); grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px) { .satb-row { --bw: min(16.5vw, 210px); display: flex; justify-content: space-between; gap: 24px; } }
@media (max-width: 639px) { .satb-row { --bw: min(42vw, 220px); } }

.satb-card { display: flex; flex-direction: column; align-items: center; min-width: 0; }
.satb-btn { width: var(--bw); }
.satb-stage { display: flex; justify-content: center; align-self: stretch; }
.satb-slot { position: relative; width: var(--bw); aspect-ratio: 100 / 165; container-type: inline-size; perspective: 1400px; outline: none; }
.satb-book { position: absolute; top: 8cqw; left: 0; width: 100cqw; height: 149cqw; font-size: 6.4cqw; color: #222; text-align: left; transform-style: preserve-3d; transform: rotateX(3deg) rotateY(27deg); transition: transform var(--t) var(--ease); will-change: transform; --d: 11cqw; }
.satb-book > div { position: absolute; }
.satb-slot::before { content: ""; position: absolute; left: 3cqw; width: 97cqw; top: 153cqw; height: 9cqw; border-radius: 50%; background: rgba(0,0,0,.32); filter: blur(5cqw); transition: opacity var(--t) var(--ease); }
.satb-back { inset: 0; border-radius: 0 4px 4px 0; background: #d6d3cc; transform: translateZ(calc(var(--d) / -2)); box-shadow: 10px 12px 24px rgba(0,0,0,.2); }
.satb-spine { top: 0; left: calc(var(--d) / -2); width: var(--d); height: 100%; transform: rotateY(-90deg); background: linear-gradient(90deg, #aaa8a2, #fbfaf7 45%, #e4e2dc 70%, #bcbab4); }
.satb-fore { top: 3px; bottom: 3px; left: calc(100% - 3px - var(--d) / 2); width: var(--d); transform: rotateY(90deg);
  background: linear-gradient(90deg, rgba(0,0,0,.2), transparent 30%, transparent 70%, rgba(0,0,0,.2)), repeating-linear-gradient(90deg, #fbf8ef 0 1px, #d3ccba 1px 2px); }
.satb-page { top: 0; bottom: 0; left: 0; right: 3px; transform: translateZ(calc(var(--d) / 2 - 6px)); border-radius: 0 3px 3px 0;
  background: linear-gradient(90deg, rgba(0,0,0,.22), rgba(0,0,0,.06) 6%, rgba(255,255,255,.9) 14%, transparent 24%), #fbf8ef;
  box-shadow: 2px 1px 0 #e4decd, 4px 2px 0 #f6f2e6, 6px 3px 0 #cfc8b5; }
.satb-cover { inset: 0; transform-style: preserve-3d; transform-origin: left center; transform: translateZ(calc(var(--d) / 2)); transition: transform var(--t) var(--ease); will-change: transform; }
.satb-front, .satb-inside { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.satb-front { padding: 18% 10% 0; border-radius: 0 4px 4px 0; box-shadow: inset -1px 0 0 #fff, inset 0 1px 0 #fff, inset -2px -2px 3px rgba(0,0,0,.08);
  background: linear-gradient(90deg, rgba(0,0,0,.10) 0, rgba(255,255,255,.7) 2.5%, rgba(0,0,0,.14) 5%, rgba(255,255,255,.8) 7%, transparent 10%),
              linear-gradient(115deg, #fff 0, #fff 35%, #f1f0ed 70%, #e8e6e1 100%); }
.satb-inside { transform: rotateY(180deg); border-radius: 3px 0 0 3px;
  background: linear-gradient(270deg, rgba(0,0,0,.22), rgba(0,0,0,.06) 6%, rgba(255,255,255,.9) 14%, transparent 24%), #fbf8ef;
  box-shadow: -2px 1px 0 #e4decd, -4px 2px 0 #f6f2e6, -6px 3px 0 #cfc8b5, -8px 10px 20px rgba(0,0,0,.18); }
.satb-page, .satb-inside { padding: 1.3em 1.1em; overflow: hidden; }
.satb-page::after, .satb-inside::after { position: absolute; bottom: 1em; font-size: .8em; color: #999; }
.satb-inside::after { content: "1"; left: 1.4em; }
.satb-page::after { content: "2"; right: 1.4em; }
.satb-title { border-left: 3px solid #f36b43; padding-left: .35em; font-size: 1.9em; font-weight: 800; line-height: 1.2; }
.satb-title span, .satb-head { color: #f36b43; }
.satb-note { margin-top: 2.5em; border-top: 1px solid #bbb; padding-top: 1.2em; line-height: 1.6; }
.satb-head { font-size: 1.15em; font-weight: 700; line-height: 1.25; margin-bottom: .8em; }
.satb-item { margin-bottom: .7em; line-height: 1.25; }
.satb-item strong, .satb-item span { display: block; }
.satb-item span { margin-top: .15em; font-size: .9em; color: #666; }

/* open: full size, the page spread is centred in the card */
.satb-stage:hover .satb-book, .satb-slot:focus-visible .satb-book { transform: translateX(50%) rotateY(0deg); }
.satb-stage:hover .satb-cover, .satb-slot:focus-visible .satb-cover { transform: translateZ(calc(var(--d) / 2)) rotateY(-180deg); }
.satb-stage:hover .satb-slot::before, .satb-slot:focus-visible::before { opacity: 0; }
@media (hover: none) {
  .satb-slot:focus .satb-book { transform: translateX(50%) rotateY(0deg); }
  .satb-slot:focus .satb-cover { transform: translateZ(calc(var(--d) / 2)) rotateY(-180deg); }
  .satb-slot:focus::before { opacity: 0; }
}

/* on wide screens the open card grows and its neighbours slide aside */
@media (min-width: 1024px) {
  .satb-card { flex: none; width: var(--bw); transition: width var(--t) var(--ease); }
  .satb-card:has(.satb-stage:hover), .satb-card:has(.satb-slot:focus-visible) { width: calc(var(--bw) * 2); }
}
@media (min-width: 1024px) and (hover: none) {
  .satb-card:has(.satb-slot:focus) { width: calc(var(--bw) * 2); }
}

/* ===== outer look: lettered spine, cover layout, bottom shadow, wide button ===== */
.satb-row { --cw: calc(var(--bw) * 1.16); }
@media (min-width: 1024px) { .satb-row { gap: 16px; } }
.satb-book { --d: 17cqw; transform: rotateX(2deg) rotateY(36deg); }
.satb-spine { display: flex; align-items: center; justify-content: center; writing-mode: vertical-rl; white-space: nowrap; font-size: .98em; font-weight: 800; letter-spacing: .2em; color: #222; }
.satb-spine span { color: #f36b43; margin-bottom: .7em; }
.satb-front { padding: 20% 9% 0 15%; }
.satb-title { border-left-width: 2px; padding-left: .45em; }
.satb-note { margin-top: 4.2em; border-top: 1px dashed #c4c4c4; padding-top: 2em; font-size: .9em; font-weight: 500; }
.satb-slot::before { left: -7cqw; width: 106cqw; top: 154cqw; height: 7cqw; background: rgba(0,0,0,.55); filter: blur(4cqw); }
.satb-slot::after { content: ""; position: absolute; left: -3cqw; width: 98cqw; top: 156cqw; height: 3cqw; border-radius: 50%; background: rgba(0,0,0,.45); filter: blur(1.5cqw); transition: opacity var(--t) var(--ease); }
.satb-stage:hover .satb-slot::after, .satb-slot:focus-visible::after { opacity: 0; }
@media (hover: none) { .satb-slot:focus::after { opacity: 0; } }
.satb-btn { width: var(--cw); max-width: 100%; }
@media (max-width: 1023px) { .satb-btn { max-width: calc(var(--bw) * 1.3); } }
@media (min-width: 1024px) {
  .satb-card { width: var(--cw); }
}

/* bottom shadow: sits behind the book and follows the slope of its lower edge */
.satb-slot::before { z-index: -1; left: -4cqw; width: 108cqw; top: 150cqw; height: 13cqw; transform: rotate(-2.5deg); background: rgba(0,0,0,.24); filter: blur(5cqw); }
.satb-slot::after { z-index: -1; left: 3cqw; width: 94cqw; top: 154cqw; height: 5cqw; transform: rotate(-2.8deg); background: rgba(0,0,0,.42); filter: blur(1.8cqw); }

/* proportions and tilt taken from the reference: shorter book, level top, sloping bottom */
.satb-slot { width: calc(var(--bw) - 15px); aspect-ratio: 100 / 158; perspective: calc(var(--bw) * 9); perspective-origin: 50% calc(var(--bw) * .08); }
.satb-book { height: 140cqw; --d: 20cqw; transform: rotateY(24deg); }
.satb-front { padding-top: 22%; }
.satb-note { margin-top: 2.9em; padding-top: 2.5em; }
.satb-slot::before { left: -17cqw; width: 48cqw; top: 141cqw; height: 9cqw; transform: rotate(9deg); background: rgba(0,0,0,.34); filter: blur(3.5cqw); }
.satb-slot::after { left: 0; width: 94cqw; top: 145.4cqw; height: 3cqw; transform: rotate(-4.6deg); background: rgba(0,0,0,.55); filter: blur(1.2cqw); }
`;

function Page({ head, items }: { head: string; items: string[][] }) {
  return (
    <>
      <p className="satb-head">{head}</p>
      {items.map(([title, detail]) => (
        <p key={title} className="satb-item">
          <strong>{title}</strong>
          <span>{detail}</span>
        </p>
      ))}
    </>
  );
}

type BookContent = {
  name: string;
  title: string[];
  note: string;
  left: { head: string; items: string[][] };
  right: { head: string; items: string[][] };
  coverTitle?: string;
  spread?: { left: string; right: string };
};

export function ReferenceBook({
  book,
  exam,
  slotRef,
}: {
  book: BookContent;
  exam: string;
  slotRef?: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={slotRef}
      className="satb-slot"
      tabIndex={0}
      role="group"
      aria-label={book.coverTitle ? `${exam} ${book.coverTitle}` : book.name}
    >
      <div className="satb-book">
        <div className="satb-back" />
        <div className="satb-fore" />
        <div className="satb-spine">
          <span>{exam}</span> {book.coverTitle || book.title.join(" ")}
        </div>
        <div className={`satb-page ${book.spread ? "satb-spread" : ""}`}>
          {book.spread ? (
            <div dangerouslySetInnerHTML={{ __html: book.spread.right }} />
          ) : (
            <Page {...book.right} />
          )}
        </div>
        <div className="satb-cover">
          <div className="satb-front">
            <p className="satb-title">
              <span>{exam}</span>
              <br />
              {book.coverTitle || (
                <>
                  {book.title[0]}
                  <br />
                  {book.title[1]}
                </>
              )}
            </p>
            <p className="satb-note">{book.note}</p>
          </div>
          <div className={`satb-inside ${book.spread ? "satb-spread" : ""}`}>
            {book.spread ? (
              <div dangerouslySetInnerHTML={{ __html: book.spread.left }} />
            ) : (
              <Page {...book.left} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Book({ type, card }: { type: keyof typeof SAT_BOOKS; card: any }) {
  const defaults = defaultSatBookFields(type);
  const inside =
    typeof card.insideContent === "string"
      ? card.insideContent
      : defaults.insideContent;
  const html = DOMPurify.sanitize(inside);
  const slotRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [spread, setSpread] = useState(() => splitSatBookPages(html));

  useEffect(() => {
    const slot = slotRef.current;
    const measure = measureRef.current;
    const page = slot?.querySelector<HTMLElement>(".satb-page");
    if (!slot || !measure || !page) return;
    let active = true;
    const update = () => {
      if (!active || !page.offsetWidth || !page.offsetHeight) return;
      const style = window.getComputedStyle(page);
      Object.assign(measure.style, {
        width: `${page.offsetWidth}px`,
        height: `${page.offsetHeight}px`,
        boxSizing: "border-box",
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        lineHeight: style.lineHeight,
        letterSpacing: style.letterSpacing,
        paddingTop: style.paddingTop,
        paddingRight: style.paddingRight,
        paddingBottom: style.paddingBottom,
        paddingLeft: style.paddingLeft,
      });
      const pages = paginateSatBook(html, (fragment) => {
        measure.innerHTML = `<div>${fragment}</div>`;
        return measure.scrollHeight <= measure.clientHeight + 1;
      });
      setSpread((previous) =>
        previous.left === pages.left && previous.right === pages.right
          ? previous
          : pages,
      );
    };
    update();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(slot);
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update);
    return () => {
      active = false;
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [html]);

  return (
    <>
      <ReferenceBook
        slotRef={slotRef}
        exam="SAT"
        book={{
          ...SAT_BOOKS[type],
          coverTitle: card.coverTitle || defaults.coverTitle,
          note: card.coverDescription ?? defaults.coverDescription,
          spread,
        }}
      />
      <div
        ref={measureRef}
        className="satb-spread satb-measure"
        aria-hidden="true"
      />
    </>
  );
}

export default function SatFreeMaterials({ content }: { content?: any }) {
  const cards =
    Array.isArray(content?.cards) && content.cards.length
      ? content.cards
      : SAT_MATERIAL_CARDS;
  return (
    <section className="sat-free-materials overflow-visible bg-transparent pt-5 pb-8 lg:pt-8 lg:pb-12">
      <style
        dangerouslySetInnerHTML={{
          __html:
            BOOK_CSS +
            `
        .sat-free-materials .satb-spread { color: #111; font-size: .60em; line-height: 1.35; overflow: hidden; padding: 2.5em 1.8em 2.4em 3em; }
        .sat-free-materials .satb-measure { position: fixed; left: -100000px; top: 0; visibility: hidden; pointer-events: none; }
        .sat-free-materials .satb-spread * { color: #111 !important; }
        .sat-free-materials .satb-spread p { margin: 0 0 .65em; }
        .sat-free-materials .satb-spread h1, .sat-free-materials .satb-spread h2, .sat-free-materials .satb-spread h3, .sat-free-materials .satb-spread h4 { font-size: 1.12em; font-weight: 700; margin: 0 0 .65em; }
        .sat-free-materials .satb-spread ul { list-style: disc; padding-left: 1.3em; }
        .sat-free-materials .satb-spread ol { list-style: decimal; padding-left: 1.3em; }
      `,
        }}
      />
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
        <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#101010] md:text-[27px] lg:text-4xl">
          {content?.title || "Start preparing for the"}{" "}
          <span className="text-[#f36b43]">
            {content?.accentTitle || "SAT today, free"}
          </span>
        </h2>
        <div className="satb-row mt-5 lg:mt-7">
          {cards.map((card: any, index: number) => (
            <div key={index} className="satb-card">
              <div className="satb-stage">
                <Book
                  type={card.type === "syllabus" ? "syllabus" : "practice"}
                  card={card}
                />
              </div>
              <a
                href={
                  /^(\/(?!\/)|https?:\/\/)/i.test(card.url || "")
                    ? card.url
                    : card.type === "syllabus"
                      ? "/materials/sat-syllabus.pdf"
                      : "/materials/sat-practice.pdf"
                }
                download={
                  String(card.url || "").startsWith("/materials/")
                    ? true
                    : undefined
                }
                className="satb-btn mt-3 inline-flex min-h-11 items-center justify-center bg-[#fa6841] px-2 py-2 text-center text-sm leading-tight font-extrabold text-white transition hover:bg-[#dc5631] xl:text-base"
              >
                {card.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
