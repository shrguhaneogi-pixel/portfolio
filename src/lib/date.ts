const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function displayDate(isoDate: string): string {
  return dateFormat.format(new Date(isoDate + "T00:00:00Z"));
}
