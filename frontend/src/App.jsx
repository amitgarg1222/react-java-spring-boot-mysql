import { useCallback, useEffect, useMemo, useState } from 'react';
import { taskApi } from './services/taskApi';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [banner, setBanner] = useState(null);
  const load = useCallback(async () => {
    setLoading(true);
    try { setTasks(await taskApi.getTasks(statusFilter)); }
    catch (e) { setBanner({ type: 'error', text: e.message }); }
    finally { setLoading(false); }
  }, [statusFilter]);
  useEffect(() => { load(); }, [load]);
  async function handleSave(data, id) {
    setSubmitting(true);
    try {
      if (id) { await taskApi.updateTask(id, data); setEditing(null); setBanner({ type: 'success', text: `Updated #${id}` }); }
      else { const c = await taskApi.createTask(data); setBanner({ type: 'success', text: `Created #${c.id}` }); }
      await load();
    } catch (e) { setBanner({ type: 'error', text: e.message }); }
    finally { setSubmitting(false); }
  }
  async function handleQuickStatus(t, status) {
    setBusyId(t.id);
    try { await taskApi.updateTask(t.id, { title: t.title, description: t.description || '', status, priority: t.priority }); await load(); }
    catch (e) { setBanner({ type: 'error', text: e.message }); }
    finally { setBusyId(null); }
  }
  async function handleDelete(id) {
    setBusyId(id);
    try { await taskApi.deleteTask(id); if (editing?.id === id) setEditing(null); await load(); }
    catch (e) { setBanner({ type: 'error', text: e.message }); }
    finally { setBusyId(null); }
  }
  const filtered = useMemo(() => tasks.filter((t) => !search.trim() || t.title.toLowerCase().includes(search.toLowerCase()) || (t.description || '').toLowerCase().includes(search.toLowerCase())), [tasks, search]);
  return (
    <div className="app-shell">
      <header className="hero"><h1>TaskHub (React 19.3.1 · Gradle Kotlin DSL · Spring Boot 4.2.0 · MySQL)</h1></header>
      {banner && <div className={`banner banner-${banner.type}`}><span>{banner.text}</span><button onClick={() => setBanner(null)}>×</button></div>}
      <div className="workspace-grid">
        <aside><TaskForm editingTask={editing} onSubmit={handleSave} onCancel={() => setEditing(null)} isSubmitting={submitting} /></aside>
        <section>
          <div className="toolbar card">
            <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="search-input" />
            {['', 'TODO', 'IN_PROGRESS', 'COMPLETED'].map((s) => (
              <button key={s || 'ALL'} className={`chip ${statusFilter === s ? 'active' : ''}`} onClick={() => setStatusFilter(s)}>{s || 'All'}</button>
            ))}
          </div>
          <TaskList tasks={filtered} loading={loading} onEdit={setEditing} onDelete={handleDelete} onQuickStatusChange={handleQuickStatus} busyId={busyId} />
        </section>
      </div>
    </div>
  );
}
