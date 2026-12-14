import { useLayoutEffect, useRef, useState } from 'react'
import styles from './CutoffIndicator.module.css'
import { findPageBreaks } from './pageBreaks'

export default function CutoffIndicator() {
  const ref = useRef(null)
  const [layout, setLayout] = useState({ breaks: [], pageEnd: 0 })

  useLayoutEffect(() => {
    const preview = ref.current.parentElement
    const update = () => {
      const next = findPageBreaks(preview)
      setLayout(prev =>
        prev.pageEnd === next.pageEnd &&
        prev.breaks.join() === next.breaks.join()
          ? prev
          : next
      )
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(preview)
    const mutations = new MutationObserver(update)
    mutations.observe(preview, {
      subtree: true,
      childList: true,
      characterData: true,
    })
    document.fonts?.ready.then(update)
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])

  const { breaks, pageEnd } = layout
  const markers = breaks.length
    ? breaks.map((y, i) => ({ y, label: `End of page ${i + 1}` }))
    : [{ y: pageEnd, label: 'End of page' }]

  return (
    <div ref={ref} className="noPrint" aria-hidden="true">
      {markers.map(({ y, label }) => (
        <div
          key={label}
          className={styles.cutoffIndicator}
          style={{ top: `${y}px` }}
        >
          <div className={styles.cutoffLine}></div>
          <div className={styles.cutoffLabel}>{label}</div>
        </div>
      ))}
    </div>
  )
}
