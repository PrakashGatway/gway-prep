const escapeCell = (value: unknown) => String(value ?? "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export function legacyPteTimetableHtml(items: any[] = []) {
  if (!Array.isArray(items) || !items.length) return "";
  const headings = ["Where you are", "Time zone", "Batch", "Time", "Days"];
  return `<figure class="table"><table><thead><tr>${headings.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${items.map(row =>
    `<tr>${[row.location, row.zone, row.batch, row.time, row.days].map(value => `<td>${escapeCell(value)}</td>`).join("")}</tr>`
  ).join("")}</tbody></table></figure>`;
}

export function legacyPteScoresHtml(items: any[] = []) {
  if (!Array.isArray(items) || !items.length) return "";
  const headings = ["English level", "PR points", "Listening", "Reading", "Speaking", "Writing"];
  return `<figure class="table"><table><thead><tr>${headings.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${items.map(row =>
    `<tr>${[row.title, row.points, row.listening, row.reading, row.speaking, row.writing].map(value => `<td>${escapeCell(value)}</td>`).join("")}</tr>`
  ).join("")}</tbody></table></figure>`;
}
