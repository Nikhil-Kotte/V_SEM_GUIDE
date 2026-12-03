// Subject registry. `load` pulls in that subject's notes lazily so the home page stays light.
// `exam` is the date of the paper (CSE column of the November 2026 time-table); the list is kept in exam order.
const list = [
  {
    id: 'pdt', short: 'PDT', code: '22MEO01', name: 'Principles of Design Thinking',
    exam: '2026-12-05',
    blurb: 'Define, ideate, prototype, test, repeat.',
    accent: 'var(--rose)', tint: 'var(--rose-tint)', materialDir: 'Material/PDT',
    load: () => import('./pdt/index.js'),
  },
  {
    id: 'drrm', short: 'DRRM', code: '22CEO02', name: 'Disaster Risk Reduction & Management',
    exam: '2026-12-05',
    blurb: 'Hazards, the DM cycle, first aid, institutions and mitigation.',
    accent: 'var(--blue)', tint: 'var(--blue-tint)', materialDir: 'Material/DRRM',
    load: () => import('./drrm/index.js'),
  },
]

export const subjects = [...list].sort((a, b) => a.exam.localeCompare(b.exam))

export const comingSoon = []

export const subjectById = Object.fromEntries(subjects.map((s) => [s.id, s]))
