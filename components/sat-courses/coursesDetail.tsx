"use client";
import DOMPurify from "isomorphic-dompurify";

import { useEffect, useState } from "react";
import {
  Home,
  ChevronRight,
  Radio,
  Clock3,
  Globe,
  BookOpen,
  Play,
  Check,
  Download,
  ArrowRight,
  Target,
  FileText,
  ChartNoAxesColumnIncreasing,
  Video,
  Users,
  MessageSquare,
  Phone,
  Mail,
  Lightbulb,
  Plus,
  Minus,
  UserRound,
  Headphones,
  TrendingUp,
  Award,
  LockKeyhole,
  ChevronDown,
  Layers3,
} from "lucide-react";
import axiosInstance, { ImageBaseUrl } from "@/services/axiosInstance";
import { useGlobal } from "@/hooks/AppStateContext";
import CurriculumLoginPopup from "./authCurriculam";
import { useRouter } from "next/navigation";
import PopupModal from "../popupModel";
import Link from "next/link";
import RelatedCourseSlider from "../related-course-slider";
import type { CatalogCourse } from "../course-catalog";

const faqs = [
                      {
                        question: "What does this course include?",
                        answer:
                          "This course consists of lessons, guidance from experts, practice materials, test papers, and many more to help you prepare and gain confidence in this course.",
                      },
                      {
                        question: "Is this course suitable for beginners?",
                        answer:
                          "Yes. This course is appropriate for both beginner level learners as well as those learners who wish to improve on their current knowledge base.",
                      },
                      {
                        question: "Is the course available online or offline?",
                        answer:
                          "Depending on the program, courses can be found in online or offline modes. Ooshas Prep provides you with a variety of ways to prepare you for your desired academic field.",
                      },
                      {
                        question:
                          "How long does it take to complete the course?",
                        answer:
                          "It depends on the course, mode of learning, and the student preparedness. Check out the course to know more details about the duration.",
                      },
                      {
                        question:
                          "Do you provide study materials and practice tests?",
                        answer:
                          "Yes, course members are provided with study materials and practice sets that can help them prepare regularly to gain in-depth knowledge.",
                      },
                      {
                        question:
                          "Will I get mock tests as part of the course?",
                        answer:
                          "Depending on the course, mock tests may be available to students. This is to ensure that the students are prepared in accordance with the true examination pattern.",
                      },
                      {
                        question:
                          "Do I get guidance from experienced instructors?",
                        answer:
                          "Yes. Students will be provided with expert guidance and support throughout the course for concepts, preparation, practice, and other relevant content.",
                      },
                      {
                        question:
                          "Can this course help me improve my test score?",
                        answer:
                          "The course is intended to strengthen your concepts, test techniques, and provide you with regular practice. However, your marks also depend on your own preparation and practice.",
                      },
                      {
                        question:
                          "Can I get help if I have questions during the course?",
                        answer:
                          "Yes, you will get the necessary support and guidance if any queries arise regarding the course within the guidance time provided for your chosen package.",
                      },
                      {
                        question: "How can I enroll in a course?",
                        answer:
                          "You can choose your favorite course and explore the complete detail about it. Then, you can go to the enrollment button to get started. You can also contact us before registration to know more about the course.",
                      },
                    ].map(({ question, answer }) => [question, answer]);

const toneClass = [
  "bg-[#fff3ce] text-[#f36d45]",
  "bg-[#fff0e9] text-[#f36d45]",
  "bg-[#ffe8e7] text-[#f04f35]",
  "bg-[#ffd9cc] text-[#ed5938]",
];

type CurriculumItem = { _id: string; title: string; type?: string; duration?: string; isLocked?: boolean };
type CurriculumSection = { _id: string; title: string; items?: CurriculumItem[] };

