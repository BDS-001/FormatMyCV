const STORAGE_KEY = 'resumeData'
const SETTINGS_KEY = 'resumeSettings'
const SAVE_DELAY = 500

let saveTimer = null
let pending = null

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export const getData = () => read(STORAGE_KEY)
export const getSettings = () => read(SETTINGS_KEY)
export const saveSettings = settings => write(SETTINGS_KEY, settings)

export function flush() {
  if (!pending) return
  clearTimeout(saveTimer)
  const { data, onError } = pending
  pending = null
  if (!write(STORAGE_KEY, data)) onError?.()
}

export function save(data, onError) {
  clearTimeout(saveTimer)
  pending = { data, onError }
  saveTimer = setTimeout(flush, SAVE_DELAY)
}

export function clearData() {
  clearTimeout(saveTimer)
  pending = null
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {}
}
