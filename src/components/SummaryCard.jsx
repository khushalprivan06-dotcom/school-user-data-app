export default function SummaryCard({ label, value, icon: Icon, tone }) {
  return (
    <article className="summary-card">
      <span className={`summary-card__icon summary-card__icon--${tone}`}>
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <p className="summary-card__label">{label}</p>
        <p className="summary-card__value">{value}</p>
      </div>
    </article>
  )
}
