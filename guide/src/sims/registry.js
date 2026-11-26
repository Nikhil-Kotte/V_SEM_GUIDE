import { lazy } from 'react'

// Interactive tools. `subject` decides which Numericals tab lists them; `syllabusId` ties them to a topic.
// Keys are matched by scripts/check-content.mjs — keep one per line in the form  'id': {
export const sims = {
  'fds-metrics': { subject: 'fds', syllabusId: 'fds.u5.metrics', Component: lazy(() => import('./MetricsSim.jsx')) },
  'fds-kmeans': { subject: 'fds', syllabusId: 'fds.u5.kmeans', Component: lazy(() => import('./KMeansSim.jsx')) },
}

export const simsFor = (subject) =>
  Object.entries(sims).filter(([, s]) => s.subject === subject).map(([id, s]) => ({ id, ...s }))
