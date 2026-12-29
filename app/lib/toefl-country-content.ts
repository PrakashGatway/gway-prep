export function defaultToeflContent(country: string) {
  return {
    metrics: [
      { value: "1–6", title: "Updated TOEFL iBT scale" },
      { value: "4 skills", title: "Academic English" },
      { value: "2 years", title: "Score validity" },
      { value: "0–120", title: "Comparable total during transition" },
    ],
    requirements: {
      title: `TOEFL requirements for ${country} universities`,
      description: "English requirements vary by university, programme and intake. Check the course page for accepted test versions, overall scores and section minimums.",
      tableContent: "<table><thead><tr><th>What to check</th><th>What it means</th><th>Your next step</th></tr></thead><tbody>" +
        "<tr><td>Accepted test</td><td>Some universities accept TOEFL iBT for academic admission.</td><td>Confirm the exact test and delivery mode.</td></tr>" +
        "<tr><td>Overall score</td><td>Each course sets its own English threshold.</td><td>Set your target using the course page.</td></tr>" +
        "<tr><td>Section minimums</td><td>Reading, Listening, Speaking and Writing may each have a minimum.</td><td>Check all four requirements.</td></tr>" +
        "<tr><td>Score validity</td><td>TOEFL iBT scores are valid for two years.</td><td>Check your application timeline.</td></tr>" +
        "<tr><td>Student visa</td><td>Visa English evidence depends on your circumstances and provider.</td><td>Check official guidance and your university's visa team.</td></tr></tbody></table>",
    },
    skills: {
      title: "Explore the TOEFL iBT syllabus",
      description: "Practise the skills used in academic settings with the updated test format.",
      items: [
        { title: "Reading", description: "Understand academic passages and everyday texts. Build vocabulary and inference skills.", label: "Comprehension" },
        { title: "Listening", description: "Follow conversations and academic talks. Practise identifying key details and purpose.", label: "Note-taking" },
        { title: "Speaking", description: "Build clear, natural responses through interviews and listen-and-repeat practice.", label: "Fluency" },
        { title: "Writing", description: "Practise sentence construction, email writing and academic discussion responses.", label: "Structure" },
      ],
    },
    roadmap: { title: "From first practice to test day", items: [
      { title: "Diagnose", description: "Check your starting level in all four skills." },
      { title: "Build", description: "Work on vocabulary, comprehension and response structure." },
      { title: "Practise", description: "Use timed tasks and review mistakes regularly." },
      { title: "Refine", description: "Review weak areas and plan your test date." },
    ] },
    scoreGuide: {
      title: "TOEFL score requirements at a glance",
      description: "University requirements can differ by programme. Confirm the level and individual skill minimums on the university website.",
      sourceUrl: /^(uk|united kingdom|united kingdom \(uk\))$/i.test(country) ? "https://www.ucl.ac.uk/prospective-students/graduate/english-language-requirements/" : "",
      items: /^(uk|united kingdom|united kingdom \(uk\))$/i.test(country) ? [
        { title: "Level 1", overall: "4.5", skills: "4.0 in each skill" },
        { title: "Level 2", overall: "4.5", skills: "4.5 in each skill" },
        { title: "Level 3", overall: "5.0", skills: "5.0 in each skill" },
        { title: "Level 4", overall: "5.5", skills: "5.5 in each skill" },
        { title: "Level 5", overall: "5.5", skills: "Speaking 6.0, other skills 5.5" },
      ] : [],
    },
    dates: { title: "TOEFL dates and class timings", description: "TOEFL appointments depend on location and availability. Check the live booking calendar before choosing a date.",
      tableContent: "<table><thead><tr><th>Format</th><th>Scheduling</th></tr></thead><tbody><tr><td>Test centre</td><td>Available local appointments</td></tr><tr><td>Home Edition</td><td>Flexible slots where offered</td></tr></tbody></table>" },
    resources: { title: "Start preparing for TOEFL today, free", description: "Open a skill guide for practice tips, an example and a mini exercise." },
    countries: { title: "TOEFL classes in other countries", description: "Explore study destinations and request coaching aligned with your application plans." },
    reviews: { title: "What learners say" },
    courses: { title: "Choose your TOEFL preparation path", description: "Explore a learning plan and enquire about current batches, fees and availability." },
    booking: { title: "Plan your TOEFL journey", description: "Share your target and preferred course to request a demo and batch details." },
  };
}
