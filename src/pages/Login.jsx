import { useState } from 'react'
import { Eye, EyeOff, GraduationCap, Loader2, LockKeyhole, Mail } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import { validateLogin } from '../utils/validation'

const REMEMBERED_EMAIL_KEY = 'sunrise-academy-remembered-email'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState(() => (
    window.localStorage.getItem(REMEMBERED_EMAIL_KEY)?.trim() ?? ''
  ))
  const [rememberEmail, setRememberEmail] = useState(() => (
    Boolean(window.localStorage.getItem(REMEMBERED_EMAIL_KEY))
  ))
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateEmail(value) {
    setEmail(value)
    if (rememberEmail) {
      if (value.trim()) {
        window.localStorage.setItem(REMEMBERED_EMAIL_KEY, value.trim())
      } else {
        window.localStorage.removeItem(REMEMBERED_EMAIL_KEY)
      }
    }
  }

  function updateRememberEmail(checked) {
    setRememberEmail(checked)
    if (checked && email.trim()) {
      window.localStorage.setItem(REMEMBERED_EMAIL_KEY, email.trim())
    } else {
      window.localStorage.removeItem(REMEMBERED_EMAIL_KEY)
    }
  }

  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateLogin(email, password)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)
    try {
      const authenticatedUser = await login(email, password)
      navigate(authenticatedUser.role === 'admin' ? '/admin' : '/student', { replace: true })
    } catch (error) {
      if (error.code === 'INVALID_CREDENTIALS') {
        setErrors({ form: error.message })
      } else {
        console.error('Unable to complete sign-in.', error)
        setErrors({ form: 'Sign-in could not be completed. Please try again.' })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-logo"><GraduationCap size={30} aria-hidden="true" /></div>
        <p className="login-eyebrow">SUNRISE ACADEMY</p>
        <h1 id="login-title">Sunrise Academy</h1>
        <p className="login-subtitle">Sign in to access the School User Data Portal</p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email address</label>
          <div className={`login-input-wrap ${errors.email ? 'has-error' : ''}`}>
            <Mail size={18} aria-hidden="true" />
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => updateEmail(event.target.value)}
              placeholder="name@school.edu"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
          </div>
          {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}

          <label htmlFor="password">Password</label>
          <div className={`login-input-wrap ${errors.password ? 'has-error' : ''}`}>
            <LockKeyhole size={18} aria-hidden="true" />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'password-error' : undefined}
            />
            <button
              className="password-toggle"
              type="button"
              onClick={() => setShowPassword((isVisible) => !isVisible)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
            >
              {showPassword
                ? <EyeOff size={18} aria-hidden="true" />
                : <Eye size={18} aria-hidden="true" />}
            </button>
          </div>
          {errors.password && <span className="field-error" id="password-error">{errors.password}</span>}

          <div className="remember-email">
            <input
              id="remember-email"
              type="checkbox"
              checked={rememberEmail}
              onChange={(event) => updateRememberEmail(event.target.checked)}
            />
            <label htmlFor="remember-email">Remember email</label>
          </div>

          {errors.form && <p className="login-alert" role="alert">{errors.form}</p>}

          <button className="button button--primary login-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="spin" size={18} aria-hidden="true" />
                Signing in...
              </>
            ) : 'Sign In'}
          </button>
        </form>

        <p className="login-footer">Sunrise Academy · Academic Year 2026 – 2027</p>
      </section>
    </main>
  )
}
