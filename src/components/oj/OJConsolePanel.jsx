import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Terminal,
  CheckCircle2,
  XCircle,
  Clock,
  HardDrive,
  Trophy,
  History,
  BarChart3,
  Sliders,
  AlertTriangle,
  Play,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';

export default function OJConsolePanel({
  activeTab,
  setActiveTab,
  customInput,
  setCustomInput,
  executionResult,
  isExecuting,
  executionStage,
  question,
  code,
  language,
  submissions = [],
  onLoadSubmission,
  onRun,
  onSubmit
}) {
  const [expandedTc, setExpandedTc] = useState(1);

  // Trigger celebration confetti on Accepted verdict
  useEffect(() => {
    if (executionResult && executionResult.status?.code === 'ACCEPTED' && activeTab === 'verdict') {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log('Confetti effect:', err);
      }
    }
  }, [executionResult, activeTab]);

  // Mock histogram data for performance analytics
  const runtimeChartData = [
    { range: '< 20ms', count: 12, user: false },
    { range: '20-40ms', count: 45, user: executionResult?.runtimeMs <= 40 },
    { range: '40-60ms', count: 88, user: executionResult?.runtimeMs > 40 && executionResult?.runtimeMs <= 60 },
    { range: '60-80ms', count: 34, user: executionResult?.runtimeMs > 60 && executionResult?.runtimeMs <= 80 },
    { range: '> 80ms', count: 15, user: executionResult?.runtimeMs > 80 }
  ];

  const memoryChartData = [
    { range: '< 12MB', count: 18, user: false },
    { range: '12-14MB', count: 94, user: executionResult?.memoryMb <= 14 },
    { range: '14-16MB', count: 42, user: executionResult?.memoryMb > 14 && executionResult?.memoryMb <= 16 },
    { range: '> 16MB', count: 10, user: executionResult?.memoryMb > 16 }
  ];

  return (
    <div className="oj-console-panel">
      {/* Console Tab Navigation Bar */}
      <nav className="oj-console-tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'testcases' ? 'active' : ''}`}
          onClick={() => setActiveTab('testcases')}
        >
          <Sliders size={14} /> Test Cases
        </button>

        <button
          type="button"
          className={`tab-btn ${activeTab === 'custom' ? 'active' : ''}`}
          onClick={() => setActiveTab('custom')}
        >
          <Terminal size={14} /> Custom Input
        </button>

        <button
          type="button"
          className={`tab-btn ${activeTab === 'output' ? 'active' : ''}`}
          onClick={() => setActiveTab('output')}
        >
          <Terminal size={14} /> Console Output
        </button>

        <button
          type="button"
          className={`tab-btn ${activeTab === 'verdict' ? 'active' : ''} ${executionResult ? 'has-result' : ''}`}
          onClick={() => setActiveTab('verdict')}
        >
          <Trophy size={14} /> Verdict
        </button>

        <button
          type="button"
          className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart3 size={14} /> Analytics
        </button>

        <button
          type="button"
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <History size={14} /> Submissions ({submissions.length})
        </button>
      </nav>

      {/* Console Content Area */}
      <div className="oj-console-body">
        {/* Loading Progress State */}
        {isExecuting && (
          <div className="oj-executing-loader">
            <div className="loader-spinner" />
            <div className="loader-copy">
              <strong>{executionStage || 'Running Code...'}</strong>
              <div className="progress-bar">
                <div className="progress-bar-fill" />
              </div>
              <p>Compiling code & verifying test constraints</p>
            </div>
          </div>
        )}

        {!isExecuting && activeTab === 'testcases' && (
          <div className="oj-testcases-list">
            {(question?.testCases || [{ input: 'nums = [2,7,11,15], target = 9', expected: '[0,1]' }]).map((tc, idx) => {
              const isExpanded = expandedTc === idx + 1;
              const tcResult = executionResult?.sampleResults?.[idx];
              return (
                <div key={idx} className="tc-card glass-card">
                  <div
                    className="tc-header"
                    onClick={() => setExpandedTc(isExpanded ? null : idx + 1)}
                  >
                    <div className="tc-title">
                      <span>Sample Case {idx + 1}</span>
                      {tcResult && (
                        <span className={`status-badge ${tcResult.status?.badgeClass || ''}`}>
                          {tcResult.status?.icon} {tcResult.status?.label}
                        </span>
                      )}
                    </div>
                    <button type="button" className="btn-icon">
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="tc-details">
                      <div className="tc-block">
                        <label>Input</label>
                        <pre>{typeof tc.input === 'object' ? JSON.stringify(tc.input) : tc.input}</pre>
                      </div>

                      {tcResult?.stdout && (
                        <div className="tc-block">
                          <label>Your Output</label>
                          <pre className="output-match">{tcResult.stdout}</pre>
                        </div>
                      )}

                      <div className="tc-block">
                        <label>Expected Output</label>
                        <pre>{typeof tc.expected === 'object' ? JSON.stringify(tc.expected) : tc.expected}</pre>
                      </div>

                      {tcResult && (
                        <div className="tc-meta-row">
                          <span><Clock size={12} /> {tcResult.runtimeMs} ms</span>
                          <span><HardDrive size={12} /> {tcResult.memoryMb} MB</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {!isExecuting && activeTab === 'custom' && (
          <div className="oj-custom-input-wrap">
            <label className="section-label">Enter Custom Stdin Inputs</label>
            <textarea
              rows={6}
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="e.g. nums = [3, 2, 4], target = 6"
            />
            <div className="custom-actions">
              <button type="button" className="btn btn-secondary btn-sm" onClick={onRun}>
                <Play size={14} /> Run with Custom Input
              </button>
            </div>
          </div>
        )}

        {!isExecuting && activeTab === 'output' && (
          <div className="oj-console-output">
            {executionResult ? (
              <div className="output-console-box">
                <div className="console-meta-bar">
                  <span className={`status-badge ${executionResult.status?.badgeClass}`}>
                    {executionResult.status?.icon} {executionResult.status?.label}
                  </span>
                  <span>Execution Time: {executionResult.runtimeMs} ms</span>
                  <span>Memory: {executionResult.memoryMb} MB</span>
                </div>

                {executionResult.errorText ? (
                  <div className="error-log-box">
                    <h4>{executionResult.status?.label}</h4>
                    <pre>{executionResult.errorText}</pre>
                  </div>
                ) : (
                  <div className="stdout-log-box">
                    <h4>Standard Output</h4>
                    <pre>{executionResult.sampleResults?.[0]?.stdout || executionResult.output || 'No output produced.'}</pre>
                  </div>
                )}
              </div>
            ) : (
              <div className="empty-console">
                <Terminal size={32} />
                <p>Click <strong>Run Code</strong> or <strong>Submit Solution</strong> to view compilation and stdout logs.</p>
              </div>
            )}
          </div>
        )}

        {!isExecuting && activeTab === 'verdict' && (
          <div className="oj-verdict-view">
            {executionResult ? (
              <div className={`verdict-card glass-card ${executionResult.status?.code === 'ACCEPTED' ? 'verdict-pass' : 'verdict-fail'}`}>
                <div className="verdict-header">
                  <div className="verdict-badge-large">
                    <span className="verdict-icon">{executionResult.status?.icon}</span>
                    <h2>{executionResult.status?.label}</h2>
                  </div>
                  <span className="sub-id">{executionResult.submissionId}</span>
                </div>

                <div className="verdict-test-progress">
                  <strong>Test Cases Passed: {executionResult.passedCount} / {executionResult.totalTestCases}</strong>
                  <div className="test-progress-bar">
                    <div
                      className="fill"
                      style={{ width: `${(executionResult.passedCount / Math.max(1, executionResult.totalTestCases)) * 100}%` }}
                    />
                  </div>
                  <div className="test-counts">
                    <span>Sample: {executionResult.samplePassed} / {executionResult.totalSample}</span>
                    <span>Hidden: {executionResult.hiddenPassed} / {executionResult.totalHidden}</span>
                  </div>
                </div>

                {executionResult.status?.code === 'ACCEPTED' && (
                  <div className="percentile-stats-grid">
                    <div className="percentile-box">
                      <Clock size={18} />
                      <div>
                        <strong>{executionResult.runtimeMs} ms</strong>
                        <span>Faster than {executionResult.runtimePercentile}% of submissions</span>
                      </div>
                    </div>

                    <div className="percentile-box">
                      <HardDrive size={18} />
                      <div>
                        <strong>{executionResult.memoryMb} MB</strong>
                        <span>Better than {executionResult.memoryPercentile}% of submissions</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="empty-console">
                <Trophy size={32} />
                <p>No submission recorded yet. Click <strong>Submit</strong> to run against all hidden test cases.</p>
              </div>
            )}
          </div>
        )}

        {!isExecuting && activeTab === 'analytics' && (
          <div className="oj-analytics-view">
            <h4 className="section-label">Runtime & Memory Percentile Distribution</h4>
            <div className="charts-grid">
              <div className="chart-box glass-card">
                <h5>Runtime Distribution (ms)</h5>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={runtimeChartData}>
                    <XAxis dataKey="range" stroke="var(--text-muted)" tickLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface-card)', borderRadius: '12px' }} />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                      {runtimeChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.user ? 'var(--color-success)' : 'var(--color-primary)'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-box glass-card">
                <h5>Memory Distribution (MB)</h5>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={memoryChartData}>
                    <XAxis dataKey="range" stroke="var(--text-muted)" tickLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface-card)', borderRadius: '12px' }} />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                      {memoryChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.user ? 'var(--color-success)' : 'var(--color-secondary)'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {!isExecuting && activeTab === 'history' && (
          <div className="oj-history-view">
            {submissions.length > 0 ? (
              <table className="oj-history-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Status</th>
                    <th>Runtime</th>
                    <th>Memory</th>
                    <th>Language</th>
                    <th>Timestamp</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((sub, i) => (
                    <tr key={sub.id || i}>
                      <td><code>{sub.submissionId || `#${i + 1}`}</code></td>
                      <td>
                        <span className={`status-badge ${sub.status?.badgeClass || (sub.status === 'Accepted' ? 'status-accepted' : 'status-wa')}`}>
                          {sub.status?.label || sub.status}
                        </span>
                      </td>
                      <td>{sub.runtimeMs ? `${sub.runtimeMs} ms` : '38 ms'}</td>
                      <td>{sub.memoryMb ? `${sub.memoryMb} MB` : '14 MB'}</td>
                      <td className="lang-tag">{sub.language || language}</td>
                      <td>{sub.timestamp || 'Just now'}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-secondary btn-xs"
                          onClick={() => onLoadSubmission && onLoadSubmission(sub)}
                        >
                          View Code
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-console">
                <History size={32} />
                <p>No submission history for this problem yet.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
