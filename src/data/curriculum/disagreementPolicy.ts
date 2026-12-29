/**
 * Show "where Christians differ" only for substantial disagreements among Christians.
 * Minor nuances, pastoral tips, and secular objections stay out of that panel.
 */
export const LESSONS_WITH_CHRISTIAN_DISAGREEMENT = new Set<string>([
  'scripture-authority',
  'scripture-inerrancy',
  'scripture-sufficiency-clarity',
  'god-attributes',
  'god-sovereignty-providence',
  'christ-atonement',
  'christ-present-ministry',
  'salvation-election-calling',
  'salvation-regeneration-conversion',
  'salvation-justification',
  'salvation-sanctification',
  'salvation-perseverance-glorification',
  'church-leadership',
  'church-ordinances',
  'church-mission',
  'nature-of-man-creation-origins',
  'nature-of-man-sin',
  'last-death-intermediate',
  'last-rapture-return',
  'last-tribulation',
  'last-millennium',
  'last-resurrection-judgment',
  'med-papacy-schism',
  'ref-luther',
  'ref-zwingli-calvin',
  'ref-english-anabaptists',
  'ref-trent',
  'ref-puritans-westminster',
  'mod-liberalism-inerrancy',
  'apologetics-science-faith',
  'apologetics-exclusivity',
])

export function lessonShowsChristianDisagreement(lessonId: string): boolean {
  return LESSONS_WITH_CHRISTIAN_DISAGREEMENT.has(lessonId)
}
