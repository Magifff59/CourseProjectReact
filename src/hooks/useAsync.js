import { useEffect, useState } from 'react';

// Завантаження даних зі станами isLoading / error / retry.
// `load` має бути стабільною функцією (модульною або з useCallback).
// Захист від race conditions: cleanup скасовує запит (AbortController) і ставить
// isCancelled, тому застаріла відповідь не потрапляє в стан.
function useAsync(load) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ load: null, attempt: 0, data: null, error: null });

  useEffect(() => {
    const controller = new AbortController();
    let isCancelled = false;

    load({ signal: controller.signal }).then(
      (data) => {
        if (!isCancelled) setResult({ load, attempt, data, error: null });
      },
      (error) => {
        if (!isCancelled) setResult({ load, attempt, data: null, error });
      },
    );

    return () => {
      isCancelled = true;
      controller.abort();
    };
  }, [load, attempt]);

  // Результат актуальний лише для поточного запиту; інакше триває завантаження.
  const isCurrent = result.load === load && result.attempt === attempt;

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    isLoading: !isCurrent,
    retry: () => setAttempt((previous) => previous + 1),
  };
}

export default useAsync;
