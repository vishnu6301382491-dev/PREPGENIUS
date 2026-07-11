// 6-stage Placement Roadmap — linear progression from basics to company prep
export const placementRoadmapStages = [
  {
    id: "prog-basics",
    stage: 1,
    title: "Programming Basics",
    icon: "💻",
    color: "#06b6d4",
    description: "Master a programming language (C++, Java, or Python) before anything else. Focus on syntax, loops, functions, arrays, and I/O.",
    duration: "1–2 Weeks",
    subTopics: [
      "Variables, Data Types, Operators",
      "Control Flow (if/else, loops)",
      "Functions and Recursion",
      "Arrays and Strings",
      "Time/Space Complexity Basics"
    ],
    resources: [
      { label: "C++ Basics — GeeksforGeeks", url: "https://www.geeksforgeeks.org/c-plus-plus/" },
      { label: "Java for Beginners — GfG", url: "https://www.geeksforgeeks.org/java/" },
      { label: "Python Tutorial — GfG", url: "https://www.geeksforgeeks.org/python-programming-language/" }
    ],
    recommendedSubjects: ["DSA"]
  },
  {
    id: "dsa",
    stage: 2,
    title: "Data Structures & Algorithms",
    icon: "🧩",
    color: "#8b5cf6",
    description: "The backbone of every coding interview. Practice DSA systematically: Arrays → Strings → Stacks → Trees → Graphs → DP.",
    duration: "6–8 Weeks",
    subTopics: [
      "Arrays, Strings, Two Pointers, Sliding Window",
      "Linked Lists, Stacks, Queues",
      "Trees, Binary Search Trees, Heaps",
      "Graphs (BFS, DFS, Dijkstra)",
      "Dynamic Programming (Memoization & Tabulation)",
      "Backtracking, Greedy, Tries"
    ],
    resources: [
      { label: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" },
      { label: "GfG DSA Sheet", url: "https://www.geeksforgeeks.org/dsa-sheet-by-love-babbar/" },
      { label: "LeetCode Top 150", url: "https://leetcode.com/studyplan/top-interview-150/" }
    ],
    recommendedSubjects: ["DSA"]
  },
  {
    id: "cs-fundamentals",
    stage: 3,
    title: "CS Fundamentals",
    icon: "📚",
    color: "#10b981",
    description: "Core CS subjects tested in aptitude and technical rounds: OOP, DBMS, Operating Systems, Computer Networks, SQL.",
    duration: "3–4 Weeks",
    subTopics: [
      "OOP: Pillars, SOLID, Design Patterns",
      "DBMS: ACID, Normalization, Indexing, Joins",
      "OS: Processes, Threads, Scheduling, Deadlocks, Memory",
      "CN: OSI/TCP-IP, DNS, HTTP, TCP vs UDP",
      "SQL: SELECT, JOINs, Aggregations, Subqueries"
    ],
    resources: [
      { label: "GfG — CS Fundamentals", url: "https://www.geeksforgeeks.org/gate-cs-notes-gq/" },
      { label: "TutorialsPoint — DBMS", url: "https://www.tutorialspoint.com/dbms/index.htm" },
      { label: "TutorialsPoint — OS", url: "https://www.tutorialspoint.com/operating_system/index.htm" }
    ],
    recommendedSubjects: ["OOP", "DBMS", "OS", "CN", "SQL"]
  },
  {
    id: "aptitude",
    stage: 4,
    title: "Aptitude & Reasoning",
    icon: "🧠",
    color: "#f59e0b",
    description: "Required for TCS NQT, Infosys, Wipro, Accenture. Cover Quantitative, Logical, and Verbal sections to clear the first filter round.",
    duration: "2–3 Weeks",
    subTopics: [
      "Quantitative: Number Systems, Percentages, Profit/Loss",
      "Quantitative: Time-Speed-Distance, Time and Work, Ratios",
      "Logical: Series, Blood Relations, Coding-Decoding, Syllogism",
      "Logical: Seating Arrangement, Puzzles, Clocks",
      "Verbal: Synonyms, Antonyms, Reading Comprehension, Sentence Correction"
    ],
    resources: [
      { label: "IndiaBIX — Aptitude", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
      { label: "IndiaBIX — Logical Reasoning", url: "https://www.indiabix.com/logical-reasoning/questions-and-answers/" },
      { label: "IndiaBIX — Verbal Ability", url: "https://www.indiabix.com/verbal-ability/questions-and-answers/" }
    ],
    recommendedSubjects: ["Aptitude"]
  },
  {
    id: "mock-interviews",
    stage: 5,
    title: "Mock Interviews & Assessments",
    icon: "🎯",
    color: "#ef4444",
    description: "Test all your preparation under timed, real conditions. Attempt company-specific simulations and subject assessments regularly.",
    duration: "1–2 Weeks (ongoing)",
    subTopics: [
      "Coding Assessments (Easy → Medium → Hard)",
      "Subject Tests (DBMS, OOP, OS, CN, SQL)",
      "Aptitude Tests (Quantitative, Logical, Verbal)",
      "HR Mock Interviews (STAR method practice)",
      "Full TCS NQT / Infosys / Amazon simulations"
    ],
    resources: [
      { label: "HackerRank Practice", url: "https://www.hackerrank.com/domains/tutorials/10-days-of-javascript" },
      { label: "InterviewBit Practice", url: "https://www.interviewbit.com/practice/" },
      { label: "PrepGenius Mock Assessments", url: "#" }
    ],
    recommendedSubjects: ["DSA", "Aptitude", "OOP", "DBMS"]
  },
  {
    id: "company-prep",
    stage: 6,
    title: "Company-Specific Preparation",
    icon: "🏢",
    color: "#a78bfa",
    description: "Tailor your prep for specific target companies. Research their interview process, study their patterns, and practice their popular question sets.",
    duration: "2–3 Weeks",
    subTopics: [
      "Amazon: Leadership Principles + DSA (Focus on Trees/Graphs/DP)",
      "Google: System Design + Advanced DSA",
      "Microsoft: OOP + DSA + Behavioral",
      "TCS NQT: Aptitude + Reasoning + Easy Coding",
      "Infosys: Reasoning + Communication + Coding",
      "HR: Resume Polish + STAR Stories + Salary Negotiation"
    ],
    resources: [
      { label: "Amazon Leadership Principles", url: "https://www.amazon.jobs/content/en/our-workplace/leadership-principles" },
      { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
      { label: "GfG — Company Interview Experiences", url: "https://www.geeksforgeeks.org/company-interview-corner/" }
    ],
    recommendedSubjects: ["DSA", "HR", "OOP", "DBMS"]
  }
];
