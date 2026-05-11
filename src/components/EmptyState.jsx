function EmptyState() {
  return (
    <div className="empty-state text-center">
      <div className="empty-icon mx-auto">
        <i className="bi bi-clipboard-check" aria-hidden="true"></i>
      </div>
      <h2>No tasks found</h2>
      <p>Add a new todo or adjust your filters to bring tasks back into view.</p>
    </div>
  )
}

export default EmptyState
