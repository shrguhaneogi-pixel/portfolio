/** Withheld content cannot carry a URL, note or draft value into the public catalog. */
export type Publication<T> =
  | { status: "published"; value: T }
  | { status: "withheld" };

export function publicValue<T>(entry?: Publication<T>): T | undefined {
  return entry?.status === "published" ? entry.value : undefined;
}

export function publishedValues<T>(entries: readonly Publication<T>[]): T[] {
  return entries.flatMap((entry) => entry.status === "published" ? [entry.value] : []);
}
