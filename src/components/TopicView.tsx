import { useState } from 'react';
import { CheckCircle2, CheckSquare, Circle, Clock, ChevronRight, FolderGit2, Lightbulb, Square } from 'lucide-react';
import { CATEGORIES, TOPICS } from '../data/curriculum';
import { Topic } from '../types/notes';
import { CodeBlock } from './CodeBlock';
import { PlaygroundRenderer } from './playgrounds/PlaygroundRenderer';
import { TopicQuiz } from './TopicQuiz';
import { AnimatedConceptDiagram } from './AnimatedConceptDiagram';

interface TopicViewProps {
  topic: Topic;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  onSelectTopic: (id: string | null) => void;
}

export function TopicView({
  topic,
  isCompleted,
  onToggleComplete,
  onSelectTopic,
}: TopicViewProps) {
  const [checkedProjectSteps, setCheckedProjectSteps] = useState<Record<string, boolean>>({});
  const category = CATEGORIES.find((c) => c.id === topic.categoryId);
  const idx = TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = idx > 0 ? TOPICS[idx - 1] : null;
  const nextTopic = idx < TOPICS.length - 1 ? TOPICS[idx + 1] : null;

  return (
    <div className="content-container">
      <div className="topic-header">
        <div className="breadcrumb">
          <span style={{ cursor: 'pointer' }} onClick={() => onSelectTopic(null)}>
            Home
          </span>
          <ChevronRight size={13} />
          <span>{category?.title}</span>
        </div>

        <h1 className="topic-title">{topic.title}</h1>
        <p className="topic-subtitle">{topic.subtitle}</p>

        <div className="topic-meta-row">
          <div className="meta-chips">
            <span className={`pill ${topic.level.toLowerCase()}`}>{topic.level}</span>
            <span className="pill">
              <Clock size={11} style={{ marginRight: 4 }} />
              {topic.readTime}
            </span>
            {topic.tags.map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            className={`complete-btn ${isCompleted ? 'done' : ''}`}
            onClick={() => onToggleComplete(topic.id)}
          >
            {isCompleted ? <CheckCircle2 size={15} /> : <Circle size={15} />}
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {topic.realLifeExample && (
        <div className="reallife-card">
          <div className="reallife-badge">
            <Lightbulb size={13} /> Real-Life Example
          </div>
          <h3 className="reallife-title">{topic.realLifeExample.title}</h3>
          <p className="reallife-text">{topic.realLifeExample.scenario}</p>
          <p className="reallife-text" style={{ marginBottom: 0 }}>
            <strong>Easy Analogy:</strong> {topic.realLifeExample.analogy}
          </p>
        </div>
      )}

      {topic.animatedDiagram && <AnimatedConceptDiagram key={topic.id} spec={topic.animatedDiagram} />}

      {topic.sections.map((sec) => (
        <section key={sec.id} className="note-section">
          <h2>{sec.heading}</h2>
          {sec.content.map((para, pIdx) => (
            <p key={pIdx}>{para}</p>
          ))}

          {sec.bulletPoints && (
            <ul className="bullet-list">
              {sec.bulletPoints.map((bp, bIdx) => (
                <li key={bIdx}>
                  <strong>{bp.label}:</strong> {bp.detail}
                </li>
              ))}
            </ul>
          )}

          {sec.playground && <PlaygroundRenderer id={sec.playground} />}

          {sec.code && <CodeBlock example={sec.code} />}

          {sec.callout && (
            <div className={`callout ${sec.callout.type}`}>
              <div className="callout-title">{sec.callout.title}</div>
              <div className="callout-body">{sec.callout.body}</div>
            </div>
          )}
        </section>
      ))}

      {topic.miniProject && (
        <div className="project-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            <h2 style={{ margin: 0, fontSize: 19, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FolderGit2 size={18} color="var(--accent-secondary)" />
              Topic Mini-Project: {topic.miniProject.title}
            </h2>
            <span className="lab-badge">HANDS-ON PROJECT</span>
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '6px 0 12px' }}>
            <strong>Real-Life Use Case:</strong> {topic.miniProject.realLifeUseCase}
          </p>
          <ul className="project-steps">
            {topic.miniProject.steps.map((step, sIdx) => {
              const key = `${topic.id}-proj-${sIdx}`;
              const done = !!checkedProjectSteps[key];
              return (
                <li
                  key={key}
                  className={`project-step-item ${done ? 'done' : ''}`}
                  onClick={() => setCheckedProjectSteps((prev) => ({ ...prev, [key]: !prev[key] }))}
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
          <CodeBlock example={topic.miniProject.starterCode} />
        </div>
      )}

      {topic.quiz && topic.quiz.length > 0 && <TopicQuiz key={topic.id} questions={topic.quiz} />}

      <div className="topic-footer">
        {prevTopic ? (
          <button
            type="button"
            className="nav-card-btn"
            onClick={() => onSelectTopic(prevTopic.id)}
          >
            <div className="nav-card-dir">← Previous</div>
            <div className="nav-card-title">{prevTopic.title}</div>
          </button>
        ) : (
          <div />
        )}

        {nextTopic && (
          <button
            type="button"
            className="nav-card-btn right"
            onClick={() => onSelectTopic(nextTopic.id)}
          >
            <div className="nav-card-dir">Next →</div>
            <div className="nav-card-title">{nextTopic.title}</div>
          </button>
        )}
      </div>
    </div>
  );
}
