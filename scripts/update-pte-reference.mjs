import mongoose from "mongoose";
await mongoose.connect(process.env.MONGODB_URI);
try {
 const c=mongoose.connection.collection("pagedatas");
 const f="sections.";
 const updates={
 [f+"pte-goals.fields.note"]:"Working or studying in Sydney, Melbourne, Perth or elsewhere? Join live batches timed for AEST, ACST or AWST.",
 [f+"pte-goals.fields.items.1.description"]:"You have finished study and need a valid English score to apply. We help you get it in one sitting.",
 [f+"pte-goals.fields.items.2.description"]:"Proficient English adds 10 points and Superior English adds 20. For many applicants it is the quickest way to add points.",
 [f+"pte-scores.fields.description"]:"Home Affairs changed its score rules on 7 August 2025. The old rule of 79 in every skill no longer applies to new tests. Each skill now has its own minimum, so you must meet every number, not an average.",
 [f+"pte-scores.fields.note"]:"Superior English needs Speaking 88 and Writing 85. Those two skills decide most Australian PR attempts, so our plans give them the most live practice and the most one-to-one feedback.",
 [f+"pte-benefits.fields.items"]:[
 {title:"Your Australia target on day one",description:"A diagnostic test shows your score in each skill. We set a target, such as Proficient or Superior, and build the study plan backwards from your test date."},
 {title:"Live classes in small batches",description:"Fluency, pronunciation and essay structure are drilled live, with corrections on your own recordings and writing."},
 {title:"AI-scored mock tests",description:"Sit full tests in the real format and see your score for each skill, then track your trend on the dashboard."},
 {title:"One-to-one expert feedback",description:"Book individual sessions on the skill holding your score back, with vocabulary and grammar builders for daily practice."}],
 [f+"pte-timetable.fields.description"]:"Join live from anywhere. Pick the batch that matches where you are, and catch up with recordings if you miss a class.",
 [f+"pte-timetable.fields.items"]:[["India","IST"],["Sydney, Melbourne, Canberra, Hobart","AEST / AEDT"],["Adelaide, Darwin","ACST"],["Perth","AWST"]].map(([location,zone])=>({location,zone,batch:"[batch]",time:"[time]",days:"[days]"}))
 };
 const doc=await c.findOne({name:"pte-australia"});
 if(!doc) throw Error("PTE Australia record missing");
 const plans=doc.sections["pte-plans"].fields.items.map((p,i)=>({...p,price:"[price]",bestFor:["your score is already close to the target.","applicants chasing 10 or 20 English points.","starting from scratch, or a big gap in Speaking and Writing."][i] || p.bestFor}));
 updates[f+"pte-plans.fields.items"]=plans;
 await c.updateOne({_id:doc._id},{$set:updates});
 console.log("Updated PTE Australia reference copy");
} finally {await mongoose.disconnect()}
