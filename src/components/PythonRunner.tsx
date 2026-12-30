import { useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, Play, RotateCcw, Terminal } from 'lucide-react';
import { CodingExercise } from '../types/academy';

interface PythonRunnerProps {
  initialCode: string;
  title?: string;
  exercise?: CodingExercise;
  onChallengeSolved?: () => void;
}

export function PythonRunner({ initialCode, title = 'Interactive Python Playground', exercise, onChallengeSolved }: PythonRunnerProps) {
  const [code, setCode] = useState(initialCode);
  const [stdout, setStdout] = useState('');
  const [stderr, setStderr] = useState('');
  const [durationMs, setDurationMs] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [challengePassed, setChallengePassed] = useState(false);

  const runCode = async () => {
    setRunning(true);
    setStderr('');
    try {
      const res = await fetch('/api/execute-python', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      if (!res.ok) {
        throw new Error(`Backend returned ${res.status}`);
      }
      const data = await res.json();
      setStdout(data.stdout || '');
      setStderr(data.stderr || '');
      setDurationMs(data.duration_ms ?? null);

      if (exercise && data.returncode === 0 && (data.stdout || '').includes(exercise.expectedContains)) {
        setChallengePassed(true);
        onChallengeSolved?.();
      } else {
        setChallengePassed(false);
      }
    } catch {
      setStderr(
        'Could not reach Python execution backend (/api/execute-python). Ensure FastAPI is running on port 8000.'
      );
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <Terminal size={16} />
          {exercise ? `Coding Exercise: ${exercise.title}` : title}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {challengePassed && (
            <span className="lab-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <CheckCircle2 size={12} /> CHALLENGE PASSED
            </span>
          )}
          {durationMs !== null && <span className="pill">{durationMs} ms</span>}
        </div>
      </div>

      <div className="lab-body">
        {exercise && (
          <p style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--text-secondary)' }}>
            {exercise.prompt}
          </p>
        )}

        <div className="froggy-editor-box" style={{ marginBottom: 12 }}>
          <div className="froggy-editor-head">
            <span>main.py (Python 3)</span>
            <button
              type="button"
              className="copy-btn"
              onClick={() => {
                setCode(initialCode);
                setStdout('');
                setStderr('');
                setChallengePassed(false);
              }}
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>
          <textarea
            className="froggy-textarea"
            rows={7}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <button type="button" className="primary-btn" style={{ padding: '8px 16px', fontSize: 13 }} onClick={runCode} disabled={running}>
            <Play size={14} /> {running ? 'Running...' : 'Run Python'}
          </button>

          {exercise && (
            <>
              <button
                type="button"
                className="secondary-btn"
                style={{ padding: '8px 12px', fontSize: 12.5 }}
                onClick={() => setShowHint((h) => !h)}
              >
                <HelpCircle size={14} /> {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
              <button
                type="button"
                className="secondary-btn"
                style={{ padding: '8px 12px', fontSize: 12.5 }}
                onClick={() => {
                  setShowSolution((s) => !s);
                  if (!showSolution) setCode(exercise.solutionCode);
                }}
              >
                <Eye size={14} /> {showSolution ? 'Hide Solution' : 'Load Solution'}
              </button>
            </>
          )}
        </div>

        {exercise && showHint && (
          <div className="callout tip" style={{ marginBottom: 12 }}>
            <div className="callout-title">Hint</div>
            <div className="callout-body">{exercise.hint}</div>
          </div>
        )}

        {(stdout || stderr) && (
          <div className="stat-box" style={{ borderColor: stderr ? 'var(--accent-rose)' : 'var(--accent-emerald)' }}>
            <div style={{ fontWeight: 700, marginBottom: 4, color: stderr ? 'var(--accent-rose)' : 'var(--accent-emerald)' }}>
              {stderr ? 'Error Output (stderr)' : 'Program Output (stdout)'}
            </div>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{stderr || stdout || '(no output)'}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
