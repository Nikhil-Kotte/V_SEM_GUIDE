// Simple answers to the Mid-2 model questions (PYQs/PDT Model questions for 2 mid.docx). Keyed by question id.
const U3 = 'PDT Unit-3 slides (FDT-Unit 3.pptx)'
const I = 'DT Unit-3 Ideate(New).pdf'
const P = 'DT UNIT-4 Final.pdf'
const F = 'DT Unit-5 FINAL.pdf'
const BB = 'Stanford d.school Bootcamp Bootleg'

export default {
  // ---------------- Short answers ----------------
  'pdt-m01': {
    blocks: [
      'Your Define notes end with a **problem statement (POV)** that is user-focused, broad and manageable. **HMW questions** are the usual next step that turns that statement into questions for ideation.',
      { gap: [
        '**“How Might We” (HMW) questions** turn a problem statement into short, open questions that start the Ideation phase. They begin with “How might we…”.',
        { ul: ['**How**: we assume a solution exists.', '**Might**: any idea is allowed; it may or may not work.', '**We**: the team works on it together.'] },
        'They are not too broad and not too narrow, so they invite many different ideas.',
        '**Example:** Problem statement (slides): “College students need a faster and more efficient canteen service because they have limited lunch break time and face long waiting times.” HMW: *How might we get students their lunch in under 10 minutes?*',
      ] },
    ],
    sources: [BB, `${U3} (problem statement)`],
  },

  'pdt-m02': {
    blocks: [
      '**Doodling** means making quick, rough drawings while thinking. Your Ideate notes say design thinkers use **boards, sticky notes, sketching, chart papers and mind maps**, and that storyboards can use **stick figures or basic sketches**. It helps express creative ideas because:',
      { ul: ['A picture shows an idea **faster and more clearly** than many words.', 'Drawing **sparks new ideas**: one sketch leads to another.', 'It needs **no art skill**: stick figures and boxes are enough, so everyone can share ideas.', 'Rough doodles later become **storyboards and prototypes** (low-fidelity prototypes include sketches).'] },
      '**Example:** a doodle of a student on a crowded bus listening to headphones quickly gives the idea of “10-minute audio lessons”.',
    ],
    sources: [`${I}`, `${P} (low fidelity)`, 'Sunni Brown, The Doodle Revolution'],
  },

  'pdt-m03': {
    blocks: [
      '**Iteration** is a **process of repeating a set of operations until a specific result is achieved**. Its role in human-centred design is **continual refinement and enhancement** through rapid prototyping and testing: “**Fail frequently, fail fast**” (David Kelley, IDEO).',
      { h: 'Significance' },
      { ul: ['Failures become **learning experiences**; little is learned if everything works.', 'It gets the **requirements right**: requirements come from watching people, and repeated study and testing confirm them.', 'With each cycle, tests are more targeted, ideas clearer and prototypes **closer to the actual product**.', '**Design iteration** gives a well-tested specification, avoiding costly **development iteration** (rework) later.'] },
    ],
    sources: [`${P} (iteration)`],
  },

  'pdt-m04': {
    blocks: [
      'The **purpose of doodling** in design thinking is to **think and communicate visually**:',
      { ol: ['**Generate ideas**: free drawing helps the mind make new connections.', '**Explain ideas quickly** to the team without long explanations.', '**Stay focused** and remember discussions better.', '**Move towards a prototype**: doodles become sketches, storyboards (stick figures are fine) and paper prototypes.'] },
      'It is used mostly in the **Ideation** phase. As the notes say of mind maps: avoid an artistic masterpiece; draw quickly.',
    ],
    sources: [`${I}`],
  },

  'pdt-m05': {
    blocks: [
      '**Iteration** is the **process of repeating a set of operations until a specific result is achieved**: prototype → test → learn → refine, again and again, until the solution meets users’ needs (“fail frequently, fail fast”).',
      'Design thinking is **not a straight line**: after testing, the team can go back to any earlier phase; with each cycle the prototypes come closer to the actual product, then the team converges on one solution.',
      '**Example:** a software user interface is reviewed and tested in each version and moves from low to high fidelity; a wallet prototype is “too bulky” → slimmer version → tested again → users are happy.',
    ],
    sources: [`${P} (iteration)`],
  },

  'pdt-m06': {
    blocks: [
      { gap: ['**Value proposition:** a short, clear statement of **what benefit a product gives to a specific customer, which problem it solves, and why it is better than other options** (in your notes, the “essence… why it is different” at the start of a pitch).', '*Example: “For busy students, CanteenGo lets you pre-order lunch and skip the queue.”*'] },
      { h: 'Desirable, feasible and viable solutions (Unit I slides)' },
      { ul: ['**Desirable**: what do people **desire**? It meets a real need.', '**Feasible**: is it **technically possible** to build?', '**Viable**: can the company **profit** from it?'] },
      'Teams begin with desirability, then bring in the other two lenses; a good solution is all three at once.',
      { img: 'pdt-f1' },
    ],
    sources: ['DT Unit-1.ppt (end goal of design thinking)', `${P} (pitching)`],
  },

  // ---------------- Long answers ----------------
  'pdt-m07': {
    blocks: [
      { h: 'What is Ideation?' },
      '**Ideation** is the third component of design thinking. The team **brings to the table as many ideas as possible**, without checking whether they are possible, feasible or viable, builds on each other’s ideas, then **picks the best ones** to prototype.',
      { ul: ['**Divergent thinking** (going wide): lots of ideas, no judging.', '**Convergent thinking** (narrowing down): choose the most promising ideas.'] },
      { h: 'Ideation techniques' },
      { table: { head: ['Technique', 'In simple words'], rows: [
        ['**Brainstorming**', 'A group shares many ideas quickly without criticising'],
        ['**Mind mapping**', 'Write the problem in the centre and branch out related ideas'],
        ['**SCAMPER**', 'Change an existing idea: Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse'],
        ['**Six Thinking Hats**', 'Look at the idea from six different angles, one at a time'],
        ['**Storyboarding**', 'Draw the user\'s experience as a comic strip'],
        ['**Doodling / sketching**', 'Quick drawings to think visually'],
        ['**Bingo selection / post-it voting**', 'Split ideas into physical, digital and experience prototypes; vote with 3–4 dots each'],
      ] } },
      { h: 'Six Thinking Hats (Edward de Bono, 1985)' },
      'A method to explore the potential of an idea and decide whether to proceed. The group **wears one coloured hat at a time**, so everyone thinks from the same standpoint; this keeps the team productive and focused.',
      { img: 'six-hats' },
      { table: { head: ['Hat', 'Thinking style', 'Why it matters in problem-solving'], rows: [
        ['**White**', 'Facts and data', 'Starts from what we actually know and what information is missing'],
        ['**Red**', 'Feelings and gut reaction', 'Brings out emotions and user feelings without needing reasons'],
        ['**Black**', 'Caution and risks', 'Finds weak points and dangers before money is spent'],
        ['**Yellow**', 'Benefits and optimism', 'Shows the value and advantages of the idea'],
        ['**Green**', 'Creativity and new ideas', 'Creates alternatives and improvements'],
        ['**Blue**', 'Control of the process', 'Sets the agenda, keeps order, sums up and decides next steps (used by the facilitator first and last)'],
      ] } },
      '**Example:** "Improve campus security": White = 3 thefts last term; Red = students feel unsafe at night; Black = cameras are costly; Yellow = parents will trust the college more; Green = QR gate entry, motion lights, SOS button in the app; Blue = pilot QR entry for one month.',
    ],
    sources: [`${I} (ideation methods, six thinking hats)`],
  },

  'pdt-m08': {
    blocks: [
      'Apply the five phases of design thinking to **plastic waste on a college campus**.',
      { h: '1. Empathise: understand the users' },
      { ul: ['**Users**: students, canteen staff, housekeeping staff, hostel residents, management.', '**Methods**: interviews, observation of bins and the canteen, a short survey, counting waste for a week.', '**Findings**: "Bins are far from the canteen", "Nobody knows which bin is for plastic", "Water bottles and snack wrappers are most of the waste", "Housekeeping has to separate waste by hand".'] },
      { h: '2. Define: state the problem' },
      'Group the findings with an affinity diagram and an empathy map, then write the problem statement:',
      '*"Students need an easy and quick way to dispose of plastic correctly near where they eat, because bins are far away and unclearly marked, so plastic gets mixed with other waste."*',
      'HMW questions: *How might we make correct disposal effortless? How might we reduce single-use plastic in the canteen?*',
      { h: '3. Ideate: generate ideas' },
      'Brainstorming and Six Thinking Hats give ideas such as: colour-coded bins with pictures at every canteen table area, a water-bottle refill station, discounts for bringing your own bottle or box, a plastic-bottle "reverse vending machine" that gives reward points, a student "green team", posters and app reminders. Dot voting picks **colour-coded bins + refill station + reward points**.',
      { h: '4. Prototype: make it cheaply' },
      { ul: ['Cardboard bins painted blue (plastic), green (food) and black (other) with picture labels, placed near the canteen.', 'One temporary water refill point with a sign.', 'A simple Google Form or paper card for reward points.'] },
      { h: '5. Test: try it with real users' },
      { ul: ['Run the pilot for two weeks; observe how people use the bins; weigh the plastic collected; ask students and staff for feedback.', 'Example feedback: "Pictures help", "Bins fill too fast at lunch", "Rewards are motivating".'] },
      { h: 'Iterate' },
      'Add bigger bins at peak times, move one bin closer to the hostel, and turn the reward card into an app feature. Test again, then roll out across the campus.',
      'The final solution is **desirable** (easy for students), **feasible** (cheap bins and a refill station) and **viable** (less cleaning work and lower bottle purchases).',
    ],
    sources: [`${U3}`, `${I}`, `${P}`],
  },

  'pdt-m09': {
    blocks: [
      { h: 'Role of user feedback' },
      'The purpose of testing is to **learn what works and what doesn’t, then iterate**, keeping the design focused on users’ needs. Feedback forces the team to articulate and defend ideas, so they become more concrete.',
      { ul: ['**Validate and iterate quickly.**', '**Match the expectations of end users.**', '**Evaluate feedback** to guide the next steps.', '**Identify missed issues** and benchmark against competing products.'] },
      'How: test with someone close to the ideal user who is **not you**; observe (or video), watch micro-expressions, ask follow-up questions, retrace steps; test **five users** per round (Nielsen). Methods: concept, A/B, usability, first-click and tree testing.',
      { h: 'Role of continuous iteration' },
      '“Fail frequently, fail fast”: each round of feedback leads to changes and the changed version is tested again; with each cycle the prototypes get closer to the actual product, and design iteration avoids costly development rework.',
      { h: 'From first prototype to final product' },
      { steps: [
        '**Low-fidelity prototype**: paper prototype, sketches, storyboards or card sorting to test core concepts.',
        '**Concept / usability test**: watch users, ask what they like and dislike.',
        '**Modify**: fix the main problems, drop unused features, add what users asked for.',
        '**Mid-fidelity prototype**: clickable prototype or style tiles; test detailed interactions; show stakeholders.',
        '**Test again** (A/B, first-click, tree testing) with new users.',
        '**High-fidelity prototype**: final medium, real content; test fine details.',
        '**Launch** and keep improving each release from user feedback.',
      ] },
      { img: 'pdt-p5' },
      { h: 'Example: a college canteen pre-order app' },
      'Paper screens → students found the menu confusing → grouped items by category → clickable prototype → students wanted pickup-time slots → added slots → coded beta in one canteen → payment was slow → added UPI → launched to the whole college.',
    ],
    sources: [`${P} (testing, iteration)`],
  },

  'pdt-m10': {
    blocks: [
      'The end goal of design thinking (Unit I slides): the solution must be **desirable, feasible and viable**; teams begin with desirability and then bring in the other two lenses (IDEO’s three lenses of innovation).',
      { img: 'pdt-f1' },
      { table: { head: ['Lens', 'Question it asks', 'In simple words'], rows: [
        ['**Desirability** (people)', 'Do people **want** it?', 'It solves a real problem users care about. Checked by empathy research and user testing.'],
        ['**Feasibility** (technology)', 'Can we **build** it?', 'The technology, skills, time and materials exist to make it.'],
        ['**Viability** (business)', 'Should we build it, does it **make business sense**?', 'It can earn enough money (or save enough) to survive and grow.'],
      ] } },
      { h: 'How they lead to a successful product' },
      { ul: ['**Only desirable**: people love it but it cannot be built, or it loses money.', '**Only feasible**: easy to build but nobody needs it.', '**Only viable**: looks profitable on paper but users do not want it.', '**All three together** = a product people use, that works, and that lasts. Design thinking starts with desirability, then checks feasibility and viability.'] },
      { h: 'Examples' },
      { ul: ['**Uber/Ola**: desirable (easy rides), feasible (smartphones + GPS), viable (commission per ride).', '**Google Glass (consumer)**: feasible but not desirable (privacy worries, odd looks) and not viable at its price, so it failed for the public.', '**Campus food pre-order app**: desirable (no queues), feasible (simple app + UPI), viable (small fee per order).'] },
    ],
    sources: [`${F} page 1`, 'IDEO three lenses of innovation'],
  },

  'pdt-m11': {
    blocks: [
      '**Affinity mapping** (affinity diagram) **sorts a large amount of research data into groups of related ideas**, so that common patterns and themes become visible. In your notes it is used to **form the persona hypothesis** (persona step 2) and works like Unit II needs finding: **one data per post-it**, then **cluster common patterns** into usable data clusters and keep asking why to uncover insights.',
      { img: 'affinity' },
      { h: 'Steps to organise and group user insights' },
      { steps: [
        '**Write one observation per sticky note**: quotes, high and low points, behaviours.',
        '**Share and put all notes on a wall.**',
        '**Cluster** notes that show common patterns or consistent issues.',
        '**Discuss each cluster in depth** and keep asking “why” to reach the real motivation.',
        '**Name each group** with a theme.',
        '**Write insights and needs** from the themes; they feed the persona and the problem statement.',
      ] },
      { h: 'Example: survey about the college library' },
      { table: { head: ['Theme', 'Notes'], rows: [['Space', '“No free seats at 4 pm”, “Too noisy near the door”'], ['Timings', '“Closes before evening classes end”, “Closed on Sundays”'], ['Books', '“Only 2 copies of the OS textbook”'], ['Digital', '“Can’t find e-books”, “Slow Wi-Fi”']] } },
      'Insight: *students need quiet study space and books in the evening, when the library is closed or full.*',
      { gap: 'The silent-sorting variant (the KJ method: move notes without talking first, then discuss) is standard practice, not described in your notes.' },
    ],
    sources: [`${U3} (persona steps)`, 'FDT Unit-2 Empathy Phase.pptx (needs finding)'],
  },

  'pdt-m12': {
    blocks: [
      '**Prototyping** is the fourth stage: taking the best ideas from brainstorming to a **higher resolution and detail by building a model**. A prototype can be a paper model, storyboard, wireframe or cardboard box, or even a strategy, app, story or experience (an “operational prototype”).',
      { h: 'Objectives (why we need a prototype)' },
      { ol: ['**Develop the idea** into a coherent solution: making things is crucial to innovation and funding.', '**Get feedback** through testing and critical evaluation.'] },
      { h: 'Guidelines' },
      { ol: ['Make it **cheap, fast and easy**.', '**Narrow down** to the most promising ideas (convergent thinking).', 'Make it a **close embodiment** of the draft solution.', '**Start low-fidelity** and raise fidelity as assumptions are tested.', 'Choose fidelity by the goal (not so high that users comment only on polish, not so low that they lose context).', '**Prototype and test early**, before rollout.'] },
      { img: 'pdt-p3' },
      { h: 'Advantages (other uses)' },
      { ul: ['Find design issues early.', 'Iterate more quickly.', 'Compare design variations quickly.', 'Gather design feedback better.', 'A good presentation tool.', 'Encourage collaboration.'] },
      { h: 'Challenges' },
      { ul: ['Fidelity **too high**: users think it is finished and comment only on polish; costly in time and skill.', 'Fidelity **too low**: users may not understand the context.', 'Balancing **time and effort against value**.', 'Skipping it is worse: the **Microsoft Zune** (2006) was launched without adequate prototyping or testing, froze in 2009 and was discontinued after 2010.'] },
      { h: 'Example' },
      'For a smart dustbin idea: a cardboard bin with a paper “screen” (low fidelity) → users said the lid was confusing → a 3-D printed lid with a foot pedal (focused, mid fidelity) → a working model with a sensor (comprehensive, high fidelity).',
    ],
    sources: [`${P} pages 1–5`],
  },

  'pdt-m13': {
    blocks: [
      '**Brainstorming** (Alex Osborn) is the most common ideation method: a **carefully orchestrated** group session of **rapid, free-flowing ideas**.',
      { h: 'How it is done (notes)' },
      { ol: ['**Carefully define the problem** at the start.', 'Give a **short quiet period** for individual thinking.', '**Piggy-back** (scaffold) on others’ ideas.', 'Get **at least 30–40 ideas** (the first 10 are rarely the freshest).', '**Evaluate on a day soon after**, allowing incubation, and add new ideas first.', 'Use the **SCAMPER** checklist when ideas dry up.'] },
      { gap: [{ ol: ['Defer judgement.', 'Encourage wild ideas.', 'Build on others’ ideas.', 'Stay focused on the topic.', 'One conversation at a time.', 'Be visual.', 'Go for quantity.'] }, 'These seven are IDEO’s rules of brainstorming.'] },
      '**Example:** “How can we reduce canteen queues?” gives pre-ordering, more counters, snack vending machines, staggered breaks…',
    ],
    sources: [`${I} pages 6–7`],
  },

  'pdt-m14': {
    blocks: [
      '**Brainstorming**, developed by **Alex Osborn** to stimulate creative magazine advertisements, is the most common method design teams use to generate ideas. It is a **carefully orchestrated process** using the broad experience of a group; a good session is **enthusiastic, rapid and free-flowing**.',
      { h: 'Principles (notes)' },
      { ul: ['**Define the problem carefully** at the start.', '**Think alone first**, briefly, before the group process.', '**Piggy-backing (scaffolding)**: build on ideas others voice; the sign of a well-functioning session.', '**Quantity**: get at least **30–40 ideas**.', '**Separate generation from evaluation**: evaluate on a day soon after, which removes fear of criticism and allows **incubation**.'] },
      { h: 'SCAMPER checklist' },
      'When ideas slow down, apply Eberle’s **SCAMPER** questions one by one: **Substitute, Combine, Adapt, Modify/magnify/minify, Put to other uses, Eliminate, Rearrange/reverse**. Read a question aloud, write or sketch ideas, rephrase it for other aspects, and move on quickly if it evokes nothing.',
      { h: 'How to run a session' },
      { steps: ['Define the problem clearly.', 'Gather a mixed group; allow quiet thinking.', 'Share ideas rapidly on sticky notes; piggy-back.', 'Use SCAMPER when ideas slow down.', 'Next day: add incubated ideas, evaluate each one, turn wild ideas into realistic solutions; converge with bingo selection and post-it voting.'] },
      { img: 'pdt-i7' },
      { h: 'How it helps solve real-world problems' },
      { ul: ['Uses the **broad experience and knowledge** of a group, so ideas are varied.', 'One idea **triggers another** (piggy-backing).', 'Large numbers of ideas include some **creative** ones.', 'Incubation gives time for reflection and better evaluation.', 'It is **fast and cheap**.'] },
      { gap: [{ ol: ['Defer judgement.', 'Encourage wild ideas.', 'Build on the ideas of others.', 'Stay focused on the topic.', 'One conversation at a time.', 'Be visual.', 'Go for quantity.'] }, 'IDEO’s seven rules of effective brainstorming, often expected in answers.'] },
    ],
    sources: [`${I} pages 6–7`],
  },

  'pdt-m15': {
    blocks: [
      'In the **Define** phase the team turns everything it learnt while empathising into a clear problem statement. **Empathy mapping is the bridge** between the two phases.',
      { img: 'pdt-empathy-map' },
      { h: 'What an empathy map is' },
      'A board divided into **Says, Thinks, Does, Feels** (sometimes also Sees, Hears, Pains and Gains). The team fills it with sticky notes from interviews and observations of one user or persona.',
      { h: 'How it fits into the Define phase' },
      { ol: ['**Organises research data** about one user in one place.', '**Reveals contradictions**: what users *say* vs. what they *feel* or *do*. These gaps are the **insights**.', '**Shows needs**: pains and gains point to what the user really needs.', '**Builds shared understanding** in the team.', '**Feeds the problem statement**: user + need + insight come straight from the map.'] },
      { h: 'Example: a day-scholar student' },
      { table: { head: ['Says', 'Thinks'], rows: [['"I don\'t mind the bus."', '"I waste 2 hours every day."'], ['**Does**', '**Feels**'], ['Leaves at 6:30 am, tries to study on the bus', 'Tired and stressed before exams']] } },
      'Insight: the student *says* it is fine but *feels* stressed. Problem statement: *"Day-scholar students need to use their commute time to study, because they have no quiet time at home before exams."*',
    ],
    sources: ['FDT Unit-2 Empathy Phase.pptx slides 38–40', `${U3}`],
  },

  'pdt-m16': {
    blocks: [
      { h: 'What is Ideation?' },
      '**Ideation** is the phase of design thinking where the team **generates many ideas** for the problem (How-Might-We question) and then **selects the best ones** for prototyping. First think wide (many ideas, no judging), then narrow down.',
      'Common methods: brainstorming, mind maps, SCAMPER, Six Thinking Hats, storyboarding, doodling.',
      { h: 'Six Thinking Hats' },
      'A method by **Edward de Bono (1985)** to explore the potential of an idea and decide whether to proceed. The group looks at it from **six angles, one at a time**: everyone wears the same hat together.',
      { img: 'six-hats' },
      { ul: ['**White hat**: facts and data. *What do we know?*', '**Red hat**: feelings and gut reactions. *How do we feel about it?*', '**Black hat**: risks and problems. *What could go wrong?*', '**Yellow hat**: benefits. *Why will it work?*', '**Green hat**: creativity. *What new ideas or alternatives are there?*', '**Blue hat**: control of the process, worn by the facilitator, the first and last hat. *Why are we here? What did we achieve? Where next?*'] },
      { h: 'Why it is useful' },
      'Avoids arguments, covers all viewpoints, includes everyone and makes meetings faster.',
      '**Example:** for "a new canteen app", the black hat raises payment security, the green hat suggests group orders, and the blue hat decides to test a basic version first.',
    ],
    sources: [`${I} pages 15–18`],
  },

  'pdt-m17': {
    blocks: [
      '**Prototyping** means taking the best ideas to a higher resolution by **building a model** (paper model, storyboard, wireframe, cardboard box) so users can try it and give feedback before the real product is made.',
      { h: 'Guidelines for prototyping (notes)' },
      { ol: ['Keep it **cheap, fast and easy**, so refinement and iteration are painless.', '**Narrow down** to the most promising ideas (convergent thinking).', 'Make it a **close embodiment** of the draft solution to get constructive critique.', '**Start at low fidelity** and increase it until most assumptions are tested.', '**Choose fidelity for the goal**: too high and users comment only on polish; too low and they lose context; mixed fidelity is allowed.', '**Balance time and effort** against the value of the feedback.', '**Prototype and test early** (unlike the Microsoft Zune).'] },
      { img: 'pdt-p3' },
      { gap: [{ ul: ['Just start building.', 'Build with the user in mind; know what you want to learn.', 'Don’t fall in love with it.', 'Build a few versions to compare.', 'Make it something users can use, not just look at.'] }, 'Further guidelines from the d.school.'] },
      '**Example:** before building a library-seat booking app, draw the screens on paper and ask five students to “book a seat” by tapping the paper.',
    ],
    sources: [`${P} pages 1–5`],
  },

  'pdt-m18': {
    blocks: [
      'In your notes the pitch begins with the **essence** of the product: its context, main thrust, **why it is different** and a call to action. A **value proposition** states exactly that.',
      { gap: [
        'A **value proposition** says clearly **who the product is for, what problem it solves, and why it is better** than other options. It keeps the whole team focused on the user.',
        { img: 'value-prop' },
        { h: 'How it helps build a user-centred product' },
        { ol: [
          '**Starts from the user**: the value proposition canvas lists the customer’s **jobs**, **pains** and **gains**.',
          '**Matches features to needs**: every feature must relieve a pain or create a gain, so useless features are dropped.',
          '**Guides decisions**: “does this support our value proposition?”',
          '**Sets success measures**, e.g. “lunch in under 10 minutes”, testable with users.',
          '**Shows the difference from competitors.**',
          '**Communicates value** clearly in marketing and pitches.',
          '**Is tested and improved** with user feedback.',
        ] },
        '*“For hostel students who are short on time, CanteenGo lets you pre-order meals and skip the queue.”* Pain: long queues; gain: more time. Features kept: pre-order, pickup slots, UPI. Features dropped: social sharing (no user need).',
      ] },
    ],
    sources: [`${P} (pitching)`, 'Strategyzer value proposition canvas'],
  },

  'pdt-m19': {
    blocks: [
      { h: 'Why test? (necessity of testing)' },
      'A test is an **assessment to establish the validity, reliability and quality of design** of a product or service. Testing provides feedback from rigorous testing of the prototype, to **learn what works and what doesn’t, then iterate**, bringing the team back to **empathy for users**.',
      { ol: ['**To validate and iterate quickly.**', '**To match the expectations of end users.**', '**To evaluate feedback.**', '**To communicate results to end users.**'] },
      'Advantages: feedback, next steps, benchmarking against competitors, identifying missed issues, online tools for large samples. Methods: concept, A/B, usability, first-click and tree testing.',
      { h: 'Desirable, feasible and viable solutions' },
      { img: 'pdt-f1' },
      { ul: ['**Desirable**: what do people desire? Checked by user testing.', '**Feasible**: is it technically possible to build?', '**Viable**: can the company profit from it?'] },
      'A good solution is all three; teams begin with desirability and testing checks it most of all.',
      '**Example:** a campus food pre-order app: students want it (desirable), it is simple to build (feasible), and a small fee per order pays for it (viable).',
    ],
    sources: [`${P} pages 6–10`, 'DT Unit-1.ppt (end goal)'],
  },

  'pdt-m20': {
    blocks: [
      { h: '1. By what they are (types in your notes)' },
      { table: { head: ['Type', 'What it is', 'Example'], rows: [
        ['**Physical**', 'A real object people can touch and use', 'Cardboard model of a kiosk, 3-D printed phone stand'],
        ['**Analytical**', 'A maths or computer model, not a physical object', 'Simulation of crowd flow in a canteen'],
        ['**Comprehensive**', 'Has most or all attributes: a full-scale, fully operational version', 'Version given to customers to find remaining flaws before production'],
        ['**Focused**', 'Tests only one or two features', 'Foam block to test only grip and size'],
      ] } },
      { h: '2. By level of detail (fidelity)' },
      { img: 'pdt-p5' },
      { ul: ['**Low fidelity**: paper sketches, sticky notes, cardboard, storyboards, role-play. Fast and cheap; good for early ideas.', '**Mid fidelity**: wireframes, clickable mock-ups (e.g. Figma), rough working models. Shows layout and flow.', '**High fidelity**: looks and works almost like the real product. Good for final testing, but slow and costly.'] },
      'Two focused prototypes are often combined: a **“looks-like”** and a **“works-like”** prototype. Fidelity has five dimensions: visual, breadth, depth, interactivity and data model.',
      { gap: [{ ul: ['**Role-play / bodystorming**: act out a service.', '**Wizard of Oz**: a person secretly performs what the system will later do automatically.'] }, 'Other forms named in textbooks.'] },
      'Rule of thumb: start with the **lowest fidelity that answers your current question**.',
    ],
    sources: [`${P} pages 2–5`],
  },
}
