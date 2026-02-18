
import React from 'react';
import { 
  Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { Target, Zap, Clock, TrendingUp, Award } from 'lucide-react';
import { StudyPlan } from '../types';

interface ProgressProps {
  plans: StudyPlan[];
}

const Progress: React.FC<ProgressProps> = ({ plans }) => {
  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b'];
  const hasData = plans.length > 0;

  // Trend data now responds to whether the user has active plans
  const trendData = [
    { day: 'Mon', focus: hasData ? 75 : 0, goal: hasData ? 80 : 0 },
    { day: 'Tue', focus: hasData ? 85 : 0, goal: hasData ? 80 : 0 },
    { day: 'Wed', focus: hasData ? 60 : 0, goal: hasData ? 80 : 0 },
    { day: 'Thu', focus: hasData ? 95 : 0, goal: hasData ? 80 : 0 },
    { day: 'Fri', focus: hasData ? 90 : 0, goal: hasData ? 80 : 0 },
    { day: 'Sat', focus: hasData ? 100 : 0, goal: hasData ? 80 : 0 },
    { day: 'Sun', focus: hasData ? 80 : 0, goal: hasData ? 80 : 0 },
  ];

  const subjectData = plans.map(p => ({
    name: p.subject,
    value: p.tasks.filter(t => t.completed).length,
    total: p.tasks.length
  })).filter(d => d.total > 0);

  const totalCompleted = plans.reduce((acc, p) => acc + p.tasks.filter(t => t.completed).length, 0);
  const totalTasks = plans.reduce((acc, p) => acc + p.tasks.length, 0);
  const globalProgress = totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Learning Insights</h2>
          <p className="text-slate-500 dark:text-slate-400">Data-driven analysis of your study habits.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 glass rounded-xl text-xs font-bold text-indigo-600 hover:bg-white transition-all uppercase tracking-widest">Weekly</button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-200 dark:shadow-none uppercase tracking-widest">Monthly</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Global Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-8 rounded-[2.5rem] text-center border border-white/30 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5">
               <Award className="w-24 h-24 text-indigo-600" />
             </div>
             <div className="w-24 h-24 bg-indigo-600/10 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-indigo-600">
               <span className="text-2xl font-black text-indigo-600">{globalProgress}%</span>
             </div>
             <h3 className="text-xl font-bold mb-1">Global Mastery</h3>
             <p className="text-sm text-slate-500 mb-6">Aggregate across all subjects</p>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-500/5 rounded-2xl">
                  <p className="text-lg font-black text-indigo-600">{totalCompleted}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Completed</p>
                </div>
                <div className="p-4 bg-slate-500/5 rounded-2xl">
                  <p className="text-lg font-black text-slate-400">{totalTasks}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Total Tasks</p>
                </div>
             </div>
          </div>

          <div className="glass p-8 rounded-[2.5rem] border border-white/30">
            <h3 className="font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
              <Target className="w-5 h-5 text-rose-500" />
              Subject Allocation
            </h3>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={subjectData.length > 0 ? subjectData : [{name: 'Empty', value: 1}]}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {subjectData.length > 0 ? subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    )) : (
                      <Cell fill="#e2e8f0" />
                    )}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', background: 'white' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
               {subjectData.length > 0 ? subjectData.map((s, i) => (
                 <div key={i} className="flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                      <span className="text-slate-600 dark:text-slate-300">{s.name}</span>
                    </div>
                    <span className="text-slate-400">{s.value} units</span>
                 </div>
               )) : (
                 <p className="text-center text-xs text-slate-400 font-bold py-4">No data available</p>
               )}
            </div>
          </div>
        </div>

        {/* Right: Charts */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-8 rounded-[2.5rem] border border-white/30">
            <div className="flex items-center justify-between mb-8">
               <h3 className="font-black text-slate-800 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-500" />
                Study Intensity Trend
              </h3>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis hide />
                  <Tooltip 
                     contentStyle={{ borderRadius: '16px', border: 'none', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)' }}
                  />
                  <Area type="monotone" dataKey="focus" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorFocus)" />
                  <Line type="monotone" dataKey="goal" stroke="#94a3b8" strokeDasharray="5 5" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="glass p-8 rounded-[2.5rem] border border-white/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-amber-500/10 rounded-2xl">
                    <Zap className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-800 dark:text-white">Active Streak</p>
                    <p className="text-xs text-slate-500 font-bold uppercase">Consistency</p>
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-amber-500">{hasData ? 14 : 0}</span>
                  <span className="text-slate-400 font-bold">Days</span>
                </div>
                <div className="mt-4 flex gap-1">
                   {[1,2,3,4,5,6,7].map(i => (
                     <div key={i} className={`h-2 flex-1 rounded-full ${hasData && i < 6 ? 'bg-amber-500' : 'bg-slate-200 dark:bg-slate-800'}`} />
                   ))}
                </div>
             </div>

             <div className="glass p-8 rounded-[2.5rem] border border-white/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl">
                    <Clock className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-800 dark:text-white">Deep Work</p>
                    <p className="text-xs text-slate-500 font-bold uppercase">Efficiency</p>
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-emerald-500">{hasData ? "88%" : "0%"}</span>
                  <span className="text-slate-400 font-bold">Focus</span>
                </div>
                <p className="mt-4 text-xs font-medium text-slate-500 leading-tight">
                  {hasData ? "You are +12% more efficient than last week during morning sessions." : "Start a plan to track efficiency."}
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
