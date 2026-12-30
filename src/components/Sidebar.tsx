import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, FolderGit2, Gamepad2, Home, Search } from 'lucide-react';
import { CATEGORIES, TOPICS } from '../data/curriculum';

interface SidebarProps {
  activeTopicId: string | null;
  completedIds: string[];
  isOpen: boolean;
  onSelectTopic: (id: string | null) => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeTopicId,
  completedIds,
  isOpen,
  onSelectTopic,
  onCloseMobile,
}: SidebarProps) {
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const q = query.trim().toLowerCase();
  const filteredTopics = TOPICS.filter(
    (t) =>
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.subtitle.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q))
  );

  const pct = Math.round((completedIds.length / TOPICS.length) * 100);

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-search-wrap">
        <div className="sidebar-search">
          <Search size={15} />
          <input
            type="text"
            placeholder="Filter topics, e.g. Python, LangGraph..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="sidebar-scroll">
        <button
          type="button"
          className={`topic-btn ${activeTopicId === null ? 'active' : ''}`}
          style={{ marginBottom: 4 }}
          onClick={() => {
            onSelectTopic(null);
            onCloseMobile();
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Home size={15} /> Curriculum Overview
          </span>
        </button>

        <button
          type="button"
          className={`topic-btn ${activeTopicId === '__froggy__' ? 'active' : ''}`}
          style={{ marginBottom: 4 }}
          onClick={() => {
            onSelectTopic('__froggy__');
            onCloseMobile();
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Gamepad2 size={15} color="var(--accent-emerald)" /> Froggy AI Arena
          </span>
          <span className="lab-dot">PLAY</span>
        </button>

        <button
          type="button"
          className={`topic-btn ${activeTopicId === '__projects__' ? 'active' : ''}`}
          style={{ marginBottom: 10 }}
          onClick={() => {
            onSelectTopic('__projects__');
            onCloseMobile();
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FolderGit2 size={15} /> Mini Projects (4)
          </span>
          <span className="lab-dot">BUILD</span>
        </button>

        <div className="sidebar-progress">
          <div className="progress-row">
            <span>Learning Progress</span>
            <span>
              {completedIds.length}/{TOPICS.length} ({pct}%)
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {CATEGORIES.map((cat) => {
          const catTopics = filteredTopics.filter((t) => t.categoryId === cat.id);
          if (!catTopics.length) return null;
          const isCollapsed = collapsed[cat.id] && !q;

          return (
            <div key={cat.id} className="cat-group">
              <button
                type="button"
                className="cat-header"
                onClick={() => setCollapsed((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))}
              >
                <span>{cat.title}</span>
                {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
              </button>

              {!isCollapsed &&
                catTopics.map((topic) => {
                  const isDone = completedIds.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      className={`topic-btn ${activeTopicId === topic.id ? 'active' : ''}`}
                      onClick={() => {
                        onSelectTopic(topic.id);
                        onCloseMobile();
                      }}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {topic.title}
                      </span>
                      <span className="topic-badges">
                        {topic.hasLiveLab && <span className="lab-dot">LAB</span>}
                        {isDone && <CheckCircle2 size={14} color="var(--accent-emerald)" />}
                      </span>
                    </button>
                  );
                })}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
