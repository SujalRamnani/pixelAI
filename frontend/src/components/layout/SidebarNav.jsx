import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Eraser,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  Images,
  CreditCard,
  User,
  Sparkles,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/bg-remover', label: 'Background Remover', icon: Eraser },
  { to: '/resizer', label: 'Image Resizer', icon: Maximize2 },
  { to: '/compressor', label: 'Image Compressor', icon: Minimize2 },
  { to: '/filters', label: 'Image Filters', icon: Sliders },
  { to: '/converter', label: 'Format Converter', icon: RefreshCw },
  { to: '/my-images', label: 'My Images', icon: Images },
  { to: '/pricing', label: 'Pricing Plans', icon: CreditCard },
  { to: '/subscription', label: 'Subscription', icon: Sparkles },
  { to: '/profile', label: 'Profile', icon: User },
];

export function SidebarNav({ isOpen = false, onClose }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    if (onClose) onClose();
    navigate('/login');
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-surface-container-low border-r border-outline-variant flex flex-col transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-outline-variant shrink-0">
          <NavLink to="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-[8px] bg-gradient-to-br from-brand-violet to-brand-indigo flex items-center justify-center text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-base font-bold tracking-tight text-on-surface">
              PixelAI
            </span>
          </NavLink>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden text-on-surface-variant hover:text-on-surface p-1"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-primary-container/60 text-on-primary-container border border-brand-violet/30'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-outline-variant">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium text-on-surface-variant hover:text-error hover:bg-error/10 transition-colors duration-150 cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
