"use client";

type Student = {
  _id?: string;
  name?: string;
  image?: string;
  score?: string | number;
  colorCode?: string;
};

function StudentCard({ student, category }: { student?: Student; category: string }) {
  return (
    <div className="w-[94px] shrink-0 overflow-hidden bg-[#fff8f3] sm:w-[122px] lg:w-[132px]">
      <div className="h-[94px] bg-[#f2efed] sm:h-[116px] lg:h-[120px]">
        {student?.image ? (
          <img
            src={student.image}
            alt={student.name ? `${student.name}, ${category} student` : `${category} student`}
            className="h-full w-full object-cover object-top"
            loading="eager"
            decoding="async"
          />
        ) : (
          <div className="h-full w-full bg-[#f2efed]" />
        )}
      </div>
      <p
        className="truncate px-1 py-0.5 text-center text-[10px] font-semibold text-white sm:text-sm"
        style={{ backgroundColor: student?.colorCode || "#0197B2" }}
      >
        {student?.name || category}
      </p>
      <p className="bg-[#FFF0E5] px-1 py-1 text-center text-sm font-extrabold leading-none text-[#333] sm:text-xl">
        {student?.score || "—"}
      </p>
    </div>
  );
}

function SlidingRow({ students, category, direction }: {
  students: Student[];
  category: string;
  direction: "left" | "right";
}) {
  const cards = students.length
    ? Array.from({ length: 4 }, (_, index) => students[index % students.length])
    : Array.from({ length: 4 }, () => ({}));

  return (
    <div className="overflow-hidden" aria-label={`${category} student results`}>
      <div
        className="test-prep-student-track"
        style={{ animation: `test-prep-slide-${direction} 32s linear infinite` }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-3 sm:gap-5" aria-hidden={copy === 1}>
            {cards.map((student, index) => (
              <StudentCard key={`${student._id || "student"}-${index}-${copy}`} student={student} category={category} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudentsSlider({ data, category = "Test Prep", badgeImage }: {
  data: Student[];
  category?: string;
  badgeImage?: string;
}) {
  const students = Array.isArray(data) ? data : [];
  const top = students.slice(0, 4);
  const bottom = students.length > 4 ? students.slice(4, 8) : students.slice(0, 4).reverse();

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[700px] px-1 pb-5 pt-9 sm:px-3 sm:pb-8 sm:pt-11" aria-label={`${category} student achievements`}>
      <div className="relative border-2 border-[#cfc9c5] bg-white pb-4 pl-2 pr-2 pt-7 sm:pb-7 sm:pl-10 sm:pr-9 sm:pt-9">
        <div className="pointer-events-none absolute -top-[41px] left-1/2 z-20 w-[70px] -translate-x-1/2 sm:-top-[65px] sm:w-[90px]">
          <img src="/test-prep/binder-clip.png" alt="" className="w-full" />
        </div>
        <div className="pointer-events-none absolute -left-1 -top-7 z-10 -rotate-16 border border-[#eee5dc] bg-white px-2 py-1 shadow-[0_4px_14px_rgba(0,0,0,0.18)] sm:-left-5 sm:px-4">
          {badgeImage ? <img src={badgeImage} alt="" className="inline-block h-6 w-full object-contain sm:h-8" /> : null}

        </div>
        <span className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 rotate-180 text-sm font-semibold uppercase tracking-[0.16em] text-[#8b817b]/70 [writing-mode:vertical-rl] sm:block">
          Top Achievers
        </span>
        <div className="space-y-3 sm:space-y-5">
          <SlidingRow students={top} category={category} direction="left" />
          <SlidingRow students={bottom} category={category} direction="right" />
        </div>
      </div>
      <img
        src="/test-prep/tape.webp"
        alt=""
        className="pointer-events-none absolute -bottom-1 -right-1 z-10 w-16 rotate-[-1deg] sm:-bottom-4 sm:-right-8 sm:w-30"
      />
    </div>
  );
}



// import { Swiper, SwiperSlide } from "swiper/react";
// import { EffectCoverflow, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/effect-coverflow";
// import { useState } from "react";

// export function StudentsSlider({ data }) {
//   const [activeIndex, setActiveIndex] = useState(0);

//   return (
//     <div className="w-full max-w-7xl mx-auto overflow-hidden">
//       <Swiper
//         modules={[EffectCoverflow, Autoplay]}
//         effect="coverflow"
//         centeredSlides
//         onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
//         loop
//         grabCursor
//         slidesPerView={"auto"}
//         spaceBetween={40}
//         speed={700}
//         autoplay={{
//           delay: 2500,
//           disableOnInteraction: false,
//         }}
//         coverflowEffect={{
//           rotate: 0,
//           stretch: 10,
//           depth: 80,
//           modifier: 1,
//           scale: 1,
//           slideShadows: false,
//         }}
//         breakpoints={{
//           320: {
//             spaceBetween: 2,
//             coverflowEffect: { stretch: 5, depth: 60, scale: 0.8 }
//           },
//           480: {
//             spaceBetween: 10,
//             coverflowEffect: { stretch: 8, depth: 60, scale: 0.9 }
//           },
//           640: {
//             spaceBetween: 30,
//             coverflowEffect: { stretch: 15, depth: 80, scale: 0.9 }
//           },
//           768: {
//             spaceBetween: 40,
//             coverflowEffect: { stretch: 20, depth: 100, scale: 0.9 }
//           },
//           1024: {
//             spaceBetween: 50,
//             coverflowEffect: { stretch: 30, depth: 160, scale: 0.9 }
//           }
//         }}
//         className="students-swiper py-6 sm:py-8 md:py-10 lg:py-12"
//       >
//         {data.map((item, i) => {
//           const len = data.length;
//           const current = i % len;
//           const diff = (current - activeIndex + len) % len;

//           let translate = "";

//           if (diff === 0) {
//             translate = "-translate-y-2 sm:-translate-y-3 md:-translate-y-4";
//           } else if (diff === 1 || diff === len - 1) {
//             translate = "-translate-y-3 sm:-translate-y-4 md:-translate-y-6";
//           } else if (diff === 2 || diff === len - 2) {
//             translate = "translate-y-3 sm:translate-y-4 md:translate-y-6";
//           } else if (diff === 3 || diff === len - 3) {
//             translate = "-translate-y-3 sm:-translate-y-4 md:-translate-y-6";
//           }

//           return (
//             <SwiperSlide
//               key={i}
//               className="!w-[180px] sm:!w-[200px] md:!w-[220px] lg:!w-[260px] py-6 sm:py-8 md:py-10 lg:py-12 transition-transform duration-500"
//             >
//               {({ isActive }) => (
//                 <div
//                   className={`group relative bg-white shadow-[0_20px_40px_-15px_rgba(58,13,31,0.25)]
//                     p-2 sm:p-2.5 ring-black/5 overflow-hidden transition-all duration-500
//                     ${translate}
//                     ${isActive
//                       ? "scale-100 sm:scale-102 md:scale-103 opacity-100 shadow-[0_30px_60px_-20px_rgba(58,13,31,0.45)]"
//                       : "opacity-70 sm:opacity-80 md:opacity-90"
//                     }`}
//                 >
//                   <div
//                     className="relative w-full h-full bg-gradient-to-bl bg-[#FE8E6D] from-[#FE8E6D] to-white"
//                     // style={{
//                     //   background: `linear-gradient(to bottom left, ${item?.colorCode || '#FE8E6D'}, #ffffff)`
//                     // }}
//                   >
//                     <img
//                       src={item?.image}
//                       width={410}
//                       height={486}
//                       className="h-full w-48 mx-auto object-contain duration-500"
//                       alt={item?.name}
//                     />

//                     <span
//                       className="absolute bottom-0 flex justify-center w-full text-xs sm:text-sm md:text-2xl text-center font-semibold text-white px-2 py-1 sm:py-0"
//                       style={{ backgroundColor: item?.colorCode || '#0b5294' }}
//                     >
//                       {item?.course || "GRE"}
//                     </span>
//                   </div>


//                   <div className="p-1.5 sm:px-6 sm:pb-3 text-left">
//                     <div className="text-sm sm:text-base md:text-lg font-semibold text-[#1a1a1a] leading-tight truncate">
//                       {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
//                     </div>
//                     <div className="text-xs sm:text-sm font-medium text-neutral-500 mt-1">
//                       Standardized Test Results
//                     </div>
//                     <div className="text-xs sm:text-sm font-medium text-neutral-500">Score</div>
//                     <div className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-extrabold text-[#ff5722] leading-none mt-1">
//                       {item?.score}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </SwiperSlide>
//           );
//         })}
//       </Swiper>
//     </div>
//   );
// }
