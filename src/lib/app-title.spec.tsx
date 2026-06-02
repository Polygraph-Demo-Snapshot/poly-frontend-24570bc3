import { render, screen, waitFor } from '@testing-library/react';
import { AppTitleProvider, useAppTitle } from './app-title';

function TitleProbe() {
  return <span data-testid="probe">{useAppTitle()}</span>;
}

describe('AppTitleProvider', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('exposes the fetched title and reflects it in document.title', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ title: 'FetchedTitle' }),
      })
    );

    render(
      <AppTitleProvider>
        <TitleProbe />
      </AppTitleProvider>
    );

    await waitFor(() =>
      expect(screen.getByTestId('probe').textContent).toBe('FetchedTitle')
    );
    expect(document.title).toBe('FetchedTitle');
  });

  it('keeps the fallback title when the fetch fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network')));

    render(
      <AppTitleProvider>
        <TitleProbe />
      </AppTitleProvider>
    );

    expect(screen.getByTestId('probe').textContent).toBe('PolyShopping');
    await waitFor(() => expect(document.title).toBe('PolyShopping'));
  });
});
