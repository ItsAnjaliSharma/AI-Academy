import { useState } from 'react';
import { Gamepad2, Terminal } from 'lucide-react';
import { PythonRunner } from '../components/PythonRunner';
import { PageId } from '../types/academy';

const PRESETS = [
  {
    label: 'Hello Python',
    code: `# Welcome to the Live Python 3 Sandbox!\nname = "AI Developer"\nfor i in range(1, 4):\n    print(f"[{i}] Hello, {name}!")`,
  },
  {
    label: 'Gradient Descent',
    code: `w = -1.5\nlr = 0.2\nfor step in range(8):\n    grad = 2 * (w - 3)\n    w -= lr * grad\n    print(f"step={step} | w={w:.4f}")`,
  },
  {
    label: 'Mini RAG Filter',
    code: `docs = ["FastAPI uses Pydantic.", "LangGraph uses StateGraph.", "Docker packages apps."]\nquery = "stategraph"\nprint("Matches:", [d for d in docs if query in d.lower()])`,
  },
];

export function PlaygroundPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [presetIdx, setPresetIdx] = useState(0);

  return (
    <div className="content-container" style={{ maxWidth: 980 }}>
      <div className="topic-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 className="topic-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Terminal size={26} color="var(--accent-secondary)" /> Python Coding Playground
            </h1>
            <p className="topic-subtitle" style={{ marginBottom: 0 }}>
              Write, test, and experiment with real Python 3 code powered by the FastAPI execution sandbox.
            </p>
          </div>
          <button type="button" className="secondary-btn" onClick={() => onNavigate('froggy')}>
            <Gamepad2 size={15} /> Switch to Froggy AI Arena
          </button>
        </div>
      </div>

      <div className="seg-btns" style={{ marginBottom: 14 }}>
        {PRESETS.map((p, idx) => (
          <button
            key={p.label}
            type="button"
            className={`seg-btn ${presetIdx === idx ? 'active' : ''}`}
            onClick={() => setPresetIdx(idx)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <PythonRunner key={presetIdx} initialCode={PRESETS[presetIdx].code} title={`Python Sandbox · ${PRESETS[presetIdx].label}`} />
    </div>
  );
}
