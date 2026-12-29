import mongoose from "mongoose";

// Apply reference copy only to the original Australia starter values.
await mongoose.connect(process.env.MONGODB_URI);
try {
  const pages = mongoose.connection.collection("pagedatas");
  const page = await pages.findOne({ name: "pte-australia" });
  if (!page) throw new Error("PTE Australia page not found");
  const sections = page.sections || {};
  const updates = {};
  if (sections["student-stories"]?.fields && !sections["student-stories"].fields.description) {
    updates["sections.student-stories.fields.description"] =
      "Real candidates, real scores. Replace the placeholders with your own student videos, photos and score cards, used with each student’s permission.";
  }
  const comparison = sections["pte-compare"]?.fields;
  if (comparison?.description === "The better choice depends on how you perform. Check the tests accepted for your visa and consider the format that suits you.") {
    updates["sections.pte-compare.fields.description"] =
      "Home Affairs accepts both. The better choice depends on how you perform, not on which is easier. Our diagnostic shows which test gives you the stronger chance.";
  }
  const oldPoints = [
    "You prefer speaking to a computer\nYou want computer-based tasks\nYou are comfortable typing under time pressure",
    "You prefer speaking with an examiner\nYou want a separate speaking interview\nYou are comfortable with the IELTS format"
  ];
  const newPoints = [
    "You prefer speaking to a computer, with no examiner\nYou want results in a few business days\nYou are comfortable typing and timed tasks",
    "You speak best in a conversation with a person\nYou prefer a separate speaking interview\nYou like a slower, more familiar format"
  ];
  for (let i = 0; i < oldPoints.length; i++) {
    if (comparison?.items?.[i]?.points === oldPoints[i]) {
      updates["sections.pte-compare.fields.items." + i + ".points"] = newPoints[i];
    }
  }
  if (Object.keys(updates).length) await pages.updateOne({ _id: page._id }, { $set: updates });
  console.log("Updated starter fields:", Object.keys(updates));
} finally { await mongoose.disconnect(); }
