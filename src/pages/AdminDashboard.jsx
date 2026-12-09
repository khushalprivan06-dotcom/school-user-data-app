import { useState } from 'react'
import { BookOpen, Globe, GraduationCap, Users } from 'lucide-react'
import users from '../data/users.json'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import SummaryCard from '../components/SummaryCard'
import useAuth from '../hooks/useAuth'
import { getEnrollmentBreakdown } from '../services/authService'

const students = users.filter((user) => user.role === 'student')
const uniqueSubjects = new Set(students.flatMap((student) => student.subjects))
const uniqueStandards = new Set(students.map((student) => student.standard))
const uniqueLanguages = new Set(students.map((student) => student.language))
const enrollmentBreakdown = getEnrollmentBreakdown()

function EnrollmentGroup({ title, entries, type }) {
  return (
    <section className="enrollment-group" aria-label={title}>
      <h3>{title}</h3>
      {entries.length ? entries.map((entry) => (
        <div className="enrollment-item" key={entry.label}>
          <div className="enrollment-item__details">
            <strong>{entry.label}</strong>
            <span>{entry.count} {entry.count === 1 ? 'student' : 'students'} · {entry.percentage}%</span>
          </div>
          <div
            className={`enrollment-progress enrollment-progress--${type}`}
            role="progressbar"
            aria-label={`${entry.label} enrollment`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={entry.percentage}
          >
            <span style={{ width: `${entry.percentage}%` }} />
          </div>
        </div>
      )) : (
        <p className="enrollment-empty">No enrollment data to display.</p>
      )}
    </section>
  )
}

export default function AdminDashboard() {
  const { user } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="portal-shell">
      <Navbar menuOpen={sidebarOpen} onMenuToggle={() => setSidebarOpen((open) => !open)} />
      <div className="portal-body">
        <Sidebar role="admin" open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="dashboard-content">
          <section className="dashboard-intro welcome-banner" id="overview">
            <div>
              <p className="welcome-banner__eyebrow">ADMINISTRATION</p>
              <h1>Welcome back, {user.name}</h1>
              <p>Here’s an overview of your school community.</p>
            </div>
            <span className="welcome-standard">Academic Year 2026 – 2027</span>
          </section>

          <section className="summary-grid" aria-label="School statistics">
            <SummaryCard label="Total Students" value={students.length} icon={Users} tone="indigo" />
            <SummaryCard label="Unique Subjects" value={uniqueSubjects.size} icon={BookOpen} tone="emerald" />
            <SummaryCard label="Total Standards" value={uniqueStandards.size} icon={GraduationCap} tone="amber" />
            <SummaryCard label="Total Languages" value={uniqueLanguages.size} icon={Globe} tone="sky" />
          </section>

          <section className="panel enrollment-panel" aria-labelledby="enrollment-title">
            <header className="enrollment-panel__header">
              <div>
                <p className="eyebrow">ACADEMIC OVERVIEW</p>
                <h2 id="enrollment-title">Enrollment Breakdown</h2>
                <p>Percentages show each category as a share of all students.</p>
              </div>
              <span className="enrollment-total">{enrollmentBreakdown.totalStudents} students</span>
            </header>
            <div className="enrollment-breakdown-grid">
              <EnrollmentGroup
                title="By Standard"
                entries={enrollmentBreakdown.byStandard}
                type="standard"
              />
              <EnrollmentGroup
                title="By Subject"
                entries={enrollmentBreakdown.bySubject}
                type="subject"
              />
            </div>
          </section>

          <footer className="dashboard-footer">Sunrise Academy · Student information is for authorized school use.</footer>
        </main>
      </div>
    </div>
  )
}
