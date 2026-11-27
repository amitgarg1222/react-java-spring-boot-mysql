import { useEffect, useState } from 'react';
const INIT = { title: '', description: '', status: 'TODO', priority: 'MEDIUM' };
export default function TaskForm({ editingTask, onSubmit, onCancel, isSubmitting }) {
  const [form, setForm] = useState(INIT);
  useEffect(() => { setForm(editingTask ? { title: editingTask.title || '', description: editingTask.description || '', status: editingTask.status || 'TODO', priority: editingTask.priority || 'MEDIUM' } : INIT); }, [editingTask]);
  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  async function handleSubmit(e) { e.preventDefault(); if (!form.title.trim()) return; await onSubmit(form, editingTask?.id); if (!editingTask) setForm(INIT); }
  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="card-header"><h2>{editingTask ? `Edit Task #${editingTask.id}` : 'New Task'}</h2>{editingTask && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}</div>
      <div className="form-group"><label>Title *</label><input name="title" required maxLength={140} value={form.title} onChange={onChange} /></div>
      <div className="form-group"><label>Description</label><textarea name="description" rows={3} maxLength={1000} value={form.description} onChange={onChange} /></div>
      <div className="form-row">
        <div className="form-group"><label>Status</label><select name="status" value={form.status} onChange={onChange}><option value="TODO">To Do</option><option value="IN_PROGRESS">In Progress</option><option value="COMPLETED">Completed</option></select></div>
        <div className="form-group"><label>Priority</label><select name="priority" value={form.priority} onChange={onChange}><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option></select></div>
      </div>
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : editingTask ? 'Update Task' : 'Create Task'}</button>
    </form>
  );
}
