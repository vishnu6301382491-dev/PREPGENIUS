import React, { useState, useMemo } from 'react';
import { Search, Star, ExternalLink, ChevronDown, ChevronUp, Book } from 'lucide-react';
import { resourcesData } from '../data/resourcesData';

const CATEGORY_GROUPS = {
  dsa: { label: '📋 DSA & System Design', keys: ['cheatsheets', 'systemDesign'] },
  csSubjects: { label: '📚 OOP / CS Subjects', keys: ['csSubjects'] },
  aptitude: { label: '🧠 Aptitude', keys: ['aptitudeGuides'] },
  sql: { label: '🗃️ SQL Cheat Sheets', keys: ['sqlCheatSheets'] },
  codingPatterns: { label: '🧩 Coding Patterns', keys: ['codingPatterns'] },
  companySpecific: { label: '🏢 Company-Specific', keys: ['companyGuides', 'companySpecific'] },
  hrResume: { label: '🎯 Resume / HR', keys: ['hrInterview', 'resumeBuilding'] },
};

// Flatten all articles for search
function flattenArticles() {
  const all = [];
  for (const [catKey, articles] of Object.entries(resourcesData)) {
    const groupKey = Object.entries(CATEGORY_GROUPS).find(([, group]) => group.keys.includes(catKey))?.[0] || 'dsa';
    articles.forEach(a => all.push({ ...a, catKey: groupKey, sourceKey: catKey }));
  }
  return all;
}
const ALL_ARTICLES = flattenArticles();

