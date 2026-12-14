import { useRef, useContext, useState } from 'react'
import styles from './JsonPanel.module.css'
import { resumeContext } from '../../context/resumeContext'
import { useToast } from '../../context/toastContext'
import SidePanel from '../SidePanel/SidePanel'

const JsonPanel = ({ isOpen, onClose }) => {
  const {
    exportResumeJson,
    importResumeJson,
    copyResumeToClipbaord,
    uploadJsonString,
    exportSchemaJson,
    copySchemaToClipboard,
  } = useContext(resumeContext)
  const { showToast } = useToast()
  const fileInputRef = useRef(null)
  const [jsonText, setJsonText] = useState('')

  const handlePasteJson = () => {
    if (!jsonText.trim()) {
      showToast('Please enter JSON data in the textarea', 'error')
      return
    }
    if (uploadJsonString(jsonText)) setJsonText('')
  }

  return (
    <SidePanel
      id="json-panel"
      side="right"
      title="JSON Settings"
      isOpen={isOpen}
      onClose={onClose}
      bodyClassName={styles.jsonPanelForm}
    >
      <textarea
        aria-label="Resume JSON"
        value={jsonText}
        onChange={e => setJsonText(e.target.value)}
        placeholder="Paste your JSON data here..."
        rows={8}
      />
      <button type="button" className="btn brand" onClick={handlePasteJson}>
        Import from Text
      </button>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Resume Data</h3>
        <div className={styles.buttonGroup}>
          <button
            type="button"
            className="btn download"
            onClick={exportResumeJson}
          >
            Download JSON
          </button>
          <button
            type="button"
            className="btn brand"
            onClick={() => fileInputRef.current?.click()}
          >
            Import JSON
          </button>
          <button
            type="button"
            className="btn clipboard"
            onClick={copyResumeToClipbaord}
          >
            Copy to Clipboard
          </button>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Template Schema</h3>
        <div className={styles.buttonGroup}>
          <button
            type="button"
            className="btn download"
            onClick={exportSchemaJson}
          >
            Download Schema
          </button>
          <button
            type="button"
            className="btn clipboard"
            onClick={copySchemaToClipboard}
          >
            Copy to Clipboard
          </button>
        </div>
      </div>

      <input
        type="file"
        accept=".json"
        style={{ display: 'none' }}
        ref={fileInputRef}
        onChange={importResumeJson}
      />
    </SidePanel>
  )
}

export default JsonPanel
