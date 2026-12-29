"use client";

import { useState } from "react";
import PopupModal from "./popupModel";

export default function GreEssentialsActions({ content }: { content: any }) {
  const [popup, setPopup] = useState(false);
  const buttons = [
    { text: content.primaryButtonText || "Get GRE Score Guidance", action: content.primaryButtonAction, url: content.primaryButtonUrl },
    { text: content.secondaryButtonText || "Get a Score Review", action: content.secondaryButtonAction, url: content.secondaryButtonUrl },
  ];
  const styles = [
    "bg-[#621052] text-white hover:bg-[#79165f]",
    "border border-[#82449b] text-[#621052] hover:bg-[#eee0f5]",
  ];
  return <>
    <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
      {buttons.map((button, index) => {
        const className = `inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-2.5 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82449b] ${styles[index]}`;
        const url = typeof button.url === "string" && /^(\/(?!\/)|https?:\/\/|#)/i.test(button.url.trim()) ? button.url.trim() : "";
        return button.action === "Popup"
          ? <button key={index} type="button" className={className} onClick={() => setPopup(true)}>{button.text}</button>
          : <a key={index} className={className} href={button.action === "Custom URL" && url ? url : "#course-inquiry"}>{button.text}</a>;
      })}
    </div>
    <PopupModal isPopupOpen={popup} setIsPopupOpen={setPopup} courseTitle="GRE" />
  </>;
}
