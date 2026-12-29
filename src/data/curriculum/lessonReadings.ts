/**
 * In-app source readings for curriculum lessons.
 * Every excerpt is quoted from a public-domain edition. Metadata ships with the
 * catalog; the text itself is a separate chunk loaded when a lesson opens.
 */

import index from './lessonReadings.index.json'

export type LessonReading = {
  authorOrBody: string
  work: string
  approxDate: string
  /** Edition or translation the excerpt comes from */
  reference: string
  context: string
  significance: string
  label?: string
}

export type LessonReadingText = {
  excerpt: string
  /** Longer continuation the learner can expand in place */
  more?: string
}

const INDEX: Record<string, LessonReading[]> = index

let textPromise: Promise<Record<string, LessonReadingText[]>> | null = null

export function readingsForLesson(lessonId: string): LessonReading[] {
  return INDEX[lessonId] ?? []
}

export function lessonsWithReadings(): string[] {
  return Object.keys(INDEX)
}

export async function loadReadingTexts(lessonId: string): Promise<LessonReadingText[]> {
  textPromise ??= import('./lessonReadings.text.json').then(
    (mod) => mod.default as Record<string, LessonReadingText[]>,
    (err: unknown) => {
      textPromise = null
      throw err
    },
  )
  return (await textPromise)[lessonId] ?? []
}
