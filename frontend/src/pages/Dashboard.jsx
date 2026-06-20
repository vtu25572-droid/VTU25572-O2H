import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import TaskCard from '../components/TaskCard';
import { getTasks, updateTaskStatus, deleteTask } from '../services/api';

const FILTERS = ['All', 'Pending', 'In Progress', 'Completed'];

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks. Is the backend running?');
      addToast('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleComplete = async (id) => {
    try {
      await updateTaskStatus(id, 'Completed');
      setTasks(prev =>
        prev.map(t => t.id === id ? { ...t, status: 'Completed' } : t)
      );
      addToast('Task marked as completed! ✓', 'success');
    } catch {
      addToast('Failed to update task', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      addToast('Task deleted', 'info');
    } catch {
      addToast('Failed to delete task', 'error');
    }
  };

  const filtered = filter === 'All'
    ? tasks
    : tasks.filter(t => t.status === filter);

  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    inprogress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
  };

  return (
    <main className="page-container" id="dashboard-page">
      {/* Toast Notifications */}
      <div className="toast-container" role="alert" aria-live="polite">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type}`}>
            <span>{t.type === 'success' ? '✅' : t.type === 'error' ? '❌' : 'ℹ️'}</span>
            {t.message}
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="page-header">
        <h1>Task Dashboard</h1>
        <p>Manage and track all your project tasks in one place.</p>
      </header>

      {/* Stats */}
      <div className="stats-bar" aria-label="Task statistics">
        <div className="stat-card">
          <div className="stat-icon total">📋</div>
          <div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon pending">⏳</div>
          <div>
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon inprogress">🔄</div>
          <div>
            <div className="stat-value">{stats.inprogress}</div>
            <div className="stat-label">In Progress</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon completed">✅</div>
          <div>
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="dashboard-topbar">
        <nav className="filter-bar" aria-label="Filter tasks by status">
          {FILTERS.map(f => (
            <button
              key={f}
              id={`filter-${f.toLowerCase().replace(' ', '-')}`}
              className={`filter-btn${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f}
              {f !== 'All' && (
                <span style={{ marginLeft: 4, opacity: 0.7 }}>
                  ({f === 'Pending' ? stats.pending : f === 'In Progress' ? stats.inprogress : stats.completed})
                </span>
              )}
            </button>
          ))}
        </nav>

        <Link to="/add" id="add-task-btn" className="btn btn-primary">
          ➕ New Task
        </Link>
      </div>

      {/* Content */}
      {loading ? (
        <div className="loading-container" aria-busy="true" aria-label="Loading tasks">
          <div className="spinner" />
          <span>Loading tasks…</span>
        </div>
      ) : error ? (
        <div className="empty-state">
          <div className="empty-state-icon">⚠️</div>
          <h3>Connection Error</h3>
          <p>{error}</p>
          <button id="retry-btn" className="btn btn-primary" onClick={fetchTasks}>
            🔄 Retry
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="task-grid">
          <div className="empty-state">
            <div className="empty-state-icon">🗂️</div>
            <h3>No tasks found</h3>
            <p>
              {filter === 'All'
                ? 'You have no tasks yet. Create your first task!'
                : `No tasks with status "${filter}".`}
            </p>
            {filter === 'All' && (
              <Link to="/add" id="empty-add-btn" className="btn btn-primary">
                ➕ Create Task
              </Link>
            )}
          </div>
        </div>
      ) : (
        <div className="task-grid" role="list" aria-label="Task list">
          {filtered.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </main>
  );
}
