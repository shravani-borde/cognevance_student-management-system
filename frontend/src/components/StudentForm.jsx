import { useState } from 'react'
import { getErrorMessage } from '../services/studentService.js'

const fields = [
  { name: 'name', label: 'Student Name' },
  { name: 'programName', label: 'Program Name' },
  { name: 'specialisation', label: 'Specialisation' },
  { name: 'semester', label: 'Semester'},
  { name: 'domain', label: 'Domain' },
  { name: 'rankPosition', label: 'Rank', type: 'number', min: 1, step: 1 },
  { name: 'percentile', label: 'Percentile', type: 'number', min: 0, max: 100, step: 'any' },
]

export default function StudentForm({ student, onSave, onClose }) {
  const isEdit = student.id != null
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, student[f.name] ?? '']))
  )
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)

  function validate() {
    const result = {}
    fields.forEach(({ name, label, type, min, max, step }) => {
      const value = String(values[name]).trim()
      const number = Number(value)
      if (!value) result[name] = `${label} is required.`
      else if (type === 'number') {
        if (number < min || (max != null && number > max)) {
          result[name] = max != null ? `Enter a value from ${min} to ${max}.` : `Enter ${min} or more.`
        } else if (step === 1 && !Number.isInteger(number)) result[name] = 'Enter a whole number.'
      }
    })
    return result
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const data = Object.fromEntries(
      fields.map((f) => [f.name, f.type === 'number' ? Number(values[f.name]) : String(values[f.name]).trim()])
    )
    setSaving(true)
    setSaveError('')
    try {
      await onSave(data)
    } catch (error) {
      setSaveError(getErrorMessage(error, 'Could not save the student'))
      setSaving(false)
    }
  }

  return (
    <div className="overlay">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <h2 id="form-title">{isEdit ? 'Edit Student' : 'Add Student'}</h2>
        {saveError && <p className="alert error" role="alert">{saveError}</p>}
        <form onSubmit={handleSubmit} noValidate>
          {fields.map(({ name, label, type = 'text', min, max, step }, index) => (
            <label key={name}>
              {label}
              <input
                type={type}
                min={min}
                max={max}
                step={step}
                value={values[name]}
                autoFocus={index === 0}
                aria-invalid={Boolean(errors[name])}
                onChange={(e) => setValues({ ...values, [name]: e.target.value })}
              />
              {errors[name] && <small>{errors[name]}</small>}
            </label>
          ))}
          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="btn primary" disabled={saving}>
              {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
