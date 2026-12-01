// BDA Unit V model answers (Apache Spark). Keyed by PYQ id. Follows the Unit-5 slides; material the
// slides do not cover but a past question needs is kept in `gap` callouts.
const U5 = 'BDA Unit-5 slides (Unit-5.pptx)'
const NB = 'Big_Data_Analytics_PySpark.ipynb'

const PYSPARK_PROGRAM = `from pyspark.sql import SparkSession
spark = SparkSession.builder.appName("MarksAnalysis").getOrCreate()
sc = spark.sparkContext

# each line: roll,name,subject,marks
lines  = sc.textFile("marks.csv")                                 # create RDD (from file)
recs   = lines.map(lambda l: l.split(","))                        # transformation: map
valid  = recs.filter(lambda r: r[3].isdigit())                    # transformation: filter
marks  = valid.map(lambda r: (r[2], int(r[3])))                   # transformation: map
total  = marks.reduceByKey(lambda a, b: a + b)                    # transformation: reduceByKey
names  = valid.map(lambda r: r[1]).distinct()                     # transformation: distinct

print(total.collect())                   # action: collect -> [('OS', 715), ('CN', 642), ...]
print("records:", valid.count())         # action: count
print("first:", valid.first())           # action: first
print(names.take(5))                     # action: take
print(marks.map(lambda x: x[1]).reduce(lambda a, b: a + b))   # action: reduce (grand total)
total.saveAsTextFile("output")           # action: saveAsTextFile`

const CASE_STUDY = `# Step 1: Load data
from pyspark.sql import SparkSession
spark = SparkSession.builder.appName("StudentAnalysis").getOrCreate()
df = spark.read.csv("students.csv", header=True, inferSchema=True)

# Step 2: Display data
df.show()

# Step 3: Find average marks by subject  (subject difficulty)
df.groupBy("Subject").avg("Marks").show()

# Step 4: Find top performers
df.orderBy(df.Marks.desc()).show()

# Step 5: Count students by subject
df.groupBy("Subject").count().show()

# Step 6: Find students scoring above 90
df.filter(df.Marks > 90).show()`

const SPARK_COMPONENTS = { table: { head: ['Component', 'Role'], rows: [
  ['**Driver program**', 'Central coordinator; contains the **SparkContext** (entry point). Translates the logical plan into a physical plan of **stages and tasks**, coordinates with the cluster manager to schedule tasks on executors, monitors the job'],
  ['**Cluster manager**', 'Allocates CPU and memory; decides which worker nodes the app uses: **Standalone**, **YARN**, **Apache Mesos**, **Kubernetes**'],
  ['**Executors**', 'Worker processes on worker nodes; run the tasks assigned by the driver and report results; store cached data in memory or on disk; handle shuffles'],
  ['**Worker nodes**', 'Machines where executors run; each can host multiple executors; tasks are distributed among them for parallel processing'],
] } }

