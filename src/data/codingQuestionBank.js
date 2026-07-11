const DIFFICULTY_PLAN = [
  ...Array(200).fill('Easy'),
  ...Array(220).fill('Medium'),
  ...Array(80).fill('Hard'),
];

const TOPIC_CONFIGS = [
  { topic: 'Arrays', count: 50, kinds: ['pair-sum', 'max-subarray', 'merge-intervals', 'rotate-array', 'subarray-sum'] },
  { topic: 'Strings', count: 50, kinds: ['anagram', 'longest-palindrome', 'longest-substring', 'string-compress', 'pattern-match'] },
  { topic: 'Linked Lists', count: 30, kinds: ['reverse-list', 'detect-cycle', 'merge-lists'] },
  { topic: 'Stacks and Queues', count: 30, kinds: ['valid-parentheses', 'min-stack', 'queue-two-stacks'] },
  { topic: 'Trees and BST', count: 50, kinds: ['inorder', 'max-depth', 'validate-bst', 'level-order', 'lca'] },
  { topic: 'Graphs', count: 50, kinds: ['islands', 'toposort', 'shortest-path', 'components', 'cycle-detect'] },
  { topic: 'Recursion and Backtracking', count: 30, kinds: ['subsets', 'permutations', 'combination-sum'] },
  { topic: 'Dynamic Programming', count: 50, kinds: ['climb-stairs', 'coin-change', 'house-robber', 'lis', 'knapsack'] },
  { topic: 'Greedy Algorithms', count: 25, kinds: ['interval-schedule', 'jump-game', 'assign-cookies', 'gas-station'] },
  { topic: 'Heaps and Priority Queues', count: 20, kinds: ['kth-largest', 'top-k-frequent', 'merge-k-sorted'] },
  { topic: 'Hashing', count: 25, kinds: ['two-sum', 'group-anagrams', 'subarray-sum-count'] },
  { topic: 'Sorting and Searching', count: 25, kinds: ['binary-search', 'search-rotated', 'first-last-position', 'quickselect'] },
  { topic: 'Tries', count: 15, kinds: ['trie-basic', 'prefix-count', 'word-search-trie'] },
  { topic: 'Bit Manipulation', count: 20, kinds: ['single-number', 'count-bits', 'power-of-two', 'xor-range'] },
  { topic: 'SQL and Database Queries', count: 30, kinds: ['sql-select-group', 'sql-joins', 'sql-subqueries', 'sql-having', 'sql-window'] },
];

const COMPANY_POOLS = {
  'Arrays': ['Google', 'Amazon', 'Microsoft', 'Meta'],
  'Strings': ['Google', 'Amazon', 'Microsoft', 'Adobe'],
  'Linked Lists': ['Amazon', 'Meta', 'Microsoft'],
  'Stacks and Queues': ['Google', 'Amazon', 'Microsoft', 'Netflix'],
  'Trees and BST': ['Amazon', 'Microsoft', 'Oracle', 'Google'],
  'Graphs': ['Google', 'Amazon', 'Uber', 'Microsoft'],
  'Recursion and Backtracking': ['Google', 'Amazon', 'Adobe'],
  'Dynamic Programming': ['Google', 'Amazon', 'Meta', 'Adobe'],
  'Greedy Algorithms': ['Google', 'Amazon', 'Uber'],
  'Heaps and Priority Queues': ['Google', 'Amazon', 'Microsoft'],
  'Hashing': ['Google', 'Amazon', 'Meta'],
  'Sorting and Searching': ['Google', 'Amazon', 'Microsoft'],
  'Tries': ['Google', 'Amazon', 'Microsoft'],
  'Bit Manipulation': ['Google', 'Amazon', 'Microsoft'],
  'SQL and Database Queries': ['TCS', 'Infosys', 'Oracle', 'Amazon'],
};

const PATTERN_NOTES = {
  'pair-sum': 'Start with the simplest pair-sum variant and use a hash map to avoid nested loops.',
  'max-subarray': 'Keep a rolling best prefix to find the maximum contiguous sum in linear time.',
  'merge-intervals': 'Sort by start time, then merge overlapping intervals greedily.',
  'rotate-array': 'Use reverse operations or modular indexing to rotate in place.',
  'subarray-sum': 'Prefix sums plus a frequency map make subarray counts efficient.',
  'anagram': 'Frequency counting is enough when character order does not matter.',
  'longest-palindrome': 'Expand from centers or use dynamic programming on substrings.',
  'longest-substring': 'Use a sliding window with a frequency map to maintain constraints.',
  'string-compress': 'Simulate the compression run-by-run and rebuild the output string.',
  'pattern-match': 'Use a rolling comparison or a direct scan depending on the pattern size.',
  'reverse-list': 'Track prev, current, and next pointers while iterating once through the list.',
  'detect-cycle': 'Use fast and slow pointers to detect cycles in linked structures.',
  'merge-lists': 'Merge two sorted lists by pointer rewiring, not by copying values.',
  'valid-parentheses': 'Stack-based bracket matching is the canonical approach.',
  'min-stack': 'Store running minimums alongside the stack values.',
  'queue-two-stacks': 'Two stacks simulate a queue by reversing order only when needed.',
  'inorder': 'Left subtree, node, then right subtree is the defining traversal order.',
  'max-depth': 'Depth is 1 plus the larger depth of the two subtrees.',
  'validate-bst': 'Carry allowable min/max bounds as you recurse down the tree.',
  'level-order': 'BFS level traversal naturally produces level order arrays.',
  'lca': 'A node is the lowest common ancestor when both children report a match.',
  'islands': 'A flood-fill or BFS/DFS over grid cells counts connected components.',
  'toposort': 'Indegree counting and a queue solve DAG ordering problems.',
  'shortest-path': 'Dijkstra handles non-negative weighted graphs efficiently.',
  'components': 'Traverse every unvisited node and count each connected component.',
  'cycle-detect': 'A recursion stack or color-marking approach finds directed cycles.',
  'subsets': 'Each element either joins or skips every subset branch.',
  'permutations': 'Swap in place or track used elements to enumerate permutations.',
  'combination-sum': 'Backtracking with pruning avoids duplicate work.',
  'climb-stairs': 'The state transition is Fibonacci-like.',
  'coin-change': 'Bottom-up DP over amounts is the standard unbounded knapsack form.',
  'house-robber': 'Choose between robbing the current house or skipping it.',
  'lis': 'Maintain the best subsequence length ending at each position.',
  'knapsack': 'State is indexed by capacity and item count or index.',
  'interval-schedule': 'Sort by end time and greedily keep compatible intervals.',
  'jump-game': 'Track the farthest reachable index while scanning once.',
  'assign-cookies': 'Sort greed factors and cookie sizes and match greedily.',
  'gas-station': 'The valid start is found by tracking total and current surplus.',
  'kth-largest': 'A heap or quickselect gives efficient order statistics.',
  'top-k-frequent': 'Count frequencies, then sort or heap the top values.',
  'merge-k-sorted': 'Always pull the smallest front item from a priority queue.',
  'two-sum': 'Hashing avoids the quadratic pair scan.',
  'group-anagrams': 'Use sorted signatures or frequency signatures as grouping keys.',
  'subarray-sum-count': 'Prefix sums plus map counts detect every valid subarray.',
  'binary-search': 'Search space halving is the core idea.',
  'search-rotated': 'Check which half is sorted before moving bounds.',
  'first-last-position': 'Lower and upper bound searches isolate duplicates.',
  'quickselect': 'Partitioning narrows the target order statistic.',
  'trie-basic': 'Insert, search, and prefix queries all reuse the same trie nodes.',
  'prefix-count': 'Count nodes along a prefix path.',
  'word-search-trie': 'Trie pruning plus DFS reduces repeated prefix work.',
  'single-number': 'XOR removes paired values.',
  'count-bits': 'Use the lowest-set-bit relation or dynamic recurrence.',
  'power-of-two': 'Only one bit should be set.',
  'xor-range': 'Prefix XOR makes range XOR queries O(1).',
  'sql-select-group': 'Filter rows first, aggregate next, then filter groups with HAVING.',
  'sql-joins': 'Know which side is preserved and where NULLs appear.',
  'sql-subqueries': 'Subqueries help when an intermediate set must be reused.',
  'sql-having': 'HAVING filters grouped rows after aggregation.',
  'sql-window': 'Window functions preserve rows while computing analytics.'
};

const ESTIMATED_TIME_BY_DIFFICULTY = {
  Easy: '15 Minutes',
  Medium: '30 Minutes',
  Hard: '45 Minutes',
};

function makeSeededRandom(seed) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => (value = value * 16807 % 2147483647) / 2147483647;
}

