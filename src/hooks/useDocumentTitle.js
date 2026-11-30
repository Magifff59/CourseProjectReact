import { useEffect } from 'react';

// Синхронізація document.title (зовнішня система → useEffect).
// Cleanup відновлює попередній заголовок: при розмонтуванні
// і перед кожним наступним запуском ефекту (зміна `title`).
function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}

export default useDocumentTitle;
