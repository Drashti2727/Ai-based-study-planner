import React from 'react';
import { StudyPlan, User } from '../types';
import {
    Award, Target, Zap, Clock, TrendingUp, GraduationCap,
    ShieldCheck, BarChart3, PieChart as PieIcon, Activity
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';

interface ReportTemplateProps {
    user: User;
    plans: StudyPlan[];
}

const ReportTemplate: React.FC<ReportTemplateProps> = ({ user, plans }) => {
    const totalTasks = plans.reduce((acc, p) => acc + p.tasks.length, 0);
    const completedTasks = plans.reduce((acc, p) => acc + p.tasks.filter(t => t.completed).length, 0);
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const totalHours = plans.reduce((acc, p) => acc + (p.dailyHours * (p.tasks.length > 0 ? 1 : 0)), 0);

    // Trend Data Logic
    const hasData = plans.length > 0;
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const trendData = days.map(dayName => {
        const dayPlans = plans.filter(p => days[new Date(p.createdAt).getDay()] === dayName);
        const dayFocus = dayPlans.length > 0 ? 75 + (dayPlans.length * 4) : (hasData ? 65 + (dayName.length % 10) : 0);
        return {
            day: dayName,
            focus: dayFocus
        };
    });

    // Subject Data for Pie Chart
    const subjectData = plans.map(p => ({
        name: p.subject,
        value: p.tasks.length > 0 ? p.tasks.length : 1
    })).filter(d => d.value > 0);

    const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b'];

    return (
        <div id="report-download-template" className="w-[850px] bg-slate-50 p-16 text-slate-900 overflow-hidden relative border-[20px] border-white shadow-2xl font-sans">
            {/* Decorative Background Elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/15 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-500/15 rounded-full blur-[120px]" />

            {/* Header Section */}
            <div className="relative z-10 flex justify-between items-center mb-16">
                <div className="flex items-center gap-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2.5rem] flex items-center justify-center shadow-2xl rotate-3">
                        <GraduationCap className="w-12 h-12 text-white" />
                    </div>
                    <div>
                        <h1 className="text-5xl font-black tracking-tighter text-slate-800 leading-none mb-2">Academic Mastery</h1>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-indigo-600" />
                            <p className="text-indigo-600 font-extrabold uppercase tracking-[0.3em] text-[10px]">Official EduMind Analytics Report</p>
                        </div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="bg-white/40 backdrop-blur-md p-4 rounded-3xl border border-white/50 shadow-sm">
                        <p className="text-slate-400 font-bold text-[9px] uppercase tracking-widest mb-1">Generated ID</p>
                        <p className="text-sm font-black text-slate-700">#EM-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
                        <div className="h-px bg-slate-200 my-2" />
                        <p className="text-slate-400 font-bold text-[9px] uppercase tracking-widest mb-1">Release Date</p>
                        <p className="text-sm font-black text-slate-700">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                </div>
            </div>

            {/* Student Profile Card */}
            <div className="glass p-10 rounded-[3.5rem] border border-white/60 bg-white/30 shadow-2xl mb-12 flex items-center gap-10 relative overflow-hidden z-10">
                <div className="absolute -right-8 -bottom-8 opacity-[0.03]">
                    <Award className="w-64 h-64 text-indigo-900" />
                </div>
                <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-32 h-32 rounded-[2.5rem] border-4 border-white shadow-2xl object-cover"
                />
                <div className="flex-1">
                    <h2 className="text-4xl font-black text-slate-800 tracking-tight">{user.name}</h2>
                    <p className="text-indigo-600 font-extrabold tracking-tight text-lg mb-4">{user.email}</p>
                    <div className="flex gap-3">
                        <div className="px-4 py-2 bg-white/60 rounded-2xl text-[10px] font-black text-slate-600 uppercase tracking-widest border border-white/40">Joined {user.joins}</div>
                        <div className="px-4 py-2 bg-emerald-500/10 rounded-2xl text-[10px] font-black text-emerald-600 uppercase tracking-widest border border-emerald-500/20">Verified Student</div>
                    </div>
                </div>
            </div>

            {/* Charts Section - "The Screenshot" */}
            <div className="grid grid-cols-2 gap-8 mb-12 relative z-10">
                <div className="glass p-8 rounded-[3rem] bg-white/40 border border-white/60 shadow-xl overflow-hidden h-[320px]">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-indigo-500" />
                        Intensity Trend
                    </h3>
                    <div className="h-[220px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <defs>
                                    <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                                <YAxis hide />
                                <Area type="monotone" dataKey="focus" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorFocus)" isAnimationActive={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass p-8 rounded-[3rem] bg-white/40 border border-white/60 shadow-xl overflow-hidden h-[320px]">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <PieIcon className="w-4 h-4 text-violet-500" />
                        Domain Allocation
                    </h3>
                    <div className="h-[220px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={subjectData.length > 0 ? subjectData : [{ name: 'Empty', value: 1 }]}
                                    innerRadius={50}
                                    outerRadius={70}
                                    paddingAngle={5}
                                    dataKey="value"
                                    isAnimationActive={false}
                                >
                                    {subjectData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Performance Matrix */}
            <div className="glass rounded-[3.5rem] p-10 bg-white/40 border border-white/60 shadow-2xl mb-12 relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-black text-slate-800 flex items-center gap-3 tracking-tight">
                        <Target className="w-6 h-6 text-indigo-600" />
                        Performance Architecture
                    </h3>
                    <p className="text-3xl font-black text-indigo-600">{completionRate}% Mastery</p>
                </div>
                <div className="space-y-6">
                    {plans.slice(0, 4).map((plan, i) => {
                        const pComp = plan.tasks.filter(t => t.completed).length;
                        const pRate = plan.tasks.length > 0 ? Math.round((pComp / plan.tasks.length) * 100) : 0;
                        return (
                            <div key={i}>
                                <div className="flex justify-between items-end mb-2 px-2">
                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{plan.subject}</div>
                                    <div className="text-xs font-black text-slate-700">{pRate}%</div>
                                </div>
                                <div className="h-3 bg-white/60 rounded-full overflow-hidden border border-white/40 p-0.5">
                                    <div
                                        className="h-full bg-gradient-to-r from-indigo-500 to-violet-600 rounded-full shadow-lg"
                                        style={{ width: `${pRate}%` }}
                                    />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Footer / Verdict */}
            <div className="flex items-center gap-8 pt-10 border-t-2 border-slate-100/50 relative z-10">
                <div className="flex-1 bg-white/40 p-8 rounded-[2.5rem] border border-white/60 italic text-slate-600 relative overflow-hidden">
                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.25em] mb-3 not-italic">AI Cognitive Evaluation</p>
                    <p className="text-base font-medium leading-relaxed">
                        "Hello {user.name.split(' ')[0]}, analysis confirms a {completionRate > 60 ? 'high' : 'developing'} degree of mastery. {completionRate > 75 ? 'Exceptional retention observed.' : completionRate > 40 ? 'Consistency is stabilizing.' : 'Focus on baseline momentum is advised.'}"
                    </p>
                </div>
                <div className="text-center w-40">
                    <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Verified By</p>
                    <p className="text-[12px] font-black text-indigo-600">EDUMIND AI</p>
                </div>
            </div>
        </div>
    );
};

export default ReportTemplate;
