import { useState } from 'react'
import {
  BookOpen,
  GraduationCap,
  Mail,
  MapPin,
  Languages,
  Printer,
  UserRound,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import useAuth from '../hooks/useAuth'

function initials(name) {
  return name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)
}

function InformationRow({ icon: Icon, label, children }) {
  return (
    <div className="information-row">
      <span className="information-row__icon"><Icon size={17} aria-hidden="true" /></span>
      <div>
        <span className="information-row__label">{label}</span>
        <strong>{children}</strong>
      </div>
    </div>
  )
}

export default function StudentDashboard() {
  const { user } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="portal-shell">
      <Navbar menuOpen={sidebarOpen} onMenuToggle={() => setSidebarOpen((open) => !open)} />
      <div className="portal-body">
        <Sidebar role="student" open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="dashboard-content student-content">
          <section className="welcome-banner" id="my-profile">
            <div>
              <p className="welcome-banner__eyebrow">STUDENT PORTAL</p>
              <h1>Welcome back, {user.name}!</h1>
              <p>Your personal school profile and academic information.</p>
            </div>
            <div className="welcome-banner__actions">
              <span className="welcome-standard">
                <GraduationCap size={17} aria-hidden="true" />
                Standard: {user.standard}
              </span>
              <button
                className="button button--outline print-profile-button"
                type="button"
                onClick={() => window.print()}
              >
                <Printer size={16} aria-hidden="true" />
                Print Profile
              </button>
            </div>
          </section>

          <div className="student-card-grid">
            <section className="panel profile-panel" aria-labelledby="profile-title">
              <header className="section-title">
                <span className="section-title__icon section-title__icon--indigo"><UserRound size={18} /></span>
                <div>
                  <h2 id="profile-title">Student Profile</h2>
                  <p>Your account information</p>
                </div>
              </header>
              <div className="profile-identity">
                <span className="avatar avatar--profile">{initials(user.name)}</span>
                <div>
                  <h3>{user.name}</h3>
                  <p>{user.email}</p>
                  <span className="role-pill"><span />{user.userType}</span>
                </div>
              </div>
              <div className="information-list">
                <InformationRow icon={GraduationCap} label="Student ID">{user.studentId}</InformationRow>
                <InformationRow icon={UserRound} label="Account Type">{user.userType}</InformationRow>
              </div>
            </section>

            <section className="panel personal-panel" aria-labelledby="personal-title">
              <header className="section-title">
                <span className="section-title__icon section-title__icon--sky"><UserRound size={18} /></span>
                <div>
                  <h2 id="personal-title">Personal Information</h2>
                  <p>Your contact details</p>
                </div>
              </header>
              <div className="information-list">
                <InformationRow icon={Mail} label="Email Address">{user.email}</InformationRow>
                <InformationRow icon={Languages} label="Preferred Language">{user.language}</InformationRow>
                <InformationRow icon={MapPin} label="Residential Address">{user.address}</InformationRow>
              </div>
            </section>
          </div>

          <div className="student-card-grid student-card-grid--bottom">
            <section className="panel academic-panel" id="academic-details" aria-labelledby="academic-title">
              <header className="section-title">
                <span className="section-title__icon section-title__icon--amber"><GraduationCap size={18} /></span>
                <div>
                  <h2 id="academic-title">Academic Information</h2>
                  <p>Your current academic summary</p>
                </div>
              </header>
              <div className="academic-metrics">
                <div className="academic-metric">
                  <span>Current Standard</span>
                  <strong>{user.standard}</strong>
                  <GraduationCap size={18} aria-hidden="true" />
                </div>
                <div className="academic-metric">
                  <span>Enrolled Subjects</span>
                  <strong>{user.subjects.length}</strong>
                  <BookOpen size={18} aria-hidden="true" />
                </div>
              </div>
            </section>

            <section className="panel subjects-panel" id="enrolled-subjects" aria-labelledby="subjects-title">
              <header className="section-title">
                <span className="section-title__icon section-title__icon--emerald"><BookOpen size={18} /></span>
                <div>
                  <h2 id="subjects-title">Enrolled Subjects</h2>
                  <p>Your subjects this academic year</p>
                </div>
              </header>
              <div className="enrolled-subject-list">
                {user.subjects.map((subject) => (
                  <div className="enrolled-subject" key={subject}>
                    <span><BookOpen size={17} aria-hidden="true" /></span>
                    <strong>{subject}</strong>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <footer className="dashboard-footer">Sunrise Academy · Academic Year 2026 – 2027</footer>
        </main>
      </div>
    </div>
  )
}
