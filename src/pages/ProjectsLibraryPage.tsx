import { useState } from 'react';
import { CheckCircle2, Circle, FolderGit2 } from 'lucide-react';
import { ACADEMY_MODULES, ACADEMY_PROJECTS } from '../data/academyContent';
import { CodeBlock } from '../components/CodeBlock';

interface ProjectsLibraryPageProps {
  completedProjects: string[];
  onToggleProject: (projectId: string) => void;
}

export function ProjectsLibraryPage({ completedProjects, onToggleProject }: ProjectsLibraryPageProps) {
  const [tierFilter, setTierFilter] = useState<string>('All');
  const tiers = ['All', 'Small Practice', 'Intermediate', 'Major Real-World'];

  const filtered = ACADEMY_PROJECTS.filter((p) => tierFilter === 'All' || p.tier === tierFilter);

  return (
    <div className="content-container" style={{ maxWidth: 980 }}>
      <div className="topic-header">
        <h1 className="topic-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <FolderGit2 size={26} color="var(--accent-secondary)" /> Real-World Project Library
        </h1>
        <p className="topic-subtitle">
          Complete project blueprints with requirements, folder structure, database design, full code, testing, and deployment guides.
        </p>
      </div>

      <div className="seg-btns" style={{ marginBottom: 20 }}>
        {tiers.map((t) => (
          <button
            key={t}
            type="button"
            className={`seg-btn ${tierFilter === t ? 'active' : ''}`}
            onClick={() => setTierFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.map((proj) => {
        const mod = ACADEMY_MODULES.find((m) => m.id === proj.moduleId);
        const done = completedProjects.includes(proj.id);

        return (
          <div key={proj.id} className="project-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
              <div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span className="lab-badge">{proj.tier}</span>
                  <span className="pill">Module {mod?.number}: {mod?.title}</span>
                </div>
                <h2 style={{ margin: 0, fontSize: 21 }}>{proj.title}</h2>
                <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--text-secondary)' }}>{proj.tagline}</p>
              </div>
              <button
                type="button"
                className={`complete-btn ${done ? 'done' : ''}`}
                onClick={() => onToggleProject(proj.id)}
              >
                {done ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                {done ? 'Project Completed' : 'Mark Completed'}
              </button>
            </div>

            <div className="lab-grid" style={{ marginTop: 14, marginBottom: 14 }}>
              <div className="stat-box">
                <div style={{ fontWeight: 700, marginBottom: 4, color: 'var(--accent-secondary)' }}>Requirements & Features</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontFamily: 'var(--font-sans)' }}>
                  {proj.requirements.map((r, i) => <li key={i}>{r}</li>)}
                  {proj.features.map((f, i) => <li key={`f-${i}`}>{f}</li>)}
                </ul>
              </div>
              <div className="stat-box">
                <div style={{ fontWeight: 700, marginBottom: 4, color: 'var(--accent-emerald)' }}>Folder Structure</div>
                <pre style={{ margin: 0 }}>{proj.folderStructure}</pre>
                {proj.databaseDesign && (
                  <div style={{ marginTop: 8, fontFamily: 'var(--font-sans)' }}>
                    <strong>DB Design:</strong> <code>{proj.databaseDesign}</code>
                  </div>
                )}
              </div>
            </div>

            <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 6 }}>Step-by-Step Implementation:</div>
            <ul className="bullet-list">
              {proj.steps.map((s, i) => (
                <li key={i}>
                  <strong>Step {i + 1}:</strong> {s}
                </li>
              ))}
            </ul>

            <CodeBlock example={{ title: `${proj.title} — Complete Code`, language: 'python', filename: 'main.py', code: proj.completeCode }} />

            <div className="callout tip">
              <div className="callout-title">Explanation, Testing & Deployment</div>
              <div className="callout-body">
                <div><strong>How it works:</strong> {proj.explanation}</div>
                <div style={{ marginTop: 4 }}><strong>Testing:</strong> {proj.testing}</div>
                <div style={{ marginTop: 4 }}><strong>Deployment:</strong> {proj.deployment}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
