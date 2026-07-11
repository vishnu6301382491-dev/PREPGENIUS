import React from 'react';
import { BookOpen, Clock, Cpu, Lightbulb, ListChecks, Code2, ExternalLink, FileText } from 'lucide-react';

const DEFAULT_ESTIMATED_TIME = {
  Easy: '15 Minutes',
  Medium: '30 Minutes',
  Hard: '45 Minutes',
};

const LANGUAGE_LABELS = {
  java: 'Java',
  python: 'Python',
  cpp: 'C++',
  javascript: 'JavaScript',
  sql: 'SQL',
};

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRichText(text) {
  if (text === null || text === undefined || text === '') return '<span style="color: var(--text-muted);">Not provided</span>';
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br />');
}

function toList(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === 'string') {
    return value
      .split(/\n+/)
      .map(line => line.replace(/^\s*[\-*•]\s*/, '').trim())
      .filter(Boolean);
  }
  return [String(value)];
}

function formatValue(value) {
  if (value === null) return 'null';
  if (value === undefined) return 'undefined';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) return `[${value.map(formatValue).join(', ')}]`;
  return JSON.stringify(value);
}

function formatTestCaseInput(testCase) {
  if (!testCase) return 'Not available';
  if (testCase.input !== undefined) return formatValue(testCase.input);
  if (testCase.args !== undefined) return testCase.args.map(formatValue).join(', ');
  return 'Not available';
}

function formatTestCaseExpected(testCase) {
  if (!testCase) return 'Not available';
  if (testCase.expected !== undefined) return formatValue(testCase.expected);
  return 'Not available';
}

function splitTestCases(testCases) {
  const list = Array.isArray(testCases) ? testCases : [];
  return {
    basic: list.slice(0, 3),
    edge: list.slice(3, 6),
    boundary: list.slice(6, 8),
    hidden: list.slice(8),
  };
}

function inferObjective(question) {
  if (question.objective) return question.objective;
  if (question.questionType === 'sql') {
    return 'Write a correct query that satisfies the required filtering, joining, grouping, or ranking logic.';
  }
  return 'Solve the problem efficiently while respecting the stated constraints and producing the required output.';
}

function inferRealWorldContext(question) {
  if (question.realWorldContext) return question.realWorldContext;
  if (question.questionType === 'sql') {
    return 'This mirrors reporting and analytics workflows where you must extract the right rows and aggregate them accurately.';
  }
  return `This pattern shows up frequently in ${question.topic || 'DSA'} interview rounds and in practical code that manipulates structured data.`;
}

function inferHints(question) {
  const hints = Array.isArray(question.hints) && question.hints.length > 0
    ? [...question.hints]
    : question.hint
      ? [question.hint]
      : [];

  if (hints.length < 2) {
    hints.push(question.steps?.[0] || 'Look for the smallest reusable data structure or traversal pattern.');
  }
  if (hints.length < 3) {
    hints.push(question.approaches?.[0] || 'Try to reduce repeated work and keep the solution linear if possible.');
  }
  return hints.slice(0, 3);
}

function inferApproaches(question) {
  const approaches = Array.isArray(question.approaches) ? question.approaches : [];
  return {
    bruteForce: approaches[0] || 'Try every valid possibility and verify the result directly.',
    better: approaches[1] || 'Introduce a helper structure or pruning step to remove repeated work.',
    optimal: approaches[2] || question.complexity?.explanation || 'Use the most efficient known pattern for this problem.',
  };
}

function deriveAdditionalInfo(question) {
  const relatedTopics = Array.isArray(question.relatedTopics) && question.relatedTopics.length > 0
    ? question.relatedTopics
    : [question.topic, question.subCategory].filter(Boolean);

  const similarQuestions = Array.isArray(question.similarQuestions) && question.similarQuestions.length > 0
    ? question.similarQuestions
    : [
        `Other ${question.topic || 'coding'} problems`,
        `${question.title || 'This problem'} with a different constraint set`,
      ];

  const nextProblems = Array.isArray(question.recommendedNextProblems) && question.recommendedNextProblems.length > 0
    ? question.recommendedNextProblems
    : [
        `Try the next ${question.topic || 'coding'} question in the sequence`,
        'Solve a timed variation with the same core pattern',
      ];

  return { relatedTopics, similarQuestions, nextProblems };
}

function SectionCard({ title, icon: Icon, children, tone = 'default' }) {
  return (
    <section
      style={{
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        backgroundColor: tone === 'accent' ? 'rgba(139,92,246,0.05)' : 'rgba(255,255,255,0.02)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.85rem 1rem',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'rgba(0,0,0,0.12)',
        }}
      >
        {Icon ? <Icon size={16} style={{ color: 'var(--color-primary)' }} /> : null}
        <h4 style={{ fontSize: '0.88rem', margin: 0, color: 'var(--text-primary)' }}>{title}</h4>
      </div>
      <div style={{ padding: '1rem' }}>{children}</div>
    </section>
  );
}

