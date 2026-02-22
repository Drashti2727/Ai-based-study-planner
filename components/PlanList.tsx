
import React from 'react';
import { Calendar, Clock, CheckCircle2, ChevronRight, BookOpen, Trash2 } from 'lucide-react';
import { StudyPlan } from '../types';

interface PlanListProps {
  plans: StudyPlan[];
  onSelectPlan: (plan: StudyPlan) => void;
}

const PlanList: React.FC<PlanListProps> = ({ plans, onSelectPlan }) => {
  if (plans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-bottom-10 duration-500">
        <div className="w-24 h-24 glass rounded-full flex items-center justify-center mb-6 shadow-2xl">
          <BookOpen className="w-12 h-12 text-indigo-500" />
        </div>
        <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200">The library is empty</h3>
        <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm">No plans found. Use the 'New Plan' tab to let AI build your learning roadmap.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {plans.map((plan, idx) => {
        const completedTasks = plan.tasks.filter(t => t.completed).length;
        const progress = plan.tasks.length ? Math.round((completedTasks / plan.tasks.length) * 100) : 0;

        return (
          <div
            key={plan.id}
            onClick={() => onSelectPlan(plan)}
            style={{ animationDelay: `${idx * 100}ms` }}
            className="group glass rounded-[2.5rem] p-8 border border-white/20 dark:border-white/5 hover:border-indigo-400/50 hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden animate-in fade-in slide-in-from-bottom-8"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity rotate-12 group-hover:rotate-0 transform duration-700">
              <BookOpen className="w-40 h-40 text-indigo-600" />
            </div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <span className="px-4 py-1 bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
                  AI Planned
                </span>
                <div className="text-slate-300 hover:text-rose-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </div>
              </div>

              <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-6 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors break-words">
                {plan.subject}
              </h3>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm font-semibold">
                  <div className="w-8 h-8 rounded-full bg-white/50 dark:bg-slate-800/50 flex items-center justify-center">
                    <Calendar className="w-4 h-4" />
                  </div>
                  Exam: {new Date(plan.targetDate).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm font-semibold">
                  <div className="w-8 h-8 rounded-full bg-white/50 dark:bg-slate-800/50 flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  {plan.dailyHours}h Effort/Day
                </div>
                <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm font-semibold">
                  <div className="w-8 h-8 rounded-full bg-white/50 dark:bg-slate-800/50 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  {completedTasks} of {plan.tasks.length} Modules
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  <span>Journey Progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-3 w-full bg-white/30 dark:bg-white/5 rounded-full overflow-hidden border border-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i + idx}`} alt="avatar" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                    +12
                  </div>
                </div>
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 duration-300">Resume</span>
                  <div className="p-2 glass rounded-full group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 group-hover:rotate-45">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PlanList;
