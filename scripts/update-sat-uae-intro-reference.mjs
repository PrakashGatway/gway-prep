import nextEnv from "@next/env";
import mongoose from "mongoose";

nextEnv.loadEnvConfig(process.cwd());
if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required");
await mongoose.connect(process.env.MONGODB_URI);
try {
  const fields = {
    title: "Why SAT Coaching Matters for Your Canada PR Journey",
    description: `IELTS coaching in a Canada-focused format starts with one fact: your English score is the part of your Express Entry profile you can change fastest. The Comprehensive Ranking System (CRS) awards up to 136 points for first-language ability alone, scored per skill at CLB 7, 8, 9 and 10. Each extra CLB level across Listening, Reading, Writing and Speaking raises your rank in the pool.

The rules are strict. IRCC accepts IELTS General Training, not IELTS Academic, and the IELTS One Skill Retake is not accepted for Express Entry. Results must be less than two years old when you create your profile and again when you submit your PR application.

Ooshas Prep trains you for exactly that test. Our IELTS coaching for Canada PR maps every class, mock test and feedback session to a CLB target, so you know what each band is worth before you book your exam.`,
    audienceTitle: "Who this course is for",
    audienceItems: [
      { text: "Skilled professionals applying through Express Entry (Federal Skilled Worker, Canadian Experience Class or Federal Skilled Trades)" },
      { text: "Candidates targeting a Provincial Nominee Program, where nominated Express Entry candidates also need valid IELTS General Training or CELPIP-General results" },
      { text: "Work-permit holders and graduates in Canada who plan to move to PR" },
      { text: "Spouses and partners who add language points to a joint profile" },
      { text: "Candidates retaking IELTS to move from CLB 7 or CLB 8 to CLB 9" },
    ],
  };
  const result = await mongoose.connection.collection("pagedatas").updateOne(
    { name: "sat-uae", "sections.sat-intro.fields.title": "Why SAT Coaching Matters for Your UAE Study Journey" },
    { $set: { "sections.sat-intro.fields": fields, updatedAt: new Date() } },
  );
  console.log("Updated SAT UAE reference section:", result.modifiedCount);
} finally {
  await mongoose.disconnect();
}