function CaseGroup({ title, cases }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontWeight: 700 }}>
        {title} ({cases.length})
      </div>
      {cases.length > 0 ? (
        <div style={{ display: 'grid', gap: '0.6rem' }}>
          {cases.map((testCase, index) => (
            <div
              key={`${title}-${index}`}
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.75rem',
                backgroundColor: 'rgba(255,255,255,0.02)',
              }}
            >
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem', fontWeight: 700 }}>
                Case {index + 1}
              </div>
              <div style={{ display: 'grid', gap: '0.4rem', fontSize: '0.82rem', lineHeight: '1.5' }}>
                <div><strong>Input:</strong> <span style={{ color: 'var(--text-secondary)' }}>{formatTestCaseInput(testCase)}</span></div>
                <div><strong>Expected:</strong> <span style={{ color: 'var(--text-secondary)' }}>{formatTestCaseExpected(testCase)}</span></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.84rem' }}>No test cases available for this group.</p>
      )}
    </div>
  );
}

function LanguageBlock({ language, code, defaultOpen = false }) {
  return (
    <details
      open={defaultOpen}
      style={{
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        backgroundColor: 'rgba(0,0,0,0.12)',
        overflow: 'hidden',
      }}
    >
      <summary
        style={{
          cursor: 'pointer',
          padding: '0.75rem 0.9rem',
          listStyle: 'none',
          fontWeight: 700,
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <Code2 size={14} style={{ color: 'var(--color-secondary)' }} />
        {LANGUAGE_LABELS[language] || language.toUpperCase()}
      </summary>
      <pre
        style={{
          margin: 0,
          padding: '0.85rem 0.9rem 1rem',
          overflowX: 'auto',
          whiteSpace: 'pre-wrap',
          color: 'var(--text-secondary)',
          fontSize: '0.82rem',
          lineHeight: '1.6',
        }}
      >
        <code>{code || '// No starter template available'}</code>
      </pre>
    </details>
  );
}

export default function CodingQuestionTemplate({ question, attemptCount = 0, defaultReferenceOpen = false }) {
  if (!question) return null;

  const estimatedTime = question.estimatedTime || DEFAULT_ESTIMATED_TIME[question.difficulty] || '30 Minutes';
  const currentAttempts = question.attempts ?? attemptCount ?? 0;
  const examples = Array.isArray(question.examples) && question.examples.length > 0
    ? question.examples
    : [{
        input: question.inputFormat || 'Refer to the problem statement.',
        output: question.outputFormat || 'Refer to the problem statement.',
      }];
  const testCases = splitTestCases(question.testCases);
  const hints = inferHints(question);
  const approaches = inferApproaches(question);
  const additionalInfo = deriveAdditionalInfo(question);
  const references = ['java', 'python', 'cpp', 'javascript', 'sql']
    .filter(language => question.templates?.[language]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <SectionCard title="1. Problem Information" icon={BookOpen} tone="accent">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.85rem' }}>
          {[
            ['Question ID', question.id],
            ['Problem Title', question.title],
            ['Difficulty Level', question.difficulty],
            ['Topic', question.topic],
            ['Subtopic', question.subCategory || question.kind || 'General'],
            ['Company Tags', (question.companies || []).join(', ') || 'Not tagged'],
            ['Estimated Time to Solve', estimatedTime],
            ['Number of Attempts', currentAttempts],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.75rem 0.85rem',
                backgroundColor: 'rgba(255,255,255,0.02)',
              }}
            >
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
                {label}
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)' }}>{value || 'Not provided'}</div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="2. Problem Statement" icon={FileText}>
        <div style={{ display: 'grid', gap: '0.85rem', fontSize: '0.9rem', lineHeight: '1.65', color: 'var(--text-secondary)' }}>
          <div dangerouslySetInnerHTML={{ __html: formatRichText(question.description || 'Problem statement not provided.') }} />
          <div style={{ borderLeft: '3px solid var(--color-primary)', paddingLeft: '0.85rem', color: 'var(--text-primary)' }}>
            <strong>Objective:</strong> {inferObjective(question)}
          </div>
          <div style={{ borderLeft: '3px solid var(--color-secondary)', paddingLeft: '0.85rem', color: 'var(--text-primary)' }}>
            <strong>Real-world context:</strong> {inferRealWorldContext(question)}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="3. Constraints" icon={ListChecks}>
        <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.45rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
          {toList(question.constraints).length > 0 ? (
            toList(question.constraints).map((constraint, index) => <li key={index}>{constraint}</li>)
          ) : (
            <li>No explicit constraints provided.</li>
          )}
        </ul>
      </SectionCard>

      <SectionCard title="4. Input Format" icon={FileText}>
        <div style={{ display: 'grid', gap: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <div dangerouslySetInnerHTML={{ __html: formatRichText(question.inputFormat || 'Input format is defined by the problem statement and sample input.') }} />
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Input Example
            </div>
            <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: 'var(--text-primary)' }}>
              {examples.map((example, index) => `Example ${index + 1}: ${formatValue(example.input ?? example.args ?? example)}`).join('\n')}
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="5. Output Format" icon={FileText}>
        <div style={{ display: 'grid', gap: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <div dangerouslySetInnerHTML={{ __html: formatRichText(question.outputFormat || 'Output format is defined by the expected result.') }} />
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Output Example
            </div>
            <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: 'var(--text-primary)' }}>
              {examples.map((example, index) => `Example ${index + 1}: ${formatValue(example.output ?? 'Not provided')}`).join('\n')}
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="6. Sample Input" icon={FileText}>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {examples.map((example, index) => (
            <div key={`sample-input-${index}`} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.8rem', backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Sample {index + 1}</div>
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: 'var(--text-primary)' }}>{formatValue(example.input ?? example.args ?? example)}</pre>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="7. Sample Output" icon={FileText}>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {examples.map((example, index) => (
            <div key={`sample-output-${index}`} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.8rem', backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Sample {index + 1}</div>
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: 'var(--text-primary)' }}>{formatValue(example.output ?? 'Not provided')}</pre>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="8. Explanation" icon={Lightbulb}>
        <div style={{ display: 'grid', gap: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <div dangerouslySetInnerHTML={{ __html: formatRichText(question.ownExplanation || question.explanation || 'The explanation for this problem will be built from the walkthrough and complexity notes.') }} />
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Step-by-step Walkthrough
            </div>
            <ol style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.45rem' }}>
              {toList(question.steps).length > 0 ? (
                toList(question.steps).map((step, index) => <li key={index}>{step}</li>)
              ) : (
                <li>Study the sample input, identify the repeated pattern, and trace the expected output.</li>
              )}
            </ol>
          </div>
          {examples[0] && (
            <div style={{ border: '1px dashed rgba(139,92,246,0.3)', borderRadius: '8px', padding: '0.8rem', backgroundColor: 'rgba(139,92,246,0.05)' }}>
              <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Dry Run
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                Start with sample input <strong>{formatValue(examples[0].input ?? examples[0].args ?? examples[0])}</strong> and trace how it produces the sample output <strong>{formatValue(examples[0].output ?? 'N/A')}</strong>.
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      <SectionCard title="9. Test Cases" icon={ListChecks}>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <CaseGroup title="Basic Test Cases" cases={testCases.basic} />
          <CaseGroup title="Edge Cases" cases={testCases.edge} />
          <CaseGroup title="Boundary Cases" cases={testCases.boundary} />
          <CaseGroup title="Hidden Test Cases" cases={testCases.hidden} />
        </div>
      </SectionCard>

      <SectionCard title="10. Hints" icon={Lightbulb}>
        <ol style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.55rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <li><strong>Hint 1 - Observation:</strong> {hints[0]}</li>
          <li><strong>Hint 2 - Approach:</strong> {hints[1]}</li>
          <li><strong>Hint 3 - Optimization:</strong> {hints[2]}</li>
        </ol>
      </SectionCard>

      <SectionCard title="11. Approach" icon={BookOpen}>
        <div style={{ display: 'grid', gap: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Brute Force Solution
            </div>
            <div>{approaches.bruteForce}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Better Solution
            </div>
            <div>{approaches.better}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Optimal Solution
            </div>
            <div>{approaches.optimal}</div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="12. Complexity Analysis" icon={Clock}>
        <div style={{ display: 'grid', gap: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <div style={{ display: 'grid', gap: '0.6rem', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
            <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.8rem', backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>Time Complexity</div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{question.complexity?.time || 'Not provided'}</div>
            </div>
            <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.8rem', backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>Space Complexity</div>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{question.complexity?.space || 'Not provided'}</div>
            </div>
          </div>
          <div>{question.complexity?.explanation || 'The time and space reasoning for this solution is derived from the selected approach.'}</div>
        </div>
      </SectionCard>

      <SectionCard title="13. Reference Solutions" icon={Code2}>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {references.length > 0 ? (
            references.map((language, index) => (
              <LanguageBlock
                key={language}
                language={language}
                code={question.templates?.[language]}
                defaultOpen={defaultReferenceOpen && index === 0}
              />
            ))
          ) : (
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>No reference solutions are attached yet.</p>
          )}
        </div>
      </SectionCard>

      <SectionCard title="14. Additional Information" icon={ExternalLink}>
        <div style={{ display: 'grid', gap: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Similar Questions
            </div>
            <div>{additionalInfo.similarQuestions.join(', ')}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Related Topics
            </div>
            <div>{additionalInfo.relatedTopics.join(', ')}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Frequently Asked Companies
            </div>
            <div>{(question.companies || []).join(', ') || 'Not tagged yet'}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Recommended Next Problems
            </div>
            <div>{additionalInfo.nextProblems.join(', ')}</div>
          </div>
          {question.externalLink && (
            <a
              href={question.externalLink}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--color-secondary)',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              <ExternalLink size={14} />
              External Reference
            </a>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
