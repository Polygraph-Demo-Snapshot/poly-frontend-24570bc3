import { getAppTitle } from './data-access-app';

describe('getAppTitle', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the title from the API response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ title: 'PolyShopping' }),
      })
    );

    await expect(getAppTitle()).resolves.toBe('PolyShopping');
  });

  it('throws when the response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) })
    );

    await expect(getAppTitle()).rejects.toThrow('Failed to fetch app title');
  });
});
