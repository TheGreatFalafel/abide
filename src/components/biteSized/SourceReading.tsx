'use client'

import { useEffect, useState } from 'react'
import { loadReadingTexts, type LessonReadingText } from '../../data/curriculum/lessonReadings'
import type { BiteStep } from '../../lib/biteSized'

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\n+/).map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </>
  )
}

export function SourceReading({ source }: { source: NonNullable<BiteStep['primarySource']> }) {
  const [text, setText] = useState<LessonReadingText | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let cancelled = false
    setFailed(false)
    loadReadingTexts(source.lessonId).then(
      (texts) => {
        if (cancelled) return
        const found = texts[source.index]
        if (found) setText(found)
        else setFailed(true)
      },
      () => {
        if (!cancelled) setFailed(true)
      },
    )
    return () => {
      cancelled = true
    }
  }, [source.lessonId, source.index, attempt])

  return (
    <section className="curr-block bite-primary-source" aria-label="Source reading">
      <p className="eyebrow">{source.label ?? 'From the source'}</p>
      <p className="bite-source-byline">
        <strong>{source.authorOrBody}</strong>
        <span className="muted"> · {source.approxDate}</span>
      </p>
      <p>{source.context}</p>
      {text ? (
        <>
          <blockquote className="bite-source-excerpt">
            <Paragraphs text={text.excerpt} />
            {expanded && text.more ? <Paragraphs text={text.more} /> : null}
          </blockquote>
          {text.more ? (
            <button
              type="button"
              className="btn ghost sm bite-source-more"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Show less' : 'Keep reading'}
            </button>
          ) : null}
        </>
      ) : failed ? (
        <div className="nudge risk" role="alert">
          <p>This reading couldn’t be loaded. Check your connection and try again.</p>
          <button type="button" className="btn ghost sm" onClick={() => setAttempt((n) => n + 1)}>
            Retry
          </button>
        </div>
      ) : (
        <p className="muted">Loading reading…</p>
      )}
      <p>
        <strong>Why it matters:</strong> {source.significance}
      </p>
      <p className="muted tiny">
        {source.reference} · Public domain
      </p>
    </section>
  )
}
