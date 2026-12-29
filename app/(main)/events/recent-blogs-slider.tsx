"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  CalendarDays,
} from "lucide-react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { getBlogCategories } from "@/app/lib/blog-categories";

type BlogCard = {
  _id?: string;
  title: string;
  slug: string;
  image?: string;
  category?: string | { name?: string };
  categories?: string[];
  metaDescription?: string;
  publishedDate?: string;
  createdAt?: string;
};

export default function RecentBlogsSlider({ category, countryLayout = false, heading }: { category?: string; countryLayout?: boolean; heading?: string } = {}) {
  const [blogs, setBlogs] = useState<BlogCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: "1", limit: "6" });
    if (category?.trim()) params.set("category", category.trim());
    setLoading(true);
    fetch(`/api/admin/blogs?${params}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load recent blogs");
        return response.json();
      })
      .then((result) =>
        setBlogs(
          Array.isArray(result?.data)
            ? result.data.filter((item: BlogCard) => item?.slug)
            : [],
        ),
      )
      .catch((error: any) => {
        if (error?.name !== "AbortError")
          console.error("Recent blogs API error:", error);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [category]);

  return (
    <section className={countryLayout ? "mx-auto max-w-7xl px-4 lg:px-2 py-10 sm:py-12" : "mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 xl:px-1"}>
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.17em] text-[#F36D45]">
            Fresh from the blog
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {heading || "Keep your preparation moving"}
          </h2>
        </div>
        <Link
          href="/blog"
          className="hidden items-center gap-2 text-sm font-bold text-[#D95C39] sm:inline-flex"
        >
          All articles <ArrowRight size={16} />
        </Link>
      </div>
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-2xl bg-[#FFF4EF]"
            />
          ))}
        </div>
      ) : blogs.length ? (
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={16}
          slidesPerView={1.08}
          // navigation
          pagination={{ clickable: true }}
          loop={blogs.length > 3}
          autoplay={
            blogs.length > 1
              ? {
                  delay: 4200,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className="event-blog-swiper !pb-12"
        >
          {blogs.map((blog) => {
            const categories = getBlogCategories(blog);
            const date = blog.createdAt;
            return (
              <SwiperSlide key={blog._id || blog.slug} className="!h-auto">
                <Link
                  href={`/blog/${blog.slug}`}
                  className="group flex h-full min-h-[335px] flex-col overflow-hidden m-1 rounded-[1.4rem] border border-[#F0E5DF] bg-white shadow-[0_10px_35px_rgba(80,48,32,.05)] transition hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(80,48,32,.12)]"
                >
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#FFF0BE] to-[#FFB09D] ">
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-gray-100">
                      {blog.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-[#F36D45]">
                          <BookOpenText size={48} />
                        </div>
                      )}
                    </div>
                    <span className="absolute right-0 top-0 max-w-[85%] rounded-bl-2xl bg-[#F36D45] px-4 py-2 text-xs font-bold text-white shadow-sm">
                      {categories.join(" · ") || "Study tips"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    <h3 className="line-clamp-2 text-lg font-bold leading-snug text-[#292522] transition-colors group-hover:text-[#D95C39]">
                      {blog.title}
                    </h3>
                    {blog.metaDescription && (
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#756A65]">
                        {blog.metaDescription}
                      </p>
                    )}
                    <div className="mt-auto flex items-center justify-between pt-5 text-xs font-semibold text-[#9A8880]">
                      {date ? (
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={14} />
                          {new Date(date).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      ) : (
                        <span>Ooshas Prep</span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E56440]">
                        Read article <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#E9C8B9] bg-[#FFF8F4] p-8 text-center text-sm text-[#756A65]">
          New study guides are coming soon.{" "}
          <Link href="/blog" className="font-bold text-[#D95C39]">
            Browse the blog
          </Link>
        </div>
      )}
      <Link
        href="/blog"
        className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-[#D95C39] sm:hidden"
      >
        All articles <ArrowRight size={16} />
      </Link>
      <style jsx global>{`
        .event-blog-swiper .swiper-button-next,
        .event-blog-swiper .swiper-button-prev {
          color: #f36d45;
          background: white;
          border: 1px solid #f0d8cc;
          border-radius: 9999px;
          width: 40px;
          height: 40px;
          box-shadow: 0 5px 18px rgba(41, 37, 34, 0.12);
        }
        .event-blog-swiper .swiper-button-next:after,
        .event-blog-swiper .swiper-button-prev:after {
          font-size: 14px;
          font-weight: 800;
        }
        .event-blog-swiper .swiper-pagination-bullet {
          background: #f36d45;
          opacity: 0.3;
        }
        .event-blog-swiper .swiper-pagination-bullet-active {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
