"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useGlobal } from "@/hooks/AppStateContext";
import CountryDescription from "./country-description";

export function Consultants({ data, finalCtaSection, countryLayout = false, richAnswers = false }: any) {
 
  
  if (!data || !data.fields) {
    return null; 
  }

  return (
    <section className="bg-gray-100">
    <div className={countryLayout ? "mx-auto mb-8 max-w-7xl rounded-xl px-4 lg:px-2 py-8" : "max-w-7xl mx-auto rounded-xl py-8 mb-8"}>
      <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-semibold mb-8">
        {data.fields.title?.split("||")[0]?.trim()}{data.fields.title?.split("||")[1]?.trim() ? " " : ""}
        <span className="text-primary">
          {data.fields.title?.split("||")[1]?.trim()}
        </span>
      </h2>

     <div className={countryLayout ? "space-y-2" : "space-y-2 px-3 xl:px-0"}>
  {data.fields.items?.map((item: any, index: number) => (
    <details
      key={item.id || index}
      className="group border-b border-gray-100 last:border-b-0 bg-white rounded-2xl px-4 "
    >
      <summary
        className="flex items-center justify-between w-full py-4 text-left cursor-pointer list-none"
      >
        <span className="font-medium text-gray-800 text-sm md:text-lg">
          {item.question}
        </span>

        <span className="ml-4 flex-shrink-0">
          <Plus className="w-5 h-5 text-gray-500 group-open:hidden" />
          <Minus className="w-5 h-5 text-[#F36C45] hidden group-open:block" />
        </span>
      </summary>

      <div className="pb-4 text-justify leading-relaxed text-base text-gray-600">
        {richAnswers ? <CountryDescription value={item.answer} /> : item.answer}
      </div>
    </details>
  ))}
</div>

      {/* <CallToActionSection finalCtaSection={finalCtaSection} /> */}
    </div>
    </section>
  );
}

function CallToActionSection({ finalCtaSection }: any) {
  const {UserNavigate} = useGlobal()
  const router = useRouter();

  return (
    <section className="relative overflow-hidden flex items-center py-6 mt-8 ">
      {/* Main Orange Banner Container */}
      <div className=" w-full mx-auto bg-[#FF6A13] rounded-[24px] overflow-hidden 
      flex flex-col md:flex-row items-center justify-between p-6 md:p-8 gap-6 min-h-[160px]"
      >
        {/* Left Side: Animated Character Image */}
        <motion.div
          // initial={{ x: '-150%', opacity: 0 }}
          // whileInView={{ x: 0, opacity: 1 }} // Triggers when element is visible
          // viewport={{ once: true, amount: 0.2 }} // Fires only once when 20% visible
          // transition={{
          //   type: 'spring',
          //   stiffness: 60,
          //   damping: 15,
          //   duration: 1
          // }}
          initial={{ x: "-150%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            type: "spring",
            stiffness: 60,
            damping: 15,
            duration: 1,
          }}
          className="flex-shrink-0 z-10 w-[180px] md:w-[220px] md:absolute md:left-8 md:bottom-0"
        >
          <img
            src="/footer.png"
            alt="Student reading on beanbag"
            className="w-full h-auto object-contain block"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between w-full md:pl-[240px] gap-6 text-center md:text-left"
        >
          {/* Text Content */}
          <div className="text-white max-w-xl">
            <h6 className="text-2xl md:text-4xl font-bold tracking-tight mb-2">
              {finalCtaSection?.title || "Ready to Achieve Your Dreams?"}
            </h6>
            <p className="text-sm md:text-base opacity-90 font-medium">
              {finalCtaSection?.subtitle ||
                "Join thousands of successful students and start your journey today."}
            </p>
          </div>

          {/* Call to Action Button */}
          <button
            onClick={UserNavigate}
            className="flex-shrink-0 flex items-center gap-2 bg-white text-[#FF6A13] font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-opacity-95 transition-all whitespace-nowrap"
          >
            {finalCtaSection?.buttonText || "Enroll Now"}
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5l6.75 6.75-6.75 6.75M19.5 12H9"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
