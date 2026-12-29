"use client";

import Select from "react-select";
import "flag-icons/css/flag-icons.min.css";

export default function AdminCountryFlagSelect({ value, options, onChange }: { value: string; options: string[]; onChange: (value: string) => void }) {
  const choices = options.map(label => ({ label, value: label }));
  const selected = choices.find(option => option.value === value || option.value.split(" ")[0] === value);
  return <Select
    instanceId="admin-country-flag"
    options={choices}
    value={selected || null}
    onChange={option => onChange(option?.value || "")}
    placeholder="Search country or flag"
    isClearable
    formatOptionLabel={({ label }) => {
      const [flag, ...name] = label.split(" ");
      const code = Array.from(flag).map(char => String.fromCharCode((char.codePointAt(0) || 0) - 127397).toLowerCase()).join("");
      return <span className="flex items-center gap-3"><span className={`fi fi-${code} text-lg`} aria-hidden="true" /><span>{name.join(" ")}</span></span>;
    }}
    classNames={{ control: () => "!min-h-12 !rounded-xl !border-slate-300", menu: () => "!z-50" }}
  />;
}
