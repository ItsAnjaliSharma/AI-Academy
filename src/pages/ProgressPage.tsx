import { BarChart3 } from 'lucide-react';
import { ACADEMY_MODULES, ACADEMY_TOPICS } from '../data/academyContent';

interface ProgressPageProps {
  completedTopics: string[];
  completedProjects: string[];
  quizHistory: { quizId: string; score: number; total: number }[];
}

export function ProgressPage({ completedTopics, completedProjects, quizHistory }: ProgressPageProps) {
  return (
    <div className="content-container" style={{ maxWidth: 960 }}>
      <div className="topic-header">
        <h1 className="topic-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <BarChart3 size={26} color="var(--accent-primary)" /> Detailed Learning Progress
        </h1>
        <p className="topic-subtitle">
          Track module-by-module lesson mastery, quiz history, and completed portfolio projects.
        </p>
      </div>

      <h2 className="section-heading">Module Completion Breakdown</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
        {ACADEMY_MODULES.map((mod) => {
          const topics = ACADEMY_TOPICS.filter((t) => t.moduleId === mod.id);
          const done = topics.filter((t) => completedTopics.includes(t.id)).length;
          const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;
          return (
            <div key={mod.id} className="stat-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontFamily: 'var(--font-sans)' }}>
                <strong>Module {mod.number}: {mod.title}</strong>
                <span>{done}/{topics.length} ({pct}%)</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="section-heading">Recent Quiz Scores ({quizHistory.length})</h2>
      {quizHistory.length === 0 ? (
        <div className="stat-box">No quizzes submitted yet. Complete a topic quiz or revision test!</div>
      ) : (
        <div className="grid-cards">
          {quizHistory.slice(-8).reverse().map((q, i) => (
            <div key={i} className="stat-box">
              <div><strong>{q.quizId}</strong></div>
              <div style={{ color: 'var(--accent-emerald)', marginTop: 4 }}>
                Score: {q.score}/{q.total} ({Math.round((q.score / Math.max(1, q.total)) * 100)}%)
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: 20, fontSize: 13, color: 'var(--text-muted)' }}>
        Total Projects Completed: {completedProjects.length}
      </div>
    </div>
  );
}
