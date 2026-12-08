export default function StatusState({
  type,
  title,
  message,
  actionLabel,
  onAction,
}) {
  return (
    <div className={`status-box status-${type}`} role="status" aria-live="polite">
      {type === 'loading' && <div className="spinner" aria-hidden="true" />}
      {type === 'error' && <div className="status-icon">!</div>}
      {type === 'empty' && <div className="status-icon">∅</div>}

      <h3 className="status-title">{title}</h3>
      {message && <p className="status-message">{message}</p>}

      {actionLabel && onAction && (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
