"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { CountryCode } from "libphonenumber-js/min";
import { Turnstile } from "@marsidev/react-turnstile";
import { isAxiosError } from "axios";
import axiosInstance from "@/services/axiosInstance";
import { formatPhoneInput, parsePhoneForCountry } from "@/app/lib/phone";
import { useGlobal } from "@/hooks/AppStateContext";
import AuthInputField from "@/components/auth/auth-input-field";
import CountryCodeSelect from "@/components/country-code-select";
import { User, Mail, Phone, KeyRound, ArrowRight } from "lucide-react";
import { isTestDashboardDestination } from "@/app/lib/test-login-redirect";

function errorMessage(error: unknown, fallback: string) {
  return isAxiosError(error) && typeof error.response?.data?.message === "string"
    ? error.response.data.message : fallback;
}

export default function TestStartLogin({ destination, testId }: { destination: string; testId: string }) {
  const { user, authChecked, userInfo } = useGlobal() as {
    user: unknown; authChecked: boolean; userInfo: () => Promise<unknown>;
  };
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState<CountryCode>("IN");
  const [token, setToken] = useState("");
  const [captchaKey, setCaptchaKey] = useState(0);
  const [compactCaptcha, setCompactCaptcha] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 420px)");
    const update = () => setCompactCaptcha(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"details" | "otp">("details");
  const [exists, setExists] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!cooldown) return;
    const timer = window.setTimeout(() => setCooldown(n => Math.max(0, n - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function sendCode(address: string) {
    const response = await axiosInstance.post("/auth/send_otp", { email: address });
    if (!response.data?.success) throw new Error("Could not send verification code.");
    setCooldown(30);
  }

  async function continueWithDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError("");
    const address = email.trim().toLowerCase();
    if (name.trim().length < 2) { setError("Enter your full name."); return; }
    if (!parsePhoneForCountry(phone, country)) { setError("Enter a valid mobile number for the selected country."); return; }
    if (!token) { setError("Complete the human verification to continue."); return; }
    setBusy(true);
    try {
      const response = await axiosInstance.post("/mcu/guest-token", {
        testTemplateId: testId, turnstileToken: token, name: name.trim(), email: address,
        phoneNumber: parsePhoneForCountry(phone, country),
      });
      if (!response.data?.success || !response.data.token) throw new Error("Could not start test session.");
      const url = new URL(destination);
      url.hash = new URLSearchParams({ guestTestToken: response.data.token }).toString();
      window.location.assign(url.toString());
    } catch (err) {
      if (isAxiosError(err) && err.response?.data?.code === "OTP_REQUIRED") {
        try {
          setExists(true);
          setEmail(address);
          await sendCode(address);
          setStep("otp");
          return;
        } catch (sendError) {
          setError(errorMessage(sendError, "Could not send the verification code. Please try again."));
        }
      } else {
        setError(errorMessage(err, "Could not start the test. Please try again."));
      }
      setToken("");
      setCaptchaKey(key => key + 1);
    } finally { setBusy(false); }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || otp.length !== 6) return;
    setError("");
    const phoneNumber = parsePhoneForCountry(phone, country);
    if (!exists && !phoneNumber) { setError("Enter a valid mobile number."); setStep("details"); return; }
    setBusy(true);
    try {
      const response = await axiosInstance.post("/auth/verify_otp", exists
        ? { email, otp, testLogin: true } : { email, otp, name: name.trim(), phoneNumber, testLogin: true });
      if (!response.data?.success) throw new Error("Verification failed.");
      if (!response.data.testLoginTicket) throw new Error("Could not continue to the test.");
      if (response.data.token) localStorage.setItem("accessToken", response.data.token);
      await userInfo();
      const url = new URL(destination);
      url.hash = new URLSearchParams({ testLoginTicket: response.data.testLoginTicket }).toString();
      window.location.assign(url.toString());
    } catch (err) {
      setError(errorMessage(err, err instanceof Error ? err.message : "Could not verify the code. Please try again."));
      setBusy(false);
    }
  }

  async function resendCode() {
    if (busy || cooldown) return;
    setBusy(true); setError("");
    try { await sendCode(email); }
    catch (err) { setError(errorMessage(err, "Could not resend the code. Please try again.")); }
    finally { setBusy(false); }
  }

  function startGoogleSignIn() {
    if (!isTestDashboardDestination(destination)) { setError("Invalid test destination."); return; }
    try {
      const apiBase = (axiosInstance.defaults.baseURL || "https://api.ooshasprep.com/api/v1/").replace(/\/$/, "");
      const callback = new URL("/auth", window.location.origin);
      callback.searchParams.set("redirect", destination);
      const oauthUrl = new URL(apiBase + "/auth/google");
      oauthUrl.searchParams.set("returnTo", callback.toString());
      window.location.assign(oauthUrl.toString());
    } catch {
      setError("Could not start Google sign-in. Please try again.");
    }
  }

  const actionClass = "flex w-full items-center justify-center gap-2 rounded-full bg-[#F47852] px-4 py-3 font-semibold text-white transition hover:bg-[#e56843] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70";

  if (authChecked && user) return <div className="mt-3 space-y-4">
    <p className="text-sm text-gray-600">You’re signed in. Continue to start this test.</p>
    <button type="button" data-dialog-control className={actionClass} onClick={() => window.location.assign(destination)}>Start Test</button>
  </div>;

  if (step === "otp") return <form onSubmit={verifyCode} className="mt-4 space-y-3">
    <p className="text-sm text-gray-600">Verify your account with the 6-digit code sent to <strong className="break-all">{email}</strong> to continue.</p>
    <AuthInputField appearance="test" id="test-login-otp" label="Verification code" icon={KeyRound}
      className="text-center font-mono text-lg tracking-[0.3em]" autoComplete="one-time-code" inputMode="numeric"
      required minLength={6} maxLength={6} value={otp}
      onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter 6-digit code" />
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    <button type="submit" data-dialog-control disabled={busy} className={actionClass}>{busy ? "Verifying..." : "Verify & Start Test"}</button>
    <div className="flex items-center justify-between text-sm">
      <button type="button" data-dialog-control onClick={() => { setStep("details"); setOtp(""); setError(""); setToken(""); setCaptchaKey(key => key + 1); }} className="text-gray-600 underline">Back</button>
      <button type="button" data-dialog-control disabled={busy || cooldown > 0} onClick={resendCode} className="text-[#b84b2c] disabled:text-gray-400">
        {cooldown ? "Resend in " + cooldown + "s" : "Resend code"}
      </button>
    </div>
  </form>;

  return <form onSubmit={continueWithDetails} className="space-y-4">
    <AuthInputField appearance="test" id="test-login-name" label="Full name" icon={User} autoComplete="name" required minLength={2}
      value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" />
    <AuthInputField appearance="test" id="test-login-email" label="Email address" icon={Mail} type="email" autoComplete="email" required
      value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address" />
    <AuthInputField appearance="test" id="test-login-phone" label="Mobile number" icon={Phone} type="tel" autoComplete="tel-national"
      required value={phone} onChange={e => setPhone(formatPhoneInput(e.target.value))} placeholder="Mobile number"
      prefix={<CountryCodeSelect id="test-login-phone-country" label="Country code for mobile number"
        country={country} onChange={setCountry} menuZIndex={100001} />} />
    <div className="max-w-full overflow-hidden">
      <Turnstile key={captchaKey + (compactCaptcha ? "-compact" : "-flexible")} siteKey="0x4AAAAAAE13UE9vSZt3X2DO" options={{ size: compactCaptcha ? "compact" : "flexible", theme: "light" }}
        onSuccess={setToken} onExpire={() => setToken("")} onError={() => setToken("")} />
    </div>
    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    <button type="submit" data-dialog-control disabled={busy} className={actionClass}>{busy ? "Please wait..." : "Continue to Test"}{!busy && <ArrowRight size={17} />}</button>
    <div className="flex items-center gap-3 text-xs text-gray-500"><span className="h-px flex-1 bg-gray-200" />or<span className="h-px flex-1 bg-gray-200" /></div>
    <button type="button" data-dialog-control disabled={busy} onClick={startGoogleSignIn}
      className="flex w-full items-center justify-center gap-3 rounded-full border border-gray-300 bg-white px-4 py-3 font-semibold text-[#26364b] transition hover:bg-gray-50 disabled:opacity-60">
      <img src="/google-favicon-2025.png" width={20} height={20} alt="" /> Continue with Google
    </button>
  </form>;
}
