import { useState } from 'react';
import { Activity, Play, Pause } from 'lucide-react';

export function AnimatedNeuralFlowPlayground() {
  const [clouds, setClouds] = useState(0.8);
  const [humidity, setHumidity] = useState(0.75);
  const [wind, setWind] = useState(0.3);
  const [animating, setAnimating] = useState(true);

  // Simple 2-hidden-neuron forward pass
  const h1 = Math.max(0, 0.9 * clouds + 0.6 * humidity - 0.2 * wind - 0.3);
  const h2 = Math.max(0, 0.4 * clouds + 0.8 * humidity + 0.3 * wind - 0.4);
  const logit = 1.6 * h1 + 1.1 * h2 - 1.0;
  const prob = 1 / (1 + Math.exp(-logit));
  const decision = prob >= 0.5 ? 'Carry an Umbrella! ☔' : 'No Umbrella Needed ☀️';

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <Activity size={16} />
          Animated Example: Neural Network Forward Pass ("Should I Carry an Umbrella?")
        </div>
        <span className="lab-badge">ANIMATED</span>
      </div>
      <div className="lab-body">
        <div className="lab-grid">
          <div>
            <div className="control-group">
              <div className="control-label">
                <span>Dark Clouds (0–100%)</span>
                <span>{Math.round(clouds * 100)}%</span>
              </div>
              <input type="range" min={0} max={1} step={0.05} value={clouds} onChange={(e) => setClouds(parseFloat(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label">
                <span>Humidity (0–100%)</span>
                <span>{Math.round(humidity * 100)}%</span>
              </div>
              <input type="range" min={0} max={1} step={0.05} value={humidity} onChange={(e) => setHumidity(parseFloat(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label">
                <span>Wind Speed (0–100%)</span>
                <span>{Math.round(wind * 100)}%</span>
              </div>
              <input type="range" min={0} max={1} step={0.05} value={wind} onChange={(e) => setWind(parseFloat(e.target.value))} />
            </div>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
              <button type="button" className="secondary-btn" style={{ padding: '6px 12px', fontSize: 12 }} onClick={() => setAnimating((a) => !a)}>
                {animating ? <Pause size={13} /> : <Play size={13} />} {animating ? 'Pause Signal' : 'Animate Signal'}
              </button>
            </div>

            <div className="stat-box">
              <div>Rain Probability: <strong style={{ color: 'var(--accent-secondary)' }}>{(prob * 100).toFixed(1)}%</strong></div>
              <div style={{ marginTop: 4, fontSize: 14 }}>Prediction: <strong>{decision}</strong></div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 320 180" style={{ width: '100%', maxWidth: 360, background: 'var(--bg-primary)', borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
              {/* Edges Input -> Hidden */}
              {[35, 90, 145].map((iy, i) =>
                [55, 125].map((hy, j) => (
                  <line
                    key={`ih-${i}-${j}`}
                    x1={55}
                    y1={iy}
                    x2={160}
                    y2={hy}
                    stroke="var(--accent-primary)"
                    strokeWidth={1.8}
                    className={animating ? 'animated-edge' : undefined}
                  />
                ))
              )}
              {/* Edges Hidden -> Output */}
              {[55, 125].map((hy, j) => (
                <line
                  key={`ho-${j}`}
                  x1={160}
                  y1={hy}
                  x2={265}
                  y2={90}
                  stroke="var(--accent-emerald)"
                  strokeWidth={2.2}
                  className={animating ? 'animated-edge' : undefined}
                />
              ))}

              {/* Input Nodes */}
              {[
                { y: 35, label: `Clouds ${Math.round(clouds * 100)}%` },
                { y: 90, label: `Humid ${Math.round(humidity * 100)}%` },
                { y: 145, label: `Wind ${Math.round(wind * 100)}%` },
              ].map((n, idx) => (
                <g key={idx}>
                  <circle cx={55} cy={n.y} r={14} fill="var(--bg-elevated)" stroke="var(--accent-secondary)" strokeWidth={2} />
                  <text x={55} y={n.y + 24} textAnchor="middle" fill="var(--text-secondary)" fontSize={8.5}>
                    {n.label}
                  </text>
                </g>
              ))}

              {/* Hidden Nodes */}
              {[
                { y: 55, val: h1 },
                { y: 125, val: h2 },
              ].map((n, idx) => (
                <g key={idx}>
                  <circle cx={160} cy={n.y} r={16} fill="var(--bg-elevated)" stroke="var(--accent-primary)" strokeWidth={2} />
                  <text x={160} y={n.y + 3} textAnchor="middle" fill="var(--text-primary)" fontSize={9}>
                    {n.val.toFixed(2)}
                  </text>
                </g>
              ))}

              {/* Output Node */}
              <circle cx={265} cy={90} r={20} fill={prob >= 0.5 ? 'var(--accent-emerald)' : 'var(--accent-amber)'} />
              <text x={265} y={93} textAnchor="middle" fill="#022c22" fontWeight="700" fontSize={10}>
                {Math.round(prob * 100)}%
              </text>
              <text x={265} y={124} textAnchor="middle" fill="var(--text-secondary)" fontSize={9}>
                Output
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
