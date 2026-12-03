// Cover illustrations, one per subject, drawn like ballpoint sketches on a booklet cover.
// Colour comes from the parent: `color` is the subject's pen, `--art-tint` its light wash.
// Classes (see styles/paper.css → .art): f-tint, f-paper, f-ink, soft, hot, hl.

const Art = ({ children, className = '' }) => (
  <svg className={`art ${className}`} viewBox="0 0 200 140" aria-hidden="true" focusable="false">
    <g filter="url(#rough)">{children}</g>
  </svg>
)

// Design Thinking: an idea, a wall of sticky notes and the loop back.
function PDT() {
  return (
    <Art>
      <path className="hl" d="M44 16c17 0 28 12 28 26 0 10-5 16-10 22-3 4-4 8-4 12H30c0-4-1-8-4-12-5-6-10-12-10-22 0-14 11-26 28-26z" />
      <path d="M44 16c17 0 28 12 28 26 0 10-5 16-10 22-3 4-4 8-4 12H30c0-4-1-8-4-12-5-6-10-12-10-22 0-14 11-26 28-26z" />
      <path d="M30 84h28M32 92h24M38 100h12" />
      <path className="soft" d="M36 54l8-10 8 10M44 44v32" />
      <path className="hot" d="M44 2v6M12 14l5 5M76 14l-5 5M2 44h6M80 44h6" />
      <rect className="f-tint" x="98" y="14" width="34" height="34" transform="rotate(-6 115 31)" />
      <rect className="f-paper" x="142" y="20" width="34" height="34" transform="rotate(5 159 37)" />
      <rect className="hl" x="104" y="62" width="34" height="34" transform="rotate(4 121 79)" />
      <rect x="104" y="62" width="34" height="34" transform="rotate(4 121 79)" />
      <rect className="f-tint" x="148" y="66" width="34" height="34" transform="rotate(-5 165 83)" />
      <path className="soft" d="M105 26l20-2M106 34l14-1.500M150 32l20 2M150 40l12 1M111 76l20 1.500M111 84l12 1M154 80l20-2M155 88l12-1" />
      <path d="M92 124c22 10 62 10 84-4" />
      <path d="M168 114l9 6-9 8" />
      <path d="M100 116l-9 8 11 4" />
    </Art>
  )
}

// Disaster management: a house on stilts above flood waves, a warning siren and the DM cycle.
function DRRM() {
  return (
    <Art>
      <path className="f-tint" d="M22 70l30-24 30 24z" />
      <path d="M22 70l30-24 30 24z" />
      <rect className="f-paper" x="28" y="70" width="48" height="26" />
      <rect x="28" y="70" width="48" height="26" />
      <rect className="hl" x="46" y="78" width="12" height="18" />
      <path d="M32 96v18M72 96v18M52 96v18" />
      <path className="soft" d="M6 112c10-6 18 6 28 0s18 6 28 0 18 6 28 0M6 124c10-6 18 6 28 0s18 6 28 0 18 6 28 0" />
      <path className="hot" d="M108 30l10-14 10 14z" />
      <path d="M118 30v40M112 70h12" />
      <path className="hot" d="M132 18c6 4 6 12 0 16M138 12c10 7 10 21 0 28" />
      <circle className="f-tint" cx="160" cy="96" r="24" />
      <path d="M160 72a24 24 0 0 1 24 24M184 96a24 24 0 0 1-24 24M160 120a24 24 0 0 1-24-24M136 96a24 24 0 0 1 24-24" />
      <path d="M180 86l4 10 8-6M164 118l-8 6 2-10M140 106l-4-10-8 6M156 74l8-6-2 10" />
      <path className="soft" d="M152 96h16M160 88v16" />
    </Art>
  )
}

const COVERS = { pdt: PDT, drrm: DRRM }

export default function CoverArt({ id }) {
  const C = COVERS[id]
  return C ? <C /> : null
}
