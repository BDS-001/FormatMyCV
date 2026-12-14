const LETTER_PAGE_HEIGHT_PX = 11 * 96

export function findPageBreaks(preview) {
  const top = preview.getBoundingClientRect().top
  const boxes = [...preview.querySelectorAll('*')]
    .filter(el => !el.closest('[aria-hidden="true"]'))
    .map(el => {
      const rect = el.getBoundingClientRect()
      const style = getComputedStyle(el)
      return {
        el,
        top: rect.top - top,
        bottom: rect.bottom - top,
        style,
        keepWhole: style.breakInside === 'avoid',
        keepWithNext: style.breakAfter === 'avoid',
        repeatsPadding:
          (style.boxDecorationBreak || style.webkitBoxDecorationBreak) ===
          'clone',
      }
    })

  const padded = boxes.filter(box => box.repeatsPadding)
  const padTop = Math.max(0, ...padded.map(b => parseFloat(b.style.paddingTop)))
  const padBottom = Math.max(
    0,
    ...padded.map(b => parseFloat(b.style.paddingBottom))
  )

  const lines = boxes
    .filter(b => !b.el.childElementCount && b.el.textContent.trim())
    .flatMap(b => {
      const range = document.createRange()
      range.selectNodeContents(b.el)
      return [...range.getClientRects()].map(rect => ({
        el: b.el,
        top: rect.top - top,
        bottom: rect.bottom - top,
      }))
    })
  const textBottom = Math.max(0, ...lines.map(line => line.bottom))

  for (const box of boxes) {
    const next = box.keepWithNext && box.el.nextElementSibling
    if (!next) continue
    const nextLines = lines.filter(line => next.contains(line.el))
    box.nextStart = nextLines.length
      ? Math.min(...nextLines.map(line => line.top))
      : next.getBoundingClientRect().top - top
  }
  const isCut = (box, y) => box.top < y - 0.5 && box.bottom > y + 0.5

  const breaks = []
  let pageStart = 0
  let pageEnd = LETTER_PAGE_HEIGHT_PX - padBottom

  while (textBottom > pageEnd && breaks.length < 20) {
    let breakAt = pageEnd
    let moved = true
    while (moved) {
      moved = false
      for (const line of lines) {
        if (isCut(line, breakAt) && line.top > pageStart + 1) {
          breakAt = line.top
          moved = true
        }
      }
      for (const box of boxes) {
        if (box.keepWhole && isCut(box, breakAt) && box.top > pageStart + 1) {
          breakAt = box.top
          moved = true
        }
        if (
          box.nextStart !== undefined &&
          box.bottom <= breakAt + 0.5 &&
          box.nextStart >= breakAt - 0.5 &&
          box.top > pageStart + 1 &&
          box.top < breakAt
        ) {
          breakAt = box.top
          moved = true
        }
      }
    }
    breaks.push(breakAt)
    pageStart = breakAt
    pageEnd = breakAt + LETTER_PAGE_HEIGHT_PX - padTop - padBottom
  }

  return { breaks, pageEnd: LETTER_PAGE_HEIGHT_PX - padBottom }
}
