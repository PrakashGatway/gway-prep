// Browser-only measurement keeps rich formatting intact when a page ends mid-paragraph.
function splitAtTextOffset(html: string, offset: number): [string, string] {
  if (offset <= 0) return ["", html];
  const root = document.createElement("div");
  root.innerHTML = html;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  let remaining = offset;
  while ((node = walker.nextNode())) {
    const length = node.textContent?.length || 0;
    if (remaining <= length) {
      const before = document.createRange();
      before.setStart(root, 0);
      before.setEnd(node, remaining);
      const after = document.createRange();
      after.setStart(node, remaining);
      after.setEnd(root, root.childNodes.length);
      const serialize = (fragment: DocumentFragment) => {
        const container = document.createElement("div");
        container.append(fragment);
        return container.innerHTML;
      };
      return [serialize(before.cloneContents()), serialize(after.cloneContents())];
    }
    remaining -= length;
  }
  return [html, ""];
}

function textBreaks(html: string): number[] {
  const root = document.createElement("div");
  root.innerHTML = html;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const breaks = [0];
  let offset = 0;
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const text = node.textContent || "";
    for (let i = 0; i < text.length; i++) {
      if (/\s/.test(text[i])) breaks.push(offset + i + 1);
    }
    offset += text.length;
    breaks.push(offset);
  }
  return [...new Set(breaks)];
}

function takePage(html: string, fits: (html: string) => boolean): [string, string] {
  if (fits(html)) return [html, ""];
  const breaks = textBreaks(html);
  let low = 0, high = breaks.length - 1, best = 0;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const [prefix] = splitAtTextOffset(html, breaks[mid]);
    if (fits(prefix)) { best = breaks[mid]; low = mid + 1; }
    else high = mid - 1;
  }
  // A single very long word can span the whole page.
  if (!best && breaks.length > 1) {
    let lo = 1, hi = breaks[breaks.length - 1];
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (fits(splitAtTextOffset(html, mid)[0])) { best = mid; lo = mid + 1; }
      else hi = mid - 1;
    }
  }
  return splitAtTextOffset(html, best);
}

export function paginateSatBook(html: string, fits: (html: string) => boolean) {
  // An optional editor horizontal line starts page two. It is not printed.
  const pageBreak = /<hr\b[^>]*\/?\s*>/i.exec(html);
  if (pageBreak) {
    const before = html.slice(0, pageBreak.index);
    const after = html.slice(pageBreak.index + pageBreak[0].length);
    const [left, leftOverflow] = takePage(before, fits);
    const [right, overflow] = takePage(leftOverflow + after, fits);
    return { left, right, truncated: Boolean(overflow.trim()) };
  }
  const [left, remainder] = takePage(html, fits);
  const [right, overflow] = takePage(remainder, fits);
  return { left, right, truncated: Boolean(overflow.trim()) };
}
