import {
  Award,
  BookOpen,
  FolderGit2,
  Home,
  Settings,
  Terminal,
} from 'lucide-react';
import { ACADEMY_TOPICS } from '../data/academyContent';
import { PageId } from '../types/academy';

interface AcademySidebarProps {
  activePage: PageId;
  activeModuleId: string;
  activeTopicId: string;
  completedTopics: string[];
  strictPrereqs: boolean;
  isOpen: boolean;
  onNavigate: (page: PageId, param?: string) => void;
  onCloseMobile: () => void;
}

export function AcademySidebar({
  activePage,
  completedTopics,
  isOpen,
  onNavigate,
  onCloseMobile,
}: AcademySidebarProps) {
  const pct = Math.round((completedTopics.length / ACADEMY_TOPICS.length) * 100);

  const navItems: { page: PageId; label: string; icon: JSX.Element }[] = [
    { page: 'landing', label: 'Home', icon: <Home size={16} /> },
    { page: 'roadmap', label: 'Courses', icon: <BookOpen size={16} /> },
    { page: 'playground', label: 'Practice', icon: <Terminal size={16} /> },
    { page: 'quiz', label: 'Quizzes', icon: <Award size={16} /> },
    { page: 'projects', label: 'Projects', icon: <FolderGit2 size={16} /> },
    { page: 'profile', label: 'Profile', icon: <Settings size={16} /> },
  ];

  const go = (page: PageId) => {
    onNavigate(page);
    onCloseMobile();
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-scroll" style={{ paddingTop: 18 }}>
        <div className="sidebar-progress">
          <div className="progress-row">
            <span>Your Progress</span>
            <span>{pct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="cat-group" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map((item) => {
            const isActive =
              activePage === item.page ||
              (item.page === 'roadmap' && (activePage === 'module' || activePage === 'topic'));
            return (
              <button
                key={item.page}
                type="button"
                className={`topic-btn ${isActive ? 'active' : ''}`}
                style={{ padding: '10px 12px', fontSize: 14 }}
                onClick={() => go(item.page)}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {item.icon} {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
