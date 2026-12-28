export type PacerOptions = {
  /** Max requests started inside any rolling `windowMs`. */
  maxPerWindow: number
  windowMs: number
  /** Max requests in flight at once. */
  maxConcurrent: number
}

export type Pacer = {
  schedule<T>(task: () => Promise<T>): Promise<T>
  /** Push the next start out (e.g. after the server answers 429 with Retry-After). */
  pauseFor(ms: number): void
}

/** Client-side throttle so bursts stay under a public API's per-IP rate limit. */
export function createPacer(opts: PacerOptions): Pacer {
  const starts: number[] = []
  const queue: (() => void)[] = []
  let active = 0
  let pausedUntil = 0
  let timer: ReturnType<typeof setTimeout> | null = null

  function pump() {
    if (timer) return
    while (queue.length && active < opts.maxConcurrent) {
      const now = Date.now()
      while (starts.length && now - starts[0] >= opts.windowMs) starts.shift()
      let waitMs = Math.max(0, pausedUntil - now)
      if (starts.length >= opts.maxPerWindow) {
        waitMs = Math.max(waitMs, starts[0] + opts.windowMs - now)
      }
      if (waitMs > 0) {
        timer = setTimeout(() => {
          timer = null
          pump()
        }, waitMs)
        return
      }
      starts.push(now)
      active += 1
      queue.shift()!()
    }
  }

  return {
    schedule<T>(task: () => Promise<T>): Promise<T> {
      return new Promise<T>((resolve, reject) => {
        queue.push(() => {
          task()
            .then(resolve, reject)
            .finally(() => {
              active -= 1
              pump()
            })
        })
        pump()
      })
    },
    pauseFor(ms: number) {
      pausedUntil = Math.max(pausedUntil, Date.now() + ms)
    },
  }
}

function retryAfterMs(res: Response, attempt: number): number {
  const header = res.headers.get('retry-after')
  const seconds = header ? Number(header) : NaN
  if (Number.isFinite(seconds) && seconds >= 0) return Math.min(seconds, 60) * 1000
  return Math.min(4000 * 2 ** attempt, 30000)
}

/**
 * fetch through a pacer, retrying when the server says "too many requests"
 * (429) or is briefly unavailable (503).
 */
export async function pacedFetch(
  pacer: Pacer,
  url: string,
  init?: RequestInit,
  maxRetries = 3,
): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    const res = await pacer.schedule(async () => {
      const r = await fetch(url, init)
      // Pause before this slot frees up so queued requests don't fire into the limit.
      if (r.status === 429 || r.status === 503) pacer.pauseFor(retryAfterMs(r, attempt))
      return r
    })
    if ((res.status !== 429 && res.status !== 503) || attempt >= maxRetries) return res
  }
}
