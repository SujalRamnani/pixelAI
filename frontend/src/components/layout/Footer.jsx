import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-[8px] bg-gradient-to-br from-brand-violet to-brand-indigo flex items-center justify-center text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="text-sm font-semibold text-on-surface">PixelAI</span>
          <span className="text-xs text-on-surface-variant ml-2">
            © {new Date().getFullYear()} PixelAI Studio
          </span>
        </div>
        <div className="flex items-center gap-6 text-xs text-on-surface-variant">
          <Link to="/pricing" className="hover:text-on-surface">
            Pricing
          </Link>
          <Link to="/login" className="hover:text-on-surface">
            Sign In
          </Link>
          <Link to="/dashboard" className="hover:text-on-surface">
            Workspace
          </Link>
        </div>
      </div>
    </footer>
  );
}
