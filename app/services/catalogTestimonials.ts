import { getCountryStudents } from "./publicContentCache";

export async function getCatalogTestimonials(categoryNames: string[]) {
  const exams = [...new Set(categoryNames.map(name => String(name || "").trim().toUpperCase().split(/\s+/)[0]))]
    .filter(exam => /^[A-Z0-9]+$/.test(exam));
  const results = await Promise.all(exams.map(exam => getCountryStudents(exam)));
  return results.flatMap(result => result.data || []);
}
