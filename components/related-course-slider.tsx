"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CourseCard from "./course-card";
import PopupModal from "./popupModel";
import type { CatalogCourse } from "./course-catalog";

export default function RelatedCourseSlider({ courses, categoryName, embedded = false, kind = "courses" }: {
  courses: CatalogCourse[];
  categoryName?: string;
  embedded?: boolean;
  kind?: "courses" | "test-series";
}) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointerId: number; x: number; scrollLeft: number; moved: boolean; lastX: number; lastTime: number; velocity: number } | null>(null);
  const momentum = useRef<number | null>(null);
  const slideFrame = useRef<number | null>(null);
  const paused = useRef({ hover: false, focus: false, until: 0 });
  useEffect(() => () => { if (momentum.current !== null) cancelAnimationFrame(momentum.current); }, []);
  const suppressClick = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    if (!element || embedded) return;
    const update = () => setEdges({
      start: element.scrollLeft <= 2,
      end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
    });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [courses, embedded]);

  useEffect(() => {
    const element = track.current;
    if (!embedded || courses.length < 2 || !element) return;

    const advance = () => {
      if (paused.current.hover || paused.current.focus || drag.current ||
          momentum.current !== null || slideFrame.current !== null ||
          performance.now() < paused.current.until) return;

      const first = element.children[0] as HTMLElement | undefined;
      const repeat = element.children[courses.length] as HTMLElement | undefined;
      if (!first || !repeat) return;
      const cycle = repeat.offsetLeft - first.offsetLeft;
      if (cycle <= 0) return;

      if (element.scrollLeft >= cycle - 1) element.scrollLeft %= cycle;
      const start = element.scrollLeft;
      const offsets = Array.from(element.children).slice(0, courses.length)
        .map(child => (child as HTMLElement).offsetLeft - first.offsetLeft);
      const target = offsets.find(offset => offset > start + 2) ?? cycle;
      const duration = 650;
      let started: number | null = null;
      const animate = (time: number) => {
        if (started === null) started = time;
        const progress = Math.min((time - started) / duration, 1);
        const eased = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        element.scrollLeft = start + (target - start) * eased;
        if (progress < 1) {
          slideFrame.current = requestAnimationFrame(animate);
        } else {
          if (target === cycle) element.scrollLeft = 0;
          slideFrame.current = null;
        }
      };
      slideFrame.current = requestAnimationFrame(animate);
    };

    const timer = window.setInterval(advance, 4000);
    return () => {
      window.clearInterval(timer);
      if (slideFrame.current !== null) cancelAnimationFrame(slideFrame.current);
      slideFrame.current = null;
    };
  }, [embedded, courses]);

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false;
    if (slideFrame.current !== null) {
      cancelAnimationFrame(slideFrame.current);
      slideFrame.current = null;
    }
    paused.current.until = performance.now() + 2500;
    if (momentum.current !== null) {
      cancelAnimationFrame(momentum.current);
      momentum.current = null;
    }
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const element = event.currentTarget;
    if (element.scrollWidth <= element.clientWidth) return;
    drag.current = { pointerId: event.pointerId, x: event.clientX, scrollLeft: element.scrollLeft, moved: false,
      lastX: event.clientX, lastTime: performance.now(), velocity: 0 };
  };

  const dragTrack = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    const distance = event.clientX - state.x;
    if (!state.moved && Math.abs(distance) < 6) return;
    if (!state.moved) {
      state.moved = true;
      suppressClick.current = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.preventDefault();
    const now = performance.now();
    const elapsed = now - state.lastTime;
    if (elapsed > 0) {
      const speed = (state.lastX - event.clientX) / elapsed;
      state.velocity = elapsed > 80 ? speed : state.velocity * 0.35 + speed * 0.65;
    }
    state.lastX = event.clientX;
    state.lastTime = now;
    event.currentTarget.scrollLeft = state.scrollLeft - distance;
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;
    paused.current.until = performance.now() + 2500;
    const { moved, velocity, lastTime } = drag.current;
    drag.current = null;
    setDragging(false);
    if (moved && performance.now() - lastTime < 80 &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const element = event.currentTarget;
      let speed = Math.max(-3, Math.min(3, velocity));
      let previous = performance.now();
      const coast = (now: number) => {
        const elapsed = Math.max(1, Math.min(now - previous, 32));
        previous = now;
        const before = element.scrollLeft;
        element.scrollLeft += speed * elapsed;
        speed *= Math.exp(-elapsed / 240);
        if (Math.abs(speed) > 0.03 && Math.abs(element.scrollLeft - before) > 0.1) {
          momentum.current = requestAnimationFrame(coast);
        } else {
          momentum.current = null;
        }
      };
      momentum.current = requestAnimationFrame(coast);
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const move = (direction: number) => {
    const element = track.current;
    const card = element?.firstElementChild;
    if (!element || !card) return;
    element.scrollBy({ left: direction * (card.getBoundingClientRect().width + 16), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  if (!courses.length) return null;
  return (
    <section className={embedded ? "pb-2" : "mt-10 border-t border-slate-200 pt-6 pb-4"} aria-label={kind === "test-series" ? "Explore other test series" : "Course slider"}>
      {!embedded && (
      <div className={`mb-4 flex items-center gap-3 ${embedded ? "justify-end" : "justify-between"}`}>
        {!embedded && <h2 className="text-2xl font-bold text-[#101d42]">
          {kind === "test-series" ? "Explore other test series" : categoryName ? `More ${categoryName} Courses` : "Related Courses"}
        </h2>}
        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label={kind === "test-series" ? "Previous test series" : "Previous courses"} disabled={edges.start} onClick={() => move(-1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#f36d45] text-[#d65331] transition hover:bg-[#fff0e8] disabled:cursor-not-allowed disabled:opacity-40">
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label={kind === "test-series" ? "Next test series" : "Next courses"} disabled={edges.end} onClick={() => move(1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#f36d45] text-[#d65331] transition hover:bg-[#fff0e8] disabled:cursor-not-allowed disabled:opacity-40">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      )}
      <div ref={track}
        onMouseEnter={() => { paused.current.hover = true; }}
        onMouseLeave={() => { paused.current.hover = false; }}
        onFocusCapture={() => { paused.current.focus = true; }}
        onBlurCapture={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) paused.current.focus = false;
        }}
        onWheel={() => {
          paused.current.until = performance.now() + 2500;
          if (slideFrame.current !== null) {
            cancelAnimationFrame(slideFrame.current);
            slideFrame.current = null;
          }
        }}
        onPointerDown={startDrag}
        onPointerMove={dragTrack}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        onPointerLeave={event => { if (!drag.current?.moved) finishDrag(event); }}
        onDragStart={event => event.preventDefault()}
        onClickCapture={event => {
          if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
        className={`flex gap-4 overflow-x-auto px-1 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${dragging ? "cursor-grabbing select-none" : "cursor-grab"}`}>
        {(embedded && courses.length > 1 ? [...courses, ...courses, ...courses] : courses).map((course, index) => (
          <div key={`${course._id}-${index}`} aria-hidden={index >= courses.length ? true : undefined} className={`flex shrink-0 flex-col sm:w-[calc((100%_-_1rem)/2)] [&>article]:h-full ${embedded ? "w-full lg:w-[calc((100%_-_3rem)/3.5)]" : "w-[85%] lg:w-[calc((100%_-_3rem)/3.5)]"}`}>
            <CourseCard course={course} onBook={setSelectedCourse} duplicate={index >= courses.length} compact kind={kind} />
          </div>
        ))}
      </div>
      <PopupModal isPopupOpen={selectedCourse !== null} setIsPopupOpen={open => { if (!open) setSelectedCourse(null); }}
        courseTitle={selectedCourse || ""} />
    </section>
  );
}

