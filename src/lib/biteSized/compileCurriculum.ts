import type {
  ContentBlock,
  CurriculumDifficulty,
  CurriculumLesson,
  CurriculumTopic,
} from '../../data/curriculum/types'
import {
  contentIsGoDeeper,
  contentVisibleInline,
  nextDifficulty,
  objectivesForDifficulty,
  questionMatchesDifficulty,
  shuffleMcChoices,
} from '../../data/curriculum/difficulty'
import { assembleCurriculumQuestions } from '../../data/curriculum/quizBank'
import { lessonShowsChristianDisagreement } from '../../data/curriculum/disagreementPolicy'
import {
  readingsForLesson,
  recommendedReadingForLesson,
} from '../../data/curriculum/lessonReadings'
import { formatFurtherStudyItem } from '../../data/curriculum/topics/_helpers'
import type { PassageRef } from '../../data/books'
import type { BiteExercise, BiteLesson, BitePresentation, BiteStep } from './types'
import { quizQuestionToMc } from './types'

/** Cap practice length so spiral review cannot produce 25-question walls. */
export const CURRICULUM_PRACTICE_CAP = 5

export type CompileCurriculumOptions = {
  difficulty?: CurriculumDifficulty
  /** Include one tier above the learner’s level in practice MC. */
  challengeUp?: boolean
  random?: () => number
}

function isHistory(topic: CurriculumTopic): boolean {
  return topic.domain === 'church-history'
}

function isEvangelism(topic: CurriculumTopic): boolean {
  return topic.domain === 'evangelism-apologetics'
}

function blockTitle(block: ContentBlock, index: number): string {
  if (block.kind === 'teaching') return block.title?.trim() || `Teaching ${index + 1}`
  if (block.kind === 'concept') return block.term
  if (block.kind === 'distinction') return 'What the text says, and how it is taught'
  if (block.kind === 'scripture_focus') {
    const p = block.passage
    return `${p.bookName} ${p.chapter}${p.verseStart != null ? `:${p.verseStart}` : ''}`
  }
  if (block.kind === 'attribution') return 'Historical / theological note'
  if (block.kind === 'primary_source') return block.work
  return `Step ${index + 1}`
}

function blockLevel(
  block: ContentBlock,
): 'all' | CurriculumDifficulty | undefined {
  if (block.kind === 'teaching' || block.kind === 'concept') return block.level
  return 'all'
}

