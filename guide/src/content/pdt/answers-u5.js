// PDT Unit V (prototyping, testing, iterate) model answers. Keyed by PYQ id.
const P = 'DT UNIT-4 Final.pdf'
const F = 'DT Unit-5 FINAL.pdf'

export default {
  'pdt-proto-importance': {
    blocks: [
      { ol: ['**To develop the idea into a coherent solution**: the act of creating a model is a tool for innovation (and often for funding).', '**To get feedback through testing and critical evaluation**, early and cheaply, before the product is rolled out.'] },
      'Other uses (notes): find design issues early, iterate quickly, compare variations, gather feedback, present ideas, encourage collaboration. The **Microsoft Zune** failed partly because it was launched without adequate prototyping or testing.',
    ],
    sources: [`${P} pages 1–2`],
  },

  'pdt-value-prop': {
    blocks: [
      'In your notes, a pitch starts by articulating the **essence** of the product: its context, main thrust, **why it is different** and the call to action, in under a minute. That is the value proposition. The rest of this answer is standard coverage.',
      'A **value proposition** is a clear statement of the **benefit** a product or service gives a **specific customer**, the **problem it solves**, and **why it is better** than the alternatives. It answers the customer\'s question "Why should I choose this?"',
      { img: 'value-prop' },
      { h: 'Guidelines for crafting a good value proposition' },
      { ol: [
        '**Know the customer**: use the value proposition canvas: the customer\'s **jobs** (what they try to do), **pains** (frustrations, risks) and **gains** (desired outcomes).',
        '**Match the offer to them**: show which **pain relievers** and **gain creators** the product provides.',
        '**Lead with the single most important benefit**, not a list of features.',
        '**Be specific and measurable**: "Delivery in 10 minutes" beats "fast delivery".',
        '**Show differentiation**: why it is better than competitors or the current way.',
        '**Use the customer\'s language**: simple, jargon-free, understandable in about 5 seconds.',
        '**Keep it concise**: headline + sub-headline + 3 bullet points + a visual.',
        '**Be credible**: back claims with proof (ratings, numbers, testimonials).',
        '**Test and refine** it with real users (A/B tests of messages).',
      ] },
      { formula: 'For [target customer] who [need], [product] is a [category] that [key benefit]. Unlike [alternative], it [differentiator].' },
      { h: 'Example' },
      'For **college students who are short on time**, **CanteenGo** is a **pre-order app** that **gets your lunch ready in 10 minutes without queuing**. Unlike standing in line, you **order from class and just pick up**.',
    ],
    sources: [`${P} (pitching)`, `${F}`, 'Strategyzer value proposition canvas'],
  },

  'pdt-value-ads': {
    blocks: [
      'Example: **a food-delivery app (e.g. Swiggy/Zomato)**.',
      { h: 'Its value proposition' },
      '"Your favourite food from nearby restaurants, delivered to your door in about 30 minutes (or groceries in 10), with live tracking and easy payment."',
      { h: 'How advertisements communicate it' },
      { ul: [
        '**Dramatise the pain**: ads show a hungry person stuck at work late at night or guests arriving unexpectedly.',
        '**Show the product as the solution**: a few taps, the order is placed.',
        '**Highlight the gain** in concrete, measurable terms: "delivery in 10 minutes", "live tracking", "no minimum order".',
        '**Emotional appeal**: humour, family moments, festivals ("celebrate without cooking").',
        '**Proof and trust**: ratings, number of restaurants, safety badges (masks/contactless delivery during COVID).',
        '**Targeting**: different ads for students (offers, late-night delivery) and families (bulk orders).',
        '**Call to action and offers**: "first order free", coupon codes.',
      ] },
      { h: 'User feedback that improved the product' },
      { table: { head: ['User feedback', 'Improvement', 'New message'], rows: [
        ['"I don\'t know where my order is"', 'Live map tracking, delivery-partner contact', '"Track your order live"'],
        ['"Delivery fees are too high for frequent use"', 'Subscription (Swiggy One / Zomato Gold) with free delivery', '"Unlimited free deliveries"'],
        ['"Food arrives cold"', 'Insulated bags, faster nearby restaurants, delivery time estimates', '"Hot and fresh"'],
        ['"Hard to find healthy options"', 'Filters for veg/healthy, ratings for hygiene', '"Eat healthy"'],
        ['"Need groceries quickly"', 'Instamart / Blinkit 10-minute grocery delivery', '"Groceries in 10 minutes"'],
        ['Safety concerns (COVID)', 'Contactless delivery, temperature checks', '"Safe and contactless"'],
      ] } },
      'This shows the loop from your notes: **test with users → evaluate feedback → iterate the product → pitch / re-advertise the value proposition**.',
    ],
    sources: [`${F}`, `${P} (testing and feedback)`],
  },

  'pdt-wallet': {
    blocks: [
      'Feedback: the wallet prototype is **too bulky**. To make it more desirable, I would analyse:',
      { h: 'Factors to consider' },
      { table: { head: ['Factor', 'Questions / analysis'], rows: [
        ['**Why it feels bulky** (root cause)', 'Too many card slots? Thick leather? Coin pocket? Stitching layers? Ask "why" in follow-up interviews'],
        ['**User needs and usage**', 'What do users actually carry daily? (2–4 cards, little cash, mostly UPI) Where do they keep it: front pocket, back pocket, bag?'],
        ['**Comfort**', 'Sitting with it in a back pocket, fitting in a front pocket or slim jeans'],
        ['**Capacity vs size trade-off**', 'Which compartments can be removed or made optional (modular)?'],
        ['**Materials**', 'Thinner leather, synthetic fabric, aluminium/carbon card holders, elastic bands'],
        ['**Functionality**', 'Quick access to the most-used card, RFID blocking, phone-case wallet, AirTag slot'],
        ['**Aesthetics and identity**', 'Minimal, modern look; colour options; gender-neutral'],
        ['**Target segments**', 'Students, office-goers, travellers may need different versions'],
        ['**Feasibility and viability**', 'Can it be manufactured at the target price? Will margins still work?'],
      ] } },
      { h: 'Process (using the feedback)' },
      { steps: ['**Understand** the feedback in depth (interviews, observe users emptying their wallets).', '**Redefine**: "Daily commuters need a wallet that carries only essentials comfortably in a front pocket."', '**Ideate**: card-only slim sleeve, detachable coin pouch, elastic-band design, phone-case wallet, modular inserts.', '**Prototype** 2–3 low-fidelity versions quickly (paper, cardboard, fabric).', '**Re-test** with the same users; measure thickness, comfort, ease of access, preference.', '**Iterate** on the preferred design while checking it stays feasible and viable.'] },
      'Result: a slimmer, user-driven design that is more **desirable**, without losing **feasibility** or **viability**.',
    ],
    sources: [`${P} pages 6–11`, `${F}`],
  },

  'pdt-testing-need': {
    blocks: [
      '**Testing** is part of an **iterative phase** that provides feedback from **rigorous testing of the prototype**: its purpose is to **learn what works and what doesn’t, and then iterate**, bringing the team back to **empathy for users**. A **test** is an assessment to establish the **validity, reliability and quality of design** of a product or service; it can be as informal as showing a neighbour the prototype.',
      { h: 'Why we test prototypes (notes)' },
      { ol: ['**To validate and iterate quickly.**', '**To match the expectations of end users.**', '**To evaluate feedback.**', '**To communicate results to end users.**'] },
      { h: 'Advantages of user testing' },
      { ul: ['**Feedback** validates the designers’ efforts.', '**Next steps**: data guides improvements.', '**Benchmark** against competing products.', '**Identify missed issues** from earlier stages.', '**Online tools** allow large samples and quick analysis.'] },
      'Disadvantages: **user time commitment** and the **scope of the project** (large, diverse data).',
      { h: 'How testing is done' },
      { steps: ['Choose someone **as close to the ideal user as possible, who is not you**; test singly, in groups, or in **pairs** who discuss aloud.', 'Observe from behind or by **video**; watch micro-expressions; ask follow-up questions.', 'Afterwards, **retrace their steps** and question them.', 'Test **five users** per round (Jakob Nielsen), refine, and test five more.'] },
      'User-testing methods: **concept testing, A/B testing, usability testing, first-click testing, tree testing**.',
    ],
    sources: [`${P} pages 6–10`],
  },

  'pdt-dfv': {
    blocks: [
      'The end goal of design thinking (Unit I slides): the solution must be **desirable** (what do people desire?), **feasible** (is it technically possible?) and **viable** (can the company profit?). Teams begin with desirability. These are IDEO’s **three lenses of innovation**; a successful innovation lies where they overlap.',
      { img: 'pdt-f1' },
      { table: { head: ['Lens', 'Question', 'How it is tested', 'Example (campus food pre-order app)'], rows: [
        ['**Desirable** (human)', 'Do people **want** it? Does it meet a real need?', 'Empathy research, user testing, usage and satisfaction data', 'Students hate queues; 80% in a test said they would use it'],
        ['**Feasible** (technical)', 'Can it be **built** with available technology, skills and time?', 'Technical prototypes, expert review, pilot', 'Simple app + UPI payment API + kitchen display: buildable in 2 months'],
        ['**Viable** (business)', 'Is it **sustainable**? Do revenues cover costs; does it fit the organisation\'s strategy?', 'Business model, cost–revenue analysis, pilots', 'Small convenience fee per order + reduced canteen waste covers costs'],
      ] } },
      'A solution that is only desirable may be impossible to build or lose money; one that is feasible and viable but not desirable will not be used. Design thinking starts with **desirability** and then checks feasibility and viability.',
    ],
    sources: [`${F} page 1`, 'IDEO three lenses of innovation'],
  },

  'pdt-iterate': {
    blocks: [
      '**Iteration** is a **process of repeating a set of operations until a specific result is achieved**. Its role in human-centred design is **continual refinement and enhancement** through rapid prototyping and testing: “**Fail frequently, fail fast**” (David Kelley, IDEO).',
      { h: 'Importance of iteration in the last phase' },
      { ul: ['Failures are **learning experiences**; if everything works perfectly, little is learned.', 'It gets the **requirements right**: requirements come from watching people in their natural environment, confirmed by repeated study and testing.', 'With each cycle, tests become more **targeted**, ideas clearer, specifications better and prototypes **closer to the actual product**; then the team converges.', '**Design iteration** (expected) yields a well-tested specification and avoids **development iteration** (unexpected, costly rework).', 'The product manager decides when to stop, balancing quality with **schedule and cost**.'] },
      { h: 'Real-world example of iteration helping' },
      'A quality **software user interface** (notes): each version is reviewed and tested, then iterated, moving from low to high fidelity. Airbnb (2009) is a well-known case: founders visited hosts, saw poor listing photos, tried professional photos, saw revenue double, then scaled it.',
      { h: 'Example of lack of iteration: Microsoft Zune (notes)' },
      'Launched in 2006 under pressure, without adequate prototyping or testing; criticised as bulky, thousands froze in 2009 because of a clock software bug, and it was discontinued after 2010, needing painful, expensive rework. **Google Glass** (Unit II) likewise failed for lack of empathy-led testing.',
      { h: 'Significance of the last phase' },
      'Testing and iterating **validates the solution with users**, decides whether to refine, scale or drop it, and, once accepted, the team **pitches** a working version to stakeholders.',
    ],
    sources: [`${P} pages 2, 10–11`, 'FDT Unit-2 Empathy Phase.pptx (Google Glass)'],
  },

  'pdt-pred-proto-types': {
    blocks: [
      'A **prototype** takes the best ideas to a higher resolution by **building a model**: a paper model, storyboard, wireframe or cardboard box, or even a strategy, app, story or experience. Prototypes can be classified in two ways.',
      { h: 'Types of prototypes (by nature)' },
      { table: { head: ['Type', 'Description', 'Example'], rows: [
        ['**Physical prototypes**', 'Tangible models that people can touch and use', 'Cardboard model of a kiosk, 3-D printed phone stand'],
        ['**Analytical prototypes**', 'Non-physical mathematical or computer models to analyse behaviour', 'Simulation of traffic flow, CAD stress analysis'],
        ['**Comprehensive prototypes**', 'Implement most or all attributes: a full-scale, fully operational version', 'Version given to customers to find remaining flaws before production'],
        ['**Focused prototypes**', 'Implement one or a few attributes to answer a specific question', 'A foam model to test only grip and size'],
      ] } },
      { h: 'Fidelity' },
      { img: 'pdt-p5' },
      { table: { head: ['Fidelity', 'What', 'Pros', 'Cons'], rows: [
        ['**Low**', 'Paper prototypes, circuit building, storyboards, wireframes, mood boards, sketches, card sorting', 'Fast, cheap; tests core concepts; users focus on flow', 'Too low: users may lose the context'],
        ['**Mid**', 'Clickable prototypes, style tiles, Axure and coded prototypes', 'Balance of cost and value; tests detailed interactions; good for stakeholders', 'Takes longer than low fidelity'],
        ['**High**', 'Final medium, real content: polished smart object, coded app (CNC milling, casting, printed boards)', 'Tests fine details; sells the concept; final decisions for developers', 'Costly in time and skill; users think it is finished and comment only on polish'],
      ] } },
      { img: 'pdt-p3' },
      'Fidelity has five dimensions (visual, breadth, depth, interactivity, data model). Rule: start at **low fidelity** and raise it until most assumptions are tested.',
    ],
    sources: [`${P} pages 2–5`],
  },

  'pdt-pred-storytelling': {
    blocks: [
      'Your notes use stories in **storyboards** (a scenario, visuals and captions of the user’s journey) and in the **pitch**: articulate the essence (context, main thrust, why it is different, call to action) in under a minute, keep it clear, choose a format, and tell stories of varying length for different audiences, following Kawasaki’s **10/20/30** rule (10 slides, 20 minutes, 30-point font).',
      { gap: [
        '**Storytelling** in design thinking communicates insights, ideas and solutions through stories about real users, so people understand and feel the problem and the value of the solution.',
        { h: 'Characteristics of a good story' },
        { ul: ['**A relatable character** (the persona) with a goal.', '**A clear conflict or problem.**', '**A journey**: situation, struggle, resolution with the solution.', '**Emotion**: we remember feelings more than facts.', '**Authenticity**: based on real research and quotes.', '**Simplicity and focus**: one main message.', '**Visual, concrete details** (storyboards).', '**A takeaway / call to action.**'] },
        { h: 'Reaching users through stories' },
        { ul: ['Makes abstract ideas **concrete and memorable**.', 'Builds **empathy** for the user.', 'Helps **pitch** ideas and win support.', 'In **testing**, scenarios and storyboards let users imagine using the product.', 'In **marketing**, shows the product in the user’s life.'] },
        'Example: “Meet Ravi, a day-scholar who loses 3 hours a day on buses and cannot revise before exams. With 10-minute offline lessons he now revises on the way and passed with a distinction.”',
      ] },
    ],
    sources: [`${P} pages 11–13 (pitching)`, 'DT Unit-3 Ideate(New).pdf (storyboarding)', 'Standard textbook coverage'],
  },

  'pdt-pred-user-test': {
    blocks: [
      { h: 'Conducting a user test (notes)' },
      { steps: [
        '**Set up**: decide the specific assumption to test; prepare the prototype.',
        '**Choose testers** as close to the ideal user as possible, **who are not you**: one person if used alone, a group if used by groups, or **pairs** (one operates, one guides and interprets aloud).',
        '**Observe** from behind the tester or by **video** in another room (camera visible, procedure explained).',
        '**Watch and ask**: in person, look for micro-expressions of frustration, delight or confusion and ask follow-up questions; remotely, listen for hesitations.',
        '**Debrief**: retrace their steps, remind them of their actions, show the video if needed.',
        '**Iterate**: test **five people** (Nielsen), refine, then test five different people.',
      ] },
      { h: 'User-testing methods' },
      { table: { head: ['Method', 'What it tests'], rows: [['**Concept testing**', 'Whether users want the idea, using low-fidelity sketches, before building it'], ['**A/B testing**', 'Which of two versions performs better (one variable at a time)'], ['**Usability testing**', 'Whether users can complete tasks easily; where they struggle'], ['**First-click testing**', 'Where users click first on a page or screen'], ['**Tree testing**', 'Whether the information architecture lets users find items']] } },
      { h: 'Limitations to plan for' },
      'User time commitment and the scope of the project (large, diverse data); each method’s own limits (e.g. first-click shows where, not why).',
    ],
    sources: [`${P} pages 6–10`],
  },

  'pdt-pred-proto-guidelines': {
    blocks: [
      { ol: [
        '**Cheap, fast and easy**: removes the pain of cost and effort when refinement is needed.',
        '**Converge on the most promising ideas** from brainstorming.',
        '**Make it a close embodiment** of the draft solution, for constructive critique.',
        '**Start at low fidelity**, raising fidelity as assumptions are tested; more prototypes early, fewer later.',
        '**Choose fidelity for the goal**: not so high that users see it as finished, not so low that they lose context; mixed fidelity is fine.',
        '**Balance time and effort with value.**',
        '**Prototype and test every solution early**, before rollout (the Zune lesson).',
      ] },
      { img: 'pdt-p3' },
      { gap: 'd.school guidelines often added: just start building; build with the user in mind; don’t get attached; make several alternatives; make it interactive.' },
    ],
    sources: [`${P} pages 1–5`, 'Stanford d.school Bootcamp Bootleg'],
  },
}
