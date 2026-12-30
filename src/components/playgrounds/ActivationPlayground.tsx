import { useMemo, useState } from 'react';
import { Cpu } from 'lucide-react';

type ActFn = 'relu' | 'sigmoid' | 'tanh' | 'leaky_relu' | 'gelu';

const FN_META: Record<ActFn, { label: string; formula: string; fn: (z: number) => number }> = {
  relu: {
    label: 'ReLU',
    formula: 'max(0, z)',
    fn: (z) => Math.max(0, z),
  },
  sigmoid: {
    label: 'Sigmoid',
    formula: '1 / (1 + e^-z)',
    fn: (z) => 1 / (1 + Math.exp(-z)),
  },
  tanh: {
    label: 'Tanh',
    formula: '(e^z - e^-z) / (e^z + e^-z)',
    fn: (z) => Math.tanh(z),
  },
  leaky_relu: {
    label: 'Leaky ReLU',
    formula: 'z > 0 ? z : 0.1z',
    fn: (z) => (z > 0 ? z : 0.1 * z),
  },
  gelu: {
    label: 'GELU',
    formula: '0.5z(1 + tanh(√(2/π)(z + 0.044715z³)))',
    fn: (z) => 0.5 * z * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (z + 0.044715 * z ** 3))),
  },
};

export function ActivationPlayground() {
  const [act, setAct] = useState<ActFn>('relu');
  const [x, setX] = useState(1.2);
  const [w, setW] = useState(1.5);
  const [b, setB] = useState(-0.4);

  const z = w * x + b;
  const output = FN_META[act].fn(z);

  const pathData = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const zv = -5 + (i / 100) * 10;
      const yv = FN_META[act].fn(zv);
      const sx = 20 + ((zv + 5) / 10) * 280;
      const clampedY = Math.max(-2, Math.min(5, yv));
      const sy = 150 - ((clampedY + 2) / 7) * 130;
      pts.push(`${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [act]);

  const dotX = 20 + ((Math.max(-5, Math.min(5, z)) + 5) / 10) * 280;
  const dotY = 150 - ((Math.max(-2, Math.min(5, output)) + 2) / 7) * 130;
  const zeroY = 150 - ((0 + 2) / 7) * 130;
  const zeroX = 20 + ((0 + 5) / 10) * 280;

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <Cpu size={16} />
          Live Lab: Single Neuron & Activation Function Visualizer
        </div>
        <span className="lab-badge">INTERACTIVE</span>
      </div>
      <div className="lab-body">
        <div className="seg-btns" style={{ marginBottom: 16 }}>
          {(Object.keys(FN_META) as ActFn[]).map((k) => (
            <button
              key={k}
              type="button"
              className={`seg-btn ${act === k ? 'active' : ''}`}
              onClick={() => setAct(k)}
            >
              {FN_META[k].label}
            </button>
          ))}
        </div>

        <div className="lab-grid">
          <div>
            <div className="control-group">
              <div className="control-label">
                <span>Input (x)</span>
                <span>{x.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={0.1}
                value={x}
                onChange={(e) => setX(parseFloat(e.target.value))}
              />
            </div>
            <div className="control-group">
              <div className="control-label">
                <span>Weight (w)</span>
                <span>{w.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.1}
                value={w}
                onChange={(e) => setW(parseFloat(e.target.value))}
              />
            </div>
            <div className="control-group">
              <div className="control-label">
                <span>Bias (b)</span>
                <span>{b.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.1}
                value={b}
                onChange={(e) => setB(parseFloat(e.target.value))}
              />
            </div>

            <div className="stat-box">
              <div>z = w·x + b = ({w.toFixed(2)})({x.toFixed(2)}) + ({b.toFixed(2)}) = <strong>{z.toFixed(3)}</strong></div>
              <div style={{ marginTop: 4 }}>
                {FN_META[act].label}(z) = {FN_META[act].formula} ={' '}
                <strong style={{ color: 'var(--accent-emerald)' }}>{output.toFixed(4)}</strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 320 170" style={{ width: '100%', maxWidth: 360, background: 'var(--bg-primary)', borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
              <line x1={20} y1={zeroY} x2={300} y2={zeroY} stroke="var(--border-strong)" strokeDasharray="3,3" />
              <line x1={zeroX} y1={15} x2={zeroX} y2={155} stroke="var(--border-strong)" strokeDasharray="3,3" />
              <path d={pathData} fill="none" stroke="var(--accent-secondary)" strokeWidth={2.5} />
              <circle cx={dotX} cy={dotY} r={5.5} fill="var(--accent-emerald)" stroke="#fff" strokeWidth={1.5} />
              <text x={24} y={24} fill="var(--text-muted)" fontSize={10}>
                {FN_META[act].label} (z ∈ [-5, 5])
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
