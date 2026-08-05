import React, { useState, useEffect, useContext } from 'react';
import {
  Play,
  Send,
  RotateCcw,
  Sparkles,
  Maximize2,
  Minimize2,
  ChevronDown,
  Code2,
  Sliders,
  Sun,
  Moon,
  HelpCircle,
  FileText,
  Lightbulb,
  CheckCircle2,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import OJPanelResizer from './oj/OJPanelResizer';
import OJMonacoEditor, { LANGUAGE_TEMPLATES } from './oj/OJMonacoEditor';
import OJConsolePanel from './oj/OJConsolePanel';
import OJAIAssistant from './oj/OJAIAssistant';
import { judgeSubmission, executeSinglePiston, OJ_STATUS_CODES } from '../utils/ojExecutionEngine';

const SUPPORTED_LANGUAGES = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'python', label: 'Python 3' },
  { id: 'cpp', label: 'C++ (GCC)' },
  { id: 'c', label: 'C (GCC)' },
  { id: 'java', label: 'Java 15' },
  { id: 'go', label: 'Go' },
  { id: 'rust', label: 'Rust' },
  { id: 'kotlin', label: 'Kotlin' },
  { id: 'swift', label: 'Swift' }
];

export default function CodingWorkspace({
  questions = [],
  selectedQuestionId,
  setSelectedQuestionId,
  solvedQuestions = {},
  markQuestionSolved,
  customCode = {},
  saveCustomCode,
  submissions = [],
  addSubmission,
  profile
}) {
  const { theme } = useContext(ThemeContext);
  const currentQuestion = questions.find(q => q.id === selectedQuestionId) || questions[0];

  const [language, setLanguage] = useState(() => profile?.language || 'javascript');
  const [code, setCode] = useState('');
  const [fontSize, setFontSize] = useState(14);
  const [minimapEnabled, setMinimapEnabled] = useState(false);
  const [wordWrap, setWordWrap] = useState('on');
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Console & Execution State
  const [consoleTab, setConsoleTab] = useState('testcases');
  const [customInput, setCustomInput] = useState('nums = [2, 7, 11, 15]\ntarget = 9');
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionStage, setExecutionStage] = useState('');
  const [executionResult, setExecutionResult] = useState(null);

  // AI Drawer State
  const [showAiDrawer, setShowAiDrawer] = useState(false);
  const [isBottomCollapsed, setIsBottomCollapsed] = useState(false);
  const [problemTab, setProblemTab] = useState('description'); // 'description', 'solution', 'hints'

  // Load starter template or saved draft when question or language changes
  useEffect(() => {
    if (!currentQuestion) return;

    const savedKey = `${currentQuestion.id}_${language}`;
    if (customCode[savedKey]) {
      setCode(customCode[savedKey]);
    } else if (currentQuestion.templates && currentQuestion.templates[language]) {
      setCode(currentQuestion.templates[language]);
    } else {
      setCode(LANGUAGE_TEMPLATES[language] || LANGUAGE_TEMPLATES.javascript);
    }
  }, [currentQuestion, language, customCode]);

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    if (currentQuestion) {
      const savedKey = `${currentQuestion.id}_${language}`;
      saveCustomCode(savedKey, newCode);
    }
  };

  const handleResetTemplate = () => {
    if (window.confirm('Reset code editor to starter template?')) {
      const template = (currentQuestion?.templates && currentQuestion.templates[language]) || LANGUAGE_TEMPLATES[language] || '';
      setCode(template);
      if (currentQuestion) {
        saveCustomCode(`${currentQuestion.id}_${language}`, template);
      }
    }
  };

  const handleRunCode = async () => {
    setIsExecuting(true);
    setExecutionStage('Compiling & Executing...');
    setConsoleTab('output');

    try {
      const singleRes = await executeSinglePiston(language, code, customInput);
      setExecutionResult({
        status: singleRes.success ? OJ_STATUS_CODES.ACCEPTED : (singleRes.isCompileError ? OJ_STATUS_CODES.COMPILATION_ERROR : OJ_STATUS_CODES.RUNTIME_ERROR),
        stdout: singleRes.stdout,
        stderr: singleRes.stderr,
        output: singleRes.output,
        runtimeMs: singleRes.runtimeMs,
        memoryMb: singleRes.memoryMb,
        errorText: singleRes.stderr || (singleRes.success ? null : singleRes.output),
        firstErrorLine: singleRes.errorLine,
        sampleResults: [{
          id: 1,
          input: customInput,
          stdout: singleRes.stdout || singleRes.output,
          runtimeMs: singleRes.runtimeMs,
          memoryMb: singleRes.memoryMb,
          status: singleRes.success ? OJ_STATUS_CODES.ACCEPTED : OJ_STATUS_CODES.WRONG_ANSWER
        }]
      });
    } catch (err) {
      setExecutionResult({
        status: OJ_STATUS_CODES.RUNTIME_ERROR,
        errorText: String(err.message || err),
        runtimeMs: 0,
        memoryMb: 0
      });
    } finally {
      setIsExecuting(false);
      setExecutionStage('');
    }
  };

  const handleSubmitSolution = async () => {
    setIsExecuting(true);
    setExecutionStage('Running Hidden & Visible Test Cases...');
    setConsoleTab('verdict');

    try {
      const judgeRes = await judgeSubmission({
        question: currentQuestion,
        code,
        language,
        customInput
      });

      setExecutionResult(judgeRes);

      // Record submission
      const subRecord = {
        id: judgeRes.submissionId,
        questionId: currentQuestion.id,
        questionTitle: currentQuestion.title,
        status: judgeRes.status.label,
        runtimeMs: judgeRes.runtimeMs,
        memoryMb: judgeRes.memoryMb,
        language,
        code,
        timestamp: judgeRes.timestamp
      };
      addSubmission(subRecord);

      if (judgeRes.status.code === 'ACCEPTED') {
        markQuestionSolved(currentQuestion.id);
      }
    } catch (err) {
      setExecutionResult({
        status: OJ_STATUS_CODES.RUNTIME_ERROR,
        errorText: String(err.message || err),
        runtimeMs: 0,
        memoryMb: 0
      });
    } finally {
      setIsExecuting(false);
      setExecutionStage('');
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div className={`oj-workspace-container ${isFullscreen ? 'fullscreen-mode' : ''}`}>
      {/* OJ Navigation Header */}
      <header className="oj-header-bar glass-card">
        <div className="header-left">
          <div className="problem-selector-dropdown">
            <Code2 size={18} className="icon-primary" />
            <select
              value={currentQuestion?.id || ''}
              onChange={(e) => setSelectedQuestionId(e.target.value)}
            >
              {questions.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.title} ({q.difficulty}) {solvedQuestions[q.id] ? '✓' : ''}
                </option>
              ))}
            </select>
          </div>

          <span className={`difficulty-tag diff-${currentQuestion?.difficulty?.toLowerCase() || 'medium'}`}>
            {currentQuestion?.difficulty || 'Medium'}
          </span>

          {solvedQuestions[currentQuestion?.id] && (
            <span className="solved-badge">
              <CheckCircle2 size={14} /> Solved
            </span>
          )}
        </div>

        <div className="header-center">
          <div className="lang-selector-box">
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <div className="editor-controls-group">
            <button
              type="button"
              className="btn-icon"
              title="Font Size"
              onClick={() => setFontSize(prev => (prev >= 18 ? 12 : prev + 2))}
            >
              <span style={{ fontSize: '11px', fontWeight: 'bold' }}>{fontSize}px</span>
            </button>

            <button
              type="button"
              className={`btn-icon ${minimapEnabled ? 'active' : ''}`}
              title="Toggle Minimap"
              onClick={() => setMinimapEnabled(prev => !prev)}
            >
              <Sliders size={15} />
            </button>

            <button
              type="button"
              className="btn-icon"
              title="Reset Code Template"
              onClick={handleResetTemplate}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div className="header-right">
          <button
            type="button"
            className={`btn btn-ai-toggle ${showAiDrawer ? 'active' : ''}`}
            onClick={() => setShowAiDrawer(prev => !prev)}
          >
            <Sparkles size={15} /> AI Copilot
          </button>

          <button
            type="button"
            className="btn btn-secondary run-btn"
            onClick={handleRunCode}
            disabled={isExecuting}
          >
            <Play size={14} /> Run
          </button>

          <button
            type="button"
            className="btn btn-success submit-btn"
            onClick={handleSubmitSolution}
            disabled={isExecuting}
          >
            <Send size={14} /> Submit
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick={toggleFullscreen}
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </header>

      {/* Resizable 3-Panel OJ Container */}
      <OJPanelResizer
        isBottomCollapsed={isBottomCollapsed}
        onToggleBottomCollapse={() => setIsBottomCollapsed(prev => !prev)}
        leftPanel={(
          <div className="oj-problem-spec-panel glass-card">
            <div className="problem-tab-headers">
              <button
                type="button"
                className={`tab-btn ${problemTab === 'description' ? 'active' : ''}`}
                onClick={() => setProblemTab('description')}
              >
                <FileText size={14} /> Description
              </button>
              <button
                type="button"
                className={`tab-btn ${problemTab === 'solution' ? 'active' : ''}`}
                onClick={() => setProblemTab('solution')}
              >
                <BookOpen size={14} /> Official Solution
              </button>
              <button
                type="button"
                className={`tab-btn ${problemTab === 'hints' ? 'active' : ''}`}
                onClick={() => setProblemTab('hints')}
              >
                <Lightbulb size={14} /> Hints
              </button>
            </div>

            <div className="problem-tab-content">
              {problemTab === 'description' && (
                <div className="problem-description-body">
                  <h2>{currentQuestion?.title}</h2>

                  <div className="company-tags-row">
                    {(currentQuestion?.companies || ['Google', 'Amazon', 'Microsoft']).map(comp => (
                      <span key={comp} className="company-pill">{comp}</span>
                    ))}
                  </div>

                  <div className="spec-section">
                    <p className="problem-text">{currentQuestion?.description}</p>
                  </div>

                  {currentQuestion?.examples && (
                    <div className="spec-section">
                      <h3>Examples</h3>
                      {currentQuestion.examples.map((ex, idx) => (
                        <div key={idx} className="example-box glass-card">
                          <strong>Example {idx + 1}:</strong>
                          <div><label>Input:</label> <code>{ex.input}</code></div>
                          <div><label>Output:</label> <code>{ex.output}</code></div>
                          {ex.explanation && <div><label>Explanation:</label> <span>{ex.explanation}</span></div>}
                        </div>
                      ))}
                    </div>
                  )}

                  {currentQuestion?.constraints && (
                    <div className="spec-section">
                      <h3>Constraints</h3>
                      <ul className="constraints-list">
                        {(Array.isArray(currentQuestion.constraints) ? currentQuestion.constraints : [currentQuestion.constraints]).map((c, i) => (
                          <li key={i}><code>{c}</code></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {problemTab === 'solution' && (
                <div className="problem-solution-body">
                  <h3>Optimal Approach Analysis</h3>
                  <p>{currentQuestion?.ownExplanation || currentQuestion?.explanation || 'Use a Hash Map to achieve O(N) time complexity.'}</p>
                </div>
              )}

              {problemTab === 'hints' && (
                <div className="problem-hints-body">
                  <h3>Hints</h3>
                  {(currentQuestion?.hints || ['Try storing complements in a Hash Map.']).map((h, i) => (
                    <div key={i} className="hint-card glass-card">
                      <strong>Hint {i + 1}:</strong> <p>{h}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        topRightPanel={(
          <OJMonacoEditor
            code={code}
            onChange={handleCodeChange}
            language={language}
            theme={theme}
            fontSize={fontSize}
            minimapEnabled={minimapEnabled}
            wordWrap={wordWrap}
            errorLine={executionResult?.firstErrorLine}
            errorText={executionResult?.errorText}
            onRun={handleRunCode}
            onSubmit={handleSubmitSolution}
          />
        )}
        bottomRightPanel={(
          <OJConsolePanel
            activeTab={consoleTab}
            setActiveTab={setConsoleTab}
            customInput={customInput}
            setCustomInput={setCustomInput}
            executionResult={executionResult}
            isExecuting={isExecuting}
            executionStage={executionStage}
            question={currentQuestion}
            code={code}
            language={language}
            submissions={submissions.filter(s => s.questionId === currentQuestion?.id)}
            onLoadSubmission={(sub) => {
              if (sub.code) setCode(sub.code);
            }}
            onRun={handleRunCode}
            onSubmit={handleSubmitSolution}
          />
        )}
      />

      {/* Floating AI Assistant Sidecar Drawer */}
      {showAiDrawer && (
        <OJAIAssistant
          question={currentQuestion}
          code={code}
          language={language}
          executionResult={executionResult}
          onClose={() => setShowAiDrawer(false)}
        />
      )}
    </div>
  );
}
