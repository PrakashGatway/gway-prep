import {
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js/min";

export function formatPhoneInput(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 15);
  return value.trimStart().startsWith("+") ? `+${digits}` : digits;
}

export function parsePhoneForCountry(value: string, country: CountryCode) {
  const phone = parsePhoneNumberFromString(value, { defaultCountry: country, extract: false });
  return phone?.isValid() && phone.countryCallingCode === getCountryCallingCode(country)
    ? phone.number
    : null;
}
