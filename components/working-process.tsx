// WorkingProcess.tsx
"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useGlobal } from "@/hooks/AppStateContext"
import PopupModal from "./popupModel"

export function WorkingProcess({ data }: { data: any }) {
  const { UserNavigate } = useGlobal();
  const [isMobile, setIsMobile] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const fields = data?.fields || {};

  const handleButtonClick = () => {
    if (fields.buttonAction === "Popup") {
      setIsPopupOpen(true);
      return;
    }

    if (fields.buttonAction === "Custom URL") {
      const url = fields.buttonUrl?.trim();
      if (url) window.location.assign(url);
      return;
    }

    UserNavigate();
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <section className="py-1 ">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-0">
        {/* Header Section */}
        <div className="text-center max-w-6xl mx-auto mb-8">
          {/* <div 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-center"
            dangerouslySetInnerHTML={{ __html: data.fields.title }} 
          /> */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-center">
            {data.fields.title.split("||")[0]}
            <span className="text-primary">{data.fields.title.split("||")[1]}</span>
          </h2>
          <p className=" text-base text-gray-800 sm:text-lg md:text-lg mt-3 mx-auto text-center px-2 sm:px-4">
            {data.fields.subtitle}
          </p>
        </div>

        {/* Use grid for better sticky support */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Steps - Left Column */}
          <div className="lg:col-span-8 space-y-1 sm:space-y-4 px-2 sm:px-4">
            {data.fields.items.map((step: any, i: number) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col sm:flex-row gap-4 group
                  transition-all duration-300 "
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center  rounded-full transition-all duration-300">
                        <img 
                          src={IconComponent} 
                          alt=""
                          className=" w-fullh-full object-contain"
                        />
                      </div>
                      {/* <span className="absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 bg-[#f26e46] text-white text-xs sm:text-sm font-bold rounded-full flex items-center justify-center">
                        {i + 1}
                      </span> */}
                    </div>
                    
                    <p className="text-lg md:text-xl font-bold text-[#f26e46] sm:hidden">
                      {step.title}
                    </p>
                  </div>
                  
                  <div className="flex-1">
                    <p className="text-xl sm:text-xl font-bold text-[#f26e46] mb-1 hidden sm:block">
                      {step.title}
                    </p>
                    <p className="text-gray-800 text-justify sm:text-base">
                      {step.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Image - Right Column with Sticky */}
          <div className="hidden lg:block lg:col-span-4">
            <div 
              className="sticky top-8 " 
              style={{ 
                position: 'sticky',
                top: '6rem',
                alignSelf: 'flex-start'
              }}
            >
              <div className=" relative h-[600px] w-full">
                <Image
                  src={data?.fields?.image || "/image/steps.png"}
                  alt={data?.fields?.imageAlt || data?.fields?.title || "Working Process"}
                  fill
                  className="object-contain rounded-2xl"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Mobile Image */}
          {/* {isMobile && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:hidden col-span-1 mt-4"
            >
              <div className="relative max-w-sm mx-auto h-[500px] w-full">
                <Image
                  src={data?.fields?.image || "/image/steps.png"}
                  alt={data?.fields?.imageAlt || data?.fields?.title || "Working Process"}
                  fill
                  className="object-contain rounded-2xl"
                />
              </div>
            </motion.div>
          )} */}
        </div>
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={handleButtonClick}
            className="inline-flex items-center gap-2 rounded-md bg-[#f26e46] px-7 py-3 text-base font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-[#df5d37]"
          >
            {fields.buttonText || "Start Your Preparation"} <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <PopupModal isPopupOpen={isPopupOpen} setIsPopupOpen={setIsPopupOpen} />
    </section>
  );
}
