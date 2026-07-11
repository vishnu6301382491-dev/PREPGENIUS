import React, { useState, useEffect, useRef } from 'react';
import { Clock, ArrowRight, CheckCircle2, XCircle, ChevronLeft, ChevronRight, ShieldAlert, Trophy } from 'lucide-react';

const MOCK_TESTS = [
  // ── Coding Assessments ────────────────────────────────────────────────────
  {
    id: 'coding-beginner', category: 'Coding', title: 'Beginner Coding Assessment',
    company: 'General', duration: 30, type: 'coding', difficulty: 'Easy',
    questionIds: ['two-sum', 'valid-anagram'],
    description: 'Fundamental array and string problems for freshers. Focus on correctness.'
  },
  {
    id: 'coding-intermediate', category: 'Coding', title: 'Intermediate Coding Assessment',
    company: 'General', duration: 45, type: 'coding', difficulty: 'Medium',
    questionIds: ['valid-parentheses', 'reverse-linked-list'],
    description: 'Stack and linked list manipulation problems at SDE-I level.'
  },
  {
    id: 'coding-advanced', category: 'Coding', title: 'Advanced Coding Assessment',
    company: 'General', duration: 60, type: 'coding', difficulty: 'Hard',
    questionIds: ['coin-change', 'binary-tree-inorder'],
    description: 'Dynamic programming and tree traversal — targeting senior SDE roles.'
  },
  // ── Company Tests ─────────────────────────────────────────────────────────
  {
    id: 'tcs-nqt', category: 'Company', title: 'TCS NQT Simulation',
    company: 'TCS', duration: 90, type: 'mixed', difficulty: 'Easy/Medium',
    subjectIds: ['apt-q-001', 'apt-q-002', 'apt-q-003', 'apt-l-001', 'apt-l-002', 'apt-v-001', 'apt-v-002', 'apt-v-003'],
    description: 'Comprehensive simulation of TCS National Qualifier Test covering Numerical, Logical, and Verbal sections.'
  },
  {
    id: 'infosys-sim', category: 'Company', title: 'Infosys Placement Assessment',
    company: 'Infosys', duration: 60, type: 'mixed', difficulty: 'Easy/Medium',
    subjectIds: ['apt-l-001', 'apt-l-002', 'apt-l-004', 'sub-oop-001', 'sub-oop-002', 'sub-dbms-001'],
    questionIds: ['two-sum'],
    description: 'Infosys online assessment covering reasoning, CS fundamentals, and one quick coding screen.'
  },
  {
    id: 'amazon-sim', category: 'Company', title: 'Amazon SDE Coding Round',
    company: 'Amazon', duration: 60, type: 'coding', difficulty: 'Medium',
    questionIds: ['two-sum', 'coin-change'],
    description: 'Amazon-style two-problem coding assessment targeting DSA fundamentals.'
  },
  {
    id: 'accenture-sim', category: 'Company', title: 'Accenture / Cognizant / Wipro Aptitude Round',
    company: 'Accenture', duration: 45, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['apt-q-001', 'apt-q-003', 'apt-l-001', 'apt-v-001', 'apt-v-003'],
    description: 'Shared aptitude and verbal screening pattern commonly seen across service-based companies.'
  },
  {
    id: 'microsoft-sim', category: 'Company', title: 'Microsoft Software Engineer Simulation',
    company: 'Microsoft', duration: 60, type: 'coding', difficulty: 'Medium/Hard',
    questionIds: ['valid-parentheses', 'binary-tree-inorder'],
    description: 'Pure DSA-focused coding round with emphasis on clean implementation and edge-case handling.'
  },
  {
    id: 'google-sim', category: 'Company', title: 'Google L4 Software Engineer Simulation',
    company: 'Google', duration: 45, type: 'coding', difficulty: 'Medium/Hard',
    questionIds: ['valid-parentheses', 'climbing-stairs'],
    description: 'Google-style coding interview focusing on optimal time complexity and clean code.'
  },
  // ── Subject Tests ─────────────────────────────────────────────────────────
  {
    id: 'test-oop', category: 'Subject', title: 'OOP Assessment',
    company: 'General', duration: 20, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['sub-oop-001', 'sub-oop-002', 'sub-oop-003', 'sub-oop-004'],
    description: 'Test your Object-Oriented Programming knowledge — pillars, SOLID, and patterns.'
  },
  {
    id: 'test-dbms', category: 'Subject', title: 'DBMS Assessment',
    company: 'General', duration: 20, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['sub-dbms-001', 'sub-dbms-002', 'sub-dbms-003', 'sub-dbms-004'],
    description: 'ACID properties, normalization, joins, and indexing fundamentals.'
  },
  {
    id: 'test-os', category: 'Subject', title: 'Operating Systems Assessment',
    company: 'General', duration: 20, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['sub-os-001', 'sub-os-002', 'sub-os-003', 'sub-os-004'],
    description: 'Processes, threads, scheduling, deadlocks, and memory management.'
  },
  {
    id: 'test-cn', category: 'Subject', title: 'Computer Networks Assessment',
    company: 'General', duration: 20, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['sub-cn-001', 'sub-cn-002', 'sub-cn-003', 'sub-cn-004'],
    description: 'OSI Model, TCP vs UDP, HTTP/HTTPS, and DNS fundamentals.'
  },
  {
    id: 'test-sql', category: 'Subject', title: 'SQL Assessment',
    company: 'General', duration: 20, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['sub-sql-001', 'sub-sql-002', 'sub-sql-003'],
    description: 'GROUP BY, HAVING, JOINs, subqueries, and key constraints.'
  },
  // ── Aptitude Tests ────────────────────────────────────────────────────────
  {
    id: 'test-quant', category: 'Aptitude', title: 'Quantitative Aptitude Test',
    company: 'General', duration: 25, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['apt-q-001', 'apt-q-002', 'apt-q-003', 'apt-q-004', 'apt-q-005', 'apt-q-006'],
    description: 'Speed, Percentages, CI/SI, Time & Work — essential quant topics.'
  },
  {
    id: 'test-logical', category: 'Aptitude', title: 'Logical Reasoning Test',
    company: 'General', duration: 20, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['apt-l-001', 'apt-l-002', 'apt-l-003', 'apt-l-004', 'apt-l-005'],
    description: 'Number Series, Coding-Decoding, Blood Relations, Syllogism, Seating.'
  },
  {
    id: 'test-verbal', category: 'Aptitude', title: 'Verbal Ability Test',
    company: 'General', duration: 20, type: 'mcq', difficulty: 'Easy/Medium',
    subjectIds: ['apt-v-001', 'apt-v-002', 'apt-v-003', 'apt-v-004'],
    description: 'Synonyms, Antonyms, Grammar, and Reading Comprehension.'
  },
];

