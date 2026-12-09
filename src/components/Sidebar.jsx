import { BookOpen, LayoutDashboard, UserRound, Users, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigationByRole = {
  admin: [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, to: '/admin', end: true },
    { id: 'student-directory', label: 'Student Directory', icon: Users, to: '/admin/students' },
  ],
  student: [
    { id: 'my-profile', label: 'My Profile', icon: UserRound, to: '/student#my-profile' },
  ],
}

export default function Sidebar({ role, open, onClose }) {
  const items = navigationByRole[role]

  return (
    <>
      <aside className={`sidebar ${open ? 'sidebar--open' : ''}`} aria-label="Dashboard navigation">
        <div className="sidebar__mobile-heading">
          <span>Navigation</span>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close navigation">
            <X size={19} />
          </button>
        </div>
        <p className="sidebar__label">{role === 'admin' ? 'ADMINISTRATION' : 'STUDENT PORTAL'}</p>
        <nav className="sidebar__nav">
          {items.map(({ id, label, icon: Icon, to, end }) => (
            <NavLink
              key={id}
              className={({ isActive }) => `sidebar__link ${isActive ? 'is-active' : ''}`}
              to={to}
              end={end}
              onClick={onClose}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="academic-year-card">
          <span className="academic-year-card__icon"><BookOpen size={17} aria-hidden="true" /></span>
          <span>
            <strong>Academic Year</strong>
            <small>2026 – 2027</small>
          </span>
        </div>
      </aside>
      {open && (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={onClose}
          aria-label="Close navigation menu"
        />
      )}
    </>
  )
}
