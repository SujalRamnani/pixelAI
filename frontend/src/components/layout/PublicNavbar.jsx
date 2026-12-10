import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Button } from '../common/Button';

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 h-16 bg-surface/80 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-[8px] bg-gradient-to-br from-brand-violet to-brand-indigo flex items-center justify-center text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-base font-bold tracking-tight text-on-surface">
            PixelAI
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-on-surface-variant">
          <Link to="/pricing" className="hover:text-on-surface transition-colors">
            Pricing
          </Link>
          <Link to="/dashboard" className="hover:text-on-surface transition-colors">
            Workspace
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="primary" size="sm">
              Start Editing Free
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
