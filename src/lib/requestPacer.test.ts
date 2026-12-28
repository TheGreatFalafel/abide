import { afterEach, describe, expect, it, vi } from 'vitest'
import { createPacer, pacedFetch } from './requestPacer'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('createPacer', () => {
  it('caps concurrency and starts per rolling window', async () => {
    vi.useFakeTimers()
    const pacer = createPacer({ maxPerWindow: 2, windowMs: 1000, maxConcurrent: 5 })
    const started: number[] = []
    const tasks = [0, 1, 2, 3].map((i) =>
      pacer.schedule(async () => {
        started.push(i)
        return i
      }),
    )

    await vi.advanceTimersByTimeAsync(0)
    expect(started).toEqual([0, 1])
    await vi.advanceTimersByTimeAsync(1000)
    expect(started).toEqual([0, 1, 2, 3])
    await expect(Promise.all(tasks)).resolves.toEqual([0, 1, 2, 3])
  })

  it('never runs more than maxConcurrent tasks at once', async () => {
    const pacer = createPacer({ maxPerWindow: 100, windowMs: 1000, maxConcurrent: 2 })
    let active = 0
    let peak = 0
    await Promise.all(
      Array.from({ length: 6 }, () =>
        pacer.schedule(async () => {
          active += 1
          peak = Math.max(peak, active)
          await new Promise((r) => setTimeout(r, 5))
          active -= 1
        }),
      ),
    )
    expect(peak).toBe(2)
  })
})

describe('pacedFetch', () => {
  it('retries after a 429 using Retry-After', async () => {
    vi.useFakeTimers()
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('', { status: 429, headers: { 'Retry-After': '2' } }))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)
    const pacer = createPacer({ maxPerWindow: 10, windowMs: 1000, maxConcurrent: 2 })

    const pending = pacedFetch(pacer, 'https://example.test/x')
    await vi.advanceTimersByTimeAsync(1999)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(1)
    const res = await pending
    expect(res.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('gives up after maxRetries and returns the last 429', async () => {
    vi.useFakeTimers()
    const fetchMock = vi.fn(async () => new Response('', { status: 429, headers: { 'Retry-After': '0' } }))
    vi.stubGlobal('fetch', fetchMock)
    const pacer = createPacer({ maxPerWindow: 10, windowMs: 1000, maxConcurrent: 2 })

    const pending = pacedFetch(pacer, 'https://example.test/x', undefined, 2)
    await vi.advanceTimersByTimeAsync(10)
    const res = await pending
    expect(res.status).toBe(429)
    expect(fetchMock).toHaveBeenCalledTimes(3)
  })
})
