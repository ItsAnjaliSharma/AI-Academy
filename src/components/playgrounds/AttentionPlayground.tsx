import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';

function hashTokenId(tok: string): number {
  let h = 101;
  for (let i = 0; i < tok.length; i++) {
    h = (h * 31 + tok.charCodeAt(i)) % 50257;
  }
  return h;
}

export function AttentionPlayground() {
  const [text, setText] = useState('LangGraph agents use stateful memory');
  const [selectedIdx, setSelectedIdx] = useState(1);

  const tokens = useMemo(() => {
    const raw = text.trim().split(/\s+/).filter(Boolean).slice(0, 8);
    return raw.length ? raw : ['Hello'];
  }, [text]);

  const activeIdx = Math.min(selectedIdx, tokens.length - 1);

  // Deterministic pseudo self-attention weights based on token similarity + recency
  const weights = useMemo(() => {
    const scores = tokens.map((t, idx) => {
      const lenSim = 1 / (1 + Math.abs(t.length - tokens[activeIdx].length));
      const dist = 1 / (1 + Math.abs(idx - activeIdx) * 0.6);
      const selfBoost = idx === activeIdx ? 1.15 : 0.25;
      return Math.exp(lenSim + dist + selfBoost);
    });
    const sum = scores.reduce((a, b) => a + b, 0);
    return scores.map((s) => s / sum);
  }, [tokens, activeIdx]);

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <Sparkles size={16} />
          Live Lab: Tokenization & Self-Attention Weight Explorer
        </div>
        <span className="lab-badge">INTERACTIVE</span>
      </div>
      <div className="lab-body">
        <div className="control-group">
          <div className="control-label">
            <span>Input Prompt (max 8 tokens shown)</span>
            <span>{tokens.length} tokens</span>
          </div>
          <input
            className="lab-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type any sentence..."
          />
        </div>

        <div style={{ margin: '14px 0' }}>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>
            1. Click a Query Token to inspect what it attends to:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {tokens.map((tok, i) => (
              <button
                key={`${tok}-${i}`}
                type="button"
                onClick={() => setSelectedIdx(i)}
                className={`seg-btn ${i === activeIdx ? 'active' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6px 12px' }}
              >
                <span>{tok}</span>
                <span style={{ fontSize: 10, opacity: 0.75, fontFamily: 'var(--font-mono)' }}>
                  id:{hashTokenId(tok)}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8, fontWeight: 600 }}>
            2. Softmax Attention Distribution for "{tokens[activeIdx]}":
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {tokens.map((tok, i) => {
              const pct = (weights[i] * 100).toFixed(1);
              return (
                <div key={`${tok}-w-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 95, fontSize: 12, fontFamily: 'var(--font-mono)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {tok}
                  </span>
                  <div style={{ flex: 1, height: 14, background: 'var(--bg-primary)', borderRadius: 999, overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: i === activeIdx ? 'var(--accent-emerald)' : 'var(--accent-secondary)',
                        transition: 'width 0.25s ease',
                      }}
                    />
                  </div>
                  <span style={{ width: 46, textAlign: 'right', fontSize: 12, fontFamily: 'var(--font-mono)' }}>
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
