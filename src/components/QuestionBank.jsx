import React, { useState, useMemo } from 'react';
import { Search, Star, Check, ChevronDown, ChevronUp, ExternalLink, X, Filter } from 'lucide-react';
import CodingQuestionTemplate from './CodingQuestionTemplate';

const SUBJECTS = ['All', 'DSA', 'OOP', 'DBMS', 'OS', 'CN', 'SQL', 'Aptitude', 'HR'];
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];
const TYPES = ['All', 'coding', 'mcq', 'subjective'];
const SORT_OPTIONS = [
  { value: 'default', label: 'Recently Added' },
  { value: 'difficulty-asc', label: 'Difficulty: Easy → Hard' },
  { value: 'difficulty-desc', label: 'Difficulty: Hard → Easy' },
  { value: 'attempted', label: 'Most Attempted' },
  { value: 'bookmarked', label: 'Bookmarked First' },
];
const EXAMS = ['All', 'TCS NQT', 'Infosys', 'Amazon', 'Google', 'Microsoft'];
const DIFFICULTY_ORDER = { Easy: 1, Medium: 2, Hard: 3 };
const EXAM_COMPANY_MAP = {
  'TCS NQT': ['TCS'],
  Infosys: ['Infosys'],
  Amazon: ['Amazon'],
  Google: ['Google'],
  Microsoft: ['Microsoft'],
};

