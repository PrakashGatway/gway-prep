export function defaultSatAudience() {
  return {
    audienceTitle: "Who Can Benefit from Our SAT Coaching?",
    audienceItems: [
      { text: "Students preparing for SAT-based university applications" },
      { text: "High school students balancing schoolwork and test preparation" },
      { text: "Learners who want a structured Reading and Writing and Math study plan" },
      { text: "Students aiming to improve their score through timed mocks and feedback" },
      { text: "Repeat test takers working toward a higher target score" },
    ],
  };
}

const escapeHtml = (value: string) => value.replace(/&/g, "&amp;")
  .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function asHtml(value: string) {
  return /<\/?[a-z][\s\S]*?>/i.test(value) ? value : `<p>${escapeHtml(value)}</p>`;
}

// Keep older point lists when moving the panel into the description editor.
export function satAudienceContent(intro: any): string {
  const description = typeof intro?.audienceContent === "string" ? intro.audienceContent : "";
  const points = Array.isArray(intro?.audienceItems) ? intro.audienceItems
    : intro?.audienceContent !== undefined ? [] : defaultSatAudience().audienceItems;
  const items = points.filter((item: any) => typeof item?.text === "string" && item.text.trim());
  const list = items.length ? `<ul>${items.map((item: any) => {
    const text = item.text;
    return `<li>${/<\/?[a-z][\s\S]*?>/i.test(text) ? text : escapeHtml(text)}</li>`;
  }).join("")}</ul>` : "";
  return (description ? asHtml(description) : "") + list;
}
