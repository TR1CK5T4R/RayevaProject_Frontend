import { useLocation } from 'react-router-dom';
import { useUIStore } from '../store/useUIStore';
import { Menu, Search, User } from 'lucide-react';

const routeNames = {
  '/': 'Dashboard',
  '/ai-categories': 'AI Category Generator',
  '/b2b-proposals': 'Proposal Generator',
  '/telegram-monitor': 'Support Bot Monitor',
  '/ai-logs': 'AI Logs Viewer'
};

function Topbar() {
  const { toggleSidebar } = useUIStore();
  const location = useLocation();
  const pageTitle = routeNames[location.pathname] || 'Rayeva Console';

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-brand-100/70 bg-white/70 backdrop-blur-2xl px-6 shadow-[0_10px_30px_rgba(15,23,42,0.12)]">
      <div className="flex items-center gap-4">
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={toggleSidebar}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-brand-500 hover:bg-brand-50 md:hidden"
          aria-label="Toggle Menu"
        >
          <Menu size={20} />
        </button>

        <h1 className="hidden sm:block text-3xl font-bold tracking-tight text-brand-900">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Search Field */}
        <div className="relative hidden md:block w-64">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search size={16} className="text-brand-400" />
          </div>
          <input
            type="text"
            placeholder="Search resources..."
            className="block w-full rounded-full border border-brand-100 bg-brand-50/80 py-1.5 pl-10 pr-3 text-sm text-brand-900 placeholder:text-brand-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:ring-offset-2 focus:ring-offset-white transition-all"
          />
        </div>

        <div className="flex items-center gap-3 border-l border-brand-100/60 pl-6">
          {/* Notification icon placeholder */}
          <button
            type="button"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/60 text-brand-400 shadow-sm hover:text-indigo-500 hover:bg-white transition-all"
            aria-label="Notifications"
          >
            <span className="absolute -top-0.5 -right-0.5 inline-flex h-2 w-2 rounded-full bg-accent-orange shadow-sm" />
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.137 18.5C14.718 19.553 13.708 20.25 12.5 20.25C11.292 20.25 10.282 19.553 9.863 18.5M18 9.75C18 7.12665 16.0711 5 13.5 5C10.9289 5 9 7.12665 9 9.75C9 12.9315 8.25 14.25 7.5 15L7.06066 15.4393C6.47487 16.0251 6.182 16.318 6.182 16.6684C6.182 17.0189 6.47487 17.3118 7.06066 17.8976L7.41213 18.249H19.5879L19.9393 17.8976C20.5251 17.3118 20.818 17.0189 20.818 16.6684C20.818 16.318 20.5251 16.0251 19.9393 15.4393L19.5 15C18.75 14.25 18 12.9315 18 9.75Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-medium text-brand-900">Admin User</span>
            <span className="text-xs text-brand-500">admin@rayeva.com</span>
          </div>
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-400 via-brand-500 to-indigo-500 flex items-center justify-center text-white overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <User size={18} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
