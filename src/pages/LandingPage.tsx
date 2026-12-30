import { ArrowRight, Award, Terminal } from 'lucide-react';
import { ACADEMY_MODULES, ACADEMY_TOPICS } from '../data/academyContent';
import { PageId } from '../types/academy';

interface LandingPageProps {
  completedTopics?: string[];
  onNavigate: (page: PageId, param?: string) => void;
}

export function LandingPage({ completedTopics = [], onNavigate }: LandingPageProps) {
  const total = ACADEMY_TOPICS.length;
  const pct = Math.round((completedTopics.length / total) * 100);
  const currentTopic =
    ACADEMY_TOPICS.find((t) => !completedTopics.includes(t.id)) ?? ACADEMY_TOPICS[0];

  return (
    <div className="content-container" style={{ maxWidth: 920 }}>
      {/* Welcome + Continue Learning + Simple Progress Bar */}
      <div className="hero-card" style={{ padding: '28px 30px' }}>
        <h1 className="hero-title" style={{ fontSize: 30, marginBottom: 8 }}>
          Welcome to AI Developer Academy
        </h1>
        <p className="hero-sub" style={{ fontSize: 16, marginBottom: 20 }}>
          Learn Python step by step in simple English, practice with live code, and become an AI Developer.
        </p>

        <div
          style={{
            background: 'var(--bg-elevated)',
            borderRadius: 12,
            padding: '14px 16px',
            marginBottom: 18,
          }}
        >
          <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
            Current Learning Topic
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, margin: '4px 0 10px' }}>
            {currentTopic.title}
          </div>
          <div className="progress-row" style={{ marginBottom: 6 }}>
            <span>Overall Progress</span>
            <span>
              {completedTopics.length} of {total} lessons ({pct}%)
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <button
          type="button"
          className="primary-btn"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #7c3aed)' }}
          onClick={() => onNavigate('topic', currentTopic.id)}
        >
          Continue Learning <ArrowRight size={16} />
        </button>
      </div>

      {/* Course List */}
      <h2 className="section-heading">Courses</h2>
      <div className="grid-cards" style={{ marginBottom: 30 }}>
        {ACADEMY_MODULES.map((mod) => {
          const modTopics = ACADEMY_TOPICS.filter((t) => t.moduleId === mod.id);
          const done = modTopics.filter((t) => completedTopics.includes(t.id)).length;
          return (
            <button
              key={mod.id}
              type="button"
              className="dash-card"
              onClick={() => onNavigate('module', mod.id)}
            >
              <div className="dash-card-title">
                <span>
                  {mod.number}. {mod.title}
                </span>
                <span className="pill">
                  {done}/{modTopics.length}
                </span>
              </div>
              <div className="dash-card-desc">{mod.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Practice and Quiz Sections */}
      <h2 className="section-heading">Practice & Quizzes</h2>
      <div className="grid-cards">
        <button type="button" className="dash-card" onClick={() => onNavigate('playground')}>
          <div className="dash-card-title">
            <span>Practice Python Coding</span>
            <Terminal size={18} color="var(--accent-primary)" />
          </div>
          <div className="dash-card-desc">
            Try writing and running real Python code in a friendly editor.
          </div>
        </button>

        <button type="button" className="dash-card" onClick={() => onNavigate('quiz')}>
          <div className="dash-card-title">
            <span>Take a Quiz</span>
            <Award size={18} color="var(--accent-secondary)" />
          </div>
          <div className="dash-card-desc">
            Check what you learned with simple multiple-choice questions.
          </div>
        </button>
      </div>
    </div>
  );
}
