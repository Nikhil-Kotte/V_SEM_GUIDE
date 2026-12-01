// Model answers for the PDT Class Test I questions that had none, written for the marks given.
// Class Test II questions were all on the Mid-2 model list and use the answers in answers-model.js.
// The 2-mark class-test questions take their answers from bank-2m.js. Follows the unit slides and notes.
const N = 'PDT unit slides and notes'
const MID = 'PDT class tests (PYQs/PDT MIDS.pdf)'

export default {
  'pdt-mid-five-stage-apply': {
    blocks: [
      'Problem: **long queues in the college canteen during the lunch break**. The Stanford d.school five stages, applied:',
      { img: 'pdt-stages' },
      { table: { head: ['Stage', 'What we do', 'How it contributes'], rows: [
        ['**1. Empathize**', 'Observe the canteen at lunch (POEMS); interview students, staff and canteen workers; time the queues; stand in line ourselves', 'Reveals the real pain points: long queues, crowd, short lunch break, limited seating'],
        ['**2. Define**', 'Problem statement (slides): “College students need a faster and more efficient canteen service because they have limited lunch break time and face long waiting times.”', 'An actionable, user-focused problem that guides ideation'],
        ['**3. Ideate**', 'Brainstorm (30–40 ideas): pre-order app, UPI-only express counter, separate snack/meal counters, staggered breaks, token display; converge with dot voting', 'Many options; the best (pre-order + UPI counter) are selected'],
        ['**4. Prototype**', 'Low-fidelity: paper screens of the app; a Google Form for pre-orders; one trial UPI-only counter', 'Makes the idea tangible cheaply, fast and easily'],
        ['**5. Test**', 'Trial with one class for a week; observe; measure waiting time; collect feedback', 'Wait drops to about 6 minutes; feedback adds pickup-time slots → iterate'],
      ] } },
      'The stages are iterative: test results feed back into ideation and even into the problem definition until the solution works for users.',
    ],
    sources: [`${N} (Unit 1, Unit 3)`, MID],
  },

  'pdt-mid-science-engineering': {
    blocks: [
      '**Science** discovers knowledge about how the world works; **engineering** applies that knowledge to design and build solutions. Their impact (slides): **positive** – quality of life, communication, medicine; **challenges** – pollution, ethics, e-waste.',
      { h: 'Engineering for social development: clean water (slides)' },
      { table: { head: ['Engineering solution', 'Social impact'], rows: [['Water treatment plants', 'Improved public health'], ['Pipeline distribution networks', 'Reduced water-borne diseases'], ['Solar-powered pumping systems', 'Women and children spend less time collecting water'], ['IoT-based water quality monitoring', 'Better school attendance']] } },
      { h: 'Engineering for economic development: vaccines (slides)' },
      'Virology and immunology research → vaccine manufacturing → cold-chain logistics → distribution systems → **millions of lives protected** and **industries and schools reopened**.',
      { h: 'Other sectors' },
      { table: { head: ['Area', 'Science', 'Engineering', 'Effect on development'], rows: [
        ['Space', 'Orbital mechanics, remote sensing', 'Launch vehicles and satellites', 'Communication, weather forecasting, disaster warning'],
        ['Agriculture', 'Plant genetics, soil science', 'Irrigation, tractors, fertiliser plants', 'Food security'],
        ['Energy', 'Physics of solar cells', 'Power plants, solar parks, grids', 'Electricity for industry and homes'],
        ['Digital', 'Computer science, electronics', 'Telecom networks, digital payments', 'Digital economy, jobs'],
        ['Infrastructure', 'Materials science', 'Roads, rail, dams, ports', 'Trade, mobility, industrial growth, employment'],
      ] } },
      { ul: ['Engineering creates **industries, jobs and innovation**; science creates the **new knowledge** that keeps them advancing; the relationship is two-way.', 'Challenges such as pollution, e-waste and job displacement must be managed; design thinking helps engineering identify community needs, involve stakeholders and bridge **technical feasibility and user desirability**.'] },
    ],
    sources: [`${N} (Unit 1)`, MID],
  },

  'pdt-linear-lateral': {
    blocks: [
      { img: 'pdt-linear-lateral' },
      { compare: [
        { title: 'Linear (vertical / convergent) thinking', items: ['Logical and deductive: go from one step to the next', 'Uses standards and established procedures', 'Converges to one well-established, correct answer', 'Example (slides): retention has dropped, so bring back perks like free lunches and ping-pong tables; also following a recipe or solving a maths problem'] },
        { title: 'Lateral thinking (Edward de Bono, 1967)', items: ['Indirect, creative, out-of-the-box; uses both logic and imagination', 'Deliberately avoids the obvious options', 'Generates unconventional alternatives', 'Example (slides): understand what motivates employees: re-emphasise the mission and give volunteer hours; Netflix moving from rentals to subscriptions'] },
      ] },
      'Design thinking uses both: divergent/lateral thinking to generate ideas, and convergent/linear thinking to evaluate and choose.',
    ],
    sources: [`${N} (Unit 1)`, MID],
  },

  'pdt-iterative': {
    blocks: [
      'Design thinking is **iterative** because the stages are repeated in cycles: what is learned in one stage often sends the team back to an earlier one. In the Test phase, if the end user does not approve the solution, **the entire process is iterated**; iteration is central to design thinking.',
      { img: 'pdt-stages' },
      { ul: ['**Test → Define**: “test reveals insights that redefine the problem”.', '**Prototype → Ideate**: “learn from prototypes to spark new ideas”.', '**Design action plan**: phases are repeated backwards and forwards (e.g. Ideate ↔ Prototype) until every facet is clear, with deliverables at each phase as reference points.', 'Each cycle (learning, making, evaluating) reduces risk at low cost because early prototypes are cheap.'] },
      { example: 'A team designs a water bottle for cyclists. Prototype 1 (a squeeze bottle) leaks on rough roads → new idea: a valve cap. Prototype 2: riders say it is hard to open while riding → redefine the need as “one-handed drinking without stopping” → prototype 3 with a bite valve passes the tests.' },
    ],
    sources: [`${N} (Unit 1)`, MID],
  },

  'pdt-street-vendors': {
    blocks: [
      'Use the design-thinking stages, starting with deep empathy for the vendors:',
      { steps: [
        '**Empathize**: field observation with **POEMS**: people (vendors, customers), objects (carts, scales, umbrellas), environment (roadside, heat, rain), messages (signage, QR stickers), services (permits, wholesalers); **deep user interviews** about income, weather, space, permits, payments and wastage; shadow a vendor for a day.',
        '**Needs finding**: cluster findings; use **SAM** (social context, action, motivation) and **SPICE** to find needs, e.g. physical: keep produce fresh; communication: clear permit information.',
        '**Define**: POV: “A vegetable vendor needs to keep produce fresh and accept digital payments because spoilage and lack of change cut daily income.”',
        '**Ideate**: solar-powered cooling cart, shared cold storage, UPI QR stickers with sound-box confirmation, a vending-zone and permit app, group buying, weatherproof foldable stalls.',
        '**Prototype**: cardboard model of the cooling cart, paper mock-up of the app in the local language, a QR kit.',
        '**Test and iterate**: give prototypes to a few vendors for a week; measure spoilage and sales; refine (lighter cart, voice-based app), then scale with municipal bodies or NGOs.',
      ] },
      'Outcome: solutions designed around the vendors’ real constraints (cost, mobility, literacy, no electricity) rather than assumptions.',
    ],
    sources: [`${N} (Unit 2)`, MID],
  },

  'pdt-bodystorming': {
    blocks: [
      '**Bodystorming** is one of the four methods of **field observation** in the Empathize phase (with shadowing, fly on the wall and site visits). Designers **physically act out a situation or use a product in a real or simulated environment**, using their bodies to experience the interaction rather than only discussing it (“brainstorming with the body”).',
      { steps: ['Set up the environment (real place or mock-up with simple props).', 'Assign roles (users, staff) and a scenario.', 'Act it out; others observe with all senses.', 'Record what happens: physical difficulties, emotions, delays.', 'Discuss insights and try variations of the design.'] },
      { example: 'Improving an airline check-in: chairs and tables become a mini airport. Team members play a traveller with heavy bags, a parent with a child and an elderly passenger. Acting it out shows the kiosk screen is too high, the bag-drop is far from the kiosks, and the queue blocks the walkway.' },
      'Role in problem understanding: it reveals physical and emotional aspects that discussions miss, builds empathy, generates ideas fast and costs almost nothing.',
    ],
    sources: [`${N} (Unit 2)`, MID],
  },

  'pdt-mid-immersion': {
    blocks: [
      '**Immersion** means entering the user’s world to experience it first-hand. In the slides this is done through **field observation** (shadowing “a day in the life”, fly on the wall, site visits, bodystorming) and **deep user interviews**.',
      { img: 'pdt-immersion' },
      { steps: [
        '**Plan and prepare**: who and where to observe, team roles (interviewer, observer, note-taker), what to learn, inventory check (POEMS template, camera, notes).',
        '**Immerse**: shadow the user or visit the site; do what they do.',
        '**Observe** with an open mind and all your senses (first sight: the observable; second sight: the unobservable); be attentive, curious and open-minded; record with **POEMS**.',
        '**Engage**: deep user interview: ask open-ended questions, listen, observe, sense and record verbatim.',
        '**Debrief**: post-interview discussion about the interviewee and the process; de-brief presentation to the team.',
        '**Make sense**: outcome of POEMS (context, insights, challenges, opportunities, perspectives); cluster findings and uncover needs for the Define phase.',
      ] },
      { example: 'To design for wheelchair users, the team shadows students who use wheelchairs around campus and finds steep ramps and lift buttons out of reach, insights no survey had revealed.' },
    ],
    sources: [`${N} (Unit 2)`, MID],
  },

  'pdt-mid-define': {
    blocks: [
      'The **Define** phase is the **convergent phase** where we make informed decisions from the Empathize insights: the team **analyses the observations and synthesises them to define the core problem** as a **meaningful and actionable problem statement**, which keeps everyone oriented and kick-starts ideation. Without it, the team works “like a blind man stumbling in the dark”.',
      { steps: ['Collect the Empathize findings (interviews, POEMS, empathy maps).', '**Analyse**: break the data into what, why, where, how and who; ask “why” (Five Whys).', '**Synthesise**: combine the pieces into patterns (affinity diagram).', 'Create a **persona** of the target user.', 'Write the **problem statement**: user-focused, broad, manageable.'] },
      { example: 'Toyota (slides): “The machine is broken” → five whys (overheated → lubricant → clogged pump → filter → not maintained) → problem statement: “The machine is overheating due to a lack of regular filter maintenance, causing production delays.” Solution: a preventive maintenance schedule.' },
      { example: 'Canteen (slides): pain points: long queues, crowd, short lunch break, limited seating → “College students need a faster and more efficient canteen service because they have limited lunch break time and face long waiting times.”' },
    ],
    sources: [`${N} (Unit 3)`, MID],
  },
}
