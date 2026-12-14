import styles from './Header.module.css'
import { SECTIONS } from '../../data/sections'

export default function Header({
  activeSection,
  isJsonPanelOpen,
  onSectionClick,
  onLoadExampleClick,
  onClearClick,
  onJsonSettingsClick,
}) {
  return (
    <header className={styles.header}>
      <h1 className="visually-hidden">FormatMyCV resume builder</h1>
      <div className={styles.pill} role="group" aria-label="Editor sections">
        <span className={styles.sectionLabel} aria-hidden="true">
          Editor
        </span>
        {SECTIONS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`btn icon ${styles.toggle}`}
            aria-expanded={activeSection === id}
            aria-controls="edit-panel"
            onClick={() => onSectionClick(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.spacer}></div>

      <div className={styles.pill} role="group" aria-label="Controls">
        <span className={styles.sectionLabel} aria-hidden="true">
          Controls
        </span>
        <button
          type="button"
          className="btn ghost"
          onClick={onLoadExampleClick}
        >
          Load Example
        </button>
        <button type="button" className="btn ghost" onClick={onClearClick}>
          Clear Resume
        </button>
        <button
          type="button"
          className={`btn brand ${styles.toggle}`}
          aria-expanded={isJsonPanelOpen}
          aria-controls="json-panel"
          onClick={onJsonSettingsClick}
        >
          JSON Settings
        </button>
      </div>
    </header>
  )
}
