import { NavLink } from 'react-router-dom';
import { useUIStore } from '../store/useUIStore';
import {
  LayoutDashboard,
  Sparkles,
  FileText,
  MessageSquare,
  ScrollText,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/ai-categories', label: 'AI Category Generator', icon: Sparkles },
  { to: '/b2b-proposals', label: 'Proposal Generator', icon: FileText },
  { to: '/telegram-monitor', label: 'Support Bot Monitor', icon: MessageSquare },
  { to: '/ai-logs', label: 'AI Logs', icon: ScrollText }
];

function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <aside
      className={`relative flex flex-col border-r border-brand-100/70 bg-white/80 backdrop-blur-2xl shadow-[0_18px_45px_rgba(15,23,42,0.16)] transition-all duration-300 z-20 ${
        sidebarCollapsed ? 'w-20' : 'w-72'
      } flex-shrink-0 hide-on-mobile-if-collapsed`}
    >
      {/* Brand logo area */}
      <div className="flex h-16 items-center gap-3 px-6 border-b border-brand-100/70 bg-gradient-to-r from-brand-400/10 via-indigo-500/5 to-brand-100/40">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-indigo-500 text-xl font-bold text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
          <span>R</span>
          <span className="pointer-events-none absolute inset-0 rounded-xl bg-white/10 mix-blend-overlay" />
        </div>
        {!sidebarCollapsed && (
          <div className="flex-1 overflow-hidden transition-opacity duration-300">
            <div className="text-sm font-bold tracking-tight text-brand-900 truncate">
              Rayeva
            </div>
            <div className="text-[11px] font-medium text-brand-500 truncate">
              AI for Sustainable Commerce
            </div>
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 px-3 py-6 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => {
                const base =
                  'group relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200';
                if (isActive) {
                  return [
                    base,
                    'bg-gradient-to-r from-brand-400/10 via-brand-500/10 to-indigo-500/10 text-brand-900 shadow-md shadow-brand-500/10 ring-1 ring-brand-400/40',
                  ].join(' ');
                }
                return [
                  base,
                  'text-brand-700 hover:bg-brand-50/80 hover:text-brand-900 hover:shadow-sm',
                ].join(' ');
              }}
            >
              <span
                className="absolute inset-y-1 left-1 w-1 rounded-full bg-gradient-to-b from-brand-400 via-brand-500 to-indigo-500 opacity-0 group-[.active]:opacity-100 transition-opacity"
                aria-hidden="true"
              />

              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-100 group-hover:text-brand-700 transition-colors">
                <Icon size={20} />
              </div>
              {!sidebarCollapsed && (
                <span className="truncate relative">
                  {item.label}
                </span>
              )}
              {/* Tooltip for collapsed state */}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 hidden rounded-md bg-brand-900/95 px-2 py-1 text-xs text-white opacity-0 shadow-lg shadow-slate-900/40 group-hover:block group-hover:opacity-100 z-50 whitespace-nowrap">
                  {item.label}
                </div>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer / Toggle */}
      <div className="p-4 border-t border-brand-100/70 flex items-center justify-between bg-white/70 backdrop-blur-xl">
        {!sidebarCollapsed && (
          <div className="text-[11px] font-medium text-brand-500 pl-2">
            v2.0 • Sustainable AI Suite
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg text-brand-500 hover:bg-brand-50 transition-colors mx-auto shadow-sm hover:shadow-md"
          aria-label="Toggle Sidebar"
        >
          {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
