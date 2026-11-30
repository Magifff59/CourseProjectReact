// Спільний UI-компонент: бейдж статусу.
// tone: 'ready' | 'pending' | 'neutral' — змінює лише вигляд, текст передається в children.
function StatusBadge({ tone = 'neutral', children }) {
  return <span className={`status-badge status-badge--${tone}`}>{children}</span>;
}

export default StatusBadge;
