import styles from './Skills.module.css'
import useUndoRemove from './useUndoRemove'

export default function Skills() {
  const { list, replaceList, remove, undo, canUndo, undoRef } =
    useUndoRemove('skills')

  const update = (index, value) => {
    replaceList(list.map((skill, i) => (i === index ? value : skill)))
  }

  return (
    <div className="formSection">
      <fieldset className="fieldGroup">
        <legend>List your skills</legend>
        {list.map((skill, index) => (
          <div key={index} className={styles.skillItem}>
            <input
              type="text"
              id={`skills-item-${index}`}
              aria-label={`Skill ${index + 1}`}
              className={styles.skillInput}
              placeholder="e.g. JavaScript, React, Node.js, Python, AWS"
              value={skill}
              onChange={e => update(index, e.target.value)}
            />
            <button
              type="button"
              className={`btn danger ${styles.deleteButton}`}
              onClick={() => remove(index)}
            >
              Remove
              <span className="visually-hidden"> skill {index + 1}</span>
            </button>
          </div>
        ))}
      </fieldset>
      {canUndo && (
        <button type="button" className="btn" ref={undoRef} onClick={undo}>
          Undo remove
        </button>
      )}{' '}
      <button
        type="button"
        className="btn brand"
        onClick={() => replaceList([...list, ''])}
      >
        Add Skill
      </button>
    </div>
  )
}
