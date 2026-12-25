const columns = [
  ['id', 'ID'],
  ['name', 'Student Name'],
  ['programName', 'Program'],
  ['specialisation', 'Specialisation'],
  ['semester', 'Semester'],
  ['domain', 'Domain'],
  ['rankPosition', 'Rank'],
  ['percentile', 'Percentile'],
]

export default function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {columns.map(([key, label]) => <th key={key}>{label}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              {columns.map(([key, label]) => (
                <td key={key} data-label={label}>{student[key] ?? '-'}</td>
              ))}
              <td data-label="Actions">
                <div className="actions">
                  <button className="btn" onClick={() => onEdit(student)}>Edit</button>
                  <button className="btn danger-outline" onClick={() => onDelete(student)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
