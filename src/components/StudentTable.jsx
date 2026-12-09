import EmptyState from './EmptyState'
import { Eye } from 'lucide-react'

export default function StudentTable({ students, onSelect }) {
  if (students.length === 0) {
    return <EmptyState title="No students found" message="Try adjusting your search or clear it to see everyone." />
  }

  return (
    <div className="table-scroll">
      <table className="student-table">
        <thead>
          <tr>
            <th scope="col">Student ID</th>
            <th scope="col">Student Name</th>
            <th scope="col">Email Address</th>
            <th scope="col">Standard</th>
            <th scope="col">Language</th>
            <th scope="col">Subjects</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td data-label="Student ID">
                <span className="student-id">{student.studentId}</span>
              </td>
              <td data-label="Student Name">
                <div className="student-cell">
                  <span className="avatar">{student.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)}</span>
                  <strong>{student.name}</strong>
                </div>
              </td>
              <td data-label="Email Address">{student.email}</td>
              <td data-label="Standard"><span className="standard-badge">{student.standard}</span></td>
              <td data-label="Language">{student.language}</td>
              <td data-label="Subjects">
                <div className="subject-chip-list">
                  {student.subjects.map((subject) => <span className="subject-chip" key={subject}>{subject}</span>)}
                </div>
              </td>
              <td data-label="Actions">
                <button className="details-button" type="button" onClick={() => onSelect(student)}>
                  <Eye size={15} aria-hidden="true" />
                  Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
