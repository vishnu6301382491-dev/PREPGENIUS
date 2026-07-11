export const roadmapNodes = [
  {
    id: "arrays",
    title: "Arrays",
    level: "Beginner",
    x: 100,
    y: 100,
    description: "Learn how elements are stored contiguously in memory and study basic search, traversal, and sorting algorithms.",
    recommendedQuestions: ["two-sum"],
    concepts: ["Dynamic Arrays", "Two Pointers", "Sliding Window", "Subarrays"]
  },
  {
    id: "strings",
    title: "Strings",
    level: "Beginner",
    x: 250,
    y: 100,
    description: "Master string manipulation, pattern matching, anagrams, and palindromes using ASCII arrays and hash tables.",
    recommendedQuestions: ["valid-anagram"],
    concepts: ["String Immutability", "Substring Traversal", "Character Frequency Counting"]
  },
  {
    id: "recursion",
    title: "Recursion",
    level: "Beginner",
    x: 100,
    y: 220,
    description: "Understand calls and return stacks, base cases, and solving problems by breaking them into self-similar sub-problems.",
    recommendedQuestions: ["climbing-stairs"],
    concepts: ["Call Stack", "Base Cases", "Recurrence Relations", "Memory Overhead"]
  },
  {
    id: "backtracking",
    title: "Backtracking",
    level: "Intermediate",
    x: 250,
    y: 220,
    description: "Solve puzzles like Sudoku, N-Queens, or Permutations by searching paths and retracing steps on failure.",
    recommendedQuestions: [],
    concepts: ["Decision Trees", "Pruning", "State Restoration", "DFS on States"]
  },
  {
    id: "linked-lists",
    title: "Linked Lists",
    level: "Intermediate",
    x: 400,
    y: 100,
    description: "Work with nodes containing values and pointers. Master reversals, merges, cycle detections, and dummy node setups.",
    recommendedQuestions: ["reverse-linked-list"],
    concepts: ["Singly & Doubly Lists", "Fast & Slow Pointers", "Reversals", "Dummy Nodes"]
  },
  {
    id: "stacks",
    title: "Stacks",
    level: "Intermediate",
    x: 400,
    y: 220,
    description: "Learn the LIFO data structure. Study applications in matching brackets, evaluating expressions, and monotonic stacks.",
    recommendedQuestions: ["valid-parentheses"],
    concepts: ["LIFO Principle", "Monotonic Stack", "Stack Simulation", "Call Stack Overrides"]
  },
  {
    id: "queues",
    title: "Queues",
    level: "Intermediate",
    x: 400,
    y: 340,
    description: "Understand the FIFO structure. Learn about circular queues, double-ended queues (Deques), and BFS traversals.",
    recommendedQuestions: [],
    concepts: ["FIFO Principle", "Deque", "Queue Implementations", "Sliding Window Maximum"]
  },
  {
    id: "trees",
    title: "Trees",
    level: "Intermediate",
    x: 550,
    y: 220,
    description: "Master hierarchical structures, binary trees, binary search trees (BST), pre/in/post traversals, DFS, and BFS.",
    recommendedQuestions: ["binary-tree-inorder"],
    concepts: ["Binary Search Trees", "DFS (Pre/In/Post)", "BFS (Level-Order)", "LCA Finder"]
  },
  {
    id: "heaps",
    title: "Heaps",
    level: "Intermediate",
    x: 550,
    y: 340,
    description: "Study Min-Heaps and Max-Heaps. Learn about priority queues, heap sort, and finding top K elements in arrays.",
    recommendedQuestions: [],
    concepts: ["Binary Heap Layout", "Heapify Operations", "Priority Queue", "K-Way Merges"]
  },
  {
    id: "graphs",
    title: "Graphs",
    level: "Advanced",
    x: 700,
    y: 220,
    description: "Represent networks of nodes and vertices. Implement BFS, DFS, Dijkstra, Bellman-Ford, Prim/Kruskal, and Topological Sort.",
    recommendedQuestions: [],
    concepts: ["Adjacency Matrix & List", "Dijkstra & Shortest Paths", "Topological Sort", "MST Algorithms"]
  },
  {
    id: "tries",
    title: "Tries",
    level: "Advanced",
    x: 700,
    y: 340,
    description: "Master prefix trees for efficient dictionary searches, auto-completes, and spell check features.",
    recommendedQuestions: [],
    concepts: ["Prefix Trees", "Wildcard Searching", "Trie Node Pointers"]
  },
  {
    id: "greedy",
    title: "Greedy Algorithms",
    level: "Intermediate",
    x: 850,
    y: 100,
    description: "Make locally optimal choices at each stage with the hope of finding a global optimum (e.g. interval schedules).",
    recommendedQuestions: [],
    concepts: ["Interval Scheduling", "Fractional Knapsack", "Huffman Codes"]
  },
  {
    id: "dp",
    title: "Dynamic Programming",
    level: "Advanced",
    x: 850,
    y: 220,
    description: "Solve complex tasks by storing answers to smaller sub-problems. Learn memoization (top-down) and tabulation (bottom-up).",
    recommendedQuestions: ["coin-change"],
    concepts: ["Memoization", "Tabulation", "0/1 Knapsack", "State Transitions"]
  },
  {
    id: "bit-manipulation",
    title: "Bit Manipulation",
    level: "Advanced",
    x: 850,
    y: 340,
    description: "Operate at the bit level. Master bit masks, shift operators, XOR properties, and counting set bits.",
    recommendedQuestions: [],
    concepts: ["Bitwise XOR, AND, OR", "Bit Masking", "Power of Two Checker"]
  },
  {
    id: "sorting-algorithms",
    title: "Sorting Algorithms",
    level: "Intermediate",
    x: 1000,
    y: 100,
    description: "Learn comparison and non-comparison sorting strategies, stability, and when to choose each approach in interviews.",
    recommendedQuestions: [],
    concepts: ["Merge Sort", "Quick Sort", "Heap Sort", "Counting Sort"]
  },
  {
    id: "binary-search",
    title: "Binary Search",
    level: "Intermediate",
    x: 1000,
    y: 220,
    description: "Master the classic search pattern on sorted arrays and learn how to adapt it for answer-space problems.",
    recommendedQuestions: [],
    concepts: ["Search Space Reduction", "Lower Bound", "Upper Bound", "Rotated Arrays"]
  },
  {
    id: "sliding-window",
    title: "Sliding Window",
    level: "Intermediate",
    x: 1000,
    y: 340,
    description: "Use expanding and shrinking windows to optimize contiguous subarray and substring problems.",
    recommendedQuestions: [],
    concepts: ["Fixed Window", "Variable Window", "Window Expansion", "Window Contraction"]
  },
  {
    id: "two-pointers",
    title: "Two Pointers",
    level: "Intermediate",
    x: 1000,
    y: 460,
    description: "Solve array and string problems by moving two indices toward or across each other based on constraints.",
    recommendedQuestions: ["two-sum"],
    concepts: ["Opposite Ends", "Fast/Slow Sweep", "Pair Search", "In-place Transformation"]
  }
];

export const roadmapLinks = [
  { source: "arrays", target: "strings" },
  { source: "arrays", target: "recursion" },
  { source: "recursion", target: "backtracking" },
  { source: "strings", target: "linked-lists" },
  { source: "linked-lists", target: "stacks" },
  { source: "stacks", target: "queues" },
  { source: "stacks", target: "trees" },
  { source: "queues", target: "trees" },
  { source: "trees", target: "heaps" },
  { source: "trees", target: "graphs" },
  { source: "trees", target: "tries" },
  { source: "backtracking", target: "dp" },
  { source: "graphs", target: "dp" },
  { source: "heaps", target: "greedy" },
  { source: "greedy", target: "dp" },
  { source: "dp", target: "bit-manipulation" },
  { source: "arrays", target: "sorting-algorithms" },
  { source: "sorting-algorithms", target: "binary-search" },
  { source: "binary-search", target: "sliding-window" },
  { source: "sliding-window", target: "two-pointers" },
  { source: "two-pointers", target: "bit-manipulation" }
];
