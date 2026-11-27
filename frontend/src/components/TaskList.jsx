export default function TaskList({ tasks, loading, onEdit, onDelete, onQuickStatusChange, busyId }) {
  if (loading) return <div className="card empty-state"><p>Loading...</p></div>;
  if (!tasks.length) return <div className="card empty-state"><p>No tasks found.</p></div>;
  return (
    <div className="task-grid">
      {tasks.map((t) => (
        <article key={t.id} className={`card task-card status-${t.status.toLowerCase()}`}>
          <div className="task-top"><span className="badge">{t.priority}</span><span className="badge">{t.status}</span></div>
          <h3>{t.title}</h3>
          {t.description && <p className="task-desc">{t.description}</p>}
          <div className="task-actions">
            <select value={t.status} disabled={busyId === t.id} onChange={(e) => onQuickStatusChange(t, e.target.value)} className="status-select">
              <option value="TODO">To Do</option><option value="IN_PROGRESS">In Progress</option><option value="COMPLETED">Completed</option>
            </select>
            <button type="button" className="btn btn-secondary" disabled={busyId === t.id} onClick={() => onEdit(t)}>Edit</button>
            <button type="button" className="btn btn-danger" disabled={busyId === t.id} onClick={() => onDelete(t.id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}
