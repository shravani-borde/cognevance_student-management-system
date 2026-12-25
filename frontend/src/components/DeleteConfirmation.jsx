import { useState } from 'react'
import { getErrorMessage } from '../services/studentService.js'

export default function DeleteConfirmation({ student, onConfirm, onCancel }) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  async function handleConfirm() {
    setDeleting(true)
    setError('')
    try {
      await onConfirm()
    } catch (err) {
      setError(getErrorMessage(err, 'Could not delete the student'))
      setDeleting(false)
    }
  }

  return (
    <div className="overlay">
      <div className="modal small" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
        <h2 id="delete-title">Delete student?</h2>
        <p>This permanently deletes <strong>{student.name}</strong> (ID {student.id}).</p>
        {error && <p className="alert error" role="alert">{error}</p>}
        <div className="modal-actions">
          <button className="btn" onClick={onCancel} disabled={deleting} autoFocus>Cancel</button>
          <button className="btn danger" onClick={handleConfirm} disabled={deleting}>
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
