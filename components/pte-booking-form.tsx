"use client";

import { Mail, MapPin, Send, Smartphone, UserRound } from "lucide-react";
import FormSection from "./formSection";
import CountryDescription from "./country-description";

export default function PteBookingForm({ settings = {} }: { settings?: { formTitle?: string; formDescription?: string } }) {
  const config = {
    steps: [{ step: 1, title: "", icon: Send, fields: ["fullName", "email", "phone", "city", "programs"], button: "submit" }],
    fields: [
      { name: "fullName", label: "Student's Name", type: "text", required: true, step: 1, icon: UserRound },
      { name: "email", label: "Email Address", type: "email", required: true, step: 1, icon: Mail },
      { name: "phone", label: "Contact Number", type: "tel", required: true, step: 1, icon: Smartphone },
      { name: "city", label: "City", type: "text", required: true, step: 1, icon: MapPin },
      { name: "programs", label: "Which program are you looking for?", type: "select", required: true, step: 1, options: [{ value: "PTE", label: "PTE" }] },
    ],
    submit: { label: "Send Message", variant: "primary", size: "large", position: "bottom", onSuccess: { message: "Thank you! Our team will get back to you shortly.", redirect: "/thank-you" } },
  };
  return <div className="scroll-mt-24 bg-white p-4 text-[#17243a] sm:p-5">
    <h3 className="text-xl font-semibold">{settings.formTitle || "Plan your next score milestone"}</h3>
    <CountryDescription value={settings.formDescription || "Share a few details and our team will help you choose the right preparation path."} className="mb-3 mt-1 text-sm leading-5 text-slate-600" />
    <FormSection FORM_CONFIG={config as any} shadowless fullWidthButton mutedIcons floatingInputs submitColor="#f16b45" />
  </div>;
}
