import { ArrowRight, BookOpen, FlaskConical, Sparkles } from 'lucide-react';
import { CATEGORIES, LIVE_LABS_META, TOPICS } from '../data/curriculum';

interface HomeDashboardProps {
  completedIds: string[];
  onSelectTopic: (id: string) => void;
}

export function HomeDashboard({ completedIds, onSelectTopic }: HomeDashboardProps) {
  return (
    <div className="content-container">
      <div className="hero-card">
        <div className="hero-eyebrow">
          <Sparkles size={13} /> Interactive AI, ML, Python & LangGraph Notes
        </div>
        <h1 className="hero-title">Master Modern AI Engineering with Live Labs</h1>
        <p className="hero-sub">
          From Basic & Advanced Python and FastAPI to Deep Learning, Self-Attention, RAG,
          LangChain LCEL, LangGraph State Machines, and MLOps — every concept paired with
          copyable production code and interactive browser playgrounds.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="primary-btn"
            onClick={() => onSelectTopic('__froggy__')}
          >
            Play Froggy AI Arena <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => onSelectTopic('basic-python')}
          >
            Start from Basic Python
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => onSelectTopic('__projects__')}
          >
            Build Mini Projects
          </button>
        </div>
      </div>

      <h2 className="section-heading">
        <FlaskConical size={19} color="var(--accent-secondary)" />
        Interactive Live Labs ({LIVE_LABS_META.length})
      </h2>
      <div className="grid-cards">
        {LIVE_LABS_META.map((lab) => (
          <button
            key={lab.id}
            type="button"
            className="dash-card"
            onClick={() => onSelectTopic(lab.topicId)}
          >
            <div className="dash-card-title">
              <span>{lab.title}</span>
              <span className="lab-dot">LIVE</span>
            </div>
            <div className="dash-card-desc">{lab.description}</div>
          </button>
        ))}
      </div>

      <h2 className="section-heading">
        <BookOpen size={19} color="var(--accent-primary)" />
        Full Curriculum Tracks
      </h2>
      <div className="grid-cards">
        {CATEGORIES.map((cat) => {
          const catTopics = TOPICS.filter((t) => t.categoryId === cat.id);
          const doneCount = catTopics.filter((t) => completedIds.includes(t.id)).length;
          return (
            <button
              key={cat.id}
              type="button"
              className="dash-card"
              onClick={() => catTopics[0] && onSelectTopic(catTopics[0].id)}
            >
              <div className="dash-card-title">
                <span>{cat.title}</span>
                <span className="pill">
                  {doneCount}/{catTopics.length}
                </span>
              </div>
              <div className="dash-card-desc">{cat.description}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
