// Splits the News and Past events lists into pages so neither grows into an
// endless scroll. Page 1 lives at /news/ (or /events/); later pages at
// /news/page/2/ and /events/past/2/.

/** Cards on every page after the first: three rows of three. */
export const PER_PAGE = 9;

/** News page 1 has one large card plus two rows of three. */
export const NEWS_FIRST_PAGE = 7;

/** Split `items` into pages: `first` on page 1, then PER_PAGE on each. */
export function paginate<T>(items: T[], first = PER_PAGE): T[][] {
  const pages = [items.slice(0, first)];
  for (let i = first; i < items.length; i += PER_PAGE) pages.push(items.slice(i, i + PER_PAGE));
  return pages;
}

/** Page numbers to show: all of them when few, otherwise the first, the last
 *  and the current page with its neighbours, with gaps marked as null. */
export function pageList(current: number, total: number): (number | null)[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = new Set([1, total, current - 1, current, current + 1].filter((n) => n >= 1 && n <= total));
  const sorted = [...keep].sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push(n - sorted[i - 1] === 2 ? n - 1 : null);
    out.push(n);
  });
  return out;
}
