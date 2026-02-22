
import React from 'react';
import {
  LayoutDashboard,
  Calendar,
  Settings,
  LogOut,
  PlusCircle,
  ShieldCheck,
  BookOpen,
  BarChart3,
  MessageSquare // Added MessageSquare
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, role: 'user' },
    { id: 'chat', label: 'Solve Problems', icon: MessageSquare, role: 'user' }, // Added Chat
    { id: 'new-plan', label: 'New Plan', icon: PlusCircle, role: 'user' },
    { id: 'my-plans', label: 'My Plans', icon: BookOpen, role: 'user' },
    { id: 'progress', label: 'Progress', icon: BarChart3, role: 'user' },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck, role: 'admin' },
    { id: 'settings', label: 'Settings', icon: Settings, role: 'user' },
  ];

  return (
    <div className="w-64 glass h-[calc(100vh-2.5rem)] border-r border-white/30 dark:border-white/10 flex flex-col fixed left-5 top-5 rounded-[3rem] shadow-3xl overflow-hidden z-50">
      <div className="p-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-200 dark:shadow-none rotate-6 group hover:rotate-0 transition-transform duration-500">
            <Calendar className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tighter leading-none">EduMind</h1>
            <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em] mt-1">AI OS</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-5 space-y-3 py-6 no-scrollbar overflow-y-auto">
        {menuItems
          .filter(item => {
            if (user.role === 'admin') {
              return item.role === 'admin' || (item.role === 'user' && item.id !== 'new-plan' && item.id !== 'my-plans');
            }
            return item.role === 'user';
          })
          .map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-[1.5rem] transition-all duration-500 group relative ${activeTab === item.id
                ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-100 dark:shadow-none'
                : 'text-slate-500 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-800/60 hover:text-indigo-600 dark:hover:text-indigo-400'
                }`}
            >
              <item.icon className={`w-5 h-5 transition-transform duration-500 group-hover:scale-110 ${activeTab === item.id ? 'scale-110' : ''}`} />
              <span className="text-sm font-black tracking-tight">{item.label}</span>
              {activeTab === item.id && (
                <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-white shadow-glow" />
              )}
            </button>
          ))}
      </nav>

      <div className="p-6 border-t border-white/20 dark:border-white/10 m-2 glass rounded-[2.5rem] bg-white/20">
        <div className="flex items-center gap-4 px-2 py-3 mb-4">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-slate-800 border-2 border-white/80 dark:border-slate-700 object-cover shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-black text-slate-800 dark:text-slate-100 truncate">{user.name}</p>
            <p className="text-[9px] text-slate-500 uppercase font-black tracking-[0.2em]">{user.role}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 px-5 py-4 rounded-2xl text-rose-500 bg-rose-500/5 hover:bg-rose-500 hover:text-white transition-all duration-500 font-black text-xs uppercase tracking-widest"
        >
          <LogOut className="w-4 h-4" />
          Terminate
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
