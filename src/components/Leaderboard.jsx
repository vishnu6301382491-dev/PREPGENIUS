import React from 'react';
import { Trophy, Award, Lock, CheckCircle2, Star, Flame, Sparkles } from 'lucide-react';

export default function Leaderboard({ userXP, userLevel, streak, solvedQuestions, mockHistory }) {
  
  // Simulated Peers
  const simulatedLeaderboard = [
    { name: "Aditya Sharma", level: 12, xp: 5800, badge: "DP Wizard" },
    { name: "Pranav Patel", level: 10, xp: 4900, badge: "Recursion Expert" },
    { name: "Rohan Das", level: 9, xp: 4200, badge: "Graph Guru" },
    { name: "Meera Nair", level: 7, xp: 3300, badge: "Tree Seeker" },
    { name: "You (Candidate)", level: userLevel, xp: userXP, isUser: true },
    { name: "Sneha Reddy", level: 5, xp: 2100, badge: "Stack Specialist" },
    { name: "Vikram Sen", level: 4, xp: 1800, badge: "Array Ace" },
    { name: "Amit Verma", level: 3, xp: 1200, badge: "String Master" },
    { name: "Divya Kapoor", level: 2, xp: 750, badge: "Beginner Coder" }
  ];

  // Sort Leaderboard dynamically
  const sortedLeaderboard = [...simulatedLeaderboard].sort((a, b) => b.xp - a.xp);
  const userRank = sortedLeaderboard.findIndex(item => item.isUser) + 1;

  // Badges lists and states
  const badgesList = [
    {
      id: 'array-ace',
      title: 'Array Ace',
      description: 'Solved the fundamental Two Sum problem.',
      condition: () => solvedQuestions['two-sum'],
      color: '#10b981' // emerald
    },
    {
      id: 'string-master',
      title: 'String Master',
      description: 'Solved the Valid Anagram question.',
      condition: () => solvedQuestions['valid-anagram'],
      color: '#06b6d4' // cyan
    },
    {
      id: 'stack-spec',
      title: 'Stack Specialist',
      description: 'Solved the Valid Parentheses stack problem.',
      condition: () => solvedQuestions['valid-parentheses'],
      color: '#a78bfa' // purple
    },
    {
      id: 'list-reverser',
      title: 'List Reverser',
      description: 'Solved the Reverse Linked List problem.',
      condition: () => solvedQuestions['reverse-linked-list'],
      color: '#f43f5e' // rose
    },
    {
      id: 'tree-seeker',
      title: 'Tree Seeker',
      description: 'Solved the Binary Tree Inorder Traversal.',
      condition: () => solvedQuestions['binary-tree-inorder'],
      color: '#fb7185' // light rose
    },
    {
      id: 'dp-wizard',
      title: 'DP Wizard',
      description: 'Solved both Climbing Stairs and Coin Change.',
      condition: () => solvedQuestions['climbing-stairs'] && solvedQuestions['coin-change'],
      color: '#e11d48' // red
    },
    {
      id: 'mock-master',
      title: 'Mock Master',
      description: 'Successfully completed at least 1 mock assessment.',
      condition: () => mockHistory && mockHistory.length > 0,
      color: '#f59e0b' // amber
    },
    {
      id: 'consistency-warrior',
      title: 'Daily Warrior',
      description: 'Maintain a consistency streak of 3+ days.',
      condition: () => streak >= 3,
      color: '#3b82f6' // blue
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="page-header">
        <div>
          <h2>Leaderboard & Achievements</h2>
          <p className="page-subtitle">Compete with friends and earn exclusive developer badges for consistent practice.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '1.5rem' }}>
        
        {/* Standings List */}
        <div className="glass-card">
          <h3 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Trophy size={20} style={{ color: 'var(--color-warning)' }} />
            Weekly Global Standings
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {sortedLeaderboard.map((item, idx) => {
              const rank = idx + 1;
              return (
                <div 
                  key={idx} 
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '40px 1.5fr 1fr 1fr', 
                    alignItems: 'center', 
                    padding: '0.85rem 1rem', 
                    backgroundColor: item.isUser ? 'var(--color-primary-glow)' : 'rgba(255,255,255,0.01)', 
                    border: item.isUser ? '1px solid var(--color-primary)' : '1px solid var(--border-color)', 
                    borderRadius: '8px' 
                  }}
                >
                  <div style={{ fontWeight: 'bold', color: rank === 1 ? 'gold' : rank === 2 ? '#c0c0c0' : rank === 3 ? '#cd7f32' : 'var(--text-muted)' }}>
                    #{rank}
                  </div>
                  <div style={{ fontWeight: item.isUser ? 'bold' : '500', color: item.isUser ? 'var(--color-primary-hover)' : 'var(--text-primary)' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {item.isUser ? `Level ${userLevel}` : `Level ${item.level}`}
                  </div>
                  <div style={{ textAlign: 'right', fontWeight: 'bold', color: 'var(--color-secondary)' }}>
                    {item.xp} XP
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Badge Grid Panel */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={20} style={{ color: 'var(--color-secondary)' }} />
            Earned Badges ({badgesList.filter(b => b.condition()).length} / {badgesList.length})
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', flexGrow: 1 }}>
            {badgesList.map((badge) => {
              const isUnlocked = badge.condition();
              return (
                <div 
                  key={badge.id} 
                  style={{ 
                    padding: '1rem', 
                    backgroundColor: isUnlocked ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.15)', 
                    border: isUnlocked ? `1px solid ${badge.color}40` : '1px solid var(--border-color)', 
                    borderRadius: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    position: 'relative',
                    opacity: isUnlocked ? 1 : 0.5
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div 
                      style={{ 
                        width: '40px', 
                        height: '40px', 
                        borderRadius: '8px', 
                        backgroundColor: isUnlocked ? `${badge.color}15` : 'rgba(255,255,255,0.03)', 
                        border: `1px solid ${isUnlocked ? badge.color : 'rgba(255,255,255,0.05)'}`, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: isUnlocked ? badge.color : 'var(--text-muted)'
                      }}
                    >
                      {badge.id === 'mock-master' ? <Sparkles size={20} /> : badge.id === 'consistency-warrior' ? <Flame size={20} /> : <Award size={20} />}
                    </div>
                    {isUnlocked ? (
                      <CheckCircle2 size={16} style={{ color: 'var(--color-success)' }} />
                    ) : (
                      <Lock size={14} style={{ color: 'var(--text-muted)' }} />
                    )}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: isUnlocked ? 'var(--text-primary)' : 'var(--text-muted)' }}>{badge.title}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: '1.4' }}>{badge.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
