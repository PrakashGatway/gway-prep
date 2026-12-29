import { getCourseAchievers } from "@/app/services/publicContentCache";
import GreResultWall from "./gre-result-wall";

export default async function GreResultWallData({ content }: { content: any }) {
  const { data } = await getCourseAchievers("GRE");
  const items = (data || [])
    .filter((student: any) => typeof student.course === "string" && /\bGRE\b/i.test(student.course))
    .map((student: any) => ({
      id: String(student._id),
      name: student.name,
      slug: student.slug,
      course: student.course,
      university: student.university,
      score: student.score,
      image: student.image,
      imageAlt: student.imageAlt,
      message: student.message,
    }));
  return <GreResultWall title={content.title} description={content.description} items={items} />;
}