function hashId(id: string): number {
  let h = 2166136261
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function presentationFor(lessonId: string, index: number, kind: ContentBlock['kind']): BitePresentation {
  if (kind === 'concept') return 'callout'
  const n = (hashId(lessonId) + index) % 3
  if (n === 0) return 'plain'
  if (n === 1) return 'scene'
  return 'callout'
}

function introBody(
  lesson: CurriculumLesson,
  history: boolean,
  evangelism: boolean,
): string {
  const minutes = lesson.estimatedMinutes
  const variant = hashId(lesson.id) % 3
  if (history) {
    const lines = [
      `About ${minutes} minutes on one episode: what happened, why it mattered, and a source you can read for yourself.`,
      `This lesson stays with one historical moment. Read the narrative, open a primary text, and ask why the church remembered it.`,
      `A short walk through one chapter of church history — the setting, the people, and a document from the period.`,
    ]
    return lines[variant] ?? lines[0]!
  }
  if (evangelism) {
    const lines = [
      `About ${minutes} minutes on gospel clarity and wise witness. Scripture first, then practice that prefers love and truth.`,
      `One focused conversation skill or gospel claim. Read the text, learn the point, and practice saying it plainly.`,
      `A short lesson for witness: understand the claim, notice where it is often missed, and practice a clear reply.`,
    ]
    return lines[variant] ?? lines[0]!
  }
  const lines = [
    `About ${minutes} minutes on one theological claim — taught briefly, grounded in Scripture, practiced, and applied.`,
    `Stay with one doctrine. Read the passage, learn the terms, and see how the teaching follows from the text.`,
    `A short study of one truth. The aim is understanding you can confess and use, not a survey of every related debate.`,
  ]
  return lines[variant] ?? lines[0]!
}

function sourceStep(block: Extract<ContentBlock, { kind: 'primary_source' }>, id: string): BiteStep {
  return {
    id,
    kind: 'reading',
    title: block.work,
    body: block.context,
    presentation: 'quote',
    primarySource: {
      authorOrBody: block.authorOrBody,
      work: block.work,
      approxDate: block.approxDate,
      context: block.context,
      excerpt: block.excerpt,
      significance: block.significance,
      rightsNote: block.rightsNote,
      reference: block.reference,
      fullTextUrl: block.fullTextUrl,
    },
  }
}

function blockToSteps(
  block: ContentBlock,
  index: number,
  history: boolean,
  evangelism: boolean,
  asGoDeeper: boolean,
  lessonId: string,
  showDisagreement: boolean,
): BiteStep[] {
  const id = `c-block-${index}`
  if (block.kind === 'teaching') {
    if (asGoDeeper) {
      return [
        {
          id,
          kind: 'deeper',
          title: block.title?.trim() || 'Go deeper',
          body: block.body,
          deeperItems: [block.body],
        },
      ]
    }
    return [
      {
        id,
        kind: 'teach',
        title: blockTitle(block, index),
        body: block.body,
        presentation: presentationFor(lessonId, index, block.kind),
      },
    ]
  }
  if (block.kind === 'concept') {
    if (asGoDeeper) {
      return [
        {
          id,
          kind: 'deeper',
          title: block.term,
          body: block.explanation,
          deeperItems: [`${block.term}: ${block.explanation}`],
        },
      ]
    }
    return [
      {
        id,
        kind: 'teach',
        title: block.term,
        term: block.term,
        body: block.explanation,
        presentation: 'callout',
      },
    ]
  }
  if (block.kind === 'scripture_focus') {
    return [
      {
        id,
        kind: 'scripture',
        title: blockTitle(block, index),
        passage: block.passage,
        scriptureNote: block.note,
      },
    ]
  }
  if (block.kind === 'distinction') {
    const disagreement =
      showDisagreement && block.disagreement?.trim() ? block.disagreement : undefined
    return [
      {
        id,
        kind: 'teach',
        title: disagreement
          ? 'The text, the teaching, and a real disagreement'
          : history
            ? 'What happened, and how to read it'
            : 'What the text says, and what it teaches',
        biblical: block.biblical,
        interpretation: block.interpretation,
        disagreement,
        body: disagreement
          ? 'Keep the text and the teaching distinct. The note below is included only because Christians substantially differ on this point.'
          : undefined,
        distinctionLabels: history
          ? {
              biblical: 'Documented history / biblical backdrop',
              interpretation: 'Reformed evangelical reading',
              disagreement: disagreement ? 'Where Christians differ' : undefined,
            }
          : evangelism
            ? {
                biblical: 'What Scripture states',
                interpretation: 'Reformed evangelical gospel reading',
                disagreement: disagreement ? 'Where Christians differ' : undefined,
              }
            : disagreement
              ? {
                  biblical: 'What the passage states:',
                  interpretation: 'Reformed interpretation:',
                  disagreement: 'Where Christians differ:',
                }
              : undefined,
      },
    ]
  }
  if (block.kind === 'primary_source') {
    return [sourceStep(block, id)]
  }
  return [
    {
      id,
      kind: 'deeper',
      title: block.work,
      body: block.note,
      deeperItems: [`Source: ${block.work}`],
    },
  ]
}

function practiceFromInteractive(lesson: CurriculumLesson): BiteStep[] {
  const extras = lesson.interactiveExercises ?? []
  return extras.map((exercise, i) => ({
    id: `c-interactive-${exercise.kind}-${i}`,
    kind: 'practice' as const,
    title:
      exercise.kind === 'order'
        ? 'Timeline'
        : exercise.kind === 'match'
          ? 'Identify'
          : exercise.kind === 'true_false'
            ? 'True or false'
            : exercise.kind === 'passage_guide'
              ? 'Guided reading'
              : exercise.kind === 'conversation'
                ? 'Conversation'
                : `Practice ${i + 1}`,
    body:
      exercise.kind === 'order'
        ? 'Arrange these in chronological order, then read why the sequence matters.'
        : exercise.kind === 'conversation'
          ? 'Choose responses that are truthful, loving, and clear — not hostile or manipulative.'
          : 'Work the exercise carefully, then read the explanation.',
    exercise,
  }))
}

function practiceFromQuestions(
  lesson: CurriculumLesson,
  topic: CurriculumTopic,
  remainingSlots: number,
  difficulty: CurriculumDifficulty,
  challengeUp: boolean,
  random: () => number,
): BiteStep[] {
  if (remainingSlots <= 0) return []

  const assembled = assembleCurriculumQuestions(topic, lesson)
  const mc = assembled.filter((q): q is Extract<typeof q, { type: 'mc' }> => q.type === 'mc')
  const nativeIds = new Set(
    lesson.questions.filter((q) => q.type === 'mc').map((q) => q.id),
  )

  const matches = (q: (typeof mc)[number]) =>
    questionMatchesDifficulty(q.difficulty, difficulty, { includeChallengeUp: challengeUp })

  const native = mc.filter((q) => nativeIds.has(q.id) && matches(q))
  const review = mc.filter((q) => !nativeIds.has(q.id) && matches(q))

  // Prefer same-tier native, then challenge-up, then review
  const sameTier = [...native, ...review].filter(
    (q) => q.difficulty == null || q.difficulty === difficulty || !challengeUp,
  )
  const challenge = challengeUp
    ? [...native, ...review].filter((q) => {
        const up = nextDifficulty(difficulty)
        return up != null && q.difficulty === up
      })
    : []
  const picked = [...sameTier, ...challenge]
    .filter((q, i, arr) => arr.findIndex((x) => x.id === q.id) === i)
    .slice(0, remainingSlots)

  if (!picked.length) {
    // Fall back to any MC so lessons still complete when banks lack tagged items
    const fallback = [...native, ...review, ...mc].slice(0, remainingSlots)
    return fallback.map((q, i) => {
      const shuffled = shuffleMcChoices(q, random)
      return {
        id: `c-practice-${q.id || i}`,
        kind: 'practice' as const,
        title: `Practice ${i + 1}`,
        body: 'Choose the best answer, then read the explanation carefully.',
        exercise: quizQuestionToMc(shuffled) as BiteExercise,
      }
    })
  }

  return picked.map((q, i) => {
    const shuffled = shuffleMcChoices(q, random)
    const up = nextDifficulty(difficulty)
    const isChallenge = up != null && q.difficulty === up
    return {
      id: `c-practice-${q.id || i}`,
      kind: 'practice' as const,
      title: isChallenge ? `Challenge ${i + 1}` : `Practice ${i + 1}`,
      body: isChallenge
        ? 'Challenge-up question from the next difficulty tier. Choose the best answer, then read the explanation.'
        : 'Choose the best answer, then read the explanation carefully.',
      exercise: quizQuestionToMc(shuffled) as BiteExercise,
    }
  })
}

/**
 * Compile an existing curriculum lesson into a bite-sized step sequence.
 * Preserves lesson ids and completion contracts.
 */
export function compileCurriculumBiteLesson(
  topic: CurriculumTopic,
  lesson: CurriculumLesson,
  options: CompileCurriculumOptions = {},
): BiteLesson {
  const difficulty = options.difficulty ?? 'beginner'
  const challengeUp = options.challengeUp ?? true
  const random = options.random ?? Math.random
  const history = isHistory(topic)
  const evangelism = isEvangelism(topic)
  const objectives = objectivesForDifficulty(lesson.objectives, difficulty)
  const showDisagreement = lessonShowsChristianDisagreement(lesson.id)
  const flow = hashId(lesson.id) % 3
  const steps: BiteStep[] = []

  steps.push({
    id: 'c-intro',
    kind: 'intro',
    title: lesson.title,
    body: introBody(lesson, history, evangelism),
    reviewItems: objectives,
    presentation: flow === 1 ? 'scene' : 'plain',
  })

  if (lesson.primaryPassages[0]) {
    steps.push({
      id: 'c-primary-scripture',
      kind: 'scripture',
      title: history ? 'Scripture backdrop' : 'Start with Scripture',
      body: history
        ? 'Church history begins under Scripture’s authority. Read this passage as the biblical backdrop for the historical lesson.'
        : evangelism
          ? 'Evangelism and apologetics begin with God’s Word. Read carefully before practicing how to speak.'
          : 'Read the primary passage carefully before the teaching steps. Distinction between text and interpretation comes later.',
      passage: lesson.primaryPassages[0],
    })
  }

  const goDeeperBodies: string[] = []
  lesson.content.forEach((block, i) => {
    const level = blockLevel(block)
    if (contentVisibleInline(level, difficulty)) {
      steps.push(...blockToSteps(block, i, history, evangelism, false, lesson.id, showDisagreement))
    } else if (contentIsGoDeeper(level, difficulty)) {
      if (block.kind === 'teaching') {
        goDeeperBodies.push(
          `${block.title?.trim() ? `${block.title.trim()}: ` : ''}${block.body}`,
        )
      } else if (block.kind === 'concept') {
        goDeeperBodies.push(`${block.term}: ${block.explanation}`)
      } else {
        steps.push(...blockToSteps(block, i, history, evangelism, true, lesson.id, showDisagreement))
      }
    }
  })

  const unusedReadings = [...readingsForLesson(lesson.id)]
  for (const step of steps) {
    if (!step.primarySource) continue
    const current = step.primarySource.excerpt?.trim() ?? ''
    const summaryOnly = !current || /^summary\b/i.test(current)
    const matchIndex = unusedReadings.findIndex((reading) => {
      const sameAuthor =
        reading.authorOrBody.split('(')[0]!.trim().toLowerCase() ===
        step.primarySource!.authorOrBody.split('(')[0]!.trim().toLowerCase()
      const workHead = step.primarySource!.work.split(/[,(]/)[0]!.trim().toLowerCase()
      return sameAuthor || reading.work.toLowerCase().includes(workHead)
    })
    const reading = matchIndex >= 0 ? unusedReadings.splice(matchIndex, 1)[0] : undefined
    if (!reading) continue
    if (summaryOnly || (reading.excerpt?.length ?? 0) > current.length) {
      step.primarySource = {
        ...step.primarySource,
        excerpt: reading.excerpt ?? step.primarySource.excerpt,
        fullTextUrl: reading.fullTextUrl ?? step.primarySource.fullTextUrl,
        rightsNote: reading.rightsNote,
        reference: reading.reference ?? step.primarySource.reference,
      }
    }
  }
  unusedReadings.forEach((reading, i) => {
    steps.push(sourceStep(reading, `c-reading-${i}`))
  })

  if (goDeeperBodies.length) {
    steps.push({
      id: 'c-go-deeper-tier',
      kind: 'deeper',
      title: 'Go deeper',
      body: 'Optional material written for a higher Learn difficulty. Open when you want more depth — not required to finish the lesson.',
      deeperItems: goDeeperBodies,
    })
  }

  lesson.primaryPassages.slice(1).forEach((p, i) => {
    steps.push({
      id: `c-primary-extra-${i}`,
      kind: 'scripture',
      title: `${p.bookName} ${p.chapter}`,
      passage: p,
      body: history
        ? 'Additional biblical backdrop for this historical lesson.'
        : 'Supporting primary text for this lesson.',
    })
  })

  const interactive = practiceFromInteractive(lesson)
  const mcSlots = Math.max(0, CURRICULUM_PRACTICE_CAP - interactive.length)
  const fromQuiz = practiceFromQuestions(
    lesson,
    topic,
    mcSlots,
    difficulty,
    challengeUp,
    random,
  )
  const practice = [...interactive, ...fromQuiz]

  if (!practice.length) {
    practice.push({
      id: 'c-practice-fallback',
      kind: 'practice',
      title: 'Check your understanding',
      body: 'Confirm the lesson objective before finishing.',
      exercise: {
        kind: 'true_false',
        prompt: `This lesson’s focus is: ${objectives[0] ?? lesson.title}`,
        answer: true,
        explanation:
          'Revisit the teaching steps if this objective does not yet feel clear.',
      },
    })
  }

  steps.push(...practice)

  if (lesson.reflectionPrompts[0]) {
    steps.push({
      id: 'c-application',
      kind: 'application',
      title: history
        ? 'Why this history matters'
        : evangelism
          ? 'Practice with humility'
          : 'Apply what you learned',
      prompt: lesson.reflectionPrompts[0],
      body: 'Write a short response. Aim for clarity over length — at least a sentence or two.',
    })
  }

  const videos = lesson.video
    ? (Array.isArray(lesson.video) ? lesson.video : [lesson.video]).map(
        (v) => `${v.attribution}: ${v.url}`,
      )
    : []
  const deeperItems = [
    ...videos,
    ...recommendedReadingForLesson(lesson.id).map((item) => `Read: ${item}`),
    ...(lesson.furtherStudy ?? []).map(formatFurtherStudyItem),
    ...lesson.supportingPassages.map(
      (p) =>
        `Supporting passage: ${p.bookName} ${p.chapter}${p.verseStart != null ? `:${p.verseStart}` : ''}${p.verseEnd != null && p.verseEnd !== p.verseStart ? `–${p.verseEnd}` : ''}`,
    ),
  ]
  if (deeperItems.length) {
    steps.push({
      id: 'c-deeper',
      kind: 'deeper',
      title: 'Deeper study',
      body: 'Optional expansion — open when you have margin. Completing the lesson does not require reading every item.',
      deeperItems,
    })
  }

  const concepts = lesson.content
    .filter((b): b is Extract<ContentBlock, { kind: 'concept' }> => b.kind === 'concept')
    .filter((b) => contentVisibleInline(b.level, difficulty))
    .map((b) => `${b.term}: ${b.explanation}`)
  steps.push({
    id: 'c-review',
    kind: 'review',
    title: 'Review',
    body: history
      ? 'Before you finish, glance over the objectives, people, and documents.'
      : evangelism
        ? 'Before you finish, glance over the gospel points and wise-witness habits.'
        : 'Before you finish, glance over the objectives and key terms.',
    reviewItems: [...objectives, ...concepts.slice(0, 4)],
  })

  lesson.reflectionPrompts.slice(1).forEach((prompt, i) => {
    steps.push({
      id: `c-reflect-${i + 1}`,
      kind: 'application',
      title: `Reflection ${i + 2}`,
      prompt,
    })
  })

  const ordered = reorderLessonSteps(steps, flow)

  return {
    subject: 'curriculum',
    lessonId: lesson.id,
    topicId: topic.id,
    domain: topic.domain ?? 'theology',
    title: lesson.title,
    estimatedMinutes: lesson.estimatedMinutes,
    objectives,
    steps: ordered,
    prefetchPassages: uniquePassages([
      // Step order first so the first Scripture card loads soonest.
      ...ordered.flatMap((s) => (s.passage ? [s.passage] : [])),
      ...lesson.primaryPassages,
      ...lesson.supportingPassages,
    ]),
  }
}

/**
 * Keep intro first and review/practice structure intact, but vary whether
 * Scripture, the first teaching, or a source reading opens the lesson.
 */
function reorderLessonSteps(steps: BiteStep[], flow: number): BiteStep[] {
  if (flow === 0 || steps.length < 3) return steps
  const intro = steps[0]
  if (!intro || intro.kind !== 'intro') return steps
  const rest = steps.slice(1)
  const practiceAt = rest.findIndex((s) => s.kind === 'practice' || s.kind === 'application' || s.kind === 'review')
  const head = practiceAt === -1 ? rest : rest.slice(0, practiceAt)
  const tail = practiceAt === -1 ? [] : rest.slice(practiceAt)
  if (flow === 1) {
    const teachAt = head.findIndex((s) => s.kind === 'teach')
    if (teachAt > 0) {
      const [teach] = head.splice(teachAt, 1)
      if (teach) head.unshift(teach)
    }
  } else if (flow === 2) {
    const readAt = head.findIndex((s) => s.kind === 'reading')
    if (readAt > 0) {
      const [reading] = head.splice(readAt, 1)
      if (reading) head.unshift(reading)
    }
  }
  return [intro, ...head, ...tail]
}

/** scripture_focus blocks may cite a narrower range than primaryPassages; every step must be fetched. */
function uniquePassages(refs: PassageRef[]): PassageRef[] {
  const seen = new Set<string>()
  return refs.filter((p) => {
    const key = `${p.bookId}:${p.chapter}:${p.verseStart ?? ''}:${p.verseEnd ?? ''}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}
