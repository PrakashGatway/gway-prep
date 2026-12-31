"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Turnstile } from "@marsidev/react-turnstile";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, KeyRound, Loader2, Mail, Phone, User, X } from "lucide-react";
import type { CountryCode } from "libphonenumber-js/min";
import axiosInstance from "@/services/axiosInstance";
import InputField from "@/components/auth/auth-input-field";
import CountryCodeSelect from "@/components/country-code-select";
import { formatPhoneInput, parsePhoneForCountry } from "@/app/lib/phone";

type Props = {
  onClose: () => void;
  onSuccess: () => void;
  onAuthenticated?: () => Promise<void> | void;
};

type Mode = "email" | "register" | "otp" | "success";
type FormErrors = Record<string, string>;

const actionClass = "flex w-full items-center justify-center gap-2 rounded-full bg-[#F47852] px-5 py-3 font-semibold text-white transition hover:bg-[#e86640] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26e46] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
const backClass = "inline-flex items-center gap-1.5 text-sm font-medium text-[#526276] transition hover:text-[#e86640]";

function message(error: unknown, fallback: string) {
  return (error as { response?: { data?: { message?: string } } })?.response?.data?.message || fallback;
}

export default function CurriculumLoginPopup({ onClose, onSuccess, onAuthenticated }: Props) {
  const [mode, setMode] = useState<Mode>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [userExists, setUserExists] = useState(false);
  const [loading, setLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [compactCaptcha, setCompactCaptcha] = useState(false);
  const [country, setCountry] = useState<CountryCode>("IN");
  const [form, setForm] = useState({ name: "", phoneNumber: "", referCode: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const media = window.matchMedia("(max-width: 380px)");
    const update = () => setCompactCaptcha(media.matches);
    update();
    media.addEventListener("change", update);
    const frame = window.requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>("#curriculum-email")?.focus());
    const handleKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]'
      )).filter(el => el.getClientRects().length > 0);
      if (!items.length) return;
      if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
        event.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      window.cancelAnimationFrame(frame);
      media.removeEventListener("change", update);
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    if (!resendCooldown) return;
    const timer = window.setTimeout(() => setResendCooldown(n => Math.max(0, n - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  const resetCaptcha = () => {
    setTurnstileToken("");
    setTurnstileKey(key => key + 1);
  };

  const sendCode = async () => {
    const res = await axiosInstance.post("/auth/send_otp", { email: email.trim() });
    if (!res.data?.success) throw new Error("Unable to send code");
    setResendCooldown(30);
    setOtp("");
    setMode("otp");
  };

  const handleEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    const next: FormErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (!turnstileToken) next.turnstile = "Complete the verification to continue.";
    if (!termsAccepted) next.terms = "Please accept the terms to continue.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      const res = await axiosInstance.get("/auth/verify_email", {
        params: { email: email.trim(), turnstileToken },
      });
      const exists = Boolean(res.data?.isExists);
      setUserExists(exists);
      if (exists) await sendCode();
      else setMode("register");
    } catch (error) {
      setErrors({ general: message(error, "Could not continue. Please try again.") });
      resetCaptcha();
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    const next: FormErrors = {};
    if (!/^[a-zA-Z\s.'-]{2,}$/.test(form.name.trim())) next.name = "Enter your full name.";
    if (!parsePhoneForCountry(form.phoneNumber, country)) next.phoneNumber = "Enter a valid mobile number for the selected country.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      await sendCode();
    } catch (error) {
      setErrors({ general: message(error, "Could not send the code. Please try again.") });
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    if (!/^\d{6}$/.test(otp)) {
      setErrors({ otp: "Enter the six-digit code from your email." });
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const phoneNumber = parsePhoneForCountry(form.phoneNumber, country);
      if (!userExists && !phoneNumber) {
        setErrors({ phoneNumber: "Enter a valid mobile number." });
        setMode("register");
        return;
      }
      const res = await axiosInstance.post("/auth/verify_otp", userExists
        ? { email: email.trim(), otp }
        : { email: email.trim(), otp, ...form, phoneNumber });
      if (!res.data?.success) {
        setErrors({ otp: "The code could not be verified. Please try again." });
        return;
      }
      await onAuthenticated?.();
      setMode("success");
    } catch (error) {
      setErrors({ otp: message(error, "Verification failed. Please try again.") });
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (loading || resendCooldown) return;
    setLoading(true);
    setErrors({});
    try {
      await sendCode();
    } catch (error) {
      setErrors({ otp: message(error, "Could not resend the code.") });
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    setErrors({});
    setOtp("");
    if (mode === "otp" && !userExists) setMode("register");
    else {
      setMode("email");
      setResendCooldown(0);
      resetCaptcha();
    }
  };

  const startGoogle = () => {
    const apiBase = (axiosInstance.defaults.baseURL || "https://api.ooshasprep.com/api/v1").replace(/\/$/, "");
    const callback = new URL("/auth", window.location.origin);
    callback.searchParams.set("redirect", window.location.href);
    const url = new URL(apiBase + "/auth/google");
    url.searchParams.set("returnTo", callback.toString());
    window.location.assign(url.toString());
  };

  const content = (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-slate-900/45 p-3 sm:p-6"
      onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="curriculum-auth-title"
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-[440px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-[0_20px_65px_rgba(25,38,55,0.22)] sm:rounded-[32px] sm:p-8">
        <button type="button" onClick={onClose} aria-label="Close popup"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-[#526276] transition hover:bg-orange-100 hover:text-[#e86640] focus-visible:ring-2 focus-visible:ring-[#f26e46]">
          <X size={18} />
        </button>
        <AnimatePresence mode="wait">
          {mode === "email" && (
            <motion.form key="email" noValidate onSubmit={handleEmail} className="space-y-4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <div className="pb-1 pr-7 text-center">
                <h2 id="curriculum-auth-title" className="text-xl font-bold text-[#F47852] sm:text-2xl">Unlock Full Curriculum</h2>
                <p className="mt-1 text-sm leading-5 text-[#526276]">Sign in or create an account to explore all course modules and lessons.</p>
              </div>
              <button type="button" onClick={startGoogle}
                className="flex w-full items-center justify-center gap-3 rounded-full border border-gray-200 bg-white py-2.5 font-semibold text-[#263445] transition hover:border-[#F47852] hover:bg-orange-50">
                <img src="/google-favicon-2025.png" alt="" width={20} height={20} className="h-5 w-5" />
                Continue with Google
              </button>
              <div className="flex items-center gap-3 text-[10px] font-medium tracking-wide text-gray-400">
                <span className="h-px flex-1 bg-gray-200" /> OR CONTINUE WITH EMAIL <span className="h-px flex-1 bg-gray-200" />
              </div>
              <InputField id="curriculum-email" type="email" icon={Mail} label="Email Address" autoComplete="email"
                placeholder="Enter your email address" value={email} error={errors.email} required
                onChange={event => { setEmail(event.target.value); setErrors(prev => ({ ...prev, email: "", general: "" })); }} />
              <div className="w-full max-w-full overflow-hidden">
                <Turnstile key={turnstileKey + (compactCaptcha ? "-compact" : "-flexible")}
                  siteKey="0x4AAAAAAE13UE9vSZt3X2DO"
                  options={{ size: compactCaptcha ? "compact" : "flexible", theme: "light" }}
                  className={compactCaptcha ? "" : "!w-full"}
                  onSuccess={token => { setTurnstileToken(token); setErrors(prev => ({ ...prev, turnstile: "" })); }}
                  onExpire={() => setTurnstileToken("")} onError={() => setTurnstileToken("")} />
              </div>
              {errors.turnstile && <p role="alert" className="text-sm text-red-500">{errors.turnstile}</p>}
              <div>
                <label className="flex items-start gap-2.5 text-xs leading-5 text-[#526276]">
                  <input type="checkbox" checked={termsAccepted} onChange={event => {
                    setTermsAccepted(event.target.checked);
                    setErrors(prev => ({ ...prev, terms: "" }));
                  }} className="mt-1 h-4 w-4 shrink-0 accent-[#F47852]" />
                  <span>I agree to the <a className="font-semibold text-[#e86640] underline" href="/terms" target="_blank" rel="noreferrer">Terms &amp; Conditions</a> and <a className="font-semibold text-[#e86640] underline" href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>.</span>
                </label>
                {errors.terms && <p role="alert" className="mt-1 text-sm text-red-500">{errors.terms}</p>}
              </div>
              {errors.general && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{errors.general}</p>}
              <button type="submit" disabled={loading} className={actionClass}>
                {loading ? <><Loader2 size={18} className="animate-spin" /> Checking email</> : <>Continue <ArrowRight size={17} /></>}
              </button>
              <p className="text-center text-xs text-gray-400">Secure email verification</p>
            </motion.form>
          )}
          {mode === "register" && (
            <motion.form key="register" noValidate onSubmit={handleRegister} className="space-y-4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <button type="button" className={backClass} onClick={goBack}><ArrowLeft size={16} /> Back</button>
              <div className="pr-5">
                <h2 id="curriculum-auth-title" className="text-xl font-bold text-[#17365d]">Complete Your Profile</h2>
                <p className="mt-1 break-all text-sm text-[#526276]">Create an account for {email.trim()}.</p>
              </div>
              <InputField id="curriculum-name" icon={User} label="Full Name" autoComplete="name" placeholder="Enter your full name"
                value={form.name} error={errors.name} required onChange={event => setForm(prev => ({ ...prev, name: event.target.value }))} />
              <InputField id="curriculum-phone" type="tel" icon={Phone} label="Phone Number" autoComplete="tel-national"
                prefix={<CountryCodeSelect id="curriculum-country" label="Country code" country={country} onChange={setCountry} />}
                placeholder="Enter mobile number" value={form.phoneNumber} error={errors.phoneNumber} required
                onChange={event => setForm(prev => ({ ...prev, phoneNumber: formatPhoneInput(event.target.value) }))} />
              <InputField id="curriculum-referral" icon={KeyRound} label="Referral Code (Optional)" placeholder="Enter referral code"
                value={form.referCode} onChange={event => setForm(prev => ({ ...prev, referCode: event.target.value }))} />
              {errors.general && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{errors.general}</p>}
              <button type="submit" disabled={loading} className={actionClass}>
                {loading ? <><Loader2 size={18} className="animate-spin" /> Sending code</> : <>Send verification code <ArrowRight size={17} /></>}
              </button>
            </motion.form>
          )}
          {mode === "otp" && (
            <motion.form key="otp" noValidate onSubmit={handleVerify} className="space-y-5"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <button type="button" className={backClass} onClick={goBack}><ArrowLeft size={16} /> Back</button>
              <div className="text-center">
                <h2 id="curriculum-auth-title" className="text-xl font-bold text-[#17365d]">Verify Your Email</h2>
                <p className="mt-1 break-all text-sm text-[#526276]">Enter the 6-digit code sent to {email.trim()}.</p>
              </div>
              <InputField id="curriculum-otp" label="Verification Code" inputMode="numeric" autoComplete="one-time-code"
                placeholder="Enter 6-digit OTP" value={otp} error={errors.otp} maxLength={6} required
                className="text-center font-mono text-lg tracking-[0.3em]"
                onChange={event => { setOtp(event.target.value.replace(/\D/g, "").slice(0, 6)); setErrors(prev => ({ ...prev, otp: "" })); }} />
              <button type="button" disabled={loading || resendCooldown > 0} onClick={resend}
                className="text-sm font-semibold text-[#e86640] disabled:cursor-not-allowed disabled:text-gray-400">
                {resendCooldown ? "Resend in " + resendCooldown + "s" : "Resend verification code"}
              </button>
              <button type="submit" disabled={loading || otp.length !== 6} className={actionClass}>
                {loading ? <><Loader2 size={18} className="animate-spin" /> Verifying</> : <><Check size={17} /> Verify &amp; Continue</>}
              </button>
            </motion.form>
          )}
          {mode === "success" && (
            <motion.div key="success" className="space-y-5 py-5 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <CheckCircle2 size={48} className="mx-auto text-green-500" />
              <h2 id="curriculum-auth-title" className="text-xl font-bold text-[#17365d]">Curriculum Unlocked</h2>
              <p className="text-sm text-[#526276]">Your email is verified. You can now explore the full curriculum.</p>
              <button type="button" className={actionClass} onClick={onSuccess}>Explore Curriculum <ArrowRight size={17} /></button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
  return typeof document === "undefined" ? null : createPortal(content, document.body);
}
