"use client";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Mic,
  PlayCircle,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import PopupModal from "./popupModel";

/* Previous ServicesGrid markup is intentionally retired; this is the new learning-services layout. */
export default function ServicesGrid({ data, heading }: any) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const router = useRouter();
  const items = (heading?.items || data || []).slice(0, 4);
  const [firstTitle, secondTitle] = (
    heading?.fields?.title || "Learn Smarter, || Score Higher"
  ).split("||");
  const subtitle =
    heading?.fields?.subtitle ||
    "Interactive classes, expert guidance, and smart practice tools to help you build skills, gain confidence, and achieve top scores.";
  const icons = [PlayCircle, BookOpen, Mic, UserRound];
  const fallbackImages = [
    "/services/card-live.webp",
    "/services/card-ai.webp",
    "/services/card-private.webp",
    "/services/card-class.webp",
  ];
  const action = (item: any) => {
    if (item?.buttonAction === "Popup" || item?.link === "*")
      return setIsPopupOpen(true);
    if (item?.link) return window.location.assign(item.link);
    if (item?.slug) return router.push(item.slug);
    setIsPopupOpen(true);
  };
  return (
    <section className="relative overflow-hidden bg-[#fffaf7] px-4 py-10 mb-10 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#f36d45]/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#17243c] sm:text-4xl">
            {firstTitle?.trim()}{" "}
            <span className="text-[#f36d45]">{secondTitle?.trim()}</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-800  sm:text-lg">
            {subtitle}
          </p>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.8fr_1fr]">
          <div className="grid gap-6 sm:grid-cols-2">
            {items.map((item: any, index: number) => {
              const [description] = (item?.content || "").split("||");
              return (
                <article
                  key={item?._id || index}
                  className="flex min-h-[200px] flex-col rounded-[28px] border border-gray-100 bg-white p-1.5 transition hover:-translate-y-1"
                >
                  <div className="flex flex-1 gap-4">
                    <div className="flex h-full w-40 shrink-0 items-center justify-center overflow-hidden rounded-[24px] bg-[#fff0e9]">
                      <img
                        src={item?.image || fallbackImages[index]}
                        alt={item?.heading || "Learning service"}
                        className="h-full w-full scale-110 object-contain"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col py-2">
                      <h3 className="text-lg font-bold leading-tight text-[#17243c]">
                        {item?.heading || "Learning Service"}
                      </h3>
                      <p className="mt-1 text-sm text-gray-800 leading-relaxed">
                        {description}
                      </p>
                      <button
                        type="button"
                        onClick={() => action(item)}
                        className="mt-1 inline-flex w-fit items-center gap-2 rounded-lg bg-[#f36d45] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#df5935]"
                      >
                        {item?.Buttonlabel || "Explore Now"}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[34px] bg-[#fff0e9] p-8 text-center">
            <img
              src="/services/aihome.webp"
              alt="AI learning assistant"
              className="max-h-[300px] w-full object-contain"
            />
          </div>
        </div>
      </div>
      <PopupModal isPopupOpen={isPopupOpen} setIsPopupOpen={setIsPopupOpen} />
    </section>
  );
}

// "use client";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import PopupModal from "./popupModel";
// import { useState } from "react";

// export default function ServicesGrid({ data, heading }: any) {
//   const [isPopupOpen, setIsPopupOpen] = useState(false);
//   const router = useRouter();

//   // Extract title and split by "||"
//   const title = heading?.fields?.title || "Four Ways to Learn. || One Standard of Excellence.";
//   const titleParts = title?.split("||") || ["Four Ways to Learn.", "One Standard of Excellence."];
//   const subtitle = heading?.fields?.subtitle || "Whether you prefer the energy of live classrooms, the intimacy of 1-on-1 sessions, or the freedom of self-paced AI coaching—we deliver world-class preparation in the format that fits your life.";

//   // The items array from your data
//   const items = heading?.items || data || [];

//   const handleCardAction = (item: any) => {
//     if (item?.buttonAction === "Popup" || item?.link === "*") {
//       setIsPopupOpen(true);
//       return;
//     }

//     if (item?.buttonAction === "Custom URL" || (!item?.buttonAction && item?.link && item.link !== "*")) {
//       const url = item?.link?.trim();
//       if (url) window.location.assign(url);
//       return;
//     }

//     // Keep the existing card behavior for content that has not been configured yet.
//     if (item?.slug) router.push(item.slug);
//     else setIsPopupOpen(true);
//   };

//   return (
//     <section className="py-2 bg-[#fff] overflow-hidden">
//       <div className="container mx-auto px-4">
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-semibold md:leading:7 lg:leading-10">
//             <span className="text-primary">{titleParts[0]?.trim() || "Four Ways to Learn."}</span>{" "}
//             <span className="">{titleParts[1]?.trim() || "One Standard of Excellence."}</span>
//           </h2>
//           <p className="my-6 md:text-lg leading-relaxed text-justify">
//             {subtitle}
//           </p>
//         </div>

//         <div className="hidden lg:block min-h-[800px] flex items-center justify-center">
//           <div
//             className="relative w-[900px] h-[800px] mx-auto"
//             style={{
//               backgroundImage: 'url("/home/3.png")',
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//               backgroundSize: "contain",
//             }}
//           >
//             {items?.length > 0 && (
//               <>
//                 <div className="absolute top-20 left-[260px] w-[280px]">
//                   <Card item={items[0]} onAction={handleCardAction} />
//                 </div>

//                 <div className="absolute top-[260px] right-20 w-[280px]">
//                   <Card item={items[1]} onAction={handleCardAction} />
//                 </div>

//                 <div className="absolute bottom-30 left-[260px] w-[280px]">
//                   <Card item={items[2]} onAction={handleCardAction} />
//                 </div>

//                 <div className="absolute top-[330px] left-0 w-[280px]">
//                   <Card item={items[3]} onAction={handleCardAction} />
//                 </div>
//               </>
//             )}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
//           {items?.map((item: any, index: number) => (
//             <Card key={index} item={item} onAction={handleCardAction} />
//           ))}
//         </div>
//       </div>
//             <PopupModal isPopupOpen={isPopupOpen} setIsPopupOpen={setIsPopupOpen}/>

//     </section>
//   );
// }

// type CardProps = {
//   item: {
//     heading?: string;
//     content?: string;
//     buttonText?: string;
//     image?: string;
//     link?: string;
//   };
//   onAction?: (item: any) => void;
// };

// function Card({ item, onAction }: CardProps) {
//   console.log(item)

//   if (!item) return null;

//   // Parse content and button text from the content field
//   const contentParts = item.content?.split("||") || ["", ""];
//   const description = contentParts[0]?.trim() || "";
//   const buttonText = item?.Buttonlabel || "Learn More";

//   return (
//     <div className="bg-white md:rounded-3xl p-2 shadow-md border border-orange-100 hover:-translate-y-2 transition-all duration-300">
//       {item.heading && (
//         <h3 className="text-center text-base font-semibold text-gray-800">
//           {item.heading}
//         </h3>
//       )}
//       <p className="text-gray-600 lg:text-center mt-2 leading-5 text-justify text-sm">
//         {description}
//       </p>
//       <div className="mt-2 flex justify-center">
//         <button
//           className="bg-[#f36d45] text-white px-5 py-2 text-sm hover:bg-orange-600 transition cursor-pointer"
//           onClick={() => onAction?.(item)}
//         >
//           {buttonText}
//         </button>

//       </div>

//     </div>

//   );
// }

// "use client";
// import Image from "next/image";
// import { useRouter } from "next/navigation";

// export default function ServicesGrid({ data }: any) {
//   return (
//     <section className="py-2 bg-[#fff] overflow-hidden">
//       <div className="container mx-auto px-4">
//         <div className="max-w-4xl mx-auto text-center ">
//           <div className="text-2xl md:text-3xl lg:text-5xl">
//             <span className="text-[#f26e46]">Four Ways to Learn.</span>{" "}
//             <span className="text-gray-800"> One Standard of Excellence. </span>
//           </div>
//           <p className="mt-6 text-lg text-gray-600 leading-relaxed">
//             Whether you prefer the energy of live classrooms, the intimacy of
//             1-on-1 sessions, or the freedom of self-paced AI coaching—we deliver
//             world-class preparation in the format that fits your life.
//           </p>
//         </div>

//         <div className="hidden lg:block min-h-[800px] flex items-center justify-center">
//           <div
//             className="relative w-[900px] h-[800px] mx-auto"
//             style={{
//               backgroundImage: 'url("/home/3.png")',
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat",
//               backgroundSize: "contain",
//             }}
//           >
//             <div className="absolute top-20 left-[260px] w-[280px]">
//               <Card item={data?.[0]} />
//             </div>

//             <div className="absolute top-[260px] right-20 w-[280px]">
//               <Card item={data?.[1]} />
//             </div>

//             <div className="absolute bottom-30 left-[260px] w-[280px]">
//               <Card item={data?.[2]} />
//             </div>

//             <div className="absolute top-[350px] left-0 w-[280px]">
//               <Card item={data?.[3]} />
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
//           {data?.map((item: any, index: number) => (
//             <Card key={index} item={item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// type CardProps = {
//   item: {
//     title: string;
//     description: string;
//     buttonText: string;
//     image: string;
//   };
// };

// function Card({ item }: CardProps) {
//   const router = useRouter();

//   if (!item) return null;

//   return (
//     <div className="bg-white rounded-3xl p-2 shadow-md border border-orange-100 hover:-translate-y-2 transition-all duration-300">

//       <p className="text-gray-600 text-center mt-2 leading-relaxed text-sm">
//         {item.description}
//       </p>
//       <div className="mt-2 flex justify-center">
//         <button className="bg-orange-500 text-white px-5 py-2 rounded-full text-sm hover:bg-orange-600 transition cursor-pointer" onClick={() => router.push(item.link)}>
//           {item.buttonText}
//         </button>
//       </div>
//     </div>
//   );
// }
