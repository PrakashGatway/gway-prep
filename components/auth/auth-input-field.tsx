"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type AuthInputFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  icon?: LucideIcon;
  label: string;
  error?: string;
  prefix?: ReactNode;
  appearance?: "default" | "test";
};

export default function AuthInputField({ icon: Icon, label, error, prefix, appearance = "default", ...props }: AuthInputFieldProps) {
  return <div className="space-y-1.5">
    <div className={appearance === "test" ? "flex items-center gap-2 text-sm font-semibold text-[#334155]" : "flex items-center gap-2 text-sm font-medium text-gray-700"}>
      {Icon && <Icon className={appearance === "test" ? "h-4 w-4 text-[#e96d48]" : "h-4 w-4 text-gray-400"} aria-hidden="true" />}
      <label htmlFor={props.id}>{label}</label>
    </div>
    <div className={prefix ? "relative" : undefined}>
      {prefix && <div className="absolute inset-y-1 left-3 z-10 grid w-[5.5rem] border-r border-[#eae7e5] text-sm text-[#514945]">{prefix}</div>}
      <input {...props} aria-invalid={Boolean(error) || undefined}
        className={`w-full rounded-full py-2.5 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#f26e46]/20 ${appearance === "test" ? "border bg-[#faf8f6]" : "border-2 bg-[#f3f3f3]"} ${prefix ? "pl-[7rem] pr-4" : "px-4"} ${error ? "border-red-400 focus:border-red-500" : appearance === "test" ? "border-[#e6dcd5] hover:border-[#d6c6bd] focus:border-[#f26e46]" : "border-gray-200 hover:border-gray-300 focus:border-[#f26e46]"} ${props.className || ""}`} />
    </div>
    {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
  </div>;
}
