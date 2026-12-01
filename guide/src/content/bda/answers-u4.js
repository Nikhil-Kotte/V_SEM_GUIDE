// BDA Unit IV model answers (Hive and Pig). Keyed by PYQ id. Follows the Unit-4 slides; material the
// slides do not cover but a past question needs is kept in `gap` callouts.
const U4 = 'BDA Unit-4 slides (Unit-4.pptx)'
const W = 'Tom White, Hadoop: The Definitive Guide'

const MARKS_HQL = `CREATE DATABASE college;
USE college;

CREATE TABLE marks (roll INT, name STRING, dept STRING, subject STRING, score INT)
ROW FORMAT DELIMITED FIELDS TERMINATED BY ','
STORED AS TEXTFILE;

INSERT INTO marks VALUES (1,'Ravi','CSE','BDA',78), (2,'Sita','CSE','BDA',91);

-- 1. average, highest and lowest per subject
SELECT subject, AVG(score), MAX(score), MIN(score)
FROM marks GROUP BY subject;

-- 2. total per student, highest first
SELECT roll, name, SUM(score) AS total
FROM marks GROUP BY roll, name ORDER BY total DESC;

-- 3. students who scored above 75
SELECT * FROM marks WHERE score > 75;

-- 4. number of students per department
SELECT dept, COUNT(*) FROM marks GROUP BY dept;`

const NCDC_PIG = `-- 1. load: each line has year, temperature, quality code
records  = LOAD 'input/ncdc/sample.txt'
           AS (year:chararray, temperature:int, quality:int);
-- 2. remove missing readings (9999) and bad quality codes
filtered = FILTER records BY temperature != 9999 AND
           (quality == 0 OR quality == 1 OR quality == 4 OR quality == 5 OR quality == 9);
-- 3. group by year
grouped  = GROUP filtered BY year;
-- 4. highest temperature in each group
max_temp = FOREACH grouped GENERATE group, MAX(filtered.temperature);
-- 5. output
DUMP max_temp;      -- e.g. (1949,111) (1950,22)`

const STUDENT_PIG = `data = LOAD 'students.csv' USING PigStorage(',')
       AS (id:int, name:chararray, dept:chararray, score:int);
high = FILTER data BY score > 70;                     -- FILTER
grp  = GROUP high BY dept;                            -- GROUP
res  = FOREACH grp GENERATE group AS dept,
          COUNT(high) AS n, AVG(high.score) AS avg;   -- FOREACH + eval functions
srt  = ORDER res BY avg DESC;                         -- ORDER BY
DUMP srt;                                             -- or STORE srt INTO 'output';`

const PIG_ELEMENTS = { table: { head: ['Element', 'Meaning', 'Example'], rows: [
  ['**Atom**', 'Any single value, irrespective of type; stored as a string, usable as string and number (int, long, float, double, chararray, bytearray). Also called a **field**', "'raja' or '30'"],
  ['**Tuple**', 'Record formed by an **ordered set of fields** of any type; like a row in an RDBMS table', '(Raja, 30)'],
  ['**Bag**', '**Unordered set of tuples** (non-unique), flexible schema, written with { }', '{(Raja, 30), (Mohammad, 45)}'],
  ['**Inner bag**', 'A bag that is a field in a relation', '{Raja, 30, {9848022338, raja@gmail.com}}'],
  ['**Relation**', 'A **bag of tuples**; unordered', 'A = LOAD …'],
  ['**Map**', 'Set of **key-value pairs**; key is a unique chararray; written with [ ]', '[name#Raja, age#30]'],
] } }

const PIG_OPS = { table: { head: ['Operator', 'Purpose', 'Example'], rows: [
  ['LOAD', 'Loads data into Pig', "A = LOAD 'student.txt' USING PigStorage(',');"],
  ['STORE', 'Saves processed data into a file', "STORE B INTO 'output';"],
  ['DUMP', 'Displays a relation on the screen', 'DUMP A;'],
  ['FILTER', 'Selects records that satisfy a condition', 'B = FILTER A BY $2 > 75;'],
  ['FOREACH', 'Processes each record, selects fields', 'B = FOREACH A GENERATE $0, $1;'],
  ['GROUP', 'Groups records having the same value', 'B = GROUP A BY $0;'],
  ['COGROUP', 'Groups two or more relations on a common key', 'C = COGROUP Students BY $0, Marks BY $0;'],
  ['JOIN', 'Combines datasets on a common field', 'R = JOIN Students BY $0, Marks BY $0;'],
  ['ORDER BY', 'Sorts data', 'B = ORDER A BY $2 ASC;'],
  ['DISTINCT', 'Removes duplicate records', 'B = DISTINCT A;'],
  ['UNION', 'Combines two or more relations', 'C = UNION A, B;'],
  ['LIMIT', 'Restricts the number of records', 'B = LIMIT A 5;'],
] } }

const HIVE_COMPONENTS = { table: { head: ['Component', 'Role'], rows: [
  ['**User Interface (UI)**', 'CLI, Beeline, JDBC, ODBC'],
  ['**Driver**', 'Receives HQL queries, creates execution plans, manages sessions'],
  ['**Compiler**', 'Parses HQL, performs syntax checking, generates logical execution plans'],
  ['**Optimizer**', 'Optimises queries, improves execution speed'],
  ['**Execution Engine**', 'Executes optimised queries using MapReduce, Tez or Spark'],
  ['**Metastore**', 'Stores metadata: database, table and column names, data types, partitions'],
  ['**HDFS**', 'Stores the actual data files'],
] } }

