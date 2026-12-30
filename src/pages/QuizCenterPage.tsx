import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, ClipboardCheck } from 'lucide-react';
import { ACADEMY_MODULES, ACADEMY_TOPICS, MODULE_1_REVISION_TESTS } from '../data/academyContent';
import { AcademyQuiz } from '../components/AcademyQuiz';
import { QuizItem } from '../types/academy';

interface QuizCenterPageProps {
  onQuizSubmitted: (quizId: string, score: number, total: number) => void;
}

interface QuizEntry {
  id: string;
  title: string;
  category: string;
  moduleId: string;
  questions: QuizItem[];
}

export function QuizCenterPage({ onQuizSubmitted }: QuizCenterPageProps) {
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [moduleFilter, setModuleFilter] = useState<string>('all');

  const allQuizzes: QuizEntry[] = [
    ...MODULE_1_REVISION_TESTS.map((r) => ({
      id: r.id,
      title: r.title,
      category: 'Revision Test',
      moduleId: r.moduleId,
      questions: r.questions,
    })),
    ...ACADEMY_TOPICS.map((t) => {
      const mod = ACADEMY_MODULES.find((m) => m.id === t.moduleId);
      return {
        id: `quiz-${t.id}`,
        title: t.title,
        category: mod ? `Module ${mod.number}: ${mod.title}` : 'Topic Quiz',
        moduleId: t.moduleId,
        questions: t.quizzes,
      };
    }),
  ];

  const activeQuiz = activeQuizId ? allQuizzes.find((q) => q.id === activeQuizId) ?? null : null;

  if (activeQuiz) {
    return (
      <div className="content-container" style={{ maxWidth: 820 }}>
        <button
          type="button"
          className="secondary-btn"
          style={{ marginBottom: 18 }}
          onClick={() => setActiveQuizId(null)}
        >
          <ArrowLeft size={15} /> Back to All Quizzes
        </button>

        <AcademyQuiz
          key={activeQuiz.id}
          quizId={activeQuiz.id}
          title={activeQuiz.title}
          questions={activeQuiz.questions}
          onSubmitted={onQuizSubmitted}
        />
      </div>
    );
  }

  const visibleQuizzes = allQuizzes.filter(
    (q) => moduleFilter === 'all' || q.moduleId === moduleFilter
  );

  return (
    <div className="content-container" style={{ maxWidth: 920 }}>
      <div className="topic-header">
        <h1 className="topic-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Award size={26} color="var(--accent-primary)" /> Quizzes
        </h1>
        <p className="topic-subtitle">
          Pick a topic quiz or revision test below. Answers stay hidden until you submit.
        </p>

        <div style={{ marginTop: 14, maxWidth: 320 }}>
          <select
            className="lab-input"
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            aria-label="Filter quizzes by course"
          >
            <option value="all">All Courses ({allQuizzes.length} quizzes)</option>
            {ACADEMY_MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}. {m.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid-cards">
        {visibleQuizzes.map((q) => (
          <div
            key={q.id}
            className="dash-card"
            style={{ cursor: 'default', justifyContent: 'space-between' }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span
                  className="pill"
                  style={
                    q.category === 'Revision Test'
                      ? { color: 'var(--accent-secondary)', borderColor: 'var(--accent-secondary)' }
                      : undefined
                  }
                >
                  {q.category}
                </span>
                <span className="pill">{q.questions.length} questions</span>
              </div>
              <div className="dash-card-title" style={{ fontSize: 15.5, marginBottom: 12 }}>
                <span style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <ClipboardCheck size={17} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                  {q.title}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="primary-btn"
              style={{
                width: '100%',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #3b82f6, #7c3aed)',
              }}
              onClick={() => setActiveQuizId(q.id)}
            >
              Start Quiz <ArrowRight size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
