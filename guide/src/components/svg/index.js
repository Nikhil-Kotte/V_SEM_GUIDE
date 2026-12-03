// Hand-drawn SVG diagrams for things the notes don't illustrate (or illustrate wrongly).
// Keys are matched by scripts/check-content.mjs — keep one per line in the form  'id': {
import { SixHats, AffinityDiagram, ValuePropositionCanvas } from './design.jsx'
import {
  PdtStages, PdtLinearLateral, PdtDivergeConverge, PdtEmpathySympathy, PdtImmersion, PdtDfv,
} from './pdt-models.jsx'

export const svgDiagrams = {
  'six-hats': { Component: SixHats, caption: 'Edward de Bono\'s Six Thinking Hats: everyone wears the same hat at the same time.' },
  'affinity': { Component: AffinityDiagram, caption: 'Affinity diagram: each observation goes on a sticky note, then similar notes are clustered and each cluster gets a theme heading.' },
  'value-prop': { Component: ValuePropositionCanvas, caption: 'Value proposition canvas: match what you offer (left) to what the customer needs (right).' },
  'pdt-stages': { Component: PdtStages, caption: "The five stages of design thinking, with iteration." },
  'pdt-linear-lateral': { Component: PdtLinearLateral, caption: "Linear (vertical) thinking compared with lateral thinking." },
  'pdt-diverge-converge': { Component: PdtDivergeConverge, caption: "Divergent and convergent thinking." },
  'pdt-empathy-sympathy': { Component: PdtEmpathySympathy, caption: "Empathy compared with sympathy." },
  'pdt-immersion': { Component: PdtImmersion, caption: "Steps of an immersion activity." },
  'pdt-dfv': { Component: PdtDfv, caption: "Desirability, feasibility and viability." },
}
