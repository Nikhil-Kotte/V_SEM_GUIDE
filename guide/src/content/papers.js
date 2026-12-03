// Registry of every past paper a PYQ can cite.
// date: YYYY-MM used for "most recent" sorting. label: what students see.
// source: the PDF in the repo that holds this paper. Papers that only exist
// inside a compiled unit-wise bank point at that bank, so the bank itself is
// never counted as an extra paper.
// relation: 'same' = this course or its renamed predecessor (20CSC22 -> 22CSC21 etc.)
//           'related' = a different course with overlapping topics (counted, but labelled)
//           'mid' = this semester's class test (mid-term) for the course; questions asked there rank first

const P = (id, subject, date, label, source, course, relation = 'same', note) => ({
  id, subject, date, label, source, course, relation, note,
})

export const papers = [

  // ---------- Principles of Design Thinking ----------
  P('pdt-ct2', 'pdt', '2026-11', "Class Test II, Nov '26", 'PYQs/PDT MIDS.pdf', '22MEO01', 'mid'),
  P('pdt-ct1', 'pdt', '2026-09', "Class Test I, Sep '26", 'PYQs/PDT MIDS.pdf', '22MEO01', 'mid'),
  P('pdt-may26', 'pdt', '2026-05', "May '26 (22MEC36)", 'PYQs/2025-26/New Doc 08-31-2026 15.21.pdf', '22MEC36',
    'same', 'Fundamentals of Design Thinking, the sister course with the same syllabus phases.'),
  P('pdt-dec25', 'pdt', '2025-12', "Dec '25", 'PYQs/2025-26/Principles of Design Thinking 22MEO01.pdf', '22MEO01'),

  // ---------- Disaster Risk Reduction & Management ----------
  // The department model paper for 22CEO02 is the Nov-Dec 2023 (20CEO02) paper re-issued, so questions cite both.
  P('drrm-may26', 'drrm', '2026-05', "May '26 (VIII Sem)", 'Material/DRRM/May2026_Disaster Risk Reduction and Management(22CEO02).pdf', '22CEO02'),
  P('drrm-model', 'drrm', '2026-10', 'Model paper', 'Material/DRRM/ModelSEEpaper_Disaster Risk Reduction Management 22CEO02.pdf', '22CEO02'),
  P('drrm-dec23', 'drrm', '2023-12', "Nov-Dec '23", 'Material/DRRM/Nov-Dec-2023_Disaster Risk Reduction Management 20CEO02.pdf', '20CEO02'),
]

export const paperById = Object.fromEntries(papers.map((p) => [p.id, p]))
