import bcrypt from 'bcryptjs'
import users from '../data/users.json'

export function getEnrollmentBreakdown() {
  const students = users.filter((user) => user.role === 'student')
  const standardCounts = new Map()
  const subjectCounts = new Map()

  students.forEach((student) => {
    if (student.standard) {
      standardCounts.set(student.standard, (standardCounts.get(student.standard) ?? 0) + 1)
    }

    new Set(student.subjects).forEach((subject) => {
      subjectCounts.set(subject, (subjectCounts.get(subject) ?? 0) + 1)
    })
  })

  const toBreakdown = (counts) => Array.from(counts, ([label, count]) => ({
    label,
    count,
    percentage: students.length ? Number(((count / students.length) * 100).toFixed(1)) : 0,
  })).sort((left, right) => left.label.localeCompare(right.label, undefined, { numeric: true }))

  return {
    totalStudents: students.length,
    byStandard: toBreakdown(standardCounts),
    bySubject: toBreakdown(subjectCounts),
  }
}

export async function authenticate(email, password) {
  const normalizedEmail = email.trim().toLowerCase()
  const normalizedPassword = password.trim()
  const user = users.find((entry) => entry.email.trim().toLowerCase() === normalizedEmail)

  if (!user || !await bcrypt.compare(normalizedPassword, user.passwordHash)) {
    const error = new Error('Invalid email or password.')
    error.code = 'INVALID_CREDENTIALS'
    throw error
  }

  const safeUser = { ...user }
  delete safeUser.passwordHash
  return safeUser
}
