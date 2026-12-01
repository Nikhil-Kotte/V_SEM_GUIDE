// Principles of Design Thinking: a 2-mark question bank for each unit, with full-mark answers.
//   from:  the question this was asked as (class-test questions are shown first); omitted for likely questions.
//   q:     the question as it would be set for 2 marks.
//   a:     the answer: a definition plus the points an examiner looks for (content blocks).
export default [
  {
    unit: 'I',
    items: [
      { id: 'p1-out-of-box', from: 'pdt-mid-out-of-box', q: 'What is meant by out-of-the-box thinking?', a: [
        '**Out-of-the-box thinking** is another name for **lateral thinking**: solving problems through an **indirect and creative approach**, deliberately avoiding the obvious options and the usual assumptions, using reasoning not obtainable by step-by-step logic.',
        'Example: Netflix pivoting from video rentals to internet subscriptions; the nine-dots puzzle solved by drawing outside the square.',
      ] },
      { id: 'p1-lateral', from: 'pdt-lateral', q: "What is 'lateral thinking'?", a: [
        'The ability to think of **creative solutions not readily available through deductive reasoning or straightforward logic**; first defined by **Edward de Bono in 1967**. It uses **both logic and imagination** and deliberately avoids the obvious options. Example: to improve retention, understand what motivates employees (mission, volunteer hours) instead of just adding perks.',
      ] },
      { id: 'p1-applications', from: 'pdt-dt-applications', q: 'Give two examples of applications of design thinking in engineered products or services.', a: [
        { ul: ['**Procter & Gamble’s Swiffer** (product development) and **AARP’s LifeTuner.org** (service development).', '**Naandi Foundation, Hyderabad**: a wheeled trolley to carry heavy water cans from the community water plant.', '(Also: the **Embrace infant warmer**; the Venice Family Clinic low-cost children’s clinic.)'] },
      ] },
      { id: 'p1-dt', q: 'Define design thinking.', a: [
        'Design thinking is a **blend of logic, imagination, systematic reasoning and intuition** to solve clients’ problems with desirable outcomes: **a flexible and systematic way of problem solving**. It is both an **ideology and a process**, highly **user-centric** and **solution-based**.',
      ] },
      { id: 'p1-stages', q: 'List the five stages of design thinking.', a: [
        { flow: ['Empathize', 'Define', 'Ideate', 'Prototype', 'Test'] },
        'The Stanford d.school model; the stages are iterative and non-linear.',
      ] },
      { id: 'p1-linear', q: 'What is linear (vertical) thinking?', a: [
        '**Linear thinking** focuses on **logical and deductive reasoning**, going from one step to the next; it is also called convergent, critical, vertical or analytical thinking and aims at the single, well-established answer. Example: following a recipe or solving a maths problem.',
      ] },
      { id: 'p1-converge', q: 'Differentiate convergent and divergent thinking.', a: [
        '**Divergent thinking** (imagination; creative/horizontal) explores **many possible solutions** in a free-flowing way. **Convergent thinking** (logic; linear/critical) goes through the possibilities and comes up with the **best solution**. Design thinking diverges (Empathize, Ideate) and converges (Define, Prototype, Test).',
      ] },
      { id: 'p1-science-eng', q: 'Differentiate science and engineering.', a: [
        '**Science** seeks to **understand how the natural world works** (discovers knowledge). **Engineering** **applies scientific knowledge to design and build solutions**, e.g. virology research (science) → vaccine manufacturing and cold chains (engineering).',
      ] },
      { id: 'p1-why-dt', q: 'Why is design thinking important?', a: [
        { ul: ['**For companies to innovate** (3M, Apple).', '**For society to solve human problems** (crowded stations, traffic jams).', '**For individuals to compete** in careers and business.', 'It keeps solutions **desirable, feasible and viable**.'] },
      ] },
      { id: 'p1-iterative', q: 'Why is design thinking called iterative?', a: [
        'Because phases are **repeated backwards and forwards** until each facet is clear: test results redefine the problem, prototypes spark new ideas, and if the end user does not approve the solution, **the entire process is iterated**.',
      ] },
      { id: 'p1-bias', q: 'Differentiate problem-based and solution-based thinking.', a: [
        '**Problem-based thinking** is a systematic approach that **understands and defines a problem before solving it**; useful in scientific fields but can **fixate on obstacles**. **Solution-based thinking** focuses on **finding something constructive** to tackle the problem; design thinking is solution-based.',
      ] },
      { id: 'p1-thinking-types', q: 'Name the types of thinking.', a: [
        { ul: ['**Convergent** (logic: linear, vertical, critical, analytical)', '**Divergent** (imagination: creative, horizontal)', '**Lateral** (both logic and imagination)', '(Unit IV adds **critical** and **creative** thinking.)'] },
      ] },
    ],
  },
  {
    unit: 'II',
    items: [
      { id: 'p2-emp-sym', from: 'pdt-empathy-sympathy', q: 'Differentiate between empathy and sympathy.', a: [
        { table: { head: ['Empathy', 'Sympathy'], rows: [['Understanding **what others are feeling** from their perspective: “I understand”', '**Feeling sorry** for others from your own perspective'], ['Listening, understanding and communicating that understanding (Egan, 1994)', 'Keeps a distance'], ['“It sounds hard; tell me more.”', '“I feel so sorry for you.”']] } },
      ] },
      { id: 'p2-empathy', from: 'pdt-define-empathy', q: "Define 'empathy' in the context of design thinking.", a: [
        '“Empathy involves **listening to others, understanding them and communicating this understanding** to others” (**Egan, 1994**). In design thinking, Empathize is a mechanism to **understand and share the feelings of users** and **uncover their deep insights and needs**: “Don’t jump to solutions. Start with empathy.”',
      ] },
      { id: 'p2-beginner', q: "What is a beginner's mindset?", a: [
        'One of the skills of empathy: approaching users **as if seeing the situation for the first time**, setting aside assumptions and expertise, staying **curious** (asking What-How-Why) and **open-minded**, so real needs are noticed. You are not the user.',
      ] },
      { id: 'p2-immersion', q: 'What is immersion in design thinking?', a: [
        'Entering the users’ world to experience it first-hand through **field observation**: **shadowing** (a day in the life), **fly on the wall**, **site visits** and **bodystorming**, observing people in their natural environment with all senses.',
      ] },
      { id: 'p2-bodystorming', q: 'What is bodystorming?', a: [
        'One of the four **methods of field observation**: designers **physically act out a situation or use a product in a real or simulated environment** with simple props, to experience it as users would and spot problems early.',
      ] },
      { id: 'p2-observe', q: 'What are the four methods and tools of the Empathize phase?', a: [
        { ul: ['**Field observation** (POEMS)', '**Deep user interview** (empathy map and journey map)', '**Needs finding** (SAM and SPICE)', '**Persona development** (persona canvas)'] },
      ] },
      { id: 'p2-outputs', q: 'List the outputs of the empathize phase.', a: [
        { ul: ['POEMS observation records and photos', 'User interview notes and de-brief templates', 'Empathy map and journey map', 'Usable data clusters, user insights and need statements', 'Personas (persona canvas)'] },
      ] },
      { id: 'p2-latent', q: 'What does POEMS stand for?', a: [
        '**P**eople, **O**bjects, **E**nvironment, **M**essages & media, **S**ervices: a framework to **structure, guide and record field observations**. Its outcome: context, insights, challenges, opportunities and perspectives.',
      ] },
      { id: 'p2-interview', q: 'What are the five main activities of a deep user interview?', a: [
        '**Ask** (open-ended probing questions), **Listen** (for deeper meaning), **Observe** (with all senses), **Sense** (make inferences) and **Record** (everything verbatim).',
      ] },
      { id: 'p2-journey', q: 'What is a user journey map?', a: [
        'A map of the user’s path from **beginning to end** through **touch-points**; combined with the empathy map it asks what the user sees, says and does, hears, thinks and feels, and their gains and pains at each touch-point, to generate deep interview questions.',
      ] },
      { id: 'p2-user', q: 'Why is understanding user needs important in design?', a: [
        'Designing for “averages” fails (no US Air Force pilot fit the average cockpit) and products without empathy fail (Google Glass). Understanding needs lets designers uncover **latent needs and emotions** and make solutions **desirable, feasible and viable** (Embrace Warmer).',
      ] },
      { id: 'p2-empathy-steps', q: 'What is SPICE in needs finding?', a: [
        'A framework for deep user needs: **S**ocial (relationships), **P**hysical (functional, practical), **I**dentity (how they define themselves), **C**ommunication (information) and **E**motional (psychological) needs.',
      ] },
    ],
  },
  {
    unit: 'III',
    items: [
      { id: 'p3-hmw', from: 'pdt-m01', q: 'What are "How Might We" (HMW) questions in design thinking?', a: [
        'Questions starting “**How might we…?**” that reframe the problem statement into open prompts for ideation: **how** assumes a solution exists, **might** allows any idea, **we** makes it collaborative. E.g. “How might we get students their lunch in under 10 minutes?” (Not in your slides; standard d.school practice.)',
      ] },
      { id: 'p3-persona-role', from: 'pdt-persona-role', q: 'What is the role of a persona in the design thinking process?', a: [
        'Personas help designers, developers and stakeholders **understand user needs, behaviours, goals and pain points**, support **informed decisions**, and show **what the user will use the product for and in what context**; they gain value through scenarios.',
      ] },
      { id: 'p3-ps', from: 'pdt-ps-what', q: "What is meant by 'problem statement' in the define phase?", a: [
        'A problem statement identifies the **gap between the current state (problem) and the desired state (goal)**. As a **point-of-view (POV)** statement it frames the user’s need in a way that is **actionable for designers**, keeping the focus on the user.',
      ] },
      { id: 'p3-define', q: 'What is the Define phase?', a: [
        'The **convergent phase** where informed decisions are made from the Empathize insights: designers **analyse and synthesise** the observations to define the core problem as a **meaningful and actionable problem statement**.',
      ] },
      { id: 'p3-pov', q: 'What is a Point of View (POV) statement? Give the format.', a: [
        'A problem statement that frames the user’s need in an actionable, user-focused way. Format: **[User] needs [need] because [insight]**. E.g. “College students need a faster and more efficient canteen service because they have limited lunch break time and face long waiting times.”',
      ] },
      { id: 'p3-affinity', q: 'What is affinity mapping?', a: [
        'Writing each observation on its own sticky note and **clustering related notes into themes** to reveal patterns; the slides use affinity diagrams (with empathy maps) to **form the persona hypothesis**.',
      ] },
      { id: 'p3-empathy-map', q: 'What are the four components of an empathy map?', a: [
        '**Says** (what the user says), **Thinks** (what they think but may not say), **Does** (observed actions), **Feels** (emotions); extended with Sees, Hears, Pains and Gains.',
      ] },
      { id: 'p3-analysis-synthesis', q: 'Differentiate analysis and synthesis.', a: [
        '**Analysis** breaks a whole into parts (“pulling apart”), giving insight into the what, why, where, how and who. **Synthesis** combines parts into a coherent whole (“putting together”), inferring new, meaningful relationships for decisions.',
      ] },
      { id: 'p3-why-how', q: 'What are the Five Whys?', a: [
        'A technique developed by **Toyota** to refine problem statements and find **root causes** by asking “why” repeatedly. A stopped machine → overheating → lubricant not circulating → clogged pump → faulty filter → no regular maintenance; solution: a preventive maintenance schedule.',
      ] },
      { id: 'p3-persona-types', q: 'List the four perspectives of personas.', a: [
        '**Goal-directed** (what users want to accomplish), **role-based** (their role in the environment), **engaging** (emotions, behaviours, motivations) and **fictional** (hypothetical, based on assumptions, used early).',
      ] },
      { id: 'p3-good-ps', q: 'List two characteristics of a good problem statement.', a: [
        { ul: ['**Focus on the user**, not on “we need to…” or product specifications.', '**Keep it broad**: no specific solutions or technical requirements.', '**Make it manageable**: don’t address too many needs in one statement.'] },
      ] },
    ],
  },
  {
    unit: 'IV',
    items: [
      { id: 'p4-doodling', from: 'pdt-m02', q: 'What is the use of doodling in expressing creative ideas?', a: [
        'Quick, rough drawings make ideas **visible faster than words**, **spark new ideas**, need **no art skill** (stick figures are fine, as in storyboards) and grow into **storyboards and prototypes**.',
      ] },
      { id: 'p4-methods', from: 'pdt-methods', q: 'Name ideation methods other than brainstorming.', a: [
        '**SCAMPER**, **storyboarding**, **bingo selection** with **post-it voting**, **Six Thinking Hats** and **mind mapping**.',
      ] },
      { id: 'p4-ideation', q: 'What is ideation?', a: [
        'The third component of design thinking, in which a design thinker **brings to the table as many ideas as possible**, without checking whether they are possible, feasible or viable, and builds on others’ ideas.',
      ] },
      { id: 'p4-brainstorm', q: 'What is brainstorming?', a: [
        'The most common ideation method, developed by **Alex Osborn**: a **carefully orchestrated** group session of **rapid, free-flowing ideas** that build on each other (piggy-backing); aim for 30–40 ideas and evaluate them the next day.',
      ] },
      { id: 'p4-rules', q: 'List four guidelines for a good brainstorming session.', a: [
        { ul: ['Define the problem carefully at the start.', 'Allow a short quiet period for individual thinking.', 'Piggy-back on others’ ideas; get at least 30–40 ideas.', 'Evaluate on a later day after incubation; use SCAMPER when ideas dry up.'] },
      ] },
      { id: 'p4-hats', q: 'Name the Six Thinking Hats and their roles.', a: [
        '**White** (data, facts), **Yellow** (optimism, benefits), **Black** (caution, risks), **Red** (emotions, feelings), **Green** (creativity, ideas), **Blue** (control of the process, first and last hat). Edward de Bono, 1985.',
      ] },
      { id: 'p4-mindmap', q: 'What is a mind map?', a: [
        'A **growing diagram of keywords, phrases, concepts, facts and figures** working outward in all directions from a **central theme**; it gives an overview of a large topic on one page and shows links between ideas.',
      ] },
      { id: 'p4-scamper', q: 'Expand SCAMPER.', a: [
        '**S**ubstitute, **C**ombine, **A**dapt, **M**odify/magnify/minify, **P**ut to other uses, **E**liminate, **R**earrange/reverse: Eberle’s brainstorming checklist, used when the flow of ideas falls off.',
      ] },
      { id: 'p4-games', q: 'What is bingo selection?', a: [
        'A convergent technique: when enough ideas exist, participants **split ideas by form factor (physical, digital and experience prototypes)** and choose one or two for each; large teams combine it with **post-it (dot) voting**.',
      ] },
      { id: 'p4-mind-vs-doodle', q: 'What are the three components of a storyboard?', a: [
        'A **scenario** (user story with the persona), **visuals** (each step as a sketch, illustration or photo) and **captions** (actions, environment, emotional state; at most two bullet points).',
      ] },
      { id: 'p4-diverge', q: 'Differentiate deduction, induction and abduction.', a: [
        '**Deduction**: conclusion from the facts at hand (positive blood test → virus). **Induction**: conclusion from a pattern (fever and cough → probably flu). **Abduction**: most likely conclusion from little knowledge (cat on the roof probably climbed the tree).',
      ] },
    ],
  },
  {
    unit: 'V',
    items: [
      { id: 'p5-iteration', from: 'pdt-m03', q: 'State the significance of the Iteration phase in the design thinking process.', a: [
        'Iteration repeats operations until a result is achieved, giving **continual refinement**: “**fail frequently, fail fast**” (David Kelley). It turns failures into learning, gets requirements right, brings prototypes closer to the product, and avoids costly development rework.',
      ] },
      { id: 'p5-proto-importance', from: 'pdt-proto-importance', q: 'List two reasons why prototyping is important.', a: [
        { ol: ['Creating a model **develops the idea into a coherent solution**.', 'It gets **feedback through testing** early and cheaply (find design issues early, compare variations).'] },
      ] },
      { id: 'p5-prototype', q: 'What is a prototype?', a: [
        'A model that takes the best ideas to a higher resolution: a **solution or deliverable** (paper model, storyboard, wireframe, cardboard box, app, strategy or experience) used to visualise and test the idea quickly; ideally **cheap, fast and easy**.',
      ] },
      { id: 'p5-fidelity', q: 'Differentiate low-fidelity and high-fidelity prototypes.', a: [
        '**Low fidelity** (paper prototypes, sketches, storyboards, wireframes): cheap and fast, tests core concepts and flow. **High fidelity** (coded app, polished smart object): final medium and real content, tests fine details, but costly and users may comment only on polish.',
      ] },
      { id: 'p5-dfv', q: 'Explain desirable, feasible and viable.', a: [
        '**Desirability**: what do people desire? **Feasibility**: is it technically possible to build? **Viability**: can the company profit from it? Teams begin with desirability, then bring in the other two lenses.',
      ] },
      { id: 'p5-value-prop', q: 'What is Guy Kawasaki’s 10/20/30 rule?', a: [
        'A pitching rule: **no more than 10 slides**, **no more than 20 minutes**, and **no text smaller than 30-point font**, so the presentation is concise, legible and leaves time for discussion.',
      ] },
      { id: 'p5-test', q: 'Why is testing necessary in design thinking?', a: [
        { ul: ['To **validate and iterate** quickly.', 'To **match the expectations** of end users.', 'To **evaluate feedback**.', 'To **communicate results** to end users.'] },
      ] },
      { id: 'p5-storytelling', q: 'How do you create a pitch?', a: [
        'State the **essence** (context, main thrust, why it is different, call to action) in **under a minute**; keep it **clear**; put the story into a **format** (pamphlet, website, presentation); and tell stories of **varying length for different audiences**.',
      ] },
      { id: 'p5-user-test', q: 'Name the user-testing methods.', a: [
        '**Concept testing**, **A/B testing**, **usability testing**, **first-click testing** and **tree testing**.',
      ] },
      { id: 'p5-guidelines', q: 'State two guidelines for prototyping.', a: [
        { ul: ['Keep it **cheap, fast and easy**.', '**Start at low fidelity** and raise it as assumptions are tested.'] },
      ] },
      { id: 'p5-proto-types', q: 'Name the types of prototypes.', a: [
        '**Physical**, **analytical**, **comprehensive** and **focused** prototypes; by fidelity: **low, mid and high**.',
      ] },
    ],
  },
]
