"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getCountryCallingCode, type CountryCode } from "libphonenumber-js/min";
import toast from "react-hot-toast";
import axiosInstance from "@/app/lib/axios";
import { formatPhoneInput, parsePhoneForCountry } from "@/app/lib/phone";
import CountryCodeSelect from "@/components/country-code-select";
import HomepageSelect from "@/components/homepage-select";
import styles from "@/components/homepage-inputs.module.css";

type Enquiry = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  learningGoal: string;
};

const initialEnquiry: Enquiry = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  learningGoal: "",
};

const goalOptions = [
  { value: "Everyday conversation", label: "Everyday conversation" },
  { value: "Workplace communication", label: "Workplace communication" },
  { value: "Interview confidence", label: "Interview confidence" },
  { value: "Fluency and pronunciation", label: "Fluency and pronunciation" },
  { value: "other", label: "Other" },
];

export default function SpokenEnglishEnquiryForm() {
  const router = useRouter();
  const fieldId = useId();
  const [form, setForm] = useState<Enquiry>(initialEnquiry);
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>("IN");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const update = (field: keyof Enquiry, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (error) setError("");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const phone = parsePhoneForCountry(form.phone, phoneCountry);
    if (!phone) {
      setError("Please enter a valid phone number for the selected country.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const response = await axiosInstance.post("/admin/formDetails", {
        path: window.location.href,
        data: { ...form, phone, countryCode: `+${getCountryCallingCode(phoneCountry)}`, interest: "Spoken English coaching" },
      });

      if (response.data?.success !== true) {
        throw new Error(response.data?.message || "We couldn't send your enquiry. Please try again.");
      }

      toast.success(response.data?.message || "Thanks! Our team will contact you soon.");
      setForm(initialEnquiry);
      router.push("/thank-you");
    } catch (error: any) {
      setError(error?.response?.data?.message || error?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const field = (name: "fullName" | "email" | "city", label: string, type: string, required = false) => (
    <div className={styles.field} data-filled={Boolean(form[name])}>
      <label className={styles.label} htmlFor={`${fieldId}-${name}`}>{label}{required ? " *" : ""}</label>
      <input
        id={`${fieldId}-${name}`}
        className={`${styles.input} w-full`}
        type={type}
        name={name}
        autoComplete={name === "fullName" ? "name" : name === "email" ? "email" : "address-level2"}
        placeholder={label}
        value={form[name]}
        onChange={(event) => update(name, event.target.value)}
        required={required}
      />
    </div>
  );

  return (
    <aside className="relative bg-[#FFF0F3] p-5 sm:p-7 lg:p-8" aria-labelledby="spoken-form-title">
      <h3 id="spoken-form-title" className="text-2xl font-bold leading-tight text-[#211d25] sm:text-[28px]">Speak English with confidence.</h3>
      <p className="mt-1 text-sm leading-6 text-[#6b6570]">Tell us a little about yourself. We’ll help you find the right Spoken English class and answer your questions.</p>

      <form onSubmit={submit} className="mt-5 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {field("fullName", "Full name", "text", true)}
          <div className={styles.field} data-filled={Boolean(form.phone)}>
            <label className={styles.label} htmlFor={`${fieldId}-phone`}>Phone number *</label>
            <div className="relative">
              <div className={styles.dialCode}>
                <CountryCodeSelect id={`${fieldId}-country-code`} label="Phone country code" country={phoneCountry} onChange={setPhoneCountry} />
              </div>
              <input id={`${fieldId}-phone`} className={`${styles.input} w-full`} type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="Phone number" value={form.phone} onChange={(event) => update("phone", formatPhoneInput(event.target.value))} required />
            </div>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {field("email", "Email address", "email", true)}
          {field("city", "City", "text")}
        </div>
        <div className={styles.field} data-filled={Boolean(form.learningGoal)}>
          <label className={styles.label} htmlFor={`${fieldId}-learning-goal`}>What would you like to improve?</label>
          <HomepageSelect
            inputId={`${fieldId}-learning-goal`}
            aria-label="What would you like to improve?"
            options={goalOptions}
            value={goalOptions.find((option) => option.value === form.learningGoal) || null}
            onChange={(option) => update("learningGoal", option?.value || "")}
            isClearable
          />
        </div>
        {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={submitting} className="mt-8 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F36D45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e45f37] disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? "Sending your enquiry…" : "Find My Spoken English Class"} <ArrowRight size={17} />
        </button>
        <p className="text-center text-sm leading-5 text-[#7c747e]">Our team will contact you about Spoken English classes.</p>
      </form>
    </aside>
  );
}