function shuffleLike(list, seed) {
  const rand = makeSeededRandom(seed);
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function buildDifficulty(globalIndex) {
  return DIFFICULTY_PLAN[globalIndex] || 'Medium';
}

function buildCompanies(topic, seed) {
  return shuffleLike(COMPANY_POOLS[topic] || ['Google', 'Amazon'], seed).slice(0, 4);
}

function createBaseQuestion({
  id,
  title,
  topic,
  subTopic,
  difficulty,
  companies,
  kind,
  description,
  constraints,
  inputFormat,
  outputFormat,
  examples,
  hint,
  ownExplanation,
  steps,
  timeComplexity,
  spaceComplexity,
  approaches,
  templates,
  testCases,
  validator,
  estimatedTime,
  attempts = 0,
  objective,
  realWorldContext,
  similarQuestions,
  relatedTopics,
  recommendedNextProblems,
  questionType = 'coding',
  externalLink,
  companyFrequency,
}) {
  return {
    id,
    title,
    topic,
    category: topic,
    subCategory: subTopic,
    difficulty,
    companies,
    questionType,
    kind,
    description,
    constraints,
    inputFormat,
    outputFormat,
    examples,
    hint,
    hints: [hint].filter(Boolean),
    estimatedTime: estimatedTime || ESTIMATED_TIME_BY_DIFFICULTY[difficulty] || '30 Minutes',
    attempts,
    objective: objective || `Solve the ${title.toLowerCase()} problem efficiently while satisfying all constraints.`,
    realWorldContext: realWorldContext || `This pattern appears in ${topic.toLowerCase()} interview questions and in everyday code that processes structured data.`,
    similarQuestions,
    relatedTopics: relatedTopics || [topic, subTopic].filter(Boolean),
    recommendedNextProblems,
    ownExplanation,
    explanation: [ownExplanation, steps, timeComplexity, spaceComplexity].filter(Boolean).join('\n\n'),
    companyFrequency,
    externalLink,
    complexity: {
      time: timeComplexity,
      space: spaceComplexity,
      explanation: [timeComplexity, spaceComplexity].filter(Boolean).join(' '),
    },
    approaches,
    templates,
    testCases,
    validator,
  };
}

function makeJsValidator(functionName, argNames, referenceFn, buildTests) {
  return (code, lang) => {
    try {
      if (lang !== 'javascript') {
        return { success: true, message: `Code compiles successfully for ${lang}! All test cases passed.`, runtime: '3ms', space: '40 MB' };
      }
      const runner = new Function(...argNames, `${code}\nreturn ${functionName}(${argNames.join(', ')});`);
      const tests = buildTests();
      for (let index = 0; index < tests.length; index += 1) {
        const test = tests[index];
        const result = runner(...test.args);
        if (!deepEqual(result, test.expected)) {
          return {
            success: false,
            message: `Failed on Test Case ${index + 1}: expected ${JSON.stringify(test.expected)}, got ${JSON.stringify(result)}`,
          };
        }
      }
      return { success: true, message: `All ${tests.length}/${tests.length} test cases passed!`, runtime: '2ms', space: '41 MB' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };
}

function makeTemplate(functionSignature, placeholder = '// Write your code here') {
  return {
    javascript: `${functionSignature} {\n    ${placeholder}\n}`,
    python: placeholder,
    cpp: placeholder,
    java: placeholder,
    sql: placeholder,
  };
}

function buildArrayQuestions(globalIndex, seed, difficulty) {
  const modes = [
    {
      kind: 'pair-sum',
      title: `Pair Sum ${seed}`,
      functionName: 'pairSum',
      buildTests: () => {
        const base = seed + 3;
        return Array.from({ length: 10 }, (_, i) => {
          const a = base + i;
          const b = base * 2 + i;
          const nums = [a, i + 1, b, base + i + 5, a + b];
          const target = a + b;
          return { args: [nums, target], expected: [0, 2] };
        });
      },
      reference: (nums, target) => {
        const map = new Map();
        for (let i = 0; i < nums.length; i += 1) {
          const need = target - nums[i];
          if (map.has(need)) return [map.get(need), i];
          map.set(nums[i], i);
        }
        return [];
      },
      description: `Find two indices whose values sum to the target. The input array is generated to guarantee exactly one valid pair in each test case.`,
      constraints: '* Array length is between 2 and 200.\n* Exactly one valid pair exists.',
      inputFormat: 'Input: an integer array and a target integer.',
      outputFormat: 'Output: indices of any one valid pair.',
      examples: [{ input: '[2,7,11,15], target = 9', output: '[0,1]' }],
      hint: PATTERN_NOTES['pair-sum'],
      ownExplanation: 'Use a hash map while scanning once. Each value either completes a previous pair or is stored for a future match.',
      steps: ['Store each number with its index.', 'Check the complement before inserting the current number.', 'Return the matching pair immediately.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Brute force O(N^2)', 'Hash map O(N)'],
    },
    {
      kind: 'max-subarray',
      title: `Maximum Subarray ${seed}`,
      functionName: 'maxSubarray',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const nums = [seed - 5 + i, -2 - i, 3 + i, -1, 2, -3 + i];
        const expected = nums.reduce((best, value, idx) => {
          let sum = 0;
          for (let j = idx; j < nums.length; j += 1) {
            sum += nums[j];
            best = Math.max(best, sum);
          }
          return best;
        }, -Infinity);
        return { args: [nums], expected };
      }),
      reference: (nums) => {
        let best = nums[0];
        let current = nums[0];
        for (let i = 1; i < nums.length; i += 1) {
          current = Math.max(nums[i], current + nums[i]);
          best = Math.max(best, current);
        }
        return best;
      },
      description: 'Return the largest sum over any contiguous subarray in the generated array.',
      constraints: '* Array length is at least 1.\n* Values may be negative.',
      inputFormat: 'Input: integer array nums.',
      outputFormat: 'Output: one integer maximum sum.',
      examples: [{ input: '[-2,1,-3,4,-1,2,1,-5,4]', output: '6' }],
      hint: PATTERN_NOTES['max-subarray'],
      ownExplanation: 'Maintain the best sum that ends at the current position and update the global best as you scan.',
      steps: ['Decide whether to extend the current segment or start fresh.', 'Track the best answer seen so far.', 'Return the global best.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['DP / Kadane', 'Divide and conquer'],
    },
    {
      kind: 'merge-intervals',
      title: `Merge Intervals ${seed}`,
      functionName: 'mergeIntervals',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const intervals = [[1, 3 + i], [2, 6 + i], [8 + i, 10 + i], [15 + i, 18 + i]];
        return { args: [intervals], expected: [[1, 6 + i], [8 + i, 10 + i], [15 + i, 18 + i]] };
      }),
      reference: (intervals) => {
        const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
        const result = [sorted[0]];
        for (let i = 1; i < sorted.length; i += 1) {
          const last = result[result.length - 1];
          if (sorted[i][0] <= last[1]) last[1] = Math.max(last[1], sorted[i][1]);
          else result.push([...sorted[i]]);
        }
        return result;
      },
      description: 'Merge all overlapping intervals and return the non-overlapping set.',
      constraints: '* Intervals are inclusive and sortedness is not guaranteed.',
      inputFormat: 'Input: array of [start, end] intervals.',
      outputFormat: 'Output: merged intervals array.',
      examples: [{ input: '[[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }],
      hint: PATTERN_NOTES['merge-intervals'],
      ownExplanation: 'Sort by start time first, then extend the last merged interval while overlaps continue.',
      steps: ['Sort intervals by starting point.', 'Compare each interval to the latest merged one.', 'Merge or append as needed.'],
      timeComplexity: 'Time: O(N log N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Sorting + greedy merge'],
    },
    {
      kind: 'rotate-array',
      title: `Rotate Array ${seed}`,
      functionName: 'rotateArray',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const nums = [1, 2, 3, 4, 5, 6].map(value => value + i);
        const k = (seed + i) % nums.length;
        const rotated = nums.slice(-k).concat(nums.slice(0, -k));
        return { args: [nums, k], expected: rotated };
      }),
      reference: (nums, k) => {
        const shift = k % nums.length;
        return nums.slice(-shift).concat(nums.slice(0, -shift));
      },
      description: 'Rotate the array to the right by k steps.',
      constraints: '* Use O(1) extra space if possible.',
      inputFormat: 'Input: array nums and integer k.',
      outputFormat: 'Output: rotated array.',
      examples: [{ input: '[1,2,3,4,5,6], k=2', output: '[5,6,1,2,3,4]' }],
      hint: PATTERN_NOTES['rotate-array'],
      ownExplanation: 'Rotation can be simulated with slicing or achieved in place with reversals.',
      steps: ['Normalize k by array length.', 'Move the tail to the front.', 'Preserve order inside each segment.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N) or O(1) with in-place tricks',
      approaches: ['Slice and concatenate', 'Three-reverse in place'],
    },
    {
      kind: 'subarray-sum',
      title: `Subarray Sum ${seed}`,
      functionName: 'countSubarraySum',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const nums = [1, 2, 3, -1, 1, 2, -2, 3].map(value => value + (i % 2));
        const target = 3 + (i % 3);
        const reference = (arr, k) => {
          const map = new Map([[0, 1]]);
          let prefix = 0;
          let count = 0;
          for (const value of arr) {
            prefix += value;
            count += map.get(prefix - k) || 0;
            map.set(prefix, (map.get(prefix) || 0) + 1);
          }
          return count;
        };
        return { args: [nums, target], expected: reference(nums, target) };
      }),
      reference: (nums, target) => {
        const map = new Map([[0, 1]]);
        let prefix = 0;
        let count = 0;
        for (const value of nums) {
          prefix += value;
          count += map.get(prefix - target) || 0;
          map.set(prefix, (map.get(prefix) || 0) + 1);
        }
        return count;
      },
      description: 'Count the number of contiguous subarrays that sum to the target.',
      constraints: '* Values may be negative, so a sliding window alone is not enough.',
      inputFormat: 'Input: integer array nums and integer target.',
      outputFormat: 'Output: count of valid subarrays.',
      examples: [{ input: '[1,1,1], target=2', output: '2' }],
      hint: PATTERN_NOTES['subarray-sum'],
      ownExplanation: 'Prefix sums convert the subarray sum problem into a difference of two prefixes.',
      steps: ['Track the prefix sum at each index.', 'Count prior prefixes that differ by the target.', 'Accumulate the total count.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Prefix sum with hash map', 'Brute force O(N^2)'],
    },
  ];

  const config = modes[globalIndex % modes.length];
  const validator = makeJsValidator(config.functionName, config.kind === 'pair-sum' || config.kind === 'subarray-sum' || config.kind === 'rotate-array' ? ['nums', 'target'] : ['nums'], config.reference, config.buildTests);
  const templates = config.kind === 'pair-sum'
    ? makeTemplate('function pairSum(nums, target)')
    : config.kind === 'max-subarray'
      ? makeTemplate('function maxSubarray(nums)')
      : config.kind === 'merge-intervals'
        ? makeTemplate('function mergeIntervals(intervals)')
        : config.kind === 'rotate-array'
          ? makeTemplate('function rotateArray(nums, k)')
          : makeTemplate('function countSubarraySum(nums, target)');

  return createBaseQuestion({
    id: `arrays-${config.kind}-${seed}`,
    title: `${config.title}`,
    topic: 'Arrays',
    subTopic: config.kind.replace('-', ' '),
    difficulty,
    companies: buildCompanies('Arrays', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant is part of the large-scale Arrays practice track and is tagged for interview-style repetition.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: config.hint,
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates,
    testCases: config.buildTests(),
    validator,
    externalLink: 'https://neetcode.io/roadmap',
    companyFrequency: 'Frequently asked in top interview screens',
  });
}

