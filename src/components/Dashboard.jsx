import React, { useMemo } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Code2,
  Database,
  Flame,
  Globe2,
  MessageSquareMore,
  Play,
  Rocket,
  ServerCog,
  Sparkles,
  Calculator,
  Box,
  BookOpenCheck,
  BriefcaseBusiness
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis
} from 'recharts';
import heroImage from '../assets/hero.png';

const TOPIC_ICON_MAP = {
  DSA: Code2,
  Aptitude: Calculator,
  OOP: Box,
  DBMS: Database,
  OS: ServerCog,
  CN: Globe2,
};

const QUICK_LINKS = [
  { id: 'workspace', title: 'Practice DSA', icon: Code2, description: 'Jump straight into the coding workspace.' },
  { id: 'mock', title: 'Daily Challenge', icon: Rocket, description: 'Take a fresh timed assessment.' },
  { id: 'qbank', title: 'Aptitude Quiz', icon: Calculator, description: 'Refresh your test-taking speed.' },
  { id: 'roadmap', title: 'CS Subjects', icon: BookOpenCheck, description: 'Review core concepts and weak spots.' },
  { id: 'company-prep', title: 'Company Prep', icon: BriefcaseBusiness, description: 'Focus on company-specific patterns.' },
  { id: 'ai', title: 'Interview Q&A', icon: MessageSquareMore, description: 'Practice with guided interview prompts.' },
];

