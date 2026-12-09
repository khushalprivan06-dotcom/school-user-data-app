import { useCallback, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import users from '../data/users.json'
import EmptyState from '../components/EmptyState'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import Sidebar from '../components/Sidebar'
import StudentDetailsModal from '../components/StudentDetailsModal'
import StudentTable from '../components/StudentTable'

const students = users.filter((user) => user.role === 'student')
const standardOptions = ['6th', '7th', '8th', '9th', '10th']
const requestedLanguages = ['English', 'German', 'Hindi']
const languageOptions = [
  ...requestedLanguages,
  ...new Set(students.map((student) => student.language)
    .filter((language) => !requestedLanguages.includes(language))),
]

function escapeCsvField(value) {
  const field = String(value ?? '')
  const safeField = /^[\t\r ]*[=+\-@]/.test(field) ? `'${field}` : field
  return `"${safeField.replace(/"/g, '""')}"`
}

function exportStudentsCsv(filteredStudents) {
  const headers = ['Student ID', 'Student Name', 'Email Address', 'Standard', 'Language', 'Subjects']
  const rows = filteredStudents.map((student) => [
    student.studentId,
    student.name,
    student.email,
    student.standard,
    student.language,
    student.subjects.join('; '),
  ])
  const csv = `\uFEFF${[headers, ...rows]
    .map((row) => row.map(escapeCsvField).join(','))
    .join('\r\n')}`
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `sunrise-academy-students-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function AdminStudentDirectory() {
  const [query, setQuery] = useState('')
  const [standard, setStandard] = useState('')
  const [language, setLanguage] = useState('')
  const [pageSize, setPageSize] = useState(5)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return students.filter((student) => {
      const matchesQuery = !normalizedQuery || [
        student.studentId,
        student.name,
        student.email,
        student.standard,
        student.language,
        ...student.subjects,
      ].some((value) => value.toLowerCase().includes(normalizedQuery))
      const matchesStandard = !standard || student.standard === standard
      const matchesLanguage = !language || student.language === language

      return matchesQuery && matchesStandard && matchesLanguage
    })
  }, [query, standard, language])
  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / pageSize))
  const pageOffset = (currentPage - 1) * pageSize
  const visibleStudents = filteredStudents.slice(pageOffset, pageOffset + pageSize)
  const firstVisibleStudent = filteredStudents.length === 0 ? 0 : pageOffset + 1
  const lastVisibleStudent = Math.min(pageOffset + pageSize, filteredStudents.length)
  const closeModal = useCallback(() => setSelectedStudent(null), [])

  const updateQuery = (value) => {
    setQuery(value)
    setCurrentPage(1)
  }
  const updateStandard = (value) => {
    setStandard(value)
    setCurrentPage(1)
  }
  const updateLanguage = (value) => {
    setLanguage(value)
    setCurrentPage(1)
  }
  const clearFilters = () => {
    setQuery('')
    setStandard('')
    setLanguage('')
    setCurrentPage(1)
  }

  return (
    <div className="portal-shell">
      <Navbar menuOpen={sidebarOpen} onMenuToggle={() => setSidebarOpen((open) => !open)} />
      <div className="portal-body">
        <Sidebar role="admin" open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="dashboard-content">
          <section className="panel directory-panel" id="student-directory" aria-labelledby="directory-title">
            <header className="panel-heading">
              <div>
                <p className="eyebrow">SCHOOL RECORDS</p>
                <h1 id="directory-title">Student Directory</h1>
                <p>View and manage student information across all standards.</p>
              </div>
              <div className="panel-heading__actions">
                <button
                  className="button button--outline export-csv-button"
                  type="button"
                  onClick={() => exportStudentsCsv(filteredStudents)}
                  disabled={filteredStudents.length === 0}
                >
                  <Download size={16} aria-hidden="true" />
                  Export CSV
                </button>
                <span className="directory-total">{students.length} students</span>
              </div>
            </header>
            <SearchBar
              value={query}
              onChange={updateQuery}
              resultCount={filteredStudents.length}
              totalCount={students.length}
              standard={standard}
              onStandardChange={updateStandard}
              standards={standardOptions}
              language={language}
              onLanguageChange={updateLanguage}
              languages={languageOptions}
            />
            {filteredStudents.length > 0 ? (
              <>
                <StudentTable students={visibleStudents} onSelect={setSelectedStudent} />
                <nav className="pagination-controls" aria-label="Student directory pagination">
                  <label className="pagination-page-size">
                    Rows per page
                    <select
                      value={pageSize}
                      onChange={(event) => {
                        setPageSize(Number(event.target.value))
                        setCurrentPage(1)
                      }}
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                    </select>
                  </label>
                  <span className="pagination-range">
                    Showing {firstVisibleStudent}-{lastVisibleStudent} of {filteredStudents.length}
                  </span>
                  <div className="pagination-navigation">
                    <span>Page {currentPage} of {totalPages}</span>
                    <button
                      className="button button--outline pagination-button"
                      type="button"
                      aria-label="Previous page"
                      onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft size={17} aria-hidden="true" />
                    </button>
                    <button
                      className="button button--outline pagination-button"
                      type="button"
                      aria-label="Next page"
                      onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </nav>
              </>
            ) : (
              <EmptyState
                title="No students found"
                message="Try changing your search or filters to see matching students."
                onClear={clearFilters}
                clearLabel="Clear Filters"
              />
            )}
          </section>
          <footer className="dashboard-footer">Sunrise Academy · Student information is for authorized school use.</footer>
        </main>
      </div>
      <StudentDetailsModal student={selectedStudent} onClose={closeModal} />
    </div>
  )
}
