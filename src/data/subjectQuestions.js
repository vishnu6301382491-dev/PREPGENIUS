export const subjectQuestions = [
  // ─── OOP ─────────────────────────────────────────────────────────────────
  {
    id: "sub-oop-001",
    title: "What is Polymorphism?",
    category: "OOP",
    subCategory: "OOP",
    questionType: "mcq",
    difficulty: "Easy",
    companies: ["Google", "Amazon", "TCS", "Infosys", "Microsoft"],
    description: "Which of the following best describes Polymorphism in Object-Oriented Programming?",
    options: [
      "The ability of a class to inherit from multiple parent classes",
      "The ability of a single interface to represent different underlying forms (data types)",
      "The ability to hide data members from other classes",
      "The ability to create objects from a class"
    ],
    correctAnswer: 1,
    explanation: "**Polymorphism** allows one interface to be used for a general class of actions. The specific action is determined by the exact nature of the situation. Types: **Compile-time** (method overloading) and **Runtime** (method overriding).",
    hint: "The word 'poly' means many, 'morph' means forms — many forms.",
    companyFrequency: "Core OOP concept asked in virtually every interview",
    externalLink: "https://www.geeksforgeeks.org/polymorphism-in-java/"
  },
  {
    id: "sub-oop-002",
    title: "Abstraction vs Encapsulation",
    category: "OOP",
    subCategory: "OOP",
    questionType: "mcq",
    difficulty: "Medium",
    companies: ["Amazon", "Microsoft", "Meta", "Infosys"],
    description: "What is the key difference between Abstraction and Encapsulation?",
    options: [
      "Abstraction hides data; Encapsulation hides implementation",
      "Abstraction hides implementation details; Encapsulation wraps data and methods together",
      "They are the same concept with different names",
      "Encapsulation only applies to database design"
    ],
    correctAnswer: 1,
    explanation: "**Abstraction** is about hiding *what* complex implementation details look like from the user (showing only essential features). **Encapsulation** is about *bundling* data (variables) and methods together in a class and restricting direct access. Abstraction is design-level; Encapsulation is implementation-level.",
    hint: "Abstraction = what to show. Encapsulation = how to protect.",
    companyFrequency: "Top interview question at Amazon, Microsoft",
    externalLink: "https://www.geeksforgeeks.org/difference-between-abstraction-and-encapsulation-in-java-with-examples/"
  },
  {
    id: "sub-oop-003",
    title: "Method Overloading vs Overriding",
    category: "OOP",
    subCategory: "OOP",
    questionType: "mcq",
    difficulty: "Easy",
    companies: ["TCS", "Infosys", "Wipro", "Accenture"],
    description: "Method Overloading occurs when:",
    options: [
      "A subclass provides its own implementation of a parent class method",
      "Two methods in the SAME class have the same name but different parameters",
      "A method calls itself recursively",
      "A method is declared as static"
    ],
    correctAnswer: 1,
    explanation: "**Method Overloading** (compile-time polymorphism): Same method name, different parameter lists, in the **same class**. **Method Overriding** (runtime polymorphism): Same method name and signature, but in a **subclass** providing its own implementation.",
    hint: "Overloading = same class, different params. Overriding = different class (child), same signature.",
    companyFrequency: "Very common OOP fundamentals question in campus placements",
    externalLink: "https://www.geeksforgeeks.org/difference-between-method-overloading-and-method-overriding-in-java/"
  },
  {
    id: "sub-oop-004",
    title: "SOLID Principles — Single Responsibility",
    category: "OOP",
    subCategory: "OOP",
    questionType: "mcq",
    difficulty: "Hard",
    companies: ["Google", "Meta", "Amazon", "Microsoft"],
    description: "According to the Single Responsibility Principle (SRP), a class should:",
    options: [
      "Be open for extension but closed for modification",
      "Have only one reason to change",
      "Depend on abstractions, not on concrete implementations",
      "Have interfaces segregated so clients don't depend on methods they don't use"
    ],
    correctAnswer: 1,
    explanation: "The **Single Responsibility Principle** (the 'S' in SOLID) states that a class should have **only one reason to change** — meaning it should only have one job/responsibility. This makes code easier to maintain and test.",
    hint: "Each letter in SOLID maps to a principle. S = Single Responsibility.",
    companyFrequency: "Design principle question common at Google, Meta senior rounds",
    externalLink: "https://www.geeksforgeeks.org/solid-principle-in-programming-understand-with-real-life-examples/"
  },

  // ─── DBMS ────────────────────────────────────────────────────────────────
  {
    id: "sub-dbms-001",
    title: "ACID Properties",
    category: "DBMS",
    subCategory: "DBMS",
    questionType: "mcq",
    difficulty: "Easy",
    companies: ["Amazon", "Google", "TCS", "Infosys", "Oracle"],
    description: "Which of the following correctly describes 'Isolation' in ACID properties?",
    options: [
      "All operations in a transaction succeed or all fail",
      "The database remains in a consistent state before and after a transaction",
      "Concurrent transactions execute as if they were serial (one after another)",
      "Committed transactions are permanent even after system failure"
    ],
    correctAnswer: 2,
    explanation: "**Isolation** ensures that concurrent transactions execute independently without interfering with each other — as if they were executed serially. The four ACID properties: **A**tomicity, **C**onsistency, **I**solation, **D**urability.",
    hint: "Think of isolation as transactions running in their own 'bubble'.",
    companyFrequency: "Core DBMS question across all companies with database roles",
    externalLink: "https://www.geeksforgeeks.org/acid-properties-in-dbms/"
  },
  {
    id: "sub-dbms-002",
    title: "Types of Joins",
    category: "DBMS",
    subCategory: "DBMS",
    questionType: "mcq",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Microsoft", "Oracle", "TCS"],
    description: "A LEFT JOIN (or LEFT OUTER JOIN) returns:",
    options: [
      "Only rows where there is a match in both tables",
      "All rows from the right table plus matching rows from the left",
      "All rows from the left table, with NULLs for non-matching rows from the right",
      "All rows from both tables regardless of whether they match"
    ],
    correctAnswer: 2,
    explanation: "**LEFT JOIN** returns **all rows from the LEFT table** and the matched rows from the right table. Where there is no match, the right-table columns return **NULL**. INNER JOIN = only matches. RIGHT JOIN = all from right. FULL OUTER JOIN = all from both.",
    hint: "Think of the 'left' table as the primary — all its rows always appear.",
    companyFrequency: "SQL fundamentals — asked in 90% of database interviews",
    externalLink: "https://www.geeksforgeeks.org/sql-join-set-1-inner-left-right-and-full-joins/"
  },
  {
    id: "sub-dbms-003",
    title: "Normalization — 3NF",
    category: "DBMS",
    subCategory: "DBMS",
    questionType: "mcq",
    difficulty: "Hard",
    companies: ["Amazon", "Oracle", "Google", "Infosys"],
    description: "A table is in Third Normal Form (3NF) if it is in 2NF and:",
    options: [
      "All attributes are functionally dependent on the primary key only",
      "There are no partial dependencies",
      "No non-key attribute is transitively dependent on the primary key",
      "All columns contain atomic values"
    ],
    correctAnswer: 2,
    explanation: "**3NF** requires: (1) Table is in 2NF, and (2) No **transitive dependency** — non-key attributes should depend ONLY on the primary key, not on other non-key attributes. 1NF = atomic values, 2NF = no partial dependencies, 3NF = no transitive dependencies.",
    hint: "3NF eliminates transitive dependencies: A→B→C should not exist when A is the key.",
    companyFrequency: "Database design question at Oracle, Amazon backend roles",
    externalLink: "https://www.geeksforgeeks.org/third-normal-form-3nf/"
  },
  {
    id: "sub-dbms-004",
    title: "Indexing in Databases",
    category: "DBMS",
    subCategory: "DBMS",
    questionType: "mcq",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Microsoft", "Oracle"],
    description: "Which statement about database indexing is CORRECT?",
    options: [
      "Indexes speed up both SELECT queries and INSERT/UPDATE/DELETE operations equally",
      "Indexes improve SELECT query performance but slow down write (INSERT/UPDATE/DELETE) operations",
      "Only primary keys can be indexed in a relational database",
      "Indexes always consume more space than the actual table data"
    ],
    correctAnswer: 1,
    explanation: "**Indexes** improve read (SELECT) performance dramatically by creating a data structure (often B-Tree) for fast lookup. However, they slow down write operations because the index must also be updated every time data changes. This is a key trade-off when deciding which columns to index.",
    hint: "Think of an index like a book's index — great for finding, but adding a new entry requires updating both the content AND the index.",
    companyFrequency: "Performance optimization question at Amazon, Google",
    externalLink: "https://www.geeksforgeeks.org/indexing-in-databases-set-1/"
  },

  // ─── OPERATING SYSTEMS ───────────────────────────────────────────────────
  {
    id: "sub-os-001",
    title: "Process vs Thread",
    category: "OS",
    subCategory: "OS",
    questionType: "mcq",
    difficulty: "Easy",
    companies: ["Amazon", "Google", "Microsoft", "TCS", "Infosys"],
    description: "What is the main difference between a Process and a Thread?",
    options: [
      "A process is a unit of CPU scheduling; a thread is a program in execution",
      "Threads share the same memory space within a process; processes have separate memory spaces",
      "Threads are heavier than processes in terms of resource consumption",
      "A process can only have one thread"
    ],
    correctAnswer: 1,
    explanation: "**Processes** are independent programs with their own memory space. **Threads** are lightweight sub-units within a process that **share** the same memory space (heap, code, data segments) but have their own stack and registers. Context switching between threads is faster than between processes.",
    hint: "Processes = isolated rooms. Threads = workers sharing the same room.",
    companyFrequency: "Core OS question at all major tech companies",
    externalLink: "https://www.geeksforgeeks.org/difference-between-process-and-thread/"
  },
  {
    id: "sub-os-002",
    title: "Deadlock Conditions",
    category: "OS",
    subCategory: "OS",
    questionType: "mcq",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Microsoft", "Oracle"],
    description: "Which of the following is NOT one of the four necessary conditions for a Deadlock?",
    options: [
      "Mutual Exclusion",
      "Preemption",
      "Hold and Wait",
      "Circular Wait"
    ],
    correctAnswer: 1,
    explanation: "The four **necessary conditions for deadlock** (Coffman conditions) are: (1) **Mutual Exclusion**, (2) **Hold and Wait**, (3) **No Preemption**, (4) **Circular Wait**. **Preemption** (the ability to forcibly take a resource) actually PREVENTS deadlock — 'No Preemption' is the condition, not 'Preemption'.",
    hint: "Remember MHNC: Mutual exclusion, Hold and wait, No preemption, Circular wait.",
    companyFrequency: "Classic OS interview question at Google, Amazon",
    externalLink: "https://www.geeksforgeeks.org/introduction-of-deadlock-in-operating-system/"
  },
  {
    id: "sub-os-003",
    title: "Paging vs Segmentation",
    category: "OS",
    subCategory: "OS",
    questionType: "mcq",
    difficulty: "Hard",
    companies: ["Google", "Amazon", "Microsoft"],
    description: "Which of the following correctly distinguishes Paging from Segmentation?",
    options: [
      "Paging divides memory into variable-size blocks; Segmentation uses fixed-size blocks",
      "Paging is managed by the programmer; Segmentation is managed by the OS",
      "Paging divides memory into fixed-size pages; Segmentation divides by logical units of variable size",
      "Segmentation eliminates external fragmentation; Paging eliminates internal fragmentation"
    ],
    correctAnswer: 2,
    explanation: "**Paging**: Physical memory divided into fixed-size **pages** (OS-managed). Eliminates external fragmentation but may cause internal fragmentation. **Segmentation**: Logical memory divided into variable-size **segments** (logical units like code, stack, heap). Programmer-visible. May cause external fragmentation.",
    hint: "Pages = fixed size (OS). Segments = variable size (logical meaning).",
    companyFrequency: "OS memory management — asked at Google, Microsoft system-level roles",
    externalLink: "https://www.geeksforgeeks.org/difference-between-paging-and-segmentation/"
  },
  {
    id: "sub-os-004",
    title: "CPU Scheduling — FCFS vs Round Robin",
    category: "OS",
    subCategory: "OS",
    questionType: "mcq",
    difficulty: "Medium",
    companies: ["TCS", "Infosys", "Amazon", "Google"],
    description: "Which CPU scheduling algorithm is best suited for time-sharing systems?",
    options: ["First Come First Serve (FCFS)", "Shortest Job First (SJF)", "Round Robin (RR)", "Priority Scheduling"],
    correctAnswer: 2,
    explanation: "**Round Robin** is specifically designed for **time-sharing systems**. Each process gets a fixed time quantum (time slice). After the quantum expires, the process is preempted and moved to the end of the ready queue, ensuring fair CPU time distribution among all processes.",
    hint: "Time-sharing = fairness = every process gets a turn. Which algorithm ensures this?",
    companyFrequency: "Standard OS scheduling question in campus placements",
    externalLink: "https://www.geeksforgeeks.org/cpu-scheduling-in-operating-systems/"
  },

  // ─── COMPUTER NETWORKS ───────────────────────────────────────────────────
  {
    id: "sub-cn-001",
    title: "OSI Model Layers",
    category: "CN",
    subCategory: "CN",
    questionType: "mcq",
    difficulty: "Easy",
    companies: ["TCS", "Infosys", "Wipro", "Accenture", "Cisco"],
    description: "Which layer of the OSI model is responsible for logical addressing (IP addresses) and routing?",
    options: ["Data Link Layer (Layer 2)", "Transport Layer (Layer 4)", "Network Layer (Layer 3)", "Session Layer (Layer 5)"],
    correctAnswer: 2,
    explanation: "The **Network Layer (Layer 3)** handles logical addressing (IP addresses) and routing — determining the best path for data to travel across networks. Key protocols: IP, ICMP, OSPF, BGP. Mnemonic for OSI layers: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way (Physical, Data Link, Network, Transport, Session, Presentation, Application).",
    hint: "IP addresses live at Layer 3. MAC addresses live at Layer 2.",
    companyFrequency: "Fundamental networking question across all companies",
    externalLink: "https://www.geeksforgeeks.org/layers-of-osi-model/"
  },
  {
    id: "sub-cn-002",
    title: "TCP vs UDP",
    category: "CN",
    subCategory: "CN",
    questionType: "mcq",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Cisco", "TCS", "Infosys"],
    description: "Which of the following is a characteristic of UDP (User Datagram Protocol)?",
    options: [
      "Guarantees delivery of packets",
      "Establishes a connection before sending data",
      "Is connectionless and does not guarantee packet delivery or order",
      "Is slower than TCP due to additional overhead"
    ],
    correctAnswer: 2,
    explanation: "**UDP** is **connectionless** — no handshake, no delivery guarantee, no ordering guarantee. This makes it fast and suitable for real-time applications (video streaming, gaming, DNS lookups) where speed > reliability. **TCP** is connection-oriented, reliable, and ordered — used for HTTP, FTP, email.",
    hint: "UDP = fast but unreliable. TCP = reliable but has overhead.",
    companyFrequency: "Core networking protocol question at Amazon, Google",
    externalLink: "https://www.geeksforgeeks.org/differences-between-tcp-and-udp/"
  },
  {
    id: "sub-cn-003",
    title: "HTTP vs HTTPS",
    category: "CN",
    subCategory: "CN",
    questionType: "mcq",
    difficulty: "Easy",
    companies: ["Amazon", "Google", "Meta", "Infosys", "TCS"],
    description: "What is the primary difference between HTTP and HTTPS?",
    options: [
      "HTTPS is faster than HTTP",
      "HTTPS encrypts data using SSL/TLS; HTTP sends data in plain text",
      "HTTP uses port 443; HTTPS uses port 80",
      "HTTPS is only used for internal networks"
    ],
    correctAnswer: 1,
    explanation: "**HTTPS** (HyperText Transfer Protocol **Secure**) adds a layer of **SSL/TLS encryption** on top of HTTP. This encrypts data in transit, preventing eavesdropping and man-in-the-middle attacks. HTTP uses port **80**; HTTPS uses port **443**. The SSL/TLS handshake adds slight latency.",
    hint: "The 'S' in HTTPS stands for Secure — it uses encryption via SSL/TLS.",
    companyFrequency: "Web fundamentals — asked in web/backend developer interviews",
    externalLink: "https://www.geeksforgeeks.org/difference-between-http-and-https/"
  },
  {
    id: "sub-cn-004",
    title: "What does DNS do?",
    category: "CN",
    subCategory: "CN",
    questionType: "mcq",
    difficulty: "Easy",
    companies: ["Amazon", "Google", "TCS", "Infosys", "Cisco"],
    description: "What is the primary role of the Domain Name System (DNS)?",
    options: [
      "Assigns IP addresses to devices on a network",
      "Translates human-readable domain names (e.g., google.com) to IP addresses",
      "Routes packets across different networks",
      "Encrypts web traffic between client and server"
    ],
    correctAnswer: 1,
    explanation: "**DNS** acts as the internet's phonebook — it **translates domain names** (e.g., `www.google.com`) into **IP addresses** (e.g., `142.250.190.46`) that computers can use to communicate. Without DNS, users would have to memorize IP addresses for every website.",
    hint: "DNS = Domain Name → IP Address translation service.",
    companyFrequency: "Fundamental networking concept asked across all companies",
    externalLink: "https://www.geeksforgeeks.org/domain-name-system-dns-in-application-layer/"
  },

  // ─── SQL ────────────────────────────────────────────────────────────────
  {
    id: "sub-sql-001",
    title: "SQL GROUP BY with HAVING",
    category: "SQL",
    subCategory: "SQL",
    questionType: "mcq",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Oracle", "Microsoft", "TCS"],
    description: "Which SQL clause is used to filter groups created by GROUP BY?",
    options: ["WHERE", "HAVING", "FILTER", "GROUPING"],
    correctAnswer: 1,
    explanation: "**HAVING** filters groups after aggregation, while **WHERE** filters individual rows before grouping. Example: `SELECT dept, COUNT(*) FROM employees GROUP BY dept HAVING COUNT(*) > 5` — returns only departments with more than 5 employees.",
    hint: "WHERE acts on rows; HAVING acts on groups (after GROUP BY).",
    companyFrequency: "SQL aggregation question at Oracle, Amazon data roles",
    externalLink: "https://www.geeksforgeeks.org/having-vs-where-clause-in-sql/"
  },
  {
    id: "sub-sql-002",
    title: "SQL Subquery vs JOIN",
    category: "SQL",
    subCategory: "SQL",
    questionType: "mcq",
    difficulty: "Hard",
    companies: ["Amazon", "Google", "Oracle", "Microsoft"],
    description: "You want to find all employees whose salary is greater than the average salary. Which query is CORRECT?",
    options: [
      "SELECT * FROM employees WHERE salary > AVG(salary);",
      "SELECT * FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);",
      "SELECT * FROM employees HAVING salary > AVG(salary);",
      "SELECT * FROM employees, (SELECT AVG(salary) avg FROM employees) WHERE salary > avg;"
    ],
    correctAnswer: 1,
    explanation: "Option A is incorrect — you cannot use aggregate functions directly in WHERE. Option B is correct: it uses a **correlated subquery** in the WHERE clause. Option D is also technically valid (derived table) but more complex. Option C is wrong because HAVING is for groups. **Option B** is the standard clean approach.",
    hint: "Aggregate functions (AVG, SUM) cannot be used directly in WHERE — use a subquery.",
    companyFrequency: "SQL subquery question asked at Amazon, Google data engineering rounds",
    externalLink: "https://www.geeksforgeeks.org/sql-subquery/"
  },
  {
    id: "sub-sql-003",
    title: "Primary Key vs Foreign Key",
    category: "SQL",
    subCategory: "SQL",
    questionType: "mcq",
    difficulty: "Easy",
    companies: ["TCS", "Infosys", "Oracle", "Accenture"],
    description: "Which statement correctly describes a Foreign Key?",
    options: [
      "A column that uniquely identifies each row in the same table",
      "A column that references the Primary Key of another table to establish a relationship",
      "A key that can have NULL values and duplicates in the same table",
      "A key that is automatically generated by the database"
    ],
    correctAnswer: 1,
    explanation: "A **Foreign Key** is a column (or set of columns) in one table that **references the Primary Key** of another table, establishing a referential relationship. This enforces **referential integrity** — the foreign key value must exist in the referenced table (or be NULL).",
    hint: "Foreign key = link between two tables. Primary key = unique identifier within one table.",
    companyFrequency: "Database fundamentals — universal interview question",
    externalLink: "https://www.geeksforgeeks.org/difference-between-primary-key-and-foreign-key/"
  },

  // ─── HR / BEHAVIORAL ─────────────────────────────────────────────────────
  {
    id: "sub-hr-001",
    title: "Tell Me About Yourself",
    category: "HR",
    subCategory: "Behavioral",
    questionType: "subjective",
    difficulty: "Easy",
    companies: ["Google", "Amazon", "Microsoft", "TCS", "Infosys", "All"],
    description: "How should you best structure an answer to 'Tell me about yourself' in a technical interview?",
    options: [
      "Start from childhood, include personal hobbies, then talk about academics",
      "Past accomplishments → Present skills/role → Future goals aligned with the company",
      "Read directly from your resume line by line",
      "Talk only about technical skills and ignore soft skills entirely"
    ],
    correctAnswer: 1,
    explanation: "The ideal structure: **Past** (brief background, key accomplishments) → **Present** (current skills, what you're focused on) → **Future** (career goals and why this company/role is the right fit). Keep it under 2 minutes. Avoid personal details unrelated to the role.",
    hint: "Use the Past → Present → Future framework. Keep it professional and under 2 minutes.",
    companyFrequency: "Asked in 100% of interviews as the opening question",
    externalLink: "https://www.geeksforgeeks.org/how-to-introduce-yourself-in-an-interview/"
  },
  {
    id: "sub-hr-002",
    title: "STAR Method — Conflict Resolution",
    category: "HR",
    subCategory: "Behavioral",
    questionType: "subjective",
    difficulty: "Medium",
    companies: ["Amazon", "Google", "Microsoft", "Meta"],
    description: "When answering 'Tell me about a time you had a conflict with a teammate', which framework should you use?",
    options: [
      "CAR: Context, Action, Result",
      "STAR: Situation, Task, Action, Result",
      "SOAR: Situation, Obstacle, Action, Result",
      "Any free-form answer that is genuine"
    ],
    correctAnswer: 1,
    explanation: "The **STAR method** is the industry-standard framework for behavioral questions: **S**ituation (set context briefly), **T**ask (what was your role/goal), **A**ction (what YOU specifically did — use 'I' not 'we'), **R**esult (quantified outcome). Amazon particularly emphasizes this for all 'Leadership Principles' questions.",
    hint: "STAR = Situation → Task → Action → Result. Focus heavily on the Action (50% of your answer).",
    companyFrequency: "Required framework for Amazon behavioral interviews (Leadership Principles)",
    externalLink: "https://www.geeksforgeeks.org/star-interview-questions/"
  },
];
