import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Quote,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  getPageInfo,
  getPages,
  getStudent,
  getStudentBySlug,
} from "@/app/services/publicContentCache";
import { slugify } from "@/app/lib/slug";
import { getStudentCaseStudySlug } from "@/app/lib/studentCaseStudy";
import CaseStudyFaqs, { type CaseStudyFaq } from "../faqs";
import ExploreStoriesSlider from "../explore-stories-slider";
import SuccessStoryForm from "../success-story-form";
import RecentBlogsSlider from "../../events/recent-blogs-slider";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ooshasprep.com";

interface CaseStudyDetailProps {
  params: Promise<{ slug: string }>;
}

type AnyRecord = Record<string, any>;
type PageSection = {
  name?: string;
  sectionName?: string;
  slug?: string;
  data?: AnyRecord;
  fields?: AnyRecord | Array<{ name: string; value?: unknown }>;
  [key: string]: any;
};

const DEFAULT_FAQS: CaseStudyFaq[] = [
  {
    question: "What is a student case study?",
    answer:
      "A student case study shares a learner’s preparation journey and outcome so other students can learn from their experience.",
  },
  {
    question: "How are these student stories selected?",
    answer:
      "Stories are created from student profiles and experiences shared with Ooshas Prep. Published stories are reviewed by our team.",
  },
  {
    question: "Can I get a preparation plan like the students featured here?",
    answer:
      "Yes. Tell our counselling team about your target exam, timeline, and current level so they can help you explore a suitable plan.",
  },
  {
    question: "Where can I find a student’s full story?",
    answer:
      "Open a student card with a View Case Study link. Some student profiles may be published as testimonials only.",
  },
];

const DEFAULTS = {
  stories: {
    eyebrow: "Keep exploring",
    title: "More student success stories",
    subtitle:
      "Every learner brings a different starting point. These stories celebrate the goals, effort, and achievements along the way.",
  },
  faq: {
    eyebrow: "QUESTIONS, ANSWERED",
    title: "A little more about student success.",
    subtitle:
      "Wondering how these journeys are built or where to begin with your own? Start here.",
  },
  blogs: {
    eyebrow: "FRESH FROM THE BLOG",
    title: "Keep your preparation moving",
    subtitle: "",
    buttonText: "All articles",
    buttonUrl: "/blogs",
  },
  cta: {
    eyebrow: "YOUR STORY STARTS HERE",
    title: "Ready to write your success story?",
    subtitle:
      "Tell us what you’re working toward. Our team will help you find a preparation plan that fits your goal and timeline.",
    helperText: "A counsellor will get back to you shortly",
    formTitle: "Start your success story",
    buttonText: "Start my success story",
  },
};

async function findStudent(slug: string) {
  const normalizedSlug = slugify(slug);

  try {
    const student = await getStudentBySlug(normalizedSlug);
    if (student) return student;
  } catch {
    // Fall back to the complete student list.
  }

  try {
    const response = await getStudent("all");
    const students = Array.isArray(response?.data) ? response.data : [];
    return (
      students.find(
        (student: AnyRecord) =>
          getStudentCaseStudySlug(student) === normalizedSlug,
      ) || null
    );
  } catch {
    return null;
  }
}

/** Supports fields stored as an object or as [{ name, value }] entries. */
function readField(fields: PageSection["fields"], fieldName: string): any {
  if (!fields) return undefined;
  if (Array.isArray(fields)) {
    return fields.find((item) => item?.name === fieldName)?.value;
  }
  return fields[fieldName];
}