export default function ResourceHub({ resourceBookmarks, toggleResourceBookmark }) {
  const [activeCategory, setActiveCategory] = useState('dsa');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const isSearching = search.trim().length > 0;
  const categoryArticles = useMemo(() => {
    const groupKeys = CATEGORY_GROUPS[activeCategory]?.keys || [];
    return groupKeys.flatMap(key => (resourcesData[key] || []).map(article => ({ ...article, catKey: activeCategory, sourceKey: key })));
  }, [activeCategory]);

  const displayArticles = useMemo(() => {
    if (isSearching) {
      const q = search.toLowerCase();
      return ALL_ARTICLES.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        (a.content && a.content.toLowerCase().includes(q))
      );
    }
    return categoryArticles;
  }, [activeCategory, search, isSearching, categoryArticles]);

  const totalBookmarked = ALL_ARTICLES.filter(a => resourceBookmarks[a.id]).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="page-header">
        <div>
          <h2>Resource Hub</h2>
          <p className="page-subtitle">
            {ALL_ARTICLES.length} curated articles across 7 categories · {totalBookmarked > 0 && `${totalBookmarked} bookmarked`}
          </p>
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input
          type="text"
          className="form-input"
          style={{ paddingLeft: '2.75rem', width: '100%' }}
          placeholder="Search all resources by title or topic..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '1.5rem' }}>
        {/* Sidebar */}
        {!isSearching && (
          <div className="glass-card" style={{ alignSelf: 'start', padding: '1rem' }}>
            <h4 style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>Categories</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {Object.entries(CATEGORY_GROUPS).map(([k, { label }]) => (
                <button key={k} onClick={() => setActiveCategory(k)}
                  style={{ textAlign: 'left', padding: '0.65rem 0.85rem', borderRadius: '6px', border: 'none', backgroundColor: activeCategory === k ? 'var(--color-primary-glow)' : 'transparent', color: activeCategory === k ? 'var(--color-primary)' : 'var(--text-secondary)', fontWeight: activeCategory === k ? 700 : 400, fontSize: '0.88rem', cursor: 'pointer', transition: 'all 0.15s', borderLeft: activeCategory === k ? '3px solid var(--color-primary)' : '3px solid transparent' }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Articles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {isSearching && (
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Found <strong>{displayArticles.length}</strong> results for "<em>{search}</em>"
            </div>
          )}
          {!isSearching && (
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <Book size={18} style={{ color: 'var(--color-secondary)' }} />
              {CATEGORY_GROUPS[activeCategory]?.label}
            </h3>
          )}

          {displayArticles.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              No articles match your search. Try a different keyword.
            </div>
          ) : (
            displayArticles.map(article => {
              const isExpanded = expandedId === article.id;
              const isBookmarked = !!resourceBookmarks[article.id];
              return (
                <div key={article.id} className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                  {/* Article Header */}
                  <div style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', cursor: 'pointer' }} onClick={() => setExpandedId(isExpanded ? null : article.id)}>
                    <div style={{ flexGrow: 1 }}>
                      {isSearching && (
                        <span style={{ fontSize: '0.7rem', color: 'var(--color-secondary)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.2rem', display: 'block' }}>
                          {CATEGORY_GROUPS[article.catKey]?.label}
                        </span>
                      )}
                      <h3 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>{article.title}</h3>
                      <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{article.description}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: '1rem', flexShrink: 0 }}>
                      <span onClick={e => { e.stopPropagation(); toggleResourceBookmark(article.id); }} style={{ cursor: 'pointer', color: isBookmarked ? 'var(--color-warning)' : 'var(--text-muted)' }}>
                        <Star size={16} fill={isBookmarked ? 'var(--color-warning)' : 'none'} />
                      </span>
                      {isExpanded ? <ChevronUp size={18} style={{ color: 'var(--text-muted)' }} /> : <ChevronDown size={18} style={{ color: 'var(--text-muted)' }} />}
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div style={{ borderTop: '1px solid var(--border-color)' }}>
                      {/* Markdown-like content */}
                      <div style={{ padding: '1.25rem', backgroundColor: 'rgba(0,0,0,0.2)' }}>
                        <div className="resource-content" style={{ fontFamily: 'var(--font-body)', lineHeight: '1.7', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          {article.ownExplanation && (
                            <div style={{ marginBottom: '1rem', padding: '0.9rem 1rem', borderRadius: '8px', backgroundColor: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.18)', color: 'var(--text-primary)' }}>
                              <strong style={{ display: 'block', marginBottom: '0.35rem', color: 'var(--color-primary)' }}>Own Explanation</strong>
                              {article.ownExplanation}
                            </div>
                          )}
                          {Array.isArray(article.hints) && article.hints.length > 0 && (
                            <div style={{ marginBottom: '1rem', padding: '0.9rem 1rem', borderRadius: '8px', backgroundColor: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.18)' }}>
                              <strong style={{ display: 'block', marginBottom: '0.35rem', color: 'var(--color-warning)' }}>Hints</strong>
                              <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                                {article.hints.map((hint, hintIndex) => <li key={hintIndex}>{hint}</li>)}
                              </ul>
                            </div>
                          )}
                          {renderContent(article.content)}
                        </div>
                      </div>

                      {/* External Links */}
                      {article.externalLinks?.length > 0 && (
                        <div style={{ padding: '0.85rem 1.25rem', backgroundColor: 'rgba(6,182,212,0.04)', borderTop: '1px solid rgba(6,182,212,0.15)' }}>
                          <h4 style={{ fontSize: '0.75rem', color: 'var(--color-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>🔗 Explore Further</h4>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {article.externalLinks.map((link, i) => (
                              <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--color-secondary)', backgroundColor: 'rgba(6,182,212,0.07)', border: '1px solid rgba(6,182,212,0.2)', padding: '0.3rem 0.7rem', borderRadius: '6px', textDecoration: 'none' }}>
                                <ExternalLink size={11} /> {link.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                      <div style={{ padding: '0.85rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)' }}>
                        <button
                          onClick={e => { e.stopPropagation(); toggleResourceBookmark(article.id); }}
                          className="btn btn-secondary"
                          style={{ padding: '0.45rem 0.85rem' }}
                        >
                          <Star size={14} fill={isBookmarked ? 'var(--color-warning)' : 'none'} />
                          {isBookmarked ? 'Bookmarked' : 'Bookmark Article'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

// Simple content renderer that handles markdown-ish sections
function renderContent(content) {
  if (!content) return null;
  const lines = content.split('\n');
  const elements = [];
  let i = 0;
  let tableBuffer = [];
  let inTable = false;
  let inCodeBlock = false;
  let codeBuffer = [];
  let codeLang = '';

  while (i < lines.length) {
    const line = lines[i];

    // Code block start
    if (line.startsWith('```') && !inCodeBlock) {
      inCodeBlock = true;
      codeLang = line.slice(3).trim();
      codeBuffer = [];
      i++;
      continue;
    }

    // Code block end
    if (line.startsWith('```') && inCodeBlock) {
      inCodeBlock = false;
      elements.push(
        <pre key={i} style={{ backgroundColor: '#0d1117', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '1rem', overflowX: 'auto', fontSize: '0.83rem', lineHeight: '1.5' }}>
          <code style={{ color: '#8be9fd', fontFamily: 'var(--font-mono)' }}>{codeBuffer.join('\n')}</code>
        </pre>
      );
      codeBuffer = [];
      i++;
      continue;
    }

    if (inCodeBlock) { codeBuffer.push(line); i++; continue; }

    // Table row
    if (line.startsWith('|')) {
      tableBuffer.push(line);
      i++;
      if (i >= lines.length || !lines[i].startsWith('|')) {
        inTable = false;
        const headerLine = tableBuffer[0];
        const dataLines = tableBuffer.slice(2);
        const headers = headerLine.split('|').filter(h => h.trim()).map(h => h.trim());
        elements.push(
          <div key={`table-${i}`} style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr>{headers.map((h, hi) => <th key={hi} style={{ padding: '0.5rem 0.75rem', borderBottom: '2px solid var(--border-color)', textAlign: 'left', color: 'var(--text-primary)', fontWeight: 700, whiteSpace: 'nowrap' }}>{h.replace(/\*\*/g, '')}</th>)}</tr>
              </thead>
              <tbody>
                {dataLines.map((row, ri) => {
                  const cells = row.split('|').filter(c => c.trim()).map(c => c.trim());
                  return (
                    <tr key={ri} style={{ backgroundColor: ri % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent' }}>
                      {cells.map((c, ci) => <td key={ci} style={{ padding: '0.45rem 0.75rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>{formatInline(c)}</td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
        tableBuffer = [];
      }
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      elements.push(<h4 key={i} style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-title)', fontSize: '1rem', marginTop: '1.25rem', marginBottom: '0.5rem' }}>{line.slice(4)}</h4>);
    } else if (line.startsWith('## ')) {
      elements.push(<h3 key={i} style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginTop: '1rem', marginBottom: '0.4rem' }}>{line.slice(3)}</h3>);
    } else if (line.startsWith('**') && line.includes('**:')) {
      // Bold label lines
      const colonIdx = line.indexOf('**:');
      const label = line.slice(2, colonIdx);
      const rest = line.slice(colonIdx + 3);
      elements.push(<p key={i} style={{ marginBottom: '0.4rem' }}><strong style={{ color: 'var(--text-primary)' }}>{label}:</strong><span style={{ color: 'var(--text-secondary)' }}>{rest}</span></p>);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      elements.push(<p key={i} style={{ margin: '0.2rem 0', paddingLeft: '1rem', display: 'flex', gap: '0.5rem', color: 'var(--text-secondary)' }}><span style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }}>▸</span><span>{formatInline(line.slice(2))}</span></p>);
    } else if (line.trim() === '') {
      elements.push(<div key={i} style={{ height: '0.5rem' }} />);
    } else {
      elements.push(<p key={i} style={{ marginBottom: '0.4rem', color: 'var(--text-secondary)' }}>{formatInline(line)}</p>);
    }
    i++;
  }

  return elements;
}

function formatInline(text) {
  if (!text) return text;
  // Bold
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: 'var(--text-primary)' }}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}
