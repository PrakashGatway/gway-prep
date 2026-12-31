"use client";

import { MapPin, Send, UserRound, Mail, Smartphone } from "lucide-react";
import FormSection from "./formSection";
import PopupModal from "./popupModel";
import CountryDescription from "./country-description";
import { useState } from "react";
import "flag-icons/css/flag-icons.min.css";

export default function CourseCountryHero({ course, country, flag, content = {}, descriptionHtml, variant, mockUrl, pteSettings }: { course: string; country: string; flag: string; descriptionHtml?: string; variant?: "ielts" | "pte" | "gmat" | "gre"; mockUrl?: string; pteSettings?: { formTitle?: string; formDescription?: string; whatsappUrl?: string }; content?: { title?: string; subtitle?: string; description?: string; buttonText?: string; buttonAction?: string; buttonUrl?: string; mockButtonText?: string; mockButtonAction?: string; mockButtonUrl?: string } }) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const handleAction = (action?: string, url?: string) => {
    if (action === "Custom URL") {
      const target = url?.trim();
      if (target && /^(\/(?!\/)|https?:\/\/|#)/i.test(target)) window.location.assign(target);
      return;
    }
    setIsPopupOpen(true);
  };
  const flagCode = Array.from(flag).map(char => String.fromCharCode((char.codePointAt(0) || 0) - 127397).toLowerCase()).join("");
  const flagElement = flagCode.length === 2 && <span className={`fi fi-${flagCode} inline-block text-[0.75em]`} role="img" aria-label={`${country} flag`} />;
  const title = content.title || `${course} Coaching in ${country}:`;
  const countryEnd = title.indexOf(` in ${country}`);
  const flagPosition = countryEnd < 0 ? -1 : countryEnd + ` in ${country}`.length;
  const subtitle = content.subtitle || `Live Online Digital ${course} Classes`;
  const pteTitleBreak = variant === "pte" ? title.indexOf(":") : -1;
  const pteSubtitle = pteTitleBreak >= 0 ? title.slice(pteTitleBreak + 1).trim() : content.subtitle || "";
  const renderFlagText = (text: string) => {
    const position = text.indexOf("{flag}");
    return position < 0 ? text : <>{text.slice(0, position)}{flagElement}{text.slice(position + "{flag}".length)}</>;
  };
  const heroHeadingSize = "text-3xl font-bold leading-tight sm:text-4xl lg:text-[44px]";
  const primaryButtonClass = variant === "gre" ? "rounded-lg bg-[#621052] px-5 py-2.5 text-sm font-semibold text-white" : variant === "gmat" ? "rounded-lg bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white" : variant === "pte" ? "rounded-xl bg-[#0087a1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00778d]" : variant === "ielts" ? "rounded-lg bg-[#dc0000] px-5 py-2.5 text-sm font-semibold text-white" : "rounded-lg bg-[#F36C45] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#dc5c36]";
  const config: any = {
    steps: [{ step: 1, title: "", icon: Send, fields: ["fullName", "email", "phone", "city", "programs"], button: "submit" }],
    fields: [
      { name: "fullName", label: "Student's Name", type: "text", required: true, step: 1, icon: UserRound },
      { name: "email", label: "Email Address", type: "email", required: true, step: 1, icon: Mail },
      { name: "phone", label: "Contact Number", type: "tel", required: true, step: 1, icon: Smartphone },
      { name: "city", label: "City", type: "text", required: true, step: 1, icon: MapPin },
      { name: "programs", label: variant === "gre" ? "Which GRE plan are you looking for?" : "Which program are you looking for?", type: "select", required: true, step: 1, options: variant === "gre" ? ["GRE RUSH", "GRE 320+ CLUB", "GRE MASTER", "Not sure yet"].map(value => ({ value, label: value })) : [{ value: course, label: course }] },
    ],
    submit: { label: "Send Message", icon: variant === "pte" || variant === "gmat" || variant === "gre" ? undefined : Send, variant: "primary", size: "large", position: "bottom", onSuccess: { message: "Thank you! Our team will get back to you shortly.", redirect: "/thank-you" } },
  };
  return (
    <section className={variant === "gre" ? "relative overflow-hidden bg-[linear-gradient(115deg,#fbf7fd_5%,#e9d8f3_100%)] pt-8 pb-12 sm:pt-12 lg:pb-20" : variant === "gmat" ? "relative overflow-hidden bg-[#ebedef] pt-6 pb-10 sm:pt-8 sm:pb-16 lg:pb-20" : variant === "pte" ? "relative overflow-hidden bg-gradient-to-r from-[#f6fbfb] to-[#d5f4f6] pt-6 pb-10 sm:pt-8 sm:pb-16 lg:pb-16" : variant === "ielts" ? "relative overflow-hidden bg-[#faeeee] pt-6 pb-10 sm:pt-8 sm:pb-16 lg:pb-20" : "relative overflow-hidden bg-[#f7f4f2] py-6 sm:py-8"}>
      {variant === "gre" && <div aria-hidden="true" className="pointer-events-none absolute -right-[200px] -top-[240px] h-[380px] w-[380px] rounded-full border border-[#c8a8db] bg-[#e7d7ef] shadow-[0_0_0_24px_#d9c2e84d,0_0_0_52px_#d9c2e84d]"/>}
      {!variant && <svg viewBox="0 0 420 120" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-[min(40%,420px)] text-[#f36d45]/25" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M0 105h420M0 98l140-12 280 17M35 96V70h17v25m9-3V49h23v41m8-2V62h18v25m14-2V35h22v48m-19-48 8-21 8 21m16 49V56h24v29m-3 0V41h13v46M0 110l420 8M165 94q40-30 80-3l145 18m-210-13q25-17 50 1" />
      </svg>}
      <div className={`relative mx-auto grid w-full items-center px-4 ${variant === "pte" ? "max-w-7xl lg:px-2 gap-8 lg:grid-cols-[1.55fr_0.95fr] lg:gap-12" : `max-w-7xl lg:px-2 ${variant === "gmat" || variant === "gre" ? "lg:grid-cols-[1.55fr_1fr] gap-8 lg:gap-12" : variant ? "gap-8 lg:grid-cols-[1.5fr_0.95fr] lg:gap-12" : "gap-4 lg:grid-cols-[1.5fr_1fr] lg:gap-6"}`}`}>
        <div>
          {variant === "gre" && <span className="mb-4 inline-flex rounded-full border border-[#dfcce8] bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#621052]">{country} Graduate Study</span>}
          {!variant && <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#fbe7df] px-3 py-1 text-sm font-medium text-[#c95130]">Test Prep <span className="h-6 border-l border-[#e6b8a8]" /><MapPin size={15} /> {country}</div>}
          <h1 className={`${heroHeadingSize} ${variant === "gre" ? "text-[#292532]" : variant === "pte" ? "text-[#303030]" : "text-[#111827]"}`}>
            {(variant === "gre" || variant === "ielts" || variant === "gmat" || course.toUpperCase() === "SAT") && title.includes("{flag}") ? <>
              {variant === "ielts" && title.startsWith("IELTS Coaching") && title.indexOf("{flag}") >= 14
                ? <><span className="text-[#dc0000]">IELTS Coaching</span>{title.slice(14, title.indexOf("{flag}"))}</>
                : title.slice(0, title.indexOf("{flag}"))}{flagElement}{title.slice(title.indexOf("{flag}") + "{flag}".length)}
            </> : variant === "gre" ? <>{title.startsWith("GRE ") ? <><img src="/images/gre/gre-logo.png" alt="GRE" className="inline-block h-[0.85em] w-auto align-baseline mix-blend-multiply"/> {title.slice(4).includes(" Graduate Admissions") ? <>{title.slice(4).split(" Graduate Admissions")[0]} {flagElement}<br/>Graduate Admissions</> : <>{title.slice(4)} {flagElement}</>}</> : <>{title} {flagElement}</>}</> : variant === "gmat" ? <>{title.includes(" for ") ? <>{title.split(" for ")[0]} for {flagElement}<br/>{title.split(" for ").slice(1).join(" for ").endsWith("Business Schools") ? <>{title.split(" for ").slice(1).join(" for ").replace(/Business Schools$/, "")}<span className="text-[#f36b43]">Business Schools</span></> : title.split(" for ").slice(1).join(" for ")}</> : <>{title} {flagElement}</>}</> : variant === "pte" ? (title.includes("{flag}") ? <>{renderFlagText(pteTitleBreak >= 0 ? title.slice(0, pteTitleBreak + 1) : title)}</> : <>{pteTitleBreak >= 0 ? title.slice(0, pteTitleBreak + 1) : title} {flagElement}</>) : variant === "ielts" && title.startsWith("IELTS Coaching") && flagPosition >= 14
              ? <><span className="text-[#dc0000]">IELTS Coaching</span>{title.slice(14, flagPosition)} {flagElement}{title.slice(flagPosition)}</>
              : <>{title} {flagElement}</>}
          </h1>
          {variant === "pte" && pteSubtitle && <p className="mt-2 text-2xl font-bold leading-tight text-[#0087a1] sm:text-4xl">{/\s+Classes$/i.test(pteSubtitle) ? <>{renderFlagText(pteSubtitle.replace(/\s+Classes$/i, ""))} <span className="text-[#101010]">Classes</span></> : renderFlagText(pteSubtitle)}</p>}
          {!variant && <p className="mt-2 text-2xl font-bold leading-tight text-[#f36d45] sm:text-4xl">{/\s+Classes$/i.test(subtitle) ? <>{subtitle.replace(/\s+Classes$/i, "")} <span className="text-[#101010]">{subtitle.match(/Classes$/i)?.[0]}</span></> : subtitle}</p>}
          {descriptionHtml !== undefined ? (
            <div className="mt-5 text-base leading-7 text-[#273344] sm:text-lg [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:underline" dangerouslySetInnerHTML={{ __html: descriptionHtml }} />
          ) : (
            <p className={variant === "gre" ? "mt-5 text-base leading-7 text-[#373440] sm:text-lg" : variant === "pte" ? "mt-5 text-base leading-7 text-[#101010] sm:text-lg" : "mt-5 text-base leading-7 text-[#273344] sm:text-lg"}>{content.description || `Prepare for ${course} from ${country} with live classes, practice tests and personal doubt clearing from the Ooshas Prep team.`}</p>
          )}
          <div className={variant === "pte" || variant === "gmat" || variant === "gre" ? `mt-7 flex flex-wrap items-center gap-3 [&>a]:inline-flex [&>button]:inline-flex [&>a]:min-h-11 [&>button]:min-h-11 [&>a]:items-center [&>button]:items-center [&>a]:justify-center [&>button]:justify-center [&>a]:px-5! [&>button]:px-5! [&>a]:py-2.5! [&>button]:py-2.5! ${variant === "pte" ? "[&>*]:rounded-xl! lg:[&>*]:min-h-10! [&>*]:text-sm! lg:[&>*]:px-4!" : ""} ${variant === "gmat" ? "[&>*:last-child]:border [&>*:last-child]:border-[#aaa] [&>*:last-child]:bg-transparent! [&>*:last-child]:text-[#222]!" : ""}` : "mt-7 flex flex-wrap gap-3"}>
            {content.buttonAction ? (
              <button type="button" onClick={() => handleAction(content.buttonAction, content.buttonUrl)} className={primaryButtonClass}>{content.buttonText || (variant ? "Schedule a Call" : "Book a free demo class")}</button>
            ) : <a href="#course-inquiry" className={primaryButtonClass}>{content.buttonText || (variant ? "Schedule a Call" : "Book a free demo class")}</a>}
            <a href={variant === "pte" && /^https?:\/\//i.test(pteSettings?.whatsappUrl || "") ? pteSettings!.whatsappUrl : `https://wa.me/919166146538?text=${encodeURIComponent(`I am interested in ${course} coaching in ${country}.`)}`} target="_blank" rel="noopener noreferrer" className={variant === "gre" ? "rounded-lg bg-[#292333] px-5 py-2.5 text-sm font-semibold text-white" : variant === "gmat" ? "rounded-lg bg-[#f36b43] px-5 py-2.5 text-sm font-semibold text-white" : variant === "ielts" ? "rounded-lg bg-[#303030] px-5 py-2.5 text-sm font-semibold text-white" : variant === "pte" ? "rounded-lg bg-[#303030] px-4 py-3.5 text-sm font-semibold text-white" : "rounded-lg bg-[#525252] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#404040]"}>Chat on WhatsApp</a>
            {variant && (content.mockButtonAction ? <button type="button" onClick={() => handleAction(content.mockButtonAction, content.mockButtonUrl || mockUrl)} className={variant === "gre" ? "rounded-lg bg-[#ef6744] px-5 py-2.5 text-sm font-semibold text-white" : "rounded-lg bg-[#f36b43] px-5 py-2.5 text-sm font-semibold text-white"}>{content.mockButtonText || "Start Free Mock Test"}</button> : mockUrl && /^(\/(?!\/)|https?:\/\/|#)/i.test(mockUrl) && <a href={mockUrl} className={variant === "gre" ? "rounded-lg bg-[#ef6744] px-5 py-2.5 text-sm font-semibold text-white" : "rounded-lg bg-[#f36b43] px-5 py-2.5 text-sm font-semibold text-white"}>{content.mockButtonText || (variant === "gre" ? "Try GRE Practice" : "Start Free Mock Test")}</a>)}
          </div>
        </div>
        <div id="course-inquiry" className={variant === "gmat" || variant === "gre" ? "scroll-mt-24 border border-[#b9bfc0] bg-white p-4 sm:p-6" : variant ? "scroll-mt-24 bg-white p-4 sm:p-5" : "scroll-mt-24 border border-[#c9c9c9] bg-white p-4 sm:p-5"}>
          <h2 className="text-xl font-semibold text-[#17243a]">{(variant === "pte" && pteSettings?.formTitle) || "Plan your next score milestone"}</h2>
          {variant === "pte" ? <CountryDescription value={pteSettings?.formDescription || "Share a few details and our team will help you choose the right preparation path."} className="mt-1 text-sm leading-5 text-slate-600" /> : <p className="mt-1 text-sm leading-5 text-slate-600">{variant === "gre" ? "Share a few details to discuss your GRE preparation path." : "Share a few details and our team will help you choose the right preparation path."}</p>}
          <div className="mt-3"><FormSection FORM_CONFIG={config} shadowless fullWidthButton mutedIcons floatingInputs submitColor={variant === "gre" ? "#621052" : variant === "gmat" ? "#111111" : variant === "pte" ? "#008ca5" : variant === "ielts" ? "#dc0000" : undefined} /></div>
        </div>
      </div>
      <PopupModal isPopupOpen={isPopupOpen} setIsPopupOpen={setIsPopupOpen} />
    </section>
  );
}
