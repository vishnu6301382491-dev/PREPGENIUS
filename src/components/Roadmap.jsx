import React, { useState } from 'react';
import { roadmapNodes, roadmapLinks } from '../data/roadmapData';
import { placementRoadmapStages } from '../data/placementRoadmapData';
import { CheckCircle, Play, Lock, ExternalLink, Map, Layers } from 'lucide-react';

export default function Roadmap({ solvedQuestions, questions, setActiveTab, setSelectedQuestionId }) {
  const [roadmapTab, setRoadmapTab] = useState('dsa'); // 'dsa' | 'placement'
  const [selectedNode, setSelectedNode] = useState(roadmapNodes[0]);

  const getNodeStatus = (node) => {
    if (!node.recommendedQuestions || node.recommendedQuestions.length === 0) return 'unlocked';
    const solved = node.recommendedQuestions.filter(id => solvedQuestions[id]).length;
    return solved === node.recommendedQuestions.length ? 'solved' : 'active';
  };

  const handleSolveQuestion = (questionId) => {
    setSelectedQuestionId(questionId);
    setActiveTab('workspace');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="page-header">
        <div>
          <h2>Learning Roadmaps</h2>
          <p className="page-subtitle">Two structured paths: master DSA topic by topic, or follow the full Placement Roadmap.</p>
        </div>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button onClick={() => setRoadmapTab('dsa')} className={`btn ${roadmapTab === 'dsa' ? 'btn-primary' : 'btn-secondary'}`}>
          <Layers size={16} /> DSA Roadmap
        </button>
        <button onClick={() => setRoadmapTab('placement')} className={`btn ${roadmapTab === 'placement' ? 'btn-primary' : 'btn-secondary'}`}>
          <Map size={16} /> Placement Roadmap
        </button>
      </div>

      {/* ── DSA Roadmap ─────────────────────────────────────────────────────── */}
      {roadmapTab === 'dsa' && (
        <div style={{ display: 'grid', gridTemplateColumns: '8fr 4fr', gap: '1.5rem' }}>
          {/* SVG Graph */}
          <div className="glass-card" style={{ padding: '1rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={18} style={{ color: 'var(--color-secondary)' }} /> DSA Topic Flow Graph
            </h3>
            <div className="roadmap-svg-container" style={{ height: '520px' }}>
              <svg className="roadmap-svg" viewBox="0 0 1000 450" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(255,255,255,0.15)" />
                  </marker>
                  <marker id="arrow-active" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(139,92,246,0.5)" />
                  </marker>
                </defs>
                {roadmapLinks.map((link, idx) => {
                  const src = roadmapNodes.find(n => n.id === link.source);
                  const tgt = roadmapNodes.find(n => n.id === link.target);
                  if (!src || !tgt) return null;
                  const active = getNodeStatus(src) === 'solved';
                  return (
                    <line key={idx} x1={src.x} y1={src.y} x2={tgt.x} y2={tgt.y}
                      style={{ stroke: active ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)', opacity: active ? 0.6 : 0.25, strokeWidth: active ? 3 : 2 }}
                      markerEnd={`url(#${active ? 'arrow-active' : 'arrow'})`}
                    />
                  );
                })}
                {roadmapNodes.map(node => {
                  const status = getNodeStatus(node);
                  const isSelected = selectedNode?.id === node.id;
                  const fill = status === 'solved' ? 'var(--color-success)' : status === 'active' ? 'var(--color-primary)' : 'var(--bg-surface-card)';
                  const stroke = isSelected ? 'var(--color-secondary)' : status === 'solved' ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.15)';
                  return (
                    <g key={node.id} onClick={() => setSelectedNode(node)} style={{ cursor: 'pointer' }}>
                      <circle cx={node.x} cy={node.y} r="22" fill={fill} stroke={stroke} strokeWidth={isSelected ? 4 : 2.5}
                        style={{ filter: isSelected ? 'drop-shadow(0 0 8px var(--color-secondary))' : 'none', transition: 'all 0.2s' }} />
                      <text x={node.x} y={node.y + 36} style={{ fill: isSelected ? 'var(--color-secondary)' : 'var(--text-primary)', fontWeight: isSelected ? 700 : 500, fontSize: '11px', textAnchor: 'middle', fontFamily: 'var(--font-title)' }}>
                        {node.title}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            {/* Legend */}
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--color-success)', display: 'inline-block' }}></span> Completed</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', display: 'inline-block' }}></span> In Progress</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--bg-surface-card)', border: '1px solid rgba(255,255,255,0.2)', display: 'inline-block' }}></span> Not Started</span>
            </div>
          </div>

          {/* Info Drawer */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {selectedNode ? (
              <>
                <div>
                  <span className={`badge badge-${selectedNode.level === 'Beginner' ? 'easy' : selectedNode.level === 'Intermediate' ? 'medium' : 'hard'}`} style={{ marginBottom: '0.5rem' }}>{selectedNode.level}</span>
                  <h3 style={{ fontSize: '1.35rem' }}>{selectedNode.title}</h3>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{selectedNode.description}</p>
                <div>
                  <h4 style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Key Concepts</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {selectedNode.concepts.map((c, i) => <span key={i} style={{ fontSize: '0.78rem', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'var(--text-secondary)' }}>{c}</span>)}
                  </div>
                </div>
                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                  <h4 style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Practice Questions</h4>
                  {selectedNode.recommendedQuestions?.length > 0 ? (
                    selectedNode.recommendedQuestions.map(qId => {
                      const q = questions.find(item => item.id === qId);
                      if (!q) return null;
                      return (
                        <div key={qId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.65rem', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '6px', marginBottom: '0.4rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {solvedQuestions[qId] ? <CheckCircle size={15} style={{ color: 'var(--color-success)' }} /> : <Play size={13} style={{ color: 'var(--color-primary)' }} />}
                            <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{q.title}</span>
                          </div>
                          <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.77rem' }} onClick={() => handleSolveQuestion(qId)}>Solve</button>
                        </div>
                      );
                    })
                  ) : (
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.83rem', fontStyle: 'italic', display: 'flex', gap: '0.4rem', alignItems: 'center' }}><Lock size={13} /> Coming soon!</div>
                  )}
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)', fontStyle: 'italic' }}>Click a node to see details</div>
            )}
          </div>
        </div>
      )}

      {/* ── Placement Roadmap ────────────────────────────────────────────────── */}
      {roadmapTab === 'placement' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {placementRoadmapStages.map((stage, idx) => (
            <div key={stage.id} style={{ display: 'flex', gap: '1.5rem' }}>
              {/* Timeline column */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '60px', flexShrink: 0 }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: `${stage.color}20`, border: `2px solid ${stage.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                  {stage.icon}
                </div>
                {idx < placementRoadmapStages.length - 1 && (
                  <div style={{ width: '2px', flexGrow: 1, background: `linear-gradient(${stage.color}, ${placementRoadmapStages[idx + 1].color})`, margin: '4px 0', minHeight: '40px', opacity: 0.4 }} />
                )}
              </div>

              {/* Card */}
              <div className="glass-card" style={{ flexGrow: 1, marginBottom: '1rem', border: `1px solid ${stage.color}25` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: stage.color, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Stage {stage.stage}</span>
                    <h3 style={{ fontSize: '1.25rem', marginTop: '0.15rem' }}>{stage.title}</h3>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', backgroundColor: 'rgba(255,255,255,0.04)', padding: '0.2rem 0.6rem', borderRadius: '10px', border: '1px solid var(--border-color)', whiteSpace: 'nowrap' }}>⏱️ {stage.duration}</span>
                </div>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1rem' }}>{stage.description}</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <h4 style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Sub-topics</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      {stage.subTopics.map((t, i) => (
                        <li key={i} style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}>
                          <span style={{ color: stage.color, flexShrink: 0, marginTop: '2px' }}>▪</span> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Resources</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {stage.resources.map((r, i) => (
                        <a key={i} href={r.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8rem', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none' }}>
                          <ExternalLink size={11} /> {r.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
