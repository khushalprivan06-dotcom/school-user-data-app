import { useEffect } from 'react'
import { BookOpen, X } from 'lucide-react'

export default function StudentDetailsModal({ student, onClose }) {
  useEffect(() => {
    if (!student) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [student, onClose])

  if (!student) return null

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="details-modal__header">
          <div className="avatar avatar--large">
            {student.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)}
          </div>
          <div className="details-modal__title">
            <h2 id="student-modal-title">{student.name}</h2>
            <span className="student-id">{student.studentId}</span>
          </div>
          <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close student details">
            <X size={20} />
          </button>
        </header>

        <div className="modal-detail-grid">
          <div className="modal-detail-card"><span>User Type</span><strong>{student.userType}</strong></div>
          <div className="modal-detail-card"><span>Email Address</span><strong>{student.email}</strong></div>
          <div className="modal-detail-card"><span>Standard</span><strong>{student.standard}</strong></div>
          <div className="modal-detail-card"><span>Language</span><strong>{student.language}</strong></div>
          <div className="modal-detail-card modal-detail-card--wide">
            <span>Address</span><strong>{student.address}</strong>
          </div>
        </div>

        <section className="modal-subjects" aria-labelledby="modal-subjects-title">
          <h3 id="modal-subjects-title">Enrolled Subjects</h3>
          <div className="subject-chip-list">
            {student.subjects.map((subject) => (
              <span className="subject-chip" key={subject}><BookOpen size={14} />{subject}</span>
            ))}
          </div>
        </section>

        <p className="security-note">Sensitive credential hashes are excluded from view.</p>
        <footer className="details-modal__footer">
          <button className="button button--outline" type="button" onClick={onClose}>Close</button>
        </footer>
      </section>
    </div>
  )
}
