// app/blog/[id]/page.tsx
"use client";

import { Calendar, ChevronDown, HelpCircle, Menu } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, FormEvent, useEffect, useRef, useLayoutEffect } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  Send,
  CheckCircle,
} from "lucide-react";
import FormSection from "./formSection";
import axiosInstance from "@/app/lib/axios";
import axios from "axios";
import QuestionsSection from "./comment";
import Link from "next/link";
import { getBlogCategories } from "@/app/lib/blog-categories";
import { linkifyContactHtml } from "@/app/lib/contact-links";
import { useGlobal } from "@/hooks/AppStateContext";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import DOMPurify from "isomorphic-dompurify";

// ─── Types ───
interface FAQ {
  question: string;
  answer: string;
}

interface Option {
  value: string;
  label: string;
  type: string;
}

interface Banner {
  title: string;
  subtitle: string;
  url: string;
  buttontext: string;
}

interface BlogDetail {
  content_heading: string;
  content_data: string;
  faq: FAQ[];
  Image: string;
  Banner: Banner[];
  question: string;
  options: Option[];
  answer: string;
  value: string;
  label: string;
  type: string;
  title: string;
  subtitle: string;
  url: string;
  buttontext: string;
}

interface BlogData {
  _id?: string;
  title: string;
  content?: string;
  image: string;
  imageAlt?: string;
  category: string;
  categories?: string[];
  author: string;
  publishedDate: string;
  excerpt?: string;
  slug?: string;
  tags?: string[];
  count?: number;
  blog_details: BlogDetail[];
  metaTitle?: string;
  metaDescription?: string;
  isPublished?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface BlogDetailPageProps {
  blog: {
    data: BlogData;
  } | null;
  loading: boolean;
  res: BlogData[];
  latestBlogs: BlogData[];
  slug: any;
}

// ─── Form Configuration ───
const FORM_CONFIG: any = {
  steps: [
    {
      step: 1,
      title: "",
      icon: User,
      fields: ["name", "mobile", "email", "interest", "city", "consent"],
      button: "submit",
    },
  ],
  fields: [
    {
      name: "name",
      label: "Name",
      type: "text",
      required: true,
      placeholder: "Name",
      step: 1,
      grid: "full",
      icon: User,
    },
    {
      name: "mobile",
      label: "Mobile Number",
      type: "tel",
      required: true,
      placeholder: "Mobile Number",
      step: 1,
      grid: "full",
      icon: Phone,
      pattern: "^[0-9]{10}$",
      countryCode: "+91",
    },
    {
      name: "email",
      label: "Email Id",
      type: "email",
      required: true,
      placeholder: "Email Id",
      step: 1,
      grid: "full",
      icon: Mail,
    },
    {
      name: "interest",
      label: "Interested in?",
      type: "select",
      required: true,
      step: 1,
      grid: "full",
      options: [
        { value: "", label: "Interested in?" },
        { value: "GRE", label: "GRE" },
        { value: "IELTS", label: "IELTS" },
        { value: "GMAT", label: "GMAT" },
        { value: "TOEFL", label: "TOEFL" },
        { value: "PET", label: "PET" },
        { value: "SAT", label: "SAT" },
      ],
    },
    {
      name: "city",
      label: "City Name",
      type: "text",
      required: false,
      placeholder: "City Name",
      step: 1,
      grid: "full",
      icon: MapPin,
    },
    {
      name: "consent",
      label: "Stay informed via SMS & WhatsApp",
      type: "checkbox",
      required: false,
      step: 1,
      grid: "full",
      defaultValue: true,
    },
  ],
  submit: {
    label: "Schedule a Call",
    icon: Send,
    variant: "primary",
    size: "large",
    position: "bottom",
    onSuccess: {
      message: "Thank you! We will contact you shortly.",
      redirect: "/thank-you",
    },
  },
};

const LeadForm = () => {
  return (
    <div className="bg-white rounded-[30px] shadow-sm border border-[#F36D45] p-6 relative">
      <button
        className="
      absolute
      top-0
      right-0
      bg-[#F36D45]
      text-white
      font-semibold
      px-5
      py-3
      !rounded-bl-[30px]
      !rounded-tr-[30px]
    "
      >
        Free Counselling
      </button>
      <div className="flex flex-col mb-2">
        <span className="text-lg text-[#F36D45] font-bold">
          Contact Details
        </span>

        <span>Please provide your contact information</span>
      </div>

      <FormSection FORM_CONFIG={FORM_CONFIG} floatingInputs />
    </div>
  );
};

// ─── Blog Card Component ───
const BlogCard = ({ post }: { post: BlogData }) => (
  <Link
    href={`/blog/${post.slug}`}
    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-300 bg-white p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
  >
    <div className="relative h-[150px] w-full overflow-hidden rounded-xl">
      <Image
        src={post.image || "/placeholder-blog.jpg"}
        alt={post.imageAlt?.trim() || post.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="flex flex-1 flex-col px-2 pt-2.5">
      <div className="mb-2 flex flex-wrap gap-1">
        {getBlogCategories(post).map((name) => (
          <span
            key={name}
            className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-[#e2643f]"
          >
            {name}
          </span>
        ))}
      </div>
      <h3 className="line-clamp-2 text-sm font-semibold leading-[1.45] transition-colors group-hover:text-[#F0642C]">
        {post.title.includes(":") ? (
          <>
            <span className="text-[#555]">{post.title.split(":")[0]}: </span>
            <span className="text-orange-500">
              {post.title.split(":").slice(1).join(":").trim()}
            </span>
          </>
        ) : (
          post.title
        )}
      </h3>
      <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#777]">
        {post.metaDescription ||
          post.excerpt ||
          "Discover useful tips, strategies and expert guidance to help you prepare better."}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 py-3">
        <span className="flex items-center gap-1 text-[11px] text-[#777]">
          <Calendar size={12} aria-hidden="true" />
          {post.createdAt
            ? `Published ${new Date(post.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}`
            : "Date not available"}
        </span>
        <span className="rounded-full bg-[#f36d45] px-3 py-1 text-xs font-medium text-white transition-all duration-200 group-hover:bg-[#e45724] group-hover:shadow-sm">
          Read more
        </span>
      </div>
    </div>
  </Link>
);

// ─── Table of Contents ───
const getHeadingId = (heading: string) => {
  return `heading-${heading}`;
};

const TableOfContents = ({
  headings,
  activeHeading,
  open,
}: {
  headings: string[];
  activeHeading: string;
  open?: any;
}) => {
  const [isOpen, setIsOpen] = useState(open || false);

  const scrollToHeading = (heading: string) => {
    const strategies = [
      () => document.getElementById(`heading-${heading}`),
      () => {
        const allH2 = document.querySelectorAll(".blog-html h2, article h2");
        for (const h2 of allH2) {
          if (h2.textContent?.trim() === heading.trim()) {
            return h2;
          }
        }
        return null;
      },
      () => {
        const allH2 = document.querySelectorAll(".blog-html h2, article h2");
        const headingLower = heading.toLowerCase().trim();
        for (const h2 of allH2) {
          if (h2.textContent?.toLowerCase().trim() === headingLower) {
            return h2;
          }
        }
        return null;
      },
      () => {
        const allH2 = document.querySelectorAll(".blog-html h2, article h2");
        const headingLower = heading.toLowerCase().trim();
        for (const h2 of allH2) {
          if (h2.textContent?.toLowerCase().trim().includes(headingLower)) {
            return h2;
          }
        }
        return null;
      },
    ];

    let foundElement = null;
    for (const strategy of strategies) {
      foundElement = strategy();
      if (foundElement) break;
    }

    if (foundElement) {
      foundElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });

      setTimeout(() => {
        const headerOffset = 80;
        const elementPosition = foundElement!.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }, 100);
    }

    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  if (headings.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-3">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg font-semibold text-neutral-900 flex items-center gap-2">
          <Menu size={20} className="text-[#F86C43]" />
          Table of Contents
        </h3>
        <span className="text-[#F86C43] text-sm">{isOpen ? "▼" : "▶"}</span>
      </div>

      <div
        className={`mt-4 px-4  transition-all duration-300 ${isOpen ? "block" : "hidden"}`}
      >
        {headings.map((heading, index) => (
          <button
            key={index}
            onClick={() => scrollToHeading(heading)}
            className={`w-full text-left px-3 py-1 text-blue-500 rounded-lg text-sm transition-all hover:bg-neutral-50 hover:text-[#F86C43] text-orange-500`}
          >
            {heading}
          </button>
        ))}
      </div>
    </div>
  );
};

type QuizFeedback = "correct" | "incorrect" | "select" | "unconfigured";

function BlogQuiz({
  question,
  options,
  index,
}: {
  question: string;
  options: Option[];
  index: number;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<QuizFeedback | null>(null);
  const [attempt, setAttempt] = useState(0);
  const reduceMotion = useReducedMotion();

  const checkAnswer = () => {
    setAttempt((current) => current + 1);
    if (selectedIndex === null) {
      setFeedback("select");
      return;
    }

    const correctIndex = options.findIndex(
      (option) => String(option.value ?? "").trim() !== "",
    );
    if (correctIndex < 0) {
      setFeedback("unconfigured");
      return;
    }

    const isCorrect = selectedIndex === correctIndex;
    setFeedback(isCorrect ? "correct" : "incorrect");
  };

  return (
    <div className="my-6 rounded-xl border border-neutral-200 bg-neutral-50 p-6">
      <h4 className="mb-4 text-lg font-semibold text-neutral-800">
        {question}
      </h4>
      <div className="space-y-2" role="radiogroup" aria-label={question}>
        {options.map((option, optionIndex) => {
          const isSelected = selectedIndex === optionIndex;
          const resultClass =
            isSelected && feedback === "correct"
              ? "border-emerald-400 bg-emerald-50"
              : isSelected && feedback === "incorrect"
                ? "border-rose-300 bg-rose-50"
                : "border-neutral-200 bg-white hover:border-[#F86C43]";
          return (
            <label
              key={optionIndex}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${resultClass}`}
            >
              <input
                type="radio"
                name={`blog-question-${index}`}
                value={option.label}
                checked={isSelected}
                onChange={() => {
                  setSelectedIndex(optionIndex);
                  setFeedback(null);
                }}
                className="h-4 w-4 accent-[#F86C43] focus:ring-[#F86C43]"
              />
              <span className="text-neutral-700">{option.label}</span>
            </label>
          );
        })}
      </div>
      <button
        type="button"
        onClick={checkAnswer}
        className="mt-4 rounded-lg bg-[#F86C43] px-6 py-2 font-semibold text-white transition-colors hover:bg-[#e05a32]"
      >
        Check Answer
      </button>
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            key={`${feedback}-${attempt}`}
            role="status"
            aria-live="polite"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 10,
              scale: reduceMotion ? 1 : feedback === "correct" ? 0.78 : 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: reduceMotion
                ? 1
                : feedback === "correct"
                  ? [0.78, 1.08, 1]
                  : 1,
              x: reduceMotion
                ? 0
                : feedback === "incorrect"
                  ? [0, -6, 6, -3, 3, 0]
                  : 0,
            }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: feedback === "correct" ? 0.45 : 0.35 }}
            className={`relative mt-4 overflow-hidden rounded-xl border px-4 py-3 text-sm font-semibold ${feedback === "correct" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : feedback === "incorrect" ? "border-rose-200 bg-rose-50 text-rose-800" : "border-amber-200 bg-amber-50 text-amber-800"}`}
          >
            {feedback === "correct" &&
              !reduceMotion &&
              Array.from({ length: 8 }, (_, particle) => {
                const angle = (particle * Math.PI) / 4;
                return (
                  <motion.span
                    key={particle}
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-12 top-1/2 h-2 w-2 rounded-full ${particle % 3 === 0 ? "bg-[#F36D45]" : particle % 3 === 1 ? "bg-emerald-500" : "bg-amber-400"}`}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * 38,
                      y: Math.sin(angle) * 25,
                      scale: [0, 1.2, 0.4],
                      opacity: [1, 1, 0],
                    }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                  />
                );
              })}
            {feedback === "correct"
              ? "🎉 Boom! That's correct."
              : feedback === "incorrect"
                ? "Not quite — try another option."
                : feedback === "select"
                  ? "Choose an option first."
                  : "The correct answer hasn't been configured yet."}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Render Blog Content from blog_details ───
const renderBlogContent = (blogDetails: BlogDetail[]) => {
  if (!blogDetails || blogDetails.length === 0) return null;

  return blogDetails.map((detail, index) => {
    const sections = [];

    // Content heading
    if (detail.content_heading) {
      sections.push(
        <h2 key={`heading-${index}`} id={`heading-${detail.content_heading}`}>
          {detail.content_heading}
        </h2>,
      );
    }

    // Content data (HTML)
    if (detail.content_data) {
      sections.push(
        <div
          key={`content-${index}`}
          dangerouslySetInnerHTML={{ __html: linkifyContactHtml(detail.content_data) }}
        />,
      );
    }

    // Question block

    if (detail.question && detail.options?.length) {
      sections.push(
        <BlogQuiz
          key={`question-${index}`}
          question={detail.question}
          options={detail.options}
          index={index}
        />,
      );
    }

    // FAQs
    if (detail.faq && detail.faq.length > 0) {
      const [openFaq, setOpenFaq] = useState<number | null>(null);
      sections.push(
        <div key={`faq-${index}`} className="my-5  ">
          {/* Header */}
          <div className="flex items-center gap-2.5   py-3">
            <div>
              <h4 className="!text-xl font-bold text-primary">
                Frequently Asked Questions
              </h4>
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-3">
            {detail.faq.map((item, faqIndex) => {
              const isOpen = openFaq === faqIndex;

              return (
                <div
                  key={`faq-item-${faqIndex}`}
                  className="overflow-hidden border-b border-gray-200 bg-white rounded-2xl  py-3"
                >
                  {/* Question */}
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faqIndex)}
                    className="flex w-full items-center justify-between gap-4 px-5 text-left"
                  >
                    <span className="text-sm font-semibold text-gray-800 sm:text-[15px]">
                      {item.question}
                    </span>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f96c33] text-white transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <ChevronDown size={16} strokeWidth={2.5} />
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pr-16">
                        <p className="text-sm leading-6 text-gray-600">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>,
      );
    }

    // Banner
    if (detail.Banner && detail.Banner.length > 0) {
      const banner = detail.Banner[0];
      sections.push(
        <div
          key={`banner-${index}`}
          className="my-6 p-8 bg-orange-50 rounded-xl  "
        >
          <h3 className="text-4xl  font-bold mb-3">{banner.title}</h3>
          <div
            className="!text-black mb-4"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(banner.subtitle, {
                FORBID_TAGS: ["style"],
              }),
            }}
          />
          {banner.url && (
            <a
              href={banner.url}
              className="inline-block px-8 py-3 bg-[#F36D45] !text-white font-semibold rounded-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {banner.buttontext || "Learn More"}
            </a>
          )}
        </div>,
      );
    }

    return (
      <div key={index} className="blog-section">
        {sections}
      </div>
    );
  });
};

// ─── Main Component ───
export default function BlogDetailPage({
  blog,
  loading,
  res,
  latestBlogs,
  slug,
}: BlogDetailPageProps) {
  const router = useRouter();
  const [headings, setHeadings] = useState<string[]>([]);
  const [activeHeading, setActiveHeading] = useState<string>("");
  const contentRef = useRef<HTMLDivElement>(null);
  const { user } = useGlobal();

  console.log(user);

  // Extract headings from blog_details
  useLayoutEffect(() => {
    if (blog?.data?.blog_details && blog.data.blog_details.length > 0) {
      const headingTexts: string[] = [];

      blog.data.blog_details.forEach((detail) => {
        if (detail.content_heading) {
          headingTexts.push(detail.content_heading);
        }
      });

      setHeadings(headingTexts);

      // Build the full HTML content from blog_details
      if (contentRef.current) {
        // We'll render using the renderBlogContent function
        // The contentRef will be populated with the rendered content
      }
    }
  }, [blog]);

  // Intersection Observer for active heading
  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const heading = id.replace("heading-", "");
            setActiveHeading(heading);
          }
        });
      },
      {
        rootMargin: "-80px 0px -50% 0px",
        threshold: 0.1,
      },
    );

    headings.forEach((heading) => {
      const element = document.getElementById(`heading-${heading}`);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  // Blog count increment
  const blogcount = async (currentCount: number, slug: string) => {
    try {
      const nextCount = Number(currentCount) + 1;
      const response = await axiosInstance.put(`/admin/blogs/${slug}`, {
        count: nextCount,
      });
      return response.data;
    } catch (error) {
      console.error("Error incrementing blog count:", error);
    }
  };

  useEffect(() => {
    if (!blog?.data?.slug) return;

    const timer = setTimeout(() => {
      const currentCount = blog?.data?.count || 1000;
      const blogSlug = blog?.data?.slug;
      if (blogSlug) blogcount(currentCount, blogSlug);
    }, 10 * 1000);

    return () => clearTimeout(timer);
  }, [blog?.data?.slug]);

 const cleanBlogHtml = (
  blogDetails: (BlogDetail & { content_data?: string })[] = [],
) => {
  if (!Array.isArray(blogDetails)) return [];

  return blogDetails.map((detail) => ({
    ...detail,
    content_data:
      typeof detail.content_data === "string"
        ? DOMPurify.sanitize(detail.content_data, {
            FORBID_TAGS: ["style"],
          })
            // Remove style attributes
            .replace(/\sstyle\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
            // Remove class attributes
            .replace(/\sclass\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
            // Remove font tags but preserve their content
            .replace(/<\/?font\b[^>]*>/gi, "")
            // Remove Word-specific tags
            .replace(/<\/?o:p\b[^>]*>/gi, "")
            // Remove empty spans
            .replace(/<span\b[^>]*>\s*<\/span>/gi, "")
            // Remove remaining span tags but preserve text
            .replace(/<\/?span\b[^>]*>/gi, "")
            // Remove Microsoft Word comments
            .replace(/<!--[\s\S]*?-->/g, "")
            .trim()
        : detail.content_data,
  }));
};

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F86C43]"></div>
      </div>
    );
  }

  // Not found state
  if (!blog) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen gap-4">
        <h2 className="text-2xl font-semibold text-neutral-700">
          Blog not found
        </h2>
        <button
          onClick={() => router.push("/blog")}
          className="text-[#F86C43] hover:underline"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const data = blog.data;
  const blogDetails = data.blog_details || [];
  const afterClear = cleanBlogHtml(blogDetails);
  return (
    <div className="bg-neutral-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-neutral-500 mb-6">
          <span
            className="hover:text-[#F86C43] cursor-pointer transition-colors"
            onClick={() => router.push("/")}
          >
            Home
          </span>
          <span className="mx-2">/</span>
          <span
            className="hover:text-[#F86C43] cursor-pointer transition-colors"
            onClick={() => router.push("/blog")}
          >
            Blog
          </span>
          <span className="mx-2">/</span>
          <span className="text-neutral-800 font-medium">
            {getBlogCategories(data).join(" · ") || "Blog"}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Blog Content */}
          <div className="lg:col-span-8 overflow-hidden">
            {/* Hero Image */}
            <div className="relative w-full rounded-2xl overflow-hidden mb-8 shadow-sm">
              <img
                src={data.image}
                alt={data.imageAlt?.trim() || data.title}
                className="w-full h-full object-contain"
                loading="eager"
              />
            </div>

            {/* Title & Meta */}
            <h1 className="text-xl md:text-4xl font-bold text-neutral-900 mb-4 leading-tight">
              {data.title}
            </h1>

            <div
              className="mb-4 flex flex-wrap gap-2"
              aria-label="Blog categories"
            >
              {getBlogCategories(data).map((name) => (
                <Link
                  key={name}
                  href={`/blog?category=${encodeURIComponent(name)}`}
                  className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#e2643f] transition hover:bg-orange-100"
                >
                  {name}
                </Link>
              ))}
            </div>

            <div className="flex justify-between items-center mb-5">
              <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500 ">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-bold text-neutral-600">
                    {data.author?.charAt(0)?.toUpperCase() || "A"}
                  </div>
                  <Link
                    href={`/author/${data.authslug || data.author.split(" ").join("-").toLowerCase()}`}
                    className="font-medium text-neutral-700"
                  >
                    {data.author || "Anonymous"}
                  </Link>
                </div>
                <span>•</span>
                <span>
                 Publish at {data.createdAt
                    ? new Date(data.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Date not available"}
                </span>
                      <div>
                 {data.updatedAt && (
                      <div className=" flex items-center gap-1.5 text-xs text-[#777] font-medium">
                        <Calendar size={14} aria-hidden="true" />
                        <span className="font-medium">Last Update {new Date(data.updatedAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}</span>
                      </div>
                    )}</div>
              </div>
              <div className="flex items-center gap-1.5  px-3 text-sm text-gray-600">
                <span className="font-medium">{data?.count ?? 0}</span>
                <span className="text-gray-500">views</span>
              </div>
            </div>

            {/* Table of Contents - Desktop */}
            {headings.length > 0 && (
              <div className="mb-8">
                <TableOfContents
                  headings={headings}
                  activeHeading={activeHeading}
                  open={true}
                />
              </div>
            )}

            {/* Blog Content Styles */}

            <style>{`
  .blog-html * {
    font-family: inherit !important;
  }

  /* Table styling — same design */
  .blog-html figure.table {
    width: 100%;
    max-width: 100%;
    overflow-x: auto;
    margin: 20px 0;
    -webkit-overflow-scrolling: touch;
  }

  .blog-html table {
    width: 100%;
    min-width: 450px;
    border-collapse: collapse;
    table-layout: fixed;
    margin: 20px 0;
    font-size: 15px;
  }

  .blog-html table td,
  .blog-html table th {
    width: 50%;
    padding: 12px;
    border: 1px solid #e5e7eb;
    word-break: break-word;
    vertical-align: top;
  }

  .blog-html th,
  .blog-html td {
    border: 1px solid #e5e7eb;
  }

  .blog-html th {
    background: #F46C44;
    text-align: center;
    color: white;
    font-weight: 600;
  }

  .blog-html tr {
    text-align: center;
  }

  .blog-html table * p {
    padding: 10px;
  }

  .blog-html tr:nth-child(even) {
    background-color: #f3ebeb;
  }

  /* Headings — unchanged */
  .blog-html h2 {
    font-size: 26px;
    margin: 28px 0 12px;
    font-weight: 700;
    color: #00306a;
  }

  .blog-html h2 * {
    font-size: 26px;
    margin: 28px 0 12px;
    font-weight: 700;
    color: #00306a;
  }

  .blog-html h3 {
    font-size: 20px;
    margin: 22px 0 10px;
    font-weight: 600;
    color: #00306a;
  }

  .blog-html h4 {
    font-size: 18px;
    margin: 18px 0 8px;
    font-weight: 600;
  }

  /* Links — unchanged */
  .blog-html * a {
    color: #240dbd;
  }

  .blog-html div p {
    line-height: 1.6;
    padding: 8px 0;
  }

  /* Lists — unchanged */
  .blog-html ul {
    margin-left: 22px;
    list-style: disc;
  }

  .blog-html ul li::marker {
    color: #f36d45;
  }

  .blog-html ol {
    margin-left: 22px;
    list-style: decimal;
  }

  .blog-html div ul li p {
    padding: 2px 0;
  }

  .blog-html strong {
    font-weight: 800;
  }

  html {
    scroll-behavior: smooth;
  }

  /* Mobile — keep the same table design */
  @media (max-width: 640px) {
    .blog-html figure.table {
      margin: 16px 0;
    }

    .blog-html table {
      min-width: 450px;
      font-size: 14px;
    }

    .blog-html table td,
    .blog-html table th {
      padding: 10px;
    }
  }
`}</style>

            {/* Blog Content - Rendered from blog_details */}
            <article
              ref={contentRef}
              className="blog-html prose prose-lg max-w-none text-neutral-700 leading-relaxed"
            >
              {renderBlogContent(afterClear)}
            </article>

            <QuestionsSection
              page={"blog"}
              heading={"Comments"}
              css={"bg-white py-6 my-6"}
              floatingInputs
            />

            {/* {data.tags && data.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {data.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-neutral-100 text-neutral-600 text-sm rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )} */}

            {/* Related Posts Section */}
            <section
              className="mt-12 border-t border-neutral-200 pt-8"
              aria-labelledby="related-blogs-title"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-[#F36D45]">
                Keep reading
              </span>
              <h2
                id="related-blogs-title"
                className="mb-5 mt-2 text-2xl font-bold text-neutral-900"
              >
                Related Blogs
              </h2>
              {res.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {res.map((post) => (
                    <BlogCard key={post._id} post={post} />
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl bg-white p-5 text-sm text-neutral-500">
                  No other blogs in this category yet.
                </p>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <LeadForm />
              {latestBlogs.length > 0 && (
                <section
                  className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
                  aria-labelledby="latest-blogs-title"
                >
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F36D45]">
                    Fresh from the blog
                  </span>
                  <h2
                    id="latest-blogs-title"
                    className="mt-2 text-xl font-bold text-neutral-900"
                  >
                    Latest Blogs
                  </h2>
                  <div className="mt-4 divide-y divide-neutral-100">
                    {latestBlogs.map((post, index) => (
                      <Link
                        key={post._id || post.slug}
                        href={`/blog/${post.slug}`}
                        className="group flex gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <span className="shrink-0 text-sm font-bold text-[#F36D45]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0">
                          <span className="line-clamp-2 text-sm font-semibold leading-5 text-neutral-800 transition-colors group-hover:text-[#F36D45]">
                            {post.title}
                          </span>
                          {post.createdAt && (
                            <span className="mt-1.5 flex items-center gap-1 text-xs text-neutral-500">
                              <Calendar size={12} aria-hidden="true" />
                              {new Date(post.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                },
                              )}
                            </span>
                          )}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// // app/blog/[id]/page.tsx
// "use client";

// import { Calendar, Menu } from "lucide-react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useState, FormEvent, useEffect, useRef, useLayoutEffect } from "react";
// import {
//   User,
//   Mail,
//   Phone,
//   MapPin,
//   BookOpen,
//   Send,
//   CheckCircle,
// } from "lucide-react";
// import FormSection from "./formSection";
// import axiosInstance from "@/app/lib/axios";
// import axios from "axios";

// // Types
// interface BlogData {
//   _id?: string;
//   title: string;
//   content: string;
//   image: string;
//   category: string;
//   author: string;
//   publishedDate: string;
//   excerpt?: string;
//   slug?: string;
//   tags?: string[];
//   count?: number;
// }

// interface BlogDetailPageProps {
//   blog: {
//     data: BlogData;
//   } | null;
//   loading: boolean;
//   res: BlogData[];
//   slug: any;
// }

// // ─── Form Configuration ───
// const FORM_CONFIG: any = {
//   steps: [
//     {
//       step: 1,
//       title: "",
//       icon: User,
//       fields: ["name", "mobile", "email", "interest", "city", "consent"],
//       button: "submit",
//     },
//   ],
//   fields: [
//     {
//       name: "name",
//       label: "Name",
//       type: "text",
//       required: true,
//       placeholder: "Name",
//       step: 1,
//       grid: "full",
//       icon: User,
//     },
//     {
//       name: "mobile",
//       label: "Mobile Number",
//       type: "tel",
//       required: true,
//       placeholder: "Mobile Number",
//       step: 1,
//       grid: "full",
//       icon: Phone,
//       pattern: "^[0-9]{10}$",
//       countryCode: "+91",
//     },
//     {
//       name: "email",
//       label: "Email Id",
//       type: "email",
//       required: true,
//       placeholder: "Email Id",
//       step: 1,
//       grid: "full",
//       icon: Mail,
//     },
//     {
//       name: "interest",
//       label: "Interested in?",
//       type: "select",
//       required: true,
//       step: 1,
//       grid: "full",
//       options: [
//         { value: "", label: "Interested in?" },
//         { value: "GRE", label: "GRE" },
//         { value: "IELTS", label: "IELTS" },
//         { value: "GMAT", label: "GMAT" },
//         { value: "TOEFL", label: "TOEFL" },
//         { value: "PET", label: "PET" },
//         { value: "SAT", label: "SAT" }
//       ],
//     },
//     {
//       name: "city",
//       label: "City Name",
//       type: "text",
//       required: false,
//       placeholder: "City Name",
//       step: 1,
//       grid: "full",
//       icon: MapPin,
//     },
//     {
//       name: "consent",
//       label: "Stay informed via SMS & WhatsApp",
//       type: "checkbox",
//       required: false,
//       step: 1,
//       grid: "full",
//       defaultValue: true,
//     },
//   ],
//   submit: {
//     label: "Schedule a Call",
//     icon: Send,
//     variant: "primary",
//     size: "large",
//     position: "bottom",
//     onSuccess: {
//       message: "Thank you! We will contact you shortly.",
//       redirect: "/thank-you",
//     },
//   },
// };

// const LeadForm = () => {
//   return (
//     <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6">
//       {/* <h3 className="text-center text-lg md:text-xl font-semibold mb-6 text-neutral-900">
//         Speak to an Expert
//       </h3> */}
//       <FormSection FORM_CONFIG={FORM_CONFIG} />
//     </div>
//   );
// };

// // Blog Card Component
// const BlogCard = ({
//   post,
//   onClick,
// }: {
//   post: BlogData;
//   onClick: () => void;
// }) => (
//   <article className="group cursor-pointer" onClick={onClick}>
//     <div className="relative mb-3 h-40 w-full overflow-hidden rounded-md">
//       <span className="absolute left-2 top-2 z-10 rounded bg-[#F0642C] px-2 py-0.5 text-[10px] font-semibold text-white">
//         {post.category || "Blog"}
//       </span>
//       <Image
//         src={post.image || "/placeholder-blog.jpg"}
//         alt={post.title}
//         fill
//         className="object-cover transition-transform duration-300 group-hover:scale-105"
//       />
//     </div>
//     <h3 className="mb-2 text-[15px] font-bold leading-snug text-[#1f2430] group-hover:text-[#F0642C]">
//       {post.title}
//     </h3>
//     <p className="mb-3 text-[13px] leading-relaxed text-gray-500">
//       {post.excerpt}
//     </p>
//     <div className="flex items-center gap-4 text-[11px] text-gray-400">
//       <span className="flex items-center gap-1">
//         <Calendar size={11} />
//         {post.publishedDate?.split("T")[0] || "2026-07-07"}
//       </span>
//     </div>
//   </article>
// );

// const getHeadingId = (heading: string) => {
//   // Simply use the heading text as the ID, matching what's set in useLayoutEffect
//   return `heading-${heading}`;
// };

// // Table of Contents Component
// const TableOfContents = ({
//   headings,
//   activeHeading,
//   open,
// }: {
//   headings: string[];
//   activeHeading: string;
//   open?: any;
// }) => {
//   const [isOpen, setIsOpen] = useState(open || false);

//   const scrollToHeading = (heading: string) => {
//     // Try multiple strategies to find and scroll to the heading
//     const strategies = [
//       // Strategy 1: Direct ID match (matching the useLayoutEffect pattern)
//       () => {
//         const id = `heading-${heading}`;
//         console.log("Trying ID:", id);
//         return document.getElementById(id);
//       },
//       // Strategy 2: Find by exact text content in h2
//       () => {
//         const allH2 = document.querySelectorAll('.blog-html h2, article h2');
//         console.log("Searching h2 elements:", allH2.length);
//         for (const h2 of allH2) {
//           if (h2.textContent?.trim() === heading.trim()) {
//             console.log("Found h2 by exact text:", heading);
//             return h2;
//           }
//         }
//         return null;
//       },
//       // Strategy 3: Case-insensitive text match
//       () => {
//         const allH2 = document.querySelectorAll('.blog-html h2, article h2');
//         const headingLower = heading.toLowerCase().trim();
//         for (const h2 of allH2) {
//           if (h2.textContent?.toLowerCase().trim() === headingLower) {
//             console.log("Found h2 by case-insensitive text:", heading);
//             return h2;
//           }
//         }
//         return null;
//       },
//       // Strategy 4: Partial text match
//       () => {
//         const allH2 = document.querySelectorAll('.blog-html h2, article h2');
//         const headingLower = heading.toLowerCase().trim();
//         for (const h2 of allH2) {
//           if (h2.textContent?.toLowerCase().trim().includes(headingLower)) {
//             console.log("Found h2 by partial text:", heading);
//             return h2;
//           }
//         }
//         return null;
//       }
//     ];

//     // Try each strategy
//     let foundElement = null;
//     for (const strategy of strategies) {
//       foundElement = strategy();
//       if (foundElement) {
//         console.log("Element found:", foundElement);
//         break;
//       }
//     }

//     if (foundElement) {
//       // Use scrollIntoView with smooth behavior
//       foundElement.scrollIntoView({
//         behavior: 'smooth',
//         block: 'start',
//         inline: 'nearest'
//       });

//       // Add a small delay to adjust for fixed headers
//       setTimeout(() => {
//         const headerOffset = 80; // Adjust this value based on your header height
//         const elementPosition = foundElement!.getBoundingClientRect().top;
//         const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

//         window.scrollTo({
//           top: offsetPosition,
//           behavior: 'smooth'
//         });
//       }, 100);
//     } else {
//       console.log("No element found for heading:", heading);
//     }

//     // Close mobile menu after clicking
//     if (window.innerWidth < 768) {
//       setIsOpen(false);
//     }
//   };

//   if (headings.length === 0) return null;

//   return (
//     <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6">
//       <div
//         className="flex items-center justify-between cursor-pointer"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         <h3 className="text-lg font-semibold text-neutral-900 flex items-center gap-2">
//           <Menu size={20} className="text-[#F86C43]" />
//           Table of Contents
//         </h3>
//         <span className="text-[#F86C43] text-sm">{isOpen ? "▼" : "▶"}</span>
//       </div>

//       <div
//         className={`mt-4 space-y-2 transition-all duration-300 ${isOpen ? "block" : "hidden"}`}
//       >
//         {headings.map((heading, index) => (
//           <button
//             key={index}
//             onClick={() => scrollToHeading(heading)}
//             className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all hover:bg-neutral-50 hover:text-[#F86C43] ${
//               activeHeading === heading
//                 ? "bg-[#F86C43]/10 text-[#F86C43] font-medium border-l-2 border-[#F86C43]"
//                 : "text-neutral-600"
//             }`}
//           >
//             {heading}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// // Main Component
// export default function BlogDetailPage({ blog, loading, res, slug }: BlogDetailPageProps) {
//   const router = useRouter();
//   const [headings, setHeadings] = useState<string[]>([]);
//   const [activeHeading, setActiveHeading] = useState<string>("");
//   const contentRef = useRef<HTMLDivElement>(null);

//   // Extract headings from content and add IDs
//   useLayoutEffect(() => {
//     if (blog?.data?.content) {
//       const tempDiv = document.createElement("div");
//       tempDiv.innerHTML = blog.data.content;

//       // Find all h2 tags and extract text
//       const h2Elements = tempDiv.querySelectorAll("h2");
//       const headingTexts: string[] = [];

//       h2Elements.forEach((h2, index) => {
//         const text = h2.textContent?.trim() || `Section ${index + 1}`;
//         headingTexts.push(text);

//         // Add ID to h2 for scrolling - using exact text as ID
//         const id = `heading-${text}`;
//         h2.id = id;
//       });

//       setHeadings(headingTexts);

//       // Update content with new IDs
//       if (contentRef.current) {
//         contentRef.current.innerHTML = tempDiv.innerHTML;
//       }
//     }
//   }, [blog]);

// const blogcount = async (currentCount: number, slug: string) => {
//   try {
//     const nextCount = Number(currentCount) + 1;

//     const response = await axiosInstance.put(`/admin/blogs/${slug}`, {
//       count: nextCount
//     });
//     return response.data;
//   } catch (error) {
//     console.error('Error incrementing blog count:', error);
//   }
// };

// useEffect(() => {

//   if (!blog?.data?.slug) return;

//   const timer = setTimeout(() => {
//     const currentCount = blog?.data?.count || 1000;
//     const blogSlug = blog?.data?.slug;

//     blogcount(currentCount, blogSlug);
//   }, 10 * 1000);

//   return () => clearTimeout(timer);

// }, [blog?.data?.slug]);

//   // Intersection Observer for active heading
//   useEffect(() => {
//     if (headings.length === 0) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const id = entry.target.id;
//             const heading = id.replace("heading-", "");
//             setActiveHeading(heading);
//           }
//         });
//       },
//       {
//         rootMargin: "-80px 0px -50% 0px",
//         threshold: 0.1,
//       },
//     );

//     // Observe all heading elements
//     headings.forEach((heading) => {
//       const element = document.getElementById(`heading-${heading}`);
//       if (element) {
//         observer.observe(element);
//       }
//     });

//     return () => observer.disconnect();
//   }, [headings]);

//   // Loading state
//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F86C43]"></div>
//       </div>
//     );
//   }

//   // Not found state
//   if (!blog) {
//     return (
//       <div className="flex flex-col justify-center items-center min-h-screen gap-4">
//         <h2 className="text-2xl font-semibold text-neutral-700">
//           Blog not found
//         </h2>
//         <button
//           onClick={() => router.push("/blog")}
//           className="text-[#F86C43] hover:underline"
//         >
//           Back to Blog
//         </button>
//       </div>
//     );
//   }

//   const data = blog.data;

//   return (
//     <div className="bg-neutral-50 min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//         {/* Breadcrumb */}
//         <nav className="text-sm text-neutral-500 mb-6">
//           <span
//             className="hover:text-[#F86C43] cursor-pointer transition-colors"
//             onClick={() => router.push("/")}
//           >
//             Home
//           </span>
//           <span className="mx-2">/</span>
//           <span
//             className="hover:text-[#F86C43] cursor-pointer transition-colors"
//             onClick={() => router.push("/blog")}
//           >
//             Blog
//           </span>
//           <span className="mx-2">/</span>
//           <span className="text-neutral-800 font-medium">{data.category}</span>
//         </nav>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
//           {/* Main Blog Content */}
//           <div className="lg:col-span-8">
//             {/* Hero Image */}
//             <div className="relative w-full h-64 md:h-108 rounded-2xl overflow-hidden mb-8 shadow-sm">
//               <img
//                 src={data.image}
//                 alt={data.title}
//                 className="w-full h-full object-contain"
//                 loading="eager"
//               />
//             </div>

//             {/* Title & Meta */}
//             <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 leading-tight">
//               {data.title}
//             </h1>

//             <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500 mb-8 pb-8 border-b border-neutral-200">
//               <div className="flex items-center gap-2">
//                 <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-bold text-neutral-600">
//                   {data.author?.charAt(0)?.toUpperCase() || "A"}
//                 </div>
//                 <span className="font-medium text-neutral-700 cursor-pointer" onClick={() => router.push(`/auther/${data?.authslug || 'sakshi-taneja'}`)}>
//                   {data.author || "Anonymous"}
//                 </span>
//               </div>
//               <span>•</span>
//               <span>
//                 {data.publishedDate
//                   ? new Date(data.publishedDate).toLocaleDateString("en-US", {
//                       year: "numeric",
//                       month: "long",
//                       day: "numeric",
//                     })
//                   : "Date not available"}
//               </span>
//             </div>

//             {/* Table of Contents - Desktop */}
//             {headings.length > 0 && (
//               <div className="mb-8 ">
//                 <TableOfContents
//                   headings={headings}
//                   activeHeading={activeHeading}
//                   open={true}
//                 />
//               </div>
//             )}

//             {/* Blog Content */}

//             <style>{`
//         .blog-html table {
//             width: 100%;
//             border-collapse: collapse;
//             margin: 20px 0;
//             font-size: 15px;
//             overflow-x: auto !important;
//         }

//         .blog-html table {
//           width: 100%;
//           table-layout: fixed;
//           border-collapse: collapse;
//         }

//         .blog-html table td,
//         .blog-html table th {
//           width: 50%;
//           padding: 12px;
//           border: 1px solid #e5e7eb;
//           word-break: break-word;
//           vertical-align: top;
//         }

//             .blog-html th,
//             .blog-html td {
//               border: 1px solid #e5e7eb;
//             }

//             .blog-html th {
//               background: #F46C44;
//               text-align: center;
//               color: white;
//               font-weight: 600;
//             }
//                   .blog-html tr {
//               text-align: center;
//             }
//                     .blog-html table * p {
//               padding: 10px;
//             }

//             .blog-html tr:nth-child(even) {
//               background-color: #f3ebeb;

//             }
//             .blog-html h2 {
//               font-size: 26px;
//               margin: 28px 0 12px;
//               font-weight: 700;
//               color: #00306a
//             }

//             .blog-html h2 * {
//               font-size: 26px;
//               margin: 28px 0 12px;
//               font-weight: 700;
//               color: #00306a
//             }

//             .blog-html h3 {
//               font-size: 20px;
//               margin: 22px 0 10px;
//               font-weight: 600;
//               color: #00306a

//             }

//             .blog-html h4 {
//               font-size: 18px;
//               margin: 18px 0 8px;
//               font-weight: 600;
//             }

//             .blog-html * a {
//               color: #240dbd;
//             }

//             .blog-html p {
//               line-height: 1.8;
//             }

//             .blog-html ul {
//               margin-left: 22px;
//               list-style: disc;
//             }

//             .blog-html ol {
//               margin-left: 22px;
//               list-style: decimal;
//             }

//             .blog-html li {
//               margin: 6px 0;
//             }

//             .blog-html figure.table {
//               overflow-x: auto;
//               margin: 20px 0;
//             }

//             .blog-html strong {
//               font-weight: 600;
//             }
//               html {
//               scroll-behavior: smooth;
//             }
//           `}</style>

//             <article
//               ref={contentRef}
//               dangerouslySetInnerHTML={{__html : blog.data.content}}
//               className="blog-html prose prose-lg max-w-none text-neutral-700 leading-relaxed"
//             />

//             {/* Related Posts Section */}
//             {res && res.length > 0 && (
//               <div className="mt-12 pt-8 border-t border-neutral-200">
//                 <h2 className="text-2xl font-bold text-neutral-900 mb-6">
//                   Related Posts
//                 </h2>
//                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//                   {res.map((post) => (
//                     <BlogCard
//                       key={post._id}
//                       post={post}
//                       onClick={() => router.push(`/blog/${post.slug}`)}
//                     />
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Sidebar */}
//           <div className="lg:col-span-4">
//             <div className="sticky top-24 space-y-2">
//               {/* Table of Contents - Desktop */}
//               {headings.length > 0 && (
//                 <div className="hidden lg:block">
//                   <TableOfContents
//                     headings={headings}
//                     activeHeading={activeHeading}
//                   />
//                 </div>
//               )}

//               <LeadForm />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
