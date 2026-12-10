import * as z  from "zod";

export const StudentValidationSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(40, "Name to long"),
  slug: z.string().trim().max(100, "Slug must be 100 characters or less").optional(),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  heroImage: z.string().optional(),
  heroImageAlt: z.string().trim().max(160).optional(),
  button1Text: z.string().optional(),
  button1Url: z.string().optional(),
  button2Text: z.string().optional(),
  button2Url: z.string().optional(),
  course: z.string().trim().min(1, "Course is required"),
  colorCode: z.string().optional(),
  score: z.string().optional(),
  image: z.string().url("Invalide image url").optional(),
  imageAlt: z.string().trim().max(160).optional(),
  university: z.string().optional(),
  universityLogo: z.string().url("Invalid image url").optional(),
  universityLogoAlt: z.string().trim().max(160).optional(),
  about: z.any().default({}),
  help: z.string().optional(),
  outcome: z.any().default({}),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional().default([]),
  type: z.enum(["image", "video"]).default("image"),
  isNew: z.boolean().optional().default(false),
  message: z.string().optional(),
  messageDate: z.string().optional(),// Use z.coerce.date() if sending ISO strings
  video: z.string().optional(),
  rating: z.string().optional(),
  seoTitle: z.string().trim().max(70, "SEO title must be 70 characters or less").optional(),
  metaDescription: z.string().trim().max(160, "Meta description must be 160 characters or less").optional(),
  seoKeywords: z.array(z.string().trim()).optional().default([]),
});

export type StudentInput = z.infer<typeof StudentValidationSchema>;
