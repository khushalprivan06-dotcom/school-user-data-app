import { BookOpen, LayoutDashboard, LogOut, Moon, ShieldCheck, Sun, User, UserRound, Users, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import useLogout from '../hooks/useLogout'
import useTheme from '../hooks/useTheme'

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
  const { user } = useAuth()
  const handleLogout = useLogout()
  const { theme, toggleTheme } = useTheme()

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
        <section className="sidebar__account" aria-label="Account">
          <div className="sidebar__account-profile">
            <span className="user-avatar sidebar__account-avatar" aria-hidden="true">
              {role === 'admin' ? <ShieldCheck size={19} /> : <User size={19} />}
            </span>
            <span className="sidebar__account-identity">
              <strong>{user?.name}</strong>
              <small>{role === 'admin' ? 'Administrator' : 'Student'}</small>
            </span>
          </div>
          <div className="sidebar__account-actions">
            <button
              className="button button--outline sidebar__control-button"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-pressed={theme === 'dark'}
            >
              {theme === 'dark'
                ? <Sun size={16} aria-hidden="true" />
                : <Moon size={16} aria-hidden="true" />}
              <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
            </button>
            <button
              className="button button--quiet sidebar__logout-button"
              type="button"
              onClick={handleLogout}
              aria-label="Logout"
            >
              <LogOut size={16} aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </section>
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
