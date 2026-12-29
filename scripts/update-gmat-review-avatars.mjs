import nextEnv from "@next/env";
import mongoose from "mongoose";
nextEnv.loadEnvConfig(process.cwd());
await mongoose.connect(process.env.MONGODB_URI);
try {
  const pages = mongoose.connection.collection("pagedatas");
  const page = await pages.findOne({name:"gmat-uk"});
  const reviews = page?.sections?.["gmat-reviews"]?.fields?.items || [];
  const names = ["Meera","Arjun","Sofia"];
  for (const [i,name] of names.entries()) {
    const index=reviews.findIndex(r=>r.title===name && !r.image);
    if(index>=0) await pages.updateOne({_id:page._id, ["sections.gmat-reviews.fields.items."+index+".title"]:name, ["sections.gmat-reviews.fields.items."+index+".image"]:{ $in:[null,""] }},{$set:{["sections.gmat-reviews.fields.items."+index+".image"]:"/images/gmat-reference-review"+(i+1)+".webp"}});
  }
  console.log("GMAT review avatar backfill checked");
} finally { await mongoose.disconnect(); }