export default {
  'bda-spark-what': {
    blocks: [
      '**Apache Spark** is an **open-source, distributed computing framework** used for processing and analysing large-scale datasets. It was developed at the **University of California, Berkeley** and is now maintained by the **Apache Software Foundation**. Spark processes big data **much faster than Hadoop MapReduce** by storing intermediate data **in memory (RAM)** instead of writing it to disk after every operation.',
      'It is a fast, general-purpose cluster computing framework supporting **batch processing, streaming, machine learning, graph processing and SQL analytics**.',
      { h: 'Features' },
      { ul: ['High-speed data processing.', '**In-memory computation** (Spark’s secret sauce).', 'Fault tolerance.', 'Distributed processing.', 'Multiple programming languages (polyglot programming).', 'Easy integration with Hadoop.', 'Supports machine learning and graph processing.'] },
      'Built-in libraries: **Spark SQL, MLlib, GraphX, Structured Streaming**. Applications: big data analytics, machine learning, real-time processing, financial analysis, healthcare analytics, interactive data analysis, social media analytics.',
    ],
    sources: [`${U5} slides 3–6`],
  },

  'bda-spark-vs-mr': {
    blocks: [
      'Apache Spark is an open-source, distributed, **in-memory** computing framework (UC Berkeley → Apache) for large-scale data processing. It differs from Hadoop MapReduce as follows:',
      { table: { head: ['Basis', 'MapReduce', 'Spark'], rows: [
        ['Intermediate data', 'Written to **disk** after every operation', 'Stored **in memory (RAM)**'],
        ['Speed', 'Slower', '**10–100 times faster**'],
        ['Workloads', 'Batch processing', 'Batch, streaming, SQL, machine learning, graph processing'],
        ['Iterative algorithms', 'Slow: data re-read every pass', 'Supported (data kept in memory)'],
        ['Fault tolerance', 'Task re-execution, HDFS replication', '**RDD lineage** recovers lost data automatically'],
        ['Ease of use', 'Java map and reduce code', 'APIs in Java, Scala, Python (PySpark), R'],
        ['Execution plan', 'Fixed map → shuffle → reduce', '**DAG** of stages and tasks, optimised'],
        ['Memory', 'Uses less memory', 'Consumes more memory, needs more RAM'],
      ] } },
      { h: 'Three key performance aspects' },
      { ol: ['**In-memory computation**: MapReduce writes intermediate output to disk after every step; Spark keeps it in RAM, so it is 10–100× faster.', '**Iterative algorithms and machine learning**: the same data is reused across passes; Spark keeps it in memory instead of reloading it each time.', '**DAG-based execution**: Spark builds one DAG of the whole job, and the DAG scheduler divides it into stages of parallel tasks, giving optimised scheduling and fewer unnecessary computations.'] },
    ],
    sources: [`${U5} slides 3, 7–10, 14, 24`],
  },

  'bda-spark-future': {
    blocks: [
      { h: 'Present (from the slides)' },
      { ul: ['Spark is a fast, general-purpose framework used for **big data analytics, machine learning, real-time data processing, financial analysis, healthcare analytics, interactive data analysis and social media analytics**.', 'It is a **unified engine** with built-in libraries: Spark SQL, MLlib, GraphX and Structured Streaming.', 'It runs on **Standalone, YARN, Mesos or Kubernetes** and integrates easily with Hadoop (HDFS, S3).', 'APIs in Java, Scala, Python (PySpark) and R.'] },
      { gap: [
        { h: 'Future' },
        { ul: ['**Cloud-native and Kubernetes** deployment; managed Spark on AWS EMR, Azure, Google Dataproc, Databricks.', '**Lakehouse** architectures (Delta Lake, Iceberg) with ACID tables on data lakes.', 'Deeper **AI/ML integration**: GPU acceleration, distributed deep learning.', 'Lower-latency **real-time** structured streaming.', 'DataFrame-centred APIs with automatic optimisation (Catalyst, adaptive query execution); pandas API on Spark and Spark Connect.'] },
      ] },
    ],
    sources: [`${U5} slides 4–8, 16`, 'Standard textbook coverage, not in your notes'],
  },

  'bda-spark-benefits': {
    blocks: [
      { h: 'Benefits (advantages)' },
      { ol: ['**High processing speed**: 10–100× faster than MapReduce.', '**In-memory computing.**', '**Easy programming.**', '**Supports multiple languages**: Java, Scala, Python, R.', '**Fault tolerant**: RDD lineage recovers lost data.', '**Supports iterative algorithms.**', '**Suitable for machine learning** (MLlib).', '**Supports real-time streaming.**'] },
      { h: 'Challenges (disadvantages)' },
      { ol: ['**Requires more RAM.**', '**Higher hardware cost.**', '**Not suitable for very small datasets.**', '**Complex cluster management.**', '**Consumes more memory than Hadoop MapReduce.**'] },
      { gap: 'Other challenges from textbooks: no file system of its own (depends on HDFS/S3), the small-files problem, manual tuning of partitions and memory, and micro-batch streaming latency.' },
    ],
    sources: [`${U5} slides 9–10`],
  },

  'bda-spark-components': {
    blocks: [
      'The **Spark framework** has built-in libraries on top of a core engine, and runtime components that execute applications.',
      { h: 'Built-in libraries' },
      { ul: ['**Spark SQL**: SQL analytics on structured data.', '**Spark MLlib**: machine learning.', '**Spark GraphX**: graph processing.', '**Spark Structured Streaming** (and the legacy Spark Streaming): real-time data processing.'] },
      'They are tightly integrated into the Spark ecosystem, which guarantees interoperability and high performance. Core abstractions: **RDDs** (data) and **DAGs** (execution plan).',
      { h: 'Runtime components' },
      { img: 'bda-spark-arch' },
      SPARK_COMPONENTS,
    ],
    sources: [`${U5} slides 5, 12–17`],
  },

  'bda-spark-arch': {
    blocks: [
      'Apache Spark operates on a **master–worker architecture**: a **driver program** manages the execution of tasks across a cluster of **worker nodes**. It relies on two main abstractions: **RDDs** and **DAGs**.',
      { img: 'bda-spark-arch' },
      { ul: [
        '**RDDs**: immutable collections of objects distributed across the cluster, created from storage (HDFS, S3) or from other RDDs by transformations; fault tolerant through lineage.',
        '**DAG**: represents the sequence of transformations on RDDs; Spark builds a DAG of stages and tasks, and the **DAG scheduler** divides it into stages whose tasks run in parallel, optimising the plan.',
      ] },
      { h: 'Components' },
      SPARK_COMPONENTS,
      { h: 'Execution flow' },
      { steps: ['The user submits an application; the driver starts and creates the SparkContext.', 'The driver coordinates with the cluster manager; executors start on worker nodes.', 'The driver turns the code into a DAG; the DAG scheduler divides it into stages and tasks.', 'Executors run the tasks in parallel and report results back to the driver.'] },
    ],
    sources: [`${U5} slides 11–17`],
  },

  'bda-spark-scala': {
    blocks: [
      { h: 'Architecture of Apache Spark' },
      { img: 'bda-spark-arch' },
      'Master–worker architecture on two abstractions, **RDDs** and **DAGs**. The **driver program** (with SparkContext) translates the program into stages and tasks; the **cluster manager** (Standalone, YARN, Mesos, Kubernetes) allocates resources; **executors** on worker nodes run tasks, cache data and report results.',
      'Spark provides APIs in **Java, Scala, Python (PySpark) and R** (design principle: ease of use).',
      { gap: [
        { h: 'Fundamentals of Scala' },
        'Spark itself is written in **Scala**, a JVM language combining object-oriented and functional programming.',
        { ul: ['**val vs var**: `val x = 10` is immutable (preferred), `var y = 5` is mutable.', '**Type inference**: `val name = "CBIT"` is a String.', '**Functions are first-class values**: `val square = (x: Int) => x * x`.', '**Higher-order functions**: `List(1,2,3).map(square)`.', '**Immutable collections**: List, Map, Set.', '**Case classes** and **pattern matching**.', '`object Main { def main(args: Array[String]) … }` as the entry point.'] },
        { h: 'Functional programming fundamentals' },
        { ul: ['**Pure functions** (no side effects).', '**Immutability**.', '**Higher-order and anonymous functions** (lambdas).', '**Lazy evaluation**.'] },
        'Spark’s RDD API is functional: RDDs are immutable, transformations take functions as arguments, and evaluation is lazy.',
        { code: 'val lines  = sc.textFile("hdfs:///data/words.txt")\nval counts = lines.flatMap(l => l.split(" "))\n                  .map(w => (w, 1))\n                  .reduceByKey(_ + _)\ncounts.collect().foreach(println)' },
      ] },
    ],
    sources: [`${U5} slides 7, 11–17`, 'Standard textbook coverage (Scala fundamentals)'],
  },

  'bda-driver': {
    blocks: [
      'The **Driver Program** is the **central coordinator** of a Spark application. It contains the **SparkContext**, the **entry point to Spark’s execution environment**.',
      { img: 'bda-spark-arch' },
      { h: 'Roles (slides)' },
      { ol: ['**Translates the application’s logical plan into a physical execution plan**, which is divided into **stages and tasks** (using the DAG and DAG scheduler).', '**Coordinates with the cluster manager** to schedule tasks across executors.', '**Monitors and manages** the overall execution of the Spark job.', 'Receives the **results** that executors report back.'] },
      { gap: 'Further detail from textbooks: the driver runs the application’s main(), retries failed tasks, recomputes lost partitions from lineage, hosts the Spark web UI (port 4040) and releases resources at the end (sc.stop()). If the driver fails, the whole application fails.' },
    ],
    sources: [`${U5} slides 15, 17`],
  },

  'bda-rdd': {
    blocks: [
      { h: 'Spark concepts' },
      { ul: ['**SparkContext / SparkSession**: entry point to Spark.', '**RDD**: the fundamental data structure.', '**Transformations** (create new RDDs) and **actions** (execute and return results).', '**DAG**: execution plan, divided into stages and tasks.', '**Driver, cluster manager, executors, worker nodes**.'] },
      { h: 'Resilient Distributed Dataset (RDD)' },
      'An **RDD** is the **fundamental data structure in Apache Spark**: an **immutable, fault-tolerant collection of distributed data processed in parallel**. RDDs follow **lazy evaluation**.',
      { ul: ['**Resilient**: Spark tracks **lineage** and recomputes lost partitions.', '**Distributed**: spread across the cluster.', '**Dataset**: a collection of objects.'] },
      { h: 'Creating RDDs (two ways)' },
      { code: 'from pyspark.sql import SparkSession\nspark = SparkSession.builder.appName("Example").getOrCreate()\n\nrdd = spark.sparkContext.parallelize([10,20,30,40])   # 1. from a collection\nprint(rdd.collect())                                   # [10, 20, 30, 40]\n\nrdd2 = spark.sparkContext.textFile("students.txt")     # 2. from an HDFS file' },
      { h: 'Example' },
      { code: 'numbers = rdd.map(lambda x: x*2)            # [20, 40, 60, 80]\neven = rdd.filter(lambda x: x % 20 == 0)     # [20, 40]\nprint(numbers.collect(), even.count())' },
    ],
    sources: [`${U5} slides 12–13, 18–21`],
  },

  'bda-rdd-significance': {
    blocks: [
      { h: 'Significance of RDDs' },
      'RDDs are the **fundamental data structure** of Spark and one of the two abstractions (with the DAG) its architecture relies on. They let Spark keep data **in memory** while remaining **fault tolerant**, which is why Spark is 10–100× faster than MapReduce.',
      { h: 'Advantages' },
      { ol: [
        '**In-memory computation**: intermediate data stays in RAM instead of being written to disk.',
        '**Fault tolerance**: RDDs track **lineage**, so lost partitions are recomputed automatically.',
        '**Immutability**: transformations create new RDDs without modifying the original, so parallel tasks share data safely.',
        '**Distributed, parallel processing** across the cluster.',
        '**Lazy evaluation**: transformations only build the DAG; Spark optimises the plan before executing it when an action is called.',
        '**Rich operations**: map, filter, flatMap, distinct, union, reduceByKey, and actions collect, count, reduce, saveAsTextFile.',
      ] },
      { h: 'How they improve big data processing' },
      { ul: ['**Iterative algorithms and machine learning** reuse in-memory data instead of re-reading disk.', '**Faster execution** through DAG optimisation and fewer unnecessary computations.', '**Better fault recovery** without restarting the whole job.', '**Scalability** across hundreds or thousands of computers.'] },
    ],
    sources: [`${U5} slides 7–9, 12–13, 18, 24`],
  },

  'bda-rdd-props': {
    blocks: [
      { h: 'Properties of RDDs' },
      { table: { head: ['Property', 'Meaning'], rows: [
        ['**Immutable**', 'Transformations create a new RDD without modifying the original'],
        ['**Fault tolerant (resilient)**', 'Lineage information lets Spark recompute lost partitions'],
        ['**Distributed**', 'A collection of objects spread across the cluster'],
        ['**Parallel**', 'Partitions are processed in parallel by executors'],
        ['**Lazy evaluation**', 'Transformations run only when an action is called'],
        ['**Created from storage or other RDDs**', 'HDFS/S3 files, collections, or transformations'],
      ] } },
      { h: 'Operations on RDDs' },
      { compare: [
        { title: 'Transformations (create a new RDD)', items: ['map(), filter(), flatMap()', 'distinct(), union()', 'reduceByKey()'] },
        { title: 'Actions (execute, return results)', items: ['collect(), count(), first()', 'take(), reduce()', 'saveAsTextFile()'] },
      ] },
      { code: 'rdd = spark.sparkContext.parallelize([10, 20, 30, 40])\nnumbers = rdd.map(lambda x: x*2)      # transformation\nprint(numbers.collect())               # action -> [20, 40, 60, 80]\nprint(numbers.reduce(lambda a,b: a+b)) # action -> 200' },
      { gap: 'Textbook extras: RDDs can be **cached/persisted** (MEMORY_ONLY, MEMORY_AND_DISK), are **location-aware** (tasks run near their data), and are internally defined by partitions, a compute function, dependencies, an optional partitioner and preferred locations.' },
    ],
    sources: [`${U5} slides 13, 18–21`],
  },

  'bda-rdd-create': {
    blocks: [
      'RDDs can be created in **two ways** (slides):',
      { h: 'Method 1: from a collection' },
      { code: 'from pyspark.sql import SparkSession\nspark = SparkSession.builder.appName("Example").getOrCreate()\nrdd = spark.sparkContext.parallelize([10,20,30,40])\nprint(rdd.collect())\n# Output: [10, 20, 30, 40]' },
      { h: 'Method 2: from an HDFS file' },
      { code: 'rdd = spark.sparkContext.textFile("students.txt")\n# hdfs path also works: textFile("hdfs:///user/cse/students.txt")' },
      'RDDs are also created **from existing RDDs through transformations** (slides, architecture): `words = rdd.flatMap(lambda x: x.split(" "))`.',
      { gap: [
        'Other sources asked in older papers:',
        { code: 'whole = sc.wholeTextFiles("hdfs:///data/docs/")   # (filename, content) pairs\nrdd   = spark.read.csv("marks.csv", header=True).rdd   # from a DataFrame\nkv    = sc.parallelize([("OS", 78), ("CN", 65)])     # key-value (pair) RDD' },
      ] },
    ],
    sources: [`${U5} slides 13, 19`, NB],
  },

  'bda-trans-actions': {
    blocks: [
      'Spark operations are of **two types**:',
      { table: { head: ['Basis', 'Transformation', 'Action'], rows: [
        ['Definition', '**Creates a new RDD without modifying the original RDD**', '**Executes transformations and returns results**'],
        ['Returns', 'A new RDD', 'A value to the driver, or saves output'],
        ['Evaluation', 'Lazy: recorded in the DAG', 'Triggers execution'],
        ['Examples', 'map(), filter(), flatMap(), distinct(), union(), reduceByKey()', 'collect(), count(), first(), take(), reduce(), saveAsTextFile()'],
      ] } },
      { code: 'rdd = spark.sparkContext.parallelize([10, 20, 30, 40])\nnumbers = rdd.map(lambda x: x*2)              # transformation -> [20, 40, 60, 80]\neven = rdd.filter(lambda x: x % 20 == 0)       # transformation -> [20, 40]\nprint(numbers.collect())                        # action -> [20, 40, 60, 80]\nprint(even.count())                             # action -> 2\nprint(rdd.first(), rdd.take(2))                 # actions -> 10 [10, 20]\nprint(rdd.reduce(lambda a, b: a + b))           # action -> 100\nnumbers.saveAsTextFile("output")                # action' },
      'Nothing is computed until the first action; Spark then runs the DAG of transformations.',
    ],
    sources: [`${U5} slides 18, 20–21`],
  },

  'bda-transformation': {
    blocks: [
      'A **Spark transformation** **creates a new RDD without modifying the original RDD** (RDDs are immutable). Transformations are lazy: they are recorded in the DAG and run when an action is called.',
      { table: { head: ['Transformation', 'Example (slides)', 'Result'], rows: [
        ['map()', 'numbers = rdd.map(lambda x: x*2)', 'Each element doubled'],
        ['filter()', 'even = rdd.filter(lambda x: x%2==0)', 'Even elements only'],
        ['flatMap()', 'lines.flatMap(lambda x: x.split(" "))', 'All words from all lines'],
        ['distinct()', 'rdd.distinct()', 'Unique elements'],
        ['union()', 'rdd1.union(rdd2)', 'Elements of both RDDs'],
        ['reduceByKey()', 'marks.reduceByKey(lambda a,b: a+b)', 'Total per key'],
      ] } },
      { gap: [
        { compare: [
          { title: 'Narrow transformations', items: ['Each output partition depends on one input partition', 'No data movement between nodes; pipelined in one stage', 'map, flatMap, filter, union'] },
          { title: 'Wide transformations', items: ['Output depends on many input partitions', 'Need a **shuffle** across the network; create a stage boundary', 'groupByKey, reduceByKey, join, distinct, sortByKey'] },
        ] },
      ] },
    ],
    sources: [`${U5} slide 20`],
  },

  'bda-trans-demo': {
    blocks: [
      'Example: word frequency in a text file, showing transformations building the DAG and actions executing it.',
      { code: `from pyspark.sql import SparkSession
spark = SparkSession.builder.appName("WordFreq").getOrCreate()
sc = spark.sparkContext

lines  = sc.textFile("students.txt")                    # create RDD
words  = lines.flatMap(lambda x: x.split(" "))          # T: flatMap  lines -> words
pairs  = words.map(lambda w: (w, 1))                    # T: map      (word, 1)
counts = pairs.reduceByKey(lambda a, b: a + b)          # T: reduceByKey  sum per word
uniq   = words.distinct()                               # T: distinct

print(counts.collect())        # A: collect -> [('Hadoop', 2), ('is', 3), ...]
print(uniq.count())            # A: count  -> number of distinct words
print(counts.take(5))          # A: take
counts.saveAsTextFile("output")# A: saveAsTextFile` },
      { h: 'What happens' },
      { steps: ['The transformations only build the **DAG** (vertices = RDDs, edges = transformations); no data is read yet (**lazy evaluation**).', '`collect()` is the first **action**: the DAG scheduler divides the DAG into **stages**, each with **tasks** executed in parallel on the executors.', '`count()`, `take()` and `saveAsTextFile()` are further actions that return or save results.'] },
    ],
    sources: [`${U5} slides 18, 20–24`],
  },

  'bda-pyspark-program': {
    blocks: [
      'An **RDD** (Resilient Distributed Dataset) is Spark’s fundamental data structure: an immutable, fault-tolerant collection of distributed data processed in parallel, with lazy evaluation. The program below uses the slide transformations and actions on a marks file.',
      { code: PYSPARK_PROGRAM },
      { ul: ['`textFile` creates the RDD (method 2: from a file).', '`map`, `filter`, `reduceByKey`, `distinct` are **transformations**: each creates a new RDD.', '`collect`, `count`, `first`, `take`, `reduce`, `saveAsTextFile` are **actions**: they execute the transformations and return results.'] },
    ],
    sources: [`${U5} slides 18–21`, NB],
  },

  'bda-pred-dag': {
    blocks: [
      'A **DAG (Directed Acyclic Graph)** is a conceptual representation of a series of activities. In Spark it is a **set of vertices and edges**: **vertices represent RDDs** and **edges represent the transformations** applied to them. There is a **finite number** of vertices and edges, each edge **directed from one vertex to another**, with no cycles. It is the **execution plan created by Spark to optimise task execution**.',
      { img: 'bda-spark-dag' },
      { h: 'Flow of a DAG' },
      { flow: ['Input data', 'map()', 'filter()', 'reduceByKey()', 'collect()'] },
      { h: 'How Spark uses the DAG' },
      { steps: ['When an application is submitted, Spark **constructs a DAG of stages and tasks**.', 'The **DAG scheduler divides the DAG into stages**.', 'Each stage has **multiple tasks executed in parallel**.', 'This lets Spark **optimise the execution plan** and improve performance.'] },
      { h: 'Advantages' },
      { ul: ['Faster execution.', 'Optimised scheduling.', 'Better fault recovery.', 'Reduces unnecessary computations.'] },
      { gap: 'Textbook detail: stages are cut at **shuffle** boundaries (wide transformations such as reduceByKey); narrow transformations (map, filter) are pipelined within a stage; each stage has one task per partition. E.g. textFile → flatMap → map | shuffle | reduceByKey → collect = 1 job, 2 stages.' },
    ],
    sources: [`${U5} slides 14, 22–24`],
  },

  'bda-pred-case': {
    blocks: [
      '**Case study: analyse student academic data using big data tools.** A university wants to analyse the academic performance of thousands of students using **Apache Spark**.',
      { h: 'Objectives' },
      { ol: ['Find overall performance trends.', 'Identify difficult subjects.', 'Find top-performing students.', 'Support better academic planning.'] },
      { h: 'Steps' },
      { code: CASE_STUDY },
      { h: 'Results (slides)' },
      { compare: [
        { title: 'Subject average marks', items: ['Math 88.5', 'Physics 77.5', '**Chemistry 55.0** (most difficult)'] },
        { title: 'Top performers', items: ['Kiran 95', 'Sita 92'] },
      ] },
      { h: 'Using the results' },
      { ul: ['**Difficulty**: the subject with the lowest average (Chemistry) gets extra tutorials.', '**Top performers** (orderBy desc, filter > 90) are recognised and used as peer mentors.', '**Counts by subject** show enrolment for planning.', 'Spark suits the task because the data can be large and group/aggregate/sort operations run in parallel in memory.'] },
      { gap: [
        'The same analysis with RDDs (subject average):',
        { code: "rows = sc.textFile('students.csv').map(lambda l: l.split(','))\navg  = rows.map(lambda r: (r[1], (int(r[2]), 1))) \\\n           .reduceByKey(lambda a, b: (a[0]+b[0], a[1]+b[1])) \\\n           .mapValues(lambda t: t[0] / t[1])\nprint(sorted(avg.collect(), key=lambda x: x[1]))   # hardest first" },
      ] },
    ],
    sources: [`${U5} slides 25–27`, 'Student_Big_Data_Analytics.ipynb'],
  },
}
