import { resumeSchema, resumeDefault, example } from '../data/defaultJson'

export function getEmptyResume() {
  return resumeDefault
}

export function getExampleResume() {
  return example
}

export function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function getValidatedResumeData(resumeData) {
  if (!isPlainObject(resumeData)) {
    throw new Error('Resume data must be a JSON object')
  }
  return validate(resumeSchema, resumeData)
}

export function getResumeSchema() {
  return resumeSchema
}

function validate(schema, userData) {
  if (Array.isArray(schema)) {
    return Array.isArray(userData)
      ? userData.map(item => validate(schema[0], item))
      : []
  }

  if (isPlainObject(schema)) {
    const source = isPlainObject(userData) ? userData : {}
    return Object.fromEntries(
      Object.entries(schema).map(([key, val]) => [
        key,
        validate(val, source[key]),
      ])
    )
  }

  return typeof userData === typeof schema ? userData : schema
}
