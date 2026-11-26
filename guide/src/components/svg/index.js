// Hand-drawn SVG diagrams for things the notes don't illustrate (or illustrate wrongly).
// Keys are matched by scripts/check-content.mjs — keep one per line in the form  'id': {
import { SixHats, AffinityDiagram, ValuePropositionCanvas } from './design.jsx'
import {
  FdsVenn, FdsDikw, FdsBoxplot, FdsBroadcast, FdsIndexing, FdsGroupby, FdsHypothesis, FdsRegressionCt, FdsKmeansCt, FdsPca,
} from './fds-models.jsx'
import {
  BdaVs, BdaAnalyticArch, BdaBiDs, BdaHadoopStack, BdaHdfsArch, BdaHdfsRead, BdaEtlElt, BdaIngestion, BdaMapReduce, BdaJoins, BdaSecondarySort,
} from './bda-models.jsx'
import {
  PdtStages, PdtLinearLateral, PdtDivergeConverge, PdtEmpathySympathy, PdtImmersion, PdtDfv,
} from './pdt-models.jsx'

export const svgDiagrams = {
  'six-hats': { Component: SixHats, caption: 'Edward de Bono\'s Six Thinking Hats: everyone wears the same hat at the same time.' },
  'affinity': { Component: AffinityDiagram, caption: 'Affinity diagram: each observation goes on a sticky note, then similar notes are clustered and each cluster gets a theme heading.' },
  'value-prop': { Component: ValuePropositionCanvas, caption: 'Value proposition canvas: match what you offer (left) to what the customer needs (right).' },
  'fds-venn': { Component: FdsVenn, caption: "Data science sits at the intersection of statistics, computer science and domain knowledge." },
  'fds-dikw': { Component: FdsDikw, caption: "The DIKW (data, information, knowledge, wisdom) pyramid." },
  'fds-boxplot': { Component: FdsBoxplot, caption: "Box plot of the Class Test I complaint data." },
  'fds-broadcast': { Component: FdsBroadcast, caption: "Vectorised element-wise operations and broadcasting." },
  'fds-indexing': { Component: FdsIndexing, caption: "Class Test I question 7(b): NumPy row, column, slice and Boolean indexing." },
  'fds-groupby': { Component: FdsGroupby, caption: "Class Test II question 4(a): group by department and average the salary (split–apply–combine)." },
  'fds-hypothesis': { Component: FdsHypothesis, caption: "A two-tailed hypothesis test at α = 0.05." },
  'fds-regression-ct': { Component: FdsRegressionCt, caption: "Class Test II question 7(a): the fitted regression line and residuals." },
  'fds-kmeans-ct': { Component: FdsKmeansCt, caption: "Class Test II question 7(b): k-means with K = 3." },
  'fds-pca': { Component: FdsPca, caption: "Principal component analysis." },
  'bda-vs': { Component: BdaVs, caption: "The five Vs of big data." },
  'bda-analytic-arch': { Component: BdaAnalyticArch, caption: "A typical analytical architecture for big data." },
  'bda-bi-ds': { Component: BdaBiDs, caption: "Business intelligence compared with data science." },
  'bda-hadoop-stack': { Component: BdaHadoopStack, caption: "The Hadoop stack and ecosystem." },
  'bda-hdfs-arch': { Component: BdaHdfsArch, caption: "HDFS architecture: NameNode, DataNodes, blocks and replication." },
  'bda-hdfs-read': { Component: BdaHdfsRead, caption: "Anatomy of an HDFS file read (and the write pipeline)." },
  'bda-etl-elt': { Component: BdaEtlElt, caption: "ETL compared with ELT." },
  'bda-ingestion': { Component: BdaIngestion, caption: "Data ingestion tools in the Hadoop ecosystem." },
  'bda-mapreduce': { Component: BdaMapReduce, caption: "MapReduce data flow for word count." },
  'bda-joins': { Component: BdaJoins, caption: "Map-side join compared with reduce-side join." },
  'bda-secondary-sort': { Component: BdaSecondarySort, caption: "Secondary sorting in MapReduce." },
  'pdt-stages': { Component: PdtStages, caption: "The five stages of design thinking, with iteration." },
  'pdt-linear-lateral': { Component: PdtLinearLateral, caption: "Linear (vertical) thinking compared with lateral thinking." },
  'pdt-diverge-converge': { Component: PdtDivergeConverge, caption: "Divergent and convergent thinking." },
  'pdt-empathy-sympathy': { Component: PdtEmpathySympathy, caption: "Empathy compared with sympathy." },
  'pdt-immersion': { Component: PdtImmersion, caption: "Steps of an immersion activity." },
  'pdt-dfv': { Component: PdtDfv, caption: "Desirability, feasibility and viability." },
}
