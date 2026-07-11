import fs from 'fs/promises';
import path from 'path';

function randChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeId(prefix, n, pad=3) {
  return `${prefix}-${String(n).padStart(pad,'0')}`;
}

function sampleDifficulty(i){
  if(i % 6 === 0) return 'Hard';
  if(i % 3 === 0) return 'Medium';
  return 'Easy';
}

function makeProblem(topic, idx){
  const title = `${topic} Problem ${idx}`;
  const statement = `Given input, perform ${topic} operation. This is a placeholder problem statement for ${title}.`;
  const constraints = `1 <= n <= 10^5\nTime limit: 1s`;
  const inputFormat = `First line contains integer n. Second line contains n space-separated integers.`;
  const outputFormat = `Print the result as described in the problem statement.`;
  const sampleInput = `5\n1 2 3 4 5`;
  const sampleOutput = `15`;
  const explanation = `Sum of numbers = 15`;
  const hints = [`Try iterating once`, `Use appropriate data structure`];
  const approach = `Linear scan with O(n) time.`;
  const timeComplexity = `O(n)`;
  const spaceComplexity = `O(1)`;
  const referenceSolution = `function solve(arr){ let s=0; for(let x of arr) s+=x; return s; }`;
  const related = [];

  // multiple test cases
  const multipleTestCases = true;
  const testCases = [
    { input: sampleInput, output: sampleOutput, hidden: false },
    { input: `1\n100`, output: `100`, hidden: true }
  ];

  return {
    id: makeId('Q', idx, 5),
    title,
    statement,
    constraints,
    inputFormat,
    outputFormat,
    sampleInput,
    sampleOutput,
    explanation,
    multipleTestCases,
    testCases,
    hints,
    approach,
    timeComplexity,
    spaceComplexity,
    referenceSolution,
    related
  };
}

async function main(){
  const args = process.argv.slice(2);
  const getArg = (name, def) => {
    const idx = args.findIndex(a => a === name);
    if(idx === -1) return def;
    const v = args[idx+1];
    return v !== undefined ? v : def;
  }

  const sectionsCount = parseInt(getArg('--sections', '500'), 10);
  const questionsCount = parseInt(getArg('--questions', '2000'), 10);

  const outDir = path.resolve(process.cwd(), 'public', 'data', 'generated');
  await fs.mkdir(outDir, { recursive: true });

  const codingTopics = ['Arrays','Strings','Linked Lists','Stacks','Queues','Trees','BST','Graphs','Dynamic Programming','Recursion','Backtracking','Greedy','Heaps','Hashing','Sorting','Searching','Bit Manipulation','Tries','SQL'];
  const csSubjects = ['OOP','DBMS','Operating Systems','Computer Networks','Software Engineering','System Design','Java Fundamentals','SQL'];
  const aptitudeTopics = ['Quantitative','Logical Reasoning','Verbal Ability','Puzzles','Data Interpretation'];
  const companies = ['TCS','Infosys','Accenture','Wipro','Cognizant','Capgemini','Amazon','Microsoft','Google','Adobe'];

  // Create sections distributed across categories
  const sections = [];
  for(let i=0;i<sectionsCount;i++){
    const catRoll = i % 4;
    let category='Coding';
    let title='General';
    if(catRoll===0){ category='Coding'; title = randChoice(codingTopics); }
    if(catRoll===1){ category='Company'; title = randChoice(companies); }
    if(catRoll===2){ category='CS'; title = randChoice(csSubjects); }
    if(catRoll===3){ category='Aptitude'; title = randChoice(aptitudeTopics); }

    sections.push({ id: makeId('S', i+1, 4), category, title: `${title} - Module ${i+1}`, description: `Auto-generated module for ${title}`, topics: [title], createdAt: new Date().toISOString() });
  }

  // Create questions across coding topics primarily
  const questions = [];
  for(let i=0;i<questionsCount;i++){
    const topic = randChoice(codingTopics.concat(['Misc']));
    const q = makeProblem(topic, i+1);
    q.difficulty = sampleDifficulty(i+1);
    q.companyTags = [ randChoice(companies) ];
    q.topics = [topic];
    questions.push(q);
  }

  await fs.writeFile(path.join(outDir,'sections.json'), JSON.stringify({ sections }, null, 2));
  await fs.writeFile(path.join(outDir,'questions.json'), JSON.stringify({ questions }, null, 2));

  console.log(`Wrote ${sections.length} sections and ${questions.length} questions to ${outDir}`);
}

main().catch(err=>{ console.error(err); process.exit(1); });
