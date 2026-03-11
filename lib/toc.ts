export interface TocItem {
  id: string
  text: string
  level: 2 | 3
}

export function extractToc(html: string): TocItem[] {
  const items: TocItem[] = []
  const regex = /<h([23])[^>]*id="([^"]+)"[^>]*>(.*?)<\/h[23]>/g
  let match
  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1]) as 2 | 3
    const id = match[2]
    const text = match[3].replace(/<[^>]+>/g, "").trim()
    items.push({ id, text, level })
  }
  return items
}
