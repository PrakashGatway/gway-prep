"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  BookOpen,
  Target,
  Clock,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Send,
  Lock,
  Star,
  Award,
  Users,
  Briefcase,
  GraduationCap,
  Home,
  Search,
  Instagram,
  Facebook,
  Youtube,
  Share2,
  FileText,
  ClipboardCheck,
  BarChart,
  TrendingUp,
  Book,
  PenTool,
  Headphones,
  MessageSquare,
  Hash,
  Calculator,
  Sun,
  Moon,
  Monitor,
  Zap,
  Calendar as CalendarIcon,
  Globe,
  Building,
  UserCheck,
  Users as UsersIcon,
  CircleDotDashedIcon,
} from "lucide-react";
import FormSection from "./formSection";
import { RegistrationRobot } from "./registration-robot";

type FormData = {
  [key: string]: string | string[];
};

type FieldConfig = {
  name: string;
  label: string;
  type:
    | "text"
    | "email"
    | "tel"
    | "number"
    | "date"
    | "select"
    | "textarea"
    | "checkbox-group"
    | "button-group";
  required?: boolean;
  placeholder?: string;
  options?: Array<{ value: string; label: string; icon?: any; desc?: string }>;
  step: number;
  grid?: "full" | "half" | "third" | "inline";
  icon?: any;
};

type StepConfig = {
  step: number;
  title: string;
  icon: any;
  fields: string[];
  button: string;
};

type SubmitConfig = {
  label: string;
  icon?: any;
  variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "info";
  size?: "small" | "medium" | "large";
  position?: "bottom" | "top" | "both";
  onSuccess?: {
    message: string;
    redirect?: string;
  };
};

interface FormConfigType {
  steps: StepConfig[];
  fields: FieldConfig[];
  submit?: SubmitConfig;
}

const FORM_CONFIG: FormConfigType = {
  steps: [
    {
      step: 1,
      title: "",
      icon: User,
      fields: [
        "fullName",
        "email",
        "phone",
        "city",
        "country",
        "age",
        "profile",
        "source",
      ],
      button: "submit",
    },
  ],
  fields: [
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      required: true,
      placeholder: "Priya",
      step: 1,
      grid: "full",
      icon: User,
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      required: true,
      placeholder: "priya@email.com",
      step: 1,
      grid: "half",
      icon: Mail,
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      required: true,
      placeholder: "+91 98765 43210",
      step: 1,
      grid: "half",
      icon: Phone,
    },
    {
      name: "city",
      label: "City",
      type: "text",
      required: false,
      placeholder: "Jaipur",
      step: 1,
      grid: "inline",
      icon: MapPin,
    },
    {
      name: "country",
      label: "Country",
      type: "text",
      required: false,
      placeholder: "India",
      step: 1,
      grid: "inline",
      icon: MapPin,
    },
    // {
    //   name: "age",
    //   label: "Age",
    //   type: "number",
    //   required: false,
    //   placeholder: "24",
    //   step: 1,
    //   grid: "half",
    //   icon: Calendar
    // },

    // {
    //   name: "targetScore",
    //   label: "Target Score",
    //   type: "text",
    //   required: false,
    //   placeholder: "e.g. IELTS 7.5, GRE 320",
    //   step: 2,
    //   grid: "full",
    //   icon: Target
    // },
    // {
    //   name: "attempts",
    //   label: "Previous Attempts",
    //   type: "select",
    //   required: false,
    //   step: 2,
    //   grid: "full",
    //   options: [
    //     { value: "", label: "Select attempts" },
    //     { value: "First attempt", label: "First attempt" },
    //     { value: "Second attempt", label: "Second attempt" },
    //     { value: "Third attempt or more", label: "Third attempt or more" }
    //   ]
    // },

    // {
    //   name: "weakAreas",
    //   label: "Weak Areas",
    //   type: "checkbox-group",
    //   required: false,
    //   step: 3,
    //   grid: "full",
    //   options: [
    //     { value: "Reading", label: "Reading", icon: Book },
    //     { value: "Writing", label: "Writing", icon: PenTool },
    //     { value: "Listening", label: "Listening", icon: Headphones },
    //     { value: "Speaking", label: "Speaking", icon: MessageSquare },
    //     { value: "Verbal", label: "Verbal", icon: Hash },
    //     { value: "Quant/Math", label: "Quant/Math", icon: Calculator }
    //   ]
    // },
    // {
    //   name: "startTimeline",
    //   label: "Start Timeline",
    //   type: "select",
    //   required: false,
    //   step: 3,
    //   grid: "full",
    //   options: [
    //     { value: "", label: "Select timeline" },
    //     { value: "Immediately (within 1 week)", label: "Immediately (within 1 week)" },
    //     { value: "Within 2-4 weeks", label: "Within 2-4 weeks" },
    //     { value: "Within 1-2 months", label: "Within 1-2 months" },
    //     { value: "Just exploring", label: "Just exploring" }
    //   ]
    // },
    {
      name: "notes",
      label: "Additional Notes",
      type: "textarea",
      required: false,
      placeholder: "Any specific requirements or questions...",
      step: 1,
      grid: "full",
    },
  ],
  submit: {
    label: "Submit",
    icon: Send,
    variant: "primary",
    size: "large",
    position: "bottom",
    onSuccess: {
      message: "Thank you! Our team will reach out to you shortly.",
      redirect: "/thank-you",
    },
  },
};

