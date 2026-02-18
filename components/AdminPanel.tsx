
import React, { useMemo } from 'react';
import { Users, Activity, Trash2, Database, Zap, Mail, ShieldAlert } from 'lucide-react';
import { User, StudyPlan } from '../types';

interface AdminPanelProps {
  plans: StudyPlan[];
}

const AdminPanel: React.FC<AdminPanelProps> = ({ plans }) => {
  const users = useMemo(() => {
    const saved = localStorage.getItem('edumind_user_registry');
    return saved ? JSON.parse(saved) as (User & { status?: string, joins?: string })[] : [];
  }, []);

  const stats = [
    { 
      icon: Users, 
      label: 'Platform Users', 
      val: users.length.toString(), 
      color: 'text-indigo-500', 
      bg: 'bg-indigo-500/10' 
    },
    { 
      icon: Activity, 
      label: 'Total Roadmaps', 
      val: plans.length.toString(), 
      color: 'text-emerald-500', 
      bg: 'bg-emerald-500/10' 
    },
    { 
      icon: Zap, 
      label: 'AI Tasks', 
      val: plans.reduce((acc, p) => acc + p.tasks.length, 0).toLocaleString(), 
      color: 'text-amber-500', 
      bg: 'bg-amber-500/10' 
    },
    { 
      icon: Database, 
      label: 'Data Integrity', 
      val: '99.9%', 
      color: 'text-rose-500', 
      bg: 'bg-rose-500/10' 
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl border border-white/20 dark:border-white/5">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{stat.val}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-[2rem] border border-white/20 dark:border-white/5 overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/10 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/20 dark:bg-slate-900/20">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">User Intelligence</h3>
            <p className="text-sm text-slate-500">Monitor and moderate all active system accounts.</p>
          </div>
          <div className="flex gap-3">
             <button className="px-6 py-3 glass rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-white transition-all">
              Export Audit
            </button>
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none">
              Manage System
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto min-h-[300px]">
          {users.length > 0 ? (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-500/5 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <th className="px-8 py-5">Identity</th>
                  <th className="px-8 py-5">Permission</th>
                  <th className="px-8 py-5">System State</th>
                  <th className="px-8 py-5">Registry Date</th>
                  <th className="px-8 py-5 text-right">Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 dark:divide-white/5">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-indigo-500/5 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center font-black text-slate-600 dark:text-slate-300 group-hover:scale-110 transition-transform">
                          <img src={user.avatar} className="w-full h-full rounded-2xl" alt="" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{user.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        user.role === 'admin' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-sm font-bold text-slate-600 dark:text-slate-400">Active</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-medium text-slate-500">
                      {user.joins || new Date().toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-3 glass rounded-xl text-slate-500 hover:text-indigo-600 transition-all">
                          <Mail className="w-4 h-4" />
                        </button>
                        <button className="p-3 glass rounded-xl text-slate-500 hover:text-rose-500 transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <ShieldAlert className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4" />
              <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs">Registry Clean</p>
              <p className="text-slate-400 dark:text-slate-600 text-sm mt-1">No registered users currently found in the system state.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
