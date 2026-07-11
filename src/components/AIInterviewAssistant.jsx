import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, ShieldAlert, User, Cpu, Sparkles, HelpCircle, Code, Briefcase, FileText } from 'lucide-react';

export default function AIInterviewAssistant() {
  const [mode, setMode] = useState('solver'); // 'solver', 'explainer', 'mock', 'resume'
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  // Initialize messages on mode change
  useEffect(() => {
    let initialMsg = '';
    switch(mode) {
      case 'solver':
        initialMsg = "Hi! I am your DSA Doubt Solver. Paste your code or explain your issue, and I will point out bugs, explain logic errors, and write corrections.";
        break;
      case 'explainer':
        initialMsg = "Hello! I am your Concept Explainer. Ask me about any data structure, sorting algorithm, or coding pattern, and I will break it down with diagrams and templates.";
        break;
      case 'mock':
        initialMsg = "Welcome to your AI Mock Interview. I will act as a Tech Lead at Google. Let's begin!\n\n**Interviewer**: Tell me, how would you find the target sum in an array using less than O(N^2) time complexity? Explain your logic.";
        break;
      case 'resume':
        initialMsg = "Hi there! I am your Resume Reviewer. Paste a bullet point from your resume, and I will optimize it using Google's X-Y-Z formula.";
        break;
      default:
        initialMsg = "How can I help you prepare today?";
    }
    
    setMessages([
      { id: '1', sender: 'ai', text: initialMsg }
    ]);
  }, [mode]);

  // Scroll to bottom helper
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMessage]);
    const query = input.toLowerCase();
    setInput('');

    // Generate simulated reply
    setTimeout(() => {
      let aiText = '';

      if (mode === 'solver') {
        if (query.includes('two sum') || query.includes('twosum')) {
          aiText = `Here is a review of your **Two Sum** logic:\n\nIf you are using nested loops, the complexity is $O(N^2)$. We can optimize this to $O(N)$ using a **Hash Map**.\n\n\`\`\`javascript\nfunction twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const complement = target - nums[i];\n        if (map.has(complement)) {\n            return [map.get(complement), i];\n        }\n        map.set(nums[i], i);\n    }\n    return [];\n}\n\`\`\`\nDoes this align with your implementation, or are you running into a specific compile error?`;
        } else if (query.includes('bug') || query.includes('null') || query.includes('error')) {
          aiText = `That looks like a classic Null Pointer / Range exception! Double check if you are:\n1. Accessing \`node.next\` without verifying if \`node\` is null.\n2. Accessing array boundaries at \`i >= length\`. \n\n**Fix tip**: Always add a safety check: \`if (!head || !head.next) return;\``;
        } else {
          aiText = `I have reviewed your query. To debug this effectively, please paste the full script. Common pitfalls in these problems involve edge cases like empty arrays, negative inputs, or mismatched stack bounds. Try adding debug prints of state variables at each loop iteration.`;
        }
      } 
      
      else if (mode === 'explainer') {
        if (query.includes('dp') || query.includes('dynamic programming')) {
          aiText = `**Dynamic Programming (DP)** is an optimization technique used to solve complex problems by breaking them down into simpler sub-problems and storing their solutions (to avoid recomputing them).\n\n### Core Properties:\n1. **Overlapping Sub-problems**: The same sub-problems are solved repeatedly (e.g. Fibonacci values).\n2. **Optimal Substructure**: The optimal solution to the main problem can be constructed from optimal solutions of its sub-problems.\n\n### Formats:\n- **Memoization (Top-Down)**: Solve recursively and cache results.\n- **Tabulation (Bottom-Up)**: Solve iteratively starting from base cases and fill a table.`;
        } else if (query.includes('dijkstra') || query.includes('graph')) {
          aiText = `**Dijkstra's Algorithm** finds the shortest path from a starting node to all other nodes in a weighted graph with non-negative edge weights.\n\n### How it works:\n1. Set distance to starting node to 0, and all other nodes to Infinity.\n2. Use a **Min-Heap (Priority Queue)** to always select the node with the smallest distance.\n3. For the selected node, update the distances of all its unvisited neighbors (relaxation).\n4. Repeat until the heap is empty.\n\n### Complexity:\n- **Time**: $O((V + E) \\log V)$ where $V$ is vertices and $E$ is edges.`;
        } else {
          aiText = `That is a great topic! In technical interviews, examiners focus heavily on the time and space complexity of this structure. To master it, try writing the implementation from scratch, then test it on boundary conditions (e.g. negative values, huge scales, empty pointers).`;
        }
      } 
      
      else if (mode === 'mock') {
        if (query.includes('hash') || query.includes('map') || query.includes('two pointer') || query.includes('pointer')) {
          aiText = `**Interviewer**: Excellent choice. Utilizing a hash map allows us to find the complement in $O(1)$ time, bringing the overall time complexity to $O(N)$.\n\nFollow-up question:\nWhat is the worst-case space complexity of this hash map approach, and how does it compare to sorting the array and using two pointers?`;
        } else if (query.includes('sorting') || query.includes('sort')) {
          aiText = `**Interviewer**: Correct. Sorting takes $O(N \\log N)$ time. Once sorted, we can search using two pointers in $O(N)$ time, achieving a space complexity of $O(1)$ (depending on the sorting algorithm). \n\nLet's wrap up this question. Could you write out the code or explain how you would handle duplicates in the array?`;
        } else {
          aiText = `**Interviewer**: I see. That is a reasonable approach. Let's try to refine it. How can we ensure we only traverse the array once? Think about how we can store elements as we visit them.`;
        }
      } 
      
      else if (mode === 'resume') {
        if (query.includes('built') || query.includes('developed') || query.includes('worked on')) {
          aiText = `I see a general bullet point. Let's upgrade it using **Google's X-Y-Z Formula**:\n*\"Accomplished [X], as measured by [Y], by doing [Z]\"*\n\n### Suggested Rewrite:\n* **Draft**: "Developed a full-stack dashboard for the preparation portal."\n* **Optimized**: "Engineered a responsive full-stack analytics portal (X) that reduced dashboard load times by 35% (Y) by implementing Redis caching and refactoring SQL sub-queries (Z)."`;
        } else {
          aiText = `To polish this bullet, try to add metric impacts (Y) such as percentage speedups, lines of code reduced, test coverage percentage, or active user numbers. What specific stack (Z) did you use for the implementation?`;
        }
      }

      const aiMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      <div className="page-header">
        <div>
          <h2>AI Prep Coach & Assistant</h2>
          <p className="page-subtitle">Your personal mentor for doubt solving, mock interviews, and resume reviews.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 9fr', gap: '1.5rem', height: '550px' }}>
        
        {/* Mode Selector Panel */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} style={{ color: 'var(--color-secondary)' }} />
            Select Mode
          </h3>

          <button 
            className={`btn ${mode === 'solver' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
            onClick={() => setMode('solver')}
          >
            <Code size={18} />
            <div style={{ textAlign: 'left', marginLeft: '0.5rem' }}>
              <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Doubt Solver</div>
              <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>Review code & fix bugs</span>
            </div>
          </button>

          <button 
            className={`btn ${mode === 'explainer' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
            onClick={() => setMode('explainer')}
          >
            <HelpCircle size={18} />
            <div style={{ textAlign: 'left', marginLeft: '0.5rem' }}>
              <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Concept Explainer</div>
              <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>Explain structures & algorithms</span>
            </div>
          </button>

          <button 
            className={`btn ${mode === 'mock' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
            onClick={() => setMode('mock')}
          >
            <Briefcase size={18} />
            <div style={{ textAlign: 'left', marginLeft: '0.5rem' }}>
              <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Mock Interviewer</div>
              <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>Simulate Google loop checks</span>
            </div>
          </button>

          <button 
            className={`btn ${mode === 'resume' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
            onClick={() => setMode('resume')}
          >
            <FileText size={18} />
            <div style={{ textAlign: 'left', marginLeft: '0.5rem' }}>
              <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Resume Reviewer</div>
              <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>Optimize experience bullets</span>
            </div>
          </button>
        </div>

        {/* Chat Window Panel */}
        <div className="chat-container glass" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div className="panel-header" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={18} style={{ color: 'var(--color-secondary)' }} />
            <span>PrepGenius AI Coach ({mode === 'solver' ? 'Doubt Solver' : mode === 'explainer' ? 'Concept Explainer' : mode === 'mock' ? 'Mock Interviewer' : 'Resume Reviewer'})</span>
          </div>

          <div className="chat-messages" style={{ flexGrow: 1, padding: '1.5rem', overflowY: 'auto' }}>
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-msg ${msg.sender}`} style={{ display: 'flex', gap: '0.75rem', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: msg.sender === 'user' ? 'var(--color-primary-hover)' : 'var(--bg-surface-card)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {msg.sender === 'user' ? <User size={16} /> : <Cpu size={16} style={{ color: 'var(--color-secondary)' }} />}
                </div>
                <div 
                  className="markdown-body" 
                  style={{ 
                    backgroundColor: msg.sender === 'user' ? 'var(--color-primary-glow)' : 'rgba(255,255,255,0.02)', 
                    border: '1px solid var(--border-color)', 
                    padding: '0.75rem 1rem', 
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    lineHeight: '1.5',
                    maxWidth: '85%'
                  }}
                  dangerouslySetInnerHTML={{ 
                    __html: msg.text
                      .replace(/\n/g, '<br />')
                      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                      .replace(/`([^`]+)`/g, '<code>$1</code>')
                      .replace(/### (.*)/g, '<h4>$1</h4>')
                      .replace(/- (.*)/g, '<li>$1</li>')
                  }}
                />
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-area">
            <input 
              type="text" 
              placeholder="Ask anything or paste code..." 
              className="form-input" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button className="btn btn-primary" onClick={handleSend}>
              <Send size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
