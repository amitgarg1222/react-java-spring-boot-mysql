const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
async function handle(res) {
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.errors ? Object.values(data.errors).join(', ') : (data.message || `Error ${res.status}`));
  return data;
}
export const taskApi = {
  getHealth: () => fetch(`${API_BASE_URL}/tasks/health`).then(handle),
  getTasks: (status = '') => fetch(`${API_BASE_URL}/tasks${status ? `?status=${encodeURIComponent(status)}` : ''}`).then(handle),
  createTask: (p) => fetch(`${API_BASE_URL}/tasks`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) }).then(handle),
  updateTask: (id, p) => fetch(`${API_BASE_URL}/tasks/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) }).then(handle),
  deleteTask: (id) => fetch(`${API_BASE_URL}/tasks/${id}`, { method: 'DELETE' }).then(handle),
};
