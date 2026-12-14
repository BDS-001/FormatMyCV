import { groupLines } from '../utils/formatters'

export default function BulletedText({ text, className, listClassName }) {
  const blocks = groupLines(text)
  if (blocks.length === 0) return null

  return (
    <div className={className}>
      {blocks.map((block, index) =>
        block.isBullet ? (
          <ul key={index} className={listClassName}>
            {block.lines.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        ) : (
          <div key={index} style={{ whiteSpace: 'pre-line' }}>
            {block.lines.join('\n')}
          </div>
        )
      )}
    </div>
  )
}
