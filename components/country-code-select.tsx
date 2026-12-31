"use client";

import { getCountries, getCountryCallingCode, type CountryCode } from "libphonenumber-js/min";
import flagCountries from "flag-icons/country.json";
import "flag-icons/css/flag-icons.min.css";
import HomepageSelect from "./homepage-select";
import styles from "./homepage-inputs.module.css";

const countryNames = new Map(flagCountries.map(({ code, name }) => [code.toUpperCase(), name]));
const countries = getCountries()
  .map((value) => {
    const label = countryNames.get(value) || value;
    const prefix = `+${getCountryCallingCode(value)}`;
    return { value, prefix, label: `${label} (${prefix})` };
  })
  .sort((a, b) => (a.label < b.label ? -1 : a.label > b.label ? 1 : 0));

const countriesByCode = new Map(countries.map((country) => [country.value, country]));

export default function CountryCodeSelect({
  id,
  label,
  country,
  onChange,
  menuZIndex,
}: {
  id: string;
  label: string;
  country: CountryCode;
  onChange: (country: CountryCode) => void;
  menuZIndex?: number;
}) {
  return (
    <HomepageSelect
      compact
      menuZIndex={menuZIndex}
      inputId={id}
      aria-label={label}
      options={countries}
      value={countriesByCode.get(country)}
      onChange={(option) => {
        if (option) onChange(option.value);
      }}
      formatOptionLabel={(option, { context }) => (
        <span className={styles.countryOption}>
          <span className={`fi fi-${option.value.toLowerCase()}`} aria-hidden="true" />
          {context === "menu" ? option.label : option.prefix}
        </span>
      )}
    />
  );
}