/** Matches the same CMS section formats used on the main /case-study page. */
function getSectionData(page: AnyRecord | null, sectionName: string) {
  const sections =
    page?.sections ?? page?.pageData?.sections ?? page?.data?.sections ?? [];

  if (Array.isArray(sections)) {
    const section = sections.find(
      (item: PageSection) =>
        item?.name === sectionName ||
        item?.sectionName === sectionName ||
        item?.slug === sectionName,
    );
    if (!section) return {};

    const result: AnyRecord = {
      ...(section?.data && typeof section.data === "object"
        ? section.data
        : {}),
    };

    if (Array.isArray(section?.fields)) {
      section.fields.forEach((field: AnyRecord) => {
        if (field?.name) result[field.name] = field.value ?? result[field.name];
      });
    } else if (section?.fields && typeof section.fields === "object") {
      Object.assign(result, section.fields);
    }

    return { ...section, ...result };
  }

  if (sections && typeof sections === "object") {
    const section = sections[sectionName] ?? {};
    const result: AnyRecord = {
      ...(section?.data && typeof section.data === "object"
        ? section.data
        : {}),
    };

    if (Array.isArray(section?.fields)) {
      section.fields.forEach((field: AnyRecord) => {
        if (field?.name) result[field.name] = field.value ?? result[field.name];
      });
    } else if (section?.fields && typeof section.fields === "object") {
      Object.assign(result, section.fields);
    }

    // Some CMS responses put fields directly on the section object.
    return { ...section, ...result, ...section.fields };
  }

  return {};
}

function getText(value: unknown, fallback: string): string {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number") return String(value);
  return fallback;
}

function getLink(value: unknown, fallback: string): string {
  return getText(value, fallback);
}

/** Remove editor formatting so the page styles control every rich-text block. */
function cleanEditorHtml(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/\sstyle\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /\s(?:align|face|size|color|bgcolor|width|height)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,
      "",
    )
    .replace(/<\/?font\b[^>]*>/gi, "");
}

