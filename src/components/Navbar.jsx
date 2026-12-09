import { GraduationCap, LogOut, Menu, Moon, ShieldCheck, Sun, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function Navbar({ menuOpen, onMenuToggle }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [theme, setTheme] = useState(() => (
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  ))

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem('sunrise-academy-theme', nextTheme)
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
  }

  return (
    <header className="topbar">
      <button
        className="menu-toggle"
        type="button"
        onClick={onMenuToggle}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <Link className="brand" to={user?.role === 'admin' ? '/admin' : '/student'}>
        <span className="brand__mark"><GraduationCap size={24} aria-hidden="true" /></span>
        <span className="brand__text">
          <strong>Sunrise Academy</strong>
          <small>School User Data Portal</small>
        </span>
      </Link>
      <div className="topbar__actions">
        <button
          className="icon-button theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          aria-pressed={theme === 'dark'}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark'
            ? <Sun size={18} aria-hidden="true" />
            : <Moon size={18} aria-hidden="true" />}
        </button>
        <span className="user-avatar" aria-hidden="true">
          {user?.role === 'admin' ? <ShieldCheck size={19} /> : <User size={19} />}
        </span>
        <span className="topbar__identity">
          <strong>{user?.name}</strong>
          <small>{user?.role === 'admin' ? 'Administrator' : 'Student'}</small>
        </span>
        <button
          className="button button--quiet logout-button"
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
        >
          <LogOut size={16} aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  )
}
