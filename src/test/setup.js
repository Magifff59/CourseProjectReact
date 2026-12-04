import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Без test.globals очищення DOM між тестами викликається явно.
afterEach(() => {
  cleanup();
});
