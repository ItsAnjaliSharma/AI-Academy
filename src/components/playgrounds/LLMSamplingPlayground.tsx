import { useMemo, useState } from 'react';
import { Sliders, RefreshCw } from 'lucide-react';

const CANDIDATES = [
  { token: 'fast', logit: 4.2 },
  { token: 'scalable', logit: 3.7 },
  { token: 'reliable', logit: 3.1 },
  { token: 'modular', logit: 2.3 },
  { token: 'async', logit: 1.8 },
  { token: 'experimental', logit: 0.6 },
];

export function LLMSamplingPlayground() {
  const [temp, setTemp] = useState(0.7);
  const [topK, setTopK] = useState(4);
  const [topP, setTopP] = useState(0.9);
  const [picked, setPicked] = useState<string>('fast');

  const probs = useMemo(() => {
    const safeT = Math.max(0.05, temp);
    const exps = CANDIDATES.map((c) => Math.exp(c.logit / safeT));
    const sum = exps.reduce((a, b) => a + b, 0);
    const base = CANDIDATES.map((c, idx) => ({
      ...c,
      prob: exps[idx] / sum,
    }));

    // Apply Top-K and Top-P masking
    let cum = 0;
    return base.map((item, idx) => {
      const inK = idx < topK;
      const inP = cum < topP || idx === 0;
      cum += item.prob;
      return { ...item, eligible: inK && inP };
    });
  }, [temp, topK, topP]);

  const sampleToken = () => {
    const eligible = probs.filter((p) => p.eligible);
    const total = eligible.reduce((a, b) => a + b.prob, 0);
    let r = Math.random() * total;
    for (const item of eligible) {
      r -= item.prob;
      if (r <= 0) {
        setPicked(item.token);
        return;
      }
    }
    setPicked(eligible[0].token);
  };

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <Sliders size={16} />
          Live Lab: LLM Decoding (Temperature, Top-K & Top-P)
        </div>
        <span className="lab-badge">INTERACTIVE</span>
      </div>
      <div className="lab-body">
        <div className="lab-grid">
          <div>
            <div className="control-group">
              <div className="control-label">
                <span>Temperature</span>
                <span>{temp.toFixed(2)}</span>
              </div>
              <input type="range" min={0.1} max={2.0} step={0.05} value={temp} onChange={(e) => setTemp(parseFloat(e.target.value))} />
            </div>
            <div className="control-group">
              <div className="control-label">
                <span>Top-K</span>
                <span>{topK}</span>
              </div>
              <input type="range" min={1} max={6} step={1} value={topK} onChange={(e) => setTopK(parseInt(e.target.value, 10))} />
            </div>
            <div className="control-group">
              <div className="control-label">
                <span>Top-P (Nucleus)</span>
                <span>{topP.toFixed(2)}</span>
              </div>
              <input type="range" min={0.2} max={1.0} step={0.05} value={topP} onChange={(e) => setTopP(parseFloat(e.target.value))} />
            </div>

            <button type="button" className="primary-btn" style={{ padding: '8px 14px', fontSize: 13 }} onClick={sampleToken}>
              <RefreshCw size={14} /> Sample Next Token
            </button>

            <div className="stat-box" style={{ marginTop: 12 }}>
              Prompt: <em>"FastAPI makes building AI APIs ..."</em>{' '}
              <strong style={{ color: 'var(--accent-emerald)', fontSize: 14 }}>{picked}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center' }}>
            {probs.map((item) => {
              const pct = (item.prob * 100).toFixed(1);
              return (
                <div key={item.token} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: item.eligible ? 1 : 0.35 }}>
                  <span style={{ width: 92, fontSize: 12, fontFamily: 'var(--font-mono)' }}>{item.token}</span>
                  <div style={{ flex: 1, height: 14, background: 'var(--bg-primary)', borderRadius: 999, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: item.eligible ? 'var(--accent-primary)' : 'var(--text-muted)',
                        transition: 'width 0.2s ease',
                      }}
                    />
                  </div>
                  <span style={{ width: 46, textAlign: 'right', fontSize: 12, fontFamily: 'var(--font-mono)' }}>{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
