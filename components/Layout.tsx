
import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/', icon: 'dashboard' },
    { label: 'Pedidos', path: '/orders', icon: 'package_2' },
    { label: 'Estoque', path: '/stock', icon: 'inventory' },
    { label: 'Equipe', path: '/team', icon: 'group' },
    { label: 'Relatórios', path: '/reports', icon: 'analytics' },
    { label: 'Configurações', path: '/settings', icon: 'settings' },
  ];

  const currentPath = location.pathname;

  return (
    <div className="min-h-screen bg-white flex">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-50 transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 bg-black flex items-center justify-center text-white shrink-0">
            <span className="material-symbols-outlined font-bold">restaurant</span>
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider leading-none">Far Away</h1>
            <p className="text-[10px] text-slate-500 font-medium uppercase mt-1">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-none transition-colors group ${
                currentPath === item.path 
                  ? 'bg-black text-white' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className={`material-symbols-outlined text-xl ${currentPath === item.path ? 'fill-1' : 'group-hover:text-primary'}`}>
                {item.icon}
              </span>
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-100">
          <div className="flex items-center gap-3 p-2">
            <div className="size-8 bg-slate-200 flex items-center justify-center overflow-hidden shrink-0">
              <img 
                alt="Profile" 
                className="w-full h-full object-cover" 
                src="https://picsum.photos/seed/admin/100/100" 
              />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold truncate">Ricardo Silva</p>
              <p className="text-[10px] text-slate-500 truncate uppercase">Gerente Geral</p>
            </div>
            <button 
              onClick={() => navigate('/login')}
              className="text-slate-400 hover:text-red-500 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header (Visible on Mobile) */}
        <header className="lg:hidden h-16 border-b border-slate-100 flex items-center justify-between px-4 sticky top-0 bg-white z-30">
          <button onClick={() => setSidebarOpen(true)} className="p-2">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="size-8 bg-black flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-sm">restaurant</span>
            </div>
            <span className="font-bold text-sm uppercase tracking-wider">Far Away</span>
          </div>
          <div className="size-8"></div>
        </header>

        <main className="flex-1 p-6 lg:p-10 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