export default function SATMasterclassPage({ CourseDetail, relatedCourses = [] }: { CourseDetail: any; relatedCourses?: CatalogCourse[] }) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const { user, userInfo, authChecked } = useGlobal();
  const [openModule, setOpenModule] = useState(-1);
  const [openFaq, setOpenFaq] = useState(-1);
  const [showLogin, setShowLogin] = useState(false);
  const [curriculam, setCurriculum] = useState<CurriculumSection[]>([]);
  const [curriculumStatus, setCurriculumStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [curriculumRetry, setCurriculumRetry] = useState(0);

  const videoUrl = CourseDetail?.preview?.url;

  useEffect(() => {
    if (!user || !CourseDetail?._id) {
      setCurriculum([]);
      setCurriculumStatus("idle");
      setOpenModule(-1);
      return;
    }
    let active = true;
    const FetchCurriculam = async () => {
      setCurriculumStatus("loading");
      try {
        const res = await axiosInstance.get(
          `/courses/curriculum/${CourseDetail._id}`,
        );
        if (!active) return;
        setCurriculum(Array.isArray(res.data.curriculum) ? res.data.curriculum : []);
        setCurriculumStatus("ready");
      } catch (err) {
        if (!active) return;
        console.error("Failed to load curriculum:", err);
        setCurriculum([]);
        setCurriculumStatus("error");
      }
    };
    FetchCurriculam();
    return () => { active = false; };
  }, [user, CourseDetail?._id, curriculumRetry]);

  let embedUrl = "";

  if (videoUrl?.includes("youtube.com") || videoUrl?.includes("youtu.be")) {
    const match = videoUrl.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([^&?/]+)/,
    );

    const videoId = match?.[1];

    if (videoId?.length === 11) {
      embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0&controls=1&playsinline=1`;
    }
  } else if (videoUrl?.includes("vimeo.com")) {
    const match = videoUrl.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    const videoId = match?.[1];

    if (videoId) {
      embedUrl = `https://player.vimeo.com/video/${videoId}?autoplay=0&muted=0&controls=1`;
    }
  }

  const objectiveIcons = [Target, BookOpen, TrendingUp, Award];

  const route = useRouter();

  return (
    <>
      <main className="min-h-screen bg-[#fffdfb] px-4 py-5 text-[#101d42] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Hero and enrollment card */}
          <nav
            className="mb-3 flex flex-wrap items-center gap-2 text-base text-slate-400"
            aria-label="Breadcrumb"
          >
            <span
              className="cursor-pointer"
              onClick={() => route.push("/courses")}
            >
              Courses
            </span>
            <ChevronRight size={13} />
            <span className="font-medium text-[#f36d45]">
              {CourseDetail?.title}
            </span>
          </nav>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            <section className="space-y-4">
              <div className="flex min-w-0 flex-col gap-4 md:flex-row md:items-center">
                <div className="aspect-video w-full shrink-0 overflow-hidden rounded-2xl bg-[#fff0e8] md:w-[280px] xl:w-[320px]">
                  <img src={CourseDetail.thumbnail?.url ? (CourseDetail.thumbnail.url.startsWith("http") ? CourseDetail.thumbnail.url : `${ImageBaseUrl}/${CourseDetail.thumbnail.url}`) : "/image/logo.png"}
                    onError={e => { if (!e.currentTarget.src.endsWith("/image/logo.png")) e.currentTarget.src = "/image/logo.png"; }}
                    alt={CourseDetail.title} className="h-full w-full object-contain" />
                </div>
                <div className="min-w-0 space-y-2">
                  {CourseDetail.categoryInfo?.name && <p className="text-sm font-semibold text-[#f36d45]">{CourseDetail.categoryInfo.name}</p>}
                  <h1 className="break-words text-2xl font-bold leading-tight text-gray-800 sm:text-3xl">{CourseDetail.title}</h1>
                  {CourseDetail.shortDescription && <p className="text-sm font-medium leading-relaxed text-gray-600 sm:text-base">{CourseDetail.shortDescription}</p>}
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button type="button" onClick={() => setEnquiryOpen(true)}
                      className="group relative flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-lg bg-[#F36C45] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300">
                      <span className="absolute inset-0 bg-gradient-to-r from-[#e05a34] to-[#ff8a65] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <span className="relative flex items-center gap-1.5">
                        Inquiry
                      </span>
                    </button>
                    <Link href={`https://dashboard.ooshasprep.com/course/${encodeURIComponent(CourseDetail.slug)}`}
                      className="group relative flex items-center justify-center gap-2.5 overflow-hidden rounded-lg bg-[#525252] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300">
                      <span className="absolute inset-0 bg-gradient-to-r from-[#e05a34] to-[#ff8a65] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <span className="relative flex items-center gap-1.5">
                        Enroll Now
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Level", value: CourseDetail.level || "—" },
                  { label: "Mode", value: CourseDetail.mode || "—" },
                  { label: "Language", value: CourseDetail.language || "—" },
                  { label: "Validity", value: CourseDetail.validityDays > 0 ? Math.round(CourseDetail.validityDays * 12 / 365 * 10) / 10 + " months" : "—" },
                ].map(({ label, value }, index) => <div key={label} className={`rounded-xl border border-gray-200 p-3 text-center ${index % 2 ? "bg-[#fdf0ec]" : "bg-[#fff7dd]"}`}>
                  <p className="text-sm font-semibold text-gray-800 sm:text-base">{label}</p>
                  <p className="mt-1 break-words text-xs capitalize text-gray-600 sm:text-sm">{value}</p>
                </div>)}
              </div>

            </section>

          {/* Overview */}
          <section className="mt-5 rounded-xl bg-[#fff0e8] p-5 sm:p-6">
            <div>
              <h2 className="text-lg font-extrabold">Course Overview</h2>
              <span className="mt-1 block h-[3px] w-9 bg-[#f36d45]" />
              <div
                className="mt-3 break-words whitespace-pre-line text-base leading-[1.75] text-slate-700 [&_a]:text-[#c64d2c] [&_a]:underline [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-3 [&_h3]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_ol]:my-3 [&_ol_li]:list-decimal [&_p]:my-2 [&_ul]:my-3"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(CourseDetail.description || "") }}
              />
            </div>
          </section>

          {/* What you'll learn */}
          <section className="mt-4">
            <SectionHeading>What You’ll Learn</SectionHeading>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {CourseDetail.objectives?.map((item, i) => {
                const Icon = objectiveIcons[i % objectiveIcons.length];

                return (
                  <article
                    key={i}
                    className={`rounded-xl border border-slate-100 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                      toneClass[i % toneClass.length]
                    }`}
                  >
                    <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl border border-current/10 bg-white/70">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <p className="text-base leading-relaxed text-slate-700">
                      {item}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Highlights */}
          <section className="mt-4">
            <SectionHeading>Course Highlights</SectionHeading>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CourseDetail?.features?.map((item, i) => (
                <article key={i} className="rounded-xl border border-[#f7e8df] bg-white px-4 py-3 transition-shadow duration-300 hover:shadow-md">
                  <h3 className="text-base font-extrabold text-slate-800">{item}</h3>
                </article>
              ))}
            </div>
          </section>

          {/* Requirements / audience */}
          <section className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <SectionHeading>Requirements</SectionHeading>
              <div className="rounded-xl bg-[#fff7e4] p-4">
                <ul className="space-y-2.5 text-base text-slate-600">
                  {(CourseDetail.requirements || []).map((t) => (
                    <li key={t} className="flex items-center gap-3">
                      <CheckCircle />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <SectionHeading>Who This Course Is For</SectionHeading>
              <div className="rounded-xl bg-[#fff0ef] p-4">
                <ul className="space-y-2 text-base text-slate-600">
                  {(CourseDetail.targetAudience || []).map((t, i) => (
                    <li key={t} className="flex items-start gap-3">
                      <UserRound
                        size={17}
                        className="shrink-0 text-[#f36d45]"
                        fill="currentColor"
                      />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Curriculum */}
          <section className="my-7" aria-labelledby="course-curriculum-heading">
            <h2 id="course-curriculum-heading" className="mb-2 text-2xl font-extrabold leading-tight text-[#17243a]">
              Course Curriculum
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Explore the course sections and the lessons included in each one.
            </p>

            {!authChecked ? (
              <div className="rounded-2xl border border-[#f1dfd4] bg-white p-5 text-sm text-slate-600" role="status">
                Checking your access…
              </div>
            ) : !user ? (
              <div className="relative overflow-hidden rounded-2xl border border-[#f2d5c4] bg-gradient-to-r from-[#fff1e7] to-[#fffaf5] p-5 sm:p-6">
                <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full border-[18px] border-[#f9e4d5]/60" />
                <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#f36d45] text-white shadow-sm">
                    <LockKeyhole size={23} strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold leading-tight text-[#17243a] sm:text-xl">Unlock Full Curriculum</h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600">
                      Sign in to explore the course sections and lesson details.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowLogin(true)}
                    className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#f36d45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df5933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f36d45] sm:w-auto"
                  >
                    View Full Curriculum <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ) : curriculumStatus === "error" ? (
              <div className="rounded-2xl border border-[#f1dfd4] bg-white p-5 text-sm text-slate-600" role="alert">
                Could not load the curriculum.{" "}
                <button type="button" onClick={() => setCurriculumRetry(n => n + 1)} className="font-semibold text-[#d95430] underline">
                  Try again
                </button>
              </div>
            ) : curriculumStatus !== "ready" ? (
              <div className="rounded-2xl border border-[#f1dfd4] bg-white p-5 text-sm text-slate-600" role="status">
                Loading curriculum…
              </div>
            ) : curriculam.length === 0 ? (
              <div className="rounded-2xl border border-[#f1dfd4] bg-white p-5 text-sm text-slate-600">
                Curriculum details will be available here when added.
              </div>
            ) : (
              <div className="space-y-2">
                {curriculam.map((module, i) => {
                  const expanded = openModule === i;
                  const items = Array.isArray(module.items) ? module.items : [];
                  return (
                    <div key={module._id || i} className="overflow-hidden rounded-xl border border-[#f0dfd4] bg-white">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={`curriculum-section-${i}`}
                        onClick={() => setOpenModule(expanded ? -1 : i)}
                        className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#fff8f3] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f36d45] sm:px-5"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#fff0e7] text-[#dc5e38]">
                          <Layers3 size={19} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-base font-semibold text-[#17243a]">{module.title}</span>
                          <span className="mt-0.5 block text-xs font-medium text-slate-500">Section {i + 1}</span>
                        </span>
                        <ChevronDown size={19} className={`shrink-0 text-[#e46740] transition-transform ${expanded ? "rotate-180" : ""}`} />
                      </button>
                      {expanded && (
                        <div id={`curriculum-section-${i}`} className="border-t border-[#f3e5dc] bg-[#fffbf8] px-4 py-2 sm:px-5">
                          {items.length ? items.map((item, index) => (
                            <div key={item._id || index} className="flex items-center gap-3 border-b border-[#f3e5dc] py-3 last:border-0">
                              <FileText size={16} className="shrink-0 text-[#dc5e38]" />
                              <span className="min-w-0 flex-1 text-sm font-medium text-slate-700">{item.title}</span>
                              {item.duration && <span className="text-xs text-slate-500">{item.duration}</span>}
                              {item.isLocked && <LockKeyhole size={15} aria-label="Locked" className="shrink-0 text-slate-400" />}
                            </div>
                          )) : <p className="py-3 text-sm text-slate-500">No lessons listed for this section yet.</p>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {showLogin && (
              <CurriculumLoginPopup
                onClose={() => setShowLogin(false)}
                onAuthenticated={userInfo}
                onSuccess={() => setShowLogin(false)}
              />
            )}
          </section>

          {/* Contact CTA */}
          <section className="mt-8 overflow-hidden rounded-2xl border border-[#f3d6c5] bg-gradient-to-r from-[#fff0e8] to-[#fff8ed] p-5 sm:p-6">
            <div className="flex flex-col items-start gap-5 md:flex-row md:items-center">
              <img src="/sat-assets/course-help-illustration.webp" alt="" aria-hidden="true"
                className="hidden h-24 w-28 shrink-0 rounded-xl object-cover md:block" />
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold leading-tight tracking-tight text-[#17243a] sm:text-2xl">
                  Need Help Choosing the Right Course?
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-[1.7] text-slate-600">
                  Our study abroad experts are here to help you select the best course, explain fees,
                  guide admissions, and answer any questions before you enroll.
                </p>
              </div>
              <button type="button" onClick={() => setEnquiryOpen(true)}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#f36d45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df5933] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f36d45]">
                Talk to Our Experts <ArrowRight size={16} />
              </button>
            </div>
          </section>
          {/* Course FAQs */}
      <section className="mt-5 rounded-2xl bg-[#F3F4F6] p-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading>Frequently Asked Questions</SectionHeading>
          <div className="space-y-1">
            {faqs.map(([q, a], i) => (
              <div
                key={q}
                className="overflow-hidden rounded-lg border border-[#f7e7dc] bg-white"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-base text-slate-600 hover:bg-[#fffaf7]"
                >
                  <span>{q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fff0d0] p-2 text-[#f36d45]">
                    {openFaq === i ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                {openFaq === i && (
                  <p className="border-t border-[#f7e7dc] px-4 py-3 text-base leading-5 text-slate-600">
                    {a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
          </div>
          <aside className="min-w-0 self-start lg:sticky lg:top-24">
            <div className="w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#686868]/0 via-[#686868]/60 to-[#686868] p-[1.3px] shadow-xl">
              <div className="relative overflow-hidden rounded-2xl bg-white p-2">
                <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-1/2 w-full bg-gradient-to-b from-[#adadac] to-[#adadac]/0" />
                <div className="relative aspect-video overflow-hidden rounded-t-lg bg-[#fff0e8]">
                  {embedUrl ? (
                    <iframe src={embedUrl} title={`${CourseDetail.title} preview`}
                      className="block h-full w-full border-0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                  ) : (
                    <img src={CourseDetail.thumbnail?.url
                      ? (CourseDetail.thumbnail.url.startsWith("http") ? CourseDetail.thumbnail.url : `${ImageBaseUrl}/${CourseDetail.thumbnail.url}`)
                      : "/image/logo.png"}
                      onError={e => { if (!e.currentTarget.src.endsWith("/image/logo.png")) e.currentTarget.src = "/image/logo.png"; }}
                      alt={CourseDetail.title} className="h-full w-full bg-white object-contain" />
                  )}
                </div>
                <div className="relative min-w-0 space-y-2 px-2 py-2">
                  <h2 className="text-lg font-semibold text-gray-800">
                    <span className="text-[#f26738]">{CourseDetail.title.split(" ")[0]}</span>{" "}
                    {CourseDetail.title.split(" ").slice(1).join(" ")}
                  </h2>
                  <div className="mt-2 space-y-2 text-sm text-gray-600">
                    {CourseDetail.mode && <p className="flex items-center gap-3 capitalize"><Radio size={20} className="text-[#ff6736]" />{CourseDetail.mode}</p>}
                    {CourseDetail.level && <p className="flex items-center gap-3 capitalize"><Target size={20} className="text-[#ff6736]" />{CourseDetail.level}</p>}
                  </div>
                  <div className="flex justify-end"><button type="button" onClick={() => setEnquiryOpen(true)}
                    className="rounded-2xl border border-[#ff6736] px-5 py-2 text-sm font-medium text-[#ff6736] transition-colors hover:bg-[#ff6736] hover:text-white">
                    Book Now
                  </button></div>
                  <div className="flex items-center gap-2 rounded-full bg-[#ffe8d5] p-2 text-xs font-medium text-[#4f4f4f]">
                    <span className="rounded-full bg-[#ff7048] px-2 py-1 font-semibold text-white">Ooshas Prep</span>
                    Course enquiry
                  </div>
                </div>
              </div>
            </div>
          </aside>
          </div>
          <RelatedCourseSlider courses={relatedCourses} categoryName={CourseDetail.categoryInfo?.name} />
        </div>
      </main>
      <PopupModal isPopupOpen={enquiryOpen} setIsPopupOpen={setEnquiryOpen} courseTitle={CourseDetail.title} />

    </>
  );
}

function SectionHeading({ children }) {
  return (
    <h2 className="my-6 text-2xl font-extrabold leading-tight">
      {children}
    </h2>
  );
}

function CheckCircle() {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#ff653b] text-white">
      <Check size={11} strokeWidth={3} />
    </span>
  );
}
