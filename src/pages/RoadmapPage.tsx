import { ArrowRight, Lock } from 'lucide-react';
import { ACADEMY_MODULES, ACADEMY_TOPICS } from '../data/academyContent';
import { PageId } from '../types/academy';

interface RoadmapPageProps {
  completedTopics: string[];
  strictPrereqs: boolean;
  onNavigate: (page: PageId, param?: string) => void;
}

export function isModuleUnlocked(
  moduleId: string,
  completedTopics: string[],
  strictPrereqs: boolean
): boolean {
  if (!strictPrereqs) return true;
  const mod = ACADEMY_MODULES.find((m) => m.id === moduleId);
  if (!mod || !mod.prerequisiteModuleId) return true;
  const prereqTopics = ACADEMY_TOPICS.filter((t) => t.moduleId === mod.prerequisiteModuleId);
  if (!prereqTopics.length) return true;
  return prereqTopics.every((t) => completedTopics.includes(t.id));
}

export function RoadmapPage({ completedTopics, strictPrereqs, onNavigate }: RoadmapPageProps) {
  return (
    <div className="content-container" style={{ maxWidth: 920 }}>
      <div className="topic-header">
        <h1 className="topic-title">All Courses</h1>
        <p className="topic-subtitle">
          Follow the courses in order from Python basics to AI engineering.
        </p>
      </div>

      <div className="grid-cards">
        {ACADEMY_MODULES.map((mod) => {
          const modTopics = ACADEMY_TOPICS.filter((t) => t.moduleId === mod.id);
          const done = modTopics.filter((t) => completedTopics.includes(t.id)).length;
          const total = modTopics.length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          const unlocked = isModuleUnlocked(mod.id, completedTopics, strictPrereqs);

          return (
            <div
              key={mod.id}
              className="dash-card"
              style={{ cursor: 'default', opacity: unlocked ? 1 : 0.7, justifyContent: 'space-between' }}
            >
              <div>
                <div className="dash-card-title" style={{ marginBottom: 6 }}>
                  <span>
                    {mod.number}. {mod.title}
                  </span>
                  {!unlocked && <Lock size={15} color="var(--text-muted)" />}
                </div>
                <div className="dash-card-desc" style={{ marginBottom: 12 }}>
                  {mod.subtitle}
                </div>
              </div>

              <div>
                <div className="progress-row" style={{ marginBottom: 6 }}>
                  <span>{total} {total === 1 ? 'lesson' : 'lessons'}</span>
                  <span>{pct}% complete</span>
                </div>
                <div className="progress-track" style={{ marginBottom: 14 }}>
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>

                <button
                  type="button"
                  className="primary-btn"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    background: unlocked ? 'linear-gradient(135deg, #3b82f6, #7c3aed)' : 'var(--bg-elevated)',
                    color: unlocked ? '#fff' : 'var(--text-muted)',
                  }}
                  onClick={() => onNavigate('module', mod.id)}
                >
                  {done > 0 ? 'Continue Learning' : 'Start Learning'} <ArrowRight size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
