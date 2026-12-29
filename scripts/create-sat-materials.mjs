import { mkdir, writeFile } from "node:fs/promises";

const documents = {
  practice: [
    "Ooshas Prep | SAT Practice Material",
    "Original practice exercises - try these before joining a batch.",
    "",
    "Reading and Writing",
    "1. Choose the most concise completion: The study was ___ in scope.",
    "   A. limited  B. limited in its own scope  C. of a limited scope in nature",
    "2. Which transition signals a contrast? A. Therefore  B. However  C. Similarly",
    "",
    "Math",
    "3. Solve 3x + 7 = 22.",
    "4. A rectangle has width 4 and length 9. What is its area?",
    "5. A price rises from 80 to 100. What is the percentage increase?",
    "",
    "Answers",
    "1. A - limited is concise.  2. B - however signals contrast.",
    "3. x = 5.  4. 36 square units.  5. 25 percent.",
    "",
    "Use these warm-up questions to identify topics for further practice.",
  ],
  syllabus: [
    "Ooshas Prep | SAT Syllabus Guide",
    "Digital SAT preparation outline",
    "",
    "Reading and Writing",
    "Information and Ideas: central ideas, evidence and inferences.",
    "Craft and Structure: words in context and text structure.",
    "Expression of Ideas: transitions and rhetorical synthesis.",
    "Standard English Conventions: sentence structure and punctuation.",
    "",
    "Math",
    "Algebra: linear equations, inequalities and systems.",
    "Advanced Math: nonlinear equations, functions and expressions.",
    "Problem-Solving and Data Analysis: ratios, percentages and statistics.",
    "Geometry and Trigonometry: area, volume, circles and right triangles.",
    "",
    "Preparation: start with a diagnostic, practise weak topics, then review",
    "timed practice results. Check the official SAT site for current details.",
  ],
};

function makePdf(lines) {
  const escape = value => value.replace(/([\\()])/g, "\\$1");
  const stream = "BT /F1 12 Tf 50 780 Td 19 TL\n" + lines.map((line, i) =>
    (i ? "T* " : "") + "(" + escape(line) + ") Tj"
  ).join("\n") + "\nET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Length " + Buffer.byteLength(stream) + " >>\nstream\n" + stream + "\nendstream",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += (i + 1) + " 0 obj\n" + object + "\nendobj\n";
  });
  const xref = Buffer.byteLength(pdf);
  pdf += "xref\n0 " + offsets.length + "\n0000000000 65535 f \n";
  pdf += offsets.slice(1).map(offset => String(offset).padStart(10, "0") + " 00000 n \n").join("");
  return pdf + "trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
}
await mkdir("public/materials", { recursive: true });
for (const [name, lines] of Object.entries(documents)) {
  await writeFile("public/materials/sat-" + name + ".pdf", makePdf(lines));
}
