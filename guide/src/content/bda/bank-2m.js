// Big Data Analytics: a 2-mark question bank for each unit, with full-mark answers.
//   from:  the PYQ this question was asked as (its papers and class tests are shown and drive the order:
//          class-test questions first, then the most-asked); omitted for likely questions.
//   q:     the question as it would be set for 2 marks.
//   a:     the answer: a definition plus the points an examiner looks for (content blocks).
// Answers for questions linked with `from` also serve as that PYQ's model answer when it has none.
export default [
  {
    unit: 'I',
    items: [
      { id: 'b1-integration', from: 'bda-mid-integration', q: 'Define the big data integration process.', a: [
        'The **big data integration process** is the pipeline that transforms raw data from many sources into actionable intelligence:',
        { flow: ['Data collection', 'Data storage (warehouses, lakes, distributed storage)', 'Data cleaning and preprocessing', 'Data analysis', 'Visualisation and reporting'] },
        'It relies on ETL, ELT or data virtualisation; tools: NiFi/Kafka (ingestion), HDFS/S3 (storage), Spark (processing).',
      ] },
      { id: 'b1-define', from: 'bda-define-two', q: 'Define big data and list any two characteristics.', a: [
        '**Big data** refers to extremely large and complex datasets that cannot be stored, managed or processed efficiently using traditional database systems.',
        'Characteristics: **Volume** (massive amounts of data) and **Velocity** (speed of generation and processing); also Variety, Veracity and Value.',
      ] },
      { id: 'b1-what-important', from: 'bda-what-important', q: 'What is big data? Why is it important?', a: [
        'Big data refers to extremely large, complex datasets that outgrow the processing capacity of traditional database systems. Importance:',
        { ul: ['**Better decision-making**: identify trends and patterns.', '**Improved customer experience**: personalised services.', '**Cost reduction**: optimise operations, reduce waste.', '**Fraud detection** in banking and insurance.', '**Innovation**: new products and services.'] },
      ] },
      { id: 'b1-analytics-importance', from: 'bda-analytics-importance', q: 'Briefly explain the importance of big data analytics.', a: [
        { ul: ['**Improves business decisions**.', '**Identifies opportunities**.', '**Reduces risks**.', '**Optimises operations**.', '**Detects fraud and security threats**.'] },
      ] },
      { id: 'b1-when', from: 'bda-when-solution', q: 'When should big data be considered as a solution?', a: [
        'When **traditional systems lack the scalability and processing power** to handle the growth and variety of the data, and the organisation needs better decisions, customer insights, fraud detection, real-time analytics, AI/ML support or competitive advantage from it.',
      ] },
      { id: 'b1-three-vs', from: 'bda-three-vs', q: 'List and explain the three Vs of big data.', a: [
        { ul: ['**Volume**: massive amounts of data.', '**Velocity**: speed of generation and processing.', '**Variety**: different formats: structured, unstructured, semi-structured.'] },
      ] },
      { id: 'b1-veracity', from: 'bda-veracity', q: 'What is the significance of veracity in big data?', a: [
        '**Veracity** is the **accuracy and trustworthiness of data**, i.e. dealing with noise and errors. It matters because analysis and decisions based on inaccurate data are wrong, so data must be cleaned and checked (data quality and consistency is one of the challenges of big data).',
      ] },
      { id: 'b1-types', q: 'Name the three types of data with an example each.', a: [
        { ul: ['**Structured**: rows and columns with a predefined schema; e.g. student records.', '**Semi-structured**: tags or metadata, no strict table; e.g. JSON, XML, emails.', '**Unstructured**: no predefined format; e.g. images, videos, social-media posts.'] },
      ] },
      { id: 'b1-sources', q: 'List the sources of big data.', a: [
        { ul: ['**Human-generated** (social-media feeds)', '**Machine-generated** (IoT sensors, server logs)', '**Business data** (e-commerce transactions, medical records)', '**Web data** (websites, mobile applications)'] },
      ] },
      { id: 'b1-bi', q: 'What is business intelligence?', a: [
        'BI is **a set of technologies, processes and tools used to collect, analyse and present business data for informed decision-making**. Objectives: improve performance, reports and dashboards, strategic planning, monitor KPIs. Tools: Power BI, Tableau, QlikView.',
      ] },
      { id: 'b1-bi-ds', q: 'Differentiate business intelligence and data science.', a: [
        { table: { head: ['Business intelligence', 'Data science'], rows: [['Collects, analyses and presents business data', 'Uses statistics, programming, ML and domain knowledge to extract insights'], ['Reports, dashboards, KPIs', 'Data collection, cleaning, analysis, ML, visualisation'], ['Power BI, Tableau, QlikView', 'Recommendation systems, fraud detection, image recognition, forecasting']] } },
      ] },
      { id: 'b1-analytics-types', q: 'Name the types of analytics.', a: [
        { ul: ['**Descriptive**: what happened? (reports, dashboards)', '**Predictive**: what is likely to happen? (ML forecasts)', '**Prescriptive**: what should be done? (optimisation, AI)'] },
        'The slide figure also shows diagnostic analytics: why did it happen?',
      ] },
      { id: 'b1-traditional', q: 'Differentiate big data and big data analytics.', a: [
        { table: { head: ['Big data', 'Big data analytics'], rows: [['Massive structured, semi-structured and unstructured data', 'Techniques and tools used to analyse big data'], ['Focuses on collection, storage and management', 'Focuses on extracting patterns, trends and insights'], ['Characterised by the 5 Vs', 'Uses data mining, ML, predictive and statistical analysis']] } },
      ] },
      { id: 'b1-healthcare', q: 'Give two applications of big data.', a: [
        { ul: ['**Healthcare**: predictive diagnostics.', '**Finance**: fraud detection.', '(Also retail customer-behaviour analysis, manufacturing predictive maintenance, social-media analytics, smart cities and IoT.)'] },
      ] },
      { id: 'b1-arch-layers', q: 'List the layers of a typical analytical architecture.', a: [
        { flow: ['Data sources', 'Data ingestion and storage', 'Data processing and transformation (ETL)', 'Data analysis', 'Visualisation and reporting', 'Decision-making and action'] },
      ] },
    ],
  },
  {
    unit: 'II',
    items: [
      { id: 'b2-ingestion-tools', from: 'bda-mid-ingestion-tools', q: 'Identify the data ingestion tools used in the Hadoop ecosystem.', a: [
        { ul: ['**Apache Sqoop**: transfers data between RDBMS and Hadoop; imports and exports (MySQL → HDFS).', '**Apache Flume**: collects streaming log data such as web-server logs (website logs → HDFS).', '**Apache Kafka**: distributed messaging system for real-time data streams (IoT, live streaming).', '**Apache NiFi**: automates data flow with a drag-and-drop interface; real-time ingestion.'] },
      ] },
      { id: 'b2-stack', from: 'bda-hadoop-stack', q: 'Define in brief the Hadoop stack for big data.', a: [
        'Hadoop is an open-source framework to store and process massive data across clusters. Its stack (ecosystem) has four layers: **data storage** (HDFS, HBase), **data processing** (MapReduce, YARN), **data access** (Hive, Pig, Mahout, Avro, Sqoop) and **data management** (Oozie, Chukwa, Flume, ZooKeeper).',
      ] },
      { id: 'b2-h1-h2', from: 'bda-h1-h2', q: 'Contrast Hadoop 1 and Hadoop 2.', a: [
        { table: { head: ['Hadoop 1', 'Hadoop 2'], rows: [['MapReduce only', 'Multiple processing frameworks'], ['No YARN', 'Includes YARN'], ['Limited scalability', 'Highly scalable'], ['Single NameNode', 'High Availability'], ['No resource sharing', 'Resource sharing through YARN'], ['Batch processing', 'Batch + interactive processing']] } },
      ] },
      { id: 'b2-hdfs-vs-fs', from: 'bda-hdfs-vs-fs', q: 'Differentiate HDFS and a traditional file system.', a: [
        { table: { head: ['HDFS', 'Traditional file system'], rows: [['Distributed across many machines', 'On a single machine'], ['Large blocks (128 MB)', 'Small blocks (4 KB)'], ['Replication (3 copies) for fault tolerance', 'No built-in replication'], ['Write once, read many; high throughput', 'Random read/write; low latency']] } },
      ] },
      { id: 'b2-sql', from: 'bda-bigdata-vs-sql', q: 'Classify big data (Hadoop) and SQL (RDBMS).', a: [
        { table: { head: ['Apache Hadoop', 'SQL / RDBMS'], rows: [['Big data analysis and processing', 'OLTP'], ['Structured, semi-structured, unstructured', 'Strictly structured'], ['TB to PB', 'GB to low TB'], ['Schema-on-read', 'Schema-on-write'], ['Horizontal scaling, commodity hardware', 'Vertical scaling, expensive servers'], ['Eventual consistency; write once, read many', 'Full ACID; frequent reads, writes, updates']] } },
      ] },
      { id: 'b2-hdfs', from: 'bda-define-hdfs', q: 'Define the Hadoop Distributed File System.', a: [
        '**HDFS** is the **primary storage layer** of Hadoop. It runs on inexpensive commodity hardware, breaks large files into **blocks (usually 128 MB)** stored across **DataNodes**, and **replicates each block (usually 3 times)** for fault tolerance; the **NameNode** stores the metadata.',
      ] },
      { id: 'b2-federation', from: 'bda-federation', q: 'What is HDFS Federation?', a: [
        'HDFS Federation (Hadoop 2) allows **multiple independent NameNodes**, each managing a separate **namespace volume** and its block pool, while sharing the same DataNodes. It improves **namespace scalability, performance and isolation** compared with a single NameNode.',
      ] },
      { id: 'b2-touchz', from: 'bda-touchz', q: 'Illustrate the touchz command with an example.', a: [
        '**touchz** creates a **zero-length (empty) file** in HDFS (it fails if a non-empty file exists there).',
        { code: 'hdfs dfs -touchz /user/data/status.txt\nhdfs dfs -ls /user/data        # status.txt has size 0' },
      ] },
      { id: 'b2-namenode', q: 'What are the functions of the NameNode and DataNode?', a: [
        '**NameNode** (master): stores **metadata** (not actual data), manages file operations and directs clients to the nearest DataNode. **DataNode** (slave): stores the **actual data blocks**, serves read/write requests, reports to the NameNode and supports replication (default 3).',
      ] },
      { id: 'b2-replication', q: 'What is the replication factor in HDFS?', a: [
        'The **number of copies of each block** kept on different DataNodes (default **3**: one on the local node, two on another rack). It provides **fault tolerance and availability**; it can be changed with dfs.replication or hdfs dfs -setrep.',
      ] },
      { id: 'b2-block', q: 'Why are HDFS blocks so large?', a: [
        'Large blocks (128 MB) **minimise seek time relative to transfer time**, reduce the amount of **metadata** the NameNode must hold, and give each map task a big chunk of data to process, improving throughput.',
      ] },
      { id: 'b2-etl-elt', q: 'Differentiate ETL and ELT.', a: [
        { table: { head: ['ETL', 'ELT'], rows: [['Transform before loading', 'Transform after loading'], ['Used in data warehouses', 'Used in Hadoop / data lakes'], ['Less flexible', 'More flexible'], ['Suitable for smaller datasets', 'Suitable for big data']] } },
      ] },
      { id: 'b2-ingestion-types', q: 'Differentiate batch and real-time ingestion.', a: [
        '**Batch ingestion** loads data at **scheduled intervals** and suits historical data (daily sales reports, monthly payroll, weekly backups). **Real-time (streaming) ingestion** loads data **immediately after generation** where instant processing is needed (stock market, online transactions, fraud detection, sensor data).',
      ] },
      { id: 'b2-sqoop', q: 'What is Sqoop? Give an import command.', a: [
        '**Apache Sqoop** transfers data between **RDBMS and Hadoop**; it imports and exports data (use case: MySQL → HDFS).',
        { code: 'sqoop import --connect jdbc:mysql://localhost/college --table students --target-dir /user/data/students' },
      ] },
      { id: 'b2-design', q: 'State two Hadoop design principles.', a: [
        { ul: ['**Data locality**: processing is moved to where the data resides, reducing network traffic.', '**Fault tolerance**: if one node fails, data is recovered from replicated copies.', '(Also distributed storage, scalability, high throughput, cost-effectiveness.)'] },
      ] },
    ],
  },
  {
    unit: 'III',
    items: [
      { id: 'b3-yarn-resp', from: 'bda-mid-yarn-resp', q: 'List the major responsibilities of YARN in Hadoop.', a: [
        { ul: ['**Job scheduling**: splits large tasks into smaller jobs, assigns them to nodes, manages priorities, dependencies and execution.', '**Resource management**: allocates and monitors cluster resources (CPU, memory) for job execution.', '**Application monitoring**: tracks running applications (ApplicationMaster, NodeManagers).'] },
      ] },
      { id: 'b3-joins', from: 'bda-joins', q: 'Differentiate between map-side join and reduce-side join.', a: [
        { table: { head: ['Map-side join', 'Reduce-side join'], rows: [['Join occurs in mapper', 'Join occurs in reducer'], ['No shuffle phase', 'Uses shuffle phase'], ['Faster', 'Slower'], ['Requires sorted data', 'No sorting requirement'], ['Less network traffic', 'More network traffic']] } },
      ] },
      { id: 'b3-define-mr', from: 'bda-define-mr', q: 'Define MapReduce.', a: [
        '**MapReduce** is a **programming model used to process large datasets in parallel across multiple machines**. It divides the work into two phases: **Map** (each mapper turns an input split into intermediate key-value pairs) and **Reduce** (after shuffle and sort, the reducer aggregates the values of each key).',
      ] },
      { id: 'b3-failures', from: 'bda-mr-failures', q: 'List the various failures in MapReduce.', a: [
        { ul: ['**Task failure**: a map/reduce task throws an exception or hangs; it is retried (up to 4 times) on another node.', '**ApplicationMaster failure**: YARN restarts the AM (job recovery).', '**NodeManager failure**: heartbeats stop; its tasks are rescheduled elsewhere.', '**ResourceManager failure**: handled by RM High Availability (standby RM).'] },
      ] },
      { id: 'b3-partitioner', from: 'bda-partitioner', q: 'What are the key objectives of a partitioner in MapReduce?', a: [
        'The partitioner (default **HashPartitioner**) computes a hash of the key to decide the partition, so that **records with the same key go to the same partition and the same reducer**, and the map output is **evenly distributed over the reducers**. The number of partitions equals the number of reducers (JobConf.setNumReduceTasks()).',
      ] },
      { id: 'b3-combiner', q: 'What is a combiner?', a: [
        'A **mini-reducer** (optional) that performs **local aggregation on the mapper\u2019s output**, minimising the data transferred between mapper and reducer and improving the reducer\u2019s performance; its output goes to the partitioner.',
      ] },
      { id: 'b3-split', q: 'What is an input split?', a: [
        'The **logical representation of the data processed by one mapper**. A file is broken into 128 MB blocks by default; **one map task is created for each input split**, and the split is divided into records processed by the mapper (size set by mapred.min.split.size).',
      ] },
      { id: 'b3-shuffle', q: 'What happens in the shuffle and sort phase?', a: [
        'Intermediate key-value pairs are **transferred from mappers to reducers and sorted by key** (shuffling can start before all mappers finish). Keys are sorted automatically, values are not; the merged, sorted output becomes the reducer\u2019s input.',
      ] },
      { id: 'b3-secondary', q: 'What is secondary sorting?', a: [
        'A technique that **sorts the values of the same key before they reach the reducer**, using a **composite key**: partition by the natural key, sort by the full composite key, group by the natural key. E.g. (Student,80), (Student,65), (Student,90) → Student → 65, 80, 90.',
      ] },
      { id: 'b3-wordcount', q: 'Write the map and reduce functions for word count (pseudo-code).', a: [
        { code: 'map(offset, line):\n    for word in line.split():\n        emit(word, 1)\n\nreduce(word, counts):\n    emit(word, sum(counts))' },
      ] },
      { id: 'b3-formats', q: 'Name any three Hadoop input formats.', a: [
        { ul: ['**TextInputFormat** (default): one line at a time; key = byte offset, value = line.', '**KeyValueTextInputFormat**: key-value pairs separated by a delimiter.', '**SequenceFileInputFormat**: Hadoop binary sequence files.', '**NLineInputFormat**: a fixed number of lines per split.'] },
      ] },
      { id: 'b3-yarn-comp', q: 'Name the components of YARN.', a: [
        { ul: ['**ResourceManager** (Scheduler + ApplicationManager)', '**NodeManager**', '**ApplicationMaster** (one per application)', '**Container** (CPU, RAM, disk on one node)'] },
      ] },
      { id: 'b3-schedulers', q: 'What is a container in YARN?', a: [
        'A **set of physical resources (CPU cores, RAM, disks) on a single node**. It grants an application the right to use a specific amount of resources on a specific host, and is managed by a **Container Launch Context (CLC)** holding environment variables, dependencies, security tokens and the launch command.',
      ] },
      { id: 'b3-job-task', q: 'Differentiate a job and a task in MapReduce.', a: [
        'A **job** is the complete MapReduce program submitted by the client (input data + program + configuration). A job is divided into **tasks**: **map tasks** (one per input split) and **reduce tasks**, which run in parallel in containers; failed tasks are retried individually.',
      ] },
      { id: 'b3-chaining', q: 'What is pipelining of MapReduce jobs?', a: [
        'Running **multiple MapReduce jobs in sequence**, where **Job 1 output becomes Job 2 input** (e.g. raw logs → clean → filter → aggregate → report). Each stage can be tested independently, but intermediate data adds disk I/O.',
      ] },
    ],
  },
  {
    unit: 'IV',
    items: [
      { id: 'b4-hive-udf', from: 'bda-mid-hive-udf', q: 'Define a user-defined function (UDF) in Hive.', a: [
        'A **UDF** allows users to **create custom functions to perform specialised operations**: a routine that **accepts parameters, executes a specific action and returns the resulting value** (a single scalar row or a result set). Types: **UDF** (one input → one output), **UDAF** (aggregate, e.g. SUM, AVG), **UDTF** (one input → multiple outputs). E.g. SELECT UPPER(name) FROM employee;',
      ] },
      { id: 'b4-hive-query', from: 'bda-hive-query', q: 'Define querying data in Hive.', a: [
        'Querying in Hive means retrieving and analysing data stored in HDFS using **HQL**, which is similar to SQL (SELECT, WHERE, GROUP BY, ORDER BY); the execution engine runs the query as **MapReduce, Tez or Spark** jobs. E.g. SELECT department, COUNT(*) FROM employee GROUP BY department;',
      ] },
      { id: 'b4-hive-shell', from: 'bda-hive-shell', q: 'What is the purpose of the Hive shell?', a: [
        'The **Hive shell (CLI)** is one of Hive\u2019s user interfaces (with Beeline, JDBC, ODBC). Users type **HQL statements** in it to create databases and tables, insert data and run queries; the driver receives them and the results are shown on screen.',
      ] },
      { id: 'b4-pig-what', from: 'bda-pig-what', q: 'What is Apache Pig?', a: [
        '**Apache Pig** is an **open-source platform and abstraction over MapReduce**, used to analyse large data sets as **data flows** using the high-level language **Pig Latin**. Pig automatically converts Pig Latin scripts into **MapReduce jobs**.',
      ] },
      { id: 'b4-pig-udf', from: 'bda-pig-udf', q: 'What are user-defined functions in Pig?', a: [
        'A **custom function written to perform specialised processing** when built-in functions are not enough: special calculations, data cleaning, text processing, validation (e.g. validating customer IDs), application-specific processing. Reusable community UDFs are in **Piggy Bank**.',
      ] },
      { id: 'b4-pig-syntax', from: 'bda-pig-syntax', q: 'Write the basic syntax of a Pig Latin script.', a: [
        { code: "data = LOAD 'students.csv' USING PigStorage(',') AS (id:int, name:chararray, score:int);\nhigh = FILTER data BY score > 70;\nDUMP high;               -- or STORE high INTO 'output';" },
      ] },
      { id: 'b4-hive-features', q: 'List four features of Hive.', a: [
        { ul: ['SQL-like language (**HQL**).', 'Suitable for **batch processing** (data warehousing).', 'Supports **partitioning and bucketing**.', '**UDFs**, multiple file formats, and **metadata storage** in Derby/MySQL.'] },
      ] },
      { id: 'b4-metastore', q: 'What is the Hive metastore?', a: [
        'The component that **stores metadata**: database names, table names, column names, data types and partitions. It is kept in an RDBMS such as **Derby** (single user) or **MySQL** (multi-user), and the compiler uses it to plan queries.',
      ] },
      { id: 'b4-partition-bucket', q: 'Differentiate partitioning and bucketing in Hive.', a: [
        'Both improve query performance by **scanning only relevant subsets of data**. **Partitioning** divides a table into sub-directories by column values (e.g. by year). **Bucketing** divides data into a fixed number of files by hash of a column, helping sampling and joins.',
      ] },
      { id: 'b4-hive-types', q: 'Name the complex data types in Hive.', a: [
        { ul: ['**Array**: ARRAY<STRING>, e.g. ["Java","Python","C"]', '**Map**: MAP<STRING,INT>, e.g. {"Math":95}', '**Struct**: STRUCT<name:STRING,age:INT>, e.g. ("Ravi",20)', '**Union type**: values of different data types in one field'] },
      ] },
      { id: 'b4-internal-external', q: 'Differentiate managed (internal) and external tables in Hive.', a: [
        'A **managed** table\'s data is stored in Hive\'s warehouse directory and **deleted** when the table is dropped. An **external** table points to data at a given HDFS location (CREATE EXTERNAL TABLE … LOCATION …); dropping it removes **only the metadata**, not the data.',
      ] },
      { id: 'b4-pig-model', q: 'Explain atom, tuple and bag in Pig.', a: [
        { ul: ["**Atom**: any single value (int, long, float, double, chararray, bytearray), e.g. 'raja' or '30'.", '**Tuple**: a record formed by an ordered set of fields, like a row, e.g. (Raja, 30).', '**Bag**: an unordered set of tuples, written { }, e.g. {(Raja, 30), (Mohammad, 45)}; a relation is a bag of tuples.', '(**Map**: key-value pairs, e.g. [name#Raja, age#30].)'] },
      ] },
      { id: 'b4-pig-modes', q: 'What are the execution modes of Pig?', a: [
        '**Local mode** (`pig -x local`): files are on the local machine, no HDFS needed. **MapReduce mode** (`pig -x mapreduce`): files are on HDFS. Programs run in **script**, **grunt** (interactive) or **embedded** (Java, Python, Ruby) mode in either.',
      ] },
      { id: 'b4-pig-hive', q: 'Differentiate Pig and Hive.', a: [
        { table: { head: ['Hive', 'Pig'], rows: [['HQL, SQL-like', 'Pig Latin, scripting'], ['Declarative', 'Procedural (data flow)'], ['SQL developers and analysts', 'Programmers and data engineers'], ['Data warehousing; reporting and analytics', 'ETL; data processing'], ['HQL → MapReduce / Tez / Spark', 'Pig Latin → MapReduce']] } },
      ] },
      { id: 'b4-group-cogroup', q: 'Differentiate GROUP and COGROUP in Pig.', a: [
        '**GROUP** groups records of **one relation** having the same value, e.g. GROUP A BY $0 gives Apple → (Apple,100),(Apple,200). **COGROUP** groups data from **two or more relations** on a common key, e.g. COGROUP Students BY $0, Marks BY $0.',
      ] },
    ],
  },
  {
    unit: 'V',
    items: [
      { id: 'b5-dag', from: 'bda-mid-dag', q: 'What is the role of the DAG Scheduler in Apache Spark?', a: [
        'When an application is submitted, Spark builds a **DAG** (vertices = RDDs, edges = transformations). The **DAG scheduler divides the DAG into stages**, each made of **multiple tasks that run in parallel** on the executors. This lets Spark **optimise the execution plan**: faster execution, optimised scheduling, better fault recovery and fewer unnecessary computations.',
      ] },
      { id: 'b5-spark-what', from: 'bda-spark-what', q: 'What is Apache Spark?', a: [
        '**Apache Spark** is an **open-source, distributed computing framework** for processing and analysing large-scale datasets, developed at **UC Berkeley** and maintained by Apache. It is much faster than Hadoop MapReduce because it keeps **intermediate data in memory (RAM)**, and supports batch, streaming, machine learning, graph processing and SQL analytics.',
      ] },
      { id: 'b5-rdd', from: 'bda-rdd', q: 'Define RDD.', a: [
        'A **Resilient Distributed Dataset** is the **fundamental data structure in Apache Spark**: an **immutable, fault-tolerant collection of distributed data processed in parallel**. It follows **lazy evaluation** and recovers lost partitions from its **lineage**.',
      ] },
      { id: 'b5-spark-mr', from: 'bda-spark-vs-mr', q: 'How is Spark different from MapReduce?', a: [
        { table: { head: ['Spark', 'MapReduce'], rows: [['Keeps intermediate data in memory (RAM)', 'Writes intermediate data to disk after every operation'], ['10–100 times faster', 'Slower'], ['Batch, streaming, SQL, ML, graph', 'Batch processing'], ['APIs in Java, Scala, Python, R', 'Java map and reduce code'], ['Needs more RAM', 'Uses less memory']] } },
      ] },
      { id: 'b5-future', from: 'bda-spark-future', q: 'Describe the present and the future of Spark.', a: [
        '**Present**: a fast, general-purpose engine used for big data analytics, machine learning, real-time processing, financial, healthcare and social media analytics, with Spark SQL, MLlib, GraphX and Structured Streaming, running on Standalone, YARN, Mesos or Kubernetes. **Future** (textbook): cloud-native and Kubernetes deployments, lakehouse formats (Delta Lake), deeper AI/ML and GPU integration, and lower-latency streaming.',
      ] },
      { id: 'b5-trans-actions', q: 'Differentiate transformations and actions in Spark.', a: [
        '**Transformations** create a **new RDD without modifying the original** (map, filter, flatMap, distinct, union, reduceByKey); they are lazy. **Actions** **execute the transformations and return results** (collect, count, first, take, reduce, saveAsTextFile).',
      ] },
      { id: 'b5-narrow-wide', q: 'Differentiate narrow and wide transformations.', a: [
        '**Narrow** transformations (map, filter, union): each output partition depends on **one** input partition: no shuffle, pipelined in one stage. **Wide** transformations (groupByKey, reduceByKey, join): output partitions depend on **many** input partitions, requiring a **shuffle** and a new stage.',
      ] },
      { id: 'b5-lazy', q: 'What is lazy evaluation in Spark?', a: [
        'RDDs follow **lazy evaluation**: transformations are **not executed immediately** but recorded in the DAG, and run only when an **action** is called. This lets Spark optimise the whole execution plan and avoid unnecessary computations.',
      ] },
      { id: 'b5-driver', q: 'What is the role of the driver program in Spark?', a: [
        'The **driver program** is the **central coordinator** and contains the **SparkContext** (entry point). It translates the logical plan into a **physical execution plan of stages and tasks**, **coordinates with the cluster manager** to schedule tasks on executors, and **monitors and manages** the execution of the job.',
      ] },
      { id: 'b5-executor', q: 'What is an executor in Spark?', a: [
        'An **executor** is a **worker process that runs on a worker node**. It **executes the tasks** assigned by the driver and **reports results back**, **stores cached data** in memory or on disk, and handles shuffle operations.',
      ] },
      { id: 'b5-create-rdd', q: 'Name two ways to create an RDD.', a: [
        { code: 'rdd = spark.sparkContext.parallelize([10,20,30,40])   # 1. from a collection\nrdd = spark.sparkContext.textFile("students.txt")      # 2. from an HDFS file' },
      ] },
      { id: 'b5-persist', q: 'What are cache() and persist()?', a: [
        'They **keep an RDD/DataFrame in memory (or on disk) after it is first computed**, so later actions reuse it instead of recomputing. cache() uses the default level (MEMORY_ONLY for RDDs); persist(StorageLevel) lets you choose (MEMORY_AND_DISK, DISK_ONLY, serialized…).',
      ] },
      { id: 'b5-components', q: 'Name the components (libraries) of the Spark ecosystem.', a: [
        { ul: ['**Spark SQL**', '**Spark MLlib**', '**Spark GraphX**', '**Spark Structured Streaming** (and legacy Spark Streaming)', 'all on top of the Spark core (RDDs and DAG)'] },
      ] },
      { id: 'b5-reducebykey', q: 'Differentiate reduceByKey and groupByKey.', a: [
        '**reduceByKey** combines values of each key **locally on each partition before the shuffle**, sending only partial results: efficient. **groupByKey** shuffles **all values** of each key across the network and then groups them: more memory and network use. Prefer reduceByKey for aggregations.',
      ] },
      { id: 'b5-cluster-managers', q: 'Name the cluster managers Spark can run on.', a: [
        { ul: ['**Standalone**: Spark\u2019s built-in cluster manager', '**YARN**: Hadoop\u2019s resource management layer', '**Apache Mesos**: general-purpose cluster manager', '**Kubernetes**: containerised environments'] },
      ] },
    ],
  },
]
