import { useState } from 'react'
import useResume from '../../context/resumeContext'
import styles from './AccentColor.module.css'
import { contrastWithWhite } from '../../utils/color'

export default function AccentColor() {
  const {
    accentColor,
    setAccentColor,
    accentColorEnabled,
    setAccentColorEnabled,
  } = useResume()
  const [colorInput, setColorInput] = useState(accentColor)

  const handleColorChange = e => {
    const newColor = e.target.value
    setColorInput(newColor)
    setAccentColor(newColor)
  }

  const handleTextInputChange = e => {
    const newColor = e.target.value
    setColorInput(newColor)
    if (/^#[0-9A-F]{6}$/i.test(newColor)) {
      setAccentColor(newColor)
    }
  }

  return (
    <div className="formSection">
      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={accentColorEnabled}
          onChange={e => setAccentColorEnabled(e.target.checked)}
        />
        Use a custom accent color?
      </label>
      <div className="formGroup">
        <label htmlFor="accentColorHex">Accent Color</label>
        <div
          className={`${styles.controlsRow} ${!accentColorEnabled ? styles.disabled : ''}`}
        >
          <input
            type="color"
            id="accentColorPicker"
            value={accentColor}
            onChange={handleColorChange}
            className={styles.colorInput}
            disabled={!accentColorEnabled}
            aria-label="Accent color picker"
          />
          <input
            type="text"
            id="accentColorHex"
            className={styles.hexInput}
            value={colorInput}
            onChange={handleTextInputChange}
            maxLength={7}
            placeholder="#1a5fb4"
            pattern="^#[0-9A-Fa-f]{6}$"
            title="Hex color like #1A5FB4"
            disabled={!accentColorEnabled}
          />
          <span
            className={styles.swatch}
            style={{
              backgroundColor: accentColorEnabled ? accentColor : 'transparent',
            }}
            role="img"
            aria-label="Color preview"
          />
        </div>
        {accentColorEnabled && contrastWithWhite(accentColor) < 4.5 && (
          <p role="status">
            This color is light. Headings and links may be hard to read on
            white.
          </p>
        )}
      </div>
    </div>
  )
}
