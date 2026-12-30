import { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { QuizItem } from '../types/academy';

interface AcademyQuizProps {
  quizId: string;
  title?: string;
  questions: QuizItem[];
  onSubmitted?: (quizId: string, score: number, total: number) => void;
}

export function AcademyQuiz({
  quizId,
  title = 'Knowledge Assessment Quiz',
  questions,
  onSubmitted,
}: AcademyQuizProps) {
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = questions.every((_, idx) => selected[idx] !== undefined);
  const score = questions.reduce(
    (acc, q, idx) => (selected[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const handleSubmit = () => {
    setSubmitted(true);
    onSubmitted?.(quizId, score, questions.length);
  };

  const handleRetry = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div className="quiz-card">
      <div className="quiz-header">
        <div className="lab-title">
          <HelpCircle size={18} color="var(--accent-emerald)" />
          {title}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {submitted ? (
            <>
              <span className="pill" style={{ color: 'var(--accent-emerald)' }}>
                Score: {score}/{questions.length} ({Math.round((score / questions.length) * 100)}%)
              </span>
              <button type="button" className="secondary-btn" style={{ padding: '5px 10px', fontSize: 12 }} onClick={handleRetry}>
                <RotateCcw size={12} /> Retry
              </button>
            </>
          ) : (
            <span className="pill">Answers revealed after submit</span>
          )}
        </div>
      </div>

      {questions.map((q, qIdx) => {
        const picked = selected[qIdx];
        return (
          <div key={qIdx} className="quiz-q">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
              <div className="quiz-q-title" style={{ margin: 0 }}>
                {qIdx + 1}. {q.question}
              </div>
              <span className={`pill ${q.level.toLowerCase()}`}>{q.level}</span>
            </div>

            <div className="quiz-options">
              {q.options.map((opt, oIdx) => {
                let cls = 'quiz-opt';
                if (!submitted && picked === oIdx) {
                  cls += ' active';
                }
                if (submitted) {
                  if (oIdx === q.correctIndex) cls += ' correct';
                  else if (oIdx === picked) cls += ' wrong';
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    className={cls}
                    disabled={submitted}
                    style={!submitted && picked === oIdx ? { borderColor: 'var(--accent-primary)', background: 'color-mix(in srgb, var(--accent-primary) 18%, var(--bg-elevated))' } : undefined}
                    onClick={() => setSelected((prev) => ({ ...prev, [qIdx]: oIdx }))}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className="quiz-explain">
                <strong>{picked === q.correctIndex ? '✓ Correct! ' : '✗ Incorrect. '}</strong>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}

      {!submitted && (
        <button
          type="button"
          className="primary-btn"
          disabled={!allAnswered}
          style={{ opacity: allAnswered ? 1 : 0.5, cursor: allAnswered ? 'pointer' : 'not-allowed', marginTop: 8 }}
          onClick={handleSubmit}
        >
          <CheckCircle2 size={15} /> Submit Quiz ({Object.keys(selected).length}/{questions.length})
        </button>
      )}
    </div>
  );
}
