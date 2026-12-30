import { useState } from 'react';
import { HelpCircle, RotateCcw } from 'lucide-react';
import { QuizQuestion } from '../types/notes';

export function TopicQuiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const score = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="quiz-card">
      <div className="quiz-header">
        <div className="lab-title">
          <HelpCircle size={18} color="var(--accent-emerald)" />
          Quick Knowledge Check ({answeredCount}/{questions.length} answered)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {answeredCount > 0 && (
            <span className="pill" style={{ color: 'var(--accent-emerald)' }}>
              Score: {score}/{questions.length}
            </span>
          )}
          {answeredCount > 0 && (
            <button
              type="button"
              className="secondary-btn"
              style={{ padding: '5px 10px', fontSize: 12 }}
              onClick={() => setAnswers({})}
            >
              <RotateCcw size={12} /> Retry
            </button>
          )}
        </div>
      </div>

      {questions.map((q, qIdx) => {
        const picked = answers[qIdx];
        const isAnswered = picked !== undefined;
        return (
          <div key={qIdx} className="quiz-q">
            <div className="quiz-q-title">
              {qIdx + 1}. {q.question}
            </div>
            <div className="quiz-options">
              {q.options.map((opt, oIdx) => {
                let cls = 'quiz-opt';
                if (isAnswered) {
                  if (oIdx === q.correctIndex) cls += ' correct';
                  else if (oIdx === picked) cls += ' wrong';
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    className={cls}
                    disabled={isAnswered}
                    onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {isAnswered && (
              <div className="quiz-explain">
                <strong>{picked === q.correctIndex ? '✓ Correct! ' : '✗ Not quite. '}</strong>
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
