import useUndoRemove from './useUndoRemove'

export default function EntryList({
  section,
  title,
  itemName,
  addLabel,
  fields,
}) {
  const { list, replaceList, remove, undo, canUndo, undoRef } =
    useUndoRemove(section)

  const add = () => {
    const entry = Object.fromEntries(fields.map(field => [field.name, '']))
    replaceList([...list, entry])
  }

  const update = (index, name, value) => {
    replaceList(
      list.map((entry, i) =>
        i === index ? { ...entry, [name]: value } : entry
      )
    )
  }

  return (
    <div className="formSection">
      <fieldset className="fieldGroup">
        <legend>{title}</legend>
        {list.map((entry, index) => (
          <fieldset key={index} className="listItem">
            <legend>
              {itemName} {index + 1}
            </legend>
            {fields.map(({ name, label, multiline, ...props }, fieldIndex) => {
              const Control = multiline ? 'textarea' : 'input'
              const id =
                fieldIndex === 0
                  ? `${section}-item-${index}`
                  : `${section}-${name}-${index}`
              return (
                <div key={name} className="formGroup">
                  <label htmlFor={id}>{label}</label>
                  <Control
                    id={id}
                    {...(multiline ? {} : { type: 'text' })}
                    {...props}
                    value={entry[name] || ''}
                    onChange={e => update(index, name, e.target.value)}
                  />
                </div>
              )
            })}
            <button
              type="button"
              className="btn danger"
              onClick={() => remove(index)}
            >
              Remove
              <span className="visually-hidden">
                {' '}
                {itemName.toLowerCase()} {index + 1}
              </span>
            </button>
          </fieldset>
        ))}
      </fieldset>
      {canUndo && (
        <button type="button" className="btn" ref={undoRef} onClick={undo}>
          Undo remove
        </button>
      )}{' '}
      <button type="button" className="btn brand" onClick={add}>
        {addLabel}
      </button>
    </div>
  )
}
