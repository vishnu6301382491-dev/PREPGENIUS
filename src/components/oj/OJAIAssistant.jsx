import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bug, Zap, Lightbulb, Play, User, Bot, X } from 'lucide-react';

export default function OJAIAssistant({
  question,
  code,
  language,
  executionResult,
  onClose
}) {
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      text: `Hello! I am your **OJ AI Assistant**. Ask me anything about **${question?.title || 'this problem'}**, paste error messages, or click one of the quick assistance buttons below!`
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (textToSend) => {
    const queryText = (textToSend || input).trim();
    if (!queryText) return;

    const userMsg = { id: Date.now().toString(), sender: 'user', text: queryText };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Generate AI Response
    setTimeout(() => {
      let reply = '';
      const q = queryText.toLowerCase();

      if (q.includes('explain error') || q.includes('bug') || q.includes('syntax')) {
        if (executionResult?.errorText) {
          reply = `### Error Analysis for line ${executionResult.firstErrorLine || 'detected'}:\n\`\`\`\n${executionResult.errorText}\n\`\`\`\n\n**Key Cause**: ${executionResult.errorText.includes('SyntaxError') ? 'Unmatched syntax or missing operator/brace.' : 'Potential index out of bounds or null dereference.'}\n\n**Fix Suggestion**: Verify variable declarations and bound checks around line ${executionResult.firstErrorLine || 1}.`;
        } else {
          reply = `Your code currently compiles cleanly! If you are getting a **Wrong Answer**, double-check boundary conditions (e.g. empty arrays, single elements, zero target values).`;
        }
      } else if (q.includes('optimization') || q.includes('complexity') || q.includes('time')) {
        reply = `### Complexity & Optimization Guide for ${question?.title}:\n- **Current Target Complexity**: $O(N)$ Time, $O(N)$ Space.\n- **Optimal Approach**: Use a Hash Map to store seen complements during a single traversal.\n- **Space-Time Trade-off**: If $O(1)$ extra space is required, sort the array first ($O(N \\log N)$) and use Two Pointers ($O(N)$).`;
      } else if (q.includes('hint')) {
        reply = `💡 **Hint 1**: Instead of searching the array for target - current in $O(N)$ time with a second loop, can you store previous elements in a data structure that allows $O(1)$ lookups?`;
      } else if (q.includes('dry run')) {
        reply = `### Step-by-Step Algorithm Dry Run:\n1. Input: \`nums = [2, 7, 11, 15]\`, \`target = 9\`\n2. Index 0: value \`2\`, needed complement \`7\`. Map is empty. Save \`2 -> 0\`.\n3. Index 1: value \`7\`, needed complement \`2\`. Map contains \`2\` at index \`0\`!\n4. Return \`[0, 1]\`.`;
      } else {
        reply = `Regarding **${question?.title}** in **${language.toUpperCase()}**:\n\nEnsure your solution accounts for edge cases like negative numbers, duplicates, and integer overflow bounds. Would you like a hint or a complexity analysis?`;
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'ai', text: reply }]);
    }, 600);
  };

  return (
    <aside className="oj-ai-sidecar glass-card">
      <div className="ai-header">
        <div className="ai-title">
          <Sparkles size={18} className="icon-glow" />
          <strong>OJ AI Copilot</strong>
        </div>
        {onClose && (
          <button type="button" className="btn-icon" onClick={onClose} title="Close Assistant">
            <X size={16} />
          </button>
        )}
      </div>

      <div className="ai-quick-actions">
        <button type="button" className="quick-btn" onClick={() => handleSend('Explain error in my code')}>
          <Bug size={13} /> Explain Error
        </button>
        <button type="button" className="quick-btn" onClick={() => handleSend('Suggest optimization')}>
          <Zap size={13} /> Optimize Code
        </button>
        <button type="button" className="quick-btn" onClick={() => handleSend('Give me a hint')}>
          <Lightbulb size={13} /> Get Hint
        </button>
        <button type="button" className="quick-btn" onClick={() => handleSend('Dry run step by step')}>
          <Play size={13} /> Dry Run
        </button>
      </div>

      <div className="ai-messages-list">
        {messages.map((m) => (
          <div key={m.id} className={`ai-chat-bubble bubble-${m.sender}`}>
            <span className="bubble-avatar">
              {m.sender === 'ai' ? <Bot size={14} /> : <User size={14} />}
            </span>
            <div className="bubble-content" dangerouslySetInnerHTML={{ __html: m.text.replace(/\n/g, '<br/>') }} />
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="ai-input-bar">
        <input
          type="text"
          placeholder="Ask AI about code logic or errors..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button type="button" className="btn btn-primary btn-sm" onClick={() => handleSend()}>
          <Send size={14} />
        </button>
      </div>
    </aside>
  );
}