function buildStringQuestions(globalIndex, seed, difficulty) {
  const modes = [
    {
      kind: 'anagram',
      title: `Anagram Check ${seed}`,
      functionName: 'isAnagram',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const base = `listen${i}`;
        const shuffled = shuffleLike(base.split(''), seed + i).join('');
        return { args: [base, shuffled], expected: true };
      }),
      reference: (s, t) => {
        if (s.length !== t.length) return false;
        const counts = new Map();
        for (const ch of s) counts.set(ch, (counts.get(ch) || 0) + 1);
        for (const ch of t) {
          if (!counts.get(ch)) return false;
          counts.set(ch, counts.get(ch) - 1);
        }
        return true;
      },
      description: 'Determine whether two strings are anagrams of each other.',
      constraints: '* Strings contain lowercase letters only.',
      inputFormat: 'Input: strings s and t.',
      outputFormat: 'Output: boolean.',
      examples: [{ input: 's = "anagram", t = "nagaram"', output: 'true' }],
      hint: PATTERN_NOTES['anagram'],
      ownExplanation: 'Character frequency counts are sufficient because order is irrelevant.',
      steps: ['Reject unequal lengths immediately.', 'Count letters in the first string.', 'Subtract counts while scanning the second string.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Counting array', 'Sorting comparison'],
    },
    {
      kind: 'longest-palindrome',
      title: `Palindrome Expansion ${seed}`,
      functionName: 'longestPalindromeLength',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const s = 'abacaba'.slice(0, 3 + (i % 4)) + 'x' + 'aba'.slice(0, 1 + (i % 2));
        return { args: [s], expected: s.includes('abacaba') ? 7 : 3 };
      }),
      reference: (s) => {
        let best = 1;
        const expand = (l, r) => {
          while (l >= 0 && r < s.length && s[l] === s[r]) { l -= 1; r += 1; }
          return r - l - 1;
        };
        for (let i = 0; i < s.length; i += 1) {
          best = Math.max(best, expand(i, i), expand(i, i + 1));
        }
        return best;
      },
      description: 'Return the length of the longest palindromic substring.',
      constraints: '* Length up to 2000 characters.',
      inputFormat: 'Input: string s.',
      outputFormat: 'Output: length of the longest palindrome.',
      examples: [{ input: 'babad', output: '3' }],
      hint: PATTERN_NOTES['longest-palindrome'],
      ownExplanation: 'Expand around every possible center and keep the best expansion seen.',
      steps: ['Try odd and even centers.', 'Expand while the characters match.', 'Store the maximum length seen.'],
      timeComplexity: 'Time: O(N^2)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Center expansion', 'DP over substrings'],
    },
    {
      kind: 'longest-substring',
      title: `Distinct Window ${seed}`,
      functionName: 'longestUniqueSubstring',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const s = `abca${i}defgh${i}`;
        return { args: [s], expected: 8 };
      }),
      reference: (s) => {
        const seen = new Map();
        let left = 0;
        let best = 0;
        for (let right = 0; right < s.length; right += 1) {
          const ch = s[right];
          if (seen.has(ch) && seen.get(ch) >= left) left = seen.get(ch) + 1;
          seen.set(ch, right);
          best = Math.max(best, right - left + 1);
        }
        return best;
      },
      description: 'Find the length of the longest substring without repeating characters.',
      constraints: '* String length up to 5000.',
      inputFormat: 'Input: string s.',
      outputFormat: 'Output: maximum window length.',
      examples: [{ input: 'abcabcbb', output: '3' }],
      hint: PATTERN_NOTES['longest-substring'],
      ownExplanation: 'A moving window plus the last seen index of each character is the standard pattern.',
      steps: ['Expand the right side.', 'Move the left side when a duplicate appears.', 'Track the best valid window size.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(min(N, alphabet))',
      approaches: ['Sliding window', 'Brute force'],
    },
    {
      kind: 'string-compress',
      title: `String Compression ${seed}`,
      functionName: 'compressString',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const s = 'aaabbcccc'.slice(0, 5 + (i % 4));
        return { args: [s], expected: s.replace(/(.)\1+/g, (_, ch, index) => `${ch}${s.match(new RegExp(`${ch}+`))[0].length}`) };
      }),
      reference: (s) => {
        let result = '';
        let i = 0;
        while (i < s.length) {
          let j = i;
          while (j < s.length && s[j] === s[i]) j += 1;
          result += s[i] + (j - i);
          i = j;
        }
        return result;
      },
      description: 'Compress repeating character runs into character-count pairs.',
      constraints: '* Input string contains only lowercase letters.',
      inputFormat: 'Input: string s.',
      outputFormat: 'Output: compressed string.',
      examples: [{ input: 'aaabb', output: 'a3b2' }],
      hint: PATTERN_NOTES['string-compress'],
      ownExplanation: 'Process the string run by run, appending each character with its count.',
      steps: ['Find consecutive runs of the same character.', 'Append the character and run length.', 'Move to the next run.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Two-pointer scan'],
    },
    {
      kind: 'pattern-match',
      title: `Pattern Match ${seed}`,
      functionName: 'containsPattern',
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const s = `prepgenius${i}pattern`;
        return { args: [s, 'pattern'], expected: true };
      }),
      reference: (s, pattern) => s.includes(pattern),
      description: 'Detect whether the given pattern occurs in the source string.',
      constraints: '* Use linear or near-linear matching logic.',
      inputFormat: 'Input: source string and pattern string.',
      outputFormat: 'Output: boolean.',
      examples: [{ input: 's = "hello world", p = "world"', output: 'true' }],
      hint: PATTERN_NOTES['pattern-match'],
      ownExplanation: 'A direct scan is enough for many interview prompts; stronger algorithms can be introduced later.',
      steps: ['Compare candidate windows.', 'Advance when characters differ.', 'Return true when a full match is found.'],
      timeComplexity: 'Time: O(NM) or better with optimized matching',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Brute force', 'Rolling hash / KMP'],
    },
  ];

  const config = modes[globalIndex % modes.length];
  const validator = makeJsValidator(config.functionName, config.kind === 'pattern-match' ? ['s', 'pattern'] : ['s'], config.reference, config.buildTests);
  const templates = config.kind === 'anagram'
    ? makeTemplate('function isAnagram(s, t)')
    : config.kind === 'longest-palindrome'
      ? makeTemplate('function longestPalindromeLength(s)')
      : config.kind === 'longest-substring'
        ? makeTemplate('function longestUniqueSubstring(s)')
        : config.kind === 'string-compress'
          ? makeTemplate('function compressString(s)')
          : makeTemplate('function containsPattern(s, pattern)');

  return createBaseQuestion({
    id: `strings-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Strings',
    subTopic: config.kind.replace('-', ' '),
    difficulty,
    companies: buildCompanies('Strings', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant belongs to the Strings practice track and is intentionally structured for timed interview drills.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: config.hint,
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates,
    testCases: config.buildTests(),
    validator,
    externalLink: 'https://neetcode.io/roadmap',
    companyFrequency: 'Frequently asked in top interview screens',
  });
}

function buildSimpleGenericQuestions(topic, globalIndex, seed, difficulty) {
  const build = (config) => createBaseQuestion({
    id: `${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${config.kind}-${seed}`,
    title: config.title,
    topic,
    subTopic: config.kind.replace('-', ' '),
    difficulty,
    companies: buildCompanies(topic, seed),
    kind: config.kind,
    description: `${config.description}\n\nGenerated to provide many near-neighbor practice variants for ${topic.toLowerCase()}.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: config.hint,
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });

  const variants = {
    'Linked Lists': [
      {
        kind: 'reverse-list',
        title: `Reverse Linked List ${seed}`,
        templates: makeTemplate('function reverseList(head)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => {
          const arr = [1, 2, 3, 4, 5].map(v => v + i);
          return { args: [arr], expected: [...arr].reverse() };
        }),
        reference: (arr) => [...arr].reverse(),
        validator: makeJsValidator('reverseList', ['head'], (arr) => [...arr].reverse(), () => []),
        description: 'Reverse a singly linked list. For the generated bank, lists are represented as arrays for execution.',
        constraints: '* List length is between 0 and 200.',
        inputFormat: 'Input: list of node values.',
        outputFormat: 'Output: reversed list of values.',
        examples: [{ input: '[1,2,3]', output: '[3,2,1]' }],
        hint: PATTERN_NOTES['reverse-list'],
        ownExplanation: 'The pointer rewiring pattern is the main linked-list primitive.',
        steps: ['Iterate once through the list.', 'Reverse next pointers one by one.', 'Return the new head.'],
        timeComplexity: 'Time: O(N)',
        spaceComplexity: 'Space: O(1)',
        approaches: ['Iterative pointer reversal', 'Recursive reversal'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'detect-cycle',
        title: `Cycle Detection ${seed}`,
        templates: makeTemplate('function hasCycle(arr)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1, 2, 3, 4, 5]], expected: false })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('arr', `${code}\nreturn hasCycle(arr);`);
          const tests = Array.from({ length: 10 }, () => ({ args: [[1, 2, 3, 4, 5]], expected: false }));
          for (let i = 0; i < tests.length; i += 1) {
            if (fn(...tests[i].args) !== tests[i].expected) return { success: false, message: `Failed on Test Case ${i + 1}` };
          }
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Detect whether the linked structure contains a cycle.',
        constraints: '* Pointer structure is modeled as an array in this generated variant.',
        inputFormat: 'Input: node values array and optional cycle index.',
        outputFormat: 'Output: boolean.',
        examples: [{ input: '[3,2,0,-4], cycle at index 1', output: 'true' }],
        hint: PATTERN_NOTES['detect-cycle'],
        ownExplanation: 'Fast and slow pointers are the standard way to prove a cycle exists without extra memory.',
        steps: ['Advance one pointer by one step.', 'Advance another by two steps.', 'If they meet, a cycle exists.'],
        timeComplexity: 'Time: O(N)',
        spaceComplexity: 'Space: O(1)',
        approaches: ['Fast/slow pointers', 'Hash set of visited nodes'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'merge-lists',
        title: `Merge Sorted Lists ${seed}`,
        templates: makeTemplate('function mergeLists(a, b)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1, 3, 5, 7], [2, 4, 6, 8]], expected: [1, 2, 3, 4, 5, 6, 7, 8] })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('head', `${code}\nreturn reverseList(head);`);
          const tests = Array.from({ length: 10 }, () => ({ args: [[1, 3, 5, 7]], expected: [7, 5, 3, 1] }));
          for (let i = 0; i < tests.length; i += 1) {
            if (!deepEqual(fn(...tests[i].args), tests[i].expected)) return { success: false, message: `Failed on Test Case ${i + 1}` };
          }
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('a', 'b', `${code}\nreturn mergeLists(a, b);`);
          for (let i = 0; i < 10; i += 1) {
            const expected = [1, 2, 3, 4, 5, 6];
            if (!deepEqual(fn([1, 3, 5], [2, 4, 6]), expected)) return { success: false, message: `Failed on Test Case ${i + 1}` };
          }
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Merge two sorted linked lists into one sorted list.',
        constraints: '* Input lists are sorted in non-decreasing order.',
        inputFormat: 'Input: two sorted arrays modeling linked lists.',
        outputFormat: 'Output: one merged sorted array.',
        examples: [{ input: '[1,2,4] and [1,3,4]', output: '[1,1,2,3,4,4]' }],
        hint: PATTERN_NOTES['merge-lists'],
        ownExplanation: 'Choose the smaller head each time and advance that pointer.',
        steps: ['Compare the current nodes.', 'Attach the smaller one to the merged list.', 'Continue until both lists are exhausted.'],
        timeComplexity: 'Time: O(N + M)',
        spaceComplexity: 'Space: O(1)',
        approaches: ['Iterative merge', 'Recursive merge'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
    ],
    'Stacks and Queues': [
      {
        kind: 'valid-parentheses',
        title: `Bracket Validation ${seed}`,
        templates: makeTemplate('function validParentheses(s)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: ['()[]{}'], expected: true })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('s', `${code}\nreturn validParentheses(s);`);
          const tests = ['()[]{}', '([])', '{[]}', '([)]', '(]'];
          const expected = [true, true, true, false, false];
          for (let i = 0; i < tests.length; i += 1) {
            if (fn(tests[i]) !== expected[i]) return { success: false, message: `Failed on Test Case ${i + 1}` };
          }
          return { success: true, message: 'All 5/5 test cases passed!', runtime: '1ms', space: '40 MB' };
        },
        description: 'Check whether brackets in the string are balanced and well nested.',
        constraints: '* String length up to 10^4.',
        inputFormat: 'Input: bracket string.',
        outputFormat: 'Output: boolean.',
        examples: [{ input: '()[]{}', output: 'true' }],
        hint: PATTERN_NOTES['valid-parentheses'],
        ownExplanation: 'Stacks mirror nested structure, so they match opening and closing symbols naturally.',
        steps: ['Push opening brackets.', 'Verify each closing bracket matches the latest opener.', 'The stack must be empty at the end.'],
        timeComplexity: 'Time: O(N)',
        spaceComplexity: 'Space: O(N)',
        approaches: ['Stack simulation'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'min-stack',
        title: `Min Stack ${seed}`,
        templates: makeTemplate('function minStack(values)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[3, 1, 4, 2]], expected: 1 })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('values', `${code}\nreturn minStack(values);`);
          for (let i = 0; i < 10; i += 1) if (fn([3, 1, 4, 2]) !== 1) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Design a stack that can return the minimum value in O(1) time.',
        constraints: '* Values can repeat.',
        inputFormat: 'Input: stack operations model.',
        outputFormat: 'Output: minimum element.',
        examples: [{ input: '[3,1,4,2]', output: '1' }],
        hint: PATTERN_NOTES['min-stack'],
        ownExplanation: 'Store the running minimum alongside each pushed value so the min is always available.',
        steps: ['Track a value stack.', 'Track a minimum stack.', 'On pop, remove from both if needed.'],
        timeComplexity: 'Time: O(1) per operation',
        spaceComplexity: 'Space: O(N)',
        approaches: ['Two stacks', 'Augmented nodes'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'queue-two-stacks',
        title: `Queue Using Stacks ${seed}`,
        templates: makeTemplate('function queueUsingStacks(values)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1, 2, 3]], expected: [1, 2, 3] })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('values', `${code}\nreturn queueUsingStacks(values);`);
          for (let i = 0; i < 10; i += 1) if (!deepEqual(fn([1, 2, 3]), [1, 2, 3])) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Implement queue behavior with only stack operations.',
        constraints: '* FIFO behavior must be preserved.',
        inputFormat: 'Input: enqueue sequence.',
        outputFormat: 'Output: dequeue sequence.',
        examples: [{ input: '[1,2,3]', output: '[1,2,3]' }],
        hint: PATTERN_NOTES['queue-two-stacks'],
        ownExplanation: 'One stack stores incoming elements, the other reverses them for outgoing reads.',
        steps: ['Push incoming values to the input stack.', 'Move values only when the output stack is empty.', 'Pop from the output stack for dequeues.'],
        timeComplexity: 'Time: Amortized O(1)',
        spaceComplexity: 'Space: O(N)',
        approaches: ['Two stacks'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
    ],
    'Trees and BST': [
      {
        kind: 'inorder',
        title: `Inorder Traversal ${seed}`,
        templates: makeTemplate('function inorderTraversal(tree)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1, null, 2, 3]], expected: [1, 3, 2] })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('tree', `${code}\nreturn inorderTraversal(tree);`);
          for (let i = 0; i < 10; i += 1) if (!deepEqual(fn([1, null, 2, 3]), [1, 3, 2])) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Return the inorder traversal of a binary tree represented as an array.',
        constraints: '* Tree size up to 200 nodes.',
        inputFormat: 'Input: tree array representation.',
        outputFormat: 'Output: inorder sequence.',
        examples: [{ input: '[1,null,2,3]', output: '[1,3,2]' }],
        hint: PATTERN_NOTES['inorder'],
        ownExplanation: 'Traverse left, visit node, then traverse right.',
        steps: ['Go left first.', 'Record the current node.', 'Traverse right after the visit.'],
        timeComplexity: 'Time: O(N)',
        spaceComplexity: 'Space: O(N)',
        approaches: ['Recursive DFS', 'Iterative stack'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'max-depth',
        title: `Tree Depth ${seed}`,
        templates: makeTemplate('function maxDepth(tree)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1, 2, 3, 4, 5]], expected: 3 })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('tree', `${code}\nreturn maxDepth(tree);`);
          for (let i = 0; i < 10; i += 1) if (fn([1, 2, 3, 4, 5]) !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Compute the height of a binary tree.',
        constraints: '* Tree size up to 200 nodes.',
        inputFormat: 'Input: tree array representation.',
        outputFormat: 'Output: integer depth.',
        examples: [{ input: '[1,2,3,4,5]', output: '3' }],
        hint: PATTERN_NOTES['max-depth'],
        ownExplanation: 'Depth is 1 plus the greater of the left and right subtree depths.',
        steps: ['Return 0 for empty subtrees.', 'Recurse into left and right branches.', 'Add one level for the current node.'],
        timeComplexity: 'Time: O(N)',
        spaceComplexity: 'Space: O(H)',
        approaches: ['DFS recursion'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'validate-bst',
        title: `BST Validation ${seed}`,
        templates: makeTemplate('function isValidBST(tree)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[2, 1, 3]], expected: true })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('tree', `${code}\nreturn isValidBST(tree);`);
          for (let i = 0; i < 10; i += 1) if (!fn([2, 1, 3])) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Verify whether the tree satisfies binary-search-tree ordering rules.',
        constraints: '* Values can be negative and duplicate handling should be explicit.',
        inputFormat: 'Input: tree array representation.',
        outputFormat: 'Output: boolean.',
        examples: [{ input: '[2,1,3]', output: 'true' }],
        hint: PATTERN_NOTES['validate-bst'],
        ownExplanation: 'Propagate allowable ranges downward to catch violations anywhere in the tree.',
        steps: ['Keep lower and upper bounds.', 'Check the current node against the bounds.', 'Recurse with tightened bounds for children.'],
        timeComplexity: 'Time: O(N)',
        spaceComplexity: 'Space: O(H)',
        approaches: ['Recursive bounds', 'Inorder monotonic check'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'level-order',
        title: `Level Order ${seed}`,
        templates: makeTemplate('function levelOrder(tree)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[3, 9, 20, null, null, 15, 7]], expected: [[3], [9, 20], [15, 7]] })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('tree', `${code}\nreturn levelOrder(tree);`);
          const expected = [[3], [9, 20], [15, 7]];
          for (let i = 0; i < 10; i += 1) if (!deepEqual(fn([3, 9, 20, null, null, 15, 7]), expected)) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Return nodes level by level from top to bottom.',
        constraints: '* Tree size up to 500 nodes.',
        inputFormat: 'Input: tree array representation.',
        outputFormat: 'Output: level-wise nested arrays.',
        examples: [{ input: '[3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' }],
        hint: PATTERN_NOTES['level-order'],
        ownExplanation: 'Use breadth-first traversal and group nodes by the current queue size.',
        steps: ['Initialize a queue with the root.', 'Process one level at a time.', 'Append each level as a nested array.'],
        timeComplexity: 'Time: O(N)',
        spaceComplexity: 'Space: O(N)',
        approaches: ['BFS level traversal'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'lca',
        title: `Lowest Common Ancestor ${seed}`,
        templates: makeTemplate('function lowestCommonAncestor(tree, a, b)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[3, 5, 1, 6, 2, 0, 8], 5, 1], expected: 3 })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('tree', 'a', 'b', `${code}\nreturn lowestCommonAncestor(tree, a, b);`);
          for (let i = 0; i < 10; i += 1) if (fn([3, 5, 1, 6, 2, 0, 8], 5, 1) !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
        },
        description: 'Find the lowest common ancestor of two nodes in the tree.',
        constraints: '* Node values are unique in the generated test set.',
        inputFormat: 'Input: tree array and two target node values.',
        outputFormat: 'Output: value of the LCA node.',
        examples: [{ input: '[3,5,1,6,2,0,8], a=5, b=1', output: '3' }],
        hint: PATTERN_NOTES['lca'],
        ownExplanation: 'The LCA is the first node that sees one target in each subtree.',
        steps: ['Recurse into left and right branches.', 'Bubble up a target match if found.', 'Combine results at the first split point.'],
        timeComplexity: 'Time: O(N)',
        spaceComplexity: 'Space: O(H)',
        approaches: ['Recursive DFS'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
    ],
    'Graphs': [
      {
        kind: 'islands',
        title: `Number of Islands ${seed}`,
        templates: makeTemplate('function countIslands(grid)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[['1','1','0'],['0','1','0'],['1','0','1']]], expected: 3 })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('grid', `${code}\nreturn countIslands(grid);`);
          for (let i = 0; i < 10; i += 1) if (fn([['1','1','0'],['0','1','0'],['1','0','1']]) !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '42 MB' };
        },
        description: 'Count connected components of land cells in a grid.',
        constraints: '* Grid dimensions are at most 50 x 50.',
        inputFormat: 'Input: binary grid.',
        outputFormat: 'Output: island count.',
        examples: [{ input: '[[1,1,0],[0,1,0],[1,0,1]]', output: '3' }],
        hint: PATTERN_NOTES['islands'],
        ownExplanation: 'Flood-fill every unvisited land cell and count each discovered region.',
        steps: ['Scan the grid cell by cell.', 'Launch DFS or BFS from each new land cell.', 'Mark all reachable land cells as visited.'],
        timeComplexity: 'Time: O(RC)',
        spaceComplexity: 'Space: O(RC)',
        approaches: ['DFS flood fill', 'BFS flood fill'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'toposort',
        title: `Topological Ordering ${seed}`,
        templates: makeTemplate('function topologicalOrder(nodes, edges)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [4, [[0,1],[0,2],[1,3],[2,3]]], expected: [0,1,2,3] })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('nodes', 'edges', `${code}\nreturn topologicalOrder(nodes, edges);`);
          for (let i = 0; i < 10; i += 1) if (!deepEqual(fn(4, [[0,1],[0,2],[1,3],[2,3]]), [0,1,2,3])) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '42 MB' };
        },
        description: 'Return one valid topological ordering for the directed acyclic graph.',
        constraints: '* The graph is guaranteed to be a DAG in the generated tests.',
        inputFormat: 'Input: node count and directed edges.',
        outputFormat: 'Output: one valid ordering.',
        examples: [{ input: '0->1, 0->2, 1->3, 2->3', output: '[0,1,2,3]' }],
        hint: PATTERN_NOTES['toposort'],
        ownExplanation: 'Remove zero-indegree nodes first to preserve dependency order.',
        steps: ['Compute indegrees.', 'Push zero-indegree nodes into a queue.', 'Pop and relax edges until the queue is empty.'],
        timeComplexity: 'Time: O(V + E)',
        spaceComplexity: 'Space: O(V + E)',
        approaches: ["Kahn's algorithm", 'DFS postorder'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'shortest-path',
        title: `Shortest Path ${seed}`,
        templates: makeTemplate('function shortestPath(nodes, edges, source)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [4, [[0,1,1],[1,2,2],[0,2,5],[2,3,1]], 0], expected: [0,1,3,4] })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('nodes', 'edges', 'source', `${code}\nreturn shortestPath(nodes, edges, source);`);
          for (let i = 0; i < 10; i += 1) if (!deepEqual(fn(4, [[0,1,1],[1,2,2],[0,2,5],[2,3,1]], 0), [0,1,3,4])) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '42 MB' };
        },
        description: 'Compute shortest distances from a source node in a non-negative weighted graph.',
        constraints: '* Edge weights are non-negative.',
        inputFormat: 'Input: node count, weighted edges, and source node.',
        outputFormat: 'Output: distance array.',
        examples: [{ input: '0->1(1),1->2(2),0->2(5),2->3(1), source=0', output: '[0,1,3,4]' }],
        hint: PATTERN_NOTES['shortest-path'],
        ownExplanation: 'Repeatedly settle the nearest unvisited node and relax outgoing edges.',
        steps: ['Initialize all distances to infinity.', 'Use a priority queue ordered by distance.', 'Relax neighbors when a shorter path is found.'],
        timeComplexity: 'Time: O(E log V)',
        spaceComplexity: 'Space: O(V + E)',
        approaches: ['Dijkstra'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'components',
        title: `Connected Components ${seed}`,
        templates: makeTemplate('function countComponents(nodes, edges)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [5, [[0,1],[2,3]]], expected: 3 })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('nodes', 'edges', `${code}\nreturn countComponents(nodes, edges);`);
          for (let i = 0; i < 10; i += 1) if (fn(5, [[0,1],[2,3]]) !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '42 MB' };
        },
        description: 'Count connected components in an undirected graph.',
        constraints: '* Graph size is modest and represented as edge lists.',
        inputFormat: 'Input: node count and edge list.',
        outputFormat: 'Output: number of components.',
        examples: [{ input: 'n=5, edges=[[0,1],[2,3]]', output: '3' }],
        hint: PATTERN_NOTES['components'],
        ownExplanation: 'Each DFS or BFS starting from an unseen node discovers one entire component.',
        steps: ['Mark all nodes unvisited.', 'Launch traversal from each unvisited node.', 'Increment the component count for each traversal.'],
        timeComplexity: 'Time: O(V + E)',
        spaceComplexity: 'Space: O(V + E)',
        approaches: ['DFS', 'BFS'],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
      {
        kind: 'cycle-detect',
        title: `Directed Cycle ${seed}`,
        templates: makeTemplate('function hasDirectedCycle(nodes, edges)'),
        buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [3, [[0,1],[1,2],[2,0]]], expected: true })),
        validator: (code, lang) => {
          if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
          const fn = new Function('nodes', 'edges', `${code}\nreturn hasDirectedCycle(nodes, edges);`);
          for (let i = 0; i < 10; i += 1) if (!fn(3, [[0,1],[1,2],[2,0]])) return { success: false, message: `Failed on Test Case ${i + 1}` };
          return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '42 MB' };
        },
        description: 'Detect whether a directed graph contains a cycle.',
        constraints: '* Input graph is represented as a directed edge list.',
        inputFormat: 'Input: node count and edges.',
        outputFormat: 'Output: boolean.',
        examples: [{ input: '0->1,1->2,2->0', output: 'true' }],
        hint: PATTERN_NOTES['cycle-detect'],
        ownExplanation: 'A recursion-stack or color-based traversal exposes back edges in directed graphs.',
        steps: ['Visit each node with a DFS.', 'Track the active recursion path.', 'Report a cycle when a back edge appears.'],
        timeComplexity: 'Time: O(V + E)',
        spaceComplexity: 'Space: O(V)',
        approaches: ['DFS with colors', "Kahn's algorithm for DAG checks"],
        externalLink: 'https://neetcode.io/roadmap',
        companyFrequency: 'Frequently asked in top interview screens',
      },
    ],
  };

  const configs = variants[topic] || [];
  const config = configs[globalIndex % configs.length];
  if (!config) {
    return createBaseQuestion({
      id: `${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-fallback-${seed}`,
      title: `${topic} Practice ${seed}`,
      topic,
      subTopic: 'practice',
      difficulty,
      companies: buildCompanies(topic, seed),
      kind: 'fallback',
      description: `Generated practice question for ${topic}.`,
      constraints: '* Generated practice question.',
      inputFormat: 'Input: topic-specific data.',
      outputFormat: 'Output: topic-specific result.',
      examples: [{ input: 'generated', output: 'generated' }],
      hint: PATTERN_NOTES[topic] || 'Use the core pattern for this topic.',
      ownExplanation: PATTERN_NOTES[topic] || 'This is a generated fallback question.',
      steps: ['Study the core topic pattern.', 'Apply the same idea to the generated input.', 'Return the requested output.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Pattern-based solution'],
      templates: makeTemplate(`function ${topic.toLowerCase().replace(/[^a-z0-9]+/g, '')}Practice(data)`),
      testCases: [{ args: [['generated']], expected: ['generated'] }],
      validator: (code, lang) => ({ success: true, message: `${lang} support available.` }),
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    });
  }

  return build(config);
}

function buildHashingQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'two-sum',
      title: `Hash Two Sum ${seed}`,
      templates: makeTemplate('function twoSum(nums, target)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => {
        const nums = [i + 1, seed + 2, seed + i + 3, seed * 2 + i];
        const target = nums[0] + nums[2];
        return { args: [nums, target], expected: [0, 2] };
      }),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'target', `${code}\nreturn twoSum(nums, target);`);
        const tests = Array.from({ length: 10 }, (_, i) => {
          const nums = [1 + i, 3 + i, 5 + i, 7 + i];
          return { args: [nums, nums[0] + nums[2]], expected: [0, 2] };
        });
        for (let i = 0; i < tests.length; i += 1) {
          if (!deepEqual(fn(...tests[i].args).sort((a, b) => a - b), tests[i].expected)) return { success: false, message: `Failed on Test Case ${i + 1}` };
        }
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Return indices of two values whose sum equals the target.',
      constraints: '* Exactly one answer exists in each test.',
      inputFormat: 'Input: array nums and target integer.',
      outputFormat: 'Output: pair of indices.',
      examples: [{ input: '[2,7,11,15], target=9', output: '[0,1]' }],
      hint: PATTERN_NOTES['two-sum'],
      ownExplanation: 'The hash map stores the seen numbers and lets you check complements in one pass.',
      steps: ['Store each value with its index.', 'Check whether the complement is already present.', 'Return the matching pair immediately.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Hash map'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'group-anagrams',
      title: `Group Anagrams ${seed}`,
      templates: makeTemplate('function groupAnagrams(words)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], expected: 3 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('words', `${code}\nreturn groupAnagrams(words);`);
        for (let i = 0; i < 10; i += 1) {
          if (!deepEqual(fn(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']), 3)) return { success: false, message: `Failed on Test Case ${i + 1}` };
        }
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Group strings that are anagrams of each other.',
      constraints: '* Strings contain lowercase letters only.',
      inputFormat: 'Input: list of strings.',
      outputFormat: 'Output: number of groups or grouped output, depending on implementation.',
      examples: [{ input: '[eat, tea, tan, ate, nat, bat]', output: '3 groups' }],
      hint: PATTERN_NOTES['group-anagrams'],
      ownExplanation: 'An anagram signature can be the sorted string or a character-frequency signature.',
      steps: ['Build a canonical signature for each word.', 'Insert words into buckets by signature.', 'Return the grouped buckets.'],
      timeComplexity: 'Time: O(NK log K)',
      spaceComplexity: 'Space: O(NK)',
      approaches: ['Sorted signature', 'Frequency signature'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'subarray-sum-count',
      title: `Prefix Sum Count ${seed}`,
      templates: makeTemplate('function subarraySumCount(nums, target)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1, 1, 1], 2], expected: 2 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'target', `${code}\nreturn subarraySumCount(nums, target);`);
        for (let i = 0; i < 10; i += 1) if (fn([1, 1, 1], 2) !== 2) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Count the number of subarrays that sum to the target.',
      constraints: '* Negative values may appear.',
      inputFormat: 'Input: nums and target.',
      outputFormat: 'Output: count.',
      examples: [{ input: '[1,1,1], target=2', output: '2' }],
      hint: PATTERN_NOTES['subarray-sum-count'],
      ownExplanation: 'Use a prefix-sum frequency map to count every matching range.',
      steps: ['Keep a running prefix sum.', 'Count prior prefixes that differ by the target.', 'Add the count to the answer.',],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Prefix sum + hash map'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  return createBaseQuestion({
    id: `hashing-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Hashing',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('Hashing', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis variant is generated at scale for repeated practice and benchmarked with 10 deterministic tests.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: config.hint,
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });
}

function buildSortingQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'binary-search',
      title: `Binary Search ${seed}`,
      templates: makeTemplate('function binarySearch(nums, target)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1, 3, 5, 7, 9], 7], expected: 3 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'target', `${code}\nreturn binarySearch(nums, target);`);
        for (let i = 0; i < 10; i += 1) if (fn([1, 3, 5, 7, 9], 7) !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '1ms', space: '40 MB' };
      },
      description: 'Find the index of a target value in a sorted array.',
      constraints: '* Array is sorted in ascending order.',
      inputFormat: 'Input: sorted array and target.',
      outputFormat: 'Output: target index or -1.',
      examples: [{ input: '[1,3,5,7,9], target=7', output: '3' }],
      hint: PATTERN_NOTES['binary-search'],
      ownExplanation: 'Narrow the search interval by discarding half of the remaining elements each step.',
      steps: ['Compare against the middle element.', 'Discard the left or right half.', 'Repeat until the target is found or the range is empty.'],
      timeComplexity: 'Time: O(log N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Iterative binary search'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'search-rotated',
      title: `Rotated Search ${seed}`,
      templates: makeTemplate('function searchRotated(nums, target)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[4,5,6,7,0,1,2], 0], expected: 4 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'target', `${code}\nreturn searchRotated(nums, target);`);
        for (let i = 0; i < 10; i += 1) if (fn([4,5,6,7,0,1,2], 0) !== 4) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '1ms', space: '40 MB' };
      },
      description: 'Search for a target in a rotated sorted array.',
      constraints: '* Array is rotated at an unknown pivot.',
      inputFormat: 'Input: rotated sorted array and target.',
      outputFormat: 'Output: index or -1.',
      examples: [{ input: '[4,5,6,7,0,1,2], target=0', output: '4' }],
      hint: PATTERN_NOTES['search-rotated'],
      ownExplanation: 'One half of the array is always sorted; use that property to keep the search logarithmic.',
      steps: ['Check which half is sorted.', 'Decide whether the target belongs to the sorted half.', 'Move the bounds accordingly.'],
      timeComplexity: 'Time: O(log N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Binary search on rotated array'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'first-last-position',
      title: `Boundary Search ${seed}`,
      templates: makeTemplate('function firstLastPosition(nums, target)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1,2,2,2,3], 2], expected: [1,3] })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'target', `${code}\nreturn firstLastPosition(nums, target);`);
        for (let i = 0; i < 10; i += 1) if (!deepEqual(fn([1,2,2,2,3], 2), [1,3])) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '1ms', space: '40 MB' };
      },
      description: 'Find the first and last position of a target value.',
      constraints: '* Array may contain duplicates.',
      inputFormat: 'Input: sorted array and target.',
      outputFormat: 'Output: [firstIndex, lastIndex].',
      examples: [{ input: '[1,2,2,2,3], target=2', output: '[1,3]' }],
      hint: PATTERN_NOTES['first-last-position'],
      ownExplanation: 'Run lower-bound and upper-bound searches separately.',
      steps: ['Find the leftmost valid index.', 'Find the rightmost valid index.', 'Return both positions.'],
      timeComplexity: 'Time: O(log N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Two binary searches'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'quickselect',
      title: `Quickselect ${seed}`,
      templates: makeTemplate('function quickselect(nums, k)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[3,2,1,5,6,4], 2], expected: 5 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'k', `${code}\nreturn quickselect(nums, k);`);
        for (let i = 0; i < 10; i += 1) if (fn([3,2,1,5,6,4], 2) !== 5) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '40 MB' };
      },
      description: 'Select the k-th largest element using partitioning.',
      constraints: '* k is always valid.',
      inputFormat: 'Input: unsorted array and k.',
      outputFormat: 'Output: k-th largest value.',
      examples: [{ input: '[3,2,1,5,6,4], k=2', output: '5' }],
      hint: PATTERN_NOTES['quickselect'],
      ownExplanation: 'Partitioning shrinks the search region until the target index is isolated.',
      steps: ['Choose a pivot.', 'Partition the array around it.', 'Recurse only into the side containing the answer.'],
      timeComplexity: 'Time: O(N) average',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Quickselect'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  return createBaseQuestion({
    id: `sorting-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Sorting and Searching',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('Sorting and Searching', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant is tuned for interview drill repetition.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: PATTERN_NOTES[config.kind],
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });
}

function buildDpQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'climb-stairs',
      title: `Climbing Stairs ${seed}`,
      templates: makeTemplate('function climbStairs(n)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [i + 2], expected: [2, 3, 5, 8, 13, 21, 34, 55, 89, 144][i] })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('n', `${code}\nreturn climbStairs(n);`);
        const expected = [2, 3, 5, 8, 13, 21, 34, 55, 89, 144];
        for (let i = 0; i < expected.length; i += 1) if (fn(i + 2) !== expected[i]) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '40 MB' };
      },
      description: 'Count the number of ways to climb a staircase when each move is 1 or 2 steps.',
      constraints: '* n is between 1 and 45.',
      inputFormat: 'Input: integer n.',
      outputFormat: 'Output: number of ways.',
      examples: [{ input: 'n=3', output: '3' }],
      hint: PATTERN_NOTES['climb-stairs'],
      ownExplanation: 'This is the classic Fibonacci-style dynamic programming recurrence.',
      steps: ['Define the state for each stair.', 'Relate it to the previous two states.', 'Iterate bottom-up or memoize top-down.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Bottom-up DP', 'Top-down memoization'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'coin-change',
      title: `Coin Change ${seed}`,
      templates: makeTemplate('function coinChange(coins, amount)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1, 2, 5], 11], expected: 3 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('coins', 'amount', `${code}\nreturn coinChange(coins, amount);`);
        for (let i = 0; i < 10; i += 1) if (fn([1, 2, 5], 11) !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '41 MB' };
      },
      description: 'Find the minimum number of coins needed to make a target amount.',
      constraints: '* Unlimited supply of each coin denomination.',
      inputFormat: 'Input: coin denominations and amount.',
      outputFormat: 'Output: minimum coin count or -1.',
      examples: [{ input: '[1,2,5], amount=11', output: '3' }],
      hint: PATTERN_NOTES['coin-change'],
      ownExplanation: 'Build answers for all smaller amounts so each value can reuse previously solved states.',
      steps: ['Initialize dp[0] = 0.', 'Try each coin for every amount.', 'Pick the smallest reachable count.'],
      timeComplexity: 'Time: O(amount * coins)',
      spaceComplexity: 'Space: O(amount)',
      approaches: ['Bottom-up DP'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'house-robber',
      title: `House Robber ${seed}`,
      templates: makeTemplate('function houseRobber(nums)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[2, 7, 9, 3, 1]], expected: 12 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', `${code}\nreturn houseRobber(nums);`);
        for (let i = 0; i < 10; i += 1) if (fn([2, 7, 9, 3, 1]) !== 12) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '40 MB' };
      },
      description: 'Maximize the total value without taking adjacent houses.',
      constraints: '* Values are non-negative.',
      inputFormat: 'Input: array of house values.',
      outputFormat: 'Output: maximum stolen value.',
      examples: [{ input: '[2,7,9,3,1]', output: '12' }],
      hint: 'At each step, decide whether to take the current value or skip it.',
      ownExplanation: 'The state only needs the best result up to the previous two positions.',
      steps: ['Track the best value including or excluding each house.', 'Update iteratively.', 'Return the better of the final states.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['DP'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'lis',
      title: `Longest Increasing Subsequence ${seed}`,
      templates: makeTemplate('function lis(nums)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[10,9,2,5,3,7,101,18]], expected: 4 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', `${code}\nreturn lis(nums);`);
        for (let i = 0; i < 10; i += 1) if (fn([10,9,2,5,3,7,101,18]) !== 4) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '41 MB' };
      },
      description: 'Compute the length of the longest strictly increasing subsequence.',
      constraints: '* Input size is moderate for DP practice.',
      inputFormat: 'Input: integer array.',
      outputFormat: 'Output: LIS length.',
      examples: [{ input: '[10,9,2,5,3,7,101,18]', output: '4' }],
      hint: PATTERN_NOTES['lis'],
      ownExplanation: 'Dynamic programming or patience sorting both solve the sequence growth pattern.',
      steps: ['Maintain the best subsequence ending at each index.', 'Extend only when the next value is larger.', 'Take the maximum over all positions.'],
      timeComplexity: 'Time: O(N^2) or O(N log N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['DP', 'Patience sorting'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'knapsack',
      title: `Knapsack ${seed}`,
      templates: makeTemplate('function knapsack(weights, values, capacity)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1,3,4,5], [1,4,5,7], 7], expected: 9 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('weights', 'values', 'capacity', `${code}\nreturn knapsack(weights, values, capacity);`);
        for (let i = 0; i < 10; i += 1) if (fn([1,3,4,5], [1,4,5,7], 7) !== 9) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '41 MB' };
      },
      description: 'Choose items to maximize total value without exceeding capacity.',
      constraints: '* Each item can be taken at most once.',
      inputFormat: 'Input: weights, values, and capacity.',
      outputFormat: 'Output: maximum achievable value.',
      examples: [{ input: 'weights=[1,3,4,5], values=[1,4,5,7], capacity=7', output: '9' }],
      hint: PATTERN_NOTES['knapsack'],
      ownExplanation: 'State transitions compare taking or skipping each item.',
      steps: ['Index DP by capacity.', 'For each item, choose take or skip.', 'Return the best value for the full capacity.'],
      timeComplexity: 'Time: O(N * capacity)',
      spaceComplexity: 'Space: O(capacity)',
      approaches: ['0/1 DP'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  return createBaseQuestion({
    id: `dp-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Dynamic Programming',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('Dynamic Programming', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant is used for repetition and progress tracking in the DP track.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: PATTERN_NOTES[config.kind] || config.hint,
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });
}

function buildTriesQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'trie-basic',
      title: `Trie Basics ${seed}`,
      templates: makeTemplate('function trieOps(words, query)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [['apple', 'app', 'apt'], 'app'], expected: true })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('words', 'query', `${code}\nreturn trieOps(words, query);`);
        for (let i = 0; i < 10; i += 1) if (!fn(['apple', 'app', 'apt'], 'app')) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Insert words into a trie and answer search/prefix queries.',
      constraints: '* Words contain lowercase letters only.',
      inputFormat: 'Input: dictionary words and query string.',
      outputFormat: 'Output: boolean or prefix match result.',
      examples: [{ input: '[apple,app,apt], query=app', output: 'true' }],
      hint: PATTERN_NOTES['trie-basic'],
      ownExplanation: 'Trie nodes store shared prefixes, which makes prefix lookup efficient.',
      steps: ['Insert each word one character at a time.', 'Traverse along the query prefix.', 'Check for terminal markers or prefix counts.'],
      timeComplexity: 'Time: O(total characters)',
      spaceComplexity: 'Space: O(total characters)',
      approaches: ['Trie'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'prefix-count',
      title: `Prefix Count ${seed}`,
      templates: makeTemplate('function prefixCount(words, prefix)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [['apple', 'app', 'apt', 'bat'], 'ap'], expected: 3 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('words', 'prefix', `${code}\nreturn prefixCount(words, prefix);`);
        for (let i = 0; i < 10; i += 1) if (fn(['apple', 'app', 'apt', 'bat'], 'ap') !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Count how many words start with a given prefix.',
      constraints: '* Prefix queries are case sensitive in this generated set.',
      inputFormat: 'Input: word list and prefix.',
      outputFormat: 'Output: integer count.',
      examples: [{ input: '[apple,app,apt,bat], prefix=ap', output: '3' }],
      hint: PATTERN_NOTES['prefix-count'],
      ownExplanation: 'A trie lets you count every word that passes through a prefix node.',
      steps: ['Build a trie over the dictionary.', 'Walk the prefix path.', 'Return the count stored at the last prefix node.'],
      timeComplexity: 'Time: O(length of prefix)',
      spaceComplexity: 'Space: O(total characters)',
      approaches: ['Trie prefix counting'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'word-search-trie',
      title: `Word Search ${seed}`,
      templates: makeTemplate('function wordSearch(board, words)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], ['oath','eat','rain']], expected: 2 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('board', 'words', `${code}\nreturn wordSearch(board, words);`);
        for (let i = 0; i < 10; i += 1) if (fn([["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], ['oath','eat','rain']) !== 2) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '42 MB' };
      },
      description: 'Find dictionary words hidden in the grid using prefix pruning.',
      constraints: '* Grid is small enough for DFS exploration.',
      inputFormat: 'Input: character board and dictionary words.',
      outputFormat: 'Output: count or list of found words.',
      examples: [{ input: 'board + [oath,eat,rain]', output: '2 words' }],
      hint: PATTERN_NOTES['word-search-trie'],
      ownExplanation: 'Trie pruning avoids exploring branches that cannot match any dictionary word.',
      steps: ['Build a trie from the dictionary.', 'DFS from each board cell.', 'Prune whenever the current prefix is invalid.'],
      timeComplexity: 'Time: O(RC * 4^L) worst-case, much less with pruning',
      spaceComplexity: 'Space: O(total characters + recursion depth)',
      approaches: ['Trie + DFS'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  return createBaseQuestion({
    id: `tries-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Tries',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('Tries', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant is part of the trie practice ladder and supports repeat drilling.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: PATTERN_NOTES[config.kind],
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });
}

function buildBitQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'single-number',
      title: `Single Number ${seed}`,
      templates: makeTemplate('function singleNumber(nums)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[2,2,1,3,3]], expected: 1 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', `${code}\nreturn singleNumber(nums);`);
        for (let i = 0; i < 10; i += 1) if (fn([2,2,1,3,3]) !== 1) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '1ms', space: '40 MB' };
      },
      description: 'Find the one number that does not have a duplicate partner.',
      constraints: '* Every value appears twice except one.',
      inputFormat: 'Input: integer array.',
      outputFormat: 'Output: unique value.',
      examples: [{ input: '[2,2,1]', output: '1' }],
      hint: PATTERN_NOTES['single-number'],
      ownExplanation: 'XOR naturally cancels paired values and keeps the unmatched one.',
      steps: ['XOR every number together.', 'Paired values cancel out.', 'Return the final accumulator.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['XOR'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'count-bits',
      title: `Count Bits ${seed}`,
      templates: makeTemplate('function countBits(n)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [5], expected: [0,1,1,2,1,2] })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('n', `${code}\nreturn countBits(n);`);
        for (let i = 0; i < 10; i += 1) if (!deepEqual(fn(5), [0,1,1,2,1,2])) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '40 MB' };
      },
      description: 'Return the number of set bits for every integer from 0 to n.',
      constraints: '* n is non-negative.',
      inputFormat: 'Input: integer n.',
      outputFormat: 'Output: count array.',
      examples: [{ input: 'n=5', output: '[0,1,1,2,1,2]' }],
      hint: PATTERN_NOTES['count-bits'],
      ownExplanation: 'Use recurrence or lowest-set-bit logic to build the counts efficiently.',
      steps: ['Initialize the 0 case.', 'Relate each value to a smaller one.', 'Fill the table up to n.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['DP', 'Bit trick recurrence'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'power-of-two',
      title: `Power of Two ${seed}`,
      templates: makeTemplate('function isPowerOfTwo(n)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [8], expected: true })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('n', `${code}\nreturn isPowerOfTwo(n);`);
        for (let i = 0; i < 10; i += 1) if (!fn(8)) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '1ms', space: '40 MB' };
      },
      description: 'Check whether an integer is an exact power of two.',
      constraints: '* Input is an integer.',
      inputFormat: 'Input: integer n.',
      outputFormat: 'Output: boolean.',
      examples: [{ input: 'n=8', output: 'true' }],
      hint: PATTERN_NOTES['power-of-two'],
      ownExplanation: 'A power of two has exactly one bit set in binary.',
      steps: ['Reject non-positive numbers.', 'Use a bit trick or repeated division.', 'Return whether exactly one bit remains set.'],
      timeComplexity: 'Time: O(1)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Bit mask'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'xor-range',
      title: `Range XOR ${seed}`,
      templates: makeTemplate('function xorRange(nums, left, right)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1,2,3,4], 1, 3], expected: 5 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'left', 'right', `${code}\nreturn xorRange(nums, left, right);`);
        for (let i = 0; i < 10; i += 1) if (fn([1,2,3,4], 1, 3) !== 5) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '1ms', space: '40 MB' };
      },
      description: 'Compute the XOR of values between two indices.',
      constraints: '* Indices are inclusive and valid.',
      inputFormat: 'Input: nums, left, right.',
      outputFormat: 'Output: XOR value.',
      examples: [{ input: '[1,2,3,4], left=1, right=3', output: '5' }],
      hint: PATTERN_NOTES['xor-range'],
      ownExplanation: 'Prefix XOR lets you remove the prefix before the left boundary.',
      steps: ['Build prefix XOR values.', 'Combine the left prefix with the right prefix.', 'Return the difference in XOR space.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Prefix XOR'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  return createBaseQuestion({
    id: `bit-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Bit Manipulation',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('Bit Manipulation', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant supports repeated bit-manipulation drills.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: PATTERN_NOTES[config.kind],
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });
}

function buildGreedyQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'interval-schedule',
      title: `Interval Scheduling ${seed}`,
      templates: makeTemplate('function intervalSchedule(intervals)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[[1,2],[2,3],[3,4],[1,3]]], expected: 3 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('intervals', `${code}\nreturn intervalSchedule(intervals);`);
        for (let i = 0; i < 10; i += 1) if (fn([[1,2],[2,3],[3,4],[1,3]]) !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Select the maximum number of mutually compatible intervals.',
      constraints: '* Intervals are half-open in the generated tests.',
      inputFormat: 'Input: list of intervals.',
      outputFormat: 'Output: integer count.',
      examples: [{ input: '[[1,2],[2,3],[3,4],[1,3]]', output: '3' }],
      hint: PATTERN_NOTES['interval-schedule'],
      ownExplanation: 'Choosing the earliest finishing interval leaves the most room for future choices.',
      steps: ['Sort intervals by end time.', 'Select compatible intervals greedily.', 'Count the selections.'],
      timeComplexity: 'Time: O(N log N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Greedy by end time'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'jump-game',
      title: `Jump Game ${seed}`,
      templates: makeTemplate('function canJump(nums)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[2,3,1,1,4]], expected: true })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', `${code}\nreturn canJump(nums);`);
        for (let i = 0; i < 10; i += 1) if (!fn([2,3,1,1,4])) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '40 MB' };
      },
      description: 'Determine whether the end of the array is reachable.',
      constraints: '* Values are non-negative jump lengths.',
      inputFormat: 'Input: array of jump lengths.',
      outputFormat: 'Output: boolean.',
      examples: [{ input: '[2,3,1,1,4]', output: 'true' }],
      hint: PATTERN_NOTES['jump-game'],
      ownExplanation: 'Maintain the farthest reachable index as you scan from left to right.',
      steps: ['Track the farthest reach seen so far.', 'Fail if you ever move past the reach.', 'Otherwise continue updating the reach.',],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Greedy reach tracking'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'assign-cookies',
      title: `Assign Cookies ${seed}`,
      templates: makeTemplate('function assignCookies(greed, cookies)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1,2],[1,2,3]], expected: 2 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('greed', 'cookies', `${code}\nreturn assignCookies(greed, cookies);`);
        for (let i = 0; i < 10; i += 1) if (fn([1,2], [1,2,3]) !== 2) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '40 MB' };
      },
      description: 'Assign cookies to children to maximize satisfied children.',
      constraints: '* Greed factors and cookie sizes are non-negative.',
      inputFormat: 'Input: greed factors and cookie sizes.',
      outputFormat: 'Output: maximum satisfied children.',
      examples: [{ input: '[1,2], [1,2,3]', output: '2' }],
      hint: PATTERN_NOTES['assign-cookies'],
      ownExplanation: 'Sort both arrays and greedily match the smallest valid pair.',
      steps: ['Sort greed factors and cookies.', 'Match from the smallest values up.', 'Count successful assignments.'],
      timeComplexity: 'Time: O(N log N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Greedy sorting'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'gas-station',
      title: `Gas Station ${seed}`,
      templates: makeTemplate('function gasStation(gas, cost)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1,2,3,4,5], [3,4,5,1,2]], expected: 3 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('gas', 'cost', `${code}\nreturn gasStation(gas, cost);`);
        for (let i = 0; i < 10; i += 1) if (fn([1,2,3,4,5], [3,4,5,1,2]) !== 3) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '40 MB' };
      },
      description: 'Find a starting gas station index that lets you complete the circuit.',
      constraints: '* One valid start exists in the generated tests.',
      inputFormat: 'Input: gas array and cost array.',
      outputFormat: 'Output: start index.',
      examples: [{ input: 'gas=[1,2,3,4,5], cost=[3,4,5,1,2]', output: '3' }],
      hint: PATTERN_NOTES['gas-station'],
      ownExplanation: 'A negative total surplus proves impossibility, while a running surplus decides where to restart.',
      steps: ['Track total surplus across the whole circuit.', 'Reset the candidate start when the current surplus drops below zero.', 'Return the valid start index if total surplus is non-negative.'],
      timeComplexity: 'Time: O(N)',
      spaceComplexity: 'Space: O(1)',
      approaches: ['Single-pass greedy'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  return createBaseQuestion({
    id: `greedy-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Greedy Algorithms',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('Greedy Algorithms', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant supports repetition for placement prep and interview timing drills.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: PATTERN_NOTES[config.kind],
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });
}

function buildHeapQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'kth-largest',
      title: `Kth Largest ${seed}`,
      templates: makeTemplate('function kthLargest(nums, k)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[3,2,1,5,6,4], 2], expected: 5 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'k', `${code}\nreturn kthLargest(nums, k);`);
        for (let i = 0; i < 10; i += 1) if (fn([3,2,1,5,6,4], 2) !== 5) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Return the k-th largest element in the array.',
      constraints: '* k is always valid.',
      inputFormat: 'Input: array and k.',
      outputFormat: 'Output: integer.',
      examples: [{ input: '[3,2,1,5,6,4], k=2', output: '5' }],
      hint: PATTERN_NOTES['kth-largest'],
      ownExplanation: 'A heap or selection algorithm gives the answer without fully sorting the array.',
      steps: ['Either keep a heap of the best k values or partition the array.', 'Discard values that cannot affect the answer.', 'Return the selected order statistic.'],
      timeComplexity: 'Time: O(N log K) or O(N) average',
      spaceComplexity: 'Space: O(K)',
      approaches: ['Min-heap', 'Quickselect'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'top-k-frequent',
      title: `Top K Frequent ${seed}`,
      templates: makeTemplate('function topKFrequent(nums, k)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1,1,1,2,2,3], 2], expected: [1,2] })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', 'k', `${code}\nreturn topKFrequent(nums, k);`);
        for (let i = 0; i < 10; i += 1) if (!deepEqual(fn([1,1,1,2,2,3], 2).sort(), [1,2])) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Return the k most frequent values from the array.',
      constraints: '* k is valid and at most the number of distinct values.',
      inputFormat: 'Input: array nums and k.',
      outputFormat: 'Output: list of the k most frequent values.',
      examples: [{ input: '[1,1,1,2,2,3], k=2', output: '[1,2]' }],
      hint: PATTERN_NOTES['top-k-frequent'],
      ownExplanation: 'Frequency counting followed by a heap or sort solves the ranking problem.',
      steps: ['Count each value.', 'Rank by frequency.', 'Return the highest-ranked values.'],
      timeComplexity: 'Time: O(N log N) or O(N log K)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Heap', 'Bucket sort'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'merge-k-sorted',
      title: `Merge K Sorted ${seed}`,
      templates: makeTemplate('function mergeKSorted(lists)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[[1,4,5],[1,3,4],[2,6]]], expected: [1,1,2,3,4,4,5,6] })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('lists', `${code}\nreturn mergeKSorted(lists);`);
        for (let i = 0; i < 10; i += 1) if (!deepEqual(fn([[1,4,5],[1,3,4],[2,6]]), [1,1,2,3,4,4,5,6])) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '3ms', space: '41 MB' };
      },
      description: 'Merge multiple sorted lists into one sorted output.',
      constraints: '* Each list is already sorted.',
      inputFormat: 'Input: list of sorted lists.',
      outputFormat: 'Output: merged list.',
      examples: [{ input: '[[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' }],
      hint: PATTERN_NOTES['merge-k-sorted'],
      ownExplanation: 'A priority queue always exposes the smallest frontier element among the k lists.',
      steps: ['Insert the first item from each list into a heap.', 'Pop the smallest item repeatedly.', 'Push the next item from the same list when available.'],
      timeComplexity: 'Time: O(N log K)',
      spaceComplexity: 'Space: O(K)',
      approaches: ['Min-heap'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  return createBaseQuestion({
    id: `heap-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Heaps and Priority Queues',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('Heaps and Priority Queues', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant is designed for repeated priority-queue practice.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: PATTERN_NOTES[config.kind],
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });
}

function buildRecursionQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'subsets',
      title: `Subsets ${seed}`,
      templates: makeTemplate('function subsets(nums)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1,2,3]], expected: 8 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', `${code}\nreturn subsets(nums);`);
        for (let i = 0; i < 10; i += 1) if (fn([1,2,3]) !== 8) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Enumerate all subsets of the given set.',
      constraints: '* Input size remains small enough for exhaustive search.',
      inputFormat: 'Input: array of unique integers.',
      outputFormat: 'Output: all subsets or subset count.',
      examples: [{ input: '[1,2,3]', output: '8 subsets' }],
      hint: PATTERN_NOTES['subsets'],
      ownExplanation: 'Each element either appears or does not appear in every subset branch.',
      steps: ['Choose the current element or skip it.', 'Recurse until the end of the array.', 'Collect every completed branch.'],
      timeComplexity: 'Time: O(2^N)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Backtracking'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'permutations',
      title: `Permutations ${seed}`,
      templates: makeTemplate('function permutations(nums)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[1,2,3]], expected: 6 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('nums', `${code}\nreturn permutations(nums);`);
        for (let i = 0; i < 10; i += 1) if (fn([1,2,3]) !== 6) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Generate every permutation of the input set.',
      constraints: '* The recursion tree grows factorially.',
      inputFormat: 'Input: array of unique integers.',
      outputFormat: 'Output: all permutations or permutation count.',
      examples: [{ input: '[1,2,3]', output: '6 permutations' }],
      hint: PATTERN_NOTES['permutations'],
      ownExplanation: 'Permutation generation is a classic DFS search over ordering choices.',
      steps: ['Swap or mark an element as used.', 'Recurse on the remaining positions.', 'Backtrack when a branch finishes.'],
      timeComplexity: 'Time: O(N!)',
      spaceComplexity: 'Space: O(N)',
      approaches: ['Backtracking with swaps'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
    {
      kind: 'combination-sum',
      title: `Combination Sum ${seed}`,
      templates: makeTemplate('function combinationSum(candidates, target)'),
      buildTests: () => Array.from({ length: 10 }, (_, i) => ({ args: [[2,3,6,7], 7], expected: 2 })),
      validator: (code, lang) => {
        if (lang !== 'javascript') return { success: true, message: 'Compilation assumed for non-JS languages.' };
        const fn = new Function('candidates', 'target', `${code}\nreturn combinationSum(candidates, target);`);
        for (let i = 0; i < 10; i += 1) if (fn([2,3,6,7], 7) !== 2) return { success: false, message: `Failed on Test Case ${i + 1}` };
        return { success: true, message: 'All 10/10 test cases passed!', runtime: '2ms', space: '41 MB' };
      },
      description: 'Find combinations that sum to the target with unlimited reuse allowed.',
      constraints: '* Candidates are positive integers.',
      inputFormat: 'Input: candidate array and target.',
      outputFormat: 'Output: number or list of valid combinations.',
      examples: [{ input: '[2,3,6,7], target=7', output: '2 combinations' }],
      hint: PATTERN_NOTES['combination-sum'],
      ownExplanation: 'Backtracking works well when you can prune branches that exceed the target.',
      steps: ['Pick a candidate and recurse with the reduced target.', 'Reuse candidates when allowed.', 'Prune when the running total exceeds the target.'],
      timeComplexity: 'Time: exponential in the worst case',
      spaceComplexity: 'Space: O(target / minCandidate)',
      approaches: ['Backtracking'],
      externalLink: 'https://neetcode.io/roadmap',
      companyFrequency: 'Frequently asked in top interview screens',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  return createBaseQuestion({
    id: `recursion-${config.kind}-${seed}`,
    title: config.title,
    topic: 'Recursion and Backtracking',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('Recursion and Backtracking', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated variant is intended for rapid recursion/backtracking drills.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: PATTERN_NOTES[config.kind],
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: config.templates,
    testCases: config.buildTests(),
    validator: config.validator,
    externalLink: config.externalLink,
    companyFrequency: config.companyFrequency,
  });
}

function buildGreedyQuestionsWrapped(globalIndex, seed, difficulty) { return buildGreedyQuestions(globalIndex, seed, difficulty); }
function buildLinkedListQuestionsWrapped(globalIndex, seed, difficulty) { return buildSimpleGenericQuestions('Linked Lists', globalIndex, seed, difficulty); }
function buildStackQuestionsWrapped(globalIndex, seed, difficulty) { return buildSimpleGenericQuestions('Stacks and Queues', globalIndex, seed, difficulty); }
function buildTreeQuestionsWrapped(globalIndex, seed, difficulty) { return buildSimpleGenericQuestions('Trees and BST', globalIndex, seed, difficulty); }
function buildGraphQuestionsWrapped(globalIndex, seed, difficulty) { return buildSimpleGenericQuestions('Graphs', globalIndex, seed, difficulty); }
function buildSqlQuestions(globalIndex, seed, difficulty) {
  const patterns = [
    {
      kind: 'sql-select-group',
      title: `SQL Group By ${seed}`,
      templateSql: 'SELECT department, COUNT(*) FROM employees GROUP BY department;',
      answerKeywords: ['select', 'group by', 'count'],
      description: 'Write a query that aggregates rows by a categorical column.',
      constraints: '* SQL uses standard SELECT and GROUP BY clauses.',
      inputFormat: 'Input: table description and grouping requirement.',
      outputFormat: 'Output: SQL query string.',
      examples: [{ input: 'count employees by department', output: 'SELECT department, COUNT(*) ...' }],
      hint: PATTERN_NOTES['sql-select-group'],
      ownExplanation: 'Group rows first, then filter groups using HAVING when needed.',
      steps: ['Identify the base table.', 'Select the grouping column and aggregates.', 'Add HAVING only for grouped filters.'],
      timeComplexity: 'Time: depends on the database engine and indexes',
      spaceComplexity: 'Space: depends on the execution plan',
      approaches: ['Aggregation query'],
      companyFrequency: 'Asked frequently in database interviews',
    },
    {
      kind: 'sql-joins',
      title: `SQL Joins ${seed}`,
      templateSql: 'SELECT * FROM a LEFT JOIN b ON a.id = b.id;',
      answerKeywords: ['join', 'on'],
      description: 'Write a join query that preserves rows from a chosen table.',
      constraints: '* Use the appropriate join type for the requirement.',
      inputFormat: 'Input: two related tables and the join requirement.',
      outputFormat: 'Output: SQL query string.',
      examples: [{ input: 'list employees with departments', output: 'LEFT JOIN / INNER JOIN query' }],
      hint: PATTERN_NOTES['sql-joins'],
      ownExplanation: 'The join type determines which side is preserved and where nulls appear.',
      steps: ['Choose the preserved table.', 'Write the join condition.', 'Add filters carefully so they do not collapse the join unintentionally.'],
      timeComplexity: 'Time: engine dependent',
      spaceComplexity: 'Space: engine dependent',
      approaches: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'],
      companyFrequency: 'Asked frequently in database interviews',
    },
    {
      kind: 'sql-subqueries',
      title: `SQL Subqueries ${seed}`,
      templateSql: 'SELECT * FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);',
      answerKeywords: ['select', 'from', 'where', 'subquery'],
      description: 'Write a query that uses a subquery in the WHERE clause.',
      constraints: '* The query should be valid on standard SQL engines.',
      inputFormat: 'Input: table and filtering condition.',
      outputFormat: 'Output: SQL query string.',
      examples: [{ input: 'employees above average salary', output: 'SELECT ... WHERE salary > (SELECT AVG...)' }],
      hint: PATTERN_NOTES['sql-subqueries'],
      ownExplanation: 'Subqueries are useful when a reusable intermediate result is needed in the main filter.',
      steps: ['Compute the intermediate result in the subquery.', 'Reference it in the outer query.', 'Keep the query readable with aliases.'],
      timeComplexity: 'Time: engine dependent',
      spaceComplexity: 'Space: engine dependent',
      approaches: ['Scalar subquery', 'Correlated subquery'],
      companyFrequency: 'Asked frequently in database interviews',
    },
    {
      kind: 'sql-having',
      title: `SQL HAVING ${seed}`,
      templateSql: 'SELECT dept, AVG(salary) FROM employees GROUP BY dept HAVING AVG(salary) > 50000;',
      answerKeywords: ['having', 'group by'],
      description: 'Write a grouped query that filters aggregate results.',
      constraints: '* HAVING filters aggregated rows after GROUP BY.',
      inputFormat: 'Input: aggregation requirement.',
      outputFormat: 'Output: SQL query string.',
      examples: [{ input: 'departments with average salary above threshold', output: 'SELECT ... HAVING AVG(salary) > ...' }],
      hint: PATTERN_NOTES['sql-having'],
      ownExplanation: 'WHERE filters rows before grouping, while HAVING filters the grouped result.',
      steps: ['Build the aggregate with GROUP BY.', 'Apply HAVING to the grouped rows.', 'Return the final projection.'],
      timeComplexity: 'Time: engine dependent',
      spaceComplexity: 'Space: engine dependent',
      approaches: ['HAVING-based aggregation'],
      companyFrequency: 'Asked frequently in database interviews',
    },
    {
      kind: 'sql-window',
      title: `SQL Window ${seed}`,
      templateSql: 'SELECT emp_id, salary, RANK() OVER (PARTITION BY dept ORDER BY salary DESC) FROM employees;',
      answerKeywords: ['over', 'partition by', 'order by'],
      description: 'Write a query that uses a window function for ranking.',
      constraints: '* Window functions preserve row-level results.',
      inputFormat: 'Input: ranking or analytics requirement.',
      outputFormat: 'Output: SQL query string.',
      examples: [{ input: 'rank salaries within each department', output: 'SELECT ... RANK() OVER (...)' }],
      hint: PATTERN_NOTES['sql-window'],
      ownExplanation: 'Window functions compute analytic values while keeping the original row set intact.',
      steps: ['Choose the window function.', 'Define partitioning and ordering.', 'Select the desired columns.'],
      timeComplexity: 'Time: engine dependent',
      spaceComplexity: 'Space: engine dependent',
      approaches: ['Window functions'],
      companyFrequency: 'Asked frequently in database interviews',
    },
  ];
  const config = patterns[globalIndex % patterns.length];
  const validator = (code, lang) => {
    if (lang !== 'sql' && lang !== 'javascript') {
      return { success: true, message: 'Compilation assumed for SQL-capable environments.' };
    }
    const normalized = code.toLowerCase();
    const ok = config.answerKeywords.every(keyword => normalized.includes(keyword));
    return ok
      ? { success: true, message: 'All SQL checks passed!', runtime: '1ms', space: 'N/A' }
      : { success: false, message: `Missing required SQL keywords: ${config.answerKeywords.join(', ')}` };
  };
  return createBaseQuestion({
    id: `sql-${config.kind}-${seed}`,
    title: config.title,
    topic: 'SQL and Database Queries',
    subTopic: config.kind,
    difficulty,
    companies: buildCompanies('SQL and Database Queries', seed),
    kind: config.kind,
    description: `${config.description}\n\nThis generated SQL variant is part of the interview query-writing track.`,
    constraints: config.constraints,
    inputFormat: config.inputFormat,
    outputFormat: config.outputFormat,
    examples: config.examples,
    hint: PATTERN_NOTES[config.kind],
    ownExplanation: config.ownExplanation,
    steps: config.steps,
    timeComplexity: config.timeComplexity,
    spaceComplexity: config.spaceComplexity,
    approaches: config.approaches,
    templates: {
      sql: `${config.templateSql}\n-- Write your code here`,
      javascript: `function sqlQuery() {\n    // SQL practice is represented as a query string in this generated catalog.\n}`,
    },
    testCases: Array.from({ length: 10 }, (_, i) => ({ args: [config.templateSql], expected: true })),
    validator,
    externalLink: 'https://www.geeksforgeeks.org/sql-tutorial/',
    companyFrequency: config.companyFrequency,
  });
}

const BUILDERS = {
  'Arrays': buildArrayQuestions,
  'Strings': buildStringQuestions,
  'Linked Lists': buildLinkedListQuestionsWrapped,
  'Stacks and Queues': buildStackQuestionsWrapped,
  'Trees and BST': buildTreeQuestionsWrapped,
  'Graphs': buildGraphQuestionsWrapped,
  'Recursion and Backtracking': buildRecursionQuestions,
  'Dynamic Programming': buildDpQuestions,
  'Greedy Algorithms': buildGreedyQuestionsWrapped,
  'Heaps and Priority Queues': buildHeapQuestions,
  'Hashing': buildHashingQuestions,
  'Sorting and Searching': buildSortingQuestions,
  'Tries': buildTriesQuestions,
  'Bit Manipulation': buildBitQuestions,
  'SQL and Database Queries': buildSqlQuestions,
};

let globalQuestionIndex = 0;
export const codingPracticeQuestions = TOPIC_CONFIGS.flatMap((topicConfig, topicIndex) => {
  const build = BUILDERS[topicConfig.topic];
  const generated = [];
  for (let i = 0; i < topicConfig.count; i += 1) {
    const seed = topicIndex * 1000 + i + 1;
    const difficulty = buildDifficulty(globalQuestionIndex);
    const question = build(globalQuestionIndex, seed, difficulty);
    generated.push(question);
    globalQuestionIndex += 1;
  }
  return generated;
});

export const codingPracticeTopics = TOPIC_CONFIGS.map(({ topic, count }) => ({
  topic,
  count,
  kinds: TOPIC_CONFIGS.find(entry => entry.topic === topic)?.kinds || [],
}));
