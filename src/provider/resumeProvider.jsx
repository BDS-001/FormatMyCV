import { resumeContext } from '../context/resumeContext'
import { useState, useCallback, useEffect, useRef } from 'react'
import * as storageManager from '../utils/storageManager'
import {
  getEmptyResume,
  getExampleResume,
  getValidatedResumeData,
  getResumeSchema,
  isPlainObject,
} from '../utils/resumeValidator'
import { useToast } from '../context/toastContext'

const DEFAULT_ACCENT = '#1a5fb4'
const TEMPLATES = ['ats', 'ats2', 'clean', 'modern']

function loadResume() {
  const stored = storageManager.getData()
  return isPlainObject(stored)
    ? getValidatedResumeData(stored)
    : getEmptyResume()
}

function loadSettings() {
  const stored = storageManager.getSettings() ?? {}
  return {
    template: TEMPLATES.includes(stored.template) ? stored.template : 'ats',
    accentColor: /^#[0-9a-f]{6}$/i.test(stored.accentColor)
      ? stored.accentColor
      : DEFAULT_ACCENT,
    accentColorEnabled: stored.accentColorEnabled === true,
  }
}

export default function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(loadResume)
  const [settings] = useState(loadSettings)
  const [currentTemplate, setCurrentTemplate] = useState(settings.template)
  const [accentColor, setAccentColor] = useState(settings.accentColor)
  const [accentColorEnabled, setAccentColorEnabled] = useState(
    settings.accentColorEnabled
  )
  const { showToast } = useToast()
  const loadedData = useRef(resumeData)

  const clearData = useCallback(() => {
    setResumeData(getEmptyResume())
    storageManager.clearData()
  }, [])

  useEffect(() => {
    if (resumeData === loadedData.current) return
    if (resumeData === getEmptyResume()) return
    storageManager.save(resumeData, () =>
      showToast('Could not save your resume in this browser', 'error')
    )
  }, [resumeData, showToast])

  useEffect(() => {
    storageManager.saveSettings({
      template: currentTemplate,
      accentColor,
      accentColorEnabled,
    })
  }, [currentTemplate, accentColor, accentColorEnabled])

  useEffect(() => {
    const flushIfHidden = () => {
      if (document.visibilityState === 'hidden') storageManager.flush()
    }
    window.addEventListener('pagehide', storageManager.flush)
    document.addEventListener('visibilitychange', flushIfHidden)
    return () => {
      window.removeEventListener('pagehide', storageManager.flush)
      document.removeEventListener('visibilitychange', flushIfHidden)
    }
  }, [])

  const loadExample = useCallback(() => {
    setResumeData(getExampleResume())
  }, [])

  const uploadJsonString = useCallback(
    text => {
      try {
        setResumeData(getValidatedResumeData(JSON.parse(text)))
        showToast('Resume data imported successfully!')
        return true
      } catch (error) {
        console.warn('Error importing resume data:', error)
        showToast(
          'Error importing resume data. Please check if the file format is correct.',
          'error'
        )
        return false
      }
    },
    [showToast]
  )

  const exportResumeJson = useCallback(() => {
    const jsonString = JSON.stringify(resumeData, null, 2)

    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)

    const downloadLink = document.createElement('a')
    downloadLink.href = url
    downloadLink.download = 'resume-data.json'
    document.body.appendChild(downloadLink)
    downloadLink.click()
    document.body.removeChild(downloadLink)

    URL.revokeObjectURL(url)

    showToast('Resume JSON downloaded successfully!')
  }, [resumeData, showToast])

  const importResumeJson = useCallback(
    async event => {
      const input = event.target
      const file = input.files[0]
      if (!file) return

      try {
        uploadJsonString(await file.text())
      } catch {
        showToast('Could not read that file', 'error')
      }
      input.value = ''
    },
    [showToast, uploadJsonString]
  )

  const copyResumeToClipbaord = async () => {
    try {
      const resumeString = JSON.stringify(resumeData, null, 2)
      await navigator.clipboard.writeText(resumeString)
      showToast('Resume copied to clipboard')
    } catch {
      showToast('Resume failed to copy', 'error')
    }
  }

  const exportSchemaJson = useCallback(() => {
    const schema = getResumeSchema()
    const jsonString = JSON.stringify(schema, null, 2)

    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)

    const downloadLink = document.createElement('a')
    downloadLink.href = url
    downloadLink.download = 'resume-schema.json'
    document.body.appendChild(downloadLink)
    downloadLink.click()
    document.body.removeChild(downloadLink)

    URL.revokeObjectURL(url)

    showToast('Schema JSON downloaded successfully!')
  }, [showToast])

  const copySchemaToClipboard = async () => {
    try {
      const schema = getResumeSchema()
      const schemaString = JSON.stringify(schema, null, 2)
      await navigator.clipboard.writeText(schemaString)
      showToast('Schema copied to clipboard')
    } catch {
      showToast('Schema failed to copy', 'error')
    }
  }

  return (
    <resumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        clearData,
        loadExample,
        exportResumeJson,
        importResumeJson,
        currentTemplate,
        setCurrentTemplate,
        copyResumeToClipbaord,
        uploadJsonString,
        exportSchemaJson,
        copySchemaToClipboard,
        accentColor,
        setAccentColor,
        accentColorEnabled,
        setAccentColorEnabled,
      }}
    >
      {children}
    </resumeContext.Provider>
  )
}
