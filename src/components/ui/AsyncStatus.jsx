import AppButton from './AppButton.jsx';
import './AsyncStatus.css';

// Спільний UI: «завантаження» / «помилка + повтор» / вміст.
function AsyncStatus({ isLoading, error = null, onRetry, loadingText = 'Завантаження…', children }) {
  if (isLoading) {
    return (
      <p className="async-status" role="status">
        {loadingText}
      </p>
    );
  }

  if (error) {
    return (
      <div className="async-status async-status--error" role="alert">
        <p>{error.message}</p>
        <AppButton onClick={onRetry}>Спробувати ще раз</AppButton>
      </div>
    );
  }

  return children;
}

export default AsyncStatus;
