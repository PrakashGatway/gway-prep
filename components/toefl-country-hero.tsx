"use client";

import { useState } from "react";
import { Mail, MapPin, Send, Smartphone, UserRound } from "lucide-react";
import FormSection from "./formSection";
import PopupModal from "./popupModel";
import "flag-icons/css/flag-icons.min.css";

export default function ToeflCountryHero({ country, flag, content = {} }: {
  country: string; flag: string;
  content?: { title?: string; description?: string; buttonText?: string; buttonAction?: string; buttonUrl?: string; mockButtonText?: string; mockButtonAction?: string; mockButtonUrl?: string };
}) {
  const [popup, setPopup] = useState(false);
  const title = content.title || `TOEFL Coaching for ${country} University Admissions`;
  const countryIndex = title.indexOf(country);
  const flagCode = Array.from(flag || "").map(char => String.fromCharCode((char.codePointAt(0) || 0) - 127397).toLowerCase()).join("");
  const safeUrl = (url?: string) => url && /^(\/(?!\/)|https?:\/\/|#)/i.test(url.trim()) ? url.trim() : "";
  const action = (kind?: string, url?: string) => {
    if (kind === "Custom URL") { if (safeUrl(url)) window.location.assign(safeUrl(url)); }
    else if (kind === "Popup") setPopup(true);
    else if (safeUrl(url)) window.location.assign(safeUrl(url));
    else document.getElementById("course-inquiry")?.scrollIntoView({ behavior: "smooth" });
  };
  const config: any = {
    steps: [{ step: 1, title: "", icon: Send, fields: ["fullName", "email", "phone", "city", "programs"], button: "submit" }],
    fields: [
      { name: "fullName", label: "Student name", type: "text", required: true, step: 1, icon: UserRound },
      { name: "email", label: "Email address", type: "email", required: true, step: 1, icon: Mail },
      { name: "phone", label: "Contact number", type: "tel", required: true, step: 1, icon: Smartphone },
      { name: "city", label: "City", type: "text", required: true, step: 1, icon: MapPin },
      { name: "programs", label: "Which program are you looking for?", type: "select", required: true, step: 1, options: [{ value: "TOEFL", label: "TOEFL" }] },
    ],
    submit: { label: "Send Message", variant: "primary", size: "large", position: "bottom", onSuccess: { message: "Thank you! Our team will get back to you shortly.", redirect: "/thank-you" } },
  };
  return <section className="bg-[linear-gradient(115deg,#e9e8ef,#e5def1)] py-10 sm:py-14 lg:py-20">
    <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 lg:grid-cols-[1.6fr_0.9fr] lg:gap-12 lg:px-2">
      <div>
        <span className="mb-4 inline-flex rounded-full border border-[#cdd5df] bg-white/60 px-3 py-1.5 text-sm font-semibold text-[#49348a]">{country} study abroad</span>
        <h1 className="text-3xl font-extrabold leading-[1.15] tracking-[-0.035em] text-[#202e3b] sm:text-4xl lg:text-[44px] xl:text-[52px]">
          {title.includes("{flag}") ? <>
            {title.slice(0, title.indexOf("{flag}"))}
            {flagCode.length === 2 && <span className={`fi fi-${flagCode} inline-block text-[0.8em] align-middle`} role="img" aria-label={`${country} flag`}/>}
            {title.slice(title.indexOf("{flag}") + "{flag}".length)}
          </> : countryIndex >= 0 ? <>{title.slice(0, countryIndex)}
            {flagCode.length === 2 && <><span className={`fi fi-${flagCode} inline-block text-[0.8em]`} role="img" aria-label={`${country} flag`}/> <br/></>}
            <span className="text-[#6040a0]">{title.slice(countryIndex, countryIndex + country.length + (title.slice(countryIndex + country.length).startsWith(" University") ? 11 : 0))}</span>{title.slice(countryIndex + country.length + (title.slice(countryIndex + country.length).startsWith(" University") ? 11 : 0))}
          </> : <>{title} {flagCode.length === 2 && <span className={`fi fi-${flagCode} inline-block text-[0.8em]`} role="img" aria-label={`${country} flag`}/>}</>}
        </h1>
        <p className="mt-5 max-w-4xl text-base leading-[1.6] text-[#172b3e] sm:text-xl">
          {content.description || `Build confidence in Reading, Listening, Speaking and Writing with a focused TOEFL iBT study plan. Prepare for the English-language requirements of your chosen ${country} university.`}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={() => action(content.buttonAction, content.buttonUrl)} className="rounded-lg bg-[#20292e] px-5 py-3 font-bold text-white">{content.buttonText || "Schedule a Call"}</button>
          <a href={`https://wa.me/919166146538?text=${encodeURIComponent(`I am interested in TOEFL coaching in ${country}.`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#6040a0] px-5 py-3 font-bold text-white">Chat on WhatsApp</a>
          <button type="button" onClick={() => action(content.mockButtonAction || "Custom URL", content.mockButtonUrl || "https://dashboard.ooshasprep.com/practice-tests")} className="rounded-lg border border-[#90a5b3] px-5 py-3 font-bold text-[#49348a]">{content.mockButtonText || "Try Free Practice"}</button>
        </div>
      </div>
      <div id="course-inquiry" className="scroll-mt-24 border border-[#bdc8d1] bg-[#fafbfc] p-5 sm:p-6">
        <h2 className="text-xl font-bold text-[#202e3b] sm:text-2xl">Plan your next score milestone</h2>
        <p className="mt-1 text-sm leading-6 text-[#40546d]">Share your details to request a TOEFL demo and batch information.</p>
        <div className="mt-3"><FormSection FORM_CONFIG={config} shadowless fullWidthButton mutedIcons floatingInputs submitColor="#6040a0"/></div>
      </div>
    </div>
    <PopupModal isPopupOpen={popup} setIsPopupOpen={setPopup} courseTitle="TOEFL"/>
  </section>;
}
