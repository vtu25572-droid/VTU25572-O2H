import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createTask } from '../services/api';

const MIN_DESC_LENGTH = 20;

export default function AddTask() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', status: 'Pending' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Task title is required.';
    if (form.description.trim().length < MIN_DESC_LENGTH)
      errs.description = `Description must be at least ${MIN_DESC_LENGTH} characters.`;
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    try {
      setSubmitting(true);
      await createTask({
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
      });
      setToastMsg('Task created successfully! 🎉');
      setTimeout(() => navigate('/'), 1400);
    } catch {
      setErrors({ general: 'Failed to create task. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const descLen = form.description.trim().length;
  const descOk = descLen >= MIN_DESC_LENGTH;

  return (
    <main className="page-container" id="add-task-page">
      {/* Success Toast */}
      {toastMsg && (
        <div className="toast-container" role="alert" aria-live="polite">
          <div className="toast success">✅ {toastMsg}</div>
        </div>
      )}

      <header className="page-header">
        <h1>Create New Task</h1>
        <p>Fill in the details below to add a task to your board.</p>
      </header>

      <div className="form-container">
        <div className="form-card">
          <form id="add-task-form" onSubmit={handleSubmit} noValidate>

            {/* General Error */}
            {errors.general && (
              <div className="form-error" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                ⚠️ {errors.general}
              </div>
            )}

            {/* Title */}
            <div className="form-group">
              <label className="form-label" htmlFor="task-title">Task Title *</label>
              <input
                id="task-title"
                name="title"
                type="text"
                className={`form-input${errors.title ? ' error' : ''}`}
                placeholder="e.g. Build the login page"
                value={form.title}
                onChange={handleChange}
                maxLength={120}
                autoFocus
              />
              {errors.title && (
                <p className="form-error" id="title-error" role="alert">⚠️ {errors.title}</p>
              )}
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label" htmlFor="task-description">
                Description *
              </label>
              <textarea
                id="task-description"
                name="description"
                className={`form-textarea${errors.description ? ' error' : ''}`}
                placeholder="Describe the task in detail (at least 20 characters)…"
                value={form.description}
                onChange={handleChange}
                maxLength={1000}
              />
              <p
                className="form-hint"
                style={{ color: descOk ? 'var(--accent-green)' : undefined }}
              >
                {descLen}/{MIN_DESC_LENGTH} characters minimum
                {descOk && ' ✓'}
              </p>
              {errors.description && (
                <p className="form-error" id="desc-error" role="alert">⚠️ {errors.description}</p>
              )}
            </div>

            {/* Status */}
            <div className="form-group">
              <label className="form-label" htmlFor="task-status">Status</label>
              <select
                id="task-status"
                name="status"
                className="form-select"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Pending">⏳ Pending</option>
                <option value="In Progress">🔄 In Progress</option>
              </select>
            </div>

            {/* Submit */}
            <button
              id="submit-task-btn"
              type="submit"
              className="btn btn-primary form-submit"
              disabled={submitting}
            >
              {submitting ? '⏳ Creating…' : '✦ Create Task'}
            </button>

            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <Link to="/" id="back-link" style={{ color: 'var(--accent-purple)', textDecoration: 'none' }}>
                ← Back to Dashboard
              </Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
