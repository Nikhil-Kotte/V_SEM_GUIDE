// DRRM model answers to the past-paper questions, keyed by question id. They follow the unit slides; points
// the slides do not give but the question needs are in `gap` callouts. 2-mark questions are answered in bank-2m.js.
const S = (u) => `DRRM Unit-${u} slides (DRRM_Unit-${u}.pptx)`
const STD = 'Standard textbook coverage, not in your notes'

export default {
  // ---------------- Unit I ----------------
  'drrm-define-four': {
    blocks: [
      { ul: [
        '**Hazard**: a natural or man-made phenomenon that is a feature of our planet and **cannot be prevented**; in its dormant state it only **poses a threat** to life and property. E.g. an active fault, a cyclone forming at sea.',
        '**Disaster**: an event that is **generally unpredictable**, happens **instantly**, **affects a large number of people** and **disrupts normal life**, causing **large-scale loss of life and property**. E.g. the 2001 Bhuj earthquake.',
        '**Vulnerability**: the **extent to which a community, structure, service or area is likely to be damaged** by a hazard because of its nature, construction and proximity to hazardous terrain. Types: **physical** and **socio-economic**.',
        '**Risk**: the probability of harmful consequences when a hazard meets vulnerability: **Risk = Hazard × Exposure × Vulnerability ÷ Coping capacity** (slides: disaster occurs when hazards meet vulnerability).',
      ] },
    ],
    sources: [S(1), `${S(2)} slides 4–5`],
  },
  'drrm-classify': {
    blocks: [
      'By **origin**, disasters are **natural** or **man-made** (human-induced):',
      { img: 'drrm-classification' },
      { table: { head: ['Origin', 'Examples'], rows: [
        ['**Natural: hydro-meteorological** (water and climate)', 'Floods, cyclones, droughts, heat and cold waves, cloudbursts, avalanches'],
        ['**Natural: geological**', 'Earthquakes, tsunamis, landslides, volcanic eruptions'],
        ['**Natural: biological**', 'Epidemics, pest attacks, cattle epidemics (water-related pandemics such as cholera)'],
        ['**Man-made: technological / industrial**', 'Chemical accidents (Bhopal gas tragedy, MIC, 1984), nuclear disasters, oil spills'],
        ['**Man-made: accidents**', 'Fire accidents, road and rail accidents, building collapse, boat capsizing'],
        ['**Man-made: conflict**', 'Armed conflict and civil strife, serial bomb blasts'],
      ] } },
      'India’s High Power Committee lists **31 disasters** in five groups: **water and climate, geological, chemical/industrial/nuclear, accident related, and biological** (tsunami added in 2005).',
    ],
    sources: [`${S(1)} slides 17–34, 58–59`],
  },
  'drrm-water-disasters': {
    blocks: [
      'Water-related (water and climate) disasters in the HPC list: floods, cyclones, tornadoes and hurricanes, hailstorms, cloud bursts, heat and cold waves, snow avalanches, droughts, sea erosion, thunder and lightning, tsunami.',
      { table: { head: ['Disaster', 'Description (slides)'], rows: [
        ['**Flood**', 'Overflow of water onto normally dry land from a rising waterway, or ponding of rain; the most common physical impact in India'],
        ['**Cyclone**', 'Swift, destructive air circulation around a low-pressure area, with violent storms'],
        ['**Tsunami**', 'A series of huge ocean waves from undersea earthquakes, landslides or volcanoes; 10–100 ft high'],
        ['**Drought**', 'Prolonged dry period; slow-onset; from lack of rainfall'],
        ['**Water-related pandemics**', 'Cholera, diarrhoea, dysentery, hepatitis A, typhoid, polio spread through contaminated water and poor sanitation'],
      ] } },
      'India: over **40 million ha (12%)** is flood-prone; **5,700 km** of the 7,516 km coast faces cyclones and tsunamis; **68%** of cultivable land is drought-prone.',
    ],
    sources: [`${S(1)} slides 19–23, 46–50, 58`],
  },
  'drrm-causes': {
    blocks: [
      { h: 'Natural causes' },
      { ul: ['**Geo-tectonic movements**: the Himalaya and the alluvial plains are earthquake- and landslide-prone; ocean-floor movements cause tsunamis.', '**Climate**: monsoon failure causes drought; pressure disturbances over the oceans cause cyclones; extreme weather; glacial ice and snow.', '**River sediment**: Himalayan rivers silt their channels, causing frequent floods (UP, Bihar).'] },
      { h: 'Human-induced causes' },
      { ul: ['**Environmental degradation**: deforestation, soil erosion, falling groundwater, pollution, chemical fertilisers.', '**Demographic pressure** and **unplanned urbanisation**; **unscientific development** and construction in high-risk zones.', '**Faulty agricultural practices and grazing**; **large dams** on river channels.', '**Industrialisation**: chemical and industrial accidents (Bhopal).'] },
      'These factors **accelerate the impact and increase the frequency** of disasters.',
    ],
    sources: [`${S(1)} slides 16, 29, 51–54`],
  },
  'drrm-env-degradation': {
    blocks: [
      '**Environmental degradation** is the deterioration of the environment through depletion of **air, water and soil**, destruction of ecosystems and extinction of wildlife. It acts as a **catalyst**: it does not create the hazard but makes it more frequent and more damaging.',
      { table: { head: ['Degradation', 'Leads to'], rows: [
        ['**Deforestation**', 'Loose soil → **landslides**; fast run-off → **floods**; less rain retention → **drought**'],
        ['**Soil erosion and silting**', 'Rivers lose capacity → frequent **floods**'],
        ['**Falling groundwater**', '**Drought** and **desertification**'],
        ['**Air pollution, burning coal and oil, ozone depletion**', 'Climate change → stronger **heat waves, cyclones** and extreme rain'],
        ['**Water pollution, waste in rivers, fertilisers and pesticides**', '**Water-borne epidemics** and loss of ecosystems'],
        ['**Destruction of mangroves and wetlands**', 'Less protection from **storm surges and tsunamis**; urban **floods** (Hyderabad lakes encroached)'],
      ] } },
    ],
    sources: [`${S(1)} slide 29`, `${S(5)} slides 50–52`],
  },
  'drrm-marginalised': {
    blocks: [
      'Impacts of disasters are absorbed according to the **preparedness and resilience** of the community; marginalised groups (the poor, women, children, the elderly, disabled, migrants) are hit hardest.',
      { h: 'Social impacts' },
      { ul: ['**Displacement and mass migration**; loss of homes in unsafe locations.', '**Children orphaned** or separated; school dropout.', '**Insecurity of women and children** in shelters (slides).', 'Social disorder and **increased crime**; loss of community networks.', '**Psychosocial stress**: anxiety, grief, PTSD, substance abuse.'] },
      { h: 'Economic impacts' },
      { ul: ['**Loss of livelihood** and **unemployment** of daily-wage workers, farmers and fisherfolk.', 'Loss of houses, livestock, crops and tools with **little savings or insurance** (low financial resilience).', '**Debt** from high-interest loans; distress sale of assets.', 'Slow recovery, pushing families deeper into **poverty**.'] },
    ],
    sources: [`${S(1)} slides 35–49`, STD],
  },
  'drrm-overview-india': {
    blocks: [
      'India is one of the **ten most disaster-prone countries**; **27 of 36** states and UTs are disaster-prone.',
      { ul: ['**Earthquakes**: about **58.6%** of the landmass (Himalaya, alluvial plains).', '**Floods**: over **40 million ha (12%)** (Ganga, Brahmaputra plains).', '**Cyclones and tsunamis**: **5,700 km** of the **7,516 km** coastline.', '**Drought**: **68%** of the cultivable area (Rajasthan, Gujarat, Maharashtra).', '**Landslides and avalanches**: hilly areas.', 'Also **heat waves, forest fires** and cloudbursts.'] },
      { img: 'drrm-vuln-profile' },
    ],
    sources: [`${S(1)} slides 50–57`],
  },
  'drrm-coastal': {
    blocks: [
      'Of India’s **7,516 km** coastline, close to **5,700 km** is prone to **cyclones and tsunamis**; disturbances in pressure over the oceans cause cyclones and ocean-floor movements cause tsunamis (slides).',
      { gap: [
        { ul: ['**Dense population** and big cities (Mumbai, Chennai, Kolkata, Visakhapatnam) on the coast.', '**Ports, industries, refineries** and tourism: large assets exposed.', '**Livelihoods** of fisherfolk and farmers depend on the sea and low-lying land.', '**Storm surges** and **saline intrusion** ruin farmland; **sea erosion**.', '**Weak housing** (kutcha houses) of poor fishing communities.', 'Loss of **mangroves** and bio-shields.', 'Examples: Odisha super cyclone 1999, the 2004 tsunami, Cyclone Aila 2009.'] },
      ] },
    ],
    sources: [`${S(1)} slides 50, 54, 56`, STD],
  },
  'drrm-profile-landslide-drought': {
    blocks: [
      { h: 'Landslides' },
      { ul: ['**Hilly areas** (Himalaya, North-East, Western Ghats, Nilgiris) are at risk of landslides and avalanches; the vulnerability chart shows **12%** of the area prone, and **30% of the world’s landslides** occur in the Himalaya.', 'Cause: the **geo-tectonic features** of the Himalaya, plus heavy rain, deforestation and road cutting.', 'Cumulative landslide losses in hilly terrain are higher than any other disaster (Unit III).'] },
      { h: 'Droughts' },
      { ul: ['**68%** of the cultivable area is vulnerable to drought.', 'The **western part** (Rajasthan, Gujarat, parts of Maharashtra) is hit very frequently; a poor monsoon spreads it further.', 'CWC criterion: rainfall **< 75% of normal in 20% of years**; a block with **≥ 30% irrigated** area can sustain protection.', 'More than **60%** of the country was affected in **1877, 1899 and 1918**.'] },
    ],
    sources: [`${S(1)} slides 50–55`, S(3)],
  },
  'drrm-profile-procedure': {
    blocks: [
      'The slides build India’s profile from hazard-wise data and maps; the procedure is:',
      { steps: [
        '**Identify hazards** region-wise: Himalaya (earthquakes, landslides), plains (floods), desert (drought), coast (cyclones, tsunami).',
        '**Map exposure**: % of land prone to earthquakes (58.6%), floods (12%), coastline prone to cyclones (5,700 km), drought (68%) — a **multi-hazard map**.',
        '**Apply criteria**, e.g. CWC drought criterion (rainfall < 75% of normal in 20% of years).',
        '**Assess vulnerability**: population growth, income disparity, urbanisation, industrialisation, building in high-risk zones.',
        '**Record past disasters** (major disasters map) and losses.',
        '**Rank states and districts** (e.g. vulnerability index: Jharkhand, Mizoram, Odisha, Chhattisgarh, Assam, Bihar, Arunachal, West Bengal).',
      ] },
      { img: 'drrm-major-disasters' },
    ],
    sources: [`${S(1)} slides 15–16, 50–57`],
  },

  // ---------------- Unit II ----------------
  'drrm-cycle-draw': {
    blocks: [
      { img: 'drrm-dm-cycle' },
      'Stages: **mitigation → preparation → event → response → recovery → reconstruction/restoration**, with capacity building throughout.',
      '**Preparedness** (one stage): making arrangements, creating and testing plans, training, educating and sharing information so communities are ready if a disaster happens, e.g. flood evacuation plans, mock drills and early warning.',
    ],
    sources: [`${S(2)} slide 3`, `${S(4)} slide 3`],
  },
  'drrm-prevention': {
    blocks: [
      'The **pre-disaster stage** (before; prediction) covers **prevention, mitigation and preparedness**: the **proactive** part of disaster risk reduction.',
      { img: 'drrm-drm-phases' },
      '**Prevention**: activities undertaken to **prevent the adverse effects** of a disaster in the short and long term, so a hazard does not become a disaster.',
      { ul: ['**Hazard and vulnerability mapping** with GIS.', '**Land-use planning**: no construction in riverbeds, flood plains or steep slopes.', '**Building codes** (BIS seismic codes), retrofitting.', '**Environmental measures**: afforestation (Haritha Haram), watershed management.', '**Early warning systems** and **public awareness**.', '**Policies and plans**: DM Act, NDMP, state and district plans.'] },
    ],
    sources: [`${S(2)} slides 7, 33–36`, `${S(4)} slide 28`],
  },
  'drrm-engineers': {
    blocks: [
      '**Mitigation** reduces the adverse effects of disasters; much of it is **engineering (structural measures)**:',
      { ul: [
        'Design **engineered structures** that withstand wind and water; houses on **stilts or earth mounds**; proper **anchoring** (slides).',
        'Apply **BIS seismic codes**, **retrofit** weak buildings, use **base isolation** for important structures.',
        'Build **dams, dykes, embankments, reservoirs, bypass channels** and maintain **drains and canals** for floods.',
        'Build **cyclone shelters**, all-weather roads and **saline embankments** on the coast.',
        'Build **retaining walls, drainage works, geotextile** slopes for landslides; **check dams** and rainwater harvesting for drought.',
        'Prepare **hazard maps** and **seismic zonation** with GIS; plan land use.',
        'Install **early warning sensors** (rain gauges, tilt sensors, seismometers).',
      ] },
      { gap: 'Evaluation: engineers make mitigation **cost-effective and lasting**, but success also needs enforcement of codes, community acceptance and maintenance; purely structural measures can give a false sense of safety, so they should be combined with non-structural measures.' },
    ],
    sources: [`${S(2)} slides 33–36`, `${S(5)} slides 26–28`],
  },
  'drrm-cbdrr': {
    blocks: [
      'Community has the most to gain from reducing disaster impact using its own capacities, so **community-based disaster management** puts communities **at the forefront**.',
      { def: 'CBDRM', text: 'A process in which **at-risk communities are actively engaged** to reduce their vulnerabilities and enhance their capacities through **identification, analysis, treatment, monitoring and evaluation** of disaster risks.' },
      { steps: ['Selection of the community.', 'Rapport building and understanding the community.', 'Participatory community risk assessment.', 'Participatory action planning.', 'Community-led implementation.', 'Participatory monitoring and evaluation.'] },
    ],
    sources: [`${S(2)} slides 17–21`],
  },
  'drrm-cbdp-village': {
    blocks: [
      'Based on the six CBDRM steps (identification, analysis, treatment, monitoring, evaluation by the community):',
      { steps: [
        '**Select the village** and build rapport through the panchayat and local leaders.',
        'Form a **Village Disaster Management Committee** (sarpanch, women, youth, teachers, health worker).',
        '**Participatory risk assessment**: hazard, vulnerability and resource map; list vulnerable people (elderly, disabled, pregnant women).',
        '**Participatory action plan**: evacuation routes, safe shelters (schools, cyclone shelters), stockpiles, roles.',
        '**Task forces** trained in early warning, search and rescue, first aid, shelter and food (Aapda Mitra).',
        '**Community-led implementation**: warning by siren, radio and mobile; safety kits; raised platforms and cattle mounds.',
        '**Mock drills** before the monsoon/cyclone season; awareness meetings.',
        '**Participatory monitoring and evaluation**; review the plan every year; link with the DDMA and NGOs.',
      ] },
    ],
    sources: [`${S(2)} slides 17–21`, `${S(3)} slide 74`],
  },
  'drrm-prevention-measures': {
    blocks: [
      { ul: [
        '**Engineered structures**: wind- and water-resistant buildings, houses on stilts or mounds, anchoring, tree shields.',
        '**Cyclones**: building codes, better architectural design, cyclone shelters.',
        '**Floods**: land-use planning, dams, dykes, embankments, bypass diversion, no construction in riverbeds, maintained drains and canals.',
        '**Drought**: water preservation, watershed management, alternate cropping, check dams, rainwater harvesting, fodder storage.',
        '**Earthquakes**: seismic building codes (BIS), retrofitting, seismic zonation, land-use regulations.',
        '**Non-structural**: early warning, awareness, mock drills, insurance, DM plans and the DM Act framework.',
      ] },
    ],
    sources: [`${S(2)} slides 33–36`],
  },
  'drrm-base-isolation': {
    blocks: [
      'The slides call for **seismic building codes, retrofitting and BIS codes** in earthquake zones; base isolation is one such technique.',
      { gap: [
        { def: 'Base isolation', text: 'Placing **flexible isolators** (laminated rubber bearings, lead-rubber bearings or sliding/friction pendulum bearings) **between the foundation and the superstructure**, so the building is decoupled from horizontal ground motion.' },
        { ul: ['**Lengthens the natural period** of the building, moving it away from the dominant earthquake frequencies, so **much less force** reaches it.', 'The superstructure moves almost as a **rigid block**, so **inter-storey drift** and damage to RC frames, partitions and contents fall sharply.', 'Keeps **critical buildings** (hospitals, emergency centres, bridges) **functional after earthquakes**.', 'Used in India in the Bhuj hospital rebuilt after 2001 and in metro and bridge structures.', 'Limits: cost, needs a flexible gap around the building, less suited to tall, slender buildings or very soft soil.'] },
      ] },
    ],
    sources: [`${S(2)} slide 36`, STD],
  },
  'drrm-ews-components': {
    blocks: [
      'UNDRR: an EWS is “an **integrated system of hazard monitoring, forecasting and prediction, disaster risk assessment, communication and preparedness** activities” enabling timely action.',
      { img: 'drrm-ews-pillars' },
      { ol: ['**Disaster risk knowledge**: systematically collect data and undertake risk assessments (hazard and vulnerability maps).', '**Detection, monitoring, analysis and forecasting**: hazard monitoring and warning services (IMD, CWC, INCOIS).', '**Warning dissemination and communication**: reach everyone at risk with clear, understood warnings (radio, TV, SMS, CAP).', '**Preparedness and response capabilities**: tested response plans and people ready to act.'] },
      'Example: IMD cyclone warnings: yellow watch 72 h, orange alert 48 h, red warning 24 h ahead.',
    ],
    sources: [`${S(2)} slides 38–57`],
  },

  // ---------------- Unit III ----------------
  'drrm-stress-mgmt': {
    blocks: [
      '**Stress** is psychological uneasiness from danger, threat and loss of security; disasters cause **traumatic stress** (shock, denial, mood swings, flashbacks, physical symptoms).',
      { ol: [
        'Living with other survivors: **reconnect, talk about the event, reframe it**; **helping others** reduces helplessness and starts healing.',
        'Give **time to heal** and an appropriate **mourning process**.',
        '**Emergency personnel**: keep contact with family and social support, **rest and sleep** enough.',
        'Reduce physical tension: **exercise, stretching, deep breathing, walking**.',
        'Use free time for **reading, music, talking with family, calm thinking**.',
        '**Psychosocial first aid** in the first days to three weeks; **crisis counselling**; refer severe cases to mental health services.',
      ] },
    ],
    sources: [`${S(3)} slides 4–10, 55–59`, `${S(1)} slides 43–45`],
  },
  'drrm-stressor': {
    blocks: [
      '**Stressors** are the experiences that trigger stress. A **traumatic stressor** is a traumatic experience such as being in an accident, witnessing a terrible crime, losing a job, extreme financial problems, or **any natural or human disaster** (slides), involving actual or threatened death or serious injury.',
      { gap: [
        '**Potential victims**:',
        { ul: ['**Primary**: survivors directly exposed, the injured and the bereaved.', '**Children, the elderly, disabled and people with pre-existing illness** (more vulnerable).', '**Rescuers and emergency personnel** (at high risk of post-disaster trauma, as the slides note).', '**Families and the wider community**, and people who witness the event or its aftermath.'] },
      ] },
    ],
    sources: [`${S(3)} slides 5–10`, STD],
  },
  'drrm-ptsd': {
    blocks: [
      'Slides: victims may suffer **PTSD, depression, sleeplessness, fatigue**; traumatic stress brings flashbacks, inability to concentrate, mood swings and withdrawal.',
      { gap: [
        { ul: ['Survivors cannot **work, rebuild or take decisions**, slowing economic recovery.', '**Avoidance** keeps people from returning home or school.', '**Relationships break down**; substance abuse and crime increase.', 'Children’s **learning and growth** suffer.', 'Rescuers and volunteers **burn out**.', 'So recovery must include **PSFA, counselling and mental health services**, with community support.'] },
      ] },
    ],
    sources: [`${S(1)} slides 43–45`, `${S(3)} slides 7–10`, STD],
  },
  'drrm-first-aid-role': {
    blocks: [
      { ul: [
        'Teaching first aid gives people **confidence** and **reduces panic**; they take **useful actions instead of blind panic** (e.g. cold water or blankets in a fire).',
        '**Medical camps** in affected areas; first aid kept ready and **given immediately**; the badly injured **sent to hospital**; **ambulances** ready.',
        'Saves lives before help arrives: **recovery position**, clearing the airway, **rescue breathing and CPR**, care of **burns** and **broken limbs**, **RICE** for sprains, stopping **bleeding**.',
        '**Psychosocial first aid** supports survivors emotionally in the first days to three weeks.',
      ] },
      { img: 'drrm-cpr' },
    ],
    sources: [`${S(3)} slides 16–28, 55–59, 84`],
  },
  'drrm-fire-first-aid': {
    blocks: [
      { ul: ['**Exit immediately**; if clothing catches fire, **do not run**; **drop and roll**; a shower douses fire quickly.', 'Check doors for heat with the **back of the hand**; stay **close to the floor**; never go back for possessions; call emergency services.'] },
      { h: 'First aid for burns' },
      { ul: ['Run severe burns under **cold water for at least 10 minutes** or until pain subsides.', '**Do not use adhesive dressings.**', 'Cover the burn with **clean material**; if no cotton, use a **plastic bag or cling film**.'] },
      { h: 'Smoke and unconsciousness' },
      { ul: ['If unconscious but breathing: **recovery position**.', 'If not breathing: tilt head back, clear the airway, give **rescue breaths**; if no pulse, **CPR** (15 compressions : 2 breaths, about 80 per minute).', 'Send the badly injured to hospital by ambulance.'] },
    ],
    sources: [`${S(3)} slides 18–28, 42–54`],
  },
  'drrm-landslide-awareness': {
    blocks: [
      { ul: ['Awareness is **low** because landslides are sudden and local and human memory is short; yet cumulative losses are highest in hilly areas.', 'SDMAs with the nodal agency **GSI** mobilise communities; **electronic and print media** spread awareness of land-use zoning.', '**Handbooks, posters and handbills** with landslide indicators and precautions displayed near prone sites, **in local languages**; **short video films**.', 'Sensitise decision makers and planners; **mock drills** in offices, schools and industries; knowledge-sharing workshops.'] },
    ],
    sources: [`${S(3)} slides 79–83`],
  },

  // ---------------- Unit IV ----------------
  'drrm-sikkim': {
    blocks: [
      'The **October 2023 Sikkim flash flood** came from a **glacial lake outburst (South Lhonak lake)** that swept down the Teesta valley, destroying the Chungthang dam, roads and bridges (background, not in your notes). Emergency services needed:',
      { h: 'During' },
      { ul: ['**Early warning and evacuation** downstream; sirens and alerts.', '**Search and rescue** by NDRF, SDRF, Army and ITBP, including air rescue of stranded people and tourists.', '**First aid and medical camps**, ambulances, field hospitals.', '**Relief camps**: food, drinking water, shelter, sanitation.'] },
      { h: 'After' },
      { ul: ['Restore **roads, bridges, power and communication** (Border Roads).', 'Search for the missing; identification and support for families.', '**Psychosocial first aid** and counselling.', 'Damage and needs assessment, **compensation and insurance**, rehabilitation and reconstruction.', 'Risk mapping of glacial lakes and a **GLOF early warning** system (NDMA GLOF guidelines).'] },
    ],
    sources: [`${S(4)} slides 4–7`, `${S(3)} slides 16–17`, STD],
  },
  'drrm-rehab-flood': {
    blocks: [
      '**Rehabilitation and reconstruction** assistance limits the need for relief and allows development to proceed, increasing the **resilience of food systems** against future disasters; rehabilitation professionals reduce mortality and disability (slides).',
      { gap: [
        { steps: ['**Damage and needs assessment** (sector-wise PDNA).', '**Interim relief**: temporary shelter, cash aid, food rations, health and psychosocial care.', '**Restore services**: drinking water, sanitation, power, roads, schools, health centres.', '**Livelihood restoration**: seeds, fertiliser, cattle, loans, **crop insurance claims** (PMFBY), cash-for-work.', '**Reconstruction of houses**: on **raised plinths**, away from the flood plain (flood-plain zoning), flood-resistant materials.', '**Build Back Better**: embankments, drains, early warning, community preparedness.', 'Monitor and involve the community throughout.'] },
      ] },
    ],
    sources: [`${S(4)} slide 7`, STD],
  },
  'drrm-facilities': {
    blocks: [
      { ul: [
        '**Institutions**: NDMA, SDMA, DDMA, NDRF/SDRF, NIDM; **EOCs** with communication systems (SDMA function).',
        '**Early warning** systems and dissemination (IMD, CWC, INCOIS; radio, TV, SMS).',
        '**Rescue and relief** teams, boats, equipment; **military and civil defence** support; trained **civic volunteers** (Aapda Mitra) with a **community emergency stockpile**.',
        '**Medical** facilities: first aid, medical camps, ambulances, hospitals.',
        '**Shelters**: cyclone shelters, safe public buildings, relief camps with food, water, sanitation.',
        '**Transport and communication**: all-weather roads, alternate routes (GIS maps).',
        '**Funds and insurance**: SDRF/NDRF, PMFBY and other schemes.',
        '**GIS and remote sensing** for planning and damage assessment.',
      ] },
    ],
    sources: [`${S(4)} slides 3–42`],
  },
  'drrm-ddma-roles': {
    blocks: [
      'The **DDMA** is headed by the **District Collector** / DM, with the elected representative of the local authority as **co-chairperson**; it ensures the NDMA and SDMA guidelines are followed by all departments and local authorities in the district.',
      { gap: [
        { ul: ['Prepare the **district DM plan** and **response plan**; coordinate and monitor implementation.', 'Identify **vulnerable areas** and take prevention and mitigation measures.', 'Ensure **building codes** and safety standards are followed.', 'Organise **training, awareness and mock drills**; set up **early warning** and communication.', 'Maintain **stockpiles**, identify **shelters** and relief centres.', 'Direct **rescue, relief and evacuation**; requisition resources in an emergency.', 'Coordinate with NGOs, volunteers, the SDMA and NDRF.'] },
      ] },
    ],
    sources: [`${S(2)} slide 29`, `${S(4)} slide 8`, 'DM Act 2005, Sec. 30'],
  },
  'drrm-district-framework': {
    blocks: [
      'The framework is **hierarchical**: **national (NDMA) → state (SDMA) → district (DDMA) → local** (municipal/panchayat authorities, civic volunteers).',
      { img: 'drrm-legal-stakeholders' },
      { ul: ['**DDMA**: chaired by the District Collector/DM with the local elected representative as co-chair; implements NDMA and SDMA guidelines in the district.', '**District administration** and **District Disaster Management Officer** coordinate line departments (police, health, revenue, fire).', '**Local authorities**: Panchayati Raj Institutions, municipalities, cantonment boards and town planning bodies control civic services.', '**Civic volunteers**: citizens first on the scene; Aapda Mitra volunteers (200 per district).', 'The **district collector** has command and control: requisition resources, seek help from the Army, enforce quarantine.'] },
    ],
    sources: [`${S(2)} slides 29–30`, `${S(4)} slides 8, 20–24`],
  },
  'drrm-response-phase': {
    blocks: [
      'The **response phase** includes **search and rescue**, fulfilling **basic humanitarian needs** of victims, and **assistance by regional, national and international bodies**; response means efforts to **minimise the hazards created by a disaster**.',
      { gap: [
        { ul: ['Activate the **EOC** and incident command; issue warnings and **evacuate**.', '**Search and rescue** (NDRF, SDRF, Army, volunteers).', '**First aid and medical care**; ambulances.', '**Relief camps**: food, water, sanitation, shelter.', 'Restore **communication, power and roads**.', '**Damage and needs assessment**.', 'Coordinate agencies, NGOs and volunteers; **public information**.'] },
      ] },
    ],
    sources: [`${S(4)} slides 27–30`, STD],
  },
  'drrm-pdna': {
    blocks: [
      'After the immediate response, a **post-disaster needs assessment (PDNA)** estimates damage and recovery needs; the slides mention needs assessment for immediate relief and early recovery.',
      { gap: [
        { table: { head: ['Sector', 'Assessed'], rows: [
          ['**Social**', 'Housing, health, education, culture'],
          ['**Productive**', 'Agriculture and livestock, industry, commerce, tourism'],
          ['**Infrastructure**', 'Transport, power, water and sanitation, communication'],
          ['**Cross-cutting**', 'Environment, governance, gender, disaster risk reduction, livelihoods'],
        ] } },
        'For each sector: **damage** (destroyed assets), **losses** (lost income and production) and **needs** (cost of recovery and reconstruction, “Build Back Better”) are estimated and combined into a recovery strategy.',
      ] },
    ],
    sources: [`${S(4)} slide 6`, STD],
  },
  'drrm-insurance': {
    blocks: [
      { ul: ['**SDRF/NDRF** funds cover only immediate relief and rehabilitation, which is not sufficient; **insurance** mobilises immediate, liquid funds; mandating insurance of government assets reduces the gap between economic and uninsured losses.', 'Disasters are low-probability, high-cost events, usually **excluded** from standard policies (acts of God); a comprehensive **home insurance** plan covers floods, earthquakes, lightning, storms, fires, riots.'] },
      { table: { head: ['Scheme', 'Features'], rows: [
        ['**PMFBY**', 'Food crops, oilseeds, horticultural crops; premium shared by Centre and State; prevented sowing up to 25%; farm-level assessment of inundation, hail, landslide; post-harvest cover 14 days; remote sensing and drones'],
        ['**WBCIS**', 'Pays when weather indices deviate from the guaranteed index; hail and cloudburst per farm; premiums: Kharif 2%, Rabi 1.5%, commercial 5%'],
        ['**CPIS**', 'Coconut palms; Rs 9–14 per palm; 50–75% premium subsidy; claim = input-cost loss'],
        ['**UPIS** (pilot)', '7 sections (crop, PMJJBY life, PMSBY accident, student safety, household, implements, tractor); crop compulsory + 2; single window'],
      ] } },
    ],
    sources: [`${S(4)} slides 31–37`],
  },
  'drrm-rs-gis': {
    blocks: [
      { ol: ['Satellite imagery (QuickBird, SPOT, IKONOS) for GIS data.', 'Base maps of different themes.', 'Thematic maps (hydro-geomorphology, slope, terrain) and **DEM** for planning.', 'Macro and micro maps for **vulnerability and threat**.', '**Safe zones** for rehabilitation.', 'Road maps for **alternate routes and shelters**.', '**Evacuation** planning.', '**Rehabilitation and reconstruction** management.', 'Suitable sites for **houses and shelters**; **no-construction** areas; locating **hospitals**.'] },
    ],
    sources: [`${S(4)} slides 38–42`],
  },
  'drrm-gis-decision': {
    blocks: [
      'GIS **models, analyses and displays spatial data and community vulnerability**; overlaying **hazard locations with critical infrastructure** determines **event impact and mitigation requirements**, and gives real-time location for situational awareness (slides).',
      { img: 'drrm-landslide-hazard-map' },
      { gap: [
        { ul: ['**Weighted overlay** of layers (slope, geology, soil, rainfall, land use, drainage) produces **hazard zonation** maps from very low to very high hazard.', 'Overlay with **population and infrastructure** gives **risk maps**: which villages, roads and hospitals are at risk.', 'Decisions: where **not to build** (zoning), where to **strengthen** structures, **evacuation priorities**, siting of **shelters and EWS sensors**, allocating funds.', 'Maps update quickly with new satellite or field (mobile GIS) data, so decisions stay current.'] },
      ] },
    ],
    sources: [`${S(4)} slides 38–42`, `${S(5)} slide 18`, STD],
  },
  'drrm-satellite': {
    blocks: [
      'The slides list **satellite imagery (remote sensing data)** for GIS base and thematic maps, vulnerability maps and **post-disaster** assessment.',
      { gap: [
        { compare: [
          { title: 'Forest fires', items: ['**Thermal sensors** (MODIS, VIIRS) detect **active fire hotspots** several times a day', 'Forest Survey of India sends **SMS fire alerts** to forest officers', 'Maps **burnt area** and smoke plumes; identifies **fire-vulnerable areas** (Telangana slides)'] },
          { title: 'Floods', items: ['**Optical and radar (SAR)** imagery maps **inundation**, even through clouds', 'Tracks the **spread and recession** of water day by day', 'Identifies **affected villages, crops and roads** for relief and damage assessment (NRSC flood maps)'] },
        ] },
      ] },
    ],
    sources: [`${S(4)} slide 41`, `${S(5)} slide 54`, STD],
  },
  'drrm-intranet': {
    blocks: [
      'The slides stress **information sharing, knowledge platforms** (SDMA), and GIS linking people and processes for **situational awareness**.',
      { gap: [
        { compare: [
          { title: 'Intranet', items: ['A **private network inside** an organisation (e.g. an SDMA or district administration)', 'Shares **DM plans, resource inventories, contact lists, SOPs and situation reports** securely among staff', 'Keeps working when the public internet is overloaded'] },
          { title: 'Extranet', items: ['Extends the intranet to **authorised partners**: NDRF, hospitals, NGOs, other departments, neighbouring districts', '**Real-time coordination** of rescue and relief, requests for resources, tracking of supplies', 'Avoids duplication and gaps in relief'] },
        ] },
        'Example: the India Disaster Resource Network (IDRN), an online inventory of equipment and trained people that authorised officers query during emergencies.',
      ] },
    ],
    sources: [`${S(4)} slides 15, 38–40`, STD],
  },

  // ---------------- Unit V ----------------
  'drrm-capacity-plan': {
    blocks: [
      'Capacity building strengthens the **competencies and skills** of a community so it can drive DRR itself; it must be **multi-stakeholder, locally owned and ongoing**, through **human resource, organisational and institutional development**.',
      { steps: [
        '**Identify volunteers** in vulnerable areas (youth, NSS/NCC, women’s groups).',
        '**Train** them using standard modules (Aapda Mitra): flood rescue, first aid, search and rescue, fire safety, shelter management, PSFA.',
        '**Equip** them with personal protective equipment and **emergency responder kits**; create a **community emergency stockpile**.',
        '**Organise** them into teams linked to the DDMA, SDRF and the village plan (organisational development).',
        '**Institutionalise**: training through state ATIs and NIDM; refresher courses; certification.',
        '**Practise** with mock drills; **evaluate** after drills and real events.',
      ] },
    ],
    sources: [`${S(5)} slides 3–4`, `${S(4)} slides 20–24`],
  },
  'drrm-struct-nonstruct': {
    blocks: [
      { compare: [
        { title: 'Structural (modify hazard)', items: ['Physical construction or engineering for hazard resistance', 'Flood: dams, levees, flood walls, reservoirs, erosion control', 'Earthquake: strengthening foundations, columns, walls, diaphragms and connections', 'Fire: exits, extinguishers, alarms, smoke detectors, evacuation routes', 'Landslide: retaining walls, piles, drainage', 'Drought: dams, appropriate crops'] },
        { title: 'Non-structural (modify vulnerability)', items: ['What people and society do; not physical', 'Flood: flood-plain policies, flood proofing, forecasting and warning, insurance, awareness', 'Earthquake: building codes, land-use laws, research, awareness', 'Fire: code changes, hazard zoning, fire plans, mock drills', 'Landslide: preparedness, EWS, mapping', 'Drought: policies, awareness, knowledge, public commitment'] },
      ] },
    ],
    sources: [`${S(5)} slides 6–10, 26–32`],
  },
  'drrm-cyclone-guidelines': {
    blocks: [
      'The cyclone measures in the slides follow the NDMA guidelines:',
      { ul: ['**Structural**: lifeline infrastructure safety; **multi-purpose cyclone shelters and cattle mounds**; **cyclone-resistant housing** standards; **all-weather roads**; maintained **drains and canals**; **saline embankments**.', '**Non-structural**: **early warning** interpretation, **community-based dissemination**, benchmarks for surge levels and safe zones, **village response plans**, **safety kits**, **mock drills**; coastal zone management; awareness and capacity development.'] },
      { gap: [
        '**Critical analysis**:',
        { compare: [
          { title: 'Strengths', items: ['Deaths fell from ~10,000 (Odisha 1999) to a few dozen (Phailin 2013, Fani 2019)', 'IMD warnings now accurate 3–5 days ahead', 'Shelters and evacuation of lakhs of people', 'Community involvement and bio-shields'] },
          { title: 'Gaps', items: ['Last-mile warning in remote villages', 'Shelter maintenance; insecurity of women and poor sanitation in shelters', 'Weak enforcement of resistant building codes', 'Livelihood, housing and power losses still very high', 'Mangroves still being lost'] },
        ] },
      ] },
    ],
    sources: [`${S(5)} slides 11–13`, `${S(3)} slides 71, 74–75`, STD],
  },
  'drrm-drr-strategies': {
    blocks: [
      '**DRR strategies** give a district, country or region **strategic direction** to become resilient, with **goals, targets, indicators and timeframes**; in line with **Sendai 2015–2030** they **prevent new risk, reduce existing risk and strengthen resilience**, and let civil society hold governments accountable.',
      { h: 'Five elements of a national DRR strategy' },
      { ol: ['Strong **governance and legal frameworks**.', 'Comprehensive **understanding of disaster risk** and coping capacities.', 'Sufficient and stable **financial resources**.', '**Technical and institutional** capacities.', 'Mechanisms to **follow up, assess and publicly report**.'] },
      { img: 'drrm-sendai-targets' },
      'Sendai targets: reduce **mortality, affected people, economic loss, infrastructure damage**; increase **DRR strategies, international cooperation, early warning access**.',
    ],
    sources: [`${S(5)} slides 33–40`],
  },
  'drrm-ndma-guidelines': {
    blocks: [
      { ul: ['The **National Disaster Management Guidelines** are issued by the **NDMA** as **guiding principles** for the DM plans of **states, ministries and departments**.', 'A total of **33 documents**, e.g. cold wave, **glacial lake outburst floods**, landslides, chemical disasters, earthquakes, cyclones, floods, **school safety, hospital safety, medical preparedness**.', 'Under the guidelines the **National Disaster Management Plan** (2016, updated 2018) aims to make India **disaster resilient**; its objectives follow the Sendai priorities: understand risk, strengthen governance, invest in DRR, improve preparedness, **Build Back Better**, prevent disasters, enhance resilience.', 'NDMA also lays down guidelines for **state plans, departmental plans, minimum standards of relief** and **NIDM**.'] },
    ],
    sources: [`${S(5)} slides 41–45`, `${S(4)} slides 9–11`],
  },
  'drrm-national-policy': {
    blocks: [
      'The NDMA’s policy framework conforms to the **ISDR, the Rio Declaration, the MDGs and the Hyogo Framework**; its themes: **community-based DM** with last-mile integration, **capacity development**, **consolidation of best practices**, **cooperation** at all levels, and **compliance and coordination** for multi-sectoral synergy. Vision: “a **safer and disaster resilient India** by a holistic, pro-active, technology driven and sustainable development strategy… fostering a **culture of prevention, preparedness and mitigation**”.',
      { gap: [
        '**National Policy on Disaster Management, 2009** objectives:',
        { ul: ['A **culture of prevention, preparedness and resilience** through knowledge and education.', 'Mitigation based on **technology, traditional wisdom and environmental sustainability**.', '**Mainstreaming DM** into development planning.', 'Institutional and **techno-legal** frameworks and compliance.', 'Effective **early warning**, communication and **response**.', 'Caring for **vulnerable sections**; **Build Back Better** reconstruction.', 'Productive partnership with the **media**, communities and NGOs.'] },
      ] },
    ],
    sources: [`${S(4)} slides 9–12`, STD],
  },
  'drrm-offences': {
    blocks: [
      'The DM Act 2005 (after the 2004 tsunami; MHA nodal ministry) prescribes penalties (Sections 51–60):',
      { gap: [
        { table: { head: ['Offence', 'Penalty'], rows: [
          ['**Obstructing** an officer or refusing a lawful direction (Sec. 51)', 'Up to 1 year jail, fine or both; up to 2 years if it causes loss of life'],
          ['**False claim** for relief or benefit (Sec. 52)', 'Up to 2 years and fine'],
          ['**Misappropriation** of relief money or materials (Sec. 53)', 'Up to 2 years and fine'],
          ['**False alarm or warning** causing panic (Sec. 54)', 'Up to 1 year or fine'],
          ['**Failure of an officer** to perform duty (Sec. 56)', 'Up to 1 year or fine'],
          ['Contravening a **requisition order** (Sec. 57)', 'Up to 1 year, fine or both'],
          ['Offences by **companies** and **government departments** (Sec. 55, 58)', 'The person in charge or head of department is liable unless they show due diligence'],
        ] } },
      ] },
    ],
    sources: [`${S(5)} slides 46–49`, 'DM Act 2005, Sections 51–60'],
  },
  'drrm-legal-powers': {
    blocks: [
      'Under the **DM Act 2005**, the **NDMA** frames **policies, plans and guidelines**; the **NEC** prepares the National Plan; **SDMAs and DDMAs** draw up state and district plans; the **NDRF** responds; the Act creates funds such as the **National Disaster Response Fund**.',
      { gap: [
        { ul: ['Lay down **binding plans and guidelines** for departments.', 'Give **directions** to any department, authority or person.', '**Requisition** resources, premises and vehicles for rescue and relief (with compensation).', 'Order **evacuation** and control movement in affected areas.', '**Procure** relief materials in emergencies without normal tendering.', 'Prosecute **offences** under Sections 51–60.'] },
      ] },
    ],
    sources: [`${S(5)} slides 46–49`, 'DM Act 2005, Sections 24, 30, 34, 50, 65'],
  },
}