async function loadCaseStudyPage(): Promise<AnyRecord | null> {
  try {
    const response = await getPageInfo("casestudy");
    const page = response?.data?.data ?? response?.data ?? response;
    if (page && !Array.isArray(page)) return page;
  } catch {
    // Fall back to the pages list.
  }

  try {
    const response = await getPages(300);
    const pages = Array.isArray(response?.data)
      ? response.data
      : Array.isArray(response?.data?.data)
        ? response.data.data
        : Array.isArray(response)
          ? response
          : [];

    return (
      pages.find((page: AnyRecord) => {
        const template = String(page?.template ?? page?.seoMeta?.template ?? "")
          .trim()
          .toLowerCase()
          .replace(/[\s_-]/g, "");

        const storedSlug = slugify(
          page?.seoMeta?.slug ?? page?.slug ?? page?.name ?? "",
        );

        return (
          template === "casestudy" ||
          storedSlug === "case-study" ||
          storedSlug === "casestudy"
        );
      }) ?? null
    );
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: CaseStudyDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const student = await findStudent(slug);

  if (!student) {
    return {
      title: "Student Case Study | Ooshas Prep",
      robots: { index: false, follow: true },
    };
  }

  const fallbackTitle = `${student.name || "Student Success"} | ${
    student.course || "Case Study"
  } | Ooshas Prep`;
  const fallbackDescription = `${student.name || "An Ooshas Prep student"}${
    student.course
      ? `’s ${student.course} preparation journey`
      : "’s preparation journey"
  }${student.score ? ` and achievement of ${student.score}` : ""}.`;
  const title = student.seoTitle?.trim() || fallbackTitle;
  const description = student.metaDescription?.trim() || fallbackDescription;
  const canonical = `${SITE_URL}/case-study/${slugify(slug)}`;

  return {
    title,
    description,
    keywords: Array.isArray(student.seoKeywords)
      ? student.seoKeywords
      : undefined,
    alternates: { canonical },
    robots: {
      index: student?.slug ? true : false,
      follow: student?.slug ? true : false,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Ooshas Prep",
      type: "article",
      images: student.image
        ? [
            {
              url: student.image,
              alt: student.imageAlt || student.name || "Student case study",
            },
          ]
        : undefined,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyDetailProps) {
  const { slug } = await params;
  const student = await findStudent(slug);

  if (!student || getStudentCaseStudySlug(student) !== slugify(slug)) {
    notFound();
  }

  const [sharedPage, studentResponse] = await Promise.all([
    loadCaseStudyPage(),
    getStudent("all").catch(() => null),
  ]);

  const allStudents = Array.isArray(studentResponse?.data)
    ? studentResponse.data
    : [];
  const moreStories = allStudents
    .filter((item: AnyRecord) => item?._id !== student._id)
    .slice(0, 8);

  console.log(student, "jk");

  // Shared CMS sections — same section names as the main /case-study page.
  const storiesData = getSectionData(sharedPage, "case-study-stories-section");
  const faqData = getSectionData(sharedPage, "case-study-faq-section");
  const blogsData = getSectionData(sharedPage, "case-study-blogs-section");
  const ctaData = getSectionData(sharedPage, "case-study-final-cta-section");

  const stories = {
    eyebrow: getText(storiesData.eyebrow, DEFAULTS.stories.eyebrow),
    title: getText(storiesData.title, DEFAULTS.stories.title),
    subtitle: getText(storiesData.subtitle, DEFAULTS.stories.subtitle),
  };

  const faq = {
    eyebrow: getText(faqData.eyebrow, DEFAULTS.faq.eyebrow),
    title: getText(faqData.title, DEFAULTS.faq.title),
    subtitle: getText(faqData.subtitle, DEFAULTS.faq.subtitle),
  };

  const studentFaqs = Array.isArray(student.faqs) ? student.faqs : [];
  const rawFaqs = studentFaqs.length
    ? studentFaqs
    : Array.isArray(faqData.items)
      ? faqData.items
      : Array.isArray(faqData.faqs)
        ? faqData.faqs
        : [];

  const cmsFaqs: CaseStudyFaq[] = rawFaqs
    .filter(
      (item: AnyRecord) =>
        typeof item?.question === "string" &&
        item.question.trim() &&
        typeof item?.answer === "string" &&
        item.answer.trim(),
    )
    .map((item: AnyRecord) => ({
      question: item.question.trim(),
      answer: item.answer.trim(),
    }));

  const displayedFaqs = cmsFaqs.length ? cmsFaqs : DEFAULT_FAQS;

  const blogs = {
    eyebrow: getText(blogsData.eyebrow, DEFAULTS.blogs.eyebrow),
    title: getText(blogsData.title, DEFAULTS.blogs.title),
    subtitle: getText(blogsData.subtitle, DEFAULTS.blogs.subtitle),
    buttonText: getText(blogsData.buttonText, DEFAULTS.blogs.buttonText),
    buttonUrl: getLink(blogsData.buttonUrl, DEFAULTS.blogs.buttonUrl),
  };

  const cta = {
    eyebrow: getText(ctaData.eyebrow, DEFAULTS.cta.eyebrow),
    title: getText(ctaData.title, DEFAULTS.cta.title),
    subtitle: getText(ctaData.subtitle, DEFAULTS.cta.subtitle),
    helperText: getText(ctaData.helperText, DEFAULTS.cta.helperText),
    formTitle: getText(ctaData.formTitle, DEFAULTS.cta.formTitle),
    buttonText: getText(ctaData.buttonText, DEFAULTS.cta.buttonText),
  };

  // The student API supplies editable hero values; keep these defaults for older records.
  const accent = student.colorCode || "#F36D45";
  const heroEyebrow = "Student success story";
  const heroTitle = getText(
    student.title,
    `${student.name || "Student"}’s journey`,
  );
  const [heroTitleName, heroTitleAchievement] = heroTitle.split(
    /\s*[–—-]\s*/,
    2,
  );
  const heroDescription = getText(
    student.subtitle,
    "A personal path shaped by a clear goal, committed preparation, and steady progress.",
  );
  const heroStudentName = student.name || "Student";
  const heroStudentImage = getText(student.heroImage, student.image || "");
  const heroStudentImageAlt = getText(
    student.heroImageAlt,
    student.imageAlt || `${heroStudentName} student success story`,
  );
  const heroAchievement = student.score || "A proud milestone";
  const heroCourse = student.course || "";
  const heroUniversity = student.university || "";
  const heroButtonText = getText(student.button1Text, "Read the story");
  const heroButtonUrl = getText(student.button1Url, "#the-story");
  const heroSecondaryButtonText = getText(
    student.button2Text,
    "Talk to a counsellor",
  );
  const heroSecondaryButtonUrl = getText(student.button2Url, "/contact");

  const storyEyebrow = "Behind the milestone";
  const storyHeading = "A goal. A plan. A story of progress.";
  const storyContent = cleanEditorHtml(student.about);
  const outcomeHeading = "The outcome";
  const outcomeContent = cleanEditorHtml(student.outcome);
  const messageContent = cleanEditorHtml(student.message);
  const testimonialName = student.name || "Student";
  const testimonialImage = student.universityLogo || "";
  const testimonialImageAlt = getText(
    student.universityLogoAlt,
    `${heroStudentName} university logo`,
  );
  const studentRating = student.rating ? String(student.rating) : "";
  const highlightsHeading = "The highlights";
  const differenceHeading = "What made the difference?";
  const differencePoints = [
    "A clear goal to work toward",
    "Consistent practice and feedback",
    "Confidence built one step at a time",
  ];

  return (
    <main className="overflow-hidden bg-white text-[#292522]">
      <style>{`
        .case-study-html,
        .case-study-html * {
          box-sizing: border-box !important;
          font-family: inherit !important;
          max-width: 100% !important;
          text-align: left !important;
        }
        .case-study-html { color: #3E3733 !important; line-height: 1.75 !important; overflow-wrap: anywhere; font-weight: 500 !important; }
        .case-study-html p, .case-study-html div p { color: #3E3733 !important; line-height: 1.75 !important; margin: 0 0 1rem !important; padding: 0 !important; font-weight: 500 !important; }
        .case-study-html h2 { color: #00306a !important; font-size: 26px !important; font-weight: 700 !important; line-height: 1.25 !important; margin: 28px 0 12px !important; }
        .case-study-html h3 { color: #00306a !important; font-size: 20px !important; font-weight: 600 !important; line-height: 1.3 !important; margin: 22px 0 10px !important; }
        .case-study-html h4 { color: #00306a !important; font-size: 18px !important; font-weight: 600 !important; line-height: 1.35 !important; margin: 18px 0 8px !important; }
        .case-study-html strong, .case-study-html b { color: #C84F31 !important; font-weight: 800 !important; }
        .case-study-html blockquote { border-left: 4px solid #F36D45 !important; color: #3E3430 !important; font-weight: 600 !important; padding-left: 1rem !important; }
        .case-study-html a { color: #240dbd !important; text-decoration: underline !important; }
        .case-study-html ul, .case-study-html ol { margin: 0 0 1rem 22px !important; padding: 0 !important; }
        .case-study-html ul { list-style: disc outside !important; }
        .case-study-html ol { list-style: decimal outside !important; }
        .case-study-html li { color: #3E3733 !important; line-height: 1.65 !important; margin: .35rem 0 !important; }
        .case-study-html li::marker { color: #f36d45 !important; }
        .case-study-html figure.table { display: block; width: 100% !important; max-width: 100% !important; overflow-x: auto !important; margin: 20px 0 !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: transparent !important; -webkit-overflow-scrolling: touch; }
        .case-study-html table { display: table !important; width: 100% !important; min-width: 450px !important; max-width: none !important; border-collapse: collapse !important; table-layout: auto !important; margin: 0 !important; font-size: 15px !important; }
        .case-study-html th, .case-study-html td { width: auto !important; border: 1px solid #e5e7eb !important; padding: 12px !important; color: #3f3a37 !important; word-break: break-word !important; vertical-align: top !important; }
        .case-study-html th { background: #F46C44 !important; color: #fff !important; font-weight: 600 !important; }
        .case-study-html tr:nth-child(even) { background-color: #f3ebeb !important; }
        .case-study-html img, .case-study-html video, .case-study-html iframe { display: block; height: auto !important; max-width: 100% !important; margin: 1rem auto !important; }
        .case-study-html--inverse p, .case-study-html--inverse li, .case-study-html--inverse h2, .case-study-html--inverse h3, .case-study-html--inverse h4 { color: #fff !important; }
        @media (max-width: 640px) { .case-study-html table { min-width: 450px !important; font-size: 14px !important; } .case-study-html th, .case-study-html td { padding: 10px !important; } }
      `}</style>
      {/* Previous hero design reserved for later reuse.
      Static student-specific hero
      <section className="relative isolate font-medium overflow-hidden bg-[#FDF4EF]">
        <div className="absolute right-0 top-0 h-full w-[35%] bg-[#FFF0BE]" />
        <div className="absolute -right-32 -top-36 h-[430px] w-[430px] rounded-full bg-[#FFB09D]/65" />

        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10 xl:px-1 lg:pb-24">
        

          <div className="mt-3 grid items-center gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] lg:gap-12">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F4C4B1] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[.15em] text-[#A4553A]">
                {heroEyebrow}
              </div>
              <h1 className="mt-4 text-left text-2xl font-extrabold leading-[1.12] tracking-[-.035em] text-[#17243A] sm:text-4xl lg:text-[2.5rem]">
                {heroTitle}
              </h1>
              <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-[#514945] sm:mt-4 sm:text-lg sm:leading-8">
                {heroDescription}
              </p>

              <div className="mt-2 flex flex-wrap gap-2.5">
                {heroCourse && (
                  <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#72584D] shadow-sm">
                    {heroCourse}
                  </span>
                )}
                {heroUniversity && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#72584D] shadow-sm">
                    <MapPin size={15} className="text-[#F36D45]" />
                    {heroUniversity}
                  </span>
                )}
                {student.messageDate && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#72584D] shadow-sm">
                    <CalendarDays size={15} className="text-[#F36D45]" />
                    {student.messageDate}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={heroButtonUrl}
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F36D45] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(243,109,69,.24)] transition hover:-translate-y-0.5 hover:bg-[#DD5D38] sm:w-fit"
                >
                  {heroButtonText}
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={heroSecondaryButtonUrl}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#F0D8CC] bg-white px-6 py-3.5 text-sm font-bold text-[#72584D] shadow-sm transition hover:-translate-y-0.5 hover:border-[#F36D45] hover:text-[#D95C39] sm:w-fit"
                >
                  {heroSecondaryButtonText}
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[620px] pb-5 lg:ml-auto lg:mr-0">
              <div className="absolute inset-x-[9%] bottom-[8%] top-[4%] rounded-[3rem] bg-[#FFF0BE]" />
              <div
                className="absolute -right-2 top-0 z-10 h-28 w-28 rounded-full"
                style={{ backgroundColor: `${accent}55` }}
              />
          

              <div className="relative z-20 mx-auto w-full rounded-3xl overflow-hidden">
                <div className="relative aspect-[.78/1] max-h-[600px]">
                  {heroStudentImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={heroStudentImage}
                      alt={heroStudentImageAlt}
                      className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[12rem] font-bold text-white/70">
                      {heroStudentName.charAt(0)}
                    </div>
                  )}
                 
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* Student success story hero */}
      <section className="relative overflow-hidden bg-[#FDF4EF] px-4 pt-4 pb-6 sm:py-2 sm:pt-2">
        <div className="mx-auto max-w-7xl bg-[#e8e8e8] sm:p-12 lg:py-10 lg:px-24">
          <div className="relative  bg-[#F36D45] shadow-sm">
            <span className="absolute -left-4 bg-[#252525] px-6 py-3 -top-3 z-10 rotate-[-6deg] text-xs font-bold text-white sm:text-base">
              Student success story
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-[2.3fr_1fr]">
              <div className="relative flex min-w-0 flex-col justify-start p-5 pt-12 text-white sm:p-10 sm:pt-20 lg:pt-12 lg:p-12 lg:pb-4">
                <div>
                  <h1 className="text-2xl font-extrabold leading-[1.12] sm:text-4xl">
                    <span className="block">
                      {heroTitleName || heroStudentName}
                    </span>
                    <span className="relative block max-w-xl mt-1 w-fit">
                      {heroTitleAchievement ||
                        `${heroCourse} ${heroAchievement}`}

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1418 125"
                        className="max-w-sm"
                      >
                        <path
                          d="M1412.29 72.17c-11.04-5.78-20.07-14.33-85.46-25.24-22.37-3.63-44.69-7.56-67.07-11.04-167.11-22.06-181.65-21.24-304.94-30.56C888.78 1.39 822.57 1.1 756.44 0c-46.63-.11-93.27 1.56-139.89 2.5C365.5 13.55 452.86 7.68 277.94 23.15 202.57 33.32 127.38 45.01 52.07 55.69c-11.23 2.41-22.63 4.17-33.71 7.22C6.1 66.33 5.64 66.19 3.89 67.79c-7.99 5.78-2.98 20.14 8.72 17.5 33.99-9.47 32.28-8.57 178.06-29.66 4.26 4.48 7.29 3.38 18.42 3.11 13.19-.32 26.38-.53 39.56-1.12 53.51-3.81 106.88-9.62 160.36-13.95 18.41-1.3 36.8-3.12 55.21-4.7 23.21-1.16 46.43-2.29 69.65-3.4 120.28-2.16 85.46-3.13 234.65-1.52 23.42.99 1.57-.18 125.72 6.9 96.61 8.88 200.92 27.94 295.42 46.12 40.87 7.91 116.67 23.2 156.31 36.78 3.81 1.05 8.28-.27 10.51-3.58 3.17-3.72 2.66-9.7-.78-13.13-3.25-3.12-8.14-3.44-12.18-5.08-17.89-5.85-44.19-12.09-63.67-16.56l26.16 3.28c23.02 3.13 46.28 3.92 69.34 6.75 10.8.96 25.43 1.81 34.34-4.39 2.26-1.54 4.86-2.75 6.21-5.27 2.76-4.59 1.13-11.06-3.59-13.68ZM925.4 23.77c37.64 1.4 153.99 10.85 196.64 14.94 45.95 5.51 91.89 11.03 137.76 17.19 24.25 4.77 74.13 11.21 101.72 18.14-11.87-1.15-23.77-1.97-35.65-3.06-133.46-15.9-266.8-33.02-400.47-47.21Z"
                          fill="#68ea04"
                        ></path>
                      </svg>
                    </span>
                  </h1>
                  <p className="mt-3 max-w-xl text-sm font-medium leading-6 text-white/95 sm:text-base sm:leading-7">
                    {heroDescription}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-semibold sm:text-base">
                  {heroCourse && (
                    <span className="bg-white px-3 py-1 font-extrabold text-black fonto-italic shadow-sm text-lg">
                      {heroCourse}
                    </span>
                  )}
                  {heroUniversity && <span>{heroUniversity}</span>}
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 500 500"
                  className="pointer-events-none absolute bottom-2 right-4 hidden h-28 w-28 rotate-[-160deg] text-black sm:block lg:bottom-2 lg:right-6 lg:h-32 lg:w-32"
                >
                  <path
                    fill="currentColor"
                    d="m385.54 271.64-.8.45.8-.45ZM447.89 211.06c-18.76-27.31-44.82-59.56-66.31-83.65a9.18 9.18 0 0 0-5.38-3.7c-10.65-2.09-14.53 7.22-6.33 14.04 18.97 23.31 37.56 47.09 54.62 71.86-27.69-9-80.46-12.81-89.57-14-78.54-5.99-162.26 9.22-223.16 62.1-32.32 27.27-66.02 69.31-65.22 113.55-.02 7.28 17.74 8.59 19.2-5.66 7.56-72.25 95.56-133.37 162.44-146.43 55.03-12.22 112.14-8.65 167.2 1.5 23.18 4.25 22.56 5.37 29.51 7.79-17.27 11.16-35.79 20.45-53.52 30.85-6.49 5.38-28.25 9.44-21.03 20.84 10.16 11.23 24.87-4.35 35.21-8.51a2123.25 2123.25 0 0 0 33.44-19.16c10.18-7.17 31.93-15.13 34.5-27.99.37-5.08-2.96-9.39-5.57-13.44Z"
                  />
                </svg>
              </div>
              <div className="relative min-h-[250px] bg-[#242424] sm:min-h-[260px]">
                <div className="overflow-hidden  relative h-full w-full">
                  <div className="pointer-events-none absolute inset-0 opacity-25">
                    <div className="absolute -left-1/4 top-1/3 h-20 w-[150%] rotate-[-35deg] bg-[#777]" />
                    <div className="absolute -left-1/4 top-2/3 h-16 w-[150%] rotate-[-35deg] bg-[#555]" />
                  </div>
                  {heroStudentImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={heroStudentImage}
                      alt={heroStudentImageAlt}
                      className="relative z-10 h-[105%] w-full object-cover object-top transition duration-700 "
                    />
                  ) : (
                    <div className="relative z-10 flex h-full items-center justify-center text-8xl font-black text-white/70">
                      {heroStudentName.charAt(0)}
                    </div>
                  )}
                </div>

                {/* Decorative paper clip from the existing site asset. */}
                <img
                  src="/test-prep/case-study-paper-clip.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute right-2 -top-6 z-20 h-28 w-12 object-contain opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 px-0 pt-6 sm:pt-7">
          <a
            href={heroSecondaryButtonUrl}
            className="rounded-md bg-[#F36D45] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D95C39]"
          >
            Get Your Free Counselling Session{" "}
            <ArrowRight size={16} className="ml-1 inline" />
          </a>
          <a
            href={heroButtonUrl}
            className="rounded-md border-2 border-[#F36D45] bg-white px-5 py-3 text-sm font-bold text-[#30251F] transition hover:bg-[#FFF0BE]"
          >
            {heroButtonText}
          </a>
        </div>
      </section>

      {/* Static student-specific "Behind the milestone" section */}
      <section className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 xl:px-1 lg:py-20">
        <div id="the-story" className="min-w-0 scroll-mt-24">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#F36D45]">
            {storyEyebrow}
          </p>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-.03em] text-[#17243A] sm:text-4xl">
            {storyHeading}
          </h2>

          {storyContent ? (
            <div
              className="case-study-html mt-7 w-full min-w-0"
              dangerouslySetInnerHTML={{ __html: storyContent }}
            />
          ) : (
            <p className="mt-6 max-w-3xl text-sm font-semibold leading-7 text-[#3E3733] sm:mt-7 sm:text-base sm:leading-8">
              {student.name} worked toward{" "}
              {student.course || "a personal learning goal"} with focus and
              consistency. Every student journey is different, and this
              milestone reflects the commitment it takes to keep learning,
              practising, and moving forward.
            </p>
          )}

          {outcomeContent && (
            <div className="mt-10 rounded-[1.75rem] border border-[#F0D8CC] bg-[#FDF4EF] p-6 shadow-[0_12px_32px_rgba(41,37,34,.06)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF0BE] text-[#A4553A]">
                  <Trophy size={21} />
                </span>
                <h3 className="text-xl font-bold">{outcomeHeading}</h3>
              </div>
              <div
                className="case-study-html mt-4 w-full min-w-0"
                dangerouslySetInnerHTML={{ __html: outcomeContent }}
              />
            </div>
          )}

          {messageContent && (
            <blockquote className="relative mt-10 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#F36D45] to-[#D95C39] p-6 text-white shadow-[0_18px_45px_rgba(243,109,69,.2)] sm:p-9">
              <Quote
                size={42}
                className="absolute right-6 top-6 !text-white/20"
              />
              <div
                className="case-study-html case-study-html--inverse !text-white relative w-full min-w-0"
                dangerouslySetInnerHTML={{ __html: messageContent }}
              />
              <footer className="relative mt-5 flex items-center gap-3 border-t border-white/25 pt-5">
                {testimonialImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={testimonialImage}
                    alt={testimonialImageAlt}
                    className="h-10 w-10 rounded-full bg-white object-contain p-1"
                  />
                )}
                <div>
                  <p className="font-bold">{testimonialName}</p>
                  {studentRating && (
                    <p className="text-sm text-white/80">
                      Student rating: {studentRating}
                    </p>
                  )}
                </div>
              </footer>
            </blockquote>
          )}
        </div>

        <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:self-start lg:pt-8">
          <div className="rounded-[1.75rem] bg-[#FFF0BE] p-6 shadow-[0_12px_32px_rgba(41,37,34,.08)] sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#D76843]">
              <Award size={23} />
            </div>
            <h3 className="mt-5 text-xl font-bold">{highlightsHeading}</h3>
            <dl className="mt-5 divide-y divide-[#E6D49F]">
              {heroCourse && (
                <div className="py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C7652]">
                    Course
                  </dt>
                  <dd className="mt-1 font-semibold text-[#463C2E]">
                    {heroCourse}
                  </dd>
                </div>
              )}
              {heroAchievement && (
                <div className="py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C7652]">
                    Achievement
                  </dt>
                  <dd
                    className="mt-1 text-2xl font-bold"
                    style={{ color: accent }}
                  >
                    {heroAchievement}
                  </dd>
                </div>
              )}
              {heroUniversity && (
                <div className="py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C7652]">
                    Next chapter
                  </dt>
                  <dd className="mt-1 font-semibold text-[#463C2E]">
                    {heroUniversity}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="rounded-[1.75rem] border border-[#F0D8CC] bg-white p-6 shadow-[0_12px_32px_rgba(41,37,34,.06)] sm:p-7">
            <h3 className="text-lg font-bold">{differenceHeading}</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#655D59]">
              {differencePoints.map((point, index) => (
                <li key={`${point}-${index}`} className="flex gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#F36D45]"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#F36D45] bg-white px-4 py-3 text-sm font-bold text-[#D95C39] transition hover:bg-[#F36D45] hover:text-white"
            >
              Discuss your goals <ArrowRight size={16} />
            </Link>
          </div>
        </aside>
      </section>

      {/* FAQ heading and questions use the shared /case-study CMS response */}
      <section className="bg-[#FDF4EF]">
        <div className="mx-auto grid max-w-7xl gap-9 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[.7fr_1.3fr] lg:gap-16 xl:px-1">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#F36D45]">
              {faq.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
              {faq.title}
            </h2>
            <p className="mt-4 leading-7 text-[#726965]">{faq.subtitle}</p>
          </div>
          <CaseStudyFaqs items={displayedFaqs} />
        </div>
      </section>

      {/* Related student stories: shared CMS headings + slug page's related students */}

      <ExploreStoriesSlider students={moreStories} stories={stories} />

      {/* Blog content itself stays in RecentBlogsSlider; its heading comes from the shared CMS page. */}

      <RecentBlogsSlider blog={blogs} />

      {/* CTA/form headings use the shared CMS response. The form component is unchanged. */}
      <SuccessStoryForm cta={cta} />
    </main>
  );
}