export default function QuestionBank({
  questions,
  solvedQuestions,
  toggleSolved,
  bookmarks,
  toggleBookmark,
  mcqAnswers,
  saveMcqAnswer,
  setActiveTab,
  setSelectedQuestionId,
  submissions = [],
  mockHistory = [],
}) {
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [examFilter, setExamFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [expandedId, setExpandedId] = useState(null); // for MCQ inline expansion
  const allQuestions = questions || [];

  const attemptCounts = useMemo(() => {
    const counts = {};
    submissions.forEach(item => {
      if (item.questionId) counts[item.questionId] = (counts[item.questionId] || 0) + 1;
    });
    mockHistory.forEach(record => {
      (record.results || []).forEach(result => {
        if (result.id) counts[result.id] = (counts[result.id] || 0) + 1;
      });
    });
    Object.keys(mcqAnswers || {}).forEach(id => {
      counts[id] = (counts[id] || 0) + 1;
    });
    return counts;
  }, [submissions, mockHistory, mcqAnswers]);

  const filteredQuestions = useMemo(() => {
    let list = allQuestions.filter(q => {
      const searchValue = search.toLowerCase();
      const matchSearch = [q.title, q.category, q.subCategory, q.description, q.ownExplanation, q.explanation]
        .filter(Boolean)
        .some(value => String(value).toLowerCase().includes(searchValue));
      const isSubjectQuestion = ['OOP', 'DBMS', 'OS', 'CN', 'SQL', 'Aptitude', 'HR'].includes(q.category) || ['OOP', 'DBMS', 'OS', 'CN', 'SQL', 'Aptitude', 'HR'].includes(q.subCategory);
      const matchSubject = subjectFilter === 'All' ||
        (subjectFilter === 'DSA' ? !isSubjectQuestion : q.category === subjectFilter || q.subCategory === subjectFilter);
      const matchDifficulty = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
      const matchType = typeFilter === 'All' || q.questionType === typeFilter;
      const matchExam = examFilter === 'All' || ((EXAM_COMPANY_MAP[examFilter] || []).some(company => (q.companies || []).includes(company)));
      return matchSearch && matchSubject && matchDifficulty && matchType && matchExam;
    });

    // Sort
    if (sortBy === 'difficulty-asc') {
      list = [...list].sort((a, b) => (DIFFICULTY_ORDER[a.difficulty] || 0) - (DIFFICULTY_ORDER[b.difficulty] || 0));
    } else if (sortBy === 'difficulty-desc') {
      list = [...list].sort((a, b) => (DIFFICULTY_ORDER[b.difficulty] || 0) - (DIFFICULTY_ORDER[a.difficulty] || 0));
    } else if (sortBy === 'attempted') {
      list = [...list].sort((a, b) => (attemptCounts[b.id] || 0) - (attemptCounts[a.id] || 0));
    } else if (sortBy === 'bookmarked') {
      list = [...list].sort((a, b) => (bookmarks[b.id] ? 1 : 0) - (bookmarks[a.id] ? 1 : 0));
    }

    return list;
  }, [allQuestions, search, subjectFilter, difficultyFilter, typeFilter, examFilter, sortBy, bookmarks, attemptCounts]);

  const activeFilters = [
    subjectFilter !== 'All' && { key: 'subject', label: `Subject: ${subjectFilter}`, clear: () => setSubjectFilter('All') },
    difficultyFilter !== 'All' && { key: 'diff', label: `Difficulty: ${difficultyFilter}`, clear: () => setDifficultyFilter('All') },
    typeFilter !== 'All' && { key: 'type', label: `Type: ${typeFilter}`, clear: () => setTypeFilter('All') },
    examFilter !== 'All' && { key: 'exam', label: `Exam: ${examFilter}`, clear: () => setExamFilter('All') },
  ].filter(Boolean);

  const handleSolveClick = (q) => {
    if (q.questionType === 'coding') {
      setSelectedQuestionId(q.id);
      setActiveTab('workspace');
    } else {
      setExpandedId(prev => prev === q.id ? null : q.id);
    }
  };

  const handleMcqAnswer = (q, optIndex) => {
    if (mcqAnswers[q.id]) return; // already answered
    const isCorrect = optIndex === q.correctAnswer;
    saveMcqAnswer(q.id, optIndex, isCorrect);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="page-header">
        <div>
          <h2>Integrated Question Bank</h2>
          <p className="page-subtitle">
            {allQuestions.length} questions across DSA, OOP, DBMS, OS, CN, SQL, Aptitude & HR.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Row 1: Search + Sort */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.75rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search by title, topic, or keyword..."
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="form-select" style={{ width: '220px' }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
            {SORT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
        </div>

        {/* Row 2: Category Filters */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
          <select className="form-select" value={subjectFilter} onChange={e => setSubjectFilter(e.target.value)}>
            {SUBJECTS.map(s => <option key={s} value={s}>{s === 'All' ? 'All Subjects' : s}</option>)}
          </select>
          <select className="form-select" value={difficultyFilter} onChange={e => setDifficultyFilter(e.target.value)}>
            {DIFFICULTIES.map(d => <option key={d} value={d}>{d === 'All' ? 'All Difficulties' : d}</option>)}
          </select>
          <select className="form-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            {TYPES.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t === 'mcq' ? 'MCQ' : t === 'coding' ? 'Coding' : 'Subjective'}</option>)}
          </select>
          <select className="form-select" value={examFilter} onChange={e => setExamFilter(e.target.value)}>
            {EXAMS.map(exam => <option key={exam} value={exam}>{exam === 'All' ? 'All Exam Types' : exam}</option>)}
          </select>
        </div>

        {/* Active Filter Chips */}
        {activeFilters.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active:</span>
            {activeFilters.map(f => (
              <span key={f.key} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', backgroundColor: 'var(--color-primary-glow)', border: '1px solid var(--color-primary)', borderRadius: '20px', padding: '0.2rem 0.6rem', fontSize: '0.8rem', color: 'var(--color-primary-hover)' }}>
                {f.label}
                <X size={12} style={{ cursor: 'pointer' }} onClick={f.clear} />
              </span>
            ))}
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              Showing <strong>{filteredQuestions.length}</strong> of <strong>{allQuestions.length}</strong> questions
            </span>
          </div>
        )}
        {activeFilters.length === 0 && (
          <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Showing <strong>{filteredQuestions.length}</strong> of <strong>{allQuestions.length}</strong> questions
          </div>
        )}
      </div>

      {/* Question List */}
      <div className="glass-card" style={{ padding: 0 }}>
        {/* Header Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '40px 1.8fr 0.8fr 0.8fr 0.8fr 0.9fr 100px', alignItems: 'center', padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <div></div>
          <div>Problem</div>
          <div>Subject</div>
          <div>Type</div>
          <div>Difficulty</div>
          <div>Companies</div>
          <div style={{ textAlign: 'right' }}>Action</div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            No questions match the selected filters.
          </div>
        ) : (
          filteredQuestions.map(q => {
            const isSolved = !!solvedQuestions[q.id];
            const isBookmarked = !!bookmarks[q.id];
            const isExpanded = expandedId === q.id;
            const mcqState = mcqAnswers[q.id];

            return (
              <div key={q.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                {/* Main Row */}
                <div
                  style={{ display: 'grid', gridTemplateColumns: '40px 1.8fr 0.8fr 0.8fr 0.8fr 0.9fr 100px', alignItems: 'center', padding: '0.85rem 1rem', cursor: 'pointer', transition: 'background-color 0.15s ease' }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-surface-hover)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {/* Solve Checkbox */}
                  <div
                    onClick={() => toggleSolved(q.id)}
                    style={{ width: '20px', height: '20px', borderRadius: '4px', border: `2px solid ${isSolved ? 'var(--color-success)' : 'var(--border-color)'}`, backgroundColor: isSolved ? 'var(--color-success)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.15s', color: 'white' }}
                  >
                    {isSolved && <Check size={12} />}
                  </div>

                  {/* Title */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span onClick={() => toggleBookmark(q.id)} style={{ cursor: 'pointer', color: isBookmarked ? 'var(--color-warning)' : 'var(--text-muted)', flexShrink: 0 }}>
                      <Star size={15} fill={isBookmarked ? 'var(--color-warning)' : 'none'} />
                    </span>
                    <span style={{ fontWeight: 600, fontSize: '0.95rem' }} onClick={() => handleSolveClick(q)}>{q.title}</span>
                    {q.companyFrequency && (
                      <span style={{ fontSize: '0.65rem', color: 'var(--color-secondary)', backgroundColor: 'var(--color-secondary-glow)', padding: '0.1rem 0.4rem', borderRadius: '10px', whiteSpace: 'nowrap' }}>
                        🔥 {q.companyFrequency}
                      </span>
                    )}
                  </div>

                  {/* Subject */}
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{q.subCategory || q.category}</div>

                  {/* Type badge */}
                  <div>
                    <span style={{ fontSize: '0.72rem', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600, backgroundColor: q.questionType === 'coding' ? 'rgba(139,92,246,0.1)' : q.questionType === 'mcq' ? 'rgba(6,182,212,0.1)' : 'rgba(245,158,11,0.1)', color: q.questionType === 'coding' ? 'var(--color-primary)' : q.questionType === 'mcq' ? 'var(--color-secondary)' : 'var(--color-warning)', border: `1px solid ${q.questionType === 'coding' ? 'rgba(139,92,246,0.2)' : q.questionType === 'mcq' ? 'rgba(6,182,212,0.2)' : 'rgba(245,158,11,0.2)'}` }}>
                      {q.questionType === 'coding' ? '💻 Code' : q.questionType === 'mcq' ? '🔘 MCQ' : '✍️ Text'}
                    </span>
                  </div>

                  {/* Difficulty */}
                  <div>
                    <span className={`badge badge-${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                  </div>

                  {/* Company Tags */}
                  <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                    {(q.companies || []).slice(0, 2).map((c, i) => (
                      <span key={i} className="company-tag">{c}</span>
                    ))}
                    {(q.companies || []).length > 2 && (
                      <span className="company-tag" style={{ borderStyle: 'dashed' }}>+{q.companies.length - 2}</span>
                    )}
                  </div>

                  {/* Action */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      className="btn btn-primary"
                      style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                      onClick={() => handleSolveClick(q)}
                    >
                      {q.questionType === 'coding' ? 'Code' : isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>
                </div>

                {/* Expanded MCQ / Subjective Panel */}
                {isExpanded && (
                  <div style={{ padding: '1.25rem 1.25rem 1.25rem 3.5rem', backgroundColor: 'rgba(0,0,0,0.2)', borderTop: '1px solid var(--border-color)' }}>
                    {q.questionType === 'coding' ? (
                      <CodingQuestionTemplate question={q} attemptCount={attemptCounts[q.id] || 0} />
                    ) : (
                      <>
                        <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.6', marginBottom: '1.25rem' }}>{q.description}</p>

                        {/* MCQ Options */}
                        {q.questionType === 'mcq' && q.options && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1rem' }}>
                          {q.options.map((opt, i) => {
                            const isSelected = mcqState?.answerIndex === i;
                            const isCorrect = i === q.correctAnswer;
                            const isAnswered = !!mcqState;

                          let bg = 'rgba(255,255,255,0.03)';
                          let border = 'var(--border-color)';
                          if (isAnswered && isCorrect) { bg = 'rgba(16,185,129,0.1)'; border = 'var(--color-success)'; }
                          else if (isAnswered && isSelected && !isCorrect) { bg = 'rgba(239,68,68,0.1)'; border = 'var(--color-danger)'; }

                          return (
                            <div
                              key={i}
                              onClick={() => !isAnswered && handleMcqAnswer(q, i)}
                              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', backgroundColor: bg, border: `1px solid ${border}`, borderRadius: '8px', cursor: isAnswered ? 'default' : 'pointer', transition: 'all 0.15s' }}
                            >
                              <span style={{ width: '24px', height: '24px', borderRadius: '50%', border: `2px solid ${isAnswered && isCorrect ? 'var(--color-success)' : isAnswered && isSelected ? 'var(--color-danger)' : 'var(--border-color)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', flexShrink: 0 }}>
                                {String.fromCharCode(65 + i)}
                              </span>
                              <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                        )}

                        {/* Explanation (shown after answering MCQ or for subjective) */}
                        {(mcqState || q.questionType === 'subjective') && (q.explanation || q.ownExplanation || q.complexity?.explanation) && (
                          <div style={{ padding: '1rem', backgroundColor: 'rgba(6,182,212,0.05)', border: '1px dashed rgba(6,182,212,0.25)', borderRadius: '8px', marginBottom: '1rem' }}>
                            <h5 style={{ color: 'var(--color-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                              {mcqState ? (mcqState.isCorrect ? '✅ Correct!' : '❌ Incorrect') : '💡 Guidance'}
                            </h5>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{q.explanation || q.ownExplanation || q.complexity?.explanation}</p>
                          </div>
                        )}

                        {/* Hint */}
                        {(q.hint || q.hints?.[0]) && !mcqState && q.questionType !== 'subjective' && (
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>💡 Hint: {q.hint || q.hints?.[0]}</p>
                        )}

                        {/* Company Frequency + External Link */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                          {q.companyFrequency && (
                            <span style={{ fontSize: '0.78rem', color: 'var(--color-warning)' }}>🔥 {q.companyFrequency}</span>
                          )}
                          <div style={{ display: 'flex', gap: '0.5rem', marginLeft: 'auto' }}>
                            {q.externalLink && (
                              <a href={q.externalLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--color-secondary)', textDecoration: 'none' }}>
                                <ExternalLink size={13} /> External Link
                              </a>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
