import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { APP_TITLE } from '../data/appInfo.js';
import { mockServiceData, renderApp } from './renderApp.jsx';

describe('Маршрутизація', () => {
  it('показує 404 для невідомої адреси та повертає на головну', async () => {
    mockServiceData();
    const { user } = renderApp('/no-such-page');

    expect(screen.getByRole('heading', { level: 1, name: /404/ })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'На головну' }));

    expect(screen.getByRole('heading', { level: 1, name: APP_TITLE })).toBeInTheDocument();
    expect(await screen.findByText('Споруд у каталозі')).toBeInTheDocument();
  });
});
