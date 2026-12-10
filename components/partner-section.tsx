// PartnerSection.tsx
"use client";

import Image from "next/image";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  UserRound,
  AtSign,
  Smartphone,
  MapPinned,
  GraduationCap,
  BookOpen,
  Calculator,
  Languages,
  Headphones,
  Mic2,
  Send,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FormSection from "./formSection";
import { ContactLink } from "./contact-link";

// ─── Form Configuration ───
const FORM_CONFIG: any = {
  steps: [
    {
      step: 1,
      title: "",
      icon: GraduationCap,
      fields: ["fullName", "email", "phone", "city", "programs"],
      button: "submit",
    },
  ],
  fields: [
    {
      name: "fullName",
      label: "Student's Name",
      type: "text",
      required: true,
      placeholder: "Student's Name",
      step: 1,
      grid: "half",
      icon: UserRound,
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      required: true,
      placeholder: "Email",
      step: 1,
      grid: "half",
      icon: AtSign,
    },
    {
      name: "phone",
      label: "Contact Number",
      type: "tel",
      required: true,
      placeholder: "081234 56789",
      step: 1,
      grid: "half",
      icon: Smartphone,
    },
    {
      name: "city",
      label: "City",
      type: "text",
      required: true,
      placeholder: "City",
      step: 1,
      grid: "half",
      icon: MapPinned,
    },
    {
      name: "programs",
      label: "Which Program are you looking for?",
      type: "checkbox-group",
      required: true,
      step: 1,
      grid: "full",
      options: [
        { value: "Gre", label: "GRE", icon: BookOpen },
        { value: "Gmat", label: "GMAT", icon: Calculator },
        { value: "Sat", label: "SAT", icon: GraduationCap },
        { value: "Ielts", label: "IELTS", icon: Languages },
        { value: "Toefl", label: "TOEFL", icon: Headphones },
        { value: "Pte", label: "PTE", icon: Mic2 },
        // { value: "Others", label: "Others" }
      ],
    },
  ],
  submit: {
    label: "Send Message",
    icon: Send,
    variant: "primary",
    size: "large",
    position: "bottom",
    onSuccess: {
      message: "Thank you! Our team will get back to you shortly.",
      redirect: "/thank-you",
    },
  },
};

export function PartnerSection() {
  return (
    <section
      id="partner"
      className="relative overflow-hidden py-8 md:py-10 lg:py-12
    bg-[url('/image/bg-contect.jpeg')]
    bg-cover bg-center bg-no-repeat
    bg-scroll md:bg-fixed"
    >
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12 text-white">
          {/* Left Column: Contact Info */}
          <div className="lg:w-1/2 w-full space-y-2 mt-4 lg:mt-14">
            <p className="text-3xl md:text-4xl font-bold">Get Started</p>
            <p className="text-2xl md:text-3xl font-bold leading-tight">
              Ready to Build Your Score Strategy?
            </p>
            <p className="text-base opacity-90 max-w-md">
              Take the first step towards your dream university. Our experts
              will help you plan your roadmap to success.
            </p>

            <div className="space-y-6 pt-4">
              {/* WhatsApp */}
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full">
                  <MessageCircle className="text-[#4B5563] w-8 h-8" />
                </div>
                <div>
                  <p className="text-xl font-semibold">WhatsApp Us</p>
                  <p className="text-base">
                    <ContactLink value="+91 9166146538" />
                  </p>
                </div>
              </div>

              {/* Call Us */}
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full">
                  <Phone className="text-[#4B5563] w-8 h-8" />
                </div>
                <div>
                  <p className="text-xl font-semibold">Call Us</p>
                  <p className="text-base">
                    <ContactLink value="+91 9166146538" />
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-full">
                  <Mail className="text-[#4B5563] w-8 h-8" />
                </div>
                <div>
                  <p className="text-xl font-semibold">Email Us</p>
                  <p className="text-base">
                    <ContactLink value="info@ooshasprep.com" />
                  </p>
                </div>
              </div>

              {/* Location */}
              {/* <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-lg"><MapPin className="text-black w-8 h-8" /></div>
                <div>
                  <p className="text-2xl font-bold">Location</p>
                  <p className="text-xl">Jaipur, Rajasthan, India</p>
                </div>
              </div> */}
            </div>

            {/* Social Media */}
            {/* <div className="flex items-center gap-4 pt-6">
              <span className="text-2xl font-bold">Follow Us</span>
              <Facebook className="w-6 h-6 cursor-pointer hover:text-[#f26e46] transition-colors" />
              <Twitter className="w-6 h-6 cursor-pointer hover:text-[#f26e46] transition-colors" />
              <Instagram className="w-6 h-6 cursor-pointer hover:text-[#f26e46] transition-colors" />
              <Youtube className="w-6 h-6 cursor-pointer hover:text-[#f26e46] transition-colors" />
            </div> */}
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="w-full shrink-0 overflow-hidden rounded-[28px] border border-[#f4ded3] bg-white text-[#17243A] lg:w-[520px]">
            <div className="border-b border-[#f4e8e1] bg-[#FFF7F2] px-5 py-4 sm:px-7 sm:py-5">
              <p className="text-xl font-semibold leading-snug sm:text-2xl">
                Plan your next score milestone
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Share a few details and our team will help you choose the right
                preparation path.
              </p>
            </div>
            <div className="px-5 py-5 sm:px-7 sm:py-6">
              <FormSection
                FORM_CONFIG={FORM_CONFIG}
                shadowless
                fullWidthButton
                mutedIcons
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
