// Hand-drawn Software Engineering diagrams (process models, agile, estimation, testing), built from
// the shared kit. Registered in ./index.js.
import { C, Svg, T, Box, Arr, Node } from './kit.jsx'

const TINT = ['var(--violet-tint)', 'var(--blue-tint)', 'var(--mint)', 'var(--yellow-tint)', 'var(--coral-tint)', 'var(--surface-2)']
const FW = ['Communication', 'Planning', 'Modelling', 'Construction', 'Deployment']

// ============================ UNIT I ============================

export function SeCmmi() {
  const L = [['1 Initial', 'ad hoc, chaotic; success depends on individuals'], ['2 Managed', 'basic project management: requirements, planning, tracking'], ['3 Defined', 'standard documented process for the organisation'], ['4 Quantitatively managed', 'process and product controlled with measurements'], ['5 Optimizing', 'continuous process improvement']]
  return (
    <Svg w={620} h={280} id="se-cmmi" label="CMMI staged maturity levels as a staircase from 1 Initial to 5 Optimizing">
      {L.map(([t], i) => {
        const [a, ...b] = t.split(' ')
        const words = b.join(' ').split(' ')
        const lines = words.length > 1 ? [`${a} ${words[0]}`, words.slice(1).join(' ')] : [t]
        return (
          <g key={t}>
            <rect x={20 + i * 116} y={230 - i * 40} width={116} height={40 + i * 40} fill={TINT[i]} stroke={C.line} />
            {lines.map((ln, k) => <T key={ln} x={78 + i * 116} y={250 - i * 40 + k * 15 - (lines.length - 1) * 7} size={11.5} weight={700}>{ln}</T>)}
          </g>
        )
      })}
      {L.slice().reverse().map(([t, s], i) => <T key={s} x={14} y={18 + i * 15} anchor="start" size={10.5}>{`${t.split(' ')[0]}: ${s}`}</T>)}
    </Svg>
  )
}

export function SeCbd() {
  const id = 'se-cbd'
  const S = ['Research and evaluate available components', 'Consider component integration issues', 'Design an architecture to hold the components', 'Integrate components into the architecture', 'Comprehensive testing']
  return (
    <Svg w={600} h={250} id={id} label="Component-based development steps, from evaluating COTS components to comprehensive testing">
      {S.map((s, i) => (
        <g key={s}>
          <Box x={120} y={8 + i * 48} w={360} h={36} fill={TINT[i]} label={`${i + 1}. ${s}`} size={11.5} />
          {i < 4 && <Arr id={id} x1={300} y1={44 + i * 48} x2={300} y2={56 + i * 48} />}
        </g>
      ))}
      <Box x={10} y={90} w={96} h={60} fill="var(--surface)" label="COTS" sub="component library" size={12} dash="5 3" />
      <Arr id={id} x1={106} y1={110} x2={118} y2={30} color={C.blue} />
    </Svg>
  )
}

// ============================ UNIT II ============================

export function SeReqTasks() {
  const id = 'se-req'
  const S = [['Inception', 'understand problem'], ['Elicitation', 'gather'], ['Elaboration', 'refine model'], ['Negotiation', 'resolve conflicts'], ['Specification', 'write the SRS'], ['Validation', 'review it'], ['Management', 'track changes']]
  return (
    <Svg w={640} h={200} id={id} label="Requirements engineering tasks: inception, elicitation, elaboration, negotiation, specification, validation, requirements management">
      {S.slice(0, 6).map(([t, s], i) => (
        <g key={t}>
          <Box x={4 + i * 106} y={20} w={96} h={56} fill={TINT[i]} label={t} sub="" size={11.5} />
          <T x={52 + i * 106} y={94} size={9.5}>{s}</T>
          {i < 5 && <Arr id={id} x1={100 + i * 106} y1={48} x2={108 + i * 106} y2={48} />}
        </g>
      ))}
      <Box x={110} y={130} w={420} h={44} fill={TINT[5]} label="Requirements management (throughout)" sub="identify, trace and control changes to requirements" size={12} />
    </Svg>
  )
}

// ============================ UNIT III ============================

