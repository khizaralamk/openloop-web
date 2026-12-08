/** Runs `fn` over `items`, at most `limit` at a time, keeping input order in the result. */
export async function mapLimit<T, R>(items: readonly T[], limit: number, fn: (item: T, index: number) => Promise<R>): Promise<R[]> {
    const out = new Array<R>(items.length)
    let next = 0
    const worker = async () => {
        while (next < items.length) {
            const i = next++
            out[i] = await fn(items[i], i)
        }
    }
    await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, worker))
    return out
}

/** Tiny time-based cache for expensive lookups. */
export class TtlCache<V> {
    private store = new Map<string, { value: V; at: number }>()
    constructor(
        private ttlMs: number,
        private now: () => number = Date.now,
    ) {}
    get(key: string): V | undefined {
        const hit = this.store.get(key)
        if (!hit) return undefined
        if (this.now() - hit.at > this.ttlMs) {
            this.store.delete(key)
            return undefined
        }
        return hit.value
    }
    set(key: string, value: V): void {
        this.store.set(key, { value, at: this.now() })
    }
}
