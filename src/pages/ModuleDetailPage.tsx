import { ArrowRight, CheckCircle2, ClipboardCheck, FolderGit2, Lock } from 'lucide-react';
import {
  ACADEMY_MODULES,
  ACADEMY_PROJECTS,
  ACADEMY_TOPICS,
  MODULE_1_REVISION_TESTS,
} from '../data/academyContent';
import { PageId } from '../types/academy';
import { isModuleUnlocked } from './RoadmapPage';
import { AcademyQuiz } from '../components/AcademyQuiz';

interface ModuleDetailPageProps {
  moduleId: string;
  completedTopics: string[];
  strictPrereqs: boolean;
  onNavigate: (page: PageId, param?: string) => void;
  onQuizSubmitted: (quizId: string, score: number, total: number) => void;
}

export function ModuleDetailPage({
  moduleId,
  completedTopics,
  strictPrereqs,
  onNavigate,
  onQuizSubmitted,
}: ModuleDetailPageProps) {
  const mod = ACADEMY_MODULES.find((m) => m.id === moduleId) ?? ACADEMY_MODULES[0];
  const unlocked = isModuleUnlocked(mod.id, completedTopics, strictPrereqs);
  const lessons = ACADEMY_TOPICS.filter((t) => t.moduleId === mod.id).sort((a, b) => a.order - b.order);
  const revTests = MODULE_1_REVISION_TESTS.filter((r) => r.moduleId === mod.id);
  const modProjects = ACADEMY_PROJECTS.filter((p) => p.moduleId === mod.id);

  return (
    <div className="content-container" style={{ maxWidth: 960 }}>
      <div className="topic-header">
        <div className="breadcrumb">
          <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('roadmap')}>
            Roadmap
          </span>
          <span>/</span>
          <span>Module {mod.number}</span>
        </div>
        <h1 className="topic-title">
          Module {mod.number}: {mod.title}
        </h1>
        <p className="topic-subtitle">{mod.subtitle}</p>
      </div>

      {!unlocked && (
        <div className="callout warning" style={{ marginBottom: 24 }}>
          <div className="callout-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Lock size={15} /> Module Locked (Prerequisite Required)
          </div>
          <div className="callout-body">
            Complete all lessons in the previous module first—or disable Strict Prerequisites in{' '}
            <strong style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={() => onNavigate('profile')}>
              Profile & Settings
            </strong>{' '}
            to explore freely.
          </div>
        </div>
      )}

      <h2 className="section-heading">Step-by-Step Lessons ({lessons.length})</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
        {lessons.map((lesson) => {
          const isDone = completedTopics.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              className="dash-card"
              disabled={!unlocked}
              style={{ opacity: unlocked ? 1 : 0.55 }}
              onClick={() => onNavigate('topic', lesson.id)}
            >
              <div className="dash-card-title">
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {isDone && <CheckCircle2 size={16} color="var(--accent-emerald)" />}
                  {lesson.order}. {lesson.title}
                </span>
                <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span className={`pill ${lesson.difficulty.toLowerCase()}`}>{lesson.difficulty}</span>
                  <span className="pill">{lesson.estimatedMinutes} min</span>
                  <ArrowRight size={15} />
                </span>
              </div>
              <div className="dash-card-desc">{lesson.whatIsIt}</div>
            </button>
          );
        })}
      </div>

      {revTests.length > 0 && unlocked && (
        <>
          <h2 className="section-heading">
            <ClipboardCheck size={18} color="var(--accent-emerald)" /> Module Revision Tests
          </h2>
          {revTests.map((rt) => (
            <AcademyQuiz
              key={rt.id}
              quizId={rt.id}
              title={rt.title}
              questions={rt.questions}
              onSubmitted={onQuizSubmitted}
            />
          ))}
        </>
      )}

      {modProjects.length > 0 && (
        <>
          <h2 className="section-heading">
            <FolderGit2 size={18} color="var(--accent-secondary)" /> Module Portfolio Projects
          </h2>
          <div className="grid-cards">
            {modProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                className="dash-card"
                onClick={() => onNavigate('projects')}
              >
                <div className="dash-card-title">
                  <span>{proj.title}</span>
                  <span className="pill">{proj.tier}</span>
                </div>
                <div className="dash-card-desc">{proj.tagline}</div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
