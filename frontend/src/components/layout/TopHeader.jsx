import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Sparkles, User } from 'lucide-react';
import { Badge } from '../common/Badge';
import { useAuth } from '../../context/AuthContext';

export function TopHeader({ title = 'Overview', credits, onMenuClick }) {
  const { user } = useAuth();
  const displayCredits = credits ?? user?.credits ?? 10;

  return (
    <header className="h-16 px-4 sm:px-6 bg-surface-container-low/80 backdrop-blur-md border-b border-outline-variant flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-[8px] text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-base sm:text-lg font-semibold text-on-surface tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <Link to="/pricing">
          <Badge variant="violet" className="hover:brightness-110 transition-all">
            <Sparkles className="h-3.5 w-3.5 text-brand-violet" />
            <span>{displayCredits} credits</span>
          </Badge>
        </Link>
        <Link
          to="/profile"
          className="h-9 w-9 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface-variant hover:border-brand-violet/50 hover:text-on-surface transition-colors"
          title={user?.name || 'User Profile'}
        >
          <User className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}
