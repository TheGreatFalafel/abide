import type { CurriculumSource } from './types'

export const SOURCE_SCHAFF_ORG: Omit<CurriculumSource, 'note'> = {
  teacherId: 'schaff',
  teacher: 'Philip Schaff',
  work: 'History of the Christian Church (public-domain editions)',
  role: 'organizational',
}

export const SOURCE_NEEDHAM_SUP: Omit<CurriculumSource, 'note'> = {
  teacherId: 'needham',
  teacher: 'Nick Needham',
  work: '2,000 Years of Christ’s Power (selected themes)',
  role: 'supplementary',
}

export const SOURCE_GONZALEZ_SUP: Omit<CurriculumSource, 'note'> = {
  teacherId: 'gonzalez',
  teacher: 'Justo L. González',
  work: 'The Story of Christianity (selected themes)',
  role: 'supplementary',
}
