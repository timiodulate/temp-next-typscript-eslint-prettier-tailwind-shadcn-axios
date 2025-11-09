
export function convertTitleToSlug(title: string): string {
  return title.toLowerCase().replace(/\s+/g, "-");
}