const CATEGORY_COLORS = {
  Coding: { bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.25)', accent: 'var(--color-primary)' },
  Company: { bg: 'rgba(6,182,212,0.08)', border: 'rgba(6,182,212,0.25)', accent: 'var(--color-secondary)' },
  Subject: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', accent: 'var(--color-success)' },
  Aptitude: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', accent: 'var(--color-warning)' },
};

export default function MockAssessments({
  allQuestions, dsaQuestions, aptitudeQuestions, subjectQuestions,
  userXP, addUserXP, mockHistory, addMockRecord, setActiveTab
}) {
  const [activeCategoryTab, setActiveCategoryTab] = useState('Coding');
  const [activeExam, setActiveExam] = useState(null);
  const [examQuestions, setExamQuestions] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examReport, setExamReport] = useState(null);
  const [codingAnswers, setCodingAnswers] = useState({});
  const timerRef = useRef(null);

  const CATEGORIES = ['Coding', 'Company', 'Subject', 'Aptitude'];

  // Timer
  useEffect(() => {
    if (activeExam && !examSubmitted && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && activeExam && !examSubmitted) {
      handleSubmitExam(true);
    }
    return () => clearInterval(timerRef.current);
  }, [activeExam, timeLeft, examSubmitted]);

  const formatTime = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const startExam = (test) => {
    let qs = [];
    if (test.type === 'coding') {
      qs = (test.questionIds || []).map(id => allQuestions.find(q => q.id === id)).filter(Boolean);
    } else if (test.type === 'mixed') {
      qs = [
        ...(test.subjectIds || []).map(id => allQuestions.find(q => q.id === id)).filter(Boolean),
        ...(test.questionIds || []).map(id => allQuestions.find(q => q.id === id)).filter(Boolean),
      ];
    } else {
      qs = (test.subjectIds || []).map(id => allQuestions.find(q => q.id === id)).filter(Boolean);
    }
    setExamQuestions(qs);
    setActiveExam(test);
    setTimeLeft(test.duration * 60);
    setCurrentIdx(0);
    setUserAnswers({});
    setCodingAnswers({});
    setExamSubmitted(false);
    setExamReport(null);
  };

  const handleMcqAnswer = (qId, optIdx) => {
    if (userAnswers[qId] !== undefined) return;
    setUserAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmitExam = (auto = false) => {
    clearInterval(timerRef.current);
    setExamSubmitted(true);

    const elapsedSec = (activeExam.duration * 60) - timeLeft;
    const results = examQuestions.map(q => {
      if (q.questionType === 'coding') {
        const hasCode = codingAnswers[q.id] && codingAnswers[q.id].trim().length > 30;
        return { id: q.id, title: q.title, type: 'coding', status: hasCode ? 'Attempted' : 'Skipped', score: hasCode ? 40 : 0 };
      } else {
        const selected = userAnswers[q.id];
        const isCorrect = selected === q.correctAnswer;
        return { id: q.id, title: q.title, type: 'mcq', status: selected !== undefined ? (isCorrect ? 'Correct' : 'Wrong') : 'Skipped', score: isCorrect ? 10 : 0, selected, correct: q.correctAnswer };
      }
    });

    const totalScore = results.reduce((s, r) => s + r.score, 0);
    const maxScore = examQuestions.reduce((s, q) => s + (q.questionType === 'coding' ? 40 : 10), 0);
    const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    const xpAwarded = Math.round(pct * 2);

    const report = {
      testId: activeExam.id,
      title: activeExam.title,
      score: pct,
      rawScore: totalScore,
      maxScore,
      timeSpent: `${Math.floor(elapsedSec / 60)}m ${elapsedSec % 60}s`,
      date: new Date().toLocaleDateString(),
      xpAwarded,
      results,
      autoSubmit: auto
    };

    setExamReport(report);
    addUserXP(xpAwarded);
    addMockRecord(report);
  };

  // ── Exam Mode ──────────────────────────────────────────────────────────────
  if (activeExam && !examReport) {
    const currentQ = examQuestions[currentIdx];
    const isCoding = currentQ?.questionType === 'coding';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minHeight: '85vh', backgroundColor: '#090d16', borderRadius: '12px', border: '2px solid rgba(139,92,246,0.3)', padding: '1.25rem' }}>
        {/* Exam Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--color-danger)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.35rem' }}><ShieldAlert size={13} /> LIVE EXAM MODE</span>
            <h3>{activeExam.title}</h3>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {examQuestions.map((_, i) => (
                <button key={i} onClick={() => setCurrentIdx(i)} style={{ width: '28px', height: '28px', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: i === currentIdx ? 'var(--color-primary)' : (userAnswers[examQuestions[i].id] !== undefined || codingAnswers[examQuestions[i].id]) ? 'rgba(16,185,129,0.3)' : 'transparent', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700 }}>{i + 1}</button>
              ))}
            </div>
            <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: timeLeft < 120 ? 'var(--color-danger)' : 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 0.75rem', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: '6px', border: '1px solid var(--border-color)' }}><Clock size={16} /> {formatTime(timeLeft)}</span>
            <button className="btn btn-danger" onClick={() => handleSubmitExam(false)}>Submit Exam</button>
          </div>
        </div>

        {/* Question Area */}
        {currentQ && (
          <div style={{ display: 'grid', gridTemplateColumns: isCoding ? '1fr 1fr' : '1fr', gap: '1rem', flexGrow: 1 }}>
            {/* Description */}
            <div className="workspace-panel" style={{ height: '500px' }}>
              <div className="panel-header">
                <h4>Q{currentIdx + 1}: {currentQ.title}</h4>
                <span className={`badge badge-${currentQ.difficulty.toLowerCase()}`}>{currentQ.difficulty}</span>
              </div>
              <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>{currentQ.description}</p>
                {/* MCQ options */}
                {!isCoding && currentQ.options && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {currentQ.options.map((opt, i) => {
                      const isSelected = userAnswers[currentQ.id] === i;
                      return (
                        <div key={i} onClick={() => handleMcqAnswer(currentQ.id, i)}
                          style={{ padding: '0.75rem 1rem', backgroundColor: isSelected ? 'var(--color-primary-glow)' : 'rgba(255,255,255,0.02)', border: `1px solid ${isSelected ? 'var(--color-primary)' : 'var(--border-color)'}`, borderRadius: '8px', cursor: userAnswers[currentQ.id] !== undefined ? 'default' : 'pointer', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                          <span style={{ width: '24px', height: '24px', borderRadius: '50%', border: `2px solid ${isSelected ? 'var(--color-primary)' : 'var(--border-color)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0, color: isSelected ? 'var(--color-primary)' : 'var(--text-muted)' }}>{String.fromCharCode(65 + i)}</span>
                          <span style={{ fontSize: '0.9rem' }}>{opt}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Coding Editor */}
            {isCoding && (
              <div className="workspace-panel" style={{ height: '500px', display: 'flex', flexDirection: 'column' }}>
                <div className="panel-header"><span>JavaScript Workspace</span></div>
                <textarea
                  className="editor-textarea"
                  style={{ flexGrow: 1, background: '#070a12', padding: '1rem', border: 'none', resize: 'none', color: '#8be9fd', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}
                  value={codingAnswers[currentQ.id] || ''}
                  onChange={e => setCodingAnswers(prev => ({ ...prev, [currentQ.id]: e.target.value }))}
                  placeholder={currentQ.templates?.javascript || '// Write your code here...'}
                />
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
          <button className="btn btn-secondary" onClick={() => setCurrentIdx(i => Math.max(0, i - 1))} disabled={currentIdx === 0}><ChevronLeft size={16} /> Previous</button>
          <button className="btn btn-primary" onClick={() => setCurrentIdx(i => Math.min(examQuestions.length - 1, i + 1))} disabled={currentIdx === examQuestions.length - 1}>Next <ChevronRight size={16} /></button>
        </div>
      </div>
    );
  }

  // ── Report Card ────────────────────────────────────────────────────────────
  if (examReport) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="glass-card" style={{ border: `2px solid ${examReport.score >= 60 ? 'var(--color-success)' : 'var(--color-warning)'}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3>{examReport.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Completed {examReport.date} · {examReport.timeSpent} elapsed</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: examReport.score >= 60 ? 'var(--color-success)' : 'var(--color-warning)', fontFamily: 'var(--font-title)' }}>{examReport.score}%</div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{examReport.rawScore}/{examReport.maxScore} pts</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginBottom: '1.5rem' }}>
            <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>XP Awarded</p><p style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-warning)' }}>+{examReport.xpAwarded} XP</p></div>
            <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Time Spent</p><p style={{ fontSize: '1.2rem', fontWeight: 700 }}>{examReport.timeSpent}</p></div>
            <div><p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Result</p><p style={{ fontSize: '1.2rem', fontWeight: 700, color: examReport.score >= 60 ? 'var(--color-success)' : 'var(--color-danger)' }}>{examReport.score >= 60 ? '✅ Passed' : '❌ Needs Improvement'}</p></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {examReport.results.map((res, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 1rem', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
                <span style={{ fontWeight: 600 }}>Q{i + 1}: {res.title}</span>
                <span style={{ color: res.status === 'Correct' || res.status === 'Attempted' ? 'var(--color-success)' : res.status === 'Wrong' ? 'var(--color-danger)' : 'var(--text-muted)', fontWeight: 600 }}>
                  {res.status === 'Correct' ? '✅' : res.status === 'Wrong' ? '❌' : '⏭️'} {res.status} · +{res.score} pts
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-primary" onClick={() => { setExamReport(null); setActiveExam(null); }}>Try Another Test</button>
            <button className="btn btn-secondary" onClick={() => setActiveTab('dashboard')}>Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  // ── Test Selection ─────────────────────────────────────────────────────────
  const categoryTests = MOCK_TESTS.filter(t => t.category === activeCategoryTab);
  const colors = CATEGORY_COLORS[activeCategoryTab];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="page-header">
        <div>
          <h2>Mock Assessments & Exam Engine</h2>
          <p className="page-subtitle">Expanded exam suites across Coding, Company-specific, CS Subject, and Aptitude tests.</p>
        </div>
      </div>

      {/* Category Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCategoryTab(cat)}
            className={`btn ${activeCategoryTab === cat ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.6rem 1.25rem' }}>
            {cat === 'Coding' ? '💻' : cat === 'Company' ? '🏢' : cat === 'Subject' ? '📚' : '🧠'} {cat}
          </button>
        ))}
      </div>

      {/* Test Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
        {categoryTests.map(test => (
          <div key={test.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', border: `1px solid ${colors.border}`, backgroundColor: colors.bg }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: colors.accent, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {test.company !== 'General' ? test.company : test.category}
                </span>
                <span className={`badge badge-${test.difficulty.toLowerCase().split('/')[0]}`} style={{ fontSize: '0.65rem' }}>{test.difficulty}</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', lineHeight: '1.3' }}>{test.title}</h3>
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', flexGrow: 1, lineHeight: '1.5' }}>{test.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '0.6rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={13} /> {test.duration} min</span>
              <span>{(test.questionIds || test.subjectIds || []).length} Questions</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => startExam(test)}>
              Start <ArrowRight size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* History */}
      {mockHistory.length > 0 && (
        <div className="glass-card">
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Trophy size={18} style={{ color: 'var(--color-warning)' }} /> Attempt History</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {mockHistory.slice(0, 8).map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.65rem 1rem', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '0.85rem' }}>
                <div><strong>{item.title}</strong> <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem' }}>{item.date}</span></div>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <span style={{ color: 'var(--color-warning)' }}>+{item.xpAwarded} XP</span>
                  <span style={{ color: item.score >= 60 ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 700 }}>{item.score}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