export function RegistrationSection({ data }: any) {

  return (
    <section className="relative mb-8 isolate bg-[#F47650]">
      <div className="max-w-7xl rounded-3xl mx-auto flex flex-col lg:flex-row items-center gap-6">
        {/* Left Side - Image/Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block lg:w-6/10"
        >
          <div className="relative flex min-h-[460px]">
            <img
              src={data?.fields?.Formsection ?? "/home/1.png"}
              alt={data?.fields?.FormsectionAlt || "Registation"}
              className="absolute left-0 top-0 z-10 w-full max-h-[540px] rotate-6 scale-105 object-contain object-left"
            />
            <motion.div
              className="absolute right-[14%] top-[1%] z-20 w-52 rounded-xl bg-white p-3 shadow-lg"
            >
              <p className="mb-2 text-center text-sm font-semibold text-gray-700">Test performance</p>
              <div className="flex items-center gap-3 pb-2">
                <motion.div initial={{ rotate: -90, scale: 0.6 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} className="h-[82px] w-[82px] shrink-0 rounded-full bg-[conic-gradient(#ffc65a_0_58%,#f36d45_58%_94%,#d1d5db_94%_100%)] p-4"><div className="h-full w-full rounded-full bg-white" /></motion.div>
                <div className="flex min-w-0 flex-col gap-1.5 text-[10px] font-medium text-gray-600">
                  <span className="whitespace-nowrap"><i className="mr-1 inline-block h-2 w-2 rounded-full bg-[#ffc65a]" />Correct 58%</span>
                  <span className="whitespace-nowrap"><i className="mr-1 inline-block h-2 w-2 rounded-full bg-[#f36d45]" />Incorrect 36%</span>
                  <span className="whitespace-nowrap"><i className="mr-1 inline-block h-2 w-2 rounded-full bg-gray-300" />Skipped 6%</span>
                </div>
              </div>
            </motion.div>
            <RegistrationRobot />
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-4/10 p-3 overflow-auto">
          <motion.div
          className="bg-white"
          >
            <div className="relative p-4 sm:p-6">
              {/* Optional: Add a header above the form */}
              <div className="mb-3 text-left  ">
                <div className="xl:w-90">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-px">
                    Start Your Preparation
                  </h2>
               
                </div>
              </div>
              <FormSection FORM_CONFIG={FORM_CONFIG} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
