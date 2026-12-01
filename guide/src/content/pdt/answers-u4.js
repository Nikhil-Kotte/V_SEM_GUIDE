// PDT Unit IV (ideation) model answers. Keyed by PYQ id.
const I = 'DT Unit-3 Ideate(New).pdf'

export default {
  'pdt-methods': {
    blocks: [
      'Ideation methods in the notes other than brainstorming:',
      { ul: ['**SCAMPER**: Substitute, Combine, Adapt, Modify/magnify/minify, Put to other uses, Eliminate, Rearrange/reverse (Eberle’s checklist).', '**Storyboarding**: a visual representation of the user’s journey (scenario, visuals, captions).', '**Bingo selection**: pick ideas for physical, digital and experience prototypes.', '**Post-it (dot) voting**: 3–4 votes each to shortlist ideas.', '**Six Thinking Hats**: look at an idea from six perspectives (de Bono, 1985).', '**Mind mapping**: radiate ideas from a central theme.'] },
      { gap: 'Others named in textbooks: brainwriting (6-3-5), worst possible idea, Crazy 8s, analogies, bodystorming/role-play, doodling.' },
    ],
    sources: [`${I} pages 6–21`],
  },

  'pdt-brainstorming': {
    blocks: [
      '**Brainstorming**, developed by **Alex Osborn** to stimulate creative magazine advertisements, is the **most common method design teams use to generate ideas**. It is a **carefully orchestrated process** that uses the broad experience and knowledge of a group; a well-done session is an **enthusiastic session of rapid, free-flowing ideas**.',
      { h: 'How to use it for effective ideation (notes)' },
      { steps: [
        '**Carefully define the problem** at the start.',
        'Allow a **short period for individuals to think quietly** before the group process.',
        'Share ideas rapidly; participants react by recalling their own thoughts and **piggy-back (scaffold)** on others’ ideas, a sign of a well-functioning session.',
        'Get **at least 30 to 40 ideas**: the first 10 or so are rarely the freshest.',
        'When ideas slow down, apply the **SCAMPER** checklist question by question.',
        '**Evaluate at a meeting on a day soon after**: no fear of criticism during the session, plus **incubation** time for more ideas and reflection.',
        'At evaluation, **add new ideas** realised after incubation, evaluate each one, convert wild ideas into realistic solutions, and converge (bingo selection, post-it voting).',
      ] },
      { img: 'pdt-i7' },
      { h: 'Why it works' },
      'It uses the **broad experience and knowledge** of a group, ideas trigger more ideas, a large number of ideas includes some creative ones, and incubation improves evaluation.',
      { gap: [
        '**Rules for an effective session (IDEO / d.school)**, often expected in answers:',
        { ol: ['**Defer judgement.**', '**Encourage wild ideas.**', '**Build on the ideas of others** (“yes, and…”).', '**Stay focused on the topic.**', '**One conversation at a time.**', '**Be visual.**', '**Go for quantity.**'] },
      ] },
      { h: 'Example' },
      'Reduce lunch queues in the canteen → pre-order app, more counters, grab-and-go packs, staggered breaks, vending machines, token system, food trucks at the hostel gate…',
    ],
    sources: [`${I} pages 6–7`],
  },

  'pdt-six-hats': {
    blocks: [
      '**Six Thinking Hats**, developed by **Edward de Bono (1985)**, helps explore the potential of an idea and decide **whether to proceed with it**. It explains **six thinking styles**, each a **different coloured hat** and perspective; the whole group wears the same hat at the same time, so the team is more productive and focused.',
      { img: 'six-hats' },
      { table: { head: ['Hat', 'Thinking', 'Typical questions'], rows: [
        ['**White**', 'Data, facts, figures: neutral, unbiased (“let the facts do the talking”)', 'What information do we have? What is missing? How do we get it? Is it valid?'],
        ['**Yellow**', 'Optimism: logical positive assessment, benefits, opportunities', 'How and why will this idea work? What are the benefits? How will it help users?'],
        ['**Black**', 'Caution and risks: warnings, weak points, worst case', 'What are the risks? Why might it not work? What are the weaknesses?'],
        ['**Red**', 'Emotions and feelings: intuition, gut reaction', 'How am I reacting? How do users feel? What is my gut telling me?'],
        ['**Green**', 'Ideas: creativity, possibilities, alternatives', 'What is possible? What is an alternative? Can we combine these?'],
        ['**Blue**', 'Control: process, organising, summarising; worn by the facilitator, first and last', 'Opening: Why are we here? What do we want to achieve? Closing: What did we achieve? Where next?'],
      ] } },
      { h: 'How it helps ideation' },
      { ul: ['**Separates thinking modes**: creativity (green) is not killed by early criticism (black).', '**Covers all perspectives** systematically: facts, emotions, risks, benefits, alternatives.', '**Reduces conflict and ego**: people criticise as a role, not personally.', '**Includes everyone**, also quieter members.', '**Saves time**: meetings are focused and structured.', 'Helps **evaluate and improve** ideas before prototyping.'] },
      { h: 'Applied: "How to improve campus security"' },
      { table: { head: ['Hat', 'Discussion'], rows: [
        ['Blue (start)', 'Goal: shortlist two measures to pilot this semester; order: white, red, green, yellow, black, blue'],
        ['White', 'Two bike thefts and one laptop theft last semester; 3 gates, 18 CCTV cameras (6 not working), 4 guards per shift; poor lighting on the hostel road'],
        ['Red', 'Students feel unsafe on the hostel road at night; parents are worried; guards feel overworked'],
        ['Green', 'QR/ID-card gate entry, motion-sensor lights, SOS button in the college app, student volunteer patrols, visitor pre-registration, bike-lock stands near CCTV'],
        ['Yellow', 'QR entry is cheap and logs visitors; lights reduce dark spots; the SOS button gives quick help'],
        ['Black', 'Cost of cameras, privacy concerns, queues at gates during rush hour, app adoption'],
        ['Blue (end)', 'Pilot QR entry at the main gate and motion lights on the hostel road for one month; measure incidents and feedback; review'],
      ] } },
    ],
    sources: [`${I} pages 15–18`],
  },

  'pdt-games': {
    blocks: [
      '**Ideation games** are structured, playful exercises that help teams generate and select ideas; rules, time limits and points lower inhibition and make everyone participate. Your notes describe **bingo selection** with **post-it voting**, and Unit II uses the **Marshmallow Challenge** to prepare a team for ideation.',
      { ol: [
        '**Bingo selection** (notes): when a critical mass of ideas is reached, split ideas by form factor (**physical, digital and experience prototypes**) and choose one or two for each.',
        '**Post-it (dot) voting** (notes): write chosen ideas on post-its; each participant gets **3–4 votes** and dots favourites; colours can mark likes and dislikes, so everyone has an equal say.',
        '**Marshmallow Challenge** (Unit II): teams of four build the tallest standing structure from 20 spaghetti sticks, string and tape with a marshmallow on top in 18 minutes, then debrief on teamwork.',
      ] },
      { gap: [
        { ol: [
          '**Worst Possible Idea (reverse brainstorming)**: suggest the worst ideas on purpose, then reverse them into good ones.',
          '**Crazy 8s**: sketch 8 different ideas in 8 minutes.',
          '**Brainwriting 6-3-5**: 6 people write 3 ideas in 5 minutes, then pass the sheet.',
          '**SCAMPER card game**: draw a SCAMPER card and apply it to the product.',
          '**Role-storming**: brainstorm as someone else.',
        ] },
        'Common games from Gamestorming, not described in your notes.',
      ] },
      'Games are used in the divergent phase to warm up and generate ideas, and in the convergent phase to select them.',
    ],
    sources: [`${I} pages 14–15 (bingo selection)`, 'FDT Unit-2 Empathy Phase.pptx (Marshmallow Challenge)', 'Gamestorming (Gray, Brown, Macanufo)'],
  },

  'pdt-mind-maps': {
    blocks: [
      'A **mind map** is a **growing diagram of keywords, phrases, concepts, facts and figures working outward in all directions from a central theme or main idea**. By writing key ideas in your own words and looking for connections, you map knowledge so you understand and retain it better.',
      { img: 'pdt-i21' },
      { h: 'Importance (uses and benefits)' },
      { ul: ['Gives an **overview of a large subject** in a concise form.', 'Encourages you to see the **bigger picture and creative pathways**.', 'Shows **links and relationships** between main ideas.', '**Brainstorming** all you know about a question.', '**Taking notes** and listening for key points.', '**Organising ideas** on a single page and **planning** (e.g. an essay).', '**Reviewing** for a test or examination.'] },
      { img: 'pdt-i20b' },
      { h: 'Guidelines (procedure)' },
      { img: 'pdt-i20a' },
      { ol: ['Place the **central theme** in the centre; use **landscape** orientation.', 'Use **lines, arrows, speech bubbles, branches and colours** to show connections.', '**Avoid an artistic masterpiece**: draw quickly without pausing or editing; consider every possibility.', '**Colour-code** consistently (e.g. blue = must include, black = good ideas, red = to research).', '**Leave space** to keep adding; use A3 if needed.'] },
    ],
    sources: [`${I} pages 19–21`],
  },

  'pdt-mind-doodle': {
    blocks: [
      { table: { head: ['Basis', 'Mind map', 'Doodling'], rows: [
        ['What it is', 'Radial diagram of keywords branching from a central idea', 'Free, spontaneous sketching of shapes, figures and scenes'],
        ['Structure', '**Structured**, hierarchical: centre → branches → sub-branches', '**Unstructured**, free-form'],
        ['Content', 'Mostly **words** (keywords) with some images', 'Mostly **drawings**, few words'],
        ['Thinking style', 'Associative and **organising**: expands and connects ideas logically', '**Visual and intuitive**: lets the subconscious produce images and metaphors'],
        ['Purpose in ideation', 'Explore the problem space; generate and organise many related ideas; plan', 'Spark new ideas, visualise concepts, stay focused, express ideas that are hard to say in words'],
        ['Output', 'A map of themes and ideas', 'Rough sketches that can become concept or storyboard drafts'],
        ['Best for', 'Breaking a topic into parts; seeing connections; team overview', 'Early, individual creative exploration; communicating concepts quickly'],
        ['Skill needed', 'None special', 'None: stick figures are enough'],
      ] } },
      { h: 'Using them together' },
      'Start with a **mind map** to explore "HMW make the commute productive?" (branches: audio, offline, groups, comfort), then **doodle** concepts on the most promising branch (a student listening to a 10-minute audio lecture on the bus). The mind map organises; the doodles make ideas tangible.',
    ],
    sources: [`${I} pages 19–21`, 'Sunni Brown, The Doodle Revolution'],
  },

  'pdt-pred-ideation': {
    blocks: [
      '**Ideation** is the third component of design thinking, the most interesting and perhaps the most rigorous: a design thinker **brings to the table as many ideas as possible**, without checking whether they are possible, feasible or viable. Teams use boards, sticky notes, sketching, chart papers and mind maps, and **build on each other’s ideas**.',
      { img: 'pdt-i2' },
      { h: 'Thinking skills used' },
      { ul: ['**Divergent** (Guilford, 1956): many ideas when there is no single correct answer.', '**Convergent** (Guilford, 1956): the best answer by memory, resources and logic (speed, accuracy, logic).', '**Critical**: deduction, induction, abduction.', '**Creative**: unusual, unconventional ways.'] },
      { h: 'Need and uses' },
      { ul: ['Move beyond the first, obvious idea: the knowledge-transfer case lists five ideas before choosing the classroom option.', 'Bring all solutions to the table and build on others’ ideas.', 'Generate ideas for products, services, processes and experiences (Twitter’s MVP is divergent thinking in action).', 'Choose concepts to prototype (bingo selection, post-it voting).'] },
      { img: 'pdt-i6' },
      'Methods: brainstorming with SCAMPER, storyboarding, bingo selection, Six Thinking Hats, mind mapping.',
    ],
    sources: [`${I} pages 1–7`],
  },

  'pdt-pred-doodling': {
    blocks: [
      '**Doodling** is making quick, spontaneous drawings (shapes, stick figures, arrows, symbols) while thinking. In design thinking it is a tool for **visual thinking** and creative ideation.',
      { h: 'How it helps express creative ideas' },
      { ul: ['**Activates visual and spatial thinking**, connecting ideas that words alone miss.', '**Improves focus and memory**: research shows doodlers recall more of what they heard.', '**Makes abstract ideas concrete**: a rough sketch of a product or an interaction communicates instantly.', '**Lowers the barrier to share ideas**: no artistic skill needed; stick figures are enough.', '**Sparks new ideas**: drawing one thing suggests another (metaphors, combinations).', '**Leads to storyboards and prototypes**: doodles become frames of a storyboard or a paper prototype.', '**Helps teams align**: everyone sees the same picture.'] },
      { h: 'Tips' },
      'Use simple shapes (circle, square, triangle, line); combine them into people and objects; add arrows and short labels; doodle the user in context; don\'t erase, keep going.',
      'Example: doodling a student on a crowded bus with headphones and a phone leads to the idea of 10-minute audio lectures.',
    ],
    sources: [`${I}`, 'Sunni Brown, The Doodle Revolution'],
  },
}
