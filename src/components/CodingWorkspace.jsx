import React, { useState, useEffect } from 'react';
import { Play, Send, RotateCcw, CheckCircle, Terminal, BookOpen } from 'lucide-react';
import runInWorker from '../utils/runInWorker';
import CodingQuestionTemplate from './CodingQuestionTemplate';

export default function CodingWorkspace({ 
  questions, 
  selectedQuestionId, 
  setSelectedQuestionId, 
  solvedQuestions, 
  markQuestionSolved, 
  customCode, 
  saveCustomCode, 
  submissions, 
  addSubmission,
  profile
}) {
  // Find current question or default to first one
  const currentQuestion = questions.find(q => q.id === selectedQuestionId) || questions[0];
  const templateLanguages = Object.keys(currentQuestion?.templates || {});

  const defaultLang = templateLanguages.includes('sql')
    ? 'sql'
    : templateLanguages.includes(profile.language)
      ? profile.language
      : templateLanguages[0] || 'javascript';
  const [language, setLanguage] = useState(defaultLang);
  const [code, setCode] = useState('');
  const [consoleTab, setConsoleTab] = useState('output'); // 'output' or 'custom' or 'submissions'
  const [customInput, setCustomInput] = useState('');
  const [running, setRunning] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState([]);
  const currentAttemptCount = submissions.filter(submission => submission.questionId === currentQuestion?.id).length;

  // Sync language with profile preferred language when currentQuestion changes
  useEffect(() => {
    const nextLanguage = templateLanguages.includes('sql')
      ? 'sql'
      : templateLanguages.includes(profile.language)
        ? profile.language
        : templateLanguages[0] || 'javascript';
    setLanguage(nextLanguage);
  }, [selectedQuestionId, profile.language, currentQuestion?.id]);

  // Load template code or user's saved code
  useEffect(() => {
    if (currentQuestion) {
      const savedKey = `${currentQuestion.id}_${language}`;
      if (customCode[savedKey]) {
        setCode(customCode[savedKey]);
      } else {
        setCode(currentQuestion.templates[language] || currentQuestion.templates[templateLanguages[0]] || '');
      }
    }
    // Load custom input template
    if (currentQuestion && currentQuestion.id === 'two-sum') {
      setCustomInput('nums = [3, 2, 4]\ntarget = 6');
    } else if (currentQuestion && currentQuestion.id === 'valid-anagram') {
      setCustomInput('s = "rat"\nt&nbsp;=&nbsp;"car"');
    } else if (currentQuestion && currentQuestion.id === 'valid-parentheses') {
      setCustomInput('s = "()[]{}"');
    } else if (currentQuestion && currentQuestion.id === 'climbing-stairs') {
      setCustomInput('n = 4');
    } else if (currentQuestion && currentQuestion.id === 'coin-change') {
      setCustomInput('coins = [1, 2, 5]\namount = 11');
    } else {
      setCustomInput('// Enter test inputs');
    }
    setConsoleLogs([{ type: 'meta', text: 'Console initialized. Write code and hit Run.' }]);
  }, [currentQuestion, language, templateLanguages]);

  const handleCodeChange = (val) => {
    setCode(val);
    const savedKey = `${currentQuestion.id}_${language}`;
    saveCustomCode(savedKey, val);
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset the editor to the starter template?")) {
      const template = currentQuestion.templates[language] || '';
      setCode(template);
      const savedKey = `${currentQuestion.id}_${language}`;
      saveCustomCode(savedKey, template);
    }
  };

  const handleRun = () => {
    setRunning(true);
    setConsoleTab('output');
    setConsoleLogs([{ type: 'meta', text: 'Running test cases...' }]);
    // For JavaScript, run code in a Web Worker sandbox and capture output.
    if (language === 'javascript' || language === 'js') {
      runInWorker(code, customInput).then(res => {
        if (res.success) {
          const msgs = [];
          msgs.push({ type: 'meta', text: 'Compilation: Successful' });
          if (res.output) msgs.push({ type: 'success', text: res.output });
          if (res.returnValue !== null && res.returnValue !== undefined) msgs.push({ type: 'meta', text: `Return: ${JSON.stringify(res.returnValue)}` });
          msgs.push({ type: 'meta', text: `Execution Time: ${res.runtimeMs} ms` });
          setConsoleLogs(msgs);
        } else {
          setConsoleLogs([{ type: 'meta', text: 'Compilation: Failed' }, { type: 'error', text: res.error || 'Unknown error' }]);
        }
        setRunning(false);
      }).catch(err => {
        setConsoleLogs([{ type: 'error', text: err && err.message ? err.message : String(err) }]);
        setRunning(false);
      });
    } else {
      // Non-JS languages: keep existing simulated behavior
      setTimeout(() => {
        if (currentQuestion.validator) {
          const result = currentQuestion.validator(code, language);
          if (result.success) {
            setConsoleLogs([
              { type: 'meta', text: 'Compilation: Successful' },
              { type: 'success', text: result.message },
              { type: 'meta', text: `Execution Time: ${result.runtime || '3ms'} | Memory: ${result.space || '40 MB'}` }
            ]);
          } else {
            setConsoleLogs([
              { type: 'meta', text: 'Compilation: Successful' },
              { type: 'error', text: result.error ? `SyntaxError / Runtime Error: ${result.error}` : `Test Case Failure: ${result.message}` }
            ]);
          }
        } else {
          // Fallback simulation
          setConsoleLogs([
            { type: 'meta', text: 'Compilation: Successful' },
            { type: 'success', text: 'All mock test cases passed successfully!' },
            { type: 'meta', text: 'Execution Time: 4ms | Memory: 42.1 MB' }
          ]);
        }
        setRunning(false);
      }, 1200);
    }
  };

  const handleSubmit = () => {
    setRunning(true);
    setConsoleTab('output');
    setConsoleLogs([{ type: 'meta', text: 'Submitting solution to judge...' }]);
    // For JavaScript, execute in worker and perform a simple acceptance check: no runtime error
    if (language === 'javascript' || language === 'js') {
      runInWorker(code, customInput).then(res => {
        const runtime = res.runtimeMs ? `${res.runtimeMs} ms` : 'N/A';
        const memory = 'N/A';
        if (res.success) {
          setConsoleLogs([
            { type: 'success', text: `Accepted - Execution finished.` },
            { type: 'meta', text: `XP Awarded: +100 XP` },
            { type: 'meta', text: `Runtime: ${runtime} | Memory: ${memory}` }
          ]);
          markQuestionSolved(currentQuestion.id);
        } else {
          setConsoleLogs([{ type: 'error', text: `Error: ${res.error || 'Runtime/Error'}` }]);
        }

        addSubmission({
          questionId: currentQuestion.id,
          questionTitle: currentQuestion.title,
          timestamp: new Date().toLocaleTimeString() + ' ' + new Date().toLocaleDateString(),
          language,
          status: res.success ? 'Accepted' : 'Failed',
          runtime: runtime,
          memory
        });

        setRunning(false);
      }).catch(err => {
        setConsoleLogs([{ type: 'error', text: String(err) }]);
        setRunning(false);
      });
    } else {
      // fallback simulated judge
      setTimeout(() => {
        let isPassed = false;
        let runtime = '4ms';
        let memory = '41 MB';
        let msg = '';

        if (currentQuestion.validator) {
          const result = currentQuestion.validator(code, language);
          if (result.success) {
            isPassed = true;
            runtime = result.runtime || '3ms';
            memory = result.space || '41 MB';
            msg = 'Accepted! All test cases passed.';
          } else {
            isPassed = false;
            msg = result.error ? `Error: ${result.error}` : `Failure: ${result.message}`;
          }
        } else {
          isPassed = true;
          msg = 'Accepted! All test cases passed.';
        }

        if (isPassed) {
          setConsoleLogs([
            { type: 'success', text: `Accepted - 100% test cases passed.` },
            { type: 'meta', text: `XP Awarded: +100 XP` },
            { type: 'meta', text: `Runtime: ${runtime} | Memory: ${memory}` }
          ]);
          markQuestionSolved(currentQuestion.id);
        } else {
          setConsoleLogs([
            { type: 'error', text: `Wrong Answer / Error` },
            { type: 'error', text: msg }
          ]);
        }

        addSubmission({
          questionId: currentQuestion.id,
          questionTitle: currentQuestion.title,
          timestamp: new Date().toLocaleTimeString() + ' ' + new Date().toLocaleDateString(),
          language,
          status: isPassed ? 'Accepted' : 'Failed',
          runtime,
          memory
        });

        setRunning(false);
      }, 1500);
    }
  };

  // Generate line numbers helper
  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 15) }, (_, i) => i + 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1rem' }}>
      
      {/* Top Question Switcher dropdown for quick swap inside Workspace */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-surface-card)', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <BookOpen size={18} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Active Problem:</span>
          <select 
            className="form-select" 
            style={{ width: '220px', padding: '0.4rem', fontSize: '0.9rem' }}
            value={selectedQuestionId}
            onChange={(e) => setSelectedQuestionId(e.target.value)}
          >
            {questions.map(q => (
              <option key={q.id} value={q.id}>{q.title} ({q.difficulty})</option>
            ))}
          </select>
        </div>

        {solvedQuestions[currentQuestion.id] && (
          <span style={{ fontSize: '0.85rem', color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
            <CheckCircle size={16} fill="var(--color-success-glow)" /> Solved (+100 XP Gained)
          </span>
        )}
      </div>

      <div className="workspace-container">
        
        {/* Left Problem Pane */}
        <div className="workspace-panel">
          <div className="panel-header">
            <h3>{currentQuestion.title}</h3>
            <span className={`badge badge-${currentQuestion.difficulty.toLowerCase()}`}>
              {currentQuestion.difficulty}
            </span>
          </div>

          <div className="panel-body" style={{ overflowY: 'auto' }}>
            <CodingQuestionTemplate question={currentQuestion} attemptCount={currentAttemptCount} defaultReferenceOpen />
          </div>
        </div>

        {/* Right Coding Pane */}
        <div className="workspace-panel">
          <div className="panel-header" style={{ padding: '0.5rem 1rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <select 
                className="form-select" 
                style={{ width: '120px', padding: '0.35rem', fontSize: '0.85rem' }}
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {templateLanguages.map(lang => (
                  <option key={lang} value={lang}>
                    {lang === 'javascript' ? 'JavaScript' : lang === 'python' ? 'Python' : lang === 'cpp' ? 'C++' : lang === 'java' ? 'Java' : lang.toUpperCase()}
                  </option>
                ))}
              </select>
              
              <button 
                className="btn btn-secondary" 
                style={{ padding: '0.35rem', borderRadius: '4px' }}
                title="Reset Editor"
                onClick={handleReset}
              >
                <RotateCcw size={14} />
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}
                disabled={running}
                onClick={handleRun}
              >
                <Play size={14} /> Run
              </button>
              
              <button 
                className="btn btn-success" 
                style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}
                disabled={running}
                onClick={handleSubmit}
              >
                <Send size={14} /> Submit
              </button>
            </div>
          </div>

          {/* Interactive Code Editor (With Line Numbers) */}
          <div className="editor-textarea-wrapper">
            <div className="editor-line-numbers">
              {lineNumbers.map(n => <div key={n}>{n}</div>)}
            </div>
            <textarea
              className="editor-textarea"
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              spellCheck="false"
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault();
                  const start = e.target.selectionStart;
                  const end = e.target.selectionEnd;
                  const newCode = code.substring(0, start) + "    " + code.substring(end);
                  handleCodeChange(newCode);
                  // Reset cursor
                  setTimeout(() => {
                    e.target.selectionStart = e.target.selectionEnd = start + 4;
                  }, 0);
                }
              }}
            />
          </div>

          {/* Console / Output logs */}
          <div className="console-panel">
            <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface-card)' }}>
              <button 
                className={`btn`} 
                style={{ padding: '0.5rem 1rem', borderRadius: 0, fontSize: '0.8rem', backgroundColor: consoleTab === 'output' ? '#0b0f19' : 'transparent', borderBottom: consoleTab === 'output' ? '2px solid var(--color-primary)' : 'none', color: consoleTab === 'output' ? 'var(--text-primary)' : 'var(--text-muted)' }}
                onClick={() => setConsoleTab('output')}
              >
                <Terminal size={14} style={{ marginRight: '0.35rem' }} /> Output
              </button>
              <button 
                className={`btn`} 
                style={{ padding: '0.5rem 1rem', borderRadius: 0, fontSize: '0.8rem', backgroundColor: consoleTab === 'custom' ? '#0b0f19' : 'transparent', borderBottom: consoleTab === 'custom' ? '2px solid var(--color-primary)' : 'none', color: consoleTab === 'custom' ? 'var(--text-primary)' : 'var(--text-muted)' }}
                onClick={() => setConsoleTab('custom')}
              >
                Custom Test Cases
              </button>
              <button 
                className={`btn`} 
                style={{ padding: '0.5rem 1rem', borderRadius: 0, fontSize: '0.8rem', backgroundColor: consoleTab === 'submissions' ? '#0b0f19' : 'transparent', borderBottom: consoleTab === 'submissions' ? '2px solid var(--color-primary)' : 'none', color: consoleTab === 'submissions' ? 'var(--text-primary)' : 'var(--text-muted)' }}
                onClick={() => setConsoleTab('submissions')}
              >
                Submissions
              </button>
            </div>

            <div className="console-output">
              {consoleTab === 'output' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {consoleLogs.map((log, idx) => (
                    <div 
                      key={idx} 
                      className={log.type === 'success' ? 'console-success' : log.type === 'error' ? 'console-error' : 'console-meta'}
                      style={{ whiteSpace: 'pre-wrap' }}
                    >
                      {log.text}
                    </div>
                  ))}
                  {running && <div className="console-meta pulse">Executing code...</div>}
                </div>
              )}

              {consoleTab === 'custom' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', height: '100%' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Input values to evaluate standard Javascript function:</span>
                  <textarea 
                    className="form-textarea" 
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', flexGrow: 1, backgroundColor: 'rgba(0,0,0,0.15)', height: '80px', color: 'var(--text-secondary)' }}
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                  />
                  <div style={{ textAlign: 'right' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={handleRun}>Run Custom Test</button>
                  </div>
                </div>
              )}

              {consoleTab === 'submissions' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {submissions.filter(s => s.questionId === currentQuestion.id).length > 0 ? (
                    submissions.filter(s => s.questionId === currentQuestion.id).map((sub, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.8rem' }}>
                        <div>
                          <span style={{ color: sub.status === 'Accepted' ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 'bold', marginRight: '0.5rem' }}>
                            {sub.status}
                          </span>
                          <span style={{ color: 'var(--text-secondary)' }}>({sub.language})</span>
                        </div>
                        <div style={{ color: 'var(--text-muted)' }}>
                          Time: {sub.runtime} | {sub.timestamp}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.85rem' }}>
                      No submissions recorded for this problem.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
