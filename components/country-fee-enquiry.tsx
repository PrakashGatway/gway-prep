"use client";

import { useState, type FormEvent } from "react";
import { getCountryCallingCode, isSupportedCountry, type CountryCode } from "libphonenumber-js/min";
import axiosInstance from "@/app/lib/axios";
import CountryCodeSelect from "./country-code-select";
import { formatPhoneInput, parsePhoneForCountry } from "@/app/lib/phone";
import CountryDescription from "./country-description";

export default function CountryFeeEnquiry({ content, flag, course = "", theme, richText = false }: { content: any; flag: string; course?: string; theme?: "gre" | "toefl"; richText?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const region = Array.from(flag || "").map(char => String.fromCharCode((char.codePointAt(0) || 0) - 127397)).join("");
  const [country, setCountry] = useState<CountryCode>(isSupportedCountry(region) ? region as CountryCode : "IN");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSuccess(false);
    const parsed = parsePhoneForCountry(phone, country);
    if (!parsed) {
      setMessage("Please enter a valid WhatsApp number with its country code.");
      return;
    }
    setBusy(true);
    try {
      const response = await axiosInstance.post("/admin/formDetails", {
        path: window.location.href,
        data: { fullName: name.trim(), phone: parsed, countryCode: `+${getCountryCallingCode(country)}`, programs: course },
      });
      if (!response.data?.success) throw new Error("Unable to send enquiry.");
      setSuccess(true);
      setMessage(response.data.message || "Your fee enquiry has been sent.");
      setName(""); setPhone("");
    } catch {
      setMessage("We couldn’t send your enquiry. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass = "mt-1.5 h-12 w-full min-w-0 rounded-xl border border-white/70 bg-white px-3 text-sm text-[#171717] outline-none focus:ring-2 focus:ring-black/40 sm:text-base";
  if (theme === "toefl") return (
    <form onSubmit={submit} className="rounded-2xl bg-white p-5 text-[#202c3b] shadow-lg sm:p-7">
      <h3 className="text-xl font-bold sm:text-2xl">Request a TOEFL demo</h3>
      <div className="mt-5 grid gap-4">
        <label className="text-sm font-semibold">Student name
          <input className="mt-1.5 h-12 w-full rounded-lg border border-[#d6d0e1] bg-white px-3 text-base font-normal outline-none focus:ring-2 focus:ring-[#6040a0]" value={name} onChange={e => setName(e.target.value)} required autoComplete="name" placeholder="Your name" />
        </label>
        <div className="text-sm font-semibold">
          <label htmlFor="fee-whatsapp">WhatsApp number</label>
          <div className="mt-1.5 flex h-12 items-center gap-2 rounded-lg border border-[#d6d0e1] px-3 focus-within:ring-2 focus-within:ring-[#6040a0]">
            <div className="w-[96px] shrink-0"><CountryCodeSelect id="fee-country-code" label="WhatsApp country code" country={country} onChange={setCountry} /></div>
            <input id="fee-whatsapp" className="h-full min-w-0 flex-1 bg-transparent text-base font-normal outline-none" value={phone} onChange={e => setPhone(formatPhoneInput(e.target.value))} required type="tel" autoComplete="tel-national" placeholder="Mobile number" />
          </div>
        </div>
      </div>
      <button type="submit" disabled={busy} className="mt-5 w-full rounded-xl bg-[#6040a0] px-4 py-3 font-bold text-white transition hover:bg-[#4b3081] disabled:opacity-60">
        {busy ? "Sending..." : content.buttonText || "Request a free demo"}
      </button>
      {message && <p role="status" className={`mt-3 text-sm font-medium ${success ? "text-green-700" : "text-red-700"}`}>{message}</p>}
    </form>
  );
  return (
    <section className="bg-[#f8f8f8] py-8 sm:py-12">
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
      <div className={`mx-auto max-w-7xl rounded-[32px] pt-2.5 ${theme === "gre" ? "bg-[#dfcce8]" : "bg-[#f8d8c8]"}`}>
        <div className={`grid gap-6 rounded-[32px] p-5 text-white sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10 lg:px-12 lg:py-8 ${theme === "gre" ? "bg-gradient-to-r from-[#621052] to-[#914baa]" : "bg-[#f8693f]"}`}>
          <div>
            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{content.title}</h2>
            {richText ? <CountryDescription value={content.description} className="mt-3 text-base leading-relaxed sm:text-lg" /> : <p className="mt-3 text-base leading-relaxed sm:text-lg">{content.description}</p>}
          </div>
          <form onSubmit={submit}>
            <div className={`grid gap-3 ${theme === "gre" ? "sm:grid-cols-2" : "sm:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)]"}`}>
              <label className="min-w-0 text-sm font-semibold">Student name
                <input className={inputClass} value={name} onChange={e => setName(e.target.value)} required autoComplete="name" placeholder="Your name" />
              </label>
              <div className="min-w-0 text-sm font-semibold">
                <label htmlFor="fee-whatsapp" className="block">WhatsApp number</label>
                <div className="mt-1.5 flex h-12 min-w-0 items-center gap-1 rounded-xl bg-white px-2 text-[#171717] focus-within:ring-2 focus-within:ring-black/40">
                  <div className="w-[96px] shrink-0">
                    <CountryCodeSelect id="fee-country-code" label="WhatsApp country code" country={country} onChange={setCountry} />
                  </div>
                  <input id="fee-whatsapp" className="h-full min-w-0 flex-1 bg-transparent px-1 text-sm font-normal outline-none sm:text-base"
                    value={phone} onChange={e => setPhone(formatPhoneInput(e.target.value))} required type="tel"
                    autoComplete="tel-national" placeholder="Mobile number" />
                </div>
              </div>
            </div>
            <button type="submit" disabled={busy} className="mt-4 w-full rounded-xl bg-black px-4 py-3 font-bold text-white transition hover:bg-[#222] disabled:opacity-60">
              {busy ? "Sending..." : content.buttonText || "Send me the fee details"}
            </button>
            {message && <p role="status" className={`mt-2 text-sm font-medium ${success ? "text-white" : "text-[#260b00]"}`}>{message}</p>}
          </form>
        </div>
      </div>
      </div>
    </section>
  );
}
