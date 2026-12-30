import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { ACADEMY_TOPICS } from './data/academyContent';
import { apiUrl } from './config/api';
import { PageId } from './types/academy';
import { AcademySidebar } from './components/AcademySidebar';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { TopicLessonPage } from './pages/TopicLessonPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { QuizCenterPage } from './pages/QuizCenterPage';
import { ProjectsLibraryPage } from './pages/ProjectsLibraryPage';
import { ProgressPage } from './pages/ProgressPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { FroggyArena } from './components/FroggyArena';

export function App() {
  const [page, setPage] = useState<PageId>('landing');
  const [activeModuleId, setActiveModuleId] = useState<string>('mod-1');
  const [activeTopicId, setActiveTopicId] = useState<string>('py-what-is-python');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('ada_theme');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });
  const [strictPrereqs, setStrictPrereqs] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [token, setToken] = useState<string | null>(() => localStorage.getItem('ada_token'));
  const [user, setUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const raw = localStorage.getItem('ada_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [completedTopics, setCompletedTopics] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('ada_topics') || '[]');
    } catch {
      return [];
    }
  });

  const [completedProjects, setCompletedProjects] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('ada_projects') || '[]');
    } catch {
      return [];
    }
  });

  const [quizHistory, setQuizHistory] = useState<{ quizId: string; score: number; total: number }[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('ada_quizzes') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ada_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page, activeModuleId, activeTopicId]);

  const navigate = (nextPage: PageId, param?: string) => {
    setPage(nextPage);
    if (nextPage === 'module' && param) setActiveModuleId(param);
    if (nextPage === 'topic' && param) {
      setActiveTopicId(param);
      const found = ACADEMY_TOPICS.find((t) => t.id === param);
      if (found) setActiveModuleId(found.moduleId);
    }
  };

  const markTopicComplete = (topicId: string) => {
    setCompletedTopics((prev) => {
      if (prev.includes(topicId)) return prev;
      const next = [...prev, topicId];
      localStorage.setItem('ada_topics', JSON.stringify(next));
      return next;
    });
    if (token) {
      fetch(apiUrl('/api/progress/complete-topic'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ topic_id: topicId }),
      }).catch(() => {});
    }
  };

  const toggleTopicComplete = async (topicId: string) => {
    setCompletedTopics((prev) => {
      const next = prev.includes(topicId) ? prev.filter((x) => x !== topicId) : [...prev, topicId];
      localStorage.setItem('ada_topics', JSON.stringify(next));
      return next;
    });
    if (token) {
      fetch(apiUrl('/api/progress/complete-topic'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ topic_id: topicId }),
      }).catch(() => {});
    }
  };

  const handleQuizSubmitted = (quizId: string, score: number, total: number) => {
    setQuizHistory((prev) => {
      const next = [...prev, { quizId, score, total }];
      localStorage.setItem('ada_quizzes', JSON.stringify(next));
      return next;
    });
    if (token) {
      fetch(apiUrl('/api/progress/quiz-score'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ quiz_id: quizId, score, total }),
      }).catch(() => {});
    }
  };

  const toggleProjectComplete = (projectId: string) => {
    setCompletedProjects((prev) => {
      const next = prev.includes(projectId) ? prev.filter((x) => x !== projectId) : [...prev, projectId];
      localStorage.setItem('ada_projects', JSON.stringify(next));
      return next;
    });
    if (token) {
      fetch(apiUrl('/api/progress/complete-project'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ project_id: projectId }),
      }).catch(() => {});
    }
  };

  const handleAuthSuccess = (newToken: string, newUser: { name: string; email: string }) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('ada_token', newToken);
    localStorage.setItem('ada_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('ada_token');
    localStorage.removeItem('ada_user');
  };

  const handleResetProgress = () => {
    setCompletedTopics([]);
    setCompletedProjects([]);
    setQuizHistory([]);
    localStorage.removeItem('ada_topics');
    localStorage.removeItem('ada_projects');
    localStorage.removeItem('ada_quizzes');
  };

  const activeTopic = ACADEMY_TOPICS.find((t) => t.id === activeTopicId) ?? ACADEMY_TOPICS[0];

  return (
    <div className="app-shell">
      <header className="top-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <button type="button" className="brand-btn" onClick={() => navigate('landing')}>
            <div className="brand-logo" style={{ background: 'linear-gradient(135deg, #3b82f6, #7c3aed)' }}>AI</div>
            <span className="brand-title">AI Developer Academy</span>
          </button>
        </div>

        <div className="header-actions">
          <button type="button" className="icon-btn" onClick={() => navigate('roadmap')}>
            Courses
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      <AcademySidebar
        activePage={page}
        activeModuleId={activeModuleId}
        activeTopicId={activeTopicId}
        completedTopics={completedTopics}
        strictPrereqs={strictPrereqs}
        isOpen={mobileMenuOpen}
        onNavigate={navigate}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className="main-content">
        {page === 'landing' && <LandingPage completedTopics={completedTopics} onNavigate={navigate} />}
        {page === 'dashboard' && (
          <DashboardPage
            userName={user?.name || 'Future AI Engineer'}
            completedTopics={completedTopics}
            completedProjects={completedProjects}
            quizHistory={quizHistory}
            streakDays={1}
            onNavigate={navigate}
          />
        )}
        {page === 'roadmap' && (
          <RoadmapPage completedTopics={completedTopics} strictPrereqs={strictPrereqs} onNavigate={navigate} />
        )}
        {page === 'module' && (
          <ModuleDetailPage
            moduleId={activeModuleId}
            completedTopics={completedTopics}
            strictPrereqs={strictPrereqs}
            onNavigate={navigate}
            onQuizSubmitted={handleQuizSubmitted}
          />
        )}
        {page === 'topic' && (
          <TopicLessonPage
            topic={activeTopic}
            isCompleted={completedTopics.includes(activeTopic.id)}
            onToggleComplete={toggleTopicComplete}
            onMarkComplete={markTopicComplete}
            onQuizSubmitted={handleQuizSubmitted}
            onNavigate={navigate}
          />
        )}
        {page === 'playground' && <PlaygroundPage onNavigate={navigate} />}
        {page === 'froggy' && <FroggyArena />}
        {page === 'quiz' && <QuizCenterPage onQuizSubmitted={handleQuizSubmitted} />}
        {page === 'projects' && (
          <ProjectsLibraryPage completedProjects={completedProjects} onToggleProject={toggleProjectComplete} />
        )}
        {page === 'progress' && (
          <ProgressPage
            completedTopics={completedTopics}
            completedProjects={completedProjects}
            quizHistory={quizHistory}
          />
        )}
        {page === 'profile' && (
          <ProfileSettingsPage
            user={user}
            theme={theme}
            strictPrereqs={strictPrereqs}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            onToggleStrictPrereqs={() => setStrictPrereqs((s) => !s)}
            onAuthSuccess={handleAuthSuccess}
            onLogout={handleLogout}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>
    </div>
  );
}

export default App;
