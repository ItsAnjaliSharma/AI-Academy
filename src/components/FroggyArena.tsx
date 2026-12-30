import { useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Eye, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import { FROGGY_LEVELS, FroggyLevel } from '../data/froggyLevels';

function LevelVisualStage({ level, passed, visualValue }: { level: FroggyLevel; passed: boolean; visualValue?: string | number }) {
  // Custom animated SVG scene per level!
  if (level.id === 'lvl-1-python-clean') {
    const words = passed ? ['frog', 'lily', 'water'] : ['"  frog "', '"LILY "', '" water"'];
    return (
      <svg viewBox="0 0 400 260" style={{ width: '100%', maxHeight: 310 }}>
        {/* Lilypads */}
        {[80, 200, 320].map((cx, i) => (
          <g key={i}>
            <ellipse cx={cx} cy={205} rx={44} ry={16} fill="#065f46" stroke="#10b981" strokeWidth={2} />
            <text x={cx} y={242} textAnchor="middle" fill="#6ee7b7" fontSize={11} fontWeight={700}>
              pad: {['frog', 'lily', 'water'][i]}
            </text>
          </g>
        ))}
        {/* Frogs */}
        {[80, 200, 320].map((cx, i) => (
          <g key={i} className={passed ? 'frog-hop' : undefined} transform={`translate(${cx}, ${passed ? 172 : 85})`}>
            <circle cx={0} cy={0} r={22} fill={passed ? '#10b981' : '#f59e0b'} />
            <circle cx={-8} cy={-16} r={6} fill="#fff" />
            <circle cx={8} cy={-16} r={6} fill="#fff" />
            <circle cx={-8} cy={-16} r={2.5} fill="#0f172a" />
            <circle cx={8} cy={-16} r={2.5} fill="#0f172a" />
            <text x={0} y={-32} textAnchor="middle" fill="#f8fafc" fontSize={11} fontFamily="monospace">
              {words[i]}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (level.id === 'lvl-2-python-dict') {
    const jumpH = typeof visualValue === 'number' ? visualValue : 0;
    return (
      <svg viewBox="0 0 400 240" style={{ width: '100%', maxHeight: 300 }}>
        <rect x={20} y={195} width={360} height={8} rx={4} fill="#1e293b" />
        {/* Barrier height 8 */}
        <rect x={185} y={105} width={28} height={90} rx={6} fill="#ef4444" opacity={0.85} />
        <text x={199} y={96} textAnchor="middle" fill="#fca5a5" fontSize={11}>Wall (h=8)</text>
        {/* Target Pad */}
        <ellipse cx={325} cy={192} rx={36} ry={10} fill="#10b981" opacity={0.4} stroke="#10b981" />
        {/* Frog */}
        <g className={passed ? 'frog-hop' : undefined} transform={`translate(${passed ? 325 : 85}, ${passed ? 164 : 168 - Math.min(jumpH * 6, 40)})`}>
          <circle cx={0} cy={0} r={22} fill={passed ? '#10b981' : '#f59e0b'} />
          <text x={0} y={5} textAnchor="middle" fill="#022c22" fontSize={11} fontWeight={700}>
            {jumpH > 0 ? `h=${jumpH}` : '?'}
          </text>
        </g>
      </svg>
    );
  }

  if (level.id === 'lvl-3-adv-yield') {
    return (
      <svg viewBox="0 0 400 230" style={{ width: '100%', maxHeight: 290 }}>
        <rect x={30} y={135} width={340} height={18} rx={9} fill="#1e293b" stroke="#334155" />
        <line x1={40} y1={144} x2={360} y2={144} stroke={passed ? '#10b981' : '#ef4444'} strokeWidth={3} className={passed ? 'animated-edge' : undefined} />
        {(passed ? [95, 200, 305] : [95]).map((x, idx) => (
          <g key={idx} className={passed ? 'frog-hop' : undefined}>
            <rect x={x - 28} y={88} width={56} height={36} rx={8} fill={passed ? '#10b981' : '#ef4444'} />
            <text x={x} y={110} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>
              token {idx + 1}
            </text>
          </g>
        ))}
        <text x={200} y={52} textAnchor="middle" fill={passed ? '#6ee7b7' : '#fca5a5'} fontSize={13} fontWeight={700}>
          {passed ? 'yield: Streaming all tokens with O(1) RAM' : 'return: Stopped after 1st token!'}
        </text>
      </svg>
    );
  }

  if (level.id === 'lvl-4-fastapi') {
    return (
      <svg viewBox="0 0 400 230" style={{ width: '100%', maxHeight: 290 }}>
        <rect x={165} y={45} width={70} height={140} rx={14} fill={passed ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'} stroke={passed ? '#10b981' : '#ef4444'} strokeWidth={2.5} />
        <text x={200} y={118} textAnchor="middle" fill="#f8fafc" fontSize={12} fontWeight={700}>Pydantic</text>
        <text x={200} y={135} textAnchor="middle" fill="#94a3b8" fontSize={10}>min={visualValue}</text>
        {/* "hi" bot */}
        <rect x={25} y={70} width={76} height={34} rx={8} fill="#ef4444" />
        <text x={63} y={91} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>"hi" (2)</text>
        <line x1={105} y1={87} x2={160} y2={87} stroke={passed ? '#ef4444' : '#10b981'} strokeWidth={2.5} className="animated-edge" />
        {/* Server */}
        <rect x={285} y={90} width={90} height={54} rx={10} fill="#1e293b" stroke="#22d3ee" strokeWidth={2} />
        <text x={330} y={121} textAnchor="middle" fill="#22d3ee" fontSize={11} fontWeight={700}>FastAPI GPU</text>
        <text x={200} y={212} textAnchor="middle" fill={passed ? '#6ee7b7' : '#fca5a5'} fontSize={12} fontWeight={700}>
          {passed ? '422 Blocked "hi" ✓ | "hello" Allowed ✓' : 'Warning: "hi" slipped through to GPU!'}
        </text>
      </svg>
    );
  }

  if (level.id === 'lvl-5-gd') {
    const ballX = passed ? 200 : 325;
    const ballY = passed ? 172 : 66;
    return (
      <svg viewBox="0 0 400 230" style={{ width: '100%', maxHeight: 290 }}>
        <path d="M 40 45 Q 200 250 360 45" fill="none" stroke="#6366f1" strokeWidth={3.5} />
        <circle cx={200} cy={172} r={8} fill="none" stroke="#6ee7b7" strokeDasharray="3,3" />
        <circle cx={ballX} cy={ballY} r={14} fill={passed ? '#10b981' : '#f59e0b'} className={passed ? 'frog-hop' : undefined} />
        <text x={200} y={212} textAnchor="middle" fill={passed ? '#6ee7b7' : '#fcd34d'} fontSize={12} fontWeight={700}>
          {passed ? `Converged smoothly at valley bottom (lr=${visualValue})` : `Overshooting! (lr=${visualValue})`}
        </text>
      </svg>
    );
  }

  if (level.id === 'lvl-6-relu') {
    return (
      <svg viewBox="0 0 400 230" style={{ width: '100%', maxHeight: 290 }}>
        <line x1={85} y1={115} x2={200} y2={115} stroke="#22d3ee" strokeWidth={3} className="animated-edge" />
        <line x1={200} y1={115} x2={315} y2={115} stroke={passed ? '#10b981' : '#475569'} strokeWidth={3} className={passed ? 'animated-edge' : undefined} />
        <circle cx={70} cy={115} r={26} fill="#1e293b" stroke="#22d3ee" strokeWidth={2} />
        <text x={70} y={119} textAnchor="middle" fill="#fff" fontSize={11}>w·x = 2</text>
        <circle cx={200} cy={115} r={34} fill={passed ? '#065f46' : '#1e293b'} stroke={passed ? '#10b981' : '#f59e0b'} strokeWidth={2.5} />
        <text x={200} y={119} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>ReLU</text>
        <circle cx={320} cy={115} r={28} fill={passed ? '#facc15' : '#1e293b'} stroke={passed ? '#fde047' : '#475569'} strokeWidth={2.5} />
        <text x={320} y={119} textAnchor="middle" fill={passed ? '#0f172a' : '#94a3b8'} fontSize={11} fontWeight={700}>
          {passed ? 'ON 💡' : 'OFF'}
        </text>
      </svg>
    );
  }

  if (level.id === 'lvl-7-temp') {
    return (
      <svg viewBox="0 0 400 230" style={{ width: '100%', maxHeight: 290 }}>
        <rect x={60} y={55} width={280} height={110} rx={14} fill="#1e293b" stroke={passed ? '#10b981' : '#f59e0b'} strokeWidth={2} />
        <text x={200} y={95} textAnchor="middle" fill="#94a3b8" fontSize={11}>
          LLM Output (temperature = {visualValue})
        </text>
        <text x={200} y={128} textAnchor="middle" fill={passed ? '#6ee7b7' : '#fcd34d'} fontSize={13} fontFamily="monospace" fontWeight={700}>
          {passed ? '{"status": "ok", "valid": true}' : '🍕🦄✨ maybe?! {broken json...'}
        </text>
      </svg>
    );
  }

  // lvl-8-langgraph
  return (
    <svg viewBox="0 0 400 230" style={{ width: '100%', maxHeight: 290 }}>
      <line x1={75} y1={115} x2={155} y2={115} stroke="#22d3ee" strokeWidth={2.5} className="animated-edge" />
      <line x1={215} y1={115} x2={285} y2={115} stroke={passed ? '#10b981' : '#ef4444'} strokeWidth={2.5} className={passed ? 'animated-edge' : undefined} />
      {[
        { x: 55, label: 'START', ok: true },
        { x: 185, label: 'agent', ok: true },
        { x: 315, label: 'tools', ok: passed },
      ].map((n, i) => (
        <g key={i}>
          <rect x={n.x - 32} y={92} width={64} height={46} rx={10} fill="#1e293b" stroke={n.ok ? '#10b981' : '#ef4444'} strokeWidth={2} />
          <text x={n.x} y={119} textAnchor="middle" fill="#fff" fontSize={12} fontWeight={700}>{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

export function FroggyArena() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [codeByLevel, setCodeByLevel] = useState<Record<string, string>>({});
  const [solvedIds, setSolvedIds] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const level = FROGGY_LEVELS[levelIdx];
  const code = codeByLevel[level.id] ?? level.starterCode;

  const evalResult = useMemo(() => {
    const res = level.evaluate(code);
    return res;
  }, [level, code]);

  const isPassed = evalResult.passed;

  const handleCodeChange = (next: string) => {
    setCodeByLevel((prev) => ({ ...prev, [level.id]: next }));
    const res = level.evaluate(next);
    if (res.passed) {
      setSolvedIds((prev) => ({ ...prev, [level.id]: true }));
    }
  };

  const goLevel = (idx: number) => {
    setLevelIdx(idx);
    setShowHint(false);
  };

  const solvedCount = FROGGY_LEVELS.filter((l) => solvedIds[l.id] || (l.id === level.id && isPassed)).length;

  return (
    <div className="content-container" style={{ maxWidth: 1120 }}>
      <div className="froggy-top-bar" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={20} color="var(--accent-emerald)" />
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>Froggy AI Arena</h1>
          <span className="pill">{solvedCount}/{FROGGY_LEVELS.length} Solved</span>
        </div>

        <div className="froggy-dots">
          {FROGGY_LEVELS.map((lvl, i) => {
            const solved = solvedIds[lvl.id] || (i === levelIdx && isPassed);
            return (
              <button
                key={lvl.id}
                type="button"
                className={`froggy-dot ${i === levelIdx ? 'active' : solved ? 'solved' : ''}`}
                onClick={() => goLevel(i)}
                title={`Level ${lvl.levelNumber}: ${lvl.title}`}
              >
                {lvl.levelNumber}
              </button>
            );
          })}
        </div>

        <div className="froggy-level-nav">
          <button type="button" disabled={levelIdx === 0} onClick={() => goLevel(levelIdx - 1)}>
            <ChevronLeft size={16} />
          </button>
          <span>
            Level {level.levelNumber} of {FROGGY_LEVELS.length}
          </span>
          <button
            type="button"
            disabled={levelIdx === FROGGY_LEVELS.length - 1}
            onClick={() => goLevel(levelIdx + 1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="froggy-shell">
        <div className="froggy-left">
          <div>
            <span className="pill" style={{ marginBottom: 8 }}>{level.topicTag}</span>
            <h2 style={{ margin: '6px 0 8px', fontSize: 20 }}>{level.title}</h2>
            <p style={{ margin: '0 0 10px', fontSize: 14.5, color: 'var(--text-secondary)' }}>
              {level.instruction}
            </p>
            <div className="callout tip" style={{ margin: '8px 0' }}>
              <div className="callout-body">{level.realLifeTip}</div>
            </div>
          </div>

          <div className="froggy-editor-box">
            <div className="froggy-editor-head">
              <span>Interactive Python / AI Editor</span>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCodeChange(level.starterCode)}
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>
            <textarea
              className="froggy-textarea"
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="secondary-btn" style={{ padding: '7px 12px', fontSize: 12.5 }} onClick={() => setShowHint((h) => !h)}>
                <HelpCircle size={14} /> {showHint ? 'Hide Hint' : 'Hint'}
              </button>
              <button type="button" className="secondary-btn" style={{ padding: '7px 12px', fontSize: 12.5 }} onClick={() => handleCodeChange(level.solutionCode)}>
                <Eye size={14} /> Show Answer
              </button>
            </div>

            {levelIdx < FROGGY_LEVELS.length - 1 && (
              <button
                type="button"
                className="primary-btn"
                disabled={!isPassed}
                style={{ opacity: isPassed ? 1 : 0.45, cursor: isPassed ? 'pointer' : 'not-allowed' }}
                onClick={() => goLevel(levelIdx + 1)}
              >
                Next Level <ArrowRight size={15} />
              </button>
            )}
          </div>

          {showHint && (
            <div className="callout interview" style={{ margin: 0 }}>
              <div className="callout-title">Hint</div>
              <div className="callout-body">{level.hint}</div>
            </div>
          )}
        </div>

        <div className="froggy-right">
          <div style={{ fontSize: 12, fontWeight: 700, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Live Animated Pond & AI Stage
          </div>

          <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: '16px 0' }}>
            <LevelVisualStage level={level} passed={isPassed} visualValue={evalResult.visualValue} />
          </div>

          <div className={`froggy-status-banner ${isPassed ? 'ok' : 'pending'}`}>
            <span>{evalResult.feedback}</span>
            <span>{isPassed ? '✓ SOLVED' : 'EDIT CODE'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
