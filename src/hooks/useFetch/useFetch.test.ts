import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import useFetch from './useFetch';

describe('useFetch Hook', () => {
    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn());
    });

    it('should initialize with loading state', () => {
        vi.mocked(fetch).mockReturnValue(new Promise(() => {}));

        const { result } = renderHook(() => useFetch('https://api.example.com/data'));

        expect(result.current.loading).toBe(true);
        expect(result.current.data).toBe(null);
        expect(result.current.error).toBe(null);
    });

    it('should return data after a successful fetch', async () => {
        const mockData = { id: 1, name: 'Test Product' };

        vi.mocked(fetch).mockResolvedValue({
            ok: true,
            json: async () => mockData,
        } as Response);

        const { result } = renderHook(() => useFetch('https://api.example.com/data'));

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.data).toEqual(mockData);
        expect(result.current.error).toBe(null);
    });

    it('should return an error when the fetch fails (network error)', async () => {
        vi.mocked(fetch).mockRejectedValue(new Error('Network request failed'));

        const { result } = renderHook(() => useFetch('https://api.example.com/data'));

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.error).toBeTruthy();
        expect(result.current.data).toBe(null);
    });

    it('should return an error for non-ok responses (e.g., 404)', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: false,
            status: 404,
        } as Response);

        const { result } = renderHook(() => useFetch('https://api.example.com/bad-url'));

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.error).toBeDefined();
        expect(result.current.data).toBe(null);
    });

    it('should reset state when the URL changes', async () => {
        vi.mocked(fetch).mockResolvedValue({
            ok: true,
            json: async () => ({ foo: 'bar' }),
        } as Response);

        const { result, rerender } = renderHook(({ url }) => useFetch(url), {
            initialProps: { url: 'https://api.example.com/first' }
        });

        await waitFor(() => expect(result.current.loading).toBe(false));

        rerender({ url: 'https://api.example.com/second' });

        expect(result.current.loading).toBe(true);
        expect(result.current.data).toBe(null);
    });
});