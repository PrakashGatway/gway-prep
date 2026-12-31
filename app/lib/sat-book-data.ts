export const SAT_BOOKS = {
  syllabus: {
    name: "Interactive SAT syllabus book",
    title: ["SYLLABUS", "DOWNLOAD"],
    note: "The Reading and Writing and Math topics in one file.",
    left: {
      head: "Reading and Writing",
      items: [
        ["Craft and Structure", "Words in context, text purpose"],
        ["Information and Ideas", "Central ideas and evidence"],
        ["Standard English Conventions", "Grammar and punctuation"],
        ["Expression of Ideas", "Transitions and synthesis"],
      ],
    },
    right: {
      head: "Math",
      items: [
        ["Algebra", "Linear equations and systems"],
        ["Advanced Math", "Quadratics and functions"],
        ["Problem-Solving and Data Analysis", "Ratios, percentages, statistics"],
        ["Geometry and Trigonometry", "Area, volume, triangles, circles"],
      ],
    },
  },
  practice: {
    name: "Interactive SAT practice book",
    title: ["PRACTICE", "MATERIAL"],
    note: "Reading and Writing and Math practice.",
    left: {
      head: "Try a Writing question",
      items: [
        ["Question 1", "The list of topics ___ on page one. (is / are)"],
        ["Answer: is", "The subject, list, is singular."],
      ],
    },
    right: {
      head: "Try a Math question",
      items: [
        ["Question 2", "If 3x + 5 = 20, what is 6x?"],
        ["Answer: 30", "3x = 15, so 6x = 30."],
      ],
    },
  },
};

export const SAT_MATERIAL_CARDS = [
  { type: "practice", label: "Take SAT practice material", url: "/materials/sat-practice.pdf" },
  { type: "syllabus", label: "Download SAT syllabus", url: "/materials/sat-syllabus.pdf" },
  { type: "practice", label: "Take SAT practice material", url: "/materials/sat-practice.pdf" },
  { type: "syllabus", label: "Download SAT syllabus", url: "/materials/sat-syllabus.pdf" },
];

const escapeText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function defaultSatBookFields(type: "practice" | "syllabus") {
  const book = SAT_BOOKS[type];
  const page = (p: typeof book.left) => `<h3>${escapeText(p.head)}</h3>` + p.items.map(([title, detail]) => `<p><strong>${escapeText(title)}</strong><br>${escapeText(detail)}</p>`).join("");
  return { coverTitle: book.title.join(" "), coverDescription: book.note, insideContent: page(book.left) + page(book.right) };
}

// Server-rendered fallback until the browser can measure the book pages.
export function splitSatBookPages(html: string): { left: string; right: string } {
  const separator = /<hr\b[^>]*\/?\s*>/i.exec(html);
  if (separator) return { left: html.slice(0, separator.index), right: html.slice(separator.index + separator[0].length) };
  const boundaries: number[] = [];
  const tags = /<(\/?)([a-z][\w-]*)\b[^>]*>/gi;
  const voidTags = new Set(["br", "img", "input", "source", "wbr", "hr", "area", "col", "embed", "link", "meta", "param", "track"]);
  let depth = 0;
  for (const match of Array.from(html.matchAll(tags))) {
    const name = match[2].toLowerCase();
    if (match[1]) depth = Math.max(0, depth - 1);
    else if (!voidTags.has(name) && !match[0].endsWith("/>")) depth++;
    if (depth === 0) boundaries.push((match.index || 0) + match[0].length);
  }
  const options = boundaries.filter(i => html.slice(0, i).trim() && html.slice(i).trim());
  if (!options.length) return { left: html, right: "" };
  const textLength = (s: string) => s.replace(/<[^>]*>/g, "").length;
  const middle = textLength(html) / 2;
  const cut = options.reduce((best, i) => Math.abs(textLength(html.slice(0, i)) - middle) < Math.abs(textLength(html.slice(0, best)) - middle) ? i : best);
  return { left: html.slice(0, cut), right: html.slice(cut) };
}
