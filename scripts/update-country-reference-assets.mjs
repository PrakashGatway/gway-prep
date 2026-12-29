import mongoose from "mongoose";
await mongoose.connect(process.env.MONGODB_URI);
try {
 const c=mongoose.connection.collection("pagedatas");
 const storyItems=[["Anjali Sharma","SAT | Band 7.5 | Canada"],["Kashish sharma","SAT | Band 7.5 | Canada"]].map(([name,details],i)=>({name,details,image:"/images/gmat-reference-story"+(i+1)+".webp",videoUrl:""}));
 for(const name of ["gmat-uk","pte-australia"]){
   const doc=await c.findOne({name}); if(!doc) continue;
   const stories=doc.sections?.["student-stories"]?.fields;
   if(!stories?.items?.length || stories.items.every(x=>String(x.name).startsWith("Sample student story"))){
     const fields=name==="gmat-uk"?{title:"Students Who Reached Their CLB Target with Ooshas Prep",description:"Real candidates, real scores. Replace the placeholders with your own student videos, photos and score cards, used with each student’s permission.",storyTitle:"Real students. Real preparation.",storyDescription:"Watch how our students planned their study, handled mocks and improved section by section.",items:storyItems}:{...stories,items:storyItems};
     await c.updateOne({_id:doc._id},{$set:{"sections.student-stories.fields":fields}});
   }
 }
 const g=await c.findOne({name:"gmat-uk"});
 await c.updateOne({_id:g._id},{$set:{
 "sections.gmat-plans.fields.items":g.sections["gmat-plans"].fields.items.map((p,i)=>({...p,image:"/images/gmat-reference-banner"+(i+1)+".webp"})),
 "sections.gmat-reviews.fields.items":g.sections["gmat-reviews"].fields.items.map((p,i)=>({...p,image:"/images/gmat-reference-review"+(i+1)+".webp"}))
 }});
 const p=await c.findOne({name:"pte-australia"});
 if(p?.sections?.["pte-testimonials"]?.fields?.items?.every(x=>String(x.name).startsWith("Sample testimonial"))){
 await c.updateOne({_id:p._id},{$set:{"sections.pte-testimonials.fields.items":Array.from({length:4},()=>({score:"76",name:"Aditya Verma",quote:'He tried several academies before a free demo class convinced him: "I knew for sure that I had reached my destination."'}))}});
 }
 console.log("Reference assets and starter content updated");
} finally {await mongoose.disconnect()}
