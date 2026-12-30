import { useState } from 'react';
import { CheckCircle2, Eye, HelpCircle, Play, RotateCcw, Terminal } from 'lucide-react';
import { CodingExercise } from '../types/academy';
import { apiUrl } from '../config/api';

interface PythonRunnerProps {
  initialCode: string;
  title?: string;
  exercise?: CodingExercise;
  onChallengeSolved?: () => void;
  onRunSuccess?: () => void;
}

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<{
      runPythonAsync: (code: string) => Promise<unknown>;
    }>;
    __pyodideInstance?: {
      runPythonAsync: (code: string) => Promise<unknown>;
    };
  }
}

async function runWithPyodide(userCode: string): Promise<{ stdout: string; stderr: string; returncode: number }> {
  if (!window.__pyodideInstance) {
    if (!window.loadPyodide) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js';
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Pyodide'));
        document.head.appendChild(script);
      });
    }
    window.__pyodideInstance = await window.loadPyodide!({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/',
    });
  }

  const py = window.__pyodideInstance;
  const wrapped = `
import sys, io
_out, _err = io.StringIO(), io.StringIO()
sys.stdout, sys.stderr = _out, _err
_rc = 0
try:
    exec(${JSON.stringify(userCode)}, {})
except Exception as _e:
    import traceback
    traceback.print_exc(file=_err)
    _rc = 1
finally:
    sys.stdout, sys.stderr = sys.__stdout__, sys.__stderr__
(_out.getvalue(), _err.getvalue(), _rc)
`;
  const res = (await py.runPythonAsync(wrapped)) as { toJs: () => [string, string, number] };
  const [stdout, stderr, returncode] = res.toJs();
  return { stdout, stderr, returncode };
}

export function PythonRunner({
  initialCode,
  title = 'Interactive Python Playground',
  exercise,
  onChallengeSolved,
  onRunSuccess,
}: PythonRunnerProps) {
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
    const t0 = performance.now();
    try {
      let result: { stdout: string; stderr: string; returncode: number; duration_ms?: number };

      try {
        const res = await fetch(apiUrl('/api/execute-python'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code }),
        });
        if (!res.ok) throw new Error('API unavailable');
        result = await res.json();
      } catch {
        // Fallback to in-browser Pyodide (works 100% on Vercel static hosting)
        result = await runWithPyodide(code);
      }

      setStdout(result.stdout || '');
      setStderr(result.stderr || '');
      setDurationMs(result.duration_ms ?? Math.round(performance.now() - t0));

      if (result.returncode === 0) {
        onRunSuccess?.();
      }
      if (exercise && result.returncode === 0 && (result.stdout || '').includes(exercise.expectedContains)) {
        setChallengePassed(true);
        onChallengeSolved?.();
      } else {
        setChallengePassed(false);
      }
    } catch (err) {
      setStderr(err instanceof Error ? err.message : 'Failed to run Python code.');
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
          <button
            type="button"
            className="primary-btn"
            style={{ padding: '8px 16px', fontSize: 13 }}
            onClick={runCode}
            disabled={running}
          >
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
