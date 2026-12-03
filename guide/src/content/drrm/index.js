// Disaster Risk Reduction & Management: notes per topic (notes-u1 … notes-u5) following the unit slides,
// the May '26 and Nov-Dec '23 / model paper questions with model answers, the department's important
// questions, and a per-unit 2-mark question bank.
import pyqs from './pyqs.js'
import notesU1 from './notes-u1.js'
import notesU2 from './notes-u2.js'
import notesU3 from './notes-u3.js'
import notesU4 from './notes-u4.js'
import notesU5 from './notes-u5.js'
import videos from './videos.js'
import answers from './answers.js'
import bank2m from './bank-2m.js'
import { withSimple } from '../with-simple.js'

const notes = { ...notesU1, ...notesU2, ...notesU3, ...notesU4, ...notesU5 }

// A 2-mark bank answer doubles as the model answer of the question it came from.
const bankAnswers = Object.fromEntries(bank2m.flatMap((u) => u.items.filter((i) => i.from)
  .map((i) => [i.from, { blocks: i.a, sources: ['DRRM unit slides'] }])))

export default {
  pyqs,
  topics: withSimple(notes, {}, videos),
  videos,
  answers: { ...bankAnswers, ...answers },
  bank2m,
}
