
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  Trophy, 
  Target, 
  Flame, 
  TrendingUp, 
  Clock,
  CheckCircle2
} from 'lucide-react';
import { StudyPlan } from '../types';

interface DashboardProps {
  plans: StudyPlan[];
}

const Dashboard: React.FC<DashboardProps> = ({ plans }) => {
  const totalTasks = plans.reduce((acc, p) => acc + p.tasks.length, 0);
  const completedTasks = plans.reduce((acc, p) => acc + p.tasks.filter(t => t.completed).length, 0);
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const totalHours = plans.reduce((acc, p) => acc + (p.dailyHours * (p.tasks.length > 0 ? 1 : 0)), 0);

  const hasPlans = plans.length > 0;
  const chartData = [
    { name: 'Mon', hours: hasPlans ? 2 : 0, tasks: hasPlans ? 1 : 0 },
    { name: 'Tue', hours: hasPlans ? 3 : 0, tasks: hasPlans ? 2 : 0 },
    { name: 'Wed', hours: hasPlans ? 4 : 0, tasks: hasPlans ? 3 : 0 },
    { name: 'Thu', hours: hasPlans ? 2 : 0, tasks: hasPlans ? 1 : 0 },
    { name: 'Fri', hours: hasPlans ? 5 : 0, tasks: hasPlans ? 4 : 0 },
    { name: 'Sat', hours: hasPlans ? 7 : 0, tasks: hasPlans ? 6 : 0 },
    { name: 'Sun', hours: hasPlans ? 3 : 0, tasks: hasPlans ? 2 : 0 },
  ];

  const StatCard = ({ icon: Icon, label, value, colorClass, gradient }: any) => (
    <div className="glass p-7 rounded-[2.5rem] border border-white/20 dark:border-white/5 liquid-hover group relative overflow-hidden">
      {/* Liquid Glow Background */}
      <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-3xl opacity-20 ${gradient}`} />
      
      <div className="relative z-10 flex items-center gap-5">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner-white ${colorClass} bg-opacity-20 backdrop-blur-md border border-white/20`}>
          <Icon className="w-7 h-7" />
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-0.5">{label}</p>
          <p className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Clock} label="Daily Effort" value={`${totalHours}h`} colorClass="bg-indigo-500 text-indigo-600 dark:text-indigo-400" gradient="bg-indigo-600" />
        <StatCard icon={CheckCircle2} label="Completion" value={`${completionRate}%`} colorClass="bg-emerald-500 text-emerald-600 dark:text-emerald-400" gradient="bg-emerald-600" />
        <StatCard icon={Flame} label="Streak" value={hasPlans ? "1 Day" : "0 Days"} colorClass="bg-amber-500 text-amber-600 dark:text-amber-400" gradient="bg-amber-600" />
        <StatCard icon={Trophy} label="Focus Score" value={hasPlans ? "85" : "0"} colorClass="bg-rose-500 text-rose-600 dark:text-rose-400" gradient="bg-rose-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-10 rounded-[3rem] border border-white/20 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black flex items-center gap-3 tracking-tight">
              <TrendingUp className="w-6 h-6 text-indigo-500" />
              Learning Velocity
            </h3>
            <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse" />
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Real-time</span>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.05} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <Tooltip 
                  cursor={{stroke: '#6366f1', strokeWidth: 2}}
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '24px', 
                    border: '1px solid rgba(255,255,255,0.5)', 
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 20px 50px -12px rgba(0,0,0,0.15)',
                    padding: '16px'
                  }}
                />
                <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={5} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-10 rounded-[3rem] border border-white/20 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black flex items-center gap-3 tracking-tight">
              <Target className="w-6 h-6 text-violet-500" />
              Task Density
            </h3>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.05} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <Tooltip 
                  cursor={{fill: 'rgba(99, 102, 241, 0.05)'}}
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                    borderRadius: '24px', 
                    border: 'none', 
                    backdropFilter: 'blur(12px)',
                    color: '#f8fafc',
                    padding: '16px'
                  }}
                />
                <Bar dataKey="tasks" fill="#818cf8" radius={[12, 12, 4, 4]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
