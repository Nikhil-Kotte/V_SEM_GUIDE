// PDT Unit III (define phase, rest) model answers. Keyed by PYQ id.
const U3 = 'PDT Unit-3 slides (FDT-Unit 3.pptx)'
const U2 = 'FDT Unit-2 Empathy Phase.pptx'
const BB = 'Stanford d.school Bootcamp Bootleg'

export default {
  'pdt-ps-what': {
    blocks: [
      'A **problem statement** identifies the **gap between the current state (the problem) and the desired state (the goal)** of a process or product. A problem statement, or **point-of-view (POV) statement**, frames the problem or need in a way that is **actionable for designers**, giving a clear description of the issue while **keeping the focus on the user**. Defining a meaningful, actionable problem statement is the main goal of the Define phase.',
      { formula: '[User] needs [need] because [insight].' },
      'Example (slides): “College students need a faster and more efficient canteen service because they have limited lunch break time and face long waiting times.”',
    ],
    sources: [`${U3} slides 6, 12–15`],
  },

  'pdt-problem-statement': {
    blocks: [
      'A **problem statement (POV)** identifies the gap between the **current state** and the **desired state**, framed in a way that is **actionable for designers** while keeping the focus on the user. It is the output of the Define phase and the starting point for ideation.',
      { formula: '[User] needs [need] because [insight].' },
      { h: 'An ideal problem definition (slides)' },
      'A good problem statement is **human-centred and user-focused**: based on the Empathize insights, it focuses on users and their needs, **not on product specifications or business outcomes**.',
      { ul: [
        '**Focus on the user**: the user and their needs are front and centre; avoid “we need to…” or “the product should…”; write “Young working professionals need…”.',
        '**Keep it broad**: leave room for innovation and creative freedom; no references to specific solutions or technical requirements.',
        '**Make it manageable**: give direction; do not address too many needs in one statement; prioritise.',
      ] },
      { img: 'pdt-s14' },
      { h: 'How do you know the problem is defined properly?' },
      { ul: ['It names a **real user** from the Empathize research.', 'It states a **need**, not a solution; you can think of several very different ways to meet it.', 'It explains the **why** (the insight), found by asking “why” repeatedly as in **Toyota’s Five Whys**.', 'It is **actionable** and keeps the team oriented to the same solution.'] },
      { gap: [
        '**Three conditions for robust problem framing**: **impact** (worth solving), **constraint** (realistic limits acknowledged) and **equifinality** (many solutions possible). A properly defined problem also leads easily to **How-Might-We** questions and sits at the right level of **Why-How laddering**.',
      ] },
      'Example: “Day-scholar engineering students need to use their 2-hour commute productively because they have no quiet time at home to revise.”',
    ],
    sources: [`${U3} slides 6–9, 13–15`, BB],
  },

  'pdt-ps-guides': {
    blocks: [
      'From the slides: a **precise definition of the problem statement guides the team and the team’s work and kick-starts the ideation process in the right direction**; it **invites clarity and focus** into the design space and keeps everyone **oriented to the same solution**. Without it, the team works “like a blind man stumbling in the dark”.',
      { ol: [
        '**Gives focus**: the team generates ideas for one clearly stated user need instead of drifting into unrelated features.',
        '**Keeps the user at the centre**: ideas are judged by how well they meet the user’s need and insight.',
        '**Leaves room for creativity**: because it is **broad** and names no solution, it allows divergent thinking and many alternatives.',
        '**Sets boundaries**: because it is **manageable**, it tells the team what is out of scope.',
        '**Provides selection criteria**: during convergence (bingo selection, post-it voting), the best ideas are those that best address the stated need.',
        '**Can be revisited**: if ideas keep failing, the team checks whether the problem statement needs reframing.',
      ] },
      { gap: 'The POV is usually reframed into **How-Might-We** questions (“How might we make calling for help effortless for elderly people?”) that become the prompts for brainstorming.' },
      { h: 'Example' },
      'Poor statement: “Design an app for the canteen.” → ideas are limited to apps. Good statement (slides): “College students need a faster and more efficient canteen service because they have limited lunch break time and face long waiting times.” → ideas: pre-ordering, more counters, grab-and-go packs, staggered breaks, snack vending machines.',
    ],
    sources: [`${U3} slides 6, 13–15`, 'DT Unit-3 Ideate(New).pdf (ideation methods)'],
  },

  'pdt-why-how': {
    blocks: [
      'Your slides refine a problem by **asking “why” questions** (Toyota’s Five Whys). Why-How laddering extends the same idea in both directions.',
      { gap: [
        '**Why-How laddering** is a Define-phase tool for finding the **right level** at which to frame a problem. Starting from a user need, move **up** by asking “**Why?**” and **down** by asking “**How?**”.',
        { ul: ['Asking **“Why?”** leads to more **abstract, meaningful** needs (the deeper motivation).', 'Asking **“How?”** leads to more **concrete, actionable** needs or possible solutions.'] },
        { code: '            WHY?  ^   "Feel safe and independent at home"\n                  |   "Stay healthy and avoid emergencies"\n  Starting need:  -   "Elderly person needs to take medicines on time"\n                  |   "Remember which pill to take when"\n            HOW?  v   "Get a reminder at the right time"' },
        { ol: ['**Find the right scope** for the problem statement (broad but manageable).', '**Uncover deeper motivations** behind what users say.', '**Generate How-Might-We questions** at different levels.', '**Connect needs to possible solutions.**'] },
        'Usually the best problem statement sits in the **middle** of the ladder.',
      ] },
    ],
    sources: [BB, `${U3} slides 7–9 (why questions)`],
  },

  'pdt-pov': {
    blocks: [
      { h: 'Point-of-view statement' },
      'An **elderly person living alone** needs **a simple, reliable way to get help quickly when they feel unwell or fall at home**, because **they may not be able to reach or operate a phone in an emergency, and they value their independence and do not want to feel constantly watched**.',
      { h: 'How it was built (User + Need + Insight)' },
      { table: { head: ['Part', 'Content', 'From research'], rows: [['User', 'Elderly person (70+) living alone', 'Interviews with seniors, their children'], ['Need', 'Get help quickly in an emergency (a verb)', 'Stories of falls, waiting hours for help'], ['Insight', 'Wants safety *and* independence; phones are hard to use under stress', 'Observed hesitation with smartphones; dislike of cameras']] } },
      { h: 'Why it is a good POV' },
      { ul: ['Specific user, not "everyone".', 'Need stated as an action, not a product.', 'Insight captures the tension (help vs independence).', 'Leaves many solutions open: wearable button, voice assistant, neighbour network, smart floor sensors.'] },
      { h: 'How-might-we questions' },
      { ul: ['How might we make calling for help effortless?', 'How might we keep family informed without feeling intrusive?', 'How might we detect a fall without a camera?'] },
    ],
    sources: [`${U3} slides 13–15`, BB],
  },

  'pdt-define-walk': {
    blocks: [
      'Example product/service: **the college canteen**.',
      { h: 'Purpose of the Define phase' },
      'Define is the **convergent phase**: the team **analyses and synthesises** the observations from the Empathize phase to define the **core problem** as a **meaningful and actionable problem statement** that keeps everyone oriented and kick-starts ideation.',
      { h: 'Steps' },
      { steps: [
        '**Gather and share findings**: the team pins up interview notes, photos and observations ("queue of 60 students at 1 pm", "students skip lunch before labs", "staff overloaded").',
        '**Organise data (affinity diagram)**: write each observation on a sticky note and cluster similar ones into themes: waiting time, menu, price, hygiene, seating.',
        '**Build empathy maps** for key users (says, thinks, does, feels; pains and gains): a day-scholar student says "I eat on the way", feels anxious about being late for lab.',
        '**Create personas** representing user groups: "Ravi, 19, day-scholar with back-to-back labs", "Priya, hosteller who eats all meals there".',
        '**Find insights**: look for patterns, contradictions and surprises (students value time more than price).',
        '**Frame the problem statement (POV)**: "Day-scholar students need to get a filling lunch within their 20-minute break because long queues make them late for labs."',
        '**Check and refine** by asking “why” (Five Whys) and checking that it focuses on the user, is broad and is manageable; validate it with a few users.',
        '**Hand over to ideation**, e.g. as How-Might-We questions: HMW cut waiting time? HMW let students eat on the move?',
      ] },
      { h: 'Tools that help' },
      { table: { head: ['Tool', 'Use'], rows: [['Affinity diagram', 'Cluster many observations into themes'], ['Empathy map', 'Summarise what one user says, thinks, does, feels'], ['Personas', 'Represent user groups to design for'], ['Journey map', 'Show the user\'s steps and pain points over time'], ['POV statement (user + need + insight)', 'State the problem'], ['Why-How laddering', 'Find the right level of abstraction'], ['How-Might-We questions', 'Turn the problem into ideation prompts'], ['5 Whys / root-cause analysis', 'Find the underlying cause']] } },
      { img: 'pdt-e40' },
    ],
    sources: [`${U3} slides 1–40`, `${U2} slides 38–40`, BB],
  },

  'pdt-persona-role': {
    blocks: [
      'A **persona** is a description of a **fictitious user** described so that the reader believes the person could be real, built from research data. Its role (slides):',
      { ul: ['Helps designers, developers and stakeholders **understand user needs, behaviours, goals and pain points**.', 'A powerful tool for **informed decisions** about the product or marketing plan.', 'Shows **what the user will use the product for** and **in what future situation or context**.', 'Uses users’ **everyday experiences and needs** as the starting point for the solution; becomes valuable through **scenarios**.'] },
    ],
    sources: [`${U3} slides 17–20, 37`],
  },

  'pdt-personas': {
    blocks: [
      'A **persona** is a description of a fictitious user, built from **well-understood, highly specified data about real people**, described so that the reader believes the person could be real. The word comes from Greek for **mask**: we assume the mask of the users to understand their needs.',
      { h: 'Four perspectives on personas (slides)' },
      { table: { head: ['Type', 'Focus', 'Example', 'Design implication'], rows: [
        ['**Goal-directed**', 'What users **want to accomplish**', 'A college student using a ride-sharing app to reach campus affordably and on time', 'Quick booking, fare estimates, reliable navigation'],
        ['**Role-based**', 'The user’s **role in their environment**', 'A teacher using an educational app to simplify grading', 'Grading tools, progress tracking, reports'],
        ['**Engaging**', 'User **emotions, behaviours and motivations**', 'A fitness enthusiast using a workout app for motivation', 'Progress tracking, gamification, social sharing'],
        ['**Fictional**', '**Hypothetical** profiles based on assumptions, early stages', 'A tech-savvy teenager for a Gen Z app', 'Adjusted later with real data (e.g. Alexa)'],
      ] } },
      { img: 'pdt-s16' },
      { h: 'Steps to create personas (10 steps)' },
      { img: 'pdt-persona-steps' },
      { ol: ['**Collect data**: high-quality research of actual users (the Empathize phase).', '**Form a hypothesis** about how users differ (affinity diagrams, empathy maps).', '**Everyone accepts the hypothesis**: confront participants with it and compare with existing knowledge.', '**Establish a number** of personas; always one **primary** persona.', '**Describe the personas**: education, lifestyle, interests, values, goals, needs, limitations, attitudes, behaviour; fictional details; a name; 1–2 pages each.', '**Prepare situations or scenarios** that trigger use of the product.', '**Obtain acceptance from the organisation**: involve team members.', '**Disseminate knowledge** to all, including new employees and partners.', '**Everyone prepares scenarios**: personas have no value until they are part of a scenario.', '**Make ongoing adjustments**: revise, add or remove personas.'] },
      { example: 'Fitness app (slides): **Adarsh**, 45, IT manager, busy, wants quick workouts and reminders; **Sneha**, 22, student training for a marathon, wants detailed tracking, leaderboards and a student plan. The two personas lead to different features.' },
    ],
    sources: [`${U3} slides 17–37`],
  },

  'pdt-empathy-map': {
    blocks: [
      'An **empathy map** is a collaborative tool that organises what the team learnt about a user into quadrants, to see the world from the user\'s point of view and uncover needs and insights. It is made after interviews and observations and is used in the Define phase.',
      { img: 'pdt-empathy-map' },
      { h: 'Aspects (quadrants)' },
      { ul: ['**Says**: direct quotes from interviews.', '**Thinks**: what occupies their thoughts (may not be said aloud).', '**Does**: actions and behaviour observed.', '**Feels**: emotions: worries, frustrations, excitement.', 'Extended versions add **Sees** and **Hears** (environment and influences), and **Pains** (fears, obstacles) and **Gains** (wants, measures of success).'] },
      { h: 'Example: a day-scholar engineering student' },
      { table: { head: ['Says', 'Thinks'], rows: [['"I don\'t mind the bus."', '"I waste 2 hours daily commuting."'], ['**Does**', '**Feels**'], ['Leaves at 6:30 am, tries to study on the bus, skips breakfast', 'Tired, stressed before exams, left out of evening group study']] } },
      '**Pains**: long commute, no quiet time, misses hostel study groups. **Gains**: more study time, less fatigue, feeling included.',
      { h: 'Using it' },
      'Contradictions between quadrants reveal insights: the student *says* "I don\'t mind" but *feels* stressed. Need: *day-scholars need to use commute time productively and stay connected to study groups.*',
      { h: 'Steps' },
      { steps: ['Pick one user (or persona) and a goal.', 'Draw the quadrants on a board.', 'Fill each with sticky notes from research.', 'Look for patterns, contradictions and surprises.', 'Write the insights and needs, and feed them into the POV.'] },
    ],
    sources: [`${U2} slides 38–40`, `${U3}`],
  },

  'pdt-pred-affinity': {
    blocks: [
      'An **affinity diagram** organises a large number of observations into **groups based on their natural relationships**, so patterns and themes emerge. In your notes it helps **form the persona hypothesis** (step 2), and Unit II needs finding uses the same idea: **one data per post-it**, then **cluster common patterns** into usable data clusters.',
      { img: 'affinity' },
      { h: 'How to build one' },
      { steps: ['Write **each observation on its own sticky note** (one data per post-it).', 'Share them and put them on a wall.', '**Cluster** notes with common patterns or consistent issues.', 'Discuss each cluster in depth; keep asking **why** to uncover insights.', 'Give each group a **header** (theme).', 'Turn themes into **insights and needs** for the persona and problem statement.'] },
      { h: 'Example: library usage survey' },
      { table: { head: ['Theme (header)', 'Notes'], rows: [['Space', '“No free seats at 4 pm”, “Too noisy near the door”'], ['Timings', '“Closes before evening classes end”, “Closed on Sundays”'], ['Resources', '“Only 2 copies of the OS textbook”, “Old editions”'], ['Digital access', '“Cannot find e-books”, “Slow Wi-Fi”']] } },
      'Insight: students need quiet study space and resources in the evening, when the library is closed or full.',
      { gap: 'Standard detail not in your notes: the **KJ method** sorts notes **silently** first, then the team discusses, merges and links groups. Benefits: handles messy qualitative data, involves everyone, reveals hidden patterns, builds consensus.' },
    ],
    sources: [`${U3} slide 33 (persona step 2)`, 'FDT Unit-2 Empathy Phase.pptx (needs finding)'],
  },

  'pdt-model-persona': {
    blocks: [
      { h: 'Persona: "Ananya, the busy online learner"' },
      { table: { head: ['Field', 'Details'], rows: [['Name, age', 'Ananya, 20, B.E. 3rd year (CSE), day-scholar'], ['Background', 'Commutes 1.5 hours each way; uses a mid-range phone; data pack 1.5 GB/day'], ['Goals', 'Revise lectures before exams; finish assignments on time; learn coding beyond the syllabus'], ['Frustrations', 'Videos buffer on the bus; long 1-hour lectures; cannot find the right part of a recording; notifications from too many groups'], ['Behaviour', 'Studies in short bursts while commuting; watches at 1.5× speed; prefers PDFs offline'], ['Quote', '"I have time on the bus, but the app doesn\'t work there."']] } },
      { h: 'How it is applied in design' },
      { ul: ['**Define**: "Commuting students need to study in short offline sessions because network and time are unreliable on the move."', '**Ideate**: offline downloads, 10-minute lecture chunks with chapters, low-data mode, audio-only option, quiz cards.', '**Prioritise**: features that help Ananya (offline, short chunks) come before nice-to-haves (social leaderboards).', '**Test**: recruit real users who match Ananya and test the prototype on a bus ride.'] },
      'The persona keeps the team focused on a real type of user instead of an imagined "average student".',
    ],
    sources: [`${U3} slides 16–37`],
  },

  'pdt-model-lab': {
    blocks: [
      { h: 'Define phase applied: laboratory equipment maintenance' },
      { steps: [
        '**Review empathy findings**: interviews with students, lab assistants and faculty; observation of labs. Notes: "probes left on benches", "students do not know how to switch off the oscilloscope", "no checklist", "fault noticed only next week", "students fear being blamed".',
        '**Affinity diagram** themes: lack of instructions, no accountability, time pressure at the end of lab, fear of blame, no reporting system.',
        '**Empathy map** of a student: *says* "I didn\'t break it"; *thinks* "I don\'t know the right way to shut it down"; *does* rushes out when the bell rings; *feels* anxious about fines.',
        '**Insight**: students are willing to care for equipment but lack simple guidance and a blame-free way to report problems, and the last 5 minutes are rushed.',
        '**Problem statement (POV)**: "Engineering students need a quick, clear way to shut down, store and report issues with lab equipment at the end of a session, because they are unsure of the correct procedure and fear blame, so faults go unreported and equipment deteriorates."',
        '**How-might-we questions**: HMW make the correct shutdown obvious at each bench? HMW make reporting a fault quick and blame-free? HMW reserve time at the end of each lab for put-away?',
      ] },
      'This statement is human-centred, states a need (not a solution) and allows many ideas: QR-code checklists, colour-coded storage, a 5-minute put-away bell, anonymous fault reporting.',
    ],
    sources: [`${U3} slides 13–15`],
  },
}