const HIVE_STEPS = { steps: [
  '**executeQuery**: the UI sends the query to the driver.',
  '**getPlan**: the driver asks the compiler for a plan.',
  '**getMetaData / sendMetaData**: the compiler gets table metadata from the metastore.',
  '**sendPlan**: the compiler sends the plan to the driver.',
  '**executePlan**: the driver sends the plan to the execution engine (DDL goes to the metastore: **metaDataOps**).',
  '**executeJob / jobDone**: the engine runs the job on Hadoop (MapReduce on the data nodes, reading HDFS).',
  '**sendResults / fetchResults**: results go from the engine to the driver and back to the UI.',
] }

export default {
  // ---------------- Hive ----------------
  'bda-hive-query': {
    blocks: [
      '**Querying data in Hive** means retrieving and analysing data stored in **HDFS** using **Hive Query Language (HQL)**, which is similar to SQL. The driver, compiler and optimizer turn the query into a plan that the execution engine runs as **MapReduce, Tez or Spark** jobs, so users with SQL knowledge can analyse big data without Java code.',
      { code: 'SELECT * FROM employee;\nSELECT * FROM employee WHERE salary > 30000;\nSELECT department, COUNT(*) FROM employee GROUP BY department;\nSELECT * FROM employee ORDER BY salary DESC;' },
    ],
    sources: [`${U4} slides 3, 8, 14–15`],
  },

  'bda-hive-shell': {
    blocks: [
      'The **Hive shell (CLI)** is one of Hive’s **user interfaces** (with Beeline, JDBC and ODBC). Users type **HQL** statements in it; the **driver** receives each query, manages the session and gets it executed.',
      { ul: ['Create and use databases and tables: `CREATE DATABASE college; USE college;`', 'Insert and query data: `INSERT INTO …`, `SELECT … WHERE / GROUP BY / ORDER BY`.', 'See the results of the execution engine on screen.'] },
      { gap: [
        'Other shell uses asked in older papers:',
        { ul: ['Run a script file: `hive -f script.hql`, or one query: `hive -e "SELECT …"`.', 'Inspect metadata: `SHOW DATABASES; SHOW TABLES; DESCRIBE employee;`', 'Set configuration: `SET hive.exec.reducers.max=10;`', 'Run HDFS and shell commands from Hive: `dfs -ls /user;`, `!ls;`.', '**Beeline** is the JDBC client of HiveServer2 and is now the recommended shell.'] },
      ] },
    ],
    sources: [`${U4} slides 8, 14–15`, `${W} ch. 17 (the Hive shell)`],
  },

  'bda-hive-arch': {
    blocks: [
      '**Hive** is an open-source data warehouse built on Hadoop for storing, querying and analysing large data in HDFS using HQL. Its architecture:',
      { img: 'bda-hive-arch' },
      HIVE_COMPONENTS,
      { h: 'How a query is executed (Hive interaction with Hadoop)' },
      { img: 'bda-hive-flow' },
      HIVE_STEPS,
      { example: ['`SELECT dept, COUNT(*) FROM Student GROUP BY dept;` → the compiler checks table Student in the metastore, the optimizer improves the plan, and the execution engine runs it as a MapReduce job that counts students per dept.'] },
    ],
    sources: [`${U4} slides 7–11`],
  },

  'bda-hive-features': {
    blocks: [
      { h: 'Features of Hive' },
      { ol: [
        '**SQL-like language (HQL).**',
        '**Supports structured data**: stored in tables with schemas.',
        '**Suitable for batch processing** (data warehousing).',
        '**Partitioning and bucketing**: improve query performance by scanning only relevant subsets of data.',
        '**User-Defined Functions (UDFs).**',
        '**Multiple file format support**: Text, Sequence, RC, ORC, Parquet.',
        '**Metadata storage**: schema and metadata kept in an RDBMS such as **Derby** (single user) or **MySQL** (multi-user).',
        '**Optimisations**: predicate pushdown, column pruning, query parallelisation, compression (DEFLATE, Snappy).',
      ] },
      { h: 'Benefits (advantages)' },
      { ul: ['Easy for SQL users.', 'Handles very large datasets.', 'Integrates with the Hadoop ecosystem.', 'Supports data warehousing and analytics.'] },
      { h: 'Limitations' },
      { ul: ['Not suitable for real-time processing or OLTP.', 'Slower than traditional databases for small datasets.', 'Primarily designed for batch jobs.'] },
    ],
    sources: [`${U4} slides 3–6`],
  },

  'bda-hive-types': {
    blocks: [
      'Hive supports **primitive** and **complex** data types.',
      { h: 'Primitive types' },
      { table: { head: ['Type', 'Description'], rows: [['TINYINT', '1-byte integer'], ['SMALLINT', '2-byte integer'], ['INT', '4-byte integer'], ['BIGINT', '8-byte integer'], ['FLOAT', 'Single-precision decimal'], ['DOUBLE', 'Double-precision decimal'], ['DECIMAL', 'Exact decimal'], ['STRING', 'Text'], ['BOOLEAN', 'TRUE/FALSE'], ['DATE', 'Date'], ['TIMESTAMP', 'Date and time'], ['BINARY', 'Byte array']] } },
      { code: 'CREATE TABLE student(\n  id INT,\n  name STRING,\n  marks FLOAT\n);' },
      { h: 'Complex types' },
      { table: { head: ['Type', 'Syntax', 'Example'], rows: [['**Array**', 'ARRAY<STRING>', '["Java","Python","C"]'], ['**Map**', 'MAP<STRING,INT>', '{"Math":95}'], ['**Struct**', 'STRUCT<name:STRING,age:INT>', '("Ravi",20)'], ['**Union type**', 'UNIONTYPE<…>', 'Values of different data types in one field']] } },
      { code: "CREATE TABLE student_info (\n  id INT, name STRING,\n  subjects ARRAY<STRING>,\n  marks MAP<STRING,INT>,\n  details STRUCT<name:STRING, age:INT>)\nROW FORMAT DELIMITED FIELDS TERMINATED BY ','\nCOLLECTION ITEMS TERMINATED BY '|'\nMAP KEYS TERMINATED BY ':';\n\nSELECT name, subjects[0], marks['Math'], details.age FROM student_info;" },
    ],
    sources: [`${U4} slides 12–13`],
  },

  'bda-hiveql-agg': {
    blocks: [
      '**HiveQL (HQL)** is similar to SQL and is used to create databases, tables and query data: CREATE DATABASE, USE, CREATE TABLE, INSERT, SELECT, WHERE, GROUP BY, ORDER BY.',
      { h: 'Aggregate functions' },
      'Aggregate functions summarise many rows into one value, usually with GROUP BY: **COUNT, SUM, AVG, MIN, MAX**. They are Hive’s built-in **UDAFs** (aggregate functions).',
      { code: 'SELECT department, COUNT(*), SUM(salary), AVG(salary), MIN(salary), MAX(salary)\nFROM employee\nGROUP BY department\nORDER BY department;' },
      { h: 'User-defined functions (UDFs)' },
      'A UDF lets users **create custom functions for specialised operations**: it accepts parameters, executes an action and returns a value (a single scalar or a result set). The evaluate method works **one row at a time**.',
      { table: { head: ['Type', 'Meaning', 'Example'], rows: [['UDF', 'One input → one output', 'UPPER(name), length(col)'], ['UDAF', 'Aggregate functions', 'SUM, AVG'], ['UDTF', 'One input → multiple outputs', 'explode(array)']] } },
      { code: 'SELECT UPPER(name) FROM employee;' },
      'Advantages: reusable code, extends Hive functionality, supports custom business logic.',
      { gap: [{ code: "ADD JAR /home/cse/udfs.jar;\nCREATE TEMPORARY FUNCTION grade AS 'edu.cbit.hive.Grade';\nSELECT name, grade(marks) FROM student;" }] },
    ],
    sources: [`${U4} slides 14–15, 24–26`],
  },

  'bda-hiveql-script': {
    blocks: [
      'Assume one row per student per subject: roll, name, dept, subject, score.',
      { code: MARKS_HQL },
      { ul: ['**Query 1** gives the average, highest and lowest score per subject (aggregate functions with GROUP BY).', '**Query 2** totals each student’s marks and sorts highest first (ORDER BY … DESC).', '**Query 3** filters rows with WHERE.', '**Query 4** counts students per department.'] },
      'In the exam, explain each query in one line: what it groups or filters by and what it computes.',
    ],
    sources: [`${U4} slides 14–15`, "BDA Nov '25 paper Q9(b)"],
  },

  'bda-hive-commands': {
    blocks: [
      '**Hive commands** are HQL statements used to create databases and tables and to insert and query data.',
      { table: { head: ['Command', 'Example (slides)'], rows: [
        ['Create database', 'CREATE DATABASE college;'],
        ['Use database', 'USE college;'],
        ['Create table', 'CREATE TABLE employee(id INT, name STRING, salary FLOAT);'],
        ['Insert data', "INSERT INTO employee VALUES (1,'Ravi',45000);"],
        ['Retrieve data', 'SELECT * FROM employee;'],
        ['Filter data', 'SELECT * FROM employee WHERE salary>30000;'],
        ['Group data', 'SELECT department, COUNT(*) FROM employee GROUP BY department;'],
        ['Order data', 'SELECT * FROM employee ORDER BY salary DESC;'],
        ['Choose a file format', "create table t (…) row format delimited fields terminated by ',' stored as RCFILE;"],
        ['Copy into another format', 'INSERT OVERWRITE TABLE olympic_rcfile SELECT * FROM olympic;'],
      ] } },
      { gap: [
        'Other commands asked in older papers:',
        { code: "SHOW DATABASES;   SHOW TABLES;   DESCRIBE employee;\nLOAD DATA LOCAL INPATH '/home/cse/emp.csv' INTO TABLE employee;\nALTER TABLE employee ADD COLUMNS (city STRING);\nALTER TABLE employee RENAME TO emp;\nDROP TABLE IF EXISTS emp;\nDROP DATABASE IF EXISTS college CASCADE;" },
      ] },
    ],
    sources: [`${U4} slides 14–22`],
  },

  'bda-hive-ddl': {
    blocks: [
      'The slides show creating and using a database and creating a table:',
      { code: "CREATE DATABASE college;\nUSE college;\nCREATE TABLE employee(\n  id INT,\n  name STRING,\n  salary FLOAT\n);" },
      { gap: [
        'Altering and dropping (asked in older papers):',
        { code: "CREATE DATABASE IF NOT EXISTS college COMMENT 'CSE data'\n  WITH DBPROPERTIES ('creator'='cse');\nSHOW DATABASES;\nDESCRIBE DATABASE EXTENDED college;\nALTER DATABASE college SET DBPROPERTIES ('edited-by'='hod');\nALTER DATABASE college SET OWNER USER admin;\nDROP DATABASE IF EXISTS college;            -- fails if it still has tables\nDROP DATABASE IF EXISTS college CASCADE;    -- drops its tables too\n\nALTER TABLE employee ADD COLUMNS (phone STRING);\nALTER TABLE employee RENAME TO staff;\nDROP TABLE IF EXISTS staff;" },
        { ul: ['**IF NOT EXISTS / IF EXISTS** avoid errors when the object already exists / does not exist.', '**DBPROPERTIES** store key–value metadata; only properties and owner of a database can be altered.', '**DROP DATABASE** fails if tables exist unless **CASCADE** is given.', '**Managed table**: DROP deletes the HDFS files. **External table** (`CREATE EXTERNAL TABLE … LOCATION`): DROP removes only the metadata.'] },
      ] },
    ],
    sources: [`${U4} slide 14`, `${W} ch. 17 (managed and external tables)`],
  },

  'bda-hive-udf': {
    blocks: [
      'A **User Defined Function (UDF)** lets users create custom functions for specialised operations. UDFs accept parameters, execute a specific action and return the result: a **single scalar row or a complete result set**, depending on the code and the interface implemented. They **enhance classical SQL** by integrating custom code; Hive also ships many **built-in UDFs**.',
      { h: 'Types' },
      { table: { head: ['Type', 'Meaning', 'Example'], rows: [['**UDF**', 'One input → one output', 'UPPER(name), length(string_col)'], ['**UDAF**', 'Aggregate functions', 'SUM, AVG'], ['**UDTF**', 'One input → multiple outputs', 'explode(array)']] } },
      { h: 'How they enhance queries' },
      { ul: ['**Reusable code**: write once, use in many queries.', '**Extend Hive functionality** beyond built-ins.', '**Support custom business logic** inside the query.', 'Note: evaluate() runs **one row at a time**, so complex UDF code can slow execution.'] },
      { code: 'SELECT length(string_col) FROM table_name;   -- built-in UDF, evaluated per row\nSELECT UPPER(name) FROM employee;' },
      { gap: [
        'Writing a custom UDF in Java:',
        { code: "public class Grade extends UDF {\n  public Text evaluate(IntWritable m) {\n    if (m == null) return null;\n    int x = m.get();\n    return new Text(x >= 90 ? \"O\" : x >= 75 ? \"A\" : x >= 40 ? \"P\" : \"F\");\n  }\n}\n\n-- Hive\nADD JAR /home/cse/grade.jar;\nCREATE TEMPORARY FUNCTION grade AS 'edu.cbit.Grade';\nSELECT name, marks, grade(marks) FROM student;" },
      ] },
    ],
    sources: [`${U4} slides 24–26`, `${W} ch. 17 (user-defined functions)`],
  },

  'bda-hive-vs-rdbms': {
    blocks: [
      'From the slides: Hive is for **batch processing and analytics**, **not OLTP**; it handles very large datasets but is **slower than traditional databases for small datasets** and not suitable for real-time processing.',
      { gap: [
        { table: { head: ['Basis', 'Hive', 'Traditional RDBMS'], rows: [
          ['Purpose', 'Data warehouse for **analytics (OLAP)**', '**Transactions (OLTP)**'],
          ['Schema', 'Schema on **read**', 'Schema on **write**'],
          ['Data size', 'Terabytes to petabytes, in HDFS', 'Gigabytes to a few terabytes'],
          ['Query latency', 'Seconds to minutes (batch jobs)', 'Milliseconds'],
          ['Updates / deletes', 'Limited', 'Full row-level INSERT, UPDATE, DELETE'],
          ['Transactions', 'Limited', 'Full ACID'],
          ['Scaling', 'Horizontal (add commodity nodes)', 'Mostly vertical'],
          ['Language', 'HQL (SQL-like)', 'Standard SQL'],
          ['Data types', 'Also ARRAY, MAP, STRUCT', 'Mainly scalar'],
        ] } },
        'Hive splits data across many nodes and processes it in parallel, so a scan of terabytes is practical; for a single-row lookup or update an RDBMS is far faster.',
      ] },
    ],
    sources: [`${U4} slides 4, 6`, `${W} ch. 17 (comparison with traditional databases)`],
  },

  'bda-pred-rcfile': {
    blocks: [
      'Hive supports **Text** (default, human-readable), **Sequence** (binary, faster than text), **RC**, **ORC** and **Parquet** file formats.',
      { def: 'RCFile (Record Columnar File)', text: 'A **data placement structure designed for MapReduce-based data warehouse systems**; a binary format offering high compression, used when operating on multiple rows at a time.' },
      { steps: [
        'Table data is stored in a **flat file of binary key/value pairs**.',
        'Rows are first **partitioned horizontally into row splits**.',
        'Each row split is then **partitioned vertically, column-wise**.',
        'The **metadata of a row split** is the **key** of a record; **all the data of the row split** is the **value**.',
      ] },
      { ul: ['**As a row-store**, data of the same row stays on the **same node**.', '**As a column-store**, it uses **column-wise compression** and **skips unnecessary columns**.', 'Result: fast loading and query processing, efficient storage, adaptability to dynamic workloads.'] },
      { code: "create table olympic_rcfile(\n  athelete STRING, age INT, country STRING, year STRING, closing STRING,\n  sport STRING, gold INT, silver INT, bronze INT, total INT)\nrow format delimited fields terminated by '\\t'\nstored as rcfile;\n\n-- data cannot be loaded into an RCFILE directly:\nINSERT OVERWRITE TABLE olympic_rcfile SELECT * FROM olympic;" },
      'Hive’s own classes: **org.apache.hadoop.hive.ql.io.RCFileInputFormat** and **RCFileOutputFormat**.',
      { h: 'ORC' },
      'ORC (Optimized Row Columnar) reduces data size **by up to 75%**, performs better than Text, Sequence and RC, and stores rows in **stripes** with a **file footer**.',
    ],
    sources: [`${U4} slides 16–23`],
  },

  // ---------------- Pig ----------------
  'bda-pig-what': {
    blocks: [
      '**Apache Pig** is an **open-source platform and abstraction over MapReduce**, used to analyse large data sets by **representing them as data flows**. It provides the high-level language **Pig Latin**, whose operators let programmers write functions for reading, writing and processing data. Pig is generally used with Hadoop and **automatically converts Pig Latin scripts into MapReduce jobs**.',
      { img: 'bda-pig-anatomy' },
      { ul: ['**Features**: simple scripting language, automatic optimisation, structured and semi-structured data, extensible with UDFs.', '**Applications**: web logs, search tools, sensitive data loads.', '**Advantages**: less coding than MapReduce, easy to learn, suitable for ETL.'] },
    ],
    sources: [`${U4} slides 27–31`],
  },

  'bda-pig-need': {
    blocks: [
      { h: 'Why Pig is needed' },
      { ol: [
        'Using Pig Latin, programmers can perform **MapReduce tasks easily without typing complex Java code**.',
        'Pig uses a **multi-query approach**, reducing code length: an operation needing **200 lines of Java** can be done in **about 10 lines** of Pig, reducing **development time by almost 16 times**.',
        'Pig Latin is **SQL-like**, so it is easy to learn for anyone familiar with SQL.',
        'Pig provides many **built-in operators** (joins, filters, ordering) and **nested data types** (tuples, bags, maps) missing from MapReduce.',
      ] },
      { h: 'Example' },
      'Word count needs a mapper, reducer and driver in Java MapReduce; in Pig it is five statements:',
      { code: "lines   = LOAD 'shivneri.txt' AS (line:chararray);\nwords   = FOREACH lines GENERATE FLATTEN(TOKENIZE(line)) AS word;\ngrouped = GROUP words BY word;\nw_count = FOREACH grouped GENERATE group, COUNT(words);\nDUMP w_count;" },
    ],
    sources: [`${U4} slides 28, 43–45`],
  },

  'bda-pig-practice': {
    blocks: [
      'In practice Pig is used for **ETL (Extract, Transform, Load)** and for analysing **web logs, search tool data and sensitive data loads** on Hadoop (slides: applications).',
      { h: 'Typical workflow (data flow)' },
      { flow: ['LOAD', 'FILTER', 'GROUP', 'JOIN', 'STORE'] },
      { steps: ['**LOAD** raw data from HDFS with PigStorage.', '**FILTER** out unwanted records.', '**GROUP / JOIN** to combine and organise data.', '**FOREACH … GENERATE** with eval functions (COUNT, SUM, AVG) to compute results.', '**STORE** results to HDFS (or **DUMP** them to the screen).'] },
      { example: ['Web log report:', { code: "logs   = LOAD '/logs/day1' USING PigStorage(' ') AS (ip:chararray, url:chararray, status:int);\nerrors = FILTER logs BY status >= 500;\nbyurl  = GROUP errors BY url;\ncounts = FOREACH byurl GENERATE group AS url, COUNT(errors) AS n;\ntop    = ORDER counts BY n DESC;\nSTORE top INTO '/reports/errors';" }] },
      'Scripts are tested in **local mode** (`pig -x local`) on a sample and then run in **MapReduce mode** (`pig -x mapreduce`) on the full data in HDFS.',
    ],
    sources: [`${U4} slides 29, 37, 48–58, 69`],
  },

  'bda-pig-vs-db': {
    blocks: [
      'Pig is a **data-flow** platform: a script describes processing as a sequence of operations (LOAD → FILTER → GROUP → JOIN → STORE) that Pig converts into MapReduce jobs. Its data model is nested (tuples, bags, maps) and a bag need not have the same fields in every tuple, unlike a table in an RDBMS.',
      { gap: [
        '**Generating examples**: Pig’s **ILLUSTRATE** command shows a small sample of data at each step of a script (synthesising records if needed so every operator produces output), so the logic can be checked without running on all the data.',
        { code: 'ILLUSTRATE w_count;' },
        { table: { head: ['Basis', 'Pig', 'RDBMS'], rows: [
          ['Language', 'Procedural data flow', 'Declarative SQL'],
          ['Schema', 'Optional, declared at load time', 'Required before loading'],
          ['Data model', 'Nested: tuples, bags, maps', 'Flat tables'],
          ['Workload', 'Batch scans of whole datasets', 'Random reads/writes, transactions'],
          ['Updates, indexes', 'None; produces new data sets', 'INSERT/UPDATE/DELETE, indexes, ACID'],
          ['Scale and latency', 'Petabytes, minutes', 'GB–TB, milliseconds'],
        ] } },
      ] },
    ],
    sources: [`${U4} slides 33–35, 69`, `${W} ch. 16 (Pig compared with databases)`],
  },

  'bda-pig-install': {
    blocks: [
      { h: 'Installing Pig (slides, Windows)' },
      { steps: ['Download **pig-0.18.0.tar.gz** from downloads.apache.org/pig/latest and extract it.', 'Add path variables: **PIG_HOME = C:\\pig-0.18.0**, and **C:\\pig-0.18.0\\bin** to Path.', 'Correct the Pig command file: change `set HADOOP_BIN_PATH=%HADOOP_HOME%\\bin` to `set HADOOP_BIN_PATH=%HADOOP_HOME%\\libexec`.'] },
      { h: 'Running Pig' },
      { ul: ['**Local mode**: `pig -x local` (local files, no HDFS).', '**MapReduce mode**: `pig -x mapreduce` (data in HDFS).', '**Script mode**: `pig -x local scriptfile.pig`.', '**Grunt mode**: `pig -x local` opens `grunt>`; scripts run with `run` or `exec`.', '**Embedded mode**: Pig embedded in Java, Python or Ruby.'] },
      { h: 'Example' },
      { code: "-- students.csv: 1,Ram,85  2,Sam,92  3,Venu,65  4,Cbit,78\ndata = LOAD 'C:/pig_demo/students.csv' USING PigStorage(',') AS (id:int, name:chararray, score:int);\nhigh_scorers = FILTER data BY score > 70;\nDUMP high_scorers;\n\nC:/pig_demo> pig -x local pigexample.pig\n-- or: grunt> exec C:/pig_demo/pigexample.pig" },
    ],
    sources: [`${U4} slides 36–42`],
  },

  'bda-pig-modes': {
    blocks: [
      'There are two ways (execution modes) of invoking the Grunt shell:',
      { compare: [
        { title: 'Local mode', items: ['All files are installed, accessed and run on the **local machine**', '**No need for HDFS**', 'Command: `pig -x local`'] },
        { title: 'MapReduce mode', items: ['Files are present on **HDFS**; data must be loaded there to be processed', 'Command: `pig -x mapreduce`'] },
      ] },
      { h: 'Modes of execution (work in both)' },
      { ul: ['**Script mode**: Pig runs commands from a script file: `pig -x local scriptfile.pig`.', '**Grunt (interactive) mode**: Grunt is Pig’s interactive shell, started when no file is given; `grunt> run scriptfile.pig` / `exec scriptfile.pig`.', '**Embedded mode**: Pig programs embedded in **Java, Python or Ruby**.'] },
      { code: "$ pig -x local\ngrunt> A = LOAD 'grunt_file';\ngrunt> DUMP A;" },
    ],
    sources: [`${U4} slides 37–40`],
  },

  'bda-pig-model': {
    blocks: [
      'Pig’s data model is **nested**: a field (atom) sits in a tuple, tuples sit in a bag, and a relation is a bag of tuples.',
      { img: 'bda-pig-model' },
      PIG_ELEMENTS,
      { code: "A = LOAD 'student.txt' USING PigStorage(',') AS (id:int, name:chararray, marks:int);\n-- A is a relation (bag) of tuples like (101,Lakshmi,85)\nB = GROUP A BY name;\n-- B has tuples (group, inner bag): (Lakshmi, {(101,Lakshmi,85)})" },
    ],
    sources: [`${U4} slides 32–35`],
  },

  'bda-pig-types': {
    blocks: [
      { h: 'Simple (atomic) types' },
      'An **atom** is any single value: **int, long, float, double, chararray, bytearray**. It is stored as a string and can be used as string and number; e.g. \'raja\' or \'30\'. Fields with no declared type default to **bytearray**.',
      { h: 'Complex types' },
      { table: { head: ['Type', 'Description', 'Example'], rows: [['**Tuple**', 'Ordered set of fields; like a row', '(Raja, 30)'], ['**Bag**', 'Unordered collection of tuples, { }', '{(Raja, 30), (Mohammad, 45)}'], ['**Map**', 'key#value pairs, key a unique chararray, [ ]', '[name#Raja, age#30]']] } },
      { img: 'bda-pig-model' },
      { code: "s = LOAD 'student.txt' USING PigStorage(',') AS (id:int, name:chararray, score:int);\nDESCRIBE s;\nB = FOREACH s GENERATE (int)$2;   -- conversion function" },
    ],
    sources: [`${U4} slides 33–35, 64`],
  },

  'bda-pig-syntax': {
    blocks: [
      { h: 'Basic syntax of a Pig Latin script' },
      { ul: ['A script is a **sequence of statements**, each ending with a **semicolon**.', 'Each statement is usually **relation = OPERATOR input …;** and produces a new relation (e.g. `A = LOAD \'student.txt\';`).', 'Fields are referred to by name or by position: **$0, $1, $2**.', 'Comments start with `--`.', 'Output is produced by **DUMP** (screen) or **STORE** (file).'] },
      { h: 'Structure (data flow)' },
      { steps: ['**Load**: `data = LOAD \'students.csv\' USING PigStorage(\',\') AS (id:int, name:chararray, score:int);`', '**Process**: FILTER, FOREACH … GENERATE, GROUP, JOIN, ORDER BY, DISTINCT, UNION, LIMIT.', '**Output**: `DUMP high_scorers;` or `STORE B INTO \'output\';`'] },
      { code: "lines   = LOAD 'shivneri.txt' AS (line:chararray);\nwords   = FOREACH lines GENERATE FLATTEN(TOKENIZE(line)) AS word;\ngrouped = GROUP words BY word;\nw_count = FOREACH grouped GENERATE group, COUNT(words);\nDUMP w_count;" },
    ],
    sources: [`${U4} slides 39–45, 49–50`],
  },

  'bda-pig-latin': {
    blocks: [
      '**Pig Latin** is Pig’s high-level, SQL-like data-flow language: it describes processing as a **sequence of operations**, and Pig converts the script into MapReduce jobs.',
      { h: 'Relational operators' },
      PIG_OPS,
      { h: 'Eval functions' },
      'Perform operations on data and return computed results: **COUNT(), SUM(), AVG(), MIN(), MAX(), CONCAT(), UPPER(), LOWER(), SIZE()**. String functions (UPPER, LOWER, CONCAT, SUBSTRING, TRIM), math functions (ABS, CEIL, FLOOR, ROUND, SQRT) and conversion (`(int)$1`).',
      { code: "A = LOAD 'marks.txt';\nB = GROUP A ALL;\nC = FOREACH B GENERATE COUNT(A), SUM(A.$0), AVG(A.$0), MIN(A.$0), MAX(A.$0);" },
      { h: 'User-defined functions' },
      'When built-ins are not enough, a programmer writes a **UDF** (e.g. to validate customer IDs); reusable community UDFs are in **Piggy Bank**.',
    ],
    sources: [`${U4} slides 48–67`],
  },

  'bda-pig-operators': {
    blocks: [
      'Relational operations are **commands in Pig Latin used to load, process, transform, analyse and store large datasets**. The 12 important ones:',
      PIG_OPS,
      { example: [
        'student.txt = 101,Lakshmi,85 · 102,Sita,90 · 103,Ravi,65',
        { ul: ['`FILTER A BY $2 > 75` → (101,Lakshmi,85) (102,Sita,90)', '`FOREACH A GENERATE $0, $1` → (101,Lakshmi) (102,Sita) (103,Ravi)', '`JOIN Students BY $0, Marks BY $0` → (101,Lakshmi,101,85) (102,Sita,102,90)', 'sales.txt Apple,100 · Mango,50 · Apple,200 · Mango,100 → `GROUP A BY $0` → Apple → (Apple,100),(Apple,200); Mango → (Mango,50),(Mango,100)'] },
      ] },
      { gap: 'Other operator groups in older papers: **SPLIT** (divide a relation), **CROSS** (cross product), **SAMPLE**, and diagnostic operators **DESCRIBE** (schema), **EXPLAIN** (plans), **ILLUSTRATE** (sample run).' },
    ],
    sources: [`${U4} slides 48–58`, `${W} ch. 16 (data processing operators)`],
  },

  'bda-pig-udf': {
    blocks: [
      'A **UDF in Pig** is a **custom function written to perform specialised processing** when Pig’s built-in functions are not enough.',
      { h: 'Used for' },
      { ul: ['Special calculations', 'Data cleaning', 'Text processing', 'Validation', 'Application-specific processing'] },
      { example: 'A company needs a function to **validate customer IDs**; Pig has none, so a programmer writes a UDF.' },
      'Reusable UDFs contributed by the community are collected in **Piggy Bank**.',
      { gap: [
        'Writing and calling a Java UDF:',
        { code: "// Java\npublic class Upper extends EvalFunc<String> {\n  public String exec(Tuple t) throws IOException {\n    if (t == null || t.size() == 0) return null;\n    return ((String) t.get(0)).toUpperCase();\n  }\n}\n\n-- Pig\nREGISTER myudfs.jar;\nu = FOREACH s GENERATE myudfs.Upper(name);" },
        'Kinds: **eval** (EvalFunc, used in FOREACH), **filter** (FilterFunc, returns boolean), **load/store** (LoadFunc/StoreFunc).',
      ] },
    ],
    sources: [`${U4} slides 65–67`],
  },

  'bda-pig-scripting': {
    blocks: [
      'In **script mode**, Pig runs the commands specified in a **script file** (usually `.pig`) instead of typing them one by one in the Grunt shell.',
      { h: 'Writing and running a script' },
      { steps: ['Write the statements in a file: `$ vim scriptfile.pig`.', 'Run it in local mode: `pig -x local scriptfile.pig` (or in MapReduce mode: `pig -x mapreduce scriptfile.pig`).', 'Or run it from grunt: `grunt> run scriptfile.pig` / `grunt> exec scriptfile.pig`.', 'Pig parses (DAG), optimises, compiles into MapReduce jobs and executes them when it reaches DUMP/STORE.'] },
      { h: 'Example: pigexample.pig' },
      { code: "-- Load the data from the CSV file\ndata = LOAD 'C:/pig_demo/students.csv' USING PigStorage(',') AS (id:int, name:chararray, score:int);\n-- Filter for students scoring higher than 70\nhigh_scorers = FILTER data BY score > 70;\n-- Display the results in the console\nDUMP high_scorers;" },
      'Output: (1,Ram,85) (2,Sam,92) (4,Cbit,78).',
    ],
    sources: [`${U4} slides 38–42`],
  },

  'bda-pig-script': {
    blocks: [
      'Data: students.csv with id, name, dept, score. Task: keep students scoring above 70, group them by department and compute the count and average.',
      { code: STUDENT_PIG },
      { ul: ['**LOAD** reads the file with a schema using PigStorage(\',\').', '**FILTER** keeps rows with score > 70.', '**GROUP** builds one tuple per department with a bag of its students.', '**FOREACH … GENERATE** applies eval functions COUNT and AVG on each bag.', '**ORDER BY** sorts; **DUMP** prints (or **STORE** writes to HDFS).'] },
    ],
    sources: [`${U4} slides 41, 48–61`],
  },

  'bda-pig-ncdc': {
    blocks: [
      'Uses the slide operators LOAD, FILTER, GROUP, FOREACH … GENERATE with the eval function **MAX**, and DUMP.',
      { gap: [
        'The NCDC weather data has one record per reading: year, temperature (tenths of °C) and a quality code; missing temperatures are 9999.',
        { code: NCDC_PIG },
        { ul: ['**LOAD** with a three-field schema.', '**FILTER** removes 9999 and keeps quality codes 0, 1, 4, 5, 9.', '**GROUP** by year: each tuple is (year, {bag of readings}).', '**FOREACH … GENERATE group, MAX(filtered.temperature)** gives the maximum per bag.', '**DUMP** prints e.g. (1949,111) and (1950,22), i.e. 11.1 °C and 2.2 °C.'] },
      ] },
    ],
    sources: [`${U4} slides 48–61`, `${W} ch. 16 (max temperature example)`],
  },

  'bda-pig-vs-hive': {
    blocks: [
      { compare: [
        { title: 'Pig = Data flow', items: ['Processing as a sequence of operations', 'LOAD → FILTER → GROUP → JOIN → STORE'] },
        { title: 'Hive = SQL-like query', items: ['Query and analyse data with SQL-like statements', 'SELECT → FROM → WHERE → GROUP BY → RESULT'] },
      ] },
      { table: { head: ['Feature', 'Hive', 'Pig'], rows: [
        ['Language', 'HQL', 'Pig Latin'],
        ['Type', 'SQL-like', 'Scripting'],
        ['Users', 'SQL developers and analysts', 'Programmers and data engineers'],
        ['Processing', 'Data warehousing', 'ETL'],
        ['Query style', 'Declarative', 'Procedural'],
        ['Execution', 'HQL → MapReduce / Tez / Spark', 'Pig Latin → MapReduce'],
        ['Best use', 'Reporting and analytics', 'Data processing and ETL'],
      ] } },
      { gap: [{ table: { head: ['Basis', 'Hive', 'Pig'], rows: [['Developed by', 'Facebook', 'Yahoo'], ['Schema', 'Required (metastore)', 'Optional'], ['Data', 'Mostly structured', 'Structured and semi-structured'], ['Partitions', 'Supported', 'No concept'], ['JDBC/ODBC', 'Supported', 'Not supported']] } }] },
    ],
    sources: [`${U4} slides 68–69`],
  },

  'bda-pred-piggybank': {
    blocks: [
      '**Piggy Bank** is a **collection of reusable User Defined Functions (UDFs) contributed by the Apache Pig community**. These functions extend Pig beyond its built-in functions.',
      { h: 'Why Piggy Bank is used' },
      { ul: ['Built-in functions are not sufficient.', 'Additional functionality is required.', 'Existing community-contributed UDFs can be reused.', 'Special data processing is required.'] },
      { h: 'Uses' },
      { ul: ['String processing.', 'Date manipulation.', 'Mathematical functions.', 'XML/JSON processing.'] },
      { h: 'Advantages' },
      { ul: ['Reusable functions.', 'Saves development time.', 'Extends Pig functionality.'] },
      { gap: [
        'Using a Piggy Bank UDF:',
        { code: "REGISTER /usr/lib/pig/piggybank.jar;\nDEFINE Upper org.apache.pig.piggybank.evaluation.string.UPPER();\ns = LOAD 'students.csv' USING PigStorage(',') AS (id:int, name:chararray, marks:int);\nu = FOREACH s GENERATE id, Upper(name), marks;\nDUMP u;" },
      ] },
    ],
    sources: [`${U4} slides 66–67`],
  },
}
