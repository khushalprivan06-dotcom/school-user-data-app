import { SearchX } from 'lucide-react'

export default function EmptyState({ title, message, onClear, clearLabel = 'Clear Search' }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon"><SearchX size={24} aria-hidden="true" /></span>
      <h2>{title}</h2>
      <p>{message}</p>
      {onClear && (
        <button className="button button--outline" type="button" onClick={onClear}>
          {clearLabel}
        </button>
      )}
    </div>
  )
}
