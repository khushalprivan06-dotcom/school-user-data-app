import { Link } from 'react-router-dom'
import { ArrowLeft, GraduationCap } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="not-found__logo"><GraduationCap size={27} aria-hidden="true" /></span>
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>This page isn’t in the directory.</h1>
      <p>The address may be incorrect, or the page may have moved.</p>
      <Link className="button button--primary" to="/"><ArrowLeft size={16} />Return to sign in</Link>
    </main>
  )
}
