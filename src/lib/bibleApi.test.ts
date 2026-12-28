import { afterEach, describe, expect, it, vi } from 'vitest'
import { apiQuery } from '../data/bible'
import { clearPassageCache, fetchPassage, fetchQuery, parseEsvPassage } from './bibleApi'
import { readStoredPassage } from './passageStore'

vi.mock('./passageStore', () => ({
  readStoredPassage: vi.fn(async () => undefined),
  writeStoredPassage: vi.fn(async () => undefined),
  clearStoredPassages: vi.fn(async () => undefined),
}))

describe('parseEsvPassage', () => {
  it('keeps every poetry line in Isaiah 53:5', () => {
    const result = parseEsvPassage(
      `Isaiah 53:5

[5] But he was pierced for our transgressions;
he was crushed for our iniquities;
upon him was the chastisement that brought us peace,
and with his wounds we are healed. (ESV)`,
      'Isaiah 53:5',
    )

    expect(result.verses).toEqual([
      {
        number: 5,
        text:
          'But he was pierced for our transgressions; he was crushed for our iniquities; upon him was the chastisement that brought us peace, and with his wounds we are healed.',
        heading: undefined,
      },
    ])
  })

  it('appends wrapped text to the most recent verse', () => {
    const result = parseEsvPassage(
      `Psalm 1:1–2
[1] Blessed is the man [2] but his delight is in the law of the LORD,
and on his law he meditates day and night.

(ESV)`,
      'Psalm 1:1-2',
    )

    expect(result.verses.map((verse) => verse.text)).toEqual([
      'Blessed is the man',
      'but his delight is in the law of the LORD, and on his law he meditates day and night.',
    ])
  })
})

describe('apiQuery', () => {
  it('requests an explicit verse range for one-chapter books', () => {
    expect(apiQuery({ bookId: 'john', bookName: 'John', chapter: 3 })).toBe('John 3')
    expect(apiQuery({ bookId: 'jude', bookName: 'Jude', chapter: 1 })).toBe('Jude 1:1-25')
    expect(apiQuery({ bookId: '3john', bookName: '3 John', chapter: 1 }, 'kjv')).toBe('3 John 1:1-14')
    expect(apiQuery({ bookId: '3john', bookName: '3 John', chapter: 1 }, 'esv')).toBe('3 John 1:1-15')
  })
})

describe('fetchPassage', () => {
  afterEach(() => {
    clearPassageCache()
    vi.unstubAllGlobals()
  })

  it('slices a verse range out of a one-chapter book', async () => {
    const fetchMock = vi.fn(async (_url: string) =>
      new Response(
        JSON.stringify({
          reference: 'Jude 1:1-25',
          verses: Array.from({ length: 25 }, (_, i) => ({ verse: i + 1, text: `v${i + 1}` })),
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )
    vi.stubGlobal('fetch', fetchMock)

    const content = await fetchPassage(
      { bookId: 'jude', bookName: 'Jude', chapter: 1, verseStart: 3, verseEnd: 4 },
      { translation: 'web' },
    )
    expect(fetchMock.mock.calls[0]?.[0]).toContain(encodeURIComponent('Jude 1:1-25'))
    expect(content.verses.map((v) => v.text)).toEqual(['v3', 'v4'])
    expect(content.reference).toBe('Jude 1:3–4')
  })
})

describe('fetchQuery', () => {
  afterEach(() => {
    clearPassageCache()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('dedupes concurrent identical requests and reuses memory cache', async () => {
    let resolveFetch: ((value: Response) => void) | undefined
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve
        }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const a = fetchQuery('John 3', { translation: 'web' })
    const b = fetchQuery('John 3', { translation: 'web' })

    // Allow readStoredPassage + inflight setup to reach network.
    for (let i = 0; i < 5 && !resolveFetch; i++) {
      await Promise.resolve()
    }
    expect(fetchMock).toHaveBeenCalledTimes(1)

    resolveFetch!(
      new Response(
        JSON.stringify({
          reference: 'John 3',
          translation_name: 'World English Bible',
          verses: [{ verse: 16, text: 'For God so loved the world' }],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )

    const [ra, rb] = await Promise.all([a, b])
    expect(ra.reference).toBe('John 3')
    expect(rb.verses[0]?.text).toMatch(/loved the world/i)

    const cached = await fetchQuery('John 3', { translation: 'web' })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(cached.verses[0]?.number).toBe(16)
  })

  it('retries when bible-api.com answers 429 Too Many Requests', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('', { status: 429, headers: { 'Retry-After': '0' } }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ reference: 'Romans 8', verses: [{ verse: 1, text: 'no condemnation' }] }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      )
    vi.stubGlobal('fetch', fetchMock)

    const content = await fetchQuery('Romans 8', { translation: 'web' })
    expect(content.verses[0]?.text).toBe('no condemnation')
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('uses the on-device copy without hitting the network', async () => {
    vi.mocked(readStoredPassage).mockResolvedValueOnce({
      reference: 'Psalm 23',
      translation: 'WEB',
      translationId: 'web',
      verses: [{ number: 1, text: 'The LORD is my shepherd' }],
    })
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    vi.stubGlobal('navigator', { onLine: true })

    const content = await fetchQuery('Psalm 23', { translation: 'web' })
    expect(content.verses[0]?.text).toMatch(/shepherd/)
    expect(content.fromOfflineCache).toBeUndefined()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('surfaces a clear error when the network fails with no offline copy', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('network down')
      }),
    )
    vi.stubGlobal('navigator', { onLine: true })

    await expect(fetchQuery('John 99', { translation: 'web' })).rejects.toThrow(/network down|Could not load/i)
  })
})
