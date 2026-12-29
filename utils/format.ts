const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function yearOf(date: string | null | undefined): number | null {
  if (!date) return null;
  const year = Number(date.slice(0, 4));
  return Number.isNaN(year) ? null : year;
}

export function formatReleaseDate(
  date: string | null | undefined,
): string | null {
  if (!date) return null;

  const [y, m, d] = date.split("-").map(Number);
  const validYear = Number.isInteger(y) && y > 0;
  const validMonth = Number.isInteger(m) && m >= 1 && m <= 12;
  const validDay = Number.isInteger(d) && d >= 1 && d <= 31;

  if (!validYear) return null;
  if (!validMonth) return String(y);
  if (!validDay) return `${MONTHS[m - 1]} ${y}`;

  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
