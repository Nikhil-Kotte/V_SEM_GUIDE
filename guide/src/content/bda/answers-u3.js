// BDA Unit III model answers (YARN). Keyed by PYQ id. Follows the Unit-3 slides.
const U3 = 'BDA Unit-3 slides (Unit-3.pptx)'

export default {
  'bda-yarn-resources': {
    blocks: [
      '**YARN (Yet Another Resource Negotiator)** was introduced in Hadoop 2.0 to remove the JobTracker bottleneck of Hadoop 1.0. It has two core responsibilities: **job scheduling** and **resource management** (allocating and monitoring CPU and memory).',
      { img: 'bda-yarn-arch' },
      { h: 'Components that manage resources' },
      { ul: [
        '**ResourceManager**: manages applications and the **global assignment of resources** (CPU, memory); job scheduling. Its **Scheduler** distributes resources to running applications (scheduling only, no tracking or monitoring); its **ApplicationManager** manages the applications, starting and monitoring each ApplicationMaster.',
        '**NodeManager**: monitors each **container’s resource usage** and reports it to the ResourceManager; tracks **node health**; manages user jobs on its node; kills a container when the ResourceManager orders it.',
        '**ApplicationMaster**: one per application; **negotiates resources** from the ResourceManager, works with NodeManagers to execute and monitor tasks, manages faults, and sends **heartbeats** to the ResourceManager.',
        '**Container**: a set of physical resources (CPU cores, RAM, disk) on one node, granting an application the right to use them; described by a **Container Launch Context (CLC)** (environment variables, dependencies, security tokens, NodeManager payload, launch command).',
      ] },
      { h: 'How an application is managed (application workflow)' },
      { img: 'bda-yarn-flow' },
      { steps: [
        'The **client submits** the application.',
        'The ResourceManager **allocates a container** to start the **ApplicationMaster**.',
        'The ApplicationMaster **registers** with the ResourceManager.',
        'The ApplicationMaster **negotiates containers** from the ResourceManager.',
        'The ApplicationMaster **notifies the NodeManager** to launch the containers.',
        'The **application code runs** in the containers.',
        'The client contacts the ResourceManager/ApplicationMaster to **monitor status**.',
        'When processing is complete, the ApplicationMaster **un-registers**.',
      ] },
      { h: 'Why this works well' },
      { ul: ['**Multi-tenancy**: many users and applications share the cluster.', '**Scalability**: handles thousands of nodes and jobs.', '**Better cluster utilisation**.', '**Compatibility**: runs MapReduce and other models like Spark, plus non-MapReduce applications.'] },
    ],
    sources: [`${U3} slides 38–46`],
  },

  'bda-pred-yarn-arch': {
    blocks: [
      'YARN has four main components:',
      { img: 'bda-yarn-arch' },
      { table: { head: ['Component', 'Role'], rows: [
        ['**ResourceManager**', 'Global resource (CPU, memory) assignment and job scheduling; **Scheduler** (distributes resources only) + **ApplicationManager** (starts and monitors ApplicationMasters)'],
        ['**NodeManager**', 'On every node: monitors container resource usage and node health, reports to the RM, kills containers on order'],
        ['**ApplicationMaster**', 'One per application: coordinates execution, manages faults, negotiates resources, works with NodeManagers, sends heartbeats'],
        ['**Container**', 'Set of physical resources (CPU, RAM, disk) on one node; managed by a Container Launch Context (CLC)'],
      ] } },
      { h: 'Flow' },
      { img: 'bda-yarn-flow' },
      'Client submits → RM allocates a container for the AM → AM registers → AM negotiates containers → NodeManagers launch them → code runs → client monitors → AM un-registers.',
    ],
    sources: [`${U3} slides 39–46`],
  },

  'bda-pred-yarn-why': {
    blocks: [
      { h: 'Why YARN was introduced' },
      { ul: ['YARN was introduced in **Hadoop 2.0 to remove the bottleneck on the JobTracker** present in Hadoop 1.0; it was described as a **"Redesigned Resource Manager"**.', 'Hadoop 1.x had **delays in batch processing, scalability issues and limited support for varied workloads**, because it relied solely on MapReduce.', 'YARN supports **stream processing, interactive querying and batch jobs side by side**, and can run **non-MapReduce applications**.', 'It integrates with **Kubernetes** and cloud platforms such as AWS EMR, Google Dataproc and Azure HDInsight.'] },
      { h: 'Hadoop 1 vs Hadoop 2 (YARN)' },
      { table: { head: ['Hadoop 1', 'Hadoop 2'], rows: [['Uses MapReduce only', 'Supports multiple processing frameworks'], ['No YARN', 'Includes YARN'], ['Limited scalability', 'Highly scalable'], ['Single NameNode', 'Supports High Availability'], ['No resource sharing', 'Resource sharing through YARN'], ['Batch processing', 'Batch + interactive processing']] } },
      { h: 'MapReduce vs YARN' },
      { table: { head: ['MapReduce', 'YARN'], rows: [['Data processing framework', 'Resource management framework'], ['Executes map and reduce tasks', 'Allocates and manages cluster resources'], ['Processes large datasets', 'Schedules and monitors applications'], ['Batch processing', 'Supports multiple processing frameworks'], ['Introduced in Hadoop 1', 'Introduced in Hadoop 2']] } },
    ],
    sources: [`${U3} slides 38–40, 47`, 'BDA Unit-2 slides (Hadoop 1 vs Hadoop 2)'],
  },
}