export function SeRayleigh() {
  let d = 'M 50 200'
  for (let t = 0; t <= 1; t += 0.02) { const x = 50 + t * 480, y = 200 - 170 * (t * 3.2) * Math.exp(-((t * 3.2) ** 2) / 2) * 1.65; d += ` L ${x} ${y}` }
  return (
    <Svg w={580} h={240} id="se-ray" label="Rayleigh–Norden curve: staffing rises, peaks around delivery, then falls during maintenance">
      <line x1={50} y1={20} x2={50} y2={200} stroke="currentColor" strokeWidth="1.4" />
      <line x1={50} y1={200} x2={550} y2={200} stroke="currentColor" strokeWidth="1.4" />
      <path d={d} fill="none" stroke={C.blue} strokeWidth="2.4" />
      <line x1={200} y1={30} x2={200} y2={200} stroke={C.red} strokeDasharray="5 4" />
      <T x={200} y={22} size={10.5} color={C.red}>peak staffing ≈ delivery (t_d)</T>
      <T x={300} y={222} size={11}>Time</T>
      <g transform="translate(30 110) rotate(-90)"><T x={0} y={0} size={11}>Effort / staff</T></g>
      <T x={110} y={180} size={10}>design</T><T x={300} y={140} size={10}>build and test</T><T x={470} y={160} size={10}>maintenance</T>
    </Svg>
  )
}

export function SeEstimationDecomposition() {
  const id = 'se-dec'
  return (
    <Svg w={620} h={230} id={id} label="Decomposition techniques: problem-based estimation (LOC or FP) and process-based estimation, both after software sizing">
      <Box x={210} y={10} w={200} h={40} fill={TINT[3]} label="Software sizing" sub="fuzzy logic, function points, standard components, change" size={12} />
      <Arr id={id} x1={260} y1={50} x2={150} y2={80} /><Arr id={id} x1={360} y1={50} x2={470} y2={80} />
      <Box x={20} y={82} w={260} h={52} fill={TINT[1]} label="Problem-based estimation" sub="decompose functions; estimate LOC or FP each" size={12} />
      <Box x={340} y={82} w={260} h={52} fill={TINT[2]} label="Process-based estimation" sub="estimate effort per framework activity" size={12} />
      <Box x={20} y={150} w={125} h={40} fill="var(--surface)" label="LOC-based" size={11.5} />
      <Box x={155} y={150} w={125} h={40} fill="var(--surface)" label="FP-based" size={11.5} />
      <Arr id={id} x1={110} y1={134} x2={90} y2={148} /><Arr id={id} x1={190} y1={134} x2={215} y2={148} />
      <Box x={340} y={150} w={260} h={40} fill="var(--surface)" label="Use-case based, empirical (COCOMO)" size={11.5} />
      <T x={310} y={216} size={10.5}>Expected value (three-point): S = (s_opt + 4 s_m + s_pess) / 6</T>
    </Svg>
  )
}

// ============================ UNIT V ============================

