import type { LinkedOrPosts } from './sortAndLimit'

const MAX_LENGTH = 155
const MIN_LENGTH = 20 // Anything shorter (like "💀💀💀") doesn't describe the page

const toText = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&#x3C;|&lt;/gi, '<')
    .replace(/&#x3E;|&gt;/gi, '>')
    .replace(/&#x26;|&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim()

const truncate = (text: string) => {
  if (text.length <= MAX_LENGTH) return text

  const cut = text.slice(0, MAX_LENGTH)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:–—-]+$/, '')}…`
}

// Opening text of an item, for use as meta description. Prefers my own words
// and only uses quoted text when there is nothing else.
export const excerpt = (item: LinkedOrPosts): string | undefined => {
  const html = (item.rendered?.html ?? '').replace(
    /<(pre|h[1-6])\b[\s\S]*?<\/\1>/g,
    '',
  )
  const ownWords = html.replace(/<blockquote\b[\s\S]*?<\/blockquote>/g, '')

  return [ownWords, html]
    .map(toText)
    .filter((text) => text.length >= MIN_LENGTH)
    .map(truncate)[0]
}
