import { useEffect, useState } from 'react'
import StudentTable from './components/StudentTable.jsx'
import StudentForm from './components/StudentForm.jsx'
import DeleteConfirmation from './components/DeleteConfirmation.jsx'
import * as service from './services/studentService.js'

export default function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [success, setSuccess] = useState('')
  const [formStudent, setFormStudent] = useState(null) // null = closed, {} = add
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [searchId, setSearchId] = useState('')
  const [found, setFound] = useState(null)
  const [searchError, setSearchError] = useState('')

  function clearSearch() {
    setSearchId('')
    setFound(null)
    setSearchError('')
  }

  async function handleSearch(event) {
    event.preventDefault()
    setFound(null)
    setSearchError('')
    const id = searchId.trim()
    if (!/^\d+$/.test(id)) {
      setSearchError('Enter a valid numeric ID.')
      return
    }
    try {
      const student = await service.getStudentById(id)
      if (student?.id != null) setFound(student)
      else setSearchError(`No student found with ID ${id}.`)
    } catch (error) {
      setSearchError(
        error.response?.status === 404
          ? `No student found with ID ${id}.`
          : service.getErrorMessage(error, 'Search failed')
      )
    }
  }

  async function loadStudents() {
    clearSearch()
    setLoading(true)
    setLoadError('')
    try {
      const data = await service.getStudents()
      if (!Array.isArray(data)) throw new Error('Unexpected response')
      setStudents(data)
    } catch (error) {
      setLoadError(service.getErrorMessage(error, 'Could not load students'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStudents()
  }, [])

  // Hide the success message after 3 seconds
  useEffect(() => {
    if (!success) return
    const timer = setTimeout(() => setSuccess(''), 3000)
    return () => clearTimeout(timer)
  }, [success])

  // Errors are caught and shown inside the form
  async function handleSave(data) {
    const { id } = formStudent
    if (id != null) await service.updateStudent(id, { ...data, id })
    else await service.createStudent(data)
    setFormStudent(null)
    setSuccess(id != null ? 'Student updated.' : 'Student added.')
    loadStudents()
  }

  // Errors are caught and shown inside the dialog
  async function handleDelete() {
    await service.deleteStudent(deleteTarget.id)
    setDeleteTarget(null)
    setSuccess('Student deleted.')
    loadStudents()
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Student Management System</h1>
        <button className="btn primary" onClick={() => setFormStudent({})}>Add Student</button>
      </header>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          placeholder="Search by ID"
          aria-label="Student ID"
          inputMode="numeric"
        />
        <button type="submit" className="btn primary">Search</button>
        <button type="button" className="btn" onClick={clearSearch}>Show all</button>
      </form>

      {searchError && <p className="alert error" role="alert">{searchError}</p>}
      {success && <p className="alert success" role="status">{success}</p>}

      {loading ? (
        <p className="state">Loading students…</p>
      ) : loadError ? (
        <div className="alert error" role="alert">
          <span>{loadError}</span>
          <button className="btn" onClick={loadStudents}>Try again</button>
        </div>
      ) : students.length === 0 ? (
        <p className="state">No students yet. Select “Add Student” to create the first record.</p>
      ) : (
        <StudentTable
          students={found ? [found] : students}
          onEdit={setFormStudent}
          onDelete={setDeleteTarget}
        />
      )}

      {formStudent && (
        <StudentForm student={formStudent} onSave={handleSave} onClose={() => setFormStudent(null)} />
      )}
      {deleteTarget && (
        <DeleteConfirmation student={deleteTarget} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
      )}
    </main>
  )
}