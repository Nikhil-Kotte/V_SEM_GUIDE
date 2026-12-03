// The full syllabus (R22A, V Sem CSE) exactly as given: this is the allowlist.
// Every topic card, PYQ, diagram and simulator must point at one of these ids.
// Anything not listed here is out of scope, even if an old paper asked it.

const T = (id, title, covers) => ({ id, title, covers })

export const syllabus = {
  pdt: [
    {
      unit: 'I', title: 'Engineering & Design Thinking', topics: [
        T('pdt.u1.impact', 'Impact of Science and Engineering'),
        T('pdt.u1.thinking-behaviour', 'Thinking and Behaviour'),
        T('pdt.u1.thinking-types', 'Types of Thinking: Linear, Lateral, Design'),
        T('pdt.u1.importance', 'Importance of Design Thinking & the Human-Centric Approach'),
        T('pdt.u1.phases', 'Phases of the Design Thinking Process'),
        T('pdt.u1.five-stage', 'The Five-Stage Model as an Iterative Method'),
        T('pdt.u1.applications', 'Applications of Design Thinking'),
      ],
    },
    {
      unit: 'II', title: 'Empathize Phase', topics: [
        T('pdt.u2.user-needs', 'Understanding the Unique Needs of the User'),
        T('pdt.u2.empathize', 'Empathizing with Users'),
        T('pdt.u2.steps', 'Steps in the Empathize Phase'),
        T('pdt.u2.developing-empathy', 'Developing Empathy Towards People'),
        T('pdt.u2.beginners-mind', "Beginner's Mindset (What? Why?)"),
        T('pdt.u2.immersion', 'Steps in an Immersion Activity'),
        T('pdt.u2.bodystorming', 'Bodystorming'),
      ],
    },
    {
      unit: 'III', title: 'Define Phase', topics: [
        T('pdt.u3.define', 'Define the Problem and Interpret the Result'),
        T('pdt.u3.analysis-synthesis', 'Analysis and Synthesis'),
        T('pdt.u3.persona-perspectives', 'Personas: Four Different Perspectives'),
        T('pdt.u3.persona-steps', 'Steps to Creating Personas'),
        T('pdt.u3.problem-statement', 'Problem Statement'),
        T('pdt.u3.affinity', 'Affinity Diagrams'),
        T('pdt.u3.empathy-map', 'Empathy Mapping'),
      ],
    },
    {
      unit: 'IV', title: 'Ideation Phase', topics: [
        T('pdt.u4.ideation', 'What is Ideation: Need & Uses'),
        T('pdt.u4.methods', 'Ideation Methods'),
        T('pdt.u4.brainstorming', 'Brainstorming & Its Rules'),
        T('pdt.u4.mind-maps', 'Mind Maps & Guidelines'),
        T('pdt.u4.games', 'Ideation Games'),
        T('pdt.u4.six-hats', 'Six Thinking Hats'),
        T('pdt.u4.doodling', 'Doodling for Creative Ideas'),
      ],
    },
    {
      unit: 'V', title: 'Prototyping & Testing', topics: [
        T('pdt.u5.prototype-types', 'Types of Prototyping'),
        T('pdt.u5.prototype-guidelines', 'Guidelines for Prototyping'),
        T('pdt.u5.storytelling', 'Storytelling', 'characteristics of good stories, reaching users through stories'),
        T('pdt.u5.prototype-importance', 'Importance of Prototyping'),
        T('pdt.u5.value-prop', 'Writing a Value Proposition'),
        T('pdt.u5.test-need', 'Why Test & User Feedback'),
        T('pdt.u5.user-test', 'Conducting a User Test'),
        T('pdt.u5.dfv', 'Desirable, Feasible & Viable'),
        T('pdt.u5.iterate', 'The Iterate Phase'),
      ],
    },
  ],
  drrm: [
    {
      unit: 'I', title: 'Fundamental Concepts in Disaster Management', topics: [
        T('drrm.u1.concepts', 'Hazard, Disaster, Vulnerability, Capacity and Risk'),
        T('drrm.u1.types', 'Types of Hazards and Disasters: Natural, Water-related, Human-induced'),
        T('drrm.u1.water-pandemic', 'Water-related Pandemics'),
        T('drrm.u1.causes', 'Causes of Disasters and Environmental Degradation'),
        T('drrm.u1.impacts', 'Impacts of Disasters: Physical, Psychological and Social'),
        T('drrm.u1.financial', 'Disasters and Financial Resilience'),
        T('drrm.u1.profile', 'Disaster Vulnerability Profile of India'),
      ],
    },
    {
      unit: 'II', title: 'Disaster Management Cycle and DRR', topics: [
        T('drrm.u2.cycle', 'Disaster Management Cycle: Rescue, Relief, Rehabilitation, Prevention, Mitigation, Preparedness'),
        T('drrm.u2.drr', 'Disaster Risk Reduction (DRR) and the Sendai Framework'),
        T('drrm.u2.cbdrr', 'Community-Based Disaster Risk Reduction'),
        T('drrm.u2.institutions', 'Institutions Concerned with Safety'),
        T('drrm.u2.mitigation', 'Disaster Mitigation and Construction Techniques as per Indian Standards'),
        T('drrm.u2.ews', 'Early Warning Systems'),
      ],
    },
    {
      unit: 'III', title: 'Disaster Impacts Management', topics: [
        T('drrm.u3.trauma', 'Trauma and Stress Management'),
        T('drrm.u3.first-aid', 'First Aid and Psychosocial First Aid'),
        T('drrm.u3.emergency', 'Emergency Procedures: Fire Safety, Medical and Chemical'),
        T('drrm.u3.awareness', 'Awareness Generation Strategies for the Community'),
        T('drrm.u3.awareness-hazards', 'Awareness for Cyclones, Floods and Landslides'),
      ],
    },
    {
      unit: 'IV', title: 'Institutional Framework and Post-disaster Response', topics: [
        T('drrm.u4.components', 'Components of Disaster Management: Preparedness, Rescue and Relief, Rehabilitation and Reconstruction'),
        T('drrm.u4.framework', 'Institutional Framework: NDMA, SDMA, DDMA and NDRF'),
        T('drrm.u4.volunteers', 'Civic Volunteers (Aapda Mitra) and NIDM'),
        T('drrm.u4.phases', 'Phases of Disaster Management and Post-disaster Response'),
        T('drrm.u4.insurance', 'Compensation and Insurance'),
        T('drrm.u4.gis', 'Remote Sensing and GIS in Disaster Management'),
      ],
    },
    {
      unit: 'V', title: 'Capacity Building, DRR Strategies and the DM Act', topics: [
        T('drrm.u5.capacity', 'Capacity Building for Disaster/Damage Mitigation'),
        T('drrm.u5.structural', 'Structural and Non-structural Measures'),
        T('drrm.u5.cyclone-tsunami', 'Mitigation Measures for Cyclones and Tsunamis'),
        T('drrm.u5.landslide', 'Landslide Mitigation and Early Warning'),
        T('drrm.u5.strategies', 'Disaster Risk Reduction Strategies and the Sendai Framework'),
        T('drrm.u5.guidelines', 'National Disaster Management Guidelines and NDMP'),
        T('drrm.u5.dm-act', 'Disaster Management Act 2005'),
        T('drrm.u5.regional', 'Regional Issues: Urban Floods and Forest Fires in Telangana'),
      ],
    },
  ],
}

export const topicIndex = {}
for (const [subject, units] of Object.entries(syllabus)) {
  for (const u of units) for (const t of u.topics) topicIndex[t.id] = { ...t, subject, unit: u.unit }
}
