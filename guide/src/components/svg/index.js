// Hand-drawn SVG diagrams for things the notes don't illustrate (or illustrate wrongly).
// Keys are matched by scripts/check-content.mjs — keep one per line in the form  'id': {
import { SixHats, AffinityDiagram, ValuePropositionCanvas } from './design.jsx'
import {
  BdaAnalyticArch, BdaBiDs, BdaHdfsArch, BdaHdfsRead, BdaEtlElt, BdaIngestion, BdaJoins,
} from './bda-models.jsx'
import {
  PdtStages, PdtLinearLateral, PdtDivergeConverge, PdtEmpathySympathy, PdtImmersion, PdtDfv,
} from './pdt-models.jsx'

export const svgDiagrams = {
  'six-hats': { Component: SixHats, caption: 'Edward de Bono\'s Six Thinking Hats: everyone wears the same hat at the same time.' },
  'affinity': { Component: AffinityDiagram, caption: 'Affinity diagram: each observation goes on a sticky note, then similar notes are clustered and each cluster gets a theme heading.' },
  'value-prop': { Component: ValuePropositionCanvas, caption: 'Value proposition canvas: match what you offer (left) to what the customer needs (right).' },
  'bda-analytic-arch': { Component: BdaAnalyticArch, caption: "A typical analytical architecture for big data." },
  'bda-bi-ds': { Component: BdaBiDs, caption: "Business intelligence compared with data science." },
  'bda-hdfs-arch': { Component: BdaHdfsArch, caption: "HDFS architecture: NameNode, DataNodes, blocks and replication." },
  'bda-hdfs-read': { Component: BdaHdfsRead, caption: "Anatomy of an HDFS file read (and the write pipeline)." },
  'bda-etl-elt': { Component: BdaEtlElt, caption: "ETL compared with ELT." },
  'bda-ingestion': { Component: BdaIngestion, caption: "Data ingestion tools in the Hadoop ecosystem." },
  'bda-joins': { Component: BdaJoins, caption: "Map-side join compared with reduce-side join." },
  'pdt-stages': { Component: PdtStages, caption: "The five stages of design thinking, with iteration." },
  'pdt-linear-lateral': { Component: PdtLinearLateral, caption: "Linear (vertical) thinking compared with lateral thinking." },
  'pdt-diverge-converge': { Component: PdtDivergeConverge, caption: "Divergent and convergent thinking." },
  'pdt-empathy-sympathy': { Component: PdtEmpathySympathy, caption: "Empathy compared with sympathy." },
  'pdt-immersion': { Component: PdtImmersion, caption: "Steps of an immersion activity." },
  'pdt-dfv': { Component: PdtDfv, caption: "Desirability, feasibility and viability." },
}