export function SeFlowGraph() {
  const id = 'se-fg'
  const N = { 1: [120, 30], 2: [120, 90], 3: [120, 150], 4: [190, 205], 5: [120, 260], 6: [230, 90] }
  const E = [[1, 2], [2, 3], [2, 6], [3, 4], [3, 5], [4, 5], [5, 2]]
  const P = (a, b) => { const [x1, y1] = N[a], [x2, y2] = N[b]; const L = Math.hypot(x2 - x1, y2 - y1); const k = 17 / L; return [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, x2 - (x2 - x1) * k, y2 - (y2 - y1) * k] }
  return (
    <Svg w={620} h={300} id={id} label="Flow graph for basis path testing with six nodes; cyclomatic complexity 3 and three independent paths">
      {E.filter(([a, b]) => !(a === 5 && b === 2)).map(([a, b]) => { const [x1, y1, x2, y2] = P(a, b); return <Arr key={`${a}${b}`} id={id} x1={x1} y1={y1} x2={x2} y2={y2} /> })}
      <path d="M 104 266 C 20 250, 20 110, 104 94" fill="none" stroke="currentColor" strokeWidth="1.8" markerEnd={`url(#${id}-a)`} />
      {Object.entries(N).map(([n, [x, y]]) => <Node key={n} x={x} y={y} label={n} />)}
      <T x={62} y={180} size={10} color={C.red}>R1</T><T x={146} y={210} size={10} color={C.red}>R2</T><T x={240} y={250} size={10} color={C.red}>R3 (outside)</T>
      <g>
        {[[0, 'max = a[0]; i = 0;'], [0, 'while (i < n) {'], [1, 'if (a[i] > max)'], [2, 'max = a[i];'], [1, 'i++;'], [0, '} return max;']].map(([ind, code], k) => (
          <g key={code}>
            <T x={300 + ind * 16} y={28 + k * 18} anchor="start" mono size={11.5}>{code}</T>
            <T x={500} y={28 + k * 18} anchor="start" mono size={11.5} color={C.red}>{`// ${k + 1}`}</T>
          </g>
        ))}
        <T x={300} y={150} anchor="start" weight={700}>V(G) = E − N + 2 = 7 − 6 + 2 = 3</T>
        <T x={300} y={170} anchor="start">= P + 1 = 2 decisions + 1 = 3 = regions 3</T>
        <T x={300} y={204} anchor="start" weight={700}>Independent paths</T>
        <T x={300} y={224} anchor="start" mono size={11.5}>1-2-6</T>
        <T x={300} y={244} anchor="start" mono size={11.5}>1-2-3-4-5-2-6</T>
        <T x={300} y={264} anchor="start" mono size={11.5}>1-2-3-5-2-6</T>
      </g>
    </Svg>
  )
}

export function SeBlackBox() {
  return (
    <Svg w={620} h={190} id="se-bb" label="Equivalence partitioning and boundary value analysis for an input that must be between 18 and 60">
      <T x={310} y={18} weight={700}>Input: age must be 18 – 60</T>
      <rect x={30} y={50} width={160} height={40} fill="var(--coral-tint)" stroke={C.line} />
      <rect x={190} y={50} width={240} height={40} fill="var(--mint)" stroke={C.line} />
      <rect x={430} y={50} width={160} height={40} fill="var(--coral-tint)" stroke={C.line} />
      <T x={110} y={75} size={11.5} weight={700}>invalid: &lt; 18</T><T x={310} y={75} size={11.5} weight={700}>valid: 18 – 60</T><T x={510} y={75} size={11.5} weight={700}>invalid: &gt; 60</T>
      <T x={310} y={116} size={11}>Equivalence partitioning: one test per class, e.g. 10, 35, 70</T>
      {[[176, '17'], [190, '18'], [204, '19'], [416, '59'], [430, '60'], [444, '61']].map(([x, t]) => (
        <g key={t}><line x1={x} y1={90} x2={x} y2={136} stroke={C.red} strokeWidth="1.6" /><T x={x} y={152} size={11} weight={700} color={C.red}>{t}</T></g>
      ))}
      <T x={310} y={178} size={11}>Boundary value analysis: test at, just below and just above each boundary</T>
    </Svg>
  )
}

export function SeFtr() {
  const id = 'se-ftr'
  const S = [['Planning', 'work ready;leader picks team'], ['Preparation', 'reviewers study;the work product'], ['Review meeting', '3–5 people;≤ 2 hours'], ['Record and report', 'issues list;summary report'], ['Rework', 'producer fixes;leader checks']]
  return (
    <Svg w={620} h={150} id={id} label="Formal technical review: planning, preparation, review meeting, record and report, rework and follow-up">
      {S.map(([t, s], i) => (
        <g key={t}>
          <Box x={4 + i * 124} y={14} w={112} h={50} fill={TINT[i]} label={t} size={11.5} />
          <T x={60 + i * 124} y={84} size={9.5}>{s.split(';')[0]}</T>
          {s.includes(';') && <T x={60 + i * 124} y={98} size={9.5}>{s.split(';')[1]}</T>}
          {i < 4 && <Arr id={id} x1={116 + i * 124} y1={39} x2={126 + i * 124} y2={39} />}
        </g>
      ))}
      <T x={310} y={132} size={10.5}>Decision: accept, reject, or accept provisionally (minor fixes)</T>
    </Svg>
  )
}
