import { useEffect, useState } from 'react';
import { TrendingDown, Play, RotateCcw, StepForward } from 'lucide-react';

// Loss L(w) = (w - 3)^2 + 1  => dL/dw = 2(w - 3)
const loss = (w: number) => (w - 3) ** 2 + 1;
const grad = (w: number) => 2 * (w - 3);

export function GradientDescentPlayground() {
  const [lr, setLr] = useState(0.15);
  const [w, setW] = useState(-1.5);
  const [history, setHistory] = useState<number[]>([-1.5]);
  const [running, setRunning] = useState(false);

  const step = () => {
    setW((prev) => {
      const next = prev - lr * grad(prev);
      const clamped = Math.max(-4, Math.min(10, next));
      setHistory((h) => [...h.slice(-24), clamped]);
      return clamped;
    });
  };

  const reset = () => {
    setRunning(false);
    setW(-1.5);
    setHistory([-1.5]);
  };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setW((prev) => {
        if (Math.abs(grad(prev)) < 0.01 || Math.abs(prev) > 9.5) {
          setRunning(false);
          return prev;
        }
        const next = prev - lr * grad(prev);
        const clamped = Math.max(-4, Math.min(10, next));
        setHistory((h) => [...h.slice(-24), clamped]);
        return clamped;
      });
    }, 260);
    return () => clearInterval(id);
  }, [running, lr]);

  const toX = (wv: number) => 20 + ((wv + 2) / 10) * 280;
  const toY = (lv: number) => 155 - (Math.min(28, lv) / 28) * 135;

  const curvePts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const wv = -2 + (i / 80) * 10;
    curvePts.push(`${i === 0 ? 'M' : 'L'}${toX(wv).toFixed(1)},${toY(loss(wv)).toFixed(1)}`);
  }

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <TrendingDown size={16} />
          Live Lab: Gradient Descent Optimizer (L(w) = (w - 3)² + 1)
        </div>
        <span className="lab-badge">INTERACTIVE</span>
      </div>
      <div className="lab-body">
        <div className="lab-grid">
          <div>
            <div className="control-group">
              <div className="control-label">
                <span>Learning Rate (α)</span>
                <span>{lr.toFixed(2)} {lr > 0.95 ? '⚠️ Overshooting!' : ''}</span>
              </div>
              <input
                type="range"
                min={0.02}
                max={1.08}
                step={0.02}
                value={lr}
                onChange={(e) => setLr(parseFloat(e.target.value))}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
              <button type="button" className="primary-btn" style={{ padding: '7px 14px', fontSize: 13 }} onClick={() => setRunning((r) => !r)}>
                <Play size={14} /> {running ? 'Pause' : 'Auto-Run'}
              </button>
              <button type="button" className="secondary-btn" style={{ padding: '7px 12px', fontSize: 13 }} onClick={step}>
                <StepForward size={14} /> Step
              </button>
              <button type="button" className="secondary-btn" style={{ padding: '7px 12px', fontSize: 13 }} onClick={reset}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="stat-box">
              <div>Current weight (w): <strong>{w.toFixed(4)}</strong> (Target: 3.000)</div>
              <div>Current Loss L(w): <strong style={{ color: 'var(--accent-secondary)' }}>{loss(w).toFixed(4)}</strong></div>
              <div>Gradient dL/dw: <strong>{grad(w).toFixed(4)}</strong></div>
              <div>Steps taken: <strong>{history.length - 1}</strong></div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 320 170" style={{ width: '100%', maxWidth: 360, background: 'var(--bg-primary)', borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
              <path d={curvePts.join(' ')} fill="none" stroke="var(--accent-primary)" strokeWidth={2.5} />
              {history.map((hw, idx) => (
                <circle
                  key={idx}
                  cx={toX(hw)}
                  cy={toY(loss(hw))}
                  r={idx === history.length - 1 ? 6 : 3}
                  fill={idx === history.length - 1 ? 'var(--accent-emerald)' : 'var(--accent-amber)'}
                  opacity={idx === history.length - 1 ? 1 : 0.45}
                />
              ))}
              <circle cx={toX(3)} cy={toY(1)} r={4} fill="none" stroke="#fff" strokeDasharray="2,2" />
              <text x={toX(3) - 18} y={toY(1) + 14} fill="var(--text-muted)" fontSize={9}>min (w=3)</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
