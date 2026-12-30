import { useState } from 'react';
import { CheckSquare, FolderGit2, Square } from 'lucide-react';
import { MINI_PROJECTS } from '../data/miniProjects';
import { CodeBlock } from './CodeBlock';

export function MiniProjectsView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const toggleStep = (key: string) => {
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="content-container">
      <div className="topic-header">
        <h1 className="topic-title">Hands-On Mini Projects</h1>
        <p className="topic-subtitle">
          Turn theory into real-world skills. Check off each step as you build these beginner-to-advanced AI projects.
        </p>
      </div>

      {MINI_PROJECTS.map((proj) => (
        <div key={proj.id} className="project-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            <h2 style={{ margin: 0, fontSize: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FolderGit2 size={19} color="var(--accent-secondary)" />
              {proj.title}
            </h2>
            <div style={{ display: 'flex', gap: 6 }}>
              <span className={`pill ${proj.difficulty.toLowerCase()}`}>{proj.difficulty}</span>
              <span className="pill">{proj.estimatedTime}</span>
              <span className="pill">{proj.category}</span>
            </div>
          </div>

          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '6px 0 12px' }}>
            <strong>Real-Life Use Case:</strong> {proj.realLifeUseCase}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {proj.whatYouLearn.map((skill) => (
              <span key={skill} className="pill">
                {skill}
              </span>
            ))}
          </div>

          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Build Checklist:</div>
          <ul className="project-steps">
            {proj.steps.map((step, idx) => {
              const key = `${proj.id}-${idx}`;
              const done = !!checkedSteps[key];
              return (
                <li
                  key={key}
                  className={`project-step-item ${done ? 'done' : ''}`}
                  onClick={() => toggleStep(key)}
                >
                  {done ? (
                    <CheckSquare size={16} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <Square size={16} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{step}</span>
                </li>
              );
            })}
          </ul>

          <CodeBlock example={proj.starterCode} />
        </div>
      ))}
    </div>
  );
}
