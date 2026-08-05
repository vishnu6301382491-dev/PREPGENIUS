import{t as e}from"./chevron-up-CImKrGwZ.js";import{t}from"./external-link-eWb013nk.js";import{t as n}from"./star-DqmWE4If.js";import{_ as r,a as i,b as a,h as o,n as s,u as c}from"./index-DuHLlW62.js";var l=o(`book`,[[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`,key:`k3hazp`}]]),u=a(r(),1),d={cheatsheets:[{id:`dsa-complexity`,title:`Big-O Cheat Sheet & Data Structure Complexities`,description:`Quick reference card for common data structures and sorting algorithms.`,externalLinks:[{label:`Big-O Cheat Sheet — bigocheatsheet.com`,url:`https://www.bigocheatsheet.com/`},{label:`GfG — Analysis of Algorithms`,url:`https://www.geeksforgeeks.org/analysis-of-algorithms-set-1-asymptotic-analysis/`}],content:`### Data Structure Time Complexities

| Data Structure | Access | Search | Insertion | Deletion |
|---|---|---|---|---|
| **Array** | O(1) | O(N) | O(N) | O(N) |
| **Stack** | O(N) | O(N) | O(1) | O(1) |
| **Queue** | O(N) | O(N) | O(1) | O(1) |
| **Singly Linked List** | O(N) | O(N) | O(1) | O(1) |
| **Hash Table** | N/A | O(1) avg | O(1) avg | O(1) avg |
| **BST (Avg)** | O(log N) | O(log N) | O(log N) | O(log N) |
| **BST (Worst)** | O(N) | O(N) | O(N) | O(N) |
| **Heap** | O(N) | O(N) | O(log N) | O(log N) |

### Sorting Algorithm Complexities

| Algorithm | Best | Average | Worst | Space |
|---|---|---|---|---|
| **Bubble Sort** | O(N) | O(N²) | O(N²) | O(1) |
| **Insertion Sort** | O(N) | O(N²) | O(N²) | O(1) |
| **Merge Sort** | O(N log N) | O(N log N) | O(N log N) | O(N) |
| **Quick Sort** | O(N log N) | O(N log N) | O(N²) | O(log N) |
| **Heap Sort** | O(N log N) | O(N log N) | O(N log N) | O(1) |
| **Counting Sort** | O(N+K) | O(N+K) | O(N+K) | O(K) |`},{id:`coding-patterns`,title:`Top Coding Patterns You Must Know`,description:`Master 5 universal templates that solve dozens of interview questions.`,externalLinks:[{label:`NeetCode Patterns`,url:`https://neetcode.io/roadmap`},{label:`LeetCode Patterns`,url:`https://leetcode.com/discuss/general-discussion/458695/dynamic-programming-patterns`}],content:`### 1. Two Pointers Pattern
Used for sorted arrays or linked lists to find pairs or remove duplicates.
\`\`\`javascript
function twoPointers(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left < right) {
        const sum = arr[left] + arr[right];
        if (sum === target) return [left, right];
        else if (sum < target) left++;
        else right--;
    }
    return [-1, -1];
}
\`\`\`

### 2. Sliding Window Pattern
Used for contiguous sub-array/sub-string problems.
\`\`\`javascript
function maxSubarraySum(arr, k) {
    let windowSum = 0, maxSum = 0;
    for (let i = 0; i < k; i++) windowSum += arr[i];
    maxSum = windowSum;
    for (let i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}
\`\`\`

### 3. Fast & Slow Pointers (Floyd's Cycle Detection)
Used for cycle detection in Linked Lists.
\`\`\`javascript
function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}
\`\`\`

### 4. BFS Template (Graph/Tree Level Order)
\`\`\`javascript
function bfs(root) {
    const queue = [root], result = [];
    while (queue.length) {
        const node = queue.shift();
        result.push(node.val);
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
    return result;
}
\`\`\`

### 5. DP — Bottom-Up Tabulation Template
\`\`\`javascript
function dp(n) {
    const dp = new Array(n + 1).fill(0);
    dp[0] = baseCase;
    for (let i = 1; i <= n; i++) {
        dp[i] = stateTransition(dp, i);
    }
    return dp[n];
}
\`\`\``}],systemDesign:[{id:`system-design-basics`,title:`System Design Core Principles`,description:`Scalability, Load Balancers, Sharding, Caching, CAP Theorem — the must-know foundation.`,externalLinks:[{label:`System Design Primer (GitHub)`,url:`https://github.com/donnemartin/system-design-primer`},{label:`GfG — System Design Tutorial`,url:`https://www.geeksforgeeks.org/system-design-tutorial/`}],content:`### Core Systems Checklist

**1. Vertical vs Horizontal Scaling**
- *Vertical (Scale-up)*: Adding CPU/RAM to one machine. Simple but has hardware limits.
- *Horizontal (Scale-out)*: Adding more nodes. Elastic and fault-tolerant.

**2. Load Balancers**
- Distributes incoming traffic across backend servers.
- Algorithms: Round Robin, Least Connections, IP Hash, Weighted Round Robin.
- Types: L4 (TCP/UDP) or L7 (HTTP/WebSocket-aware).

**3. Caching (Redis, Memcached)**
- Cache Aside: App checks cache; miss → fetch DB → update cache.
- Write-Through: Writes go to cache AND DB simultaneously.
- Eviction: LRU, LFU, TTL-based expiry.

**4. CAP Theorem**
- A distributed system can guarantee at most 2 of 3: **C**onsistency, **A**vailability, **P**artition Tolerance.
- CP systems: HBase, Zookeeper. AP systems: Cassandra, DynamoDB.

**5. Database Sharding**
- *Horizontal Sharding*: Distribute rows across DBs by shard key (e.g., user_id % N).
- Challenge: Cross-shard queries are expensive. Choose shard key carefully.`},{id:`system-design-url-shortener`,title:`Design a URL Shortener (like bit.ly)`,description:`A classic system design interview question — step-by-step walkthrough.`,externalLinks:[{label:`System Design Primer — URL Shortener`,url:`https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/pastebin/README.md`}],content:`### Step-by-Step Design

**1. Requirements Clarification**
- Functional: Shorten URL, redirect short URL → original, optional expiry
- Non-functional: Low latency, high availability, 100M URLs/day scale

**2. Back-of-Envelope Estimation**
- 100M new URLs/day = ~1200 writes/second
- 100:1 read/write ratio = ~120,000 reads/second
- Storage: 100M × 365 × 5 years × 500 bytes ≈ 90 TB

**3. API Design**
- POST /shorten { originalUrl, expiryDate? } → { shortCode }
- GET /{shortCode} → 301/302 redirect

**4. Database Design**
- Table: url_mappings(short_code VARCHAR(7) PK, original_url TEXT, created_at, expires_at, user_id)

**5. Short Code Generation**
- Option A: Base62 encode(auto-increment ID) — simple, no collisions
- Option B: MD5 hash of URL + take first 7 chars — possible collisions, needs collision check

**6. System Components**
- API Servers → Load Balancer → Cache (Redis for hot URLs) → DB (MySQL/Cassandra)
- CDN for static assets, separate analytics service for click tracking`}],hrInterview:[{id:`behavioral-star`,title:`Cracking Behavioral Interviews — The STAR Method`,description:`How to structure your answers using Situation, Task, Action, and Result.`,externalLinks:[{label:`Amazon Leadership Principles`,url:`https://www.amazon.jobs/content/en/our-workplace/leadership-principles`},{label:`GfG — HR Interview Questions`,url:`https://www.geeksforgeeks.org/hr-interview-questions/`}],content:`### The STAR Framework

**S — Situation (15%)**: Set the scene. Brief context of the project/team.
**T — Task (15%)**: What was your role or goal?
**A — Action (50%)**: What did YOU specifically do? Use "I", not "we".
**R — Result (20%)**: Quantified outcome (%, $ saved, weeks faster).

### Top HR Questions & Ideal Structures

**Q1: Tell me about yourself**
Past accomplishments → Present skills/focus → Future goals & why this company.

**Q2: Tell me about a time you failed**
Pick a genuine technical mistake. What you learned. What you changed. Keep it professional.

**Q3: Why this company?**
Reference specific: their tech stack, engineering blog posts, values, products you use.

**Q4: Tell me about a conflict with a teammate (Amazon LP: Earn Trust)**
STAR format. Focus on: how you listened, found common ground, and preserved the relationship.

**Q5: Tell me about a time you delivered under pressure**
Show: Prioritization → Communication → Execution → Result. Numbers help.`},{id:`amazon-leadership-principles`,title:`Amazon Leadership Principles — Interview Guide`,description:`All 16 Amazon Leadership Principles with example STAR stories for each.`,externalLinks:[{label:`Amazon 16 Leadership Principles`,url:`https://www.amazon.jobs/content/en/our-workplace/leadership-principles`}],content:`### Key Amazon LPs to Prepare STAR Stories For

**1. Customer Obsession** — Always start with the customer. Story: When did you go beyond requirements for user benefit?

**2. Ownership** — Act like an owner, even outside your scope. Story: When did you fix a problem that wasn't assigned to you?

**3. Invent and Simplify** — Expect innovation. Story: When did you redesign a process or system to be simpler?

**4. Are Right, A Lot** — Seek diverse opinions, but stand firm on data. Story: When did you push back on a decision and turn out to be correct?

**5. Learn and Be Curious** — Never stop learning. Story: When did you learn a new technology quickly to solve a problem?

**6. Earn Trust** — Listen actively, be honest. Story: When did you rebuild trust after a mistake?

**7. Deliver Results** — Despite obstacles. Story: When did you hit a goal despite unexpected blockers?

### Tips
- Prepare 5–6 STAR stories that can be adapted to multiple LPs.
- Never use "we" — always "I".
- Always quantify results (%, time saved, revenue impact).`}],resumeBuilding:[{id:`resume-checklist`,title:`Software Engineer Resume Best Practices`,description:`Layout rules, the X-Y-Z bullet formula, and ATS optimization tips.`,externalLinks:[{label:`Google's Resume Advice`,url:`https://www.google.com/about/careers/applications/tips/resume`},{label:`GfG — Resume Tips`,url:`https://www.geeksforgeeks.org/how-to-build-a-perfect-resume-for-software-engineers/`}],content:`### The Golden Resume Rules

**1. One Page Limit** (unless 8+ years XP)

**2. Google X-Y-Z Bullet Formula**
*"Accomplished [X] as measured by [Y], by doing [Z]"*
- Bad: "Responsible for backend service."
- Good: "Reduced API response time by 40% (Y) for 15,000 daily active users (X) by migrating to Redis caching and optimizing SQL indexes (Z)."

**3. Sections Order**
Education → Experience → Projects → Technical Skills → (Achievements optional)

**4. ATS Optimization**
- Use plain text PDF. No tables or image-embedded text.
- Include keywords from the job description.
- Use standard section headings (not creative alternatives).

**5. Technical Skills Format**
- Languages: Python, Java, JavaScript, C++
- Frameworks: React, Spring Boot, Node.js
- Databases: MySQL, MongoDB, Redis
- Tools: Git, Docker, AWS, Linux

**6. Projects Section**
Every project bullet should include: what you built + tech stack + impact/scale. Link GitHub repos.`}],csSubjects:[{id:`oop-guide`,title:`OOP Concepts — Complete Interview Guide`,description:`Pillars of OOP, SOLID principles, and design patterns explained with examples.`,externalLinks:[{label:`GfG — OOP Concepts`,url:`https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/`}],content:`### 4 Pillars of OOP

**1. Encapsulation** — Bundling data + methods; restricting direct access via access modifiers.
- Example: A BankAccount class with private balance and public deposit()/withdraw() methods.

**2. Abstraction** — Hiding complex implementation, showing only essential features.
- Example: You drive a car without knowing how the engine combustion works.

**3. Inheritance** — A child class inherits properties and methods from a parent class.
- Types: Single, Multi-level, Hierarchical, Multiple (via interfaces in Java).

**4. Polymorphism** — Same interface, different implementations.
- Compile-time: Method Overloading (same name, different params, same class).
- Runtime: Method Overriding (same name + signature, different class).

### SOLID Principles (Senior Roles)
- **S**ingle Responsibility: One class, one job.
- **O**pen/Closed: Open for extension, closed for modification.
- **L**iskov Substitution: Subtypes must be substitutable for their base types.
- **I**nterface Segregation: Don't force clients to implement unused methods.
- **D**ependency Inversion: Depend on abstractions, not concretions.`},{id:`dbms-guide`,title:`DBMS Interview Master Guide`,description:`ACID, Normalization, Indexing, Transactions — everything you need.`,externalLinks:[{label:`GfG — DBMS Tutorial`,url:`https://www.geeksforgeeks.org/dbms/`},{label:`TutorialsPoint — DBMS`,url:`https://www.tutorialspoint.com/dbms/index.htm`}],content:`### ACID Properties
- **Atomicity**: All or nothing — transaction fully succeeds or fully rolls back.
- **Consistency**: DB moves from one valid state to another.
- **Isolation**: Concurrent transactions don't interfere.
- **Durability**: Committed transactions survive failures.

### Normalization Forms
- **1NF**: Atomic values, no repeating groups.
- **2NF**: 1NF + no partial dependencies (all non-key attrs depend on full PK).
- **3NF**: 2NF + no transitive dependencies (no non-key → non-key dependencies).
- **BCNF**: Every determinant is a candidate key.

### SQL Joins
- INNER JOIN: Only matching rows.
- LEFT JOIN: All from left + matches from right (NULLs for non-matches).
- RIGHT JOIN: All from right + matches from left.
- FULL OUTER JOIN: All rows from both tables.
- CROSS JOIN: Cartesian product of both tables.

### Indexing
- B-Tree index: Good for range queries. Default in MySQL/PostgreSQL.
- Hash index: Good for exact lookups. O(1) average.
- Trade-off: Speeds up SELECTs, slows INSERT/UPDATE/DELETE.`},{id:`os-guide`,title:`Operating Systems — Interview Quick Reference`,description:`Processes, threads, scheduling, memory management, and deadlocks.`,externalLinks:[{label:`GfG — OS Tutorial`,url:`https://www.geeksforgeeks.org/operating-systems/`},{label:`TutorialsPoint — OS`,url:`https://www.tutorialspoint.com/operating_system/index.htm`}],content:`### Process vs Thread
- **Process**: Independent execution with its own memory space.
- **Thread**: Lightweight unit within a process; shares heap/code with other threads.
- Context switch between threads is faster than between processes.

### CPU Scheduling Algorithms
- **FCFS**: Simple, non-preemptive. Convoy effect problem.
- **SJF**: Optimal average wait time. Starvation of long processes.
- **Round Robin**: Time quantum. Fair. Best for time-sharing systems.
- **Priority Scheduling**: Higher priority runs first. Risk of starvation → Aging fix.

### Deadlock — Coffman Conditions (ALL 4 must hold)
1. **Mutual Exclusion**: Resources cannot be shared.
2. **Hold & Wait**: Process holds resources while waiting for more.
3. **No Preemption**: Resources can't be forcibly taken.
4. **Circular Wait**: Circular chain of processes waiting for each other.

### Memory Management
- **Paging**: Fixed-size pages. Eliminates external fragmentation.
- **Segmentation**: Variable-size segments (logical). Programmer-visible.
- **Virtual Memory**: Allows processes to use more memory than physically available (via swapping).`},{id:`cn-guide`,title:`Computer Networks — Interview Quick Reference`,description:`OSI Model, TCP/IP, HTTP, DNS, TCP vs UDP — all essentials covered.`,externalLinks:[{label:`GfG — Computer Networks`,url:`https://www.geeksforgeeks.org/computer-network-tutorials/`}],content:`### OSI Model — 7 Layers (Top to Bottom)
| Layer | Name | Protocols/Examples |
|---|---|---|
| 7 | Application | HTTP, HTTPS, FTP, SMTP, DNS |
| 6 | Presentation | SSL/TLS, JPEG, MPEG |
| 5 | Session | NetBIOS, RPC |
| 4 | Transport | TCP, UDP |
| 3 | Network | IP, ICMP, OSPF |
| 2 | Data Link | Ethernet, MAC, ARP |
| 1 | Physical | Cables, Wi-Fi, Hubs |

Mnemonic: **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing

### TCP vs UDP
| Feature | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented | Connectionless |
| Reliability | Guaranteed delivery | No guarantee |
| Order | Maintains order | No ordering |
| Speed | Slower (overhead) | Faster |
| Use Cases | HTTP, FTP, Email | DNS, Video Streaming, Gaming |

### HTTP Status Codes
- 200 OK, 201 Created, 204 No Content
- 301 Moved Permanently, 302 Found (redirect)
- 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found
- 500 Internal Server Error, 503 Service Unavailable`}],aptitudeGuides:[{id:`quant-shortcuts`,title:`Quantitative Aptitude — Formula Shortcuts`,description:`Essential formulas for Time & Work, Speed, Percentages, and SI/CI.`,externalLinks:[{label:`IndiaBIX — Quantitative`,url:`https://www.indiabix.com/aptitude/questions-and-answers/`}],content:`### Time, Speed & Distance
- Speed = Distance / Time
- If A covers D at speed S1, and return at S2: Average Speed = **2S1·S2 / (S1+S2)**
- Relative speed (same dir): |S1 − S2|; (opposite): S1 + S2
- Train passing a pole: Distance = Length of train

### Percentage & Profit/Loss
- % Profit = (Profit / CP) × 100
- Discount % = (Discount / MP) × 100
- If price increases by x%, decrease by: [x/(100+x)] × 100 to restore

### Simple & Compound Interest
- SI = P × R × T / 100
- CI = P(1 + R/100)^T − P
- CI − SI (2 years) = P(R/100)²

### Time & Work
- If A does work in 'a' days, rate = 1/a per day
- Combined rate = 1/a + 1/b
- Days = 1 / (combined rate) = ab/(a+b)

### Ratio & Proportion
- If A:B = m:n, then A = m/(m+n) × Total
- For compound ratios: multiply corresponding terms`},{id:`logical-guide`,title:`Logical Reasoning — Pattern Recognition Guide`,description:`Number series, syllogism, blood relations, and seating arrangement strategies.`,externalLinks:[{label:`IndiaBIX — Logical Reasoning`,url:`https://www.indiabix.com/logical-reasoning/questions-and-answers/`}],content:`### Number Series Patterns
- Arithmetic: Each term differs by a constant (2, 5, 8, 11 → +3)
- Geometric: Each term multiplied by a constant (2, 6, 18, 54 → ×3)
- Difference of differences: 2nd order differences are constant
- Mixed: Prime numbers, squares, alternating patterns

### Syllogism Rules
- All A are B + All B are C → All A are C ✓
- All A are B + Some B are C → Some A are C ✗ (not guaranteed)
- Use Venn diagrams for visual clarity

### Blood Relations Cheat Sheet
- Son/Daughter of your parent = Brother/Sister
- Sibling of your parent = Uncle/Aunt
- Child of your sibling = Nephew/Niece
- Trace step-by-step; don't jump to conclusions

### Seating Arrangement Strategy
1. Fix one constraint first (e.g., "E is at extreme right")
2. Apply relative constraints one by one
3. Draw the row/circle on paper
4. Eliminate options that violate any constraint`}],companyGuides:[{id:`tcs-nqt-guide`,title:`TCS NQT — Complete Preparation Guide`,description:`Round structure, question types, syllabus breakdown, and success strategies.`,externalLinks:[{label:`TCS NQT Official`,url:`https://www.tcs.com/careers/tcs-nqt`},{label:`PrepInsta — TCS NQT`,url:`https://prepinsta.com/tcs-nqt/`}],content:`### TCS NQT Structure

**Section 1: Numerical Ability (26 Qs, 40 min)**
Topics: Number Systems, Percentages, Time & Work, Speed, Ratios, Algebra, Geometry

**Section 2: Verbal Ability (24 Qs, 30 min)**
Topics: Reading Comprehension, Synonyms/Antonyms, Fill in blanks, Sentence Correction, Para Jumbles

**Section 3: Reasoning Ability (30 Qs, 50 min)**
Topics: Number Series, Coding-Decoding, Blood Relations, Seating, Clocks, Syllogism

**Section 4: Programming Logic (10 Qs, 15 min)**
Topics: Output questions, Flowcharts, Algorithm understanding (NO coding required)

**Section 5: Coding (2 Qs, 60 min)** — Advanced qualifier section
Topics: Easy-Medium DSA problems

### Cutoff & Scoring
- Each section has an individual cutoff.
- No negative marking (generally).
- Focus on accuracy over speed; attempt all sections.

### Quick Strategy
1. Solve Verbal first (usually easiest, highest scoring).
2. Attempt all Reasoning questions — they're mechanical.
3. In Numerical, use approximation where exact values aren't needed.
4. Programming Logic: trace the algorithm step by step carefully.`},{id:`infosys-guide`,title:`Infosys Placement — Complete Preparation Guide`,description:`Infosys hiring process, test pattern, and interview rounds explained.`,externalLinks:[{label:`Infosys Careers`,url:`https://www.infosys.com/careers/`},{label:`PrepInsta — Infosys`,url:`https://prepinsta.com/infosys/`}],content:`### Infosys Hiring Process

**Round 1: Online Assessment (Hackwithinfy / InfyTQ)**
- 10 Aptitude Questions (20 min)
- 10 Reasoning Questions (25 min)
- 1-2 Coding Questions (Easy to Medium, 70 min)

**Round 2: Technical Interview**
- OOP concepts (must know all 4 pillars)
- DBMS (ACID, Normalization, SQL queries)
- OS (Process, Deadlock basics)
- DSA (Arrays, Linked Lists, Trees — code on paper/whiteboard)
- Project discussion

**Round 3: HR Interview**
- Why Infosys?
- Strengths & Weaknesses (genuine + growth-oriented)
- Where do you see yourself in 5 years?
- Are you okay with relocation?

### Key Preparation Points
- Infosys values communication skills highly. Speak clearly.
- Know your final-year project inside out — they will ask deep questions.
- Practice 2–3 medium DSA problems daily.
- Dress professionally; first impression matters.`}],sqlCheatSheets:[{id:`sql-select-basics`,title:`SQL SELECT, WHERE, GROUP BY Cheat Sheet`,description:`Core query patterns for filtering, aggregation, and grouping.`,ownExplanation:`Use this as the quickest refresher before MCQ rounds and SQL writing tasks.`,hints:[`Always write the base SELECT first, then add WHERE and GROUP BY.`],diagrams:[`SELECT -> WHERE -> GROUP BY -> HAVING -> ORDER BY`],externalLinks:[{label:`GfG — SQL SELECT`,url:`https://www.geeksforgeeks.org/sql-select-query/`}],content:`### SQL Query Skeleton

\`\`\`sql
SELECT column_list
FROM table_name
WHERE condition
GROUP BY column_list
HAVING aggregate_condition
ORDER BY column_list;
\`\`\`

### Common Aggregate Functions
- COUNT(*) counts rows
- SUM(col) adds values
- AVG(col) averages values
- MAX(col) and MIN(col) find extremes`},{id:`sql-joins`,title:`SQL JOIN Types Cheat Sheet`,description:`A quick reference for INNER, LEFT, RIGHT, and FULL joins.`,ownExplanation:`If you can explain join output with one example table, you can answer most SQL interview questions.`,hints:[`LEFT JOIN keeps every row from the left table.`,`INNER JOIN keeps only matches.`],diagrams:[`Left table -> matching rows -> NULL fill for unmatched rows`],externalLinks:[{label:`GfG — SQL Joins`,url:`https://www.geeksforgeeks.org/sql-join-set-1-inner-left-right-and-full-joins/`}],content:`### Join Matrix

| Join | Keeps All Rows From | Unmatched Rows |
|---|---|---|
| INNER JOIN | Neither table | Dropped |
| LEFT JOIN | Left table | NULL on right |
| RIGHT JOIN | Right table | NULL on left |
| FULL OUTER JOIN | Both tables | NULL on opposite side |

### Interview Tip
- Mention the join type, the preserved table, and where NULLs appear.`}],codingPatterns:[{id:`pattern-bfs-dfs`,title:`BFS / DFS Template Pack`,description:`Reusable traversal patterns for trees and graphs.`,ownExplanation:`These templates help you move from brute-force thinking to structured traversal quickly.`,hints:[`Use a queue for BFS.`,`Use recursion or an explicit stack for DFS.`],diagrams:[`Queue frontier for BFS`,`Call stack / explicit stack for DFS`],externalLinks:[{label:`NeetCode — Trees & Graphs`,url:`https://neetcode.io/roadmap`}],content:`### BFS Template
\`\`\`javascript
function bfs(start) {
  const queue = [start];
  const visited = new Set([start]);
  while (queue.length) {
    const node = queue.shift();
    for (const next of node.neighbors) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }
}
\`\`\`

### DFS Template
\`\`\`javascript
function dfs(node) {
  if (!node) return;
  for (const next of node.neighbors) {
    dfs(next);
  }
}
\`\`\``},{id:`pattern-two-pointer-window`,title:`Two Pointer + Sliding Window Setup`,description:`Use this when a contiguous or pair-based optimization is needed.`,ownExplanation:`If the problem asks for a subarray, substring, or pair search, check this pattern first.`,hints:[`Ask whether the input is sorted or contiguous.`,`A window usually tracks a range sum or frequency map.`],diagrams:[`left pointer / right pointer boundaries moving inward or outward`],externalLinks:[{label:`NeetCode Patterns`,url:`https://neetcode.io/roadmap`}],content:`### Sliding Window Checklist
- Expand right to include a new element
- Shrink left when constraints are violated
- Maintain a running aggregate

### Two Pointer Checklist
- Start from both ends when the array is sorted
- Move the pointer that improves the condition
- Watch for off-by-one errors`}],companySpecific:[{id:`amazon-patterns`,title:`Amazon Interview Pattern Notes`,description:`What Amazon repeatedly emphasizes across coding and behavioral rounds.`,ownExplanation:`Amazon interviews reward structured thinking, not just the right answer.`,hints:[`Use STAR for behavioral questions.`,`Expect trees, graphs, and DP in coding rounds.`],diagrams:[`Leadership principles -> STAR stories -> measurable outcomes`],externalLinks:[{label:`Amazon Leadership Principles`,url:`https://www.amazon.jobs/content/en/our-workplace/leadership-principles`}],content:`### Amazon Focus Areas
- Customer obsession and ownership
- DSA topics: trees, graphs, heaps, DP
- Strong explanation of trade-offs and edge cases`},{id:`tcs-infy-patterns`,title:`TCS / Infosys Screening Guide`,description:`Aptitude, reasoning, and basic coding themes that repeat often.`,ownExplanation:`Service companies often repeat familiar quant and reasoning patterns with small variations.`,hints:[`Prioritize accuracy before speed.`,`Practice mixed aptitude sets under time pressure.`],diagrams:[`Quant -> Reasoning -> Communication -> Coding`],externalLinks:[{label:`TCS NQT`,url:`https://www.tcs.com/careers/tcs-nqt`},{label:`Infosys Careers`,url:`https://www.infosys.com/careers/`}],content:`### Typical Screening Mix
- Quantitative aptitude
- Logical reasoning
- Verbal ability
- One or two easy coding questions`}]},f=s(),p={dsa:{label:`📋 DSA & System Design`,keys:[`cheatsheets`,`systemDesign`]},csSubjects:{label:`📚 OOP / CS Subjects`,keys:[`csSubjects`]},aptitude:{label:`🧠 Aptitude`,keys:[`aptitudeGuides`]},sql:{label:`🗃️ SQL Cheat Sheets`,keys:[`sqlCheatSheets`]},codingPatterns:{label:`🧩 Coding Patterns`,keys:[`codingPatterns`]},companySpecific:{label:`🏢 Company-Specific`,keys:[`companyGuides`,`companySpecific`]},hrResume:{label:`🎯 Resume / HR`,keys:[`hrInterview`,`resumeBuilding`]}};function m(){let e=[];for(let[t,n]of Object.entries(d)){let r=Object.entries(p).find(([,e])=>e.keys.includes(t))?.[0]||`dsa`;n.forEach(n=>e.push({...n,catKey:r,sourceKey:t}))}return e}var h=m();function g({resourceBookmarks:r,toggleResourceBookmark:a}){let[o,s]=(0,u.useState)(`dsa`),[m,g]=(0,u.useState)(``),[v,y]=(0,u.useState)(null),b=m.trim().length>0,x=(0,u.useMemo)(()=>(p[o]?.keys||[]).flatMap(e=>(d[e]||[]).map(t=>({...t,catKey:o,sourceKey:e}))),[o]),S=(0,u.useMemo)(()=>{if(b){let e=m.toLowerCase();return h.filter(t=>t.title.toLowerCase().includes(e)||t.description.toLowerCase().includes(e)||t.content&&t.content.toLowerCase().includes(e))}return x},[o,m,b,x]),C=h.filter(e=>r[e.id]).length;return(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1.5rem`},children:[(0,f.jsx)(`div`,{className:`page-header`,children:(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`h2`,{children:`Resource Hub`}),(0,f.jsxs)(`p`,{className:`page-subtitle`,children:[h.length,` curated articles across 7 categories · `,C>0&&`${C} bookmarked`]})]})}),(0,f.jsxs)(`div`,{style:{position:`relative`},children:[(0,f.jsx)(i,{size:16,style:{position:`absolute`,left:`14px`,top:`50%`,transform:`translateY(-50%)`,color:`var(--text-muted)`}}),(0,f.jsx)(`input`,{type:`text`,className:`form-input`,style:{paddingLeft:`2.75rem`,width:`100%`},placeholder:`Search all resources by title or topic...`,value:m,onChange:e=>g(e.target.value)})]}),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`260px 1fr`,gap:`1.5rem`},children:[!b&&(0,f.jsxs)(`div`,{className:`glass-card`,style:{alignSelf:`start`,padding:`1rem`},children:[(0,f.jsx)(`h4`,{style:{fontSize:`0.78rem`,color:`var(--text-muted)`,textTransform:`uppercase`,letterSpacing:`0.06em`,marginBottom:`0.75rem`},children:`Categories`}),(0,f.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.25rem`},children:Object.entries(p).map(([e,{label:t}])=>(0,f.jsx)(`button`,{onClick:()=>s(e),style:{textAlign:`left`,padding:`0.65rem 0.85rem`,borderRadius:`6px`,border:`none`,backgroundColor:o===e?`var(--color-primary-glow)`:`transparent`,color:o===e?`var(--color-primary)`:`var(--text-secondary)`,fontWeight:o===e?700:400,fontSize:`0.88rem`,cursor:`pointer`,transition:`all 0.15s`,borderLeft:o===e?`3px solid var(--color-primary)`:`3px solid transparent`},children:t},e))})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[b&&(0,f.jsxs)(`div`,{style:{fontSize:`0.85rem`,color:`var(--text-muted)`},children:[`Found `,(0,f.jsx)(`strong`,{children:S.length}),` results for "`,(0,f.jsx)(`em`,{children:m}),`"`]}),!b&&(0,f.jsxs)(`h3`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`,marginBottom:`0.25rem`},children:[(0,f.jsx)(l,{size:18,style:{color:`var(--color-secondary)`}}),p[o]?.label]}),S.length===0?(0,f.jsx)(`div`,{className:`glass-card`,style:{textAlign:`center`,padding:`2.5rem`,color:`var(--text-muted)`,fontStyle:`italic`},children:`No articles match your search. Try a different keyword.`}):S.map(i=>{let o=v===i.id,s=!!r[i.id];return(0,f.jsxs)(`div`,{className:`glass-card`,style:{padding:0,overflow:`hidden`},children:[(0,f.jsxs)(`div`,{style:{padding:`1rem 1.25rem`,display:`flex`,justifyContent:`space-between`,alignItems:`flex-start`,cursor:`pointer`},onClick:()=>y(o?null:i.id),children:[(0,f.jsxs)(`div`,{style:{flexGrow:1},children:[b&&(0,f.jsx)(`span`,{style:{fontSize:`0.7rem`,color:`var(--color-secondary)`,textTransform:`uppercase`,fontWeight:700,marginBottom:`0.2rem`,display:`block`},children:p[i.catKey]?.label}),(0,f.jsx)(`h3`,{style:{fontSize:`1rem`,marginBottom:`0.35rem`},children:i.title}),(0,f.jsx)(`p`,{style:{fontSize:`0.83rem`,color:`var(--text-secondary)`},children:i.description})]}),(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.75rem`,marginLeft:`1rem`,flexShrink:0},children:[(0,f.jsx)(`span`,{onClick:e=>{e.stopPropagation(),a(i.id)},style:{cursor:`pointer`,color:s?`var(--color-warning)`:`var(--text-muted)`},children:(0,f.jsx)(n,{size:16,fill:s?`var(--color-warning)`:`none`})}),o?(0,f.jsx)(e,{size:18,style:{color:`var(--text-muted)`}}):(0,f.jsx)(c,{size:18,style:{color:`var(--text-muted)`}})]})]}),o&&(0,f.jsxs)(`div`,{style:{borderTop:`1px solid var(--border-color)`},children:[(0,f.jsx)(`div`,{style:{padding:`1.25rem`,backgroundColor:`rgba(0,0,0,0.2)`},children:(0,f.jsxs)(`div`,{className:`resource-content`,style:{fontFamily:`var(--font-body)`,lineHeight:`1.7`,fontSize:`0.9rem`,color:`var(--text-secondary)`},children:[i.ownExplanation&&(0,f.jsxs)(`div`,{style:{marginBottom:`1rem`,padding:`0.9rem 1rem`,borderRadius:`8px`,backgroundColor:`rgba(139,92,246,0.08)`,border:`1px solid rgba(139,92,246,0.18)`,color:`var(--text-primary)`},children:[(0,f.jsx)(`strong`,{style:{display:`block`,marginBottom:`0.35rem`,color:`var(--color-primary)`},children:`Own Explanation`}),i.ownExplanation]}),Array.isArray(i.hints)&&i.hints.length>0&&(0,f.jsxs)(`div`,{style:{marginBottom:`1rem`,padding:`0.9rem 1rem`,borderRadius:`8px`,backgroundColor:`rgba(245,158,11,0.06)`,border:`1px solid rgba(245,158,11,0.18)`},children:[(0,f.jsx)(`strong`,{style:{display:`block`,marginBottom:`0.35rem`,color:`var(--color-warning)`},children:`Hints`}),(0,f.jsx)(`ul`,{style:{margin:0,paddingLeft:`1.1rem`},children:i.hints.map((e,t)=>(0,f.jsx)(`li`,{children:e},t))})]}),_(i.content)]})}),i.externalLinks?.length>0&&(0,f.jsxs)(`div`,{style:{padding:`0.85rem 1.25rem`,backgroundColor:`rgba(6,182,212,0.04)`,borderTop:`1px solid rgba(6,182,212,0.15)`},children:[(0,f.jsx)(`h4`,{style:{fontSize:`0.75rem`,color:`var(--color-secondary)`,textTransform:`uppercase`,letterSpacing:`0.06em`,marginBottom:`0.5rem`},children:`🔗 Explore Further`}),(0,f.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`0.5rem`},children:i.externalLinks.map((e,n)=>(0,f.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,style:{display:`inline-flex`,alignItems:`center`,gap:`0.3rem`,fontSize:`0.8rem`,color:`var(--color-secondary)`,backgroundColor:`rgba(6,182,212,0.07)`,border:`1px solid rgba(6,182,212,0.2)`,padding:`0.3rem 0.7rem`,borderRadius:`6px`,textDecoration:`none`},children:[(0,f.jsx)(t,{size:11}),` `,e.label]},n))})]}),(0,f.jsx)(`div`,{style:{padding:`0.85rem 1.25rem`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,borderTop:`1px solid var(--border-color)`},children:(0,f.jsxs)(`button`,{onClick:e=>{e.stopPropagation(),a(i.id)},className:`btn btn-secondary`,style:{padding:`0.45rem 0.85rem`},children:[(0,f.jsx)(n,{size:14,fill:s?`var(--color-warning)`:`none`}),s?`Bookmarked`:`Bookmark Article`]})})]})]},i.id)})]})]})]})}function _(e){if(!e)return null;let t=e.split(`
`),n=[],r=0,i=[],a=!1,o=[];for(;r<t.length;){let e=t[r];if(e.startsWith("```")&&!a){a=!0,e.slice(3).trim(),o=[],r++;continue}if(e.startsWith("```")&&a){a=!1,n.push((0,f.jsx)(`pre`,{style:{backgroundColor:`#0d1117`,border:`1px solid rgba(255,255,255,0.08)`,borderRadius:`6px`,padding:`1rem`,overflowX:`auto`,fontSize:`0.83rem`,lineHeight:`1.5`},children:(0,f.jsx)(`code`,{style:{color:`#8be9fd`,fontFamily:`var(--font-mono)`},children:o.join(`
`)})},r)),o=[],r++;continue}if(a){o.push(e),r++;continue}if(e.startsWith(`|`)){if(i.push(e),r++,r>=t.length||!t[r].startsWith(`|`)){let e=i[0],t=i.slice(2),a=e.split(`|`).filter(e=>e.trim()).map(e=>e.trim());n.push((0,f.jsx)(`div`,{style:{overflowX:`auto`,marginBottom:`1rem`},children:(0,f.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,f.jsx)(`thead`,{children:(0,f.jsx)(`tr`,{children:a.map((e,t)=>(0,f.jsx)(`th`,{style:{padding:`0.5rem 0.75rem`,borderBottom:`2px solid var(--border-color)`,textAlign:`left`,color:`var(--text-primary)`,fontWeight:700,whiteSpace:`nowrap`},children:e.replace(/\*\*/g,``)},t))})}),(0,f.jsx)(`tbody`,{children:t.map((e,t)=>{let n=e.split(`|`).filter(e=>e.trim()).map(e=>e.trim());return(0,f.jsx)(`tr`,{style:{backgroundColor:t%2==0?`rgba(255,255,255,0.01)`:`transparent`},children:n.map((e,t)=>(0,f.jsx)(`td`,{style:{padding:`0.45rem 0.75rem`,borderBottom:`1px solid var(--border-color)`,color:`var(--text-secondary)`},children:v(e)},t))},t)})})]})},`table-${r}`)),i=[]}continue}if(e.startsWith(`### `))n.push((0,f.jsx)(`h4`,{style:{color:`var(--color-secondary)`,fontFamily:`var(--font-title)`,fontSize:`1rem`,marginTop:`1.25rem`,marginBottom:`0.5rem`},children:e.slice(4)},r));else if(e.startsWith(`## `))n.push((0,f.jsx)(`h3`,{style:{color:`var(--text-primary)`,fontSize:`1.1rem`,marginTop:`1rem`,marginBottom:`0.4rem`},children:e.slice(3)},r));else if(e.startsWith(`**`)&&e.includes(`**:`)){let t=e.indexOf(`**:`),i=e.slice(2,t),a=e.slice(t+3);n.push((0,f.jsxs)(`p`,{style:{marginBottom:`0.4rem`},children:[(0,f.jsxs)(`strong`,{style:{color:`var(--text-primary)`},children:[i,`:`]}),(0,f.jsx)(`span`,{style:{color:`var(--text-secondary)`},children:a})]},r))}else e.startsWith(`- `)||e.startsWith(`* `)?n.push((0,f.jsxs)(`p`,{style:{margin:`0.2rem 0`,paddingLeft:`1rem`,display:`flex`,gap:`0.5rem`,color:`var(--text-secondary)`},children:[(0,f.jsx)(`span`,{style:{color:`var(--color-primary)`,flexShrink:0,marginTop:`2px`},children:`▸`}),(0,f.jsx)(`span`,{children:v(e.slice(2))})]},r)):e.trim()===``?n.push((0,f.jsx)(`div`,{style:{height:`0.5rem`}},r)):n.push((0,f.jsx)(`p`,{style:{marginBottom:`0.4rem`,color:`var(--text-secondary)`},children:v(e)},r));r++}return n}function v(e){return e&&e.split(/(\*\*.*?\*\*)/g).map((e,t)=>e.startsWith(`**`)&&e.endsWith(`**`)?(0,f.jsx)(`strong`,{style:{color:`var(--text-primary)`},children:e.slice(2,-2)},t):e)}export{g as default};