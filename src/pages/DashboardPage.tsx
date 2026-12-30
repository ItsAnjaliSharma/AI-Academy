import { ArrowRight, Award, BookCheck, Clock, Flame, FolderGit2, Target } from 'lucide-react';
import { ACADEMY_MODULES, ACADEMY_PROJECTS, ACADEMY_TOPICS } from '../data/academyContent';
import { PageId } from '../types/academy';

interface DashboardPageProps {
  userName: string;
  completedTopics: string[];
  completedProjects: string[];
  quizHistory: { quizId: string; score: number; total: number }[];
  streakDays: number;
  onNavigate: (page: PageId, param?: string) => void;
}

export function DashboardPage({
  userName,
  completedTopics,
  completedProjects,
  quizHistory,
  streakDays,
  onNavigate,
}: DashboardPageProps) {
  const totalTopics = ACADEMY_TOPICS.length;
  const pct = Math.round((completedTopics.length / totalTopics) * 100);
  const pendingTopics = ACADEMY_TOPICS.filter((t) => !completedTopics.includes(t.id));
  const nextTopic = pendingTopics[0] ?? ACADEMY_TOPICS[0];
  const currentModule = ACADEMY_MODULES.find((m) => m.id === nextTopic.moduleId) ?? ACADEMY_MODULES[0];

  const avgQuizPct = quizHistory.length
    ? Math.round(
        (quizHistory.reduce((acc, q) => acc + q.score / Math.max(1, q.total), 0) / quizHistory.length) * 100
      )
    : 0;

  const estHours = ((completedTopics.length * 15 + completedProjects.length * 45) / 60).toFixed(1);
  const skillsAcquired = Array.from(
    new Set(
      ACADEMY_TOPICS.filter((t) => completedTopics.includes(t.id)).map((t) => t.skillTag)
    )
  );

  return (
    <div className="content-container" style={{ maxWidth: 1040 }}>
      <div className="topic-header">
        <h1 className="topic-title">Welcome back, {userName} 👋</h1>
        <p className="topic-subtitle">
          Current Module: <strong>Module {currentModule.number}: {currentModule.title}</strong>
        </p>
      </div>

      {/* Top KPI Cards */}
      <div className="grid-cards" style={{ marginBottom: 24 }}>
        <div className="dash-card" style={{ cursor: 'default' }}>
          <div className="dash-card-title">
            <span>Course Completion</span>
            <Target size={17} color="var(--accent-primary)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{pct}%</div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="dash-card-desc">
            {completedTopics.length} completed · {pendingTopics.length} pending
          </div>
        </div>

        <div className="dash-card" style={{ cursor: 'default' }}>
          <div className="dash-card-title">
            <span>Quiz Average</span>
            <Award size={17} color="var(--accent-emerald)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            {quizHistory.length ? `${avgQuizPct}%` : '—'}
          </div>
          <div className="dash-card-desc">{quizHistory.length} quizzes submitted</div>
        </div>

        <div className="dash-card" style={{ cursor: 'default' }}>
          <div className="dash-card-title">
            <span>Projects Completed</span>
            <FolderGit2 size={17} color="var(--accent-secondary)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            {completedProjects.length}/{ACADEMY_PROJECTS.length}
          </div>
          <div className="dash-card-desc">Portfolio-ready builds</div>
        </div>

        <div className="dash-card" style={{ cursor: 'default' }}>
          <div className="dash-card-title">
            <span>Streak & Study Time</span>
            <Flame size={17} color="var(--accent-amber)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{streakDays} day{streakDays === 1 ? '' : 's'}</div>
          <div className="dash-card-desc">
            <Clock size={12} style={{ verticalAlign: 'middle' }} /> {estHours} learning hours logged
          </div>
        </div>
      </div>

      {/* Recommended Next Lesson */}
      <div className="hero-card" style={{ padding: 24, marginBottom: 24 }}>
        <div className="hero-eyebrow">Recommended Next Lesson</div>
        <h2 style={{ margin: '0 0 8px', fontSize: 22 }}>{nextTopic.title}</h2>
        <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: 14 }}>
          {nextTopic.whatIsIt}
        </p>
        <button
          type="button"
          className="primary-btn"
          onClick={() => onNavigate('topic', nextTopic.id)}
        >
          Continue Learning <ArrowRight size={15} />
        </button>
      </div>

      {/* Skills Acquired */}
      <h2 className="section-heading">
        <BookCheck size={18} color="var(--accent-emerald)" /> Skills Acquired ({skillsAcquired.length})
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
        {skillsAcquired.length ? (
          skillsAcquired.map((sk) => (
            <span key={sk} className="pill" style={{ color: 'var(--accent-emerald)', borderColor: 'var(--accent-emerald)' }}>
              ✓ {sk}
            </span>
          ))
        ) : (
          <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
            Complete your first lesson to unlock your first AI Developer skill badge!
          </span>
        )}
      </div>
    </div>
  );
}
