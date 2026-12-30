import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Circle, Lightbulb, Terminal } from 'lucide-react';
import { ACADEMY_MODULES, ACADEMY_TOPICS } from '../data/academyContent';
import { AcademyTopic, PageId } from '../types/academy';
import { CodeBlock } from '../components/CodeBlock';
import { AnimatedConceptDiagram } from '../components/AnimatedConceptDiagram';
import { PlaygroundRenderer } from '../components/playgrounds/PlaygroundRenderer';
import { PythonRunner } from '../components/PythonRunner';
import { AcademyQuiz } from '../components/AcademyQuiz';

interface TopicLessonPageProps {
  topic: AcademyTopic;
  isCompleted: boolean;
  onToggleComplete: (topicId: string) => void;
  onMarkComplete: (topicId: string) => void;
  onQuizSubmitted: (quizId: string, score: number, total: number) => void;
  onNavigate: (page: PageId, param?: string) => void;
}

export function TopicLessonPage({
  topic,
  isCompleted,
  onToggleComplete,
  onMarkComplete,
  onQuizSubmitted,
  onNavigate,
}: TopicLessonPageProps) {
  const [activeTab, setActiveTab] = useState<'notes' | 'practice' | 'quiz' | 'more'>('notes');
  const mod = ACADEMY_MODULES.find((m) => m.id === topic.moduleId);
  const idx = ACADEMY_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = idx > 0 ? ACADEMY_TOPICS[idx - 1] : null;
  const nextTopic = idx < ACADEMY_TOPICS.length - 1 ? ACADEMY_TOPICS[idx + 1] : null;

  return (
    <div className="content-container" style={{ maxWidth: 820 }}>
      {/* Simple Study Header */}
      <div className="topic-header">
        <div className="breadcrumb">
          <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('roadmap')}>
            Courses
          </span>
          <span>/</span>
          <span style={{ cursor: 'pointer' }} onClick={() => onNavigate('module', topic.moduleId)}>
            {mod?.title}
          </span>
        </div>

        <h1 className="topic-title">{topic.title}</h1>

        <div className="topic-meta-row" style={{ marginTop: 12 }}>
          <div className="seg-btns">
            <button
              type="button"
              className={`seg-btn ${activeTab === 'notes' ? 'active' : ''}`}
              onClick={() => setActiveTab('notes')}
            >
              Study Notes
            </button>
            <button
              type="button"
              className={`seg-btn ${activeTab === 'practice' ? 'active' : ''}`}
              onClick={() => setActiveTab('practice')}
            >
              <Terminal size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Practice
            </button>
            <button
              type="button"
              className={`seg-btn ${activeTab === 'quiz' ? 'active' : ''}`}
              onClick={() => setActiveTab('quiz')}
            >
              <Award size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Take Quiz
            </button>
            <button
              type="button"
              className={`seg-btn ${activeTab === 'more' ? 'active' : ''}`}
              onClick={() => setActiveTab('more')}
            >
              Extra Notes & Project
            </button>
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

      {/* TAB 1: Clean Book-Like Study Notes */}
      {activeTab === 'notes' && (
        <>
          <section className="note-section">
            <h2>Easy Explanation</h2>
            <p>{topic.whatIsIt}</p>
            <p>{topic.whyWeNeedIt}</p>
            {topic.easyEnglish.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </section>

          <div className="reallife-card">
            <div className="reallife-badge">
              <Lightbulb size={13} /> Real-Life Example
            </div>
            <h3 className="reallife-title">{topic.realWorldExample.title}</h3>
            <p className="reallife-text" style={{ marginBottom: 0 }}>
              {topic.realWorldExample.story}
            </p>
          </div>

          <section className="note-section">
            <h2>Code Example</h2>
            <CodeBlock
              example={{
                title: 'Simple Example',
                language: 'python',
                filename: 'example.py',
                code: topic.codeExample,
              }}
            />

            <h3 style={{ fontSize: 16, marginTop: 14, marginBottom: 8 }}>Output</h3>
            <div className="stat-box">
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{topic.expectedOutput}</pre>
            </div>
          </section>

          {/* Clear Action Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setActiveTab('practice')}
            >
              <Terminal size={15} /> Practice
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setActiveTab('quiz')}
            >
              <Award size={15} /> Take Quiz
            </button>
          </div>
        </>
      )}

      {/* TAB 2: Practice Coding */}
      {activeTab === 'practice' && (
        <section className="note-section">
          <PythonRunner
            key={topic.id}
            initialCode={topic.exercise.starterCode}
            exercise={topic.exercise}
            onChallengeSolved={() => onMarkComplete(topic.id)}
            onRunSuccess={() => onMarkComplete(topic.id)}
          />
          {topic.playgroundId && <PlaygroundRenderer id={topic.playgroundId} />}
          {topic.visualDiagram && <AnimatedConceptDiagram key={topic.id} spec={topic.visualDiagram} />}
        </section>
      )}

      {/* TAB 3: Take Quiz */}
      {activeTab === 'quiz' && (
        <section className="note-section">
          <AcademyQuiz
            key={topic.id}
            quizId={`quiz-${topic.id}`}
            questions={topic.quizzes}
            onSubmitted={(qId, score, total) => {
              onQuizSubmitted(qId, score, total);
              onMarkComplete(topic.id);
            }}
          />
        </section>
      )}

      {/* TAB 4: Extra Study Notes, Line-by-Line, Mistakes, Mini-Project & Interview Q&A */}
      {activeTab === 'more' && (
        <>
          <section className="note-section">
            <h2>Line-by-Line Explanation</h2>
            <ul className="bullet-list">
              {topic.lineByLine.map((item, i) => (
                <li key={i}>
                  <code>{item.line}</code> — {item.explanation}
                </li>
              ))}
            </ul>
          </section>

          <section className="note-section">
            <h2>Common Mistakes</h2>
            {topic.commonMistakes.map((m, i) => (
              <div key={i} className="callout warning">
                <div className="callout-title">{m.mistake}</div>
                <div className="callout-body">Fix: {m.fix}</div>
              </div>
            ))}
          </section>

          <div className="project-card">
            <h2 style={{ margin: '0 0 8px', fontSize: 19 }}>
              Mini-Project: {topic.miniProject.title}
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
              {topic.miniProject.description}
            </p>
            <CodeBlock
              example={{
                title: topic.miniProject.title,
                language: 'python',
                code: topic.miniProject.code,
              }}
            />
          </div>

          <section className="note-section">
            <h2>Interview Questions & Summary</h2>
            {topic.interviewQA.map((qa, i) => (
              <div key={i} className="callout interview">
                <div className="callout-title">{qa.question}</div>
                <div className="callout-body">{qa.answer}</div>
              </div>
            ))}
            <ul className="bullet-list">
              {topic.summaryNotes.map((note, i) => (
                <li key={i}>✓ {note}</li>
              ))}
            </ul>
          </section>
        </>
      )}

      {/* Persistent Previous & Next Navigation Footer on ALL Tabs */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          marginTop: 28,
          paddingTop: 20,
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {prevTopic && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setActiveTab('notes');
                onNavigate('topic', prevTopic.id);
              }}
            >
              <ArrowLeft size={15} /> Previous: {prevTopic.title}
            </button>
          )}
          {activeTab === 'notes' && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setActiveTab('practice');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Next: Practice <ArrowRight size={15} />
            </button>
          )}
          {activeTab === 'practice' && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setActiveTab('quiz');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Next: Take Quiz <ArrowRight size={15} />
            </button>
          )}
          {activeTab === 'quiz' && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setActiveTab('more');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Next: Extra Notes & Project <ArrowRight size={15} />
            </button>
          )}
        </div>

        {nextTopic ? (
          <button
            type="button"
            className="primary-btn"
            style={{ marginLeft: 'auto', background: 'linear-gradient(135deg, #3b82f6, #7c3aed)' }}
            onClick={() => {
              if (!isCompleted) onMarkComplete(topic.id);
              setActiveTab('notes');
              onNavigate('topic', nextTopic.id);
            }}
          >
            Next Lesson: {nextTopic.title} <ArrowRight size={15} />
          </button>
        ) : (
          <button
            type="button"
            className="primary-btn"
            style={{ marginLeft: 'auto', background: 'linear-gradient(135deg, #10b981, #3b82f6)' }}
            onClick={() => onMarkComplete(topic.id)}
          >
            <CheckCircle2 size={15} /> {isCompleted ? 'Lesson Completed' : 'Complete Lesson'}
          </button>
        )}
      </div>
    </div>
  );
}
