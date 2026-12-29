const escapeCell = (value: unknown) => String(value ?? "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export function legacyGmatRequirementsHtml(data: any = {}) {
  const columns = String(data.columns || "").split("|").filter(Boolean).slice(0, 5);
  if (!columns.length) return "";
  const rows = Array.isArray(data.items) ? data.items : [];
  return `<figure class="table"><table><thead><tr>${columns.map(c => `<th>${escapeCell(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((row: any) =>
    `<tr>${["a", "b", "c", "d", "e"].slice(0, columns.length).map(key => `<td>${escapeCell(row[key])}</td>`).join("")}</tr>`
  ).join("")}</tbody></table></figure>`;
}

export function legacyGmatVisaHtml(items: any[] = []) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<figure class="table"><table><tbody><tr>${items.map(item =>
    `<td><strong>${escapeCell(item.value)}</strong><p>${escapeCell(item.title)}</p></td>`
  ).join("")}</tr></tbody></table></figure>`;
}
