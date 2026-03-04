// ============================================================
// StatusFilter Component (ALREADY COMPLETE)
// ============================================================

const statuses = [
  { value: null, label: 'All Launches', color: '#64748b' },
  { value: 'SUCCESS', label: 'Successful', color: '#10b981' },
  { value: 'UPCOMING', label: 'Upcoming', color: '#3b82f6' },
  { value: 'FAILED', label: 'Failed', color: '#ef4444' },
]

function StatusFilter({ currentStatus, onStatusChange }) {
  return (
    <div className="status-filter">
      {statuses.map(({ value, label, color }) => (
        <button
          key={label}
          className={`filter-btn ${currentStatus === value ? 'active' : ''}`}
          style={{ '--accent-color': color }}
          onClick={() => onStatusChange(value)}
        >
          <span className="filter-dot" />
          {label}
        </button>
      ))}
    </div>
  )
}

export default StatusFilter
