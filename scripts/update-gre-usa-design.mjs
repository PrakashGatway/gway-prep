import mongoose from "mongoose";
export const comparison = [
 ["Live classes","22 live sessions","36 hours of live classes","59 live sessions, Monday to Friday"],
 ["Course length","1-month crash course","Confirm length","3 months"],
 ["Portal access","1 month","Full GRE portal · confirm duration","6 months"],
 ["Included","Notes, mock tests, doubt support","Advanced training, mock analysis, weakness drills","5 full-length mocks and 7 one-to-one doubt sessions"],
 ["Best for","Upcoming test date and strong fundamentals","Programs with high target score ranges","Starting from scratch or closing a large score gap"],
 ["Price","Ask for price","Ask for price","Ask for price"]
].map(([title,a,b,c])=>({title,a,b,c}));
export const portraitPath = i=>"/images/gre/illustrative-student-"+(i+1)+".svg";
if (process.argv[1] && new URL(import.meta.url).pathname.toLowerCase().endsWith("/update-gre-usa-design.mjs")) {
 await mongoose.connect(process.env.MONGODB_URI);
 try {
  const collection=mongoose.connection.collection("pagedatas");
  const page=await collection.findOne({name:"gre-usa"});
  if(!page) throw new Error("GRE USA record not found");
  const updates={};
  if(!page.sections?.["gre-plans"]?.fields?.comparison) updates["sections.gre-plans.fields.comparison"]=comparison;
  const results=page.sections?.["gre-results"]?.fields?.items||[];
  results.forEach((r,i)=>{if(!r.image && i<4) updates["sections.gre-results.fields.items."+i+".image"]=portraitPath(i)});
  if(Object.keys(updates).length) console.log(await collection.updateOne({_id:page._id},{$set:updates}));
  else console.log("Existing design data preserved");
 } finally {await mongoose.disconnect()}
}
