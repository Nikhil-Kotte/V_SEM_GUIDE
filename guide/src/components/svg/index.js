// Hand-drawn SVG diagrams for things the notes don't illustrate (or illustrate wrongly).
// Keys are matched by scripts/check-content.mjs — keep one per line in the form  'id': {
import { SixHats, AffinityDiagram, ValuePropositionCanvas } from './design.jsx'
import { ElbowChart } from './data.jsx'
import { ObjectOrientedArchitecture } from './se.jsx'
import {
  SeCmmi, SeCbd, SeReqTasks, SeRayleigh, SeEstimationDecomposition, SeFlowGraph, SeBlackBox, SeFtr,
} from './se-models.jsx'
import {
  FdsVenn, FdsLifecycle, FdsDataTypes, FdsPreprocess, FdsDikw, FdsAnalytics, FdsSkew, FdsCorrelation, FdsBoxplot, FdsNormal, FdsBroadcast, FdsIndexing, FdsGroupby, FdsHypothesis, FdsAnalysisTypes, FdsRegressionCt, FdsKmeansCt, FdsPca,
} from './fds-models.jsx'
import {
  BdaVs, BdaAnalyticArch, BdaBiDs, BdaHadoopStack, BdaHdfsArch, BdaHdfsRead, BdaEtlElt, BdaIngestion, BdaMapReduce, BdaJoins, BdaSecondarySort,
} from './bda-models.jsx'
import {
  PdtStages, PdtLinearLateral, PdtDivergeConverge, PdtEmpathySympathy, PdtImmersion, PdtDfv,
} from './pdt-models.jsx'

export const svgDiagrams = {
  'elbow': { Component: ElbowChart, caption: 'Elbow method: plot WCSS against k and pick the k where the curve bends (adding more clusters stops helping much).' },
  'six-hats': { Component: SixHats, caption: 'Edward de Bono\'s Six Thinking Hats: everyone wears the same hat at the same time.' },
  'affinity': { Component: AffinityDiagram, caption: 'Affinity diagram: each observation goes on a sticky note, then similar notes are clustered and each cluster gets a theme heading.' },
  'value-prop': { Component: ValuePropositionCanvas, caption: 'Value proposition canvas: match what you offer (left) to what the customer needs (right).' },
  'se-arch-oo': { Component: ObjectOrientedArchitecture, caption: 'Object-oriented architecture: each component (object) encapsulates its data and the operations on it; components cooperate by message passing.' },
  'se-cmmi': { Component: SeCmmi, caption: "CMMI staged maturity levels." },
  'se-cbd': { Component: SeCbd, caption: "Steps of component-based development." },
  'se-req-tasks': { Component: SeReqTasks, caption: "The seven requirements engineering tasks." },
  'se-rayleigh': { Component: SeRayleigh, caption: "Staffing over time: the Rayleigh–Norden curve." },
  'se-decomposition': { Component: SeEstimationDecomposition, caption: "Estimation by decomposition." },
  'se-flow-graph': { Component: SeFlowGraph, caption: "Basis path testing: flow graph, cyclomatic complexity and independent paths." },
  'se-black-box': { Component: SeBlackBox, caption: "Black-box testing: equivalence partitioning and boundary value analysis." },
  'se-ftr': { Component: SeFtr, caption: "Steps of a formal technical review." },
  'fds-venn': { Component: FdsVenn, caption: "Data science sits at the intersection of statistics, computer science and domain knowledge." },
  'fds-lifecycle': { Component: FdsLifecycle, caption: "The data science life cycle." },
  'fds-data-types': { Component: FdsDataTypes, caption: "Structured, semi-structured and unstructured data." },
  'fds-preprocess': { Component: FdsPreprocess, caption: "Major tasks in data preprocessing." },
  'fds-dikw': { Component: FdsDikw, caption: "The DIKW (data, information, knowledge, wisdom) pyramid." },
  'fds-analytics': { Component: FdsAnalytics, caption: "The four types of analytics." },
  'fds-skew': { Component: FdsSkew, caption: "Skewness: positions of the mean, median and mode." },
  'fds-correlation': { Component: FdsCorrelation, caption: "Positive, zero and negative correlation." },
  'fds-boxplot': { Component: FdsBoxplot, caption: "Box plot of the Class Test I complaint data." },
  'fds-normal': { Component: FdsNormal, caption: "The normal distribution and the empirical (68–95–99.7) rule." },
  'fds-broadcast': { Component: FdsBroadcast, caption: "Vectorised element-wise operations and broadcasting." },
  'fds-indexing': { Component: FdsIndexing, caption: "Class Test I question 7(b): NumPy row, column, slice and Boolean indexing." },
  'fds-groupby': { Component: FdsGroupby, caption: "Class Test II question 4(a): group by department and average the salary (split–apply–combine)." },
  'fds-hypothesis': { Component: FdsHypothesis, caption: "A two-tailed hypothesis test at α = 0.05." },
  'fds-analysis-types': { Component: FdsAnalysisTypes, caption: "Univariate, bivariate and multivariate analysis." },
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
