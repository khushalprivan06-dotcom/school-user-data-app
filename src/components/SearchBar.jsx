import { Search, X } from 'lucide-react'

export default function SearchBar({
  value,
  onChange,
  resultCount,
  totalCount,
  standard,
  onStandardChange,
  standards,
  language,
  onLanguageChange,
  languages,
}) {
  return (
    <div className="search-toolbar">
      <div className="search-toolbar__controls">
        <label className="search-field">
          <Search size={18} aria-hidden="true" />
          <span className="visually-hidden">Search students</span>
          <input
            type="search"
            aria-label="Search students"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Search by name, email, standard or subject"
          />
          {value && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onChange('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </label>
        <label className="filter-field">
          <span>Standard</span>
          <select
            aria-label="Filter by standard"
            value={standard}
            onChange={(event) => onStandardChange(event.target.value)}
          >
            <option value="">All standards</option>
            {standards.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <label className="filter-field">
          <span>Language</span>
          <select
            aria-label="Filter by language"
            value={language}
            onChange={(event) => onLanguageChange(event.target.value)}
          >
            <option value="">All languages</option>
            {languages.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <p className="search-count">
        Showing <strong>{resultCount}</strong> of <strong>{totalCount}</strong> students
      </p>
    </div>
  )
}
