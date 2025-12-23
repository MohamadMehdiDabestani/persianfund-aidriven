import React from 'react';
import { NavLink } from 'react-router-dom';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
  { label: 'Positions', icon: 'show_chart', path: '#' },
  { label: 'Algo Strategies', icon: 'memory', path: '#' },
  { label: 'Risk Management', icon: 'warning', path: '#' },
  { label: 'Order Blotter', icon: 'history', path: '#' },
];

const systemItems: NavItem[] = [
  { label: 'Settings', icon: 'settings', path: '#' },
  { label: 'Support', icon: 'help', path: '#' },
];

export const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        ></div>
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center px-6 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded bg-zinc-900 dark:bg-zinc-50 flex items-center justify-center text-white dark:text-zinc-900">
              <span className="material-symbols-outlined text-[20px]">ssid_chart</span>
            </div>
            <div>
              <h1 className="text-base font-bold leading-none tracking-tight text-zinc-900 dark:text-zinc-100">ProTrade</h1>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">HFT Platform</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                isActive 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50' 
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              <span className={`material-symbols-outlined ${item.path === '/dashboard' ? 'fill-1' : ''}`}>{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          ))}

          <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800">
            <p className="px-3 text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">System</p>
            {systemItems.map((item) => (
              <a
                key={item.label}
                href={item.path}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors group"
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </a>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-zinc-100 dark:border-zinc-800">
          <NavLink to="/account" className="bg-zinc-50 dark:bg-zinc-800/50 rounded-lg p-3 flex items-center gap-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <div 
              className="size-8 rounded-full bg-cover bg-center ring-1 ring-zinc-200 dark:ring-zinc-700" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBZnOnfpHbfcfvbk_-xGnUFCimXIt8gSwiEoqEUBgEY6VDaXtSIWC_YaL-_9mLpZlRark0fIevLxTTJEEUFI36wBstC4ArFvx6QaYvJ_22_YZeWkU3RxNjqplezKBwXxL6qkXbMjalltX2KyZEcxmenx5WDKPKLEHU3-6S8WNQSaRaK87k8ZbUP9o_GueCAwV_2nbeYW2i8UsyHVM7SIpXO2s4ggI7JxIrblMQnFpUiPYKIhm3CWPdTdv7mMPfpOFTDj6CrwSV9s9c")' }}
            ></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">Alex Trader</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">Pro Plan</p>
            </div>
            <button className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
              <span className="material-symbols-outlined text-[20px]">logout</span>
            </button>
          </NavLink>
        </div>
      </aside>
    </>
  );
};
