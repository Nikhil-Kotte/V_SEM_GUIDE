// Model answers for the BDA class-test (mid-term) questions, written for the marks given.
// The 2-mark class-test questions take their answers from bank-2m.js.
const N = 'BDA unit slides'
const TW = 'Tom White, Hadoop: The Definitive Guide'
const MID = 'BDA class tests (PYQs/BDA MIDS.pdf)'

export default {
  'bda-mid-analytic-arch': {
    blocks: [
      'A **typical analytical architecture** is the layered flow through which data travels from its sources to decisions:',
      { img: 'bda-analytic-arch' },
      { table: { head: ['Layer', 'Role', 'Examples'], rows: [
        ['1. **Data sources**', 'Where data originates', 'Databases, sensors, social media'],
        ['2. **Data ingestion and storage**', 'Collects the data and stores it at scale', 'Data lakes, data warehouses'],
        ['3. **Data processing and transformation**', 'Cleans and reshapes the data', 'ETL processes'],
        ['4. **Data analysis**', 'Finds patterns and makes predictions', 'Statistical models, machine learning'],
        ['5. **Visualisation and reporting**', 'Presents the results', 'Visualisation and reporting tools (dashboards)'],
        ['6. **Decision-making and action**', 'Insights are used to decide and act', 'Business decisions'],
      ] } },
      'Data flows from layer 1 to layer 6: raw data becomes insight that drives decisions and action.',
    ],
    sources: [`${N} (Unit 1)`, MID],
  },

  'bda-mid-chars-challenges': {
    blocks: [
      '**Big data** refers to extremely large and complex datasets that cannot be stored, managed or processed efficiently using traditional database systems. Its defining characteristics are the **Vs of big data**:',
      { img: 'bda-vs' },
      { table: { head: ['Characteristic', 'Meaning', 'Example'], rows: [['**Volume**', 'Massive amounts of data', 'Petabytes of social-media posts and photos'], ['**Velocity**', 'Speed of generation and processing', 'Live stock ticks, IoT sensor streams'], ['**Variety**', 'Different formats: structured, unstructured, semi-structured', 'Tables, JSON, images, videos'], ['**Veracity**', 'Accuracy and trustworthiness of data: dealing with noise and errors', 'Fake reviews, faulty sensor readings'], ['**Value**', 'Usefulness of data: having data is not enough, we must extract value', 'Insights that increase sales']] } },
      'Volume, velocity and variety are the **3Vs**; with veracity and value they make the **5Vs**.',
      { h: 'Challenges of managing big data' },
      { ul: ['**Storage** of massive datasets.', '**Security and privacy**.', '**Data integration** from multiple sources.', '**Cost of infrastructure**.', '**Real-time processing** requirements.', '**High-speed data processing**.', '**Data quality and consistency**.'] },
    ],
    sources: [`${N} (Unit 1)`, MID],
  },

  'bda-mid-bi': {
    blocks: [
      '**Business intelligence (BI)** is a set of technologies, processes and tools used to collect, analyse and present business data for informed decision-making. BI tools: **Power BI, Tableau, QlikView**.',
      { img: 'bda-bi-ds' },
      { h: 'Importance (objectives of BI)' },
      { ul: ['**Improve business performance**.', '**Generate reports and dashboards**.', '**Support strategic planning**.', '**Monitor key performance indicators (KPIs)**.'] },
      { h: 'How big data analytics impacts BI' },
      'Big data analytics expands data sizes, handles unstructured information like social media and videos, and shifts BI from looking at past events to predicting future trends: **bigger data types, deeper predictions, real-time speed**.',
      { h: 'Applications' },
      { table: { head: ['Domain', 'Application'], rows: [['Retail', 'Sales and KPI dashboards, customer behaviour analysis'], ['Banking and finance', 'Branch performance reports, fraud monitoring'], ['Healthcare', 'Patient and bed-occupancy reports'], ['Education', 'Results and attendance dashboards']] } },
    ],
    sources: [`${N} (Unit 1)`, MID],
  },

  'bda-mid-etl-elt': {
    blocks: [
      { img: 'bda-etl-elt' },
      { h: 'ETL: Extract, Transform, Load' },
      'Data is processed and transformed **before** being loaded into the destination.',
      { steps: ['**Extract** data from the source.', '**Transform** data into the required format.', '**Load** into the data warehouse.'] },
      '**Advantages**: clean data; better data quality; suitable for traditional databases.',
      { h: 'ELT: Extract, Load, Transform' },
      'Raw data is loaded **directly** into the target system (like a data lake) and transformed **later**.',
      { steps: ['**Extract** data.', '**Load** into Hadoop / data lake.', '**Transform** when required.'] },
      '**Advantages**: faster loading; suitable for big data; more scalable; flexible transformations.',
      { table: { head: ['ETL', 'ELT'], rows: [['Transform before loading', 'Transform after loading'], ['Used in data warehouses', 'Used in Hadoop / data lakes'], ['More processing before storage', 'Processing after storage'], ['Less flexible', 'More flexible'], ['Suitable for smaller datasets', 'Suitable for big data']] } },
    ],
    sources: [`${N} (Unit 2)`, MID],
  },

  'bda-types': {
    blocks: [
      { img: 'bda-data-types' },
      { table: { head: ['Type', 'Definition', 'Characteristics', 'Examples'], rows: [['**Structured**', 'Organised in rows and columns with a predefined schema', 'Fixed format; easy to store and query; stored in relational databases', 'Student records, employee database, banking transactions, sales records'], ['**Semi-structured**', 'No strict table structure but contains tags or metadata', 'Flexible schema; easier to process than unstructured; stored in XML or JSON', 'XML files, JSON documents, emails, HTML files'], ['**Unstructured**', 'No predefined format or schema', 'Difficult to analyse with traditional databases; largest portion of big data; needs specialised tools', 'Images, videos, audio, social-media posts, PDF and text documents']] } },
    ],
    sources: [`${N} (Unit 1)`, MID],
  },

  'bda-stack-arch': {
    blocks: [
      'Hadoop has a **master–slave architecture** made of four components: **MapReduce, HDFS, YARN and Hadoop Common**.',
      { img: 'bda-hadoop-arch' },
      { ul: ['**Master node**: runs the **NameNode** (stores HDFS metadata, directs clients to the nearest DataNode) and the **ResourceManager** (YARN).', '**Slave nodes**: each runs a **DataNode** (stores the actual 128 MB blocks, replicated 3 times; serves read/write requests; reports to the NameNode) and a **NodeManager** that runs Map and Reduce tasks.', '**YARN**: job scheduling and resource management (CPU, memory); components ResourceManager, NodeManager, ApplicationMaster.', '**MapReduce**: Map() splits input into key-value pairs; Reduce() aggregates them by key; output is written to HDFS.', '**Hadoop Common**: Java libraries and scripts used by all components (I/O, configuration, security, RPC).'] },
      { h: 'How Hadoop works' },
      { steps: ['Data is loaded into HDFS, split into blocks and distributed across DataNodes.', 'MapReduce jobs are submitted to the ResourceManager.', 'The job is divided into map tasks, each on a block.', 'Map outputs are shuffled and sorted.', 'Reduce tasks aggregate results into the final output.', 'Results are stored back in HDFS.'] },
      { img: 'bda-hadoop-stack' },
    ],
    sources: [`${N} (Unit 2)`, TW, MID],
  },

  'bda-hdfs-commands': {
    blocks: [
      'HDFS files are managed with **hdfs dfs** commands (file operations) and **hdfs dfsadmin** commands (administration):',
      { table: { head: ['Operation', 'Syntax', 'Example'], rows: [['Create directory', 'hdfs dfs -mkdir <directory_name>', 'hdfs dfs -mkdir /user/data'], ['Upload file', 'hdfs dfs -put <local_file> <HDFS_path>', 'hdfs dfs -put file.txt /user/data'], ['Download file', 'hdfs dfs -get <HDFS_file> <local_path>', 'hdfs dfs -get /user/data/file.txt /home/user'], ['Copy', 'hdfs dfs -cp <source> <destination>', 'hdfs dfs -cp /user/data/file.txt /backup'], ['Move', 'hdfs dfs -mv <source> <destination>', 'hdfs dfs -mv /user/data/file.txt /archive'], ['Delete', 'hdfs dfs -rm <file>', 'hdfs dfs -rm /user/data/file.txt'], ['Rename', 'hdfs dfs -mv <old_name> <new_name>', 'hdfs dfs -mv file1.txt file2.txt'], ['View', 'hdfs dfs -cat <file>', 'hdfs dfs -cat /user/data/file.txt'], ['Block replication', 'hdfs dfs -setrep -w <factor> <file_path>', 'hdfs dfs -setrep -w 3 /user/data/file.txt'], ['Disk usage', 'hdfs dfs -du -h <path>', 'hdfs dfs -du -h /user/data'], ['Safe mode', 'hdfs dfsadmin -safemode enter|leave|get', 'hdfs dfsadmin -safemode get'], ['Cluster report', 'hdfs dfsadmin -report', 'Capacity and DataNode status'], ['Data balancing', 'hdfs balancer', 'Spread blocks evenly']] } },
    ],
    sources: [`${N} (Unit 2)`, TW, MID],
  },

  'bda-mr-working': {
    blocks: [
      '**MapReduce** is a programming model used to process large datasets in parallel across multiple machines, in two phases: **Map** and **Reduce**.',
      { img: 'bda-mapreduce' },
      { steps: ['**Input**: data is stored in HDFS and divided into **input splits**; a RecordReader turns each split into key-value records (byte offset, line).', '**Map phase**: each mapper processes an input split and generates **intermediate key-value pairs**.', '**Combiner** (optional): local aggregation to reduce data transfer; **Partitioner**: hash of the key decides the reducer.', '**Shuffle and sort**: intermediate data is **grouped and sorted by key**.', '**Reduce phase**: the reducer **aggregates values for each key**; RecordWriter/OutputFormat write the final output to HDFS.'] },
      { table: { head: ['Stage', 'Word count (slides)'], rows: [['Input', 'Hadoop is scalable / Hadoop is distributed / MapReduce is scalable'], ['Map', '(Hadoop,1) (is,1) (scalable,1) (Hadoop,1) (is,1) (distributed,1) (MapReduce,1) (is,1) (scalable,1)'], ['Shuffle and sort', 'Hadoop → [1,1]; is → [1,1,1]; scalable → [1,1]; distributed → [1]; MapReduce → [1]'], ['Reduce', 'Hadoop 2; is 3; scalable 2; distributed 1; MapReduce 1']] } },
      'Advantages: parallel execution, automatic fault tolerance, scalable processing, efficient for very large datasets.',
    ],
    sources: [`${N} (Unit 3)`, MID],
  },

  'bda-mid-secondary-sort': {
    blocks: [
      '**Secondary sorting** is used to **sort the values associated with the same key before they reach the reducer**. MapReduce sorts keys automatically, but the values of a key arrive in any order; secondary sort lets the programmer control that order.',
      { flow: ['Composite key', 'Partitioner', 'Sort', 'Grouping', 'Reducer'] },
      { steps: ['Make a **composite key** = (natural key, value), e.g. (Student, marks).', '**Partition** by the natural key so all its records reach one reducer.', '**Sort** by the complete composite key.', '**Group** by the natural key so one reduce call gets all values, in order.'] },
      { img: 'bda-secondary-sort' },
      { example: 'Input (Student,80), (Student,65), (Student,90) → the reducer receives **Student → 65, 80, 90**. Similarly A,35; A,28; A,31 → **A → [28, 31, 35]**.' },
      'Applications: ranking students, time-series analysis, sales reports, log processing.',
    ],
    sources: [`${N} (Unit 3)`, MID],
  },

  'bda-mid-hive-table': {
    blocks: [
      { code: `CREATE DATABASE IF NOT EXISTS company;
USE company;

CREATE TABLE IF NOT EXISTS employee (
  emp_id      INT            COMMENT 'Employee ID',
  name        STRING         COMMENT 'Employee name',
  salary      DECIMAL(10,2)  COMMENT 'Monthly salary',
  joining_dt  DATE           COMMENT 'Date of joining (yyyy-MM-dd)',
  department  STRING         COMMENT 'Department name'
)
ROW FORMAT DELIMITED
FIELDS TERMINATED BY ','
STORED AS TEXTFILE;

INSERT INTO employee VALUES (1,'Ravi',45000.00,'2024-07-01','CSE');
SELECT * FROM employee WHERE salary > 30000;
SELECT department, COUNT(*) FROM employee GROUP BY department;` },
      { table: { head: ['Column', 'Hive type', 'Why'], rows: [['emp_id', 'INT', 'Whole-number identifier (BIGINT if very large)'], ['name', 'STRING (or VARCHAR(50))', 'Variable-length text'], ['salary', 'DECIMAL(10,2) (or DOUBLE/FLOAT)', 'Exact money values with two decimals'], ['joining_dt', 'DATE (or TIMESTAMP)', 'Allows date functions: YEAR(), DATEDIFF()'], ['department', 'STRING', 'Category text; could be a partition column']] } },
      'Hive primitive types used: INT (4-byte integer), STRING (text), DECIMAL (exact decimal), DATE (date). Variations: partition the table by department for faster queries (Hive supports partitioning), or store it as ORC for high compression.',
    ],
    sources: [`${N} (Unit 4)`, MID],
  },

  'bda-mid-yarn-arch': {
    blocks: [
      '**YARN** (Yet Another Resource Negotiator) was introduced in Hadoop 2.0 to remove the JobTracker bottleneck; it manages cluster resources and schedules jobs.',
      { img: 'bda-yarn-arch' },
      { table: { head: ['Component', 'Role'], rows: [['**ResourceManager**', 'Manages applications and the global assignment of CPU and memory; job scheduling. **Scheduler**: distributes resources (no tracking/monitoring). **ApplicationManager**: manages applications, starts and monitors the ApplicationMaster'], ['**NodeManager**', 'Monitors container resource usage and node health, reports to the ResourceManager, kills containers on its order'], ['**ApplicationMaster**', 'One per application: coordinates execution, manages faults, negotiates resources from the RM, works with NodeManagers, sends heartbeats'], ['**Container**', 'Set of physical resources (CPU, RAM, disk) on one node, managed by a Container Launch Context (CLC)']] } },
      { img: 'bda-yarn-flow' },
      { steps: ['Client submits an application.', 'RM allocates a container to start the ApplicationMaster.', 'AM registers with the RM.', 'AM negotiates containers from the RM.', 'AM notifies NodeManagers to launch containers.', 'Application code runs in the containers.', 'Client monitors status through the RM/AM.', 'AM un-registers when processing completes.'] },
    ],
    sources: [`${N} (Unit 3)`, MID],
  },

  'bda-mid-pig-avg': {
    blocks: [
      'Input file **students.csv** in HDFS with fields roll, name, dept, marks:',
      { code: `-- 1. load the data with a schema
students = LOAD '/user/data/students.csv' USING PigStorage(',')
           AS (roll:int, name:chararray, dept:chararray, marks:float);

-- 2. group the students by department
by_dept  = GROUP students BY dept;

-- 3. average the marks in each group
avg_dept = FOREACH by_dept GENERATE group AS dept,
                                   AVG(students.marks) AS avg_marks;

-- 4. sort and output
sorted   = ORDER avg_dept BY avg_marks DESC;
DUMP sorted;
STORE sorted INTO '/user/output/avg_marks' USING PigStorage(',');` },
      { ul: ['**LOAD** reads the CSV into a relation with named, typed fields.', '**GROUP … BY dept** gives one tuple per department: (dept, bag of student tuples).', '**FOREACH … GENERATE** applies the built-in **AVG** to the marks field of each bag (group is the grouping key).', '**ORDER**, **DUMP** (display) and **STORE** (write to HDFS).', 'Run with pig avg_marks.pig (MapReduce mode) or pig -x local avg_marks.pig.'] },
    ],
    sources: [`${N} (Unit 4)`, MID],
  },

  'bda-mid-spark-layers': {
    blocks: [
      'Apache Spark has a **master–worker** architecture built on two abstractions, **RDDs** and **DAGs**. Its layers, top to bottom:',
      { stack: ['**APIs**: Java, Scala, Python (PySpark), R', '**Built-in libraries**: Spark SQL · MLlib · GraphX · Structured Streaming', '**Spark Core**: RDDs, DAG and DAG scheduler, driver and executors', '**Cluster manager**: Standalone · YARN · Mesos · Kubernetes', '**Storage**: HDFS · S3'], label: 'Spark layered architecture, top to bottom' },
      { img: 'bda-spark-arch' },
      { ul: ['**Storage layer**: data in HDFS or S3, from which RDDs are created.', '**Cluster manager layer**: allocates CPU and memory and decides which worker nodes the application uses.', '**Spark Core**: RDDs (immutable, distributed, fault tolerant through lineage) and the DAG of transformations, which the DAG scheduler divides into stages of parallel tasks.', '**Library layer**: Spark SQL, MLlib, GraphX and Structured Streaming, tightly integrated with the core.', '**API layer**: Java, Scala, Python and R.'] },
      'At run time the **driver program** (with SparkContext) turns the program into stages and tasks, the **cluster manager** allocates resources, and **executors** on **worker nodes** run the tasks, cache data and report results to the driver.',
    ],
    sources: [`${N} (Unit 5)`, MID],
  },

  'bda-mid-rdd-failed': {
    blocks: [
      'Input **marks.csv**: roll, name, subject, marks. A student fails a subject if marks < 40.',
      { code: `from pyspark import SparkContext
sc = SparkContext("local[*]", "FailedStudents")

lines   = sc.textFile("hdfs:///user/data/marks.csv")        # RDD of lines
header  = lines.first()
rows    = lines.filter(lambda l: l != header)                # drop header
fields  = rows.map(lambda l: l.split(","))                   # map: split columns
records = fields.map(lambda f: (f[0], f[1], f[2], int(f[3])))

subject = "BDA"
failed  = records.filter(lambda r: r[2] == subject and r[3] < 40)   # filter

for roll, name, subj, marks in failed.collect():             # action
    print(roll, name, subj, marks)
print("Number failed:", failed.count())
sc.stop()` },
      { ul: ['**map()** transforms each line into a tuple (one-to-one).', '**filter()** keeps only the tuples satisfying the condition (subject matches and marks below the pass mark).', 'Both are **lazy transformations**; **collect()** and **count()** are actions that trigger execution.'] },
    ],
    sources: [`${N} (Unit 5)`, MID],
  },

  'bda-mid-spark-avg': {
    blocks: [
      { code: `from pyspark import SparkContext
sc = SparkContext("local[*]", "AvgMarks")

records = (sc.textFile("marks.csv")                      # roll,name,subject,marks
             .filter(lambda l: not l.startswith("roll"))
             .map(lambda l: l.split(","))
             .map(lambda f: (f[2], (int(f[3]), 1))))     # (subject, (marks, 1))

totals  = records.reduceByKey(lambda a, b: (a[0] + b[0], a[1] + b[1]))
average = totals.mapValues(lambda s: round(s[0] / s[1], 2))

for subject, avg in average.collect():
    print(subject, avg)` },
      'reduceByKey combines (sum, count) pairs for each subject (first locally on each partition, then across partitions), and mapValues divides sum by count.',
      { code: `# Same with a DataFrame (Spark SQL)
from pyspark.sql import SparkSession
spark = SparkSession.builder.appName("AvgMarks").getOrCreate()
df = spark.read.csv("marks.csv", header=True, inferSchema=True)
df.groupBy("subject").avg("marks").show()` },
    ],
    sources: [`${N} (Unit 5)`, MID],
  },

  'bda-mid-spark-trends': {
    blocks: [
      'A university wants to analyse the academic performance of thousands of students using **Apache Spark**, to find **overall performance trends**, identify **difficult subjects**, find **top performers** and support **better academic planning**.',
      { steps: ['**Load** the data: `df = spark.read.csv("students.csv", header=True, inferSchema=True)`.', '**Display** it: `df.show()`.', '**Average marks by subject**: `df.groupBy("Subject").avg("Marks").show()`; the lowest average is the most difficult subject (Chemistry 55.0 vs Math 88.5 and Physics 77.5 in the slides).', '**Top performers**: `df.orderBy(df.Marks.desc()).show()` (Kiran 95, Sita 92).', '**Count students by subject**: `df.groupBy("Subject").count().show()`.', '**Students above 90**: `df.filter(df.Marks > 90).show()`.', '**Trends over time**: group by semester or year as well as subject and compare the averages to see which subjects improve or decline; flag low-attendance or failing students for support.'] },
      { code: `from pyspark.sql.functions import avg, count, sum as _sum, when, col
trend = (df.groupBy("year", "semester", "subject")
           .agg(avg("marks").alias("avg_marks"),
                (_sum(when(col("marks") >= 40, 1).otherwise(0)) / count("*")).alias("pass_rate"))
           .orderBy("subject", "year", "semester"))
trend.show()
print(df.stat.corr("attendance", "marks"))` },
      'Why Spark: in-memory processing is 10–100× faster than MapReduce for repeated analysis, one engine covers SQL (Spark SQL), machine learning (MLlib, e.g. predicting marks or clustering at-risk students) and streaming, and it scales to every student across years.',
    ],
    sources: [`${N} (Unit 5)`, MID],
  },
}
