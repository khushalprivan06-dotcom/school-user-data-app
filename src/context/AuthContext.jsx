import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from '../hooks/useAuth'
import { authenticate } from '../services/authService'
import users from '../data/users.json'

const SESSION_KEY = 'oakridge-school-user-v1'

function readStoredUser() {
  const storedValue = sessionStorage.getItem(SESSION_KEY)
  if (!storedValue) return null

  let storedSession
  try {
    storedSession = JSON.parse(storedValue)
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    console.error('Unable to restore the saved school account session.', error)
    sessionStorage.removeItem(SESSION_KEY)
    return null
  }

  const userId = typeof storedSession === 'string' ? storedSession : storedSession?.id
  if (typeof userId !== 'string') {
    console.error('The saved school account session is invalid.')
    sessionStorage.removeItem(SESSION_KEY)
    return null
  }

  const account = users.find((entry) => entry.id === userId)
  if (!account) {
    console.error('The saved school account no longer exists.')
    sessionStorage.removeItem(SESSION_KEY)
    return null
  }

  sessionStorage.setItem(SESSION_KEY, JSON.stringify(userId))
  return userId
}

export function AuthProvider({ children }) {
  const [userId, setUserId] = useState(readStoredUser)
  const account = users.find((entry) => entry.id === userId)
  let user = null
  if (account) {
    user = { ...account }
    delete user.passwordHash
  }

  const login = useCallback(async (email, password) => {
    const authenticatedUser = await authenticate(email, password)
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(authenticatedUser.id))
    setUserId(authenticatedUser.id)
    return authenticatedUser
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY)
    setUserId(null)
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
