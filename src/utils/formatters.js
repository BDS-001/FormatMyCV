export function formatPhone(phone) {
  if (!phone) return ''
  const digits = String(phone).replace(/\D/g, '')
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
  }
  return String(phone)
}

export function stripProtocol(url) {
  if (!url) return ''
  return String(url).replace(/^https?:\/\//, '')
}

export function formatDateRange(start, end, separator = ' - ') {
  return [start, end].filter(Boolean).join(separator)
}

export function hrefFor(link) {
  return /^https?:\/\//.test(link) ? link : `//${link}`
}

const BULLET = /^\s*(?:•\s*|[-*]\s+)/

export function groupLines(text = '') {
  const blocks = []
  for (const line of text.split('\n')) {
    const isBullet = BULLET.test(line)
    const last = blocks.at(-1)
    if (!line.trim() && last?.isBullet) continue
    const content = isBullet ? line.replace(BULLET, '') : line
    if (last && last.isBullet === isBullet) last.lines.push(content)
    else blocks.push({ isBullet, lines: [content] })
  }
  return blocks.filter(block => block.lines.some(line => line.trim()))
}
