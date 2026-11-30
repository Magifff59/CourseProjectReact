// Спільний UI-компонент: стан «даних немає».
// role="status" дозволяє скрінрідеру озвучити повідомлення.
function EmptyState({ title = 'Нічого не знайдено', children = null }) {
  return (
    <div className="empty-state" role="status">
      <p className="empty-state__title">{title}</p>
      {children}
    </div>
  );
}

export default EmptyState;
