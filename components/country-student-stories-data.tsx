import { getVideoTestimonials } from "@/app/services/publicContentCache";
import CountryStudentStories from "./country-student-stories";

export default async function CountryStudentStoriesData({ content, layout, richText = false }: {
  content: any; layout?: "pte"; richText?: boolean;
}) {
  const result = await getVideoTestimonials();
  const items = (result.data || [])
    .filter((student: any) => typeof student.video === "string" && /^https?:\/\//i.test(student.video.trim()))
    .map((student: any) => ({
      name: student.name,
      details: [student.course, student.score, student.university].filter(Boolean).join(" | "),
      videoUrl: student.video,
    }));
  return <CountryStudentStories content={{ ...content, items }} layout={layout} richText={richText} />;
}
