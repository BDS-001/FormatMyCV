import { useEffect, useRef, useState } from 'react'
import useResume from '../../context/resumeContext'

export default function useUndoRemove(key) {
  const { resumeData, setResumeData } = useResume()
  const [removed, setRemoved] = useState(null)
  const undoRef = useRef(null)
  const restoredIndex = useRef(null)
  const list = resumeData[key]
  const canUndo = removed !== null && removed.listAfter === list

  const replaceList = next => setResumeData(prev => ({ ...prev, [key]: next }))

  const remove = index => {
    const next = list.filter((_, i) => i !== index)
    setRemoved({ item: list[index], index, listAfter: next })
    replaceList(next)
  }

  const undo = () => {
    const next = [...list]
    next.splice(removed.index, 0, removed.item)
    restoredIndex.current = removed.index
    setRemoved(null)
    replaceList(next)
  }

  useEffect(() => {
    if (removed) undoRef.current?.focus()
  }, [removed])

  useEffect(() => {
    if (restoredIndex.current === null) return
    document.getElementById(`${key}-item-${restoredIndex.current}`)?.focus()
    restoredIndex.current = null
  }, [key, list])

  return { list, replaceList, remove, undo, canUndo, undoRef }
}
