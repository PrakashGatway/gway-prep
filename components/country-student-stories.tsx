"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import CountryDescription from "./country-description";

function playableUrl(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol)) return null;
    const host = url.hostname.replace(/^www\./, "");
    const id = host === "youtu.be" ? url.pathname.slice(1) :
      host === "youtube.com" || host === "m.youtube.com" ?
        (url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1]) : null;
    if (id && /^[\w-]{11}$/.test(id)) return {
      src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`,
      thumbnail: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
      thumbnailFallbacks: [
        `https://i.ytimg.com/vi/${id}/sddefault.jpg`,
        `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      ],
      embed: true,
    };
    if (host.includes("youtube") || host === "youtu.be") return null;
    return { src: url.toString(), thumbnail: null, embed: false };
  } catch { return null; }
}

function StoryThumbnail({ videoUrl, image, alt, className, top = false, fit = false }: { videoUrl: unknown; image?: string; alt: string; className: string; top?: boolean; fit?: boolean }) {
  const media = playableUrl(videoUrl);
  const sources = [
    ...(image && /^\/(?!\/)/.test(image) ? [image] : []),
    ...(media?.thumbnail ? [media.thumbnail, ...(media.thumbnailFallbacks || [])] : []),
    "/images/student-story-placeholder.svg",
  ];
  return (
    <img key={sources[0]} src={sources[0]} alt={alt} className={`${className} ${fit ? "object-cover object-center" : top ? "object-cover object-top origin-top" : "object-cover object-center"}`}
      onError={(event) => {
        const index = Number(event.currentTarget.dataset.fallbackIndex || "0");
        const next = index + 1;
        if (next < sources.length) {
          event.currentTarget.dataset.fallbackIndex = String(next);
          event.currentTarget.src = sources[next];
        }
      }} />
  );
}

export function StoryPlayer({ story, onClose }: { story: any; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const media = playableUrl(story.videoUrl);
  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);
  if (!media) return null;
  return (
    <dialog ref={dialog} onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="m-auto w-[min(92vw,800px)] rounded-xl bg-black p-3 text-white backdrop:bg-black/70">
      <div className="mb-2 flex items-center justify-between gap-4">
        <span className="font-semibold">{story.name}</span>
        <button type="button" onClick={onClose} aria-label="Close video" className="rounded p-1 hover:bg-white/20"><X size={22} /></button>
      </div>
      {media.embed ? (
        <iframe title={story.name || "Student story"} src={media.src} className="aspect-video w-full"
          allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : <video src={media.src} controls autoPlay playsInline className="aspect-video w-full" />}
    </dialog>
  );
}

export function StudentStoryCard({ story, onPlay, hideDetails = false, tall = false, className = "keen-slider__slide min-w-0" }: {
  story: { name?: string; details?: string; videoUrl?: string; image?: string };
  onPlay: (story: any) => void;
  hideDetails?: boolean;
  tall?: boolean;
  className?: string;
}) {
  return (
    <article className={className}>
                  <div className="rounded-3xl bg-[linear-gradient(to_bottom,#e5e7eb_0%,#f2e5df_40%,#f36b43_100%)] p-[2px] shadow-sm">
                  <div className={`relative overflow-hidden rounded-[22px] ${tall ? "aspect-[3/5] bg-[#171717]" : "aspect-[3/4] bg-[#f3e4dc]"}`}>
                    <StoryThumbnail top fit={tall} videoUrl={story.videoUrl} image={story.image} alt={story.name || ""}
                      className={`absolute inset-0 block h-full w-full ${playableUrl(story.videoUrl)?.embed ? (tall ? "scale-[1.10]" : "scale-[1.34]") : ""}`} />
                    {playableUrl(story.videoUrl) ? (
                      <button type="button" onClick={() => onPlay(story)} aria-label={`Play ${story.name || "student story"}`}
                        className="group absolute right-3 top-3 z-10 grid place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-black/25 text-white shadow-md backdrop-blur-[2px] transition group-hover:scale-110 group-hover:bg-black/40 sm:h-12 sm:w-12">
                          <Play size={19} fill="currentColor" />
                        </span>
                      </button>
                    ) : !story.image && (
                      null
                    )}
                  </div>
                  </div>
                  {!hideDetails && <div className="mt-3 flex items-center justify-center gap-2 sm:mt-4 sm:gap-3">
                    <StoryThumbnail videoUrl={story.videoUrl} image={story.image} alt="" className="h-12 w-12 shrink-0 rounded-full border-2 border-[#f36b43] object-cover sm:h-14 sm:w-14 lg:h-16 lg:w-16" />
                    <div className="min-w-0">
                      <h4 className="text-base font-semibold leading-tight text-[#f36b43] sm:text-lg">{story.name}</h4>
                      <p className="mt-1 text-sm font-medium text-[#666666]">{story.details}</p>
                    </div>
                  </div>}
    </article>
  );
}

export default function CountryStudentStories({ content, layout, richText = false }: { content: any; layout?: "pte"; richText?: boolean }) {
  const items = Array.isArray(content.items) ? content.items : [];
  const [selected, setSelected] = useState<any>(null);
  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    loop: items.length > 2,
    slides: { perView: 1.2, spacing: 16 },
    breakpoints: {
      "(min-width: 640px)": { slides: { perView: 2, spacing: 20 } },
      "(min-width: 1024px)": { slides: { perView: 2.8, spacing: 24 } },
    },
  });
  if (!items.length) return null;
  return (
    <section className="overflow-hidden bg-[#f8f8f8] pt-8 pb-4 sm:pt-12 sm:pb-6 lg:pt-16 lg:pb-8">
      <div className={layout === "pte" ? "mx-auto w-full max-w-7xl px-4 lg:px-2" : "mx-auto w-full max-w-7xl px-4 lg:px-2"}>
        <header className="flex items-start justify-between gap-3 sm:gap-4">
          <h2 className={layout === "pte" ? "min-w-0 max-w-4xl text-xl font-bold leading-tight text-black sm:text-3xl lg:text-4xl" : "min-w-0 max-w-4xl text-xl font-bold leading-tight text-black sm:text-3xl lg:text-4xl"}>
            {content.title} {content.accentTitle && (
              <span className="text-[#f8693f]">
                {content.accentTitle}
              </span>
            )}
          </h2>
          {items.length > 1 && <div className="flex shrink-0 items-center gap-2">
            <button type="button" aria-label="Previous stories" onClick={() => slider.current?.prev()} className="inline-flex h-10 w-10 items-center justify-center rounded-[9999px] border border-[#f36b43] text-[#e95e36] hover:bg-[#fff0e9] sm:h-11 sm:w-11"><ChevronLeft size={21} /></button>
            <button type="button" aria-label="Next stories" onClick={() => slider.current?.next()} className="inline-flex h-10 w-10 items-center justify-center rounded-[9999px] border border-[#f36b43] text-[#e95e36] hover:bg-[#fff0e9] sm:h-11 sm:w-11"><ChevronRight size={21} /></button>
          </div>}
        </header>

        <div className={layout === "pte" ? "mt-8 grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:gap-12" : "mt-5 grid min-w-0 items-start gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)] lg:gap-10"}>
          <div className="min-w-0">
            <h3 className="text-lg font-bold leading-snug text-black sm:text-xl">{content.storyTitle}</h3>
            {richText ? <CountryDescription value={content.storyDescription} className="mt-2 text-base leading-relaxed text-[#52665e]" /> : <p className="mt-2 text-base leading-relaxed text-[#52665e]">{content.storyDescription}</p>}
            {content.buttonUrl && /^(\/(?!\/)|https?:\/\/|#)/i.test(content.buttonUrl) && <a href={content.buttonUrl} className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#f36b43] px-5 py-3 text-sm font-semibold text-white">{content.buttonText}</a>}
          </div>
          <div className="min-w-0">
            <div className="-mx-1 px-1 py-1">
            <div ref={sliderRef} className="keen-slider">
              {items.map((story: any, index: number) => (
                <StudentStoryCard key={story._id || index} story={story} onPlay={setSelected} hideDetails tall />
              ))}
            </div>
            </div>
          </div>
        </div>
      </div>
      {selected && <StoryPlayer story={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
