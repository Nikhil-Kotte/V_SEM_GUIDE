// Interactive tools. `subject` decides which Numericals tab lists them; `syllabusId` ties them to a topic.
// Keys are matched by scripts/check-content.mjs — keep one per line in the form  'id': {
// Add a tool as:  'id': { subject: 'bda', syllabusId: 'bda.u1.x', Component: lazy(() => import('./XSim.jsx')) },
// (and `import { lazy } from 'react'`). No current subject has a tool.
export const sims = {
}

export const simsFor = (subject) =>
  Object.entries(sims).filter(([, s]) => s.subject === subject).map(([id, s]) => ({ id, ...s }))