function formatDateLabel(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function sameCalendarDay(a, b) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

export default function Dashboard({
  userXP,
  userLevel,
  streak,
  solvedQuestions,
  questions = [],
  setActiveTab,
  setSelectedQuestionId,
  profile,
  submissions = [],
  mockHistory = [],
}) {
  const dashboardData = useMemo(() => {
    const solvedCount = Object.keys(solvedQuestions).filter((id) => solvedQuestions[id]).length;
    const totalQuestions = questions.length;
    const completionPercent = totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;
    const acceptedSubmissions = submissions.filter((entry) => entry.status === 'Accepted').length;
    const accuracy = submissions.length > 0 ? Math.round((acceptedSubmissions / submissions.length) * 100) : Math.min(100, 62 + completionPercent / 3);
    const readiness = Math.round((completionPercent * 0.6) + (accuracy * 0.4));
    const mockTestsTaken = mockHistory.length;

    const countsByCategory = questions.reduce((acc, question) => {
      const category = question.category || 'DSA';
      if (!acc[category]) {
        acc[category] = { total: 0, solved: 0 };
      }
      acc[category].total += 1;
      if (solvedQuestions[question.id]) {
        acc[category].solved += 1;
      }
      return acc;
    }, {});

    const learningTopics = Object.entries(countsByCategory)
      .map(([category, stat]) => {
        const completion = stat.total > 0 ? Math.round((stat.solved / stat.total) * 100) : 0;
        return {
          category,
          title: category,
          completion,
          solved: stat.solved,
          total: stat.total,
          icon: TOPIC_ICON_MAP[category] || Sparkles,
        };
      })
      .sort((a, b) => b.total - a.total)
      .slice(0, 4);

    const today = new Date();
    const weeklyData = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      const submissionsForDay = submissions.filter((item) => {
        if (!item.timestamp) return false;
        const parsed = new Date(item.timestamp);
        return !Number.isNaN(parsed.getTime()) && sameCalendarDay(parsed, date);
      });
      const mockForDay = mockHistory.filter((item) => {
        if (!item.date) return false;
        const parsed = new Date(item.date);
        return !Number.isNaN(parsed.getTime()) && sameCalendarDay(parsed, date);
      });
      const count = submissionsForDay.length + mockForDay.length;
      const score = count > 0
        ? Math.round(
          ((submissionsForDay.filter((entry) => entry.status === 'Accepted').length / Math.max(1, submissionsForDay.length)) * 100
            + mockForDay.reduce((sum, item) => sum + (item.score || 0), 0) / Math.max(1, mockForDay.length))
          / 2
        )
        : Math.min(96, 58 + index * 4 + (completionPercent / 4));
      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        score,
        activity: Math.min(10, Math.max(1, count || Math.round((index + 2) / 2))),
      };
    });

    const upcomingTests = [
      {
        company: profile?.targetCompany || 'Google',
        title: `${profile?.targetCompany || 'Google'} L4 Mock Interview`,
        date: formatDateLabel(new Date(Date.now() + 86400000 * 1)),
        duration: '90 min',
        category: 'Coding + System Design',
      },
      {
        company: 'Amazon',
        title: 'Amazon OA Drill',
        date: formatDateLabel(new Date(Date.now() + 86400000 * 3)),
        duration: '75 min',
        category: 'Algorithms',
      },
      {
        company: 'Meta',
        title: 'Meta Product Sense Round',
        date: formatDateLabel(new Date(Date.now() + 86400000 * 5)),
        duration: '60 min',
        category: 'Mock Assessment',
      },
    ];

    return {
      solvedCount,
      totalQuestions,
      completionPercent,
      accuracy,
      readiness,
      mockTestsTaken,
      learningTopics,
      weeklyData,
      upcomingTests,
    };
  }, [mockHistory, profile?.targetCompany, questions, solvedQuestions, submissions]);

  const heroGreeting = profile?.fullName || 'Vishnu';
  const firstName = heroGreeting.split(' ')[0];

  const heroStats = [
    { label: 'Questions Solved', value: dashboardData.solvedCount, icon: CheckCircle2, tone: 'success' },
    { label: 'Mock Tests Taken', value: dashboardData.mockTestsTaken, icon: CalendarDays, tone: 'info' },
    { label: 'Accuracy', value: `${dashboardData.accuracy}%`, icon: BadgeCheck, tone: 'primary' },
    { label: 'Current Streak', value: `${streak} days`, icon: Flame, tone: 'warning' },
  ];

  const performanceCardData = [{ name: 'Readiness', value: dashboardData.readiness }];
  const performanceHighlights = [
    { label: 'Completion', value: `${dashboardData.completionPercent}%` },
    { label: 'Accuracy', value: `${dashboardData.accuracy}%` },
    { label: 'Level', value: `L${userLevel}` },
    { label: 'XP', value: `${userXP}` },
  ];

  const handleQuickLink = (tab, questionId) => {
    if (questionId) {
      setSelectedQuestionId(questionId);
    }
    setActiveTab(tab);
  };

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero glass-panel">
        <div className="hero-copy">
          <span className="eyebrow">Modern prep dashboard</span>
          <h1>Welcome back, {firstName}! 👋</h1>
          <p className="hero-description">
            Let&apos;s continue your preparation today with focused practice, intelligent recommendations, and a cleaner workflow.
          </p>

          <div className="hero-stats">
            {heroStats.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.label} className="stat-card">
                  <span className={`stat-icon stat-${item.tone}`}>
                    <Icon size={18} />
                  </span>
                  <div>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-shell">
            <img src={heroImage} alt="Coding workspace illustration" />
          </div>
          <div className="hero-float-card glass">
            <span className="hero-float-label">Readiness Score</span>
            <strong>{dashboardData.readiness}%</strong>
            <small>{dashboardData.completionPercent}% completion · {dashboardData.accuracy}% accuracy</small>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Continue learning</span>
            <h2>Pick up exactly where you left off</h2>
          </div>
        </div>

        <div className="learning-grid">
          {dashboardData.learningTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <article key={topic.category} className="learning-card glass-panel">
                <div className="learning-card-top">
                  <span className="learning-icon">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3>{topic.title}</h3>
                    <p>{topic.solved}/{topic.total} completed</p>
                  </div>
                </div>

                <div className="progress-track">
                  <span style={{ width: `${topic.completion}%` }} />
                </div>

                <div className="learning-card-footer">
                  <span>{topic.category}</span>
                  <strong>{topic.completion}%</strong>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="dashboard-bottom-grid">
        <div className="bottom-column bottom-column-large">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Upcoming mock tests</span>
              <h2>Stay on schedule with a clear practice plan</h2>
            </div>
          </div>

          <div className="mock-stack">
            {dashboardData.upcomingTests.map((test) => (
              <article key={test.title} className="mock-card glass-panel">
                <div className="mock-card-top">
                  <div className="company-mark">{test.company.slice(0, 2).toUpperCase()}</div>
                  <div className="mock-card-copy">
                    <h3>{test.title}</h3>
                    <p>{test.category}</p>
                  </div>
                </div>

                <div className="mock-meta">
                  <span>
                    <CalendarDays size={14} /> {test.date}
                  </span>
                  <span>
                    <Clock3 size={14} /> {test.duration}
                  </span>
                </div>

                <button type="button" className="btn btn-primary mock-start-button" onClick={() => setActiveTab('mock')}>
                  Start
                  <Play size={14} />
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="bottom-column bottom-column-medium">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Quick links</span>
              <h2>Move through the product faster</h2>
            </div>
          </div>

          <div className="quick-links-grid">
            {QUICK_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  type="button"
                  className="quick-link glass-panel"
                  onClick={() => handleQuickLink(link.id, link.id === 'workspace' ? 'two-sum' : undefined)}
                >
                  <span className="quick-link-icon">
                    <Icon size={18} />
                  </span>
                  <div className="quick-link-copy">
                    <strong>{link.title}</strong>
                    <p>{link.description}</p>
                  </div>
                  <ArrowRight size={16} className="quick-link-arrow" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="bottom-column bottom-column-small">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Performance overview</span>
              <h2>Track readiness at a glance</h2>
            </div>
          </div>

          <article className="performance-panel glass-panel">
            <div className="radial-chart-wrap">
              <ResponsiveContainer width="100%" height={220}>
                <RadialBarChart
                  data={performanceCardData}
                  innerRadius="74%"
                  outerRadius="100%"
                  startAngle={90}
                  endAngle={-270}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar
                    dataKey="value"
                    cornerRadius={999}
                    background={{ fill: 'rgba(255,255,255,0.08)' }}
                    fill="var(--color-primary)"
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="radial-chart-center">
                <strong>{dashboardData.readiness}%</strong>
                <span>Readiness</span>
              </div>
            </div>

            <div className="performance-stats">
              {performanceHighlights.map((item) => (
                <div key={item.label} className="performance-stat">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

            <div className="analytics-graph">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={dashboardData.weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="day" stroke="var(--text-muted)" tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-muted)" tickLine={false} axisLine={false} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--bg-surface-card)',
                      borderColor: 'var(--border-color)',
                      borderRadius: '16px',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="var(--color-secondary)"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
