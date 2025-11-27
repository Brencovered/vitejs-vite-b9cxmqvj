import { LogOut, Settings, User, Moon, Sun } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { User as AuthUser } from '@supabase/supabase-js';
import './TopNav.css';

interface TopNavProps {
  user: AuthUser | null;
  isDark: boolean;
  onThemeToggle: () => void;
}

export function TopNav({ user, isDark, onThemeToggle }: TopNavProps) {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <nav className="top-nav">
      <div className="top-nav-left">
        <h1 className="logo">EnjoyCovered</h1>
        <span className="badge">Premium User</span>
      </div>

      <div className="top-nav-right">
        <button className="icon-btn" onClick={onThemeToggle} title="Toggle theme">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="user-menu">
          <User size={20} />
          <span className="user-email">{user?.email}</span>
        </div>
        <button className="icon-btn" title="Settings">
          <Settings size={20} />
        </button>
        <button className="icon-btn logout-btn" onClick={handleSignOut} title="Sign out">
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
}
