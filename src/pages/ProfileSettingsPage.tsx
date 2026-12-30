import { useState } from 'react';
import { LogOut, Moon, Settings, Shield, Sun, Trash2, User } from 'lucide-react';
import { apiUrl } from '../config/api';

interface ProfileSettingsPageProps {
  user: { name: string; email: string } | null;
  theme: 'dark' | 'light';
  strictPrereqs: boolean;
  onToggleTheme: () => void;
  onToggleStrictPrereqs: () => void;
  onAuthSuccess: (token: string, user: { name: string; email: string }) => void;
  onLogout: () => void;
  onResetProgress: () => void;
}

export function ProfileSettingsPage({
  user,
  theme,
  strictPrereqs,
  onToggleTheme,
  onToggleStrictPrereqs,
  onAuthSuccess,
  onLogout,
  onResetProgress,
}: ProfileSettingsPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    try {
      const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const payload = mode === 'register' ? { name, email, password } : { email, password };
      const res = await fetch(apiUrl(endpoint), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.detail || 'Authentication failed');
        return;
      }
      onAuthSuccess(data.token, data.user);
      setMsg('Signed in and synced with SQLite backend!');
    } catch {
      const fallbackName = mode === 'register' ? name.trim() : email.split('@')[0];
      onAuthSuccess('local-session', { name: fallbackName || 'Student', email });
      setMsg('Signed in locally (progress saved in your browser).');
    }
  };

  return (
    <div className="content-container" style={{ maxWidth: 820 }}>
      <div className="topic-header">
        <h1 className="topic-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Settings size={26} color="var(--accent-secondary)" /> Profile & Settings
        </h1>
        <p className="topic-subtitle">
          Sync your progress to the FastAPI + SQLite database, switch theme, or configure learning prerequisites.
        </p>
      </div>

      {/* Account Card */}
      <div className="project-card">
        <h2 style={{ margin: '0 0 12px', fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
          <User size={18} color="var(--accent-primary)" /> Student Account
        </h2>

        {user ? (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{user.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{user.email}</div>
            </div>
            <button type="button" className="secondary-btn" onClick={onLogout}>
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="seg-btns">
              <button type="button" className={`seg-btn ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')}>
                Create Account
              </button>
              <button type="button" className={`seg-btn ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>
                Sign In
              </button>
            </div>
            {mode === 'register' && (
              <input className="lab-input" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            )}
            <input className="lab-input" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input className="lab-input" type="password" placeholder="Password (min 4 chars)" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit" className="primary-btn" style={{ alignSelf: 'flex-start' }}>
              {mode === 'register' ? 'Register & Sync Progress' : 'Login'}
            </button>
            {msg && <div style={{ fontSize: 13, color: 'var(--accent-amber)' }}>{msg}</div>}
          </form>
        )}
      </div>

      {/* Preferences */}
      <div className="project-card">
        <h2 style={{ margin: '0 0 14px', fontSize: 18 }}>Learning Preferences</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>Appearance Theme</strong>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Switch between Dark and Light mode.</div>
            </div>
            <button type="button" className="secondary-btn" onClick={onToggleTheme}>
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>Prerequisite Locking</strong>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {strictPrereqs
                  ? 'Strict Mode: Complete previous module before unlocking the next.'
                  : 'Free Explore Mode: All 10 modules are unlocked.'}
              </div>
            </div>
            <button type="button" className="secondary-btn" onClick={onToggleStrictPrereqs}>
              <Shield size={14} />
              {strictPrereqs ? 'Strict (On)' : 'Free Explore (Off)'}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>Reset Local Progress</strong>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Clear completed lessons, quizzes, and projects.</div>
            </div>
            <button type="button" className="secondary-btn" style={{ color: 'var(--accent-rose)' }} onClick={onResetProgress}>
              <Trash2 size={14} /> Reset Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
