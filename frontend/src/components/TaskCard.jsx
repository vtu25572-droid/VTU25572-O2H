function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function StatusBadge({ status }) {
  const map = {
    Pending: { cls: 'badge-pending', label: 'Pending' },
    'In Progress': { cls: 'badge-inprogress', label: 'In Progress' },
    Completed: { cls: 'badge-completed', label: 'Completed' },
  };
  const { cls, label } = map[status] || { cls: 'badge-pending', label: status };
  return <span className={`badge ${cls}`}>{label}</span>;
}

export default function TaskCard({ task, onComplete, onDelete }) {
  const isCompleted = task.status === 'Completed';

  return (
    <article
      className={`task-card${isCompleted ? ' completed' : ''}`}
      aria-label={`Task: ${task.title}`}
    >
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <StatusBadge status={task.status} />
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-footer">
        <span className="task-date">
          📅 {formatDate(task.created_at)}
        </span>

        <div className="task-actions">
          <button
            id={`complete-task-${task.id}`}
            className="btn-icon complete"
            title={isCompleted ? 'Already completed' : 'Mark as complete'}
            aria-label={isCompleted ? 'Already completed' : 'Mark task as complete'}
            disabled={isCompleted}
            onClick={() => onComplete(task.id)}
          >
            ✓
          </button>

          <button
            id={`delete-task-${task.id}`}
            className="btn-icon delete"
            title="Delete task"
            aria-label="Delete task"
            onClick={() => onDelete(task.id)}
          >
            🗑
          </button>
        </div>
      </div>
    </article>
  );
}
