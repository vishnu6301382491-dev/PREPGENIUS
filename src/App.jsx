import React, { lazy, Suspense, useState, useEffect, useMemo, useContext } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import MobileBottomNav from './components/MobileBottomNav';
import Login from './components/Login';
import Signup from './components/Signup';
import { ThemeContext } from './contexts/ThemeContext';

import { dsaQuestions } from './data/dsaQuestions';
import { codingPracticeQuestions } from './data/codingQuestionBank';
import { aptitudeQuestions } from './data/aptitudeQuestions';
import { subjectQuestions } from './data/subjectQuestions';
import './App.css';

const Dashboard = lazy(() => import('./components/Dashboard'));
const Roadmap = lazy(() => import('./components/Roadmap'));
const QuestionBank = lazy(() => import('./components/QuestionBank'));
const CodingWorkspace = lazy(() => import('./components/CodingWorkspace'));
const MockAssessments = lazy(() => import('./components/MockAssessments'));
const AIInterviewAssistant = lazy(() => import('./components/AIInterviewAssistant'));
const ResourceHub = lazy(() => import('./components/ResourceHub'));
const Leaderboard = lazy(() => import('./components/Leaderboard'));
const ProfileSettings = lazy(() => import('./components/ProfileSettings'));

export default function App() {
  const { theme, toggle } = useContext(ThemeContext);
  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const [generatedQuestionsReady, setGeneratedQuestionsReady] = useState(false);
  const [generatedQuestionsError, setGeneratedQuestionsError] = useState(null);

  // All questions merged into one unified array
  const allQuestions = useMemo(() => [
    ...dsaQuestions,
    ...codingPracticeQuestions,
    ...generatedQuestions,
    ...aptitudeQuestions,
    ...subjectQuestions,
  ].reduce((acc, question) => {
    if (!acc.some(item => item.id === question.id)) acc.push(question);
    return acc;
  }, []), [generatedQuestions]);
  const codingQuestions = useMemo(() => allQuestions.filter(question => question.questionType === 'coding'), [allQuestions]);

  // Navigation Routing Tab
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return window.innerWidth <= 1200;
    } catch {
      return false;
    }
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  // Auth state
  const [authToken, setAuthToken] = useState(() => sessionStorage.getItem('pg_auth_token') || localStorage.getItem('pg_auth_token') || null);
  const [userProfile, setUserProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pg_profile') || 'null'); } catch { return null; }
  });
  const [showingSignup, setShowingSignup] = useState(false);
  const [selectedQuestionId, setSelectedQuestionId] = useState('two-sum');

  // LocalStorage-persisted state
  const [solvedQuestions, setSolvedQuestions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pg_solved') || '{}'); } catch { return {}; }
  });

  const [mcqAnswers, setMcqAnswers] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pg_mcq_answers') || '{}'); } catch { return {}; }
  });

  const [bookmarks, setBookmarks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pg_bookmarks') || '{}'); } catch { return {}; }
  });

  const [resourceBookmarks, setResourceBookmarks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pg_res_bookmarks') || '{}'); } catch { return {}; }
  });

  const [userXP, setUserXP] = useState(() => {
    return parseInt(localStorage.getItem('pg_xp') || '0', 10);
  });

  const [userLevel, setUserLevel] = useState(() => {
    return parseInt(localStorage.getItem('pg_level') || '1', 10);
  });

  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem('pg_streak') || '3', 10);
  });

  const [lastActiveDate, setLastActiveDate] = useState(() => {
    return localStorage.getItem('pg_last_active') || new Date().toISOString().split('T')[0];
  });

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pg_profile') || 'null') || {
        targetCompany: 'Google',
        language: 'javascript',
        experience: 'Intermediate',
        fullName: 'Software Engineer Candidate'
      };
    } catch {
      return { targetCompany: 'Google', language: 'javascript', experience: 'Intermediate', fullName: 'Software Engineer Candidate' };
    }
  });

  // Keep profile in sync with auth profile
  useEffect(() => {
    if (userProfile) setProfile(userProfile);
  }, [userProfile]);

  const [customCode, setCustomCode] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pg_custom_code') || '{}'); } catch { return {}; }
  });

  const [submissions, setSubmissions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pg_submissions') || '[]'); } catch { return []; }
  });

  const [mockHistory, setMockHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pg_mock_history') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    let cancelled = false;

    if (!authToken) {
      setGeneratedQuestions([]);
      setGeneratedQuestionsReady(false);
      setGeneratedQuestionsError(null);
      return () => {};
    }

    const loadGeneratedQuestions = async () => {
      setGeneratedQuestionsReady(false);
      setGeneratedQuestionsError(null);

      try {
        const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
        const response = await fetch(`${baseUrl}data/generated/questions.json`);
        if (!response.ok) {
          throw new Error(`Failed to load generated questions (${response.status})`);
        }

        const data = await response.json();
        if (!cancelled) {
          setGeneratedQuestions(Array.isArray(data?.questions) ? data.questions : []);
        }
      } catch (error) {
        if (!cancelled) {
          console.warn('PrepGenius generated questions could not be loaded.', error);
          setGeneratedQuestions([]);
          setGeneratedQuestionsError(error instanceof Error ? error.message : String(error));
        }
      } finally {
        if (!cancelled) {
          setGeneratedQuestionsReady(true);
        }
      }
    };

    loadGeneratedQuestions();

    return () => {
      cancelled = true;
    };
  }, [authToken]);

  // Sync to localStorage
  useEffect(() => { localStorage.setItem('pg_solved', JSON.stringify(solvedQuestions)); }, [solvedQuestions]);
  useEffect(() => { localStorage.setItem('pg_mcq_answers', JSON.stringify(mcqAnswers)); }, [mcqAnswers]);
  useEffect(() => { localStorage.setItem('pg_bookmarks', JSON.stringify(bookmarks)); }, [bookmarks]);
  useEffect(() => { localStorage.setItem('pg_res_bookmarks', JSON.stringify(resourceBookmarks)); }, [resourceBookmarks]);
  useEffect(() => { localStorage.setItem('pg_custom_code', JSON.stringify(customCode)); }, [customCode]);
  useEffect(() => { localStorage.setItem('pg_submissions', JSON.stringify(submissions)); }, [submissions]);
  useEffect(() => { localStorage.setItem('pg_mock_history', JSON.stringify(mockHistory)); }, [mockHistory]);
  useEffect(() => { localStorage.setItem('pg_profile', JSON.stringify(profile)); }, [profile]);

  useEffect(() => {
    localStorage.setItem('pg_xp', userXP.toString());
    const newLvl = Math.max(1, Math.floor(userXP / 500) + 1);
    if (newLvl !== userLevel) {
      setUserLevel(newLvl);
      localStorage.setItem('pg_level', newLvl.toString());
    }
  }, [userXP, userLevel]);

  useEffect(() => { localStorage.setItem('pg_streak', streak.toString()); }, [streak]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Streak management
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem('pg_last_active', today);
    if (lastActiveDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      if (lastActiveDate !== yesterdayStr) setStreak(1);
      setLastActiveDate(today);
    }
  }, [lastActiveDate]);

  // ─── Actions ───────────────────────────────────────────────────────────────
  const markQuestionSolved = (id) => {
    if (!solvedQuestions[id]) {
      const today = new Date().toISOString().split('T')[0];
      setSolvedQuestions(prev => ({ ...prev, [id]: true, [today]: true }));
      setUserXP(prev => prev + 100);
      if (lastActiveDate !== today) setStreak(prev => prev + 1);
    }
  };

  const toggleSolved = (id) => {
    if (solvedQuestions[id]) {
      const copy = { ...solvedQuestions };
      delete copy[id];
      setSolvedQuestions(copy);
      setUserXP(prev => Math.max(0, prev - 100));
    } else {
      markQuestionSolved(id);
    }
  };

  const saveMcqAnswer = (questionId, answerIndex, isCorrect) => {
    setMcqAnswers(prev => ({ ...prev, [questionId]: { answerIndex, isCorrect } }));
    if (isCorrect && !solvedQuestions[questionId]) {
      markQuestionSolved(questionId);
    }
  };

  const toggleBookmark = (id) => {
    setBookmarks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleResourceBookmark = (id) => {
    setResourceBookmarks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const saveCustomCode = (key, codeVal) => {
    setCustomCode(prev => ({ ...prev, [key]: codeVal }));
  };

  const addSubmission = (sub) => {
    setSubmissions(prev => [sub, ...prev].slice(0, 200));
  };

  const addMockRecord = (record) => {
    setMockHistory(prev => [record, ...prev].slice(0, 50));
  };

  const updateProfile = (newProf) => { setProfile(newProf); };
  const addUserXP = (xpVal) => { setUserXP(prev => prev + xpVal); };

  // Auth helpers
  const handleLogin = ({ token, profile }) => {
    setAuthToken(token);
    setUserProfile(profile);
    setActiveTab('dashboard');
  };
  const handleSignup = ({ token, profile }) => {
    setAuthToken(token);
    setUserProfile(profile);
    setActiveTab('dashboard');
  };
  const handleLogout = () => {
    setAuthToken(null);
    setUserProfile(null);
    setMobileSidebarOpen(false);
    try { localStorage.removeItem('pg_auth_token'); sessionStorage.removeItem('pg_auth_token'); localStorage.removeItem('pg_profile'); } catch {}
    setActiveTab('dashboard');
  };

  const navigateTo = (tab) => {
    setActiveTab(tab);
    setMobileSidebarOpen(false);
  };

  if (authToken && !generatedQuestionsReady) {
    return (
      <div className={`app-shell ${theme === 'light' ? 'theme-light' : 'theme-dark'}`}>
        <main className="app-main" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
          <div className="glass-card" style={{ padding: '1.5rem 1.75rem', maxWidth: '520px', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Loading your practice library</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              We are fetching the generated question catalog outside the main bundle so the app starts faster.
            </p>
            {generatedQuestionsError && (
              <p style={{ marginTop: '0.75rem', color: 'var(--color-warning)', fontSize: '0.9rem' }}>
                {generatedQuestionsError}
              </p>
            )}
          </div>
        </main>
      </div>
    );
  }

  // ─── Router ────────────────────────────────────────────────────────────────
  const renderActiveComponent = () => {
    const sharedProps = {
      allQuestions,
      solvedQuestions,
      mcqAnswers,
      bookmarks,
      setActiveTab,
      setSelectedQuestionId,
      profile,
    };
    // If not authenticated, render login/signup views only
    if (!authToken) {
      return showingSignup ? (
        <Signup onSignup={(data) => { handleSignup(data); setShowingSignup(false); }} goToLogin={() => setShowingSignup(false)} />
      ) : (
        <Login onLogin={(data) => handleLogin(data)} goToSignup={() => setShowingSignup(true)} />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            {...sharedProps}
            questions={allQuestions}
            userXP={userXP}
            userLevel={userLevel}
            streak={streak}
            mockHistory={mockHistory}
            submissions={submissions}
          />
        );
      case 'roadmap':
        return (
          <Roadmap
            {...sharedProps}
            questions={dsaQuestions}
          />
        );
      case 'qbank':
        return (
          <QuestionBank
            {...sharedProps}
            questions={allQuestions}
            submissions={submissions}
            mockHistory={mockHistory}
            toggleSolved={toggleSolved}
            toggleBookmark={toggleBookmark}
            saveMcqAnswer={saveMcqAnswer}
          />
        );
      case 'workspace':
        return (
          <CodingWorkspace
            questions={codingQuestions}
            selectedQuestionId={selectedQuestionId}
            setSelectedQuestionId={setSelectedQuestionId}
            solvedQuestions={solvedQuestions}
            markQuestionSolved={markQuestionSolved}
            customCode={customCode}
            saveCustomCode={saveCustomCode}
            submissions={submissions}
            addSubmission={addSubmission}
            profile={profile}
          />
        );
      case 'mock':
        return (
          <MockAssessments
            allQuestions={allQuestions}
            dsaQuestions={dsaQuestions}
            aptitudeQuestions={aptitudeQuestions}
            subjectQuestions={subjectQuestions}
            userXP={userXP}
            addUserXP={addUserXP}
            mockHistory={mockHistory}
            addMockRecord={addMockRecord}
            setActiveTab={setActiveTab}
          />
        );
      case 'ai':
        return <AIInterviewAssistant />;
      case 'resources':
        return (
          <ResourceHub
            resourceBookmarks={resourceBookmarks}
            toggleResourceBookmark={toggleResourceBookmark}
          />
        );
      case 'leaderboard':
        return (
          <Leaderboard
            userXP={userXP}
            userLevel={userLevel}
            streak={streak}
            solvedQuestions={solvedQuestions}
            mockHistory={mockHistory}
          />
        );
      case 'company-prep':
      case 'aptitude-prep':
      case 'subject-prep':
        return (
          <QuestionBank
            {...sharedProps}
            questions={allQuestions}
            submissions={submissions}
            mockHistory={mockHistory}
            toggleSolved={toggleSolved}
            toggleBookmark={toggleBookmark}
            saveMcqAnswer={saveMcqAnswer}
          />
        );
      case 'settings':
        return <ProfileSettings profile={profile} updateProfile={updateProfile} />;
      default:
        return <div>Page Not Found</div>;
    }
  };

  return !authToken ? (
    showingSignup ? (
      <Signup onSignup={(data) => { handleSignup(data); setShowingSignup(false); }} goToLogin={() => setShowingSignup(false)} />
    ) : (
      <Login onLogin={(data) => handleLogin(data)} goToSignup={() => setShowingSignup(true)} />
    )
  ) : (
    <div className={`app-shell ${theme === 'light' ? 'theme-light' : 'theme-dark'} ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${mobileSidebarOpen ? 'sidebar-mobile-open' : ''}`}>
      <TopNav
        activeTab={activeTab}
        onNavigate={navigateTo}
        theme={theme}
        toggleTheme={toggle}
        userProfile={profile}
        onToggleSidebar={() => setMobileSidebarOpen((value) => !value)}
        onLogout={handleLogout}
      />

      <Sidebar
        activeTab={activeTab}
        onNavigate={navigateTo}
        userXP={userXP}
        userLevel={userLevel}
        streak={streak}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((value) => !value)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <main className="app-main">
        <Suspense
          fallback={(
            <div className="glass-card" style={{ padding: '1.5rem 1.75rem', maxWidth: '520px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ marginBottom: '0.5rem' }}>Loading this section</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                The selected screen is being split into a separate chunk so the app shell stays lightweight.
              </p>
            </div>
          )}
        >
          {renderActiveComponent()}
        </Suspense>
      </main>

      <MobileBottomNav activeTab={activeTab} onNavigate={navigateTo} />
    </div>
  );
}
