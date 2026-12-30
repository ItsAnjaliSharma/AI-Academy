import { useEffect, useState } from 'react';
import { Film, Pause, Play, StepForward } from 'lucide-react';
import { AnimatedDiagramSpec } from '../types/notes';

export function AnimatedConceptDiagram({ spec }: { spec: AnimatedDiagramSpec }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % spec.steps.length);
    }, 2000);
    return () => clearInterval(id);
  }, [playing, spec.steps.length]);

  const current = spec.steps[activeIdx];

  return (
    <div className="lab-card">
      <div className="lab-header">
        <div className="lab-title">
          <Film size={16} />
          Animated Walkthrough: {spec.title}
        </div>
        <span className="lab-badge">ANIMATED DIAGRAM</span>
      </div>
      <div className="lab-body">
        <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--text-secondary)' }}>
          {spec.subtitle}
        </p>

        {/* Animated SVG Pipeline */}
        <div style={{ overflowX: 'auto', marginBottom: 14 }}>
          <svg
            viewBox={`0 0 ${Math.max(480, spec.steps.length * 145)} 104`}
            style={{
              width: '100%',
              minWidth: 460,
              background: 'var(--bg-primary)',
              borderRadius: 12,
              border: '1px solid var(--border-subtle)',
            }}
          >
            {spec.steps.map((st, idx) => {
              const x = 20 + idx * 142;
              const isActive = idx === activeIdx;
              const isPast = idx < activeIdx;
              return (
                <g
                  key={idx}
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setPlaying(false);
                    setActiveIdx(idx);
                  }}
                >
                  {idx < spec.steps.length - 1 && (
                    <line
                      x1={x + 116}
                      y1={52}
                      x2={x + 142}
                      y2={52}
                      stroke={isPast || isActive ? 'var(--accent-emerald)' : 'var(--border-strong)'}
                      strokeWidth={2.5}
                      className={isActive ? 'animated-edge' : undefined}
                    />
                  )}
                  <rect
                    x={x}
                    y={20}
                    width={116}
                    height={64}
                    rx={12}
                    fill={
                      isActive
                        ? 'rgba(99, 102, 241, 0.24)'
                        : 'var(--bg-elevated)'
                    }
                    stroke={
                      isActive
                        ? 'var(--accent-emerald)'
                        : isPast
                        ? 'var(--accent-primary)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isActive ? 2.5 : 1.5}
                  />
                  <text
                    x={x + 58}
                    y={41}
                    textAnchor="middle"
                    fill={isActive ? 'var(--accent-emerald)' : 'var(--text-muted)'}
                    fontSize={9.5}
                    fontWeight={700}
                  >
                    {st.badge}
                  </text>
                  <text
                    x={x + 58}
                    y={60}
                    textAnchor="middle"
                    fill="var(--text-primary)"
                    fontSize={11}
                    fontWeight={600}
                  >
                    {st.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="primary-btn"
            style={{ padding: '6px 12px', fontSize: 12.5 }}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause Animation' : 'Play Animation'}
          </button>
          <button
            type="button"
            className="secondary-btn"
            style={{ padding: '6px 12px', fontSize: 12.5 }}
            onClick={() => {
              setPlaying(false);
              setActiveIdx((prev) => (prev + 1) % spec.steps.length);
            }}
          >
            <StepForward size={13} /> Next Step ({activeIdx + 1}/{spec.steps.length})
          </button>
        </div>

        <div className="stat-box">
          <div style={{ fontWeight: 700, color: 'var(--accent-secondary)', marginBottom: 4 }}>
            Step {activeIdx + 1}: {current.label} ({current.badge})
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: 'var(--text-primary)' }}>
            {current.detail}
          </div>
        </div>
      </div>
    </div>
  );
}
