/**
 * Keeps the last successful result of an expensive read in memory so that a short database outage
 * does not turn into an error page. The value is only reused when the fresh read fails.
 */
const store = (globalThis as typeof globalThis & { _staleCache?: Map<string, unknown> })._staleCache ?? new Map();
(globalThis as typeof globalThis & { _staleCache?: Map<string, unknown> })._staleCache = store;

export async function withStale<T>(key: string, load: () => Promise<T>): Promise<{ value: T; stale: boolean }> {
	try {
		const value = await load();
		// Missing items (null) are not kept: bots request random addresses and the map must stay small.
		if (value != null) store.set(key, value);
		return { value, stale: false };
	} catch (error) {
		if (store.has(key)) {
			console.error(`Serving stale "${key}" after read failure:`, error);
			return { value: store.get(key) as T, stale: true };
		}
		throw error;
	}
}
