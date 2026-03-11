import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import ToastViewport from '../components/ToastViewport.jsx';
import { useUIStore } from '../store/useUIStore.js';

function DashboardLayout() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <div className="flex h-screen bg-gradient-to-br from-background via-background to-brand-50/80 text-brand-900 overflow-hidden font-sans">
      <ToastViewport />

      {/* Mobile Sidebar Overlay */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-brand-900/50 backdrop-blur-sm z-10 md:hidden transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      {/* Responsive Sidebar Container */}
      <div className={`fixed inset-y-0 left-0 z-20 transform md:relative md:translate-x-0 transition-transform duration-300 ease-in-out ${sidebarCollapsed ? '-translate-x-full md:translate-x-0' : 'translate-x-0'
        }`}>
        <Sidebar />
      </div>

      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-y-auto w-full">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
