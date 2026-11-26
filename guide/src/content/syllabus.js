// The full syllabus (R22A, V Sem CSE) exactly as given: this is the allowlist.
// Every topic card, PYQ, diagram and simulator must point at one of these ids.
// Anything not listed here is out of scope, even if an old paper asked it.

const T = (id, title, covers) => ({ id, title, covers })

export const syllabus = {
  fds: [
    {
      unit: 'I', title: 'Introduction, Data & Pre-processing', topics: [
        T('fds.u1.what', 'What Is Data Science?'),
        T('fds.u1.where', 'Where Do We See Data Science?'),
        T('fds.u1.related-fields', 'Data Science and Other Fields'),
        T('fds.u1.info-science', 'Data Science and Information Science'),
        T('fds.u1.computational-thinking', 'Computational Thinking'),
        T('fds.u1.skills-tools', 'Skills and Tools for Data Science'),
        T('fds.u1.ethics', 'Ethics, Bias and Privacy'),
        T('fds.u1.data-types', 'Data Types: Structured and Unstructured'),
        T('fds.u1.collections', 'Data Collections, Storage and Presentation'),
        T('fds.u1.cleaning', 'Data Cleaning'),
        T('fds.u1.integration', 'Data Integration'),
        T('fds.u1.transformation', 'Data Transformation'),
        T('fds.u1.reduction', 'Data Reduction'),
        T('fds.u1.discretization', 'Data Discretization'),
      ],
    },
    {
      unit: 'II', title: 'Analytics Techniques & Statistics', topics: [
        T('fds.u2.analysis-analytics', 'Data Analysis vs Data Analytics'),
        T('fds.u2.descriptive', 'Descriptive Analysis: Variables & Frequency Distribution'),
        T('fds.u2.diagnostic', 'Diagnostic Analytics and Correlation'),
        T('fds.u2.predictive-prescriptive', 'Predictive and Prescriptive Analytics'),
        T('fds.u2.exploratory-mechanistic', 'Exploratory and Mechanistic Analysis (Regression)'),
        T('fds.u2.attributes', 'Attributes and Their Types'),
        T('fds.u2.central-tendency', 'Central Tendency: Mean, Median, Mode'),
        T('fds.u2.dispersion', 'Measures of Dispersion'),
        T('fds.u2.skew-kurtosis', 'Skewness and Kurtosis'),
        T('fds.u2.covariance-correlation', "Covariance, Pearson's and Spearman's Correlation"),
        T('fds.u2.sampling-tests', 'Collecting Samples and Parametric Tests'),
        T('fds.u2.distributions', 'Distributions: Uniform, Normal, Exponential, Binomial'),
        T('fds.u2.cdf', 'Cumulative Distribution Function and Descriptive Statistics'),
      ],
    },
    {
      unit: 'III', title: 'NumPy and pandas', topics: [
        T('fds.u3.numpy-arrays', 'NumPy Arrays and Numerical Data Types'),
        T('fds.u3.shapes', 'Manipulating Array Shapes'),
        T('fds.u3.stacking-splitting', 'Stacking and Partitioning Arrays'),
        T('fds.u3.dtype-views', 'Changing Data Types; Views and Copies'),
        T('fds.u3.slicing-indexing', 'Slicing, Boolean and Fancy Indexing'),
        T('fds.u3.broadcasting', 'Broadcasting Arrays'),
        T('fds.u3.dataframes', 'Creating pandas DataFrames'),
        T('fds.u3.series', 'Understanding pandas Series'),
        T('fds.u3.quandl', 'Reading & Querying Quandl Data'),
        T('fds.u3.describe', 'Describing DataFrames'),
        T('fds.u3.group-join', 'Grouping & Joining DataFrames'),
        T('fds.u3.missing-pandas', 'Working with Missing Values'),
        T('fds.u3.pivot', 'Creating Pivot Tables'),
        T('fds.u3.dates', 'Dealing with Dates'),
      ],
    },
    {
      unit: 'IV', title: 'Data Cleaning, Correlation & Hypothesis Testing', topics: [
        T('fds.u4.cleaning', 'Data Cleaning & Filtering', 'exploring data, filtering to weed out noise, column-wise and row-wise filtration'),
        T('fds.u4.missing', 'Handling Missing Values: Dropping & Filling'),
        T('fds.u4.outliers', 'Handling Outliers'),
        T('fds.u4.encoding', 'Feature Encoding (One-hot, Label, Ordinal)'),
        T('fds.u4.correlation', 'Correlation & Types of Analysis', 'univariate, bivariate, multivariate'),
        T('fds.u4.titanic', 'Multivariate Analysis: Titanic Dataset'),
        T('fds.u4.hypothesis', 'Hypothesis Testing', 'principle, statsmodels library, average reading time, types of hypothesis testing'),
        T('fds.u4.ttest', 'T-test'),
      ],
    },
    {
      unit: 'V', title: 'Supervised & Unsupervised Learning', topics: [
        T('fds.u5.linear', 'Regression Analysis: Linear & Multiple Linear Regression'),
        T('fds.u5.multicollinearity', 'Multicollinearity & Removing It'),
        T('fds.u5.dummy', 'Dummy Variables'),
        T('fds.u5.model-dev', 'Developing a Regression Model'),
        T('fds.u5.metrics', 'Evaluating Performance: R², MSE, MAE, RMSE'),
        T('fds.u5.polynomial', 'Polynomial Regression'),
        T('fds.u5.logistic', 'Logistic Regression', 'regression models for classification, characteristics, types, advantages, disadvantages, scikit-learn'),
        T('fds.u5.pca', 'Dimensionality Reduction & PCA'),
        T('fds.u5.num-clusters', 'Finding the Number of Clusters (Elbow, Silhouette)'),
        T('fds.u5.kmeans', 'K-Means Clustering'),
        T('fds.u5.hierarchical', 'Hierarchical Clustering'),
        T('fds.u5.dbscan', 'DBSCAN'),
        T('fds.u5.spectral', 'Spectral Clustering'),
        T('fds.u5.cluster-metrics', 'Evaluating Clustering Performance', 'Davies-Bouldin, silhouette, Rand, Jaccard, F1, Fowlkes-Mallows'),
      ],
    },
  ],

  bda: [
    {
      unit: 'I', title: 'Introduction to Big Data', topics: [
        T('bda.u1.data-types', 'Data and Its Types'),
        T('bda.u1.sources', 'Sources of Data'),
        T('bda.u1.evolution', 'Evolution and Definition of Big Data'),
        T('bda.u1.characteristics', 'Characteristics of Big Data (3Vs / 5Vs)'),
        T('bda.u1.challenges-need', 'Challenges and Need for Big Data'),
        T('bda.u1.integration', 'Big Data Integration Process'),
        T('bda.u1.applications', 'Applications of Big Data'),
        T('bda.u1.bi-ds', 'Business Intelligence, Data Science and Analytics'),
        T('bda.u1.architecture', 'Typical Analytical Architecture'),
        T('bda.u1.analytics-types', 'Types of Analytics'),
      ],
    },
    {
      unit: 'II', title: 'Hadoop Ecosystem', topics: [
        T('bda.u2.need-hadoop', 'Requirement of the Hadoop Framework'),
        T('bda.u2.design-principles', 'Design Principles of Hadoop'),
        T('bda.u2.vs-rdbms', 'Hadoop vs SQL and RDBMS'),
        T('bda.u2.core-components', 'Core Components of Hadoop'),
        T('bda.u2.architecture', 'Hadoop Architecture'),
        T('bda.u2.h1-vs-h2', 'Hadoop 1 vs Hadoop 2'),
        T('bda.u2.hdfs-ops', 'HDFS Operations'),
        T('bda.u2.ingestion-layer', 'Data Ingestion Layer'),
        T('bda.u2.etl-elt', 'ETL and ELT'),
        T('bda.u2.ingestion-tools', 'Ingestion Tools in the Hadoop Ecosystem'),
        T('bda.u2.ingestion-types', 'Data Ingestion Types'),
      ],
    },
    {
      unit: 'III', title: 'MapReduce & YARN', topics: [
        T('bda.u3.mapreduce-intro', 'Introduction to MapReduce'),
        T('bda.u3.mapreduce-processing', 'Processing Data with MapReduce'),
        T('bda.u3.io-formats', 'MapReduce I/O Formats'),
        T('bda.u3.joins', 'Map-side Join and Reduce-side Join'),
        T('bda.u3.secondary-sort', 'Secondary Sorting'),
        T('bda.u3.pipelining', 'Pipelining MapReduce Jobs'),
        T('bda.u3.yarn-intro', 'Introduction to YARN'),
        T('bda.u3.yarn-arch', 'YARN Architecture'),
        T('bda.u3.yarn-manage', 'Managing Resources & Applications with YARN'),
      ],
    },
    {
      unit: 'IV', title: 'Hive & Pig', topics: [
        T('bda.u4.hive-intro', 'What is Hive'),
        T('bda.u4.hive-arch', 'Hive Architecture'),
        T('bda.u4.hive-types', 'Hive Data Types'),
        T('bda.u4.hive-formats', 'Hive File Formats & RCFile'),
        T('bda.u4.hiveql', 'HiveQL'),
        T('bda.u4.hive-udf', 'Hive UDFs'),
        T('bda.u4.pig-intro', 'What is Pig, Anatomy & Pig on Hadoop'),
        T('bda.u4.pig-types', 'Pig Data Types & Complex Types'),
        T('bda.u4.pig-run', 'Running Pig, Execution Modes & HDFS Commands'),
        T('bda.u4.pig-operators', 'Relational Operators & Eval Functions'),
        T('bda.u4.pig-udf', 'Piggy Bank & Pig UDFs'),
        T('bda.u4.pig-vs-hive', 'Pig vs Hive'),
      ],
    },
    {
      unit: 'V', title: 'Apache Spark', topics: [
        T('bda.u5.spark-intro', 'Introduction & Design Principles'),
        T('bda.u5.spark-pros-cons', 'Advantages & Disadvantages'),
        T('bda.u5.spark-arch', 'Layered Architecture'),
        T('bda.u5.rdd', 'Programming with RDDs: Creating RDDs'),
        T('bda.u5.ops', 'Spark Operations: Transformations & Actions'),
        T('bda.u5.dag', 'DAG in Apache Spark'),
        T('bda.u5.case-study', 'Case Study: Student Academic Data'),
      ],
    },
  ],

  pdt: [
    {
      unit: 'I', title: 'Engineering & Design Thinking', topics: [
        T('pdt.u1.impact', 'Impact of Science and Engineering'),
        T('pdt.u1.thinking-behaviour', 'Thinking and Behaviour'),
        T('pdt.u1.thinking-types', 'Types of Thinking: Linear, Lateral, Design'),
        T('pdt.u1.importance', 'Importance of Design Thinking & the Human-Centric Approach'),
        T('pdt.u1.phases', 'Phases of the Design Thinking Process'),
        T('pdt.u1.five-stage', 'The Five-Stage Model as an Iterative Method'),
        T('pdt.u1.applications', 'Applications of Design Thinking'),
      ],
    },
    {
      unit: 'II', title: 'Empathize Phase', topics: [
        T('pdt.u2.user-needs', 'Understanding the Unique Needs of the User'),
        T('pdt.u2.empathize', 'Empathizing with Users'),
        T('pdt.u2.steps', 'Steps in the Empathize Phase'),
        T('pdt.u2.developing-empathy', 'Developing Empathy Towards People'),
        T('pdt.u2.beginners-mind', "Beginner's Mindset (What? Why?)"),
        T('pdt.u2.immersion', 'Steps in an Immersion Activity'),
        T('pdt.u2.bodystorming', 'Bodystorming'),
      ],
    },
    {
      unit: 'III', title: 'Define Phase', topics: [
        T('pdt.u3.define', 'Define the Problem and Interpret the Result'),
        T('pdt.u3.analysis-synthesis', 'Analysis and Synthesis'),
        T('pdt.u3.persona-perspectives', 'Personas: Four Different Perspectives'),
        T('pdt.u3.persona-steps', 'Steps to Creating Personas'),
        T('pdt.u3.problem-statement', 'Problem Statement'),
        T('pdt.u3.affinity', 'Affinity Diagrams'),
        T('pdt.u3.empathy-map', 'Empathy Mapping'),
      ],
    },
    {
      unit: 'IV', title: 'Ideation Phase', topics: [
        T('pdt.u4.ideation', 'What is Ideation: Need & Uses'),
        T('pdt.u4.methods', 'Ideation Methods'),
        T('pdt.u4.brainstorming', 'Brainstorming & Its Rules'),
        T('pdt.u4.mind-maps', 'Mind Maps & Guidelines'),
        T('pdt.u4.games', 'Ideation Games'),
        T('pdt.u4.six-hats', 'Six Thinking Hats'),
        T('pdt.u4.doodling', 'Doodling for Creative Ideas'),
      ],
    },
    {
      unit: 'V', title: 'Prototyping & Testing', topics: [
        T('pdt.u5.prototype-types', 'Types of Prototyping'),
        T('pdt.u5.prototype-guidelines', 'Guidelines for Prototyping'),
        T('pdt.u5.storytelling', 'Storytelling', 'characteristics of good stories, reaching users through stories'),
        T('pdt.u5.prototype-importance', 'Importance of Prototyping'),
        T('pdt.u5.value-prop', 'Writing a Value Proposition'),
        T('pdt.u5.test-need', 'Why Test & User Feedback'),
        T('pdt.u5.user-test', 'Conducting a User Test'),
        T('pdt.u5.dfv', 'Desirable, Feasible & Viable'),
        T('pdt.u5.iterate', 'The Iterate Phase'),
      ],
    },
  ],
}

export const topicIndex = {}
for (const [subject, units] of Object.entries(syllabus)) {
  for (const u of units) for (const t of u.topics) topicIndex[t.id] = { ...t, subject, unit: u.unit }
}
