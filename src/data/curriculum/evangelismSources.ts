import type { CurriculumSource } from './types'

export const SOURCE_PACKER_ORG: Omit<CurriculumSource, 'note'> = {
  teacherId: 'packer',
  teacher: 'J.I. Packer',
  work: 'Evangelism and the Sovereignty of God (selected themes)',
  role: 'organizational',
}

export const SOURCE_FRAME_SUP: Omit<CurriculumSource, 'note'> = {
  teacherId: 'frame',
  teacher: 'John M. Frame',
  work: 'Apologetics writings (selected themes)',
  role: 'supplementary',
}

export const SOURCE_GRUDEM_EVANG: Omit<CurriculumSource, 'note'> = {
  teacherId: 'grudem',
  teacher: 'Wayne Grudem',
  work: 'Systematic Theology (gospel loci — organizational map)',
  role: 'organizational',
}

export const SOURCE_SPROUL_EVANG: Omit<CurriculumSource, 'note'> = {
  teacherId: 'sproul',
  teacher: 'R.C. Sproul',
  work: 'Published Ligonier teaching on the gospel & apologetics (themes)',
  role: 'supplementary',
}
